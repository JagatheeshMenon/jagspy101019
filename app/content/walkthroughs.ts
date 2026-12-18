// Step-by-step walkthrough data for case studies. Each route is one story
// through a diagram; stage boxes and lines are positions on the 1672x941 artwork.

export type Stage = {name:string; text:string; line:string; boxes:number[][]};
export type Route = {button:string; heading:string; stages:Stage[]; accent?:string; finalAccent?:string};
export type Walkthrough = {label:string; image:string; alt:string; routes:Route[]};

const digitalStages=[
 {name:'Visit',text:'A visitor opens the website on a laptop or phone.',line:'M374 609H413',boxes:[[98,675,181,55],[402,678,429,53]]},
 {name:'Request',text:'When the CDN needs a fresh page, it forwards the request to the Next.js server.',line:'M661 349V312Q661 301 672 301H900 M1036 317V381',boxes:[[899,251,290,64],[894,385,283,91]]},
 {name:'Credentials',text:'The server obtains the credentials it needs from the secrets manager. These stay on the server.',line:'M1366 302V328Q1366 340 1354 340H1131Q1120 340 1120 351V380',boxes:[[1261,230,278,72],[894,385,283,91]]},
 {name:'Content',text:'The server requests published pages, articles and media from the headless CMS through its content API.',line:'M1046 481V577V481',boxes:[[910,581,461,205],[894,385,283,91]]},
 {name:'Services',text:'When the page needs business data, the server calls the relevant backend API and receives its response.',line:'M1179 429H1222 M1462 429H1499H1462 M1222 429H1179',boxes:[[1225,385,236,83],[1502,389,146,74]]},
 {name:'Delivery',text:'Next.js renders the page. Cloud hosting and the CDN deliver it to the visitor’s browser.',line:'M1036 381V317 M900 301H672Q661 301 661 312V349',boxes:[[899,251,290,64],[425,358,335,289]]}
];
const common=[
 {name:'Credentials',text:'Azure Logic Apps retrieves the API credentials from Azure Key Vault.',line:'M538 383V441',boxes:[[440,299,288,81],[442,444,192,207]]},
 {name:'Request',text:'Every hour, Logic Apps requests geographic severity data from the third-party API.',line:'M439 519H323',boxes:[[442,444,192,207],[20,366,297,407]]},
 {name:'Response',text:'The API returns severity levels for each location to the workflow.',line:'M322 584H438',boxes:[[20,366,297,407],[442,444,192,207]]},
 {name:'Validation',text:'Azure Functions checks the incoming records and transforms valid data into the reporting format.',line:'M636 549H674',boxes:[[442,444,192,207],[676,444,169,207]]}
];
const reporting=[...common,
 {name:'CSV export',text:'Azure Functions sends the transformed CSV output to SharePoint for storage.',line:'M847 549H930',boxes:[[676,444,169,207],[932,444,169,207]]},
 {name:'Tableau',text:'Tableau reads the stored CSV data so analysts can compare severity levels across regions.',line:'M1102 549H1150',boxes:[[932,444,169,207],[1133,348,530,476]]}
];
const failures=[...common,
 {name:'Failed messages',text:'When processing fails, the message goes to the dead-letter queue for review. It stays out of the reporting output.',line:'M764 653V704',boxes:[[676,444,169,207],[588,708,356,83]]}
];
const request=(address:boolean)=>({
 name:'Request',text:address?'The customer supplies an order number and a new delivery address.':'The customer asks to cancel order #1234.',
 line:'M281 525H352',boxes:[[33,686,261,75],[358,365,267,331]]
});
const safeguards={name:'Safeguards',text:'The prototype recommends validating the request and limiting which tools the agent can call.',line:'M489 698V752',boxes:[[306,758,375,100]]};
const cancellation=[request(false),safeguards,
 {name:'Cancel order',text:'CrewAI identifies a cancellation request and routes it to the cancel order API.',line:'M625 523H645Q658 523 658 509V368Q658 355 671 355H713',boxes:[[358,365,267,331],[718,262,196,177]]},
 {name:'Review',text:'A human reviewer decides whether to approve the refund. The workflow waits for that decision.',line:'M915 355H968',boxes:[[718,262,196,177],[969,241,256,257]]}
];
const orderRoutes=[
 [...cancellation,{name:'Refund',text:'The reviewer approves the refund. The workflow now calls the refund service.',line:'M1226 308H1390',boxes:[[1248,259,122,38],[1396,219,245,159]]}],
 [...cancellation,{name:'Stop',text:'The reviewer denies the refund. The workflow ends without calling the refund service.',line:'M1229 454H1390',boxes:[[1260,407,100,37],[1396,400,250,103]]}],
 [request(true),safeguards,
  {name:'Update address',text:'CrewAI recognises the address change and routes it to the update address API.',line:'M625 523H645Q658 523 658 537V681Q658 699 677 699H783',boxes:[[358,365,267,331],[789,622,247,160]]},
  {name:'Confirmation',text:'Once the service confirms the change, the customer receives confirmation of the new delivery address.',line:'M1037 699H1119',boxes:[[789,622,247,160],[1125,624,350,151]]}]
];
const ragRoutes=[
 [
  {name:'Extract text',text:'The assistant extracts text from PDFs and web pages and splits it into smaller passages called chunks.',line:'M391 358H432',boxes:[[46,260,343,207],[434,271,258,168]]},
  {name:'Embed chunks',text:'An embedding model converts each passage into a vector that represents its meaning.',line:'M695 358H735',boxes:[[434,271,258,168],[737,271,267,168]]},
  {name:'Build index',text:'FAISS indexes the vectors. The application keeps each vector linked to its original passage and source.',line:'M1007 358H1050',boxes:[[737,271,267,168],[1053,264,352,191]]}
 ],
 [
  {name:'Question',text:'A user asks about the refund policy. The assistant converts the question into a vector using the same embedding model as the documents.',line:'M454 694H490',boxes:[[262,602,192,90],[491,618,187,146]]},
  {name:'Query',text:'The assistant sends the question vector to FAISS for similarity search.',line:'M681 694H719',boxes:[[491,618,187,146],[721,589,270,199]]},
  {name:'Search',text:'FAISS searches the index built during ingestion and returns identifiers for the closest matching passages.',line:'M870 581V462H1035Q1056 462 1071 455Q1056 462 1035 462H870V581',boxes:[[1053,264,352,191],[721,589,270,199]]},
  {name:'Retrieve',text:'The assistant uses those identifiers to look up the relevant source passages.',line:'M994 694H1030',boxes:[[721,589,270,199],[1031,606,141,166]]},
  {name:'Generate',text:'The language model receives the original question together with the retrieved policy text.',line:'M1174 693H1205',boxes:[[1031,606,141,166],[1205,589,164,199]]},
  {name:'Answer',text:'The assistant presents the answer alongside its source so the user can check the policy wording.',line:'M1370 693H1404',boxes:[[1205,589,164,199],[1405,568,239,235]]}
 ]
];

