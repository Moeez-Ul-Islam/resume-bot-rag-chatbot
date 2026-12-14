const {search,chunkText}=require('./retrieval.js');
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

// Uploaded CV: browser chunking + retrieval over the uploaded text only.
const uploaded=chunkText(`SUMMARY
Ayesha Khan is a data analyst based in Karachi.

EXPERIENCE
Ayesha built Power BI dashboards for a retail company and automated weekly Excel reports with Python.

EDUCATION
BS Statistics from University of Karachi in 2024.

SKILLS
Python, SQL, Power BI, Excel and data cleaning.`,'Ayesha CV');
const uploadCases=[
 ['Where is Ayesha based?','Karachi'],
 ['What dashboards did she build?','Power BI'],
 ['What is her education?','University of Karachi'],
 ['Does she know Kubernetes?','This is not in the CV'],
 ['What is HireLens?','This is not in the CV']
];
console.log('Uploaded chunks:',uploaded.length,uploaded.map(c=>c.title).join(' | '));
for(const[q,exp]of uploadCases){const r=search(q,uploaded);const ok=r.answer.includes(exp);console.log(ok?'PASS':'FAIL','UPLOAD',q,'=>',r.sources[0]?.title||r.answer,r.sources[0]?.score||'');if(!ok)fail++;}
if(uploaded.length<3){console.log('FAIL upload chunk count');fail++;}
process.exit(fail?1:0);
