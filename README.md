# Generative AI Learning

![Status](https://img.shields.io/badge/Course-Completed-92702C?style=for-the-badge)

Hands-on Generative AI coursework using JavaScript, Node.js, LangChain, Groq and Pinecone. Includes a terminal-based LLM demo and a PDF-based Retrieval-Augmented Generation (RAG) application.

## Repository structure

- `llm-basics/` — LLM integration and streaming responses.
- `rag-project/` — PDF ingestion, embeddings, vector search and grounded question answering.

## Course topics covered

- Generative AI, LLMs, tokenization and transformers
- LLM APIs, streaming, chat memory concepts and prompt engineering
- Tokens and context windows
- Embeddings, vector databases, similarity search and RAG

## RAG workflow

PDF → text chunks (500 characters, 100 overlap) → multilingual-e5-large embeddings → Pinecone → top 3 similar chunks → Groq LLM → context-based answer.

The included NovaByte employee handbook is fictional practice data. The prompt instructs the model to answer only from retrieved context or say "I don't know".

## Getting started

Clone the repository:

```bash
git clone https://github.com/akshitofficials/generative-ai-learning.git
cd generative-ai-learning
```

### LLM basics

```bash
cd llm-basics
npm ci
```

Create a local `.env` containing `GROQ_API_KEY=your_key`, then run `node index.js`. Press Ctrl+C to exit.

### PDF RAG application

From the repository root:

```bash
cd rag-project
npm ci --legacy-peer-deps
```

Create a local `.env`:

```env
GROQ_API_KEY=your_groq_key
PINECONE_API_KEY=your_pinecone_key
PINECONE_INDEX=company-policy
```

Never commit actual API keys.

Create the index once if it does not already exist (1024 dimensions, cosine metric):

```bash
node src/createindex.js
```

Ingest the sample PDF once, then run the question-answering script:

```bash
node src/ingest.js
node src/ask.js
```

Edit the question in `src/ask.js` to test the application. Example: "How many paid leaves does an employee get per year?" Expected answer: 24. The default question demonstrates an answer grounded in the handbook. Try an unrelated question to test the fallback behavior.

## Learning resource

Generative AI Full Course by Sheryians Coding School. This repository contains tutorial-based practice, not a production-ready application.

## Author

[Akshit Aggarwal](https://github.com/akshitofficials)
