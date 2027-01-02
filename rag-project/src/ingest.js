import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";

import { embedding, pineconeIndex, namespace } from "./pinecone.js";

// Load PDF
const loader = new PDFLoader("src/data/company-policy.pdf");

const docs = await loader.load();

// console.log(docs);

// Create chunks
const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 500,
  chunkOverlap: 100,
});

const chunks = await splitter.splitDocuments(docs);

// console.log("Chunks created:", chunks);

// Generate and store embeddings in vector database
await PineconeStore.fromDocuments(chunks, embedding, {
  pineconeIndex,
  namespace,
});

console.log("all data stored in vector db");
