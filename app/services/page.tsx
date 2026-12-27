import type { Metadata } from "next";
import Interactions from "@/components/Interactions";
import Header from "@/components/services/Header";
import Hero from "@/components/services/Hero";
import MainContent from "@/components/services/MainContent";
import Footer from "@/components/services/Footer";
export const metadata: Metadata = { title: "Services & Case Studies — Meridian Advisory" };
export default function Page() { return (<div className="page-shell"><Header /><Hero /><MainContent /><Footer /><Interactions /></div>); }
