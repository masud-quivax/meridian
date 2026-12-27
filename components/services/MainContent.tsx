export default function MainContent() {
  return (
    <main className={"flex-1"}>

<section className={"bg-light-surface-bright py-section-std-mob md:py-section-std-tab lg:py-section-std-desk section-standard"} id={"services"}>
<div className={"max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl flex flex-col gap-gutter-lg md:gap-gutter-xl lg:gap-section-compact-mob site-container section-stack"} data-reveal={"rise"}>
<div className={"flex flex-col items-start gap-gutter-md md:gap-gutter-lg"}>
<h2 className={"font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"}>{"\n              Practice "}<span className={"text-emerald-accent"}>{"Areas"}</span>
</h2>

<div aria-label={"Filter practice areas"} className={"flex flex-wrap items-center gap-gutter-sm"} role={"tablist"}>
<button className={"filter-btn rounded-full bg-light-primary text-light-on-primary px-gutter-md py-gutter-xs font-label text-label-lg transition-colors duration-state-change"} data-filter={"all"} type={"button"}>{"All Practices"}</button>
<button className={"filter-btn rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60 px-gutter-md py-gutter-xs font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container"} data-filter={"capital"} type={"button"}>{"Capital & M&A"}</button>
<button className={"filter-btn rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60 px-gutter-md py-gutter-xs font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container"} data-filter={"tax"} type={"button"}>{"Tax & Entity"}</button>
<button className={"filter-btn rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60 px-gutter-md py-gutter-xs font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container"} data-filter={"operations"} type={"button"}>{"Operations & CFO"}</button>
</div>
</div>
<div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl items-stretch section-grid"} id={"practice-grid"}>
<article className={"practice-card h-full rounded-lg bg-light-surface-container-low p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg border border-light-outline-variant/40 service-card content-card"} data-category={"capital"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright text-emerald-accent border border-light-outline-variant/50"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"monitoring"}</span>
</div>
<h3 className={"font-headline text-title-lg text-light-on-surface"} data-design-text-token={"title-lg"}>{"Capital & M&A Advisory"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                  Quality of earnings, buy-side diligence, valuation modeling, and 100-day post-merger integration.\n                "}</p>
</div>
<ul className={"pt-gutter-md border-t border-light-outline-variant/40 flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"}>
<li>{"• Sell-side readiness & data room prep"}</li>
<li>{"• Synergy tracking & integration PMO"}</li>
</ul>
</article>
<article className={"practice-card h-full rounded-lg bg-emerald-accent text-on-emerald-accent p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg service-card content-card"} data-category={"tax"} data-component-id={"card-featured"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<div className={"flex items-center justify-between"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright/15 text-on-emerald-accent"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"account_balance"}</span>
</div>
<span className={"rounded-full bg-light-surface-bright text-light-primary px-gutter-md py-gutter-xs font-label text-label-md"} data-design-text-token={"label-md"}>{"Core Practice"}</span>
</div>
<h3 className={"font-headline text-title-lg text-on-emerald-accent"} data-design-text-token={"title-lg"}>{"Corporate Tax Strategy"}</h3>
<p className={"font-body text-body-md text-on-emerald-accent/90"} data-design-text-token={"body-md"}>{"\n                  Multi-state and federal tax architecture engineered to protect operating cash flow and equity value.\n                "}</p>
</div>
<ul className={"pt-gutter-md border-t border-on-emerald-accent/20 flex flex-col gap-gutter-xs font-body text-body-sm text-on-emerald-accent/90"}>
<li>{"• R&D credit & QSBS qualification"}</li>
<li>{"• Nexus & transfer pricing compliance"}</li>
</ul>
</article>
<article className={"practice-card h-full rounded-lg bg-light-surface-container-low p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg border border-light-outline-variant/40 service-card content-card"} data-category={"operations"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright text-emerald-accent border border-light-outline-variant/50"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"account_tree"}</span>
</div>
<h3 className={"font-headline text-title-lg text-light-on-surface"} data-design-text-token={"title-lg"}>{"Operating Model Redesign"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                  Streamlining unit economics, pricing architecture, and cross-functional decision rights at scale.\n                "}</p>
</div>
<ul className={"pt-gutter-md border-t border-light-outline-variant/40 flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"}>
<li>{"• Margin diagnostics by SKU & cohort"}</li>
<li>{"• Organizational span-of-control review"}</li>
</ul>
</article>
<article className={"practice-card h-full rounded-lg bg-light-surface-container-low p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg border border-light-outline-variant/40 service-card content-card"} data-category={"tax"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright text-emerald-accent border border-light-outline-variant/50"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"domain"}</span>
</div>
<h3 className={"font-headline text-title-lg text-light-on-surface"} data-design-text-token={"title-lg"}>{"Entity & Holding Structuring"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                  Clean governance frameworks for C-Corps, holding companies, and joint-venture partnerships.\n                "}</p>
</div>
<ul className={"pt-gutter-md border-t border-light-outline-variant/40 flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"}>
<li>{"• LLC-to-C-Corp conversions"}</li>
<li>{"• Cap table & subsidiary governance"}</li>
</ul>
</article>
<article className={"practice-card h-full rounded-lg bg-light-surface-container-low p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg border border-light-outline-variant/40 service-card content-card"} data-category={"operations"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright text-emerald-accent border border-light-outline-variant/50"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"query_stats"}</span>
</div>
<h3 className={"font-headline text-title-lg text-light-on-surface"} data-design-text-token={"title-lg"}>{"FP&A & Treasury Planning"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                  Rolling 13-week cash forecasting, working capital optimization, and board-level KPI dashboards.\n                "}</p>
</div>
<ul className={"pt-gutter-md border-t border-light-outline-variant/40 flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"}>
<li>{"• Driver-based 3-statement modeling"}</li>
<li>{"• Covenant & liquidity stress testing"}</li>
</ul>
</article>
<article className={"practice-card h-full rounded-lg bg-light-surface-container-low p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg border border-light-outline-variant/40 service-card content-card"} data-category={"capital"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright text-emerald-accent border border-light-outline-variant/50"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"handshake"}</span>
</div>
<h3 className={"font-headline text-title-lg text-light-on-surface"} data-design-text-token={"title-lg"}>{"Fractional CFO Desk"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                  Embedded senior finance leadership during Series B+ raises, debt refinancing, or leadership transitions.\n                "}</p>
</div>
<ul className={"pt-gutter-md border-t border-light-outline-variant/40 flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"}>
<li>{"• Institutional investor deck & diligence"}</li>
<li>{"• Permanent CFO search & onboarding"}</li>
</ul>
</article>
</div>
</div>
</section>

<section className={"bg-light-surface py-section-std-mob md:py-section-std-tab lg:py-section-std-desk border-t border-light-outline-variant/40 section-standard"} id={"case-studies"}>
<div className={"max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl flex flex-col gap-gutter-lg md:gap-gutter-xl lg:gap-section-compact-mob site-container section-stack"} data-reveal={"rise"}>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md max-w-2xl"}>
<span className={"font-label text-label-md text-emerald-accent"}>{"Selected Mandates"}</span>
<h2 className={"font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"}>{"\n              Documented outcomes across "}<span className={"text-light-on-surface-variant"}>{"complex engagements"}</span>
</h2>
</div>
<div className={"flex flex-col gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl"}>

<article className={"rounded-xl bg-light-surface-bright border border-light-outline-variant/50 p-gutter-20 md:p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-40 lg:gap-gutter-2xl items-center content-card"}>
<div className={"lg:col-span-7 flex flex-col gap-gutter-md md:gap-gutter-20 lg:gap-gutter-lg"}>
<div className={"flex items-center gap-gutter-md"}>
<span className={"font-label text-label-sm text-emerald-accent"}>{"LOGISTICS & SUPPLY CHAIN"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"· 16-Week Mandate"}</span>
</div>
<h3 className={"font-headline text-headline-md text-light-on-surface"}>{"Kestrel Logistics: Working Capital & Tax Restructuring"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant text-pretty"}>{"\n                  Consolidated seven regional operating entities, renegotiated carrier payment terms, and implemented rolling 13-week treasury visibility ahead of a $65M credit facility renewal.\n                "}</p>
</div>
<div className={"lg:col-span-5 grid grid-cols-2 gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl border-t lg:border-t-0 lg:border-l border-light-outline-variant/40 pt-gutter-lg lg:pt-0 lg:pl-gutter-2xl"}>
<div className={"flex flex-col gap-gutter-xs"}>
<span className={"font-display text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums"}>{"$4.2M"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"Working capital unlocked"}</span>
</div>
<div className={"flex flex-col gap-gutter-xs"}>
<span className={"font-display text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums"}>{"19%"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"Effective tax rate reduction"}</span>
</div>
</div>
</article>

<article className={"rounded-xl bg-light-surface-bright border border-light-outline-variant/50 p-gutter-20 md:p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-40 lg:gap-gutter-2xl items-center content-card"}>
<div className={"lg:col-span-7 flex flex-col gap-gutter-md md:gap-gutter-20 lg:gap-gutter-lg"}>
<div className={"flex items-center gap-gutter-md"}>
<span className={"font-label text-label-sm text-emerald-accent"}>{"INDUSTRIAL MANUFACTURING"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"· Post-Merger Integration"}</span>
</div>
<h3 className={"font-headline text-headline-md text-light-on-surface"}>{"Hamilton Group: Dual-Plant Acquisition Integration"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant text-pretty"}>{"\n                  Led financial close harmonization, ERP chart-of-accounts unification, and SKU-level margin rationalization across two acquired Midwest manufacturing facilities.\n                "}</p>
</div>
<div className={"lg:col-span-5 grid grid-cols-2 gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl border-t lg:border-t-0 lg:border-l border-light-outline-variant/40 pt-gutter-lg lg:pt-0 lg:pl-gutter-2xl"}>
<div className={"flex flex-col gap-gutter-xs"}>
<span className={"font-display text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums"}>{"640 bps"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"EBITDA margin expansion"}</span>
</div>
<div className={"flex flex-col gap-gutter-xs"}>
<span className={"font-display text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums"}>{"90 Days"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"Full ERP & reporting cutover"}</span>
</div>
</div>
</article>
</div>
</div>
</section>

<section className={"bg-light-surface pb-section-std-mob md:pb-section-std-tab lg:pb-section-std-desk section-cta"}>
<div className={"max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl site-container"}>
<div className={"rounded-xl bg-hero-surface text-on-hero-surface p-gutter-20 md:p-gutter-xl lg:p-section-compact-mob flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg md:gap-gutter-40 lg:gap-gutter-2xl cta-panel"} data-reveal={"rise"}>
<div className={"flex flex-col gap-gutter-md md:gap-gutter-20 lg:gap-gutter-lg max-w-xl"}>
<h2 className={"font-headline text-headline-lg-mobile md:text-headline-lg text-on-hero-surface text-balance"}>{"\n                Discuss your upcoming "}<span className={"text-on-hero-muted"}>{"mandate with a partner"}</span>
</h2>
<p className={"font-body text-body-md text-on-hero-muted text-pretty"}>{"\n                Schedule a confidential 30-minute consultation to scope your timeline, deliverables, and team fit.\n              "}</p>
</div>
<a className={"inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-surface-bright text-light-primary px-gutter-xl py-gutter-md font-label text-label-lg shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container"} data-component-id={"button-primary"} data-component-type={"button"} data-component-variant={"primary"} href={"/contact"}>
<span data-design-text-token={"label-lg"}>{"Book an Appointment"}</span>
</a>
</div>
</div>
</section>
</main>
  );
}
