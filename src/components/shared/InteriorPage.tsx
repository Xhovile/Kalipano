import type { ReactNode } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

type Props = { eyebrow:string; title:string; intro:string; children:ReactNode };
export default function InteriorPage({eyebrow,title,intro,children}:Props) {
  return <><SiteHeader /><main id="top"><section className="interior-hero"><div className="page-width"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{intro}</p></div></section><div className="interior-content page-width">{children}</div></main><SiteFooter /></>;
}
