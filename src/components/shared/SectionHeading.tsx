type Props = { eyebrow:string; title:string; text?:string; light?:boolean };
export default function SectionHeading({ eyebrow,title,text,light=false }:Props) {
  return <div className={"section-heading" + (light ? " section-heading--light" : "")}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text ? <p>{text}</p> : null}</div>;
}
