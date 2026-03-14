import json
import re
from pathlib import Path

import fitz


PDF_PATH = Path("drivers-license-exam-questions.pdf")
OUTPUT_JSON = Path("drivers-license-exam-questions.images.json")
RESOURCES_DIR = Path("resources")
LEFT_COLUMN_MAX_X = 430
OPTION_MARKERS = {
    "①": 1,
    "②": 2,
    "③": 3,
    "④": 4,
    "⑤": 5,
    "⑥": 6,
    "⑦": 7,
    "⑧": 8,
    "⑨": 9,
    "⑩": 10,
}
QUESTION_RE = re.compile(r"^(\d+)\.\s*(.*)$")
ANSWER_RE = re.compile(r"^■\s*Answer\s*[:：]\s*(.+)$")
CONTEXT_RE = re.compile(r"^■\s*(.+)$")
OPTION_RUN_RE = re.compile(r"[①②③④⑤⑥⑦⑧⑨⑩]")


def normalize_space(text: str) -> str:
    return " ".join(text.split())


def collect_page_entries(page: fitz.Page) -> tuple[list[dict], list[dict]]:
    text_entries: list[dict] = []
    image_entries: list[dict] = []

    for block in page.get_text("dict")["blocks"]:
        bbox = fitz.Rect(block["bbox"])
        if block["type"] == 0:
            for line in block["lines"]:
                text = normalize_space("".join(span["text"] for span in line["spans"]))
                if not text:
                    continue
                line_bbox = fitz.Rect(line["bbox"])
                text_entries.append(
                    {
                        "text": text,
                        "bbox": line_bbox,
                        "x0": line_bbox.x0,
                        "y0": line_bbox.y0,
                        "y1": line_bbox.y1,
                        "cy": (line_bbox.y0 + line_bbox.y1) / 2,
                    }
                )
        elif block["type"] == 1:
            image_entries.append(
                {
                    "bbox": bbox,
                    "y0": bbox.y0,
                    "y1": bbox.y1,
                    "cy": (bbox.y0 + bbox.y1) / 2,
                }
            )

    text_entries.sort(key=lambda item: (item["y0"], item["x0"]))
    image_entries.sort(key=lambda item: (item["y0"], item["bbox"].x0))
    return text_entries, image_entries


def split_inline_options(text: str) -> list[str]:
    positions = [match.start() for match in OPTION_RUN_RE.finditer(text)]
    if len(positions) <= 1:
        return [text]

    parts = []
    if positions[0] > 0:
        prefix = text[: positions[0]].strip()
        if prefix:
            parts.append(prefix)

    for idx, start in enumerate(positions):
        end = positions[idx + 1] if idx + 1 < len(positions) else len(text)
        part = text[start:end].strip()
        if part:
            parts.append(part)
    return parts


def find_question_ranges(text_entries: list[dict], page_height: float) -> list[tuple[dict, float, float]]:
    starts = [
        entry
        for entry in text_entries
        if entry["x0"] < LEFT_COLUMN_MAX_X and QUESTION_RE.match(entry["text"])
    ]
    ranges: list[tuple[dict, float, float]] = []
    for idx, start in enumerate(starts):
        end_y = starts[idx + 1]["y0"] if idx + 1 < len(starts) else page_height + 1
        ranges.append((start, start["y0"], end_y))
    return ranges


