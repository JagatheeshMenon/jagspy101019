export type Node = {label:string;kind:string;detail:string;description:string};
export type Flow = {title:string; nodes:Node[]; note?:string};
export const diagrams:Record<string,Flow[]> = {
 digital: [
  {title:'Digital experience', nodes:[
   {label:'Visitor',kind:'Request',detail:'Web or mobile',description:'A visitor requests content or a digital service through the portal.'},
   {label:'Next.js',kind:'Experience',detail:'Headless frontend',description:'The frontend assembles the experience independently of the legacy CMS.'},
   {label:'Sitecore XM Cloud & APIs',kind:'Integration',detail:'Content and services',description:'Content comes from the headless CMS; service integrations provide application data and capabilities as needed.'},
   {label:'Digital experience',kind:'Response',detail:'Rendered page',description:'The frontend presents the combined content and services to the visitor.'}
  ]}
 ],
 vaccine: [
  {title:'Hourly data integration', nodes:[
   {label:'Azure Logic Apps',kind:'Orchestration',detail:'Hourly schedule',description:'A scheduled workflow initiates data retrieval. API keys are managed through Azure Key Vault.'},
   {label:'Third-party API',kind:'Source',detail:'Geographic severity',description:'Retrieve zone, country and city severity data from the external API.'},
   {label:'Azure Functions',kind:'Transform',detail:'Process records',description:'Transform the incoming records into the agreed reporting format.'},
   {label:'SharePoint',kind:'Storage',detail:'CSV output',description:'Write the transformed data as CSV files to SharePoint.'},
   {label:'Tableau',kind:'Reporting',detail:'Severity insights',description:'The reporting layer consumes the CSV data for geographic severity analysis.'}
  ],note:'Azure Key Vault protects API credentials; failed integration messages can be routed to a dead-letter queue.'}
 ],
 order: [
  {title:'Cancellation & refund',nodes:[
   {label:'Customer request',kind:'Input',detail:'Order number',description:'The customer requests an order cancellation in natural language, including the order number.'},
   {label:'CrewAI agent',kind:'Intent',detail:'Classify and route',description:'The agent classifies the request and routes it to the cancellation workflow.'},
   {label:'Cancel order API',kind:'Tool call',detail:'Order service',description:'The cancellation service receives the order request.'},
   {label:'Human approval',kind:'Decision gate',detail:'Approve or stop',description:'The workflow waits for human approval before proceeding to the refund service. If approval is denied, the refund path stops.'},
   {label:'Refund service',kind:'Approved path',detail:'Trigger refund',description:'The refund service is invoked only when the preceding approval succeeds.'}
  ],note:'This is the prototype’s approved cancellation path. No refund is triggered when approval is denied.'},
  {title:'Address update',nodes:[
   {label:'Customer request',kind:'Input',detail:'Order and address',description:'The customer asks to update the delivery address and identifies their order.'},
   {label:'CrewAI agent',kind:'Intent',detail:'Classify and route',description:'The agent recognises the address-update intent and selects its workflow.'},
   {label:'Address update API',kind:'Tool call',detail:'Order service',description:'The address-update service receives the requested change.'},
   {label:'Service response',kind:'Outcome',detail:'Return status',description:'The service response determines the status shown back to the customer.'}
  ]}
 ],
 rag: [
  {title:'Document ingestion',nodes:[
   {label:'Documents',kind:'Source',detail:'PDFs and web content',description:'Collect the documents and content used as the knowledge base.'},
   {label:'Text processing',kind:'Prepare',detail:'Extract and chunk',description:'Extract text and divide it into manageable chunks suitable for retrieval.'},
   {label:'Embeddings',kind:'Represent',detail:'Semantic vectors',description:'Convert document chunks into vector representations.'},
   {label:'FAISS',kind:'Index',detail:'Vector search',description:'Store the representations in a searchable index linked to the source chunks.'}
  ]},
  {title:'Question answering',nodes:[
   {label:'User question',kind:'Input',detail:'Natural language',description:'Receive the user’s question.'},
   {label:'Embed query',kind:'Represent',detail:'Semantic vector',description:'Represent the question in the same embedding space as the indexed knowledge.'},
   {label:'FAISS retrieval',kind:'Retrieve',detail:'Relevant chunks',description:'Retrieve the source passages most relevant to the question.'},
   {label:'LLM',kind:'Generate',detail:'Question + context',description:'Provide the question and retrieved context to the model to generate an answer.'},
   {label:'Grounded answer',kind:'Response',detail:'Retrieved evidence',description:'Return a response grounded in the retrieved knowledge; actual quality depends on retrieval and model behaviour.'}
  ]}
 ]
};
