import type { Metadata } from "next";
import InteriorPage from "@/components/shared/InteriorPage";
import DiningSection from "@/components/home/DiningSection";
export const metadata:Metadata={title:"Dining"};
export default function DiningPage(){return <InteriorPage eyebrow="DINE & GATHER" title="Good food. Good company." intro="Make time for a meal, a conversation and the comfort of good company."><DiningSection /></InteriorPage>;}
