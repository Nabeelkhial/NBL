import html from "./content";

// ponytail: the whole page is static HTML + CSS animations. Add client components only when something needs state.
export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: html }} />;
}
