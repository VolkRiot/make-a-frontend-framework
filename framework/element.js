import { h } from "snabbdom/h";

const createElement =
  (tagName) =>
  (strings, ...args) => ({
    type: "element",
    template: h(
      tagName,
      {},
      strings.reduce((acc, string, i) => acc + string + (args[i] || ""), "")
    ),
  });

const div = createElement("div");
const p = createElement("p");

export { p, div };
