import type { Metadata } from "next";
import Interactions from "@/components/Interactions";
import Header from "@/components/about/Header";
import Hero from "@/components/about/Hero";
import MainContent from "@/components/about/MainContent";
import Footer from "@/components/about/Footer";
export const metadata: Metadata = { title: "About & Leadership — Meridian Advisory" };
export default function Page() { return (<div className="page-shell"><Header /><Hero /><MainContent /><Footer /><Interactions /></div>); }
