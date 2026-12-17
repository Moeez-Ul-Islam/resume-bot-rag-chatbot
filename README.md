# Resume Bot — RAG Chatbot

Live: https://moeez-ul-islam.github.io/resume-bot-rag-chatbot/
Backend: https://resume-bot-backend-one.vercel.app

Source-grounded chatbot over Moeez Ul Islam's CV. Anyone can also upload their own CV and ask questions from it.

## How it works now
- Questions go to the FastAPI backend on Vercel. Retrieval is hybrid vector plus keyword search over PostgreSQL pgvector on Neon, with ONNX MiniLM embeddings.
- Moeez's main CV is seeded in the backend as a permanent document.
- Answers show numbered citations with CV section and page, a confidence label, and an honest mode label. Until a Groq key is added on the server, answers are direct CV extracts. With the key, answers are AI generated from the retrieved chunks only.
- Guardrail: unsupported questions return exactly `This is not in the CV`.
- Upload your own CV: PDF, TXT or MD, up to 4 MB and 5 pages, drag and drop supported. A CV check rejects documents that are clearly not a CV.
- Privacy: uploaded CVs are sent to the backend server, stored in Neon, and auto-deleted after 24 hours. "Use Moeez CV" deletes the uploaded CV sooner. Scanned PDFs without a text layer are rejected because OCR is not included.
- If the backend is unreachable, questions about Moeez's CV fall back to local browser TF-IDF retrieval in `retrieval.js`, labelled as offline fallback.
- UI: plain professional layout in system fonts with serif headings, dark/light theme, typing indicator, clear chat, suggested questions, mobile layout. No gradients or glass effects.
- Tests: `node test.js` for the local fallback retrieval, 22 cases. Backend tests live in the resume-bot-backend repo.
