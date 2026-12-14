# Resume Bot — RAG Chatbot

Live: https://moeez-ul-islam.github.io/resume-bot-rag-chatbot/

Source-grounded chatbot over Moeez Ul Islam's CV and live projects, including HireLens AI.

## Upgraded
- HireLens live production chunk added. HireLens and the n8n AI Operations workflow are kept separate.
- Retrieval: TF-IDF cosine with synonym expansion, title boost, exact-phrase boost and query-coverage weighting.
- Answers: numbered citations [1] [2], source cards with score bars, confidence label, copy answer.
- Guardrail: unsupported questions return exactly `This is not in the CV`.
- UI: dark/light theme, typing indicator, clear chat, suggested questions, mobile layout.
- Tests: `node test.js` — 17 cases.

This public browser version has no LLM and no API key. The full version uses LangChain, FAISS embeddings, a LangGraph grade-and-rewrite loop and a Groq-hosted LLM with the key kept only as a server secret.