// Keyed by project id. A walkthrough with one route shows no route buttons.
// accent colours the diagram path; finalAccent colours the last stage (the outcome).
export const walkthroughs: Record<string, Walkthrough> = {
 digital: {
  label: 'Digital platform architecture walkthrough',
  image: '/platform.webp',
  alt: 'Visitors use a Next.js website delivered through a CDN. The server connects to a secrets manager, headless CMS and backend business APIs.',
  routes: [{button: 'How a page loads', heading: 'How a page loads', stages: digitalStages}]
 },
 vaccine: {
  label: 'Vaccine reporting walkthrough',
  image: '/vaccine.webp',
  alt: 'Hourly API data passes through Azure Logic Apps and Functions to SharePoint and Tableau. Failed messages enter a dead-letter queue.',
  routes: [
   {button: 'Hourly reporting', heading: 'From API to Tableau', stages: reporting},
   {button: 'Failure handling', heading: 'How failed messages are handled', stages: failures}
  ]
 },
 order: {
  label: 'Agentic order management walkthrough',
  image: '/order.webp',
  alt: 'CrewAI routes a customer request to cancellation with human refund approval or to an address update with customer confirmation.',
  routes: [
   {button: 'Refund approved', heading: 'Cancellation and human review', stages: orderRoutes[0], finalAccent: '#098349'},
   {button: 'Refund denied', heading: 'Cancellation and human review', stages: orderRoutes[1], finalAccent: '#ce303f'},
   {button: 'Address update', heading: 'Address change', stages: orderRoutes[2], finalAccent: '#098349'}
  ]
 },
 rag: {
  label: 'Enterprise knowledge assistant walkthrough',
  image: '/rag.webp',
  alt: 'PDFs and web content are split into passages and indexed in FAISS. A question retrieves relevant passages for the language model to answer with source references.',
  routes: [
   {button: 'Document ingestion', heading: 'From documents to FAISS', stages: ragRoutes[0]},
   {button: 'Question answering', heading: 'From question to answer', stages: ragRoutes[1], accent: '#7530b0'}
  ]
 }
};
