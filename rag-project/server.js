import llm from "./src/llm.js";

let prompt =
  "how many unused leaves can a novabyte employee carry forward to the next year?";

let response = await llm(prompt);

console.log(response);
