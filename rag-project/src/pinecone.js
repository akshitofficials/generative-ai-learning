import dotenv from "dotenv";
import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeEmbeddings, PineconeStore } from "@langchain/pinecone";

dotenv.config();

export const embedding = new PineconeEmbeddings({
  model: "multilingual-e5-large",
});

const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

export const pineconeIndex = pc.Index(process.env.PINECONE_INDEX);

export const namespace = "novabyte-policy";

export const getVectorStore = () => {
  return PineconeStore.fromExistingIndex(embedding, {
    pineconeIndex,
    namespace,
  });
};
