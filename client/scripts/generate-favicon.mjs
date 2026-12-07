
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FaTree } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { writeFile } from "node:fs/promises";

const background = "#41533b";
const foreground = "#f4f1e8";

const renderIcon = (Component, x) => {
  const markup = renderToStaticMarkup(
    createElement(Component, { color: foreground })
  );

  const viewBox = markup.match(/\bviewBox="([^"]+)"/)?.[1];
  const content = markup.match(/<svg\b[^>]*>([\s\S]*?)<\/svg>/)?.[1];

  if (!viewBox || !content) {
    throw new Error("Unable to render favicon icon");
  }

  return `
    <svg
      x="${x}"
      y="50"
      width="104"
      height="156"
      viewBox="${viewBox}"
      preserveAspectRatio="xMidYMid meet"
      fill="${foreground}"
      color="${foreground}"
    >
      ${content}
    </svg>
  `;
};

const favicon = `
<svg xmlns="http://www.w3.org/2000/svg"
  width="256"
  height="256"
  viewBox="0 0 256 256">

  <rect
    x="8"
    y="8"
    width="240"
    height="240"
    rx="48"
    fill="${background}"
  />

  ${renderIcon(FaTree, 18)}
  ${renderIcon(GiForkKnifeSpoon, 134)}

</svg>
`;

await writeFile(
  new URL("../public/favicon.svg", import.meta.url),
  favicon,
  "utf8"
);

console.log("🌳🍴 Peaky Blogger favicon generated!");