def parse_question(left_lines: list[dict], right_lines: list[dict]) -> dict:
    if not left_lines:
        raise ValueError("Question range has no left-column text")

    first_match = QUESTION_RE.match(left_lines[0]["text"])
    if not first_match:
        raise ValueError(f"Question start missing number: {left_lines[0]['text']!r}")

    question_number = int(first_match.group(1))
    question_parts: list[str] = []
    if first_match.group(2).strip():
        question_parts.append(first_match.group(2).strip())

    options: list[dict] = []
    current_option: dict | None = None
    answer_raw = ""

    expanded_left_texts = []
    for entry in left_lines[1:]:
        expanded_left_texts.extend(split_inline_options(entry["text"]))

    for text in expanded_left_texts:
        answer_match = ANSWER_RE.match(text)
        if answer_match:
            answer_raw = answer_match.group(1).strip()
            break

        marker = OPTION_MARKERS.get(text[:1])
        if marker is not None:
            if current_option is not None:
                current_option["text"] = normalize_space(current_option["text"])
                options.append(current_option)
            current_option = {"index": marker, "label": text[:1], "text": text[1:].strip()}
            continue

        if current_option is not None:
            current_option["text"] = f"{current_option['text']} {text}".strip()
        else:
            question_parts.append(text)

    if current_option is not None:
        current_option["text"] = normalize_space(current_option["text"])
        options.append(current_option)

    contexts = []
    current_context: str | None = None
    for entry in right_lines:
        context_match = CONTEXT_RE.match(entry["text"])
        if context_match:
            if current_context is not None:
                contexts.append(normalize_space(current_context))
            current_context = context_match.group(1).strip()
            continue
        if current_context is not None:
            current_context = f"{current_context} {entry['text']}".strip()

    if current_context is not None:
        contexts.append(normalize_space(current_context))

    correct_answers = [int(num) for num in re.findall(r"\d+", answer_raw)]
    correct_answer_texts = [
        option["text"] for option in options if option["index"] in correct_answers
    ]

    return {
        "question_number": question_number,
        "question": normalize_space(" ".join(question_parts)),
        "answers": options,
        "correct_answers": correct_answers,
        "correct_answer_texts": correct_answer_texts,
        "context": contexts,
    }


def save_question_image(page: fitz.Page, question_number: int, image_entry: dict | None) -> str | None:
    if image_entry is None:
        return None

    clip = fitz.Rect(image_entry["bbox"])
    output_path = RESOURCES_DIR / f"question_{question_number}.png"
    pixmap = page.get_pixmap(matrix=fitz.Matrix(2, 2), clip=clip, alpha=False)
    pixmap.save(output_path)
    return output_path.as_posix()


def select_image(image_entries: list[dict], start_y: float, end_y: float) -> dict | None:
    best_entry = None
    best_overlap = 0.0
    for entry in image_entries:
        overlap = min(entry["y1"], end_y) - max(entry["y0"], start_y)
        if overlap > best_overlap:
            best_overlap = overlap
            best_entry = entry
    return best_entry


def extract_questions() -> list[dict]:
    if not PDF_PATH.exists():
        raise FileNotFoundError(f"Missing PDF: {PDF_PATH}")

    RESOURCES_DIR.mkdir(exist_ok=True)
    pdf = fitz.open(PDF_PATH)
    questions: list[dict] = []

    for page_index in range(pdf.page_count):
        page = pdf[page_index]
        text_entries, image_entries = collect_page_entries(page)
        if not image_entries:
            continue

        question_ranges = find_question_ranges(text_entries, page.rect.height)
        if not question_ranges:
            continue

        for _, start_y, end_y in question_ranges:
            left_lines = [
                entry
                for entry in text_entries
                if entry["x0"] < LEFT_COLUMN_MAX_X and start_y <= entry["y0"] < end_y
            ]
            right_lines = [
                entry
                for entry in text_entries
                if entry["x0"] >= LEFT_COLUMN_MAX_X and start_y <= entry["y0"] < end_y
            ]
            image_entry = select_image(image_entries, start_y, end_y)

            parsed = parse_question(left_lines, right_lines)
            parsed["page"] = page_index + 1
            parsed["image_path"] = save_question_image(
                page, parsed["question_number"], image_entry
            )
            questions.append(parsed)

    return questions


def main() -> None:
    questions = extract_questions()
    OUTPUT_JSON.write_text(
        json.dumps(questions, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"questions={len(questions)}")
    print(f"json={OUTPUT_JSON}")
    print(f"resources={RESOURCES_DIR}")


if __name__ == "__main__":
    main()
