import type { ReactNode } from "react";
import "@/styles/base.css";
import "@/styles/fonts.css";
import "@/styles/motion.css";
import "@/styles/layout.css";
import "@/styles/original-inline.css";
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className="scroll-smooth"><body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-emerald-accent selection:text-on-emerald-accent">{children}</body></html>;
}
