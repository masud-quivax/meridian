import type { Metadata } from "next";
import Interactions from "@/components/Interactions";
import Header from "@/components/index/Header";
import Hero from "@/components/index/Hero";
import MainContent from "@/components/index/MainContent";
import Footer from "@/components/index/Footer";
export const metadata: Metadata = { title: "Meridian Advisory — Corporate Strategy & Financial Advisory" };
export default function Page() { return (<div className="page-shell"><Header /><Hero /><MainContent /><Footer /><Interactions /></div>); }
