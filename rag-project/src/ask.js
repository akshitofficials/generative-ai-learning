import getLlmResponse from "./llm.js";
import { getVectorStore } from "./pinecone.js";

let question = "what is project akshit";

let vectorStore = await getVectorStore();

const result = await vectorStore.similaritySearch(question, 3);

const context = result.map((doc) => doc.pageContent).join("\n");

const prompt = `Answer the question from only this context.
If the answer is not in the context, just say "I don't know".

Context: ${context}
Question: ${question}
`;

const response = await getLlmResponse(prompt);

console.log(response.content);
