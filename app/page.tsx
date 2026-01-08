import DynamicPage from "./[locale]/[...slug]/page";

export default function Page() {
  return <DynamicPage params={{ slug: ["home"] }} />;
}
