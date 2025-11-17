const createElement =
  (tagName) =>
  (strings, ...args) => ({
    type: tagName,
    template: strings.reduce(
      (acc, string, i) => acc + string + (args[i] || ""),
      ""
    ),
  });

const div = createElement("div");
const p = createElement("p");

export { p, div };
