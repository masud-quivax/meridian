import type { NextConfig } from "next";
const config: NextConfig = { async redirects() { return [{source:"/index.html",destination:"/",permanent:true},{source:"/about.html",destination:"/about",permanent:true},{source:"/services.html",destination:"/services",permanent:true},{source:"/contact.html",destination:"/contact",permanent:true}]; } };
export default config;
