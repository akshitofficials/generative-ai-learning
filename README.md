# Generative AI Learning

![Status](https://img.shields.io/badge/Status-Learning_in_Progress-92702C?style=for-the-badge)

A hands-on learning repository exploring Generative AI with JavaScript, Node.js, LangChain and Groq. This repository documents my progress as a MERN stack developer learning to build LLM-powered applications.

## Current implementation

- Groq API integration using LangChain's `ChatGroq`.
- Terminal-based user input using Node.js readline.
- Streaming model responses using asynchronous iteration.
- Environment-based API key configuration.

## Learning roadmap

- [x] Generative AI and LLM fundamentals
- [x] Tokenization and transformer fundamentals
- [x] LLM API integration
- [x] Streaming responses
- [ ] Chat history and memory
- [ ] Prompt engineering
- [ ] Context windows
- [ ] Embeddings and vector databases
- [ ] Retrieval-Augmented Generation (RAG)
- [ ] Document question-answering application

## Tech stack

JavaScript · Node.js · LangChain · Groq · dotenv

## Getting started

```bash
git clone https://github.com/akshitofficials/generative-ai-learning.git
cd generative-ai-learning
npm install
```

Create a `.env` file in the root directory:

```env
GROQ_API_KEYy=your_groq_api_key
```

The variable name above matches the current implementation. Never commit your actual API key.

Run the application:

```bash
node index.js
```

Enter a message in the terminal to receive a streamed response. Press Ctrl+C to exit.

## Learning resource

Following the Generative AI course by Sheryians Coding School, with hands-on practice and incremental updates.

## Author

[Akshit Aggarwal](https://github.com/akshitofficials)
