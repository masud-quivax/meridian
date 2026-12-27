import type { Metadata } from "next";
import Interactions from "@/components/Interactions";
import Header from "@/components/contact/Header";
import Hero from "@/components/contact/Hero";
import MainContent from "@/components/contact/MainContent";
import Footer from "@/components/contact/Footer";
export const metadata: Metadata = { title: "Book a Strategy Call — Meridian Advisory" };
export default function Page() { return (<div className="page-shell"><Header /><Hero /><MainContent /><Footer /><Interactions /></div>); }
