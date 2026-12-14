const {search}=require('./retrieval.js');
const cases=[
 ['What is his final year project?','Consilium'],
 ['Which RAG and LLM tools does he know?','LangChain'],
 ['Where did he work as an intern?','IZI'],
 ['What was the Credit Risk model score?','0.949'],
 ['What is his education?','University of the Punjab'],
 ['What is his expected salary?','This is not in the CV'],
 ['Does he know Kubernetes?','This is not in the CV'],
 ['What is his favourite food?','This is not in the CV'],
 ['What is HireLens?','HireLens'],
 ['Is HireLens live in production?','hrtools-tan.vercel.app'],
 ['Does HireLens use n8n?','does not use n8n'],
 ['Which project uses n8n?','n8n'],
 ['How does he deploy software?','Vercel'],
 ['What voice AI tools does he know?','Vapi'],
 ['What languages does he speak?','Urdu'],
 ['How can I contact him?','moeezulislam5656@gmail.com'],
 ['Does he know AWS in production?','learning']
];
let fail=0;
for(const[q,exp]of cases){const r=search(q);const ok=r.answer.includes(exp);console.log(ok?'PASS':'FAIL',q,'=>',r.sources[0]?.title||r.answer,r.sources[0]?.score||'');if(!ok)fail++;}
process.exit(fail?1:0);
