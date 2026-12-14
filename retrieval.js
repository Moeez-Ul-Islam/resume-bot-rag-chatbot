// Browser retrieval over latest CV chunks. No LLM, no API key.
const CHUNKS=[
{id:'summary',title:'Professional Summary',text:'AI/ML Engineer specializing in LLM applications, Retrieval-Augmented Generation (RAG) and agentic AI workflows. Built end-to-end systems including an XGBoost credit-risk model with ROC-AUC 0.949, a LangChain and LangGraph RAG chatbot that answered 7 of 7 test questions from the first retrieval, an evidence-based AI sales research system with human-approved outreach, a 36-node n8n multi-agent workflow, and a Django career-guidance platform with OCR and 169 automated tests. Latest live product is HireLens AI, an HR screening platform deployed on Vercel.'},
{id:'hirelens',title:'HireLens AI - Live HR Screening Platform',text:'HireLens AI is a live production HR screening platform at hrtools-tan.vercel.app, built with Next.js, TypeScript, Django REST, PostgreSQL on Neon, private object storage and QStash background jobs. HR teams upload resumes, the system extracts skills with evidence from the resume text, and job matching is calculated in code with must-have, preferred, experience, education and project weights so the percentage is explainable. It has workspace isolation, rate limiting, expiring login tokens and a security audit with fixes deployed. It is a live pilot with no paying customers yet. HireLens does not use n8n.'},
{id:'deployment',title:'Deployment and CI/CD',text:'Moeez codes, builds, tests and deploys software. HireLens is live on Vercel with Neon PostgreSQL. Consilium has GitHub Actions CI/CD with tests and a Docker build verified green. He uses Docker, docker-compose, Git and GitHub Actions. Cloud platforms AWS, Azure and GCP are new and he is learning them.'},
{id:'leadtoclient',title:'LeadToClient - AI Sales System',text:'LeadToClient is a local-first AI sales system built with Next.js, TypeScript, Neon PostgreSQL, Neon Auth and Row-Level Security. It takes medical clinics from lead discovery to approved outreach, attaches a source URL to every clinic detail and buying signal, marks unverified data as unknown, scores ideal customer fit, and enforces human approval before any email is sent. LinkedIn outreach stays manual.'},
{id:'ai-operations',title:'AI Operations Control Plane',text:'AI Operations Control Plane is a 36-node n8n multi-agent workflow with an agent harness, supervisor, planner, research, draft and verifier agents, connected to a live dashboard through start and approval webhooks. It uses fail-closed handling for invalid leads, duplicates and prompt injection, verifier quality gates, retry policy, circuit breaker, dead-letter routing, SHA-256 approval hashing and an idempotent outbox. A 23-state, 91-transition state machine was validated and 89 of 89 local checks passed in simulation mode.'},
{id:'credit-risk',title:'Credit Risk ML System',text:'Credit Risk ML System predicts loan default on 32,581 historical loans with a 21.8% default rate. Logistic Regression, Random Forest and XGBoost were benchmarked. XGBoost reached ROC-AUC 0.949 and F1 0.824. SHAP explained predictions, with income, loan-to-income percentage and interest rate as strongest drivers. The model was deployed as a FastAPI prediction API in a Docker container.'},
{id:'resume-bot',title:'Resume Bot (RAG Chatbot)',text:'Resume Bot is a RAG chatbot that lets recruiters get instant, source-grounded answers from the CV. It uses CV chunking, all-MiniLM-L6-v2 embeddings, FAISS vector storage, top-k semantic search and a LangGraph grade-and-rewrite loop. Unsupported questions return “This is not in the CV.” It answered 7 of 7 test questions correctly on the first retrieval. The full version serves answers from a Groq-hosted LLM through Streamlit.'},
{id:'consilium',title:'Consilium - Smart Career Advisor',text:'Consilium is the final year project: a full-stack Django and PostgreSQL career recommendation platform matching Intermediate students with careers, degrees and Pakistani universities. Students submit marks manually or by marksheet upload with OCR. A weighted scoring engine combines a 30-question personality assessment with Matric and Intermediate marks. It has user authentication, 169 automated tests all passing, and passed the final year project viva in October 2026.'},
{id:'experience',title:'Work Experience - IZI Services',text:'Frontend Developer and Web Operations Intern at IZI Services Pvt Ltd (IZI Topup, Italy), January 2026 to May 2026. Built and maintained responsive frontend interfaces for customer and staff portals, managed web operations, ran client calls to gather requirements, handled emails and follow-ups, and coordinated tasks in Trello across the full web workflow in a startup team.'},
{id:'education',title:'Education',text:'Bachelor of Science in Information Technology (BS IT), University of the Punjab, 2022 to 2026.'},
{id:'skills-ml',title:'AI and Machine Learning Skills',text:'Machine Learning, Deep Learning, Supervised Learning, Classification, Model Evaluation with ROC-AUC and F1, Explainable AI with SHAP, Data Cleaning, Feature Engineering, Data Preprocessing, scikit-learn, XGBoost, Pandas, NumPy, TensorFlow, PyTorch and OCR.'},
{id:'skills-llm',title:'LLMs and Agentic AI Skills',text:'LLM Applications, Retrieval-Augmented Generation (RAG), AI Agents, Agentic Workflows, Agent Harness Engineering, LangChain, LangGraph, MCP (Model Context Protocol), Groq, OpenAI API, Hugging Face, Embeddings, FAISS vector databases, Semantic Search and Prompt Engineering.'},
{id:'skills-automation',title:'Voice AI and Automation Skills',text:'AI Voice Agents, Vapi, Retell, ElevenLabs, n8n, Make.com, Zapier, Microsoft Power Automate, GoHighLevel, Workflow Automation, API Integration and Webhooks.'},
{id:'skills-dev',title:'Programming, Backend and Tools',text:'Python, JavaScript, TypeScript, C#, PHP, C++, HTML and CSS. FastAPI, REST APIs, Django, .NET Core, React, Next.js, Tailwind CSS, Streamlit and Gradio. PostgreSQL and FAISS. Docker, Git, GitHub, Claude, Cursor and Trello.'},
{id:'languages',title:'Languages',text:'Urdu native. Pahari native. English professional, B2.'},
{id:'certifications',title:'Certifications',text:'AI and Machine Learning, Coursera, Andrew Ng. Black October 2026 - Anatomy of a Cybersecurity Crisis, Cyber Community Pakistan, November 2026.'},
{id:'contact',title:'Contact',text:'Email moeezulislam5656@gmail.com. LinkedIn linkedin.com/in/moeez-ul-islam-91548a340. GitHub github.com/Moeez-Ul-Islam. Portfolio moeez-ul-islam.github.io/moeez-portfolio.'}
];
const STOP=new Set('a an the is are was were what who whom whose when where why how does do did has have had he his him she her they their it its this that these those of in on at to for from with and or as by be been being can could should would tell me about please'.split(' '));
const SYN={job:['role','work','experience','engineer'],work:['experience','intern','job'],intern:['experience','izi'],education:['degree','university','bs'],degree:['education','university'],university:['education'],project:['built','system'],projects:['built','system'],skills:['tools','technologies'],tools:['skills','automation'],automation:['n8n','workflow','make','zapier'],rag:['retrieval','embeddings','faiss','chatbot'],chatbot:['rag','resume'],ml:['machine','learning'],ai:['llm','machine'],model:['xgboost','prediction'],contact:['email','linkedin','github'],email:['contact'],languages:['urdu','pahari','english'],certificate:['certification','coursera'],certifications:['certificate','coursera'],fyp:['consilium','final','year'],final:['consilium','viva'],salary:['expected'],experience:['intern','work','izi'],hirelens:['hr','resume','screening','hiring'],hiring:['hirelens','hr'],resume:['hirelens','cv','chatbot'],deploy:['deployment','vercel','docker','ci'],deployment:['vercel','docker','live'],live:['hirelens','vercel','production'],production:['hirelens','live','vercel'],n8n:['workflow','automation','operations'],voice:['vapi','retell','elevenlabs'],german:['languages'],cgpa:['education'],age:['born'],aws:['cloud','learning','deployment'],cloud:['aws','vercel','deployment'],summarize:['summary','profile'],summary:['profile','summarize'],listed:['skills'],mentioned:['projects'],person:['contact','email'],cv:['summary','experience','skills']};
function tokens(s){return (s.toLowerCase().match(/[a-z0-9+#.]+/g)||[]).filter(t=>t.length>1&&!STOP.has(t));}
function expand(ts){const out=[...ts];for(const t of ts)for(const s of (SYN[t]||[]))out.push(s);return out;}
function cleanText(text){
 return String(text||'').replace(/\u0000/g,' ').replace(/\r\n?/g,'\n').replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim();
}
function chunkText(text,sourceName){
 const clean=cleanText(text);
 if(!clean)return[];
 const heading=/^(summary|profile|objective|experience|work experience|employment|education|skills|technical skills|projects|certifications|languages|achievements|contact|publications|interests)\b[:\-]?$/i;
 const blocks=[];
 let currentTitle='Uploaded CV', current=[];
 const flush=()=>{const body=current.join('\n').trim();if(body)blocks.push({title:currentTitle,text:body});current=[];};
 for(const rawLine of clean.split('\n')){
  const line=rawLine.trim(); if(!line){if(current.length)current.push('');continue;}
  const isHeading=heading.test(line)||(line.length>=3&&line.length<=64&&line===line.toUpperCase()&&/[A-Z]/.test(line)&&!/[@.]/.test(line));
  if(isHeading){flush();currentTitle=line.replace(/[:\-]$/,'');}
  else current.push(line);
 }
 flush();
 const chunks=[]; const max=950, overlap=160;
 for(const block of blocks){
  const paragraphs=block.text.split(/\n\s*\n/).map(x=>x.replace(/\n/g,' ').trim()).filter(Boolean);
  let buf='';
  const pushBuf=()=>{const body=buf.trim();if(body.length>=20)chunks.push({id:'upload-'+(chunks.length+1),title:block.title==='Uploaded CV'?'Uploaded CV · Part '+(chunks.length+1):block.title,text:body});};
  for(const para of paragraphs.length?paragraphs:[block.text.replace(/\n/g,' ')]){
   if((buf+' '+para).trim().length<=max){buf=(buf+' '+para).trim();continue;}
   if(buf){pushBuf();buf=buf.slice(-overlap)+' ';}
   if(para.length<=max){buf=(buf+para).trim();continue;}
   // Long paragraph: sentence-aware windows with overlap.
   let rest=para;
   while(rest.length>max){
    let cut=rest.lastIndexOf('. ',max); if(cut<max*0.55)cut=rest.lastIndexOf(' ',max); if(cut<200)cut=max;
    buf=(buf+rest.slice(0,cut+1)).trim();pushBuf();
    rest=rest.slice(Math.max(0,cut+1-overlap)).trim();buf='';
   }
   buf=(buf+rest).trim();
  }
  if(buf.trim())pushBuf();
 }
 // Very short CVs still become one searchable chunk.
 if(!chunks.length&&clean.length>=10)chunks.push({id:'upload-1',title:sourceName||'Uploaded CV',text:clean.slice(0,2000)});
 return chunks.slice(0,250);
}
function buildIndex(chunks){
 const docs=chunks.map(c=>tokens(c.title+' '+c.title+' '+c.text));
 const df={};docs.forEach(d=>new Set(d).forEach(t=>df[t]=(df[t]||0)+1));
 const idf=t=>Math.log(1+chunks.length/(1+(df[t]||0)))+1;
 const vec=ts=>{const m=new Map();ts.forEach(t=>m.set(t,(m.get(t)||0)+1));for(const[k,v]of m)m.set(k,(1+Math.log(v))*idf(k));return m;};
 return{docs,vec,vectors:docs.map(vec)};
}
const DEFAULT_INDEX=buildIndex(CHUNKS);
function cosine(a,b){let dot=0,na=0,nb=0;for(const[k,v]of a){na+=v*v;if(b.has(k))dot+=v*b.get(k);}for(const v of b.values())nb+=v*v;return dot/(Math.sqrt(na*nb)||1);}
function search(question,chunks){
 const corpus=Array.isArray(chunks)&&chunks.length?chunks:CHUNKS;
 const index=corpus===CHUNKS?DEFAULT_INDEX:buildIndex(corpus);
 const raw=(question||'').toLowerCase(); const q=tokens(question||'');
 if(!q.length)return{answer:'This is not in the CV',sources:[],confidence:'none'};
 const qv=index.vec(expand(q));
 const ranked=corpus.map((c,i)=>{
   let score=cosine(qv,index.vectors[i]);
   const title=c.title.toLowerCase(), text=c.text.toLowerCase();
   if(raw.length>8 && text.includes(raw.replace(/\?$/,''))) score+=0.25;
   q.forEach(t=>{ if(title.includes(t)) score+=(corpus===CHUNKS?0.06:0.14); });
   const hit=q.filter(t=>text.includes(t)||title.includes(t)).length;
   const coverage=q.length?hit/q.length:0;
   return {chunk:c,score:+(score*(0.65+0.35*coverage)).toFixed(4),coverage};
 }).sort((a,b)=>b.score-a.score);
 const threshold=corpus===CHUNKS?0.17:0.11;
 const top=ranked.filter(r=>r.score>=threshold).slice(0,3);
 if(!top.length)return{answer:'This is not in the CV',sources:[],confidence:'none'};
 const sources=top.map((r,i)=>({n:i+1,title:r.chunk.title,text:r.chunk.text,score:+r.score.toFixed(2)}));
 let answer=top[0].chunk.text+' [1]';
 if(top[1] && top[1].score>=top[0].score*0.82 && top[1].chunk.id!==top[0].chunk.id){
   answer+='\n\n'+top[1].chunk.text+' [2]';
 }
 const confidence=top[0].score>=0.38?'high':top[0].score>=0.25?'medium':'low';
 return{answer,sources,confidence};
}
if(typeof module!=='undefined')module.exports={CHUNKS,search,chunkText,cleanText};
