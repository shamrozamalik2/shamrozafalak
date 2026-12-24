import { renderToString } from "react-dom/server";

const pages = import.meta.glob("../src/pages/*.jsx", { eager: true, import: "default" });

export function render(component) {
  const Page = pages[`../src/pages/${component}.jsx`];
  return renderToString(<Page />);
}
