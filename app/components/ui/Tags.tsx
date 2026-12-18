// Pill-style list of labels, e.g. a capability's tools or a project's stack.
export default function Tags({items}:{items:string[]}){
 return <div className="tags">{items.map(item=><span key={item}>{item}</span>)}</div>;
}
