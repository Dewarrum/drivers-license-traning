import { join, normalize } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { App } from "./app";
import { getFirstQuestionNumber, getLearningPageData, homePageData } from "./data";

const stylesPath = Bun.resolveSync("./styles.css", import.meta.dir);
const rootDir = process.cwd();

function withDoctype(markup: string) {
  return `<!DOCTYPE html>${markup}`;
}

async function serveFile(path: string) {
  const file = Bun.file(path);

  if (!(await file.exists())) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(file);
}

function renderPage(markup: string, status = 200) {
  return new Response(withDoctype(markup), {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8"
    }
  });
}

const server = Bun.serve({
  port: Number(Bun.env.PORT ?? 3000),
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      const markup = renderToStaticMarkup(<App page={{ kind: "home", data: homePageData }} />);
      return renderPage(markup);
    }

    if (url.pathname === "/learning") {
      const requestedQuestion = Number(url.searchParams.get("question"));
      const questionNumber =
        Number.isFinite(requestedQuestion) && getLearningPageData(requestedQuestion)
          ? requestedQuestion
          : getFirstQuestionNumber();

      return Response.redirect(new URL(`/learning/${questionNumber}`, request.url), 302);
    }

    const learningMatch = url.pathname.match(/^\/learning\/(\d+)$/);

    if (learningMatch) {
      const learningPageData = getLearningPageData(Number(learningMatch[1]));

      if (!learningPageData) {
        return renderPage("<h1>Question not found</h1>", 404);
      }

      const markup = renderToStaticMarkup(<App page={{ kind: "learning", data: learningPageData }} />);
      return renderPage(markup);
    }

    if (url.pathname === "/styles.css") {
      return serveFile(stylesPath);
    }

    if (url.pathname.startsWith("/resources/")) {
      const resourcePath = normalize(join(rootDir, url.pathname.slice(1)));
      return serveFile(resourcePath);
    }

    return new Response("Not found", { status: 404 });
  }
});

console.log(`Road Ready SSR server running at ${server.url}`);
