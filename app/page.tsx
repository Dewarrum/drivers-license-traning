import { HomePage } from "@/src/app";
import { getHomePageData } from "@/src/data";

export default async function Page() {
  const data = await getHomePageData();

  return <HomePage data={data} />;
}
