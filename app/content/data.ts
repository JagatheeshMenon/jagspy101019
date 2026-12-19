// Portfolio collections. Add an entry here and it appears on the site.
// To add a project: append to `projects`. Optional extras:
//   cover  -> image shown on its card (otherwise a generic card graphic)
//   a walkthrough in content/walkthroughs.ts or a diagram in content/architecture.ts
//     (keyed by the project id) to get an interactive case study.

export type Experience = {period: string; company: string; role: string; detail: string};

export type Project = {
 id: string;
 category: string;
 type: string;
 title: string;
 summary: string;
 challenge: string;
 approach: string;
 stack: string[];
 cover?: string;
};

export type Capability = {symbol: string; title: string; description: string; tools: string[]};

export type Credential = {name: string; issuer: string; date: string};

export const experience: Experience[] = [
 {period:'2003 — 2008',company:'Lapiz Digital Services',role:'Software engineering',detail:'Built the foundations of a career in software development and enterprise applications.'},
 {period:'2008 — 2017',company:'Accenture',role:'Engineering & architecture',detail:'Progressed from application development into solution architecture and enterprise technology delivery.'},
 {period:'2017 — 2021',company:'Tata Consultancy Services',role:'Cloud programme management',detail:'Led cloud programmes and technology practice initiatives, connecting delivery priorities with business outcomes.'},
 {period:'2021 — Present',company:'LTM',role:'Architecture & transformation',detail:'Enterprise digital modernisation, cloud-native architecture, product ownership and applied AI exploration.'}
];

export const projects: Project[] = [
 {id:'digital',category:'Digital engineering',type:'Enterprise experience',title:'Digital platform modernisation',summary:'Moving legacy experiences towards cloud-native, headless architecture.',challenge:'Modernise legacy digital portals while managing integration complexity and enterprise governance.',approach:'Headless CMS, Next.js and service integration, with architecture governance and a phased migration approach.',stack:['Next.js','Sitecore XM Cloud','APIs'],cover:'/platform.webp'},
 {id:'vaccine',category:'Cloud & integration',type:'Enterprise experience',title:'Vaccine data reporting integration',summary:'Connecting third-party severity data to enterprise reporting.',challenge:'Make geographic severity data available for reporting on a scheduled basis.',approach:'Azure Logic Apps orchestrated API requests, Azure Functions transformed records, and CSV outputs were stored in SharePoint for reporting.',stack:['Azure Functions','Logic Apps','Key Vault','Tableau'],cover:'/vaccine.webp'},
 {id:'order',category:'Applied AI',type:'Prototype',title:'Agentic order management',summary:'An agent workflow for cancellations, address updates and human approvals.',challenge:'Explore how natural-language customer requests can trigger controlled order service workflows.',approach:'CrewAI-based intent routing, cancellation and address-update paths, with an approval gate before refund processing.',stack:['Python','CrewAI','REST APIs'],cover:'/order.webp'},
 {id:'rag',category:'Applied AI',type:'Personal prototype',title:'Enterprise knowledge assistant',summary:'Exploring retrieval-augmented generation over document collections.',challenge:'Help people find relevant information across documents and website content.',approach:'Document processing, embeddings, retrieval and a grounded LLM response pipeline.',stack:['Python','LangChain','FAISS'],cover:'/rag.webp'},
 {id:'migration',category:'Digital engineering',type:'Custom web tool',title:'Migration Validation Tool',summary:'Compare a live website with its staging build before launch and get a scored, prioritised report.',challenge:'Website migrations break things quietly: images get swapped, SEO tags go missing, forms lose labels and layouts shift. Checking every page by hand is slow and easy to get wrong.',approach:'The tool takes the production URL as the source of truth and the staging or UAT URL as the candidate, crawls both, matches pages and compares them across seven areas. Each difference is scored by severity, producing a health score and a clear launch verdict.',stack:['Web crawling','Visual comparison','SEO and accessibility checks','Markdown reports'],cover:'/migration-validation-tool.webp'},
];

export const capabilities: Capability[] = [
 {symbol:'⌘',title:'Digital engineering',description:'Headless experiences, application modernisation and service integration.',tools:['React','Next.js','Sitecore','Contentful']},
 {symbol:'◈',title:'Cloud transformation',description:'Cloud-native design, orchestration and enterprise integration.',tools:['Azure','Functions','Logic Apps','Key Vault']},
 {symbol:'✳',title:'Applied AI',description:'Experimenting with knowledge assistants and tool-using agent workflows.',tools:['Azure OpenAI','LangChain','CrewAI','RAG']},
 {symbol:'◎',title:'Technology leadership',description:'Architecture governance, programme delivery and business-led technology strategy.',tools:['Solution design','Product ownership','Delivery']}
];

// Selected credentials listed on the public LinkedIn profile /in/jagatheeshj.
// Dates are omitted where the public listing did not expose them.
export const credentials: Credential[] = [
 {name:'Google AI',issuer:'Google',date:'June 2026'},
 {name:'AI for Research and Insights',issuer:'Google',date:'May 2026'},
 {name:'Certificate of completion: Claude 101',issuer:'Anthropic',date:'May 2026'},
 {name:'Content Hub Business User Skills Badge (2025)',issuer:'Sitecore',date:'February 2026'},
 {name:'SitecoreAI Basics Knowledge Badge (2025)',issuer:'Sitecore',date:'January 2026'},
 {name:'Contentful Certified Professional',issuer:'Contentful',date:'August 2022'},
 {name:'Salesforce.com Certified Administrator',issuer:'Salesforce',date:'October 2014'},
 {name:'Sitecore Content Hub',issuer:'Sitecore',date:'November 2021'}
];
