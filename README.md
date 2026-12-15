# Resume Bot — RAG Chatbot

Live: https://moeez-ul-islam.github.io/resume-bot-rag-chatbot/

Source-grounded chatbot over Moeez Ul Islam's CV and live projects, including HireLens AI. Anyone can also upload their own CV and ask questions from it.

## Upgraded
- HireLens live production chunk added. HireLens and the n8n AI Operations workflow are kept separate.
- Retrieval: TF-IDF cosine with synonym expansion, title boost, exact-phrase boost and query-coverage weighting.
- Answers: numbered citations [1] [2], source cards with score bars, confidence label, copy answer.
- Guardrail: unsupported questions return exactly `This is not in the CV`.
- UI: plain professional layout in system fonts with serif headings, dark/light theme, typing indicator, clear chat, suggested questions, mobile layout. No gradients or glass effects.
- Upload your own CV: PDF, TXT or MD up to 10 MB, drag and drop supported. PDF text is extracted with PDF.js in the browser, split into section chunks, and searched with the same TF-IDF retrieval, citations and guardrail. Suggested questions switch to the uploaded CV, and “Use Moeez CV” clears it.
- Privacy: uploaded files are parsed and searched only in the browser tab. They are never sent to a server, saved to storage, or kept after remove/refresh. Scanned PDFs without a text layer need a text PDF or TXT version because OCR is not included.
- Tests: `node test.js` — 22 cases, including uploaded-CV chunking, retrieval and guardrail.

This public browser version has no LLM and no API key. The PDF.js library is loaded from a CDN only when a PDF is chosen; the CV file itself stays local. The full version uses LangChain, FAISS embeddings, a LangGraph grade-and-rewrite loop and a Groq-hosted LLM with the key kept only as a server secret.
