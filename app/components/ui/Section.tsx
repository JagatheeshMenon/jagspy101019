import type {ReactNode} from 'react';

// Page section wrapper. Every section fades in on scroll (see RevealObserver).
// variant adds a modifier class used by the stylesheet, e.g. "journey" or "lab".
export default function Section({id, variant, children}:{id:string; variant?:string; children:ReactNode}){
 const className=['section', variant, 'reveal'].filter(Boolean).join(' ');
 return <section id={id} className={className}>{children}</section>;
}
