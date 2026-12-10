# Resume Bot — Browser Retrieval Demo

Live: https://moeez-ul-islam.github.io/resume-bot-rag-chatbot/

Public GitHub Pages version of Moeez Ul Islam's Resume Bot. It searches chunks from the latest main CV in the browser using TF-IDF retrieval with synonym expansion, shows source passages and scores, and returns exactly `This is not in the CV` for unsupported questions.

This browser demo has no LLM and no API key. The full version uses LangChain, FAISS embeddings, a LangGraph grade-and-rewrite loop and a Groq-hosted LLM with the key kept only as a server secret.
