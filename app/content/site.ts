// Site-wide copy: navigation, section headings and the text of fixed sections.
// Edit wording here; components only handle layout.

// A section heading: the lead words, then an italic gold accent.
// lineBreak puts the accent on its own line.
export type Heading = {lead: string; accent: string; lineBreak?: boolean};

export const social = {
 linkedin: 'https://www.linkedin.com/in/jagatheeshj',
 email: 'jagatheeshmenon@gmail.com'
};

export const navLinks = [
 {label: 'Journey', id: 'journey'},
 {label: 'Selected work', id: 'work'},
 {label: 'Credentials', id: 'education'},
 {label: 'Contact', id: 'contact'}
];

export const hero = {
 name: 'JAGATHEESH JANARDHANAN',
 headline: {lines: ['Architecting today.', 'Engineering'], accent: 'tomorrow.'},
 subtitle: ['Digital engineering', 'Cloud transformation', 'Applied AI'],
 description: '23+ years turning complex business challenges into thoughtful technology solutions.',
 actions: [
  {label: 'Explore my work', href: '#work', variant: 'primary'},
  {label: 'My journey', href: '#journey', variant: 'secondary'}
 ],
 location: 'London, United Kingdom',
 scrollLabel: 'Scroll to explore',
 tagline: 'STRATEGY. ARCHITECTURE. DELIVERY.',
 portrait: {
  src: '/jagatheesh-aws-summit.webp',
  width: 767,
  height: 1024,
  alt: 'Jagatheesh Janardhanan at AWS Summit London',
  caption: 'AWS Summit · London'
 }
};

// Headline numbers shown in the card under the hero.
export const glance = {
 title: 'Career at a glance',
 stats: [
  {value: 23, suffix: '+', label: 'Years of IT experience'},
  {value: 70, suffix: '+', label: 'Microservices delivered'},
  {value: 4, suffix: '', label: 'Core technology domains'},
  {value: 3, suffix: '', label: 'Global technology consultancies'}
 ],
 employers: ['Accenture', 'TCS', 'LTM']
};

export const journey = {
 kicker: 'Career journey',
 heading: {lead: 'Built through', accent: 'experience.'} as Heading
};

export const expertise = {
 kicker: 'Expertise',
 heading: {lead: 'Connected', accent: 'capabilities.'} as Heading
};

// Interactive technology ecosystem video, shown beside the career card under the hero.
export const ecosystem = {
 video: {
  src: '/assets/videos/myskillset.mp4',
  label: 'Interactive technology ecosystem video'
 }
};

export const work = {
 kicker: 'Selected work',
 heading: {lead: 'From challenge', accent: 'to solution.'} as Heading,
 filterLabel: 'Filter projects',
 allFilter: 'All'
};

export const education = {
 kicker: 'Education & credentials',
 heading: {lead: 'Always', accent: 'evolving.'} as Heading,
 feature: {
  label: 'Academic studies',
  title: "Master's studies in Computer Science, from University of Bath, Bath",
  institution: 'University of Bath',
  logo: '/university-of-bath.png',
  text: 'Ongoing postgraduate studies alongside professional development in applied AI and modern software engineering.'
 },
 credentialsHeading: 'Selected professional credentials',
 profileLink: 'View credentials on LinkedIn'
};

export const contact = {
 kicker: 'Contact',
 heading: {lead: "Let's build", accent: 'what comes next.', lineBreak: true} as Heading,
 text: 'Open to conversations about digital engineering, architecture, cloud transformation and applied AI.',
 emailLabel: 'Send me an email',
 linkedinLabel: 'Connect on LinkedIn'
};

export const footer = {
 brand: 'SHRADYASH',
 tagline: 'Inspired by family. Driven by purpose.',
 copyright: 'Jagatheesh Janardhanan',
 backToTop: 'Back to top ↑'
};

export const brand = {
 logo: '/spy-monogram.webp',
 wordmark: 'SHRADYASH'
};
