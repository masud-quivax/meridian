export default function MainContent() {
  return (
    <main className={"flex-1"}>

<section className={"bg-light-surface-bright py-section-compact-mob md:py-section-compact-tab lg:py-section-compact-desk border-b border-light-outline-variant/40 section-compact"}>
<div className={"max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl flex flex-col gap-gutter-lg md:gap-gutter-xl site-container section-stack"}>

<div className={"grid grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl section-grid"}>
<div className={"flex flex-col gap-gutter-xs"} data-reveal={"rise"}>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"Capital Advised"}</span>
<span className={"font-display text-mono-metric-mobile md:text-mono-metric text-light-primary tabular-nums"}>{"$280M"}</span>
</div>
<div className={"flex flex-col gap-gutter-xs"} data-reveal={"rise"}>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"Average Margin Lift"}</span>
<span className={"font-display text-mono-metric-mobile md:text-mono-metric text-light-primary tabular-nums"}>{"68%"}</span>
</div>
<div className={"flex flex-col gap-gutter-xs"} data-reveal={"rise"}>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"Client Retention Rate"}</span>
<span className={"font-display text-mono-metric-mobile md:text-mono-metric text-light-primary tabular-nums"}>{"95%"}</span>
</div>
<div className={"flex flex-col gap-gutter-xs"} data-reveal={"rise"}>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"Mandates Completed"}</span>
<span className={"font-display text-mono-metric-mobile md:text-mono-metric text-light-primary tabular-nums"}>{"300+"}</span>
</div>
</div>

<div className={"grid grid-cols-1 lg:grid-cols-12 pt-gutter-lg md:pt-gutter-xl border-t border-light-outline-variant/40 section-grid"}>
<div className={"hidden lg:block lg:col-span-5"}></div>
<div className={"lg:col-span-7"}>
<p className={"font-headline text-headline-sm md:text-headline-md text-light-on-surface text-pretty"} data-reveal={"rise"}>{"\n                Our mission is to build durable enterprise value by pairing institutional financial rigor with "}<span className={"text-light-on-surface-variant"}>{"pragmatic, operator-first execution."}</span>
</p>
</div>
</div>
</div>
</section>

<section className={"bg-light-surface py-section-std-mob md:py-section-std-tab lg:py-section-std-desk section-standard"} id={"about"}>
<div className={"max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl site-container"}>
<div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-40 lg:gap-gutter-2xl items-center section-grid"}>
<div className={"lg:col-span-6"} data-reveal={"rise"}>
<div className={"rounded-xl overflow-hidden bg-light-surface-container-low border border-light-outline-variant/40"}>
<img alt={"Meridian Advisory partners reviewing strategy documents in boardroom"} className={"w-full h-auto object-cover aspect-[16/10] lg:aspect-[5/4] media-ratio"} src={"/assets/meridian_advisory_home/image_5.png"} />
</div>
</div>
<div className={"lg:col-span-6 flex flex-col items-start gap-gutter-lg lg:gap-gutter-xl"}>
<div className={"flex flex-col gap-gutter-md md:gap-gutter-20 lg:gap-gutter-lg"}>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<span className={"inline-flex items-center gap-gutter-xs font-label text-label-md text-emerald-accent"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-title-md"}>{"add"}</span>
<span>{"About Us"}</span>
</span>
<h2 className={"font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"} data-reveal={"heading"}>{"\n                    We value your business as much as you do — "}<span className={"text-light-on-surface-variant"}>{"that's why we deliver measurable results"}</span>
</h2>
</div>
<p className={"font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty"} data-reveal={"subheading"}>{"\n                  Backed by decades of experience across corporate finance, multi-state tax advisory, and operating restructurings, Meridian partners directly with CEOs and boards to turn complexity into clear, defensible strategy.\n                "}</p>
</div>

<a className={"inline-flex items-center gap-gutter-md rounded-full bg-light-primary text-light-on-primary pl-gutter-lg pr-gutter-xs py-gutter-xs font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container"} data-component-id={"button-with-icon-light"} data-component-type={"button"} data-component-variant={"with-icon"} href={"/services"}>
<span data-design-text-token={"label-lg"}>{"Explore Our Practice"}</span>
<span aria-hidden={"true"} className={"inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-accent text-on-emerald-accent"}>
<span className={"material-symbols-outlined text-title-md"}>{"arrow_forward"}</span>
</span>
</a>
<div className={"w-full grid grid-cols-1 sm:grid-cols-2 gap-gutter-md md:gap-gutter-lg"}>
<div className={"rounded-lg bg-light-surface-bright border border-light-outline-variant/50 p-gutter-20 md:p-gutter-lg flex items-start gap-gutter-12 md:gap-gutter-md"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-title-lg text-emerald-accent"}>{"badge"}</span>
<div className={"flex flex-col gap-gutter-xs"}>
<span className={"font-headline text-label-lg text-light-on-surface"}>{"Advisory Charter"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"Licensed CPA & Fiduciary Desk"}</span>
</div>
</div>
<div className={"rounded-lg bg-light-surface-bright border border-light-outline-variant/50 p-gutter-20 md:p-gutter-lg flex items-start gap-gutter-12 md:gap-gutter-md"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-title-lg text-emerald-accent"}>{"location_on"}</span>
<div className={"flex flex-col gap-gutter-xs"}>
<span className={"font-headline text-label-lg text-light-on-surface"}>{"Offices"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"New York & San Francisco"}</span>
</div>
</div>
</div>
</div>
</div>
</div>
</section>

<section className={"bg-light-surface-bright py-section-std-mob md:py-section-std-tab lg:py-section-std-desk section-standard"} id={"services"}>
<div className={"max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl flex flex-col gap-gutter-lg md:gap-gutter-xl lg:gap-section-compact-mob site-container section-stack"} data-reveal={"rise"}>
<div className={"flex flex-col gap-gutter-md md:gap-gutter-20 lg:gap-gutter-lg max-w-xl"}>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<span className={"inline-flex items-center gap-gutter-xs font-label text-label-md text-emerald-accent"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-title-md"}>{"add"}</span>
<span>{"Practice Areas"}</span>
</span>
<h2 className={"font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"}>{"\n                Services "}<span className={"text-emerald-accent"}>{"Offered"}</span>
</h2>
</div>
<p className={"font-body text-body-md text-light-on-surface-variant text-pretty"}>{"\n              Comprehensive financial and strategic advisory tailored to your company's stage, capital structure, and growth targets.\n            "}</p>
</div>
<div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl items-stretch section-grid"}>

<article className={"h-full rounded-lg bg-light-surface-container-low p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl border border-light-outline-variant/40 service-card content-card"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright text-emerald-accent border border-light-outline-variant/50"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"monitoring"}</span>
</div>
<div className={"flex flex-col gap-gutter-sm"}>
<h3 className={"font-headline text-title-lg text-light-on-surface"} data-design-text-token={"title-lg"}>{"Capital & M&A Advisory"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                  Buy-side diligence, valuation modeling, and post-merger integration for mid-market transactions.\n                "}</p>
</div>
</article>

<article className={"h-full rounded-lg bg-emerald-accent text-on-emerald-accent p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl service-card content-card"} data-component-id={"card-featured"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"flex items-center justify-between"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright/15 text-on-emerald-accent"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"account_balance"}</span>
</div>
</div>
<div className={"flex flex-col gap-gutter-sm"}>
<h3 className={"font-headline text-title-lg text-on-emerald-accent"} data-design-text-token={"title-lg"}>{"Corporate Tax Strategy"}</h3>
<p className={"font-body text-body-md text-on-emerald-accent/90"} data-design-text-token={"body-md"}>{"\n                  Multi-state and federal tax architecture engineered to protect operating cash flow and equity value.\n                "}</p>
</div>
</article>

<article className={"h-full rounded-lg bg-light-surface-container-low p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl border border-light-outline-variant/40 service-card content-card"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright text-emerald-accent border border-light-outline-variant/50"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"account_tree"}</span>
</div>
<div className={"flex flex-col gap-gutter-sm"}>
<h3 className={"font-headline text-title-lg text-light-on-surface"} data-design-text-token={"title-lg"}>{"Operating Model Redesign"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                  Streamlining unit economics, pricing architecture, and cross-functional accountability at scale.\n                "}</p>
</div>
</article>

<article className={"h-full rounded-lg bg-light-surface-container-low p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl border border-light-outline-variant/40 service-card content-card"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright text-emerald-accent border border-light-outline-variant/50"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"domain"}</span>
</div>
<div className={"flex flex-col gap-gutter-sm"}>
<h3 className={"font-headline text-title-lg text-light-on-surface"} data-design-text-token={"title-lg"}>{"Entity & Holding Structuring"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                  Clean governance frameworks for C-Corps, holding companies, and joint-venture partnerships.\n                "}</p>
</div>
</article>

<article className={"h-full rounded-lg bg-light-surface-container-low p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl border border-light-outline-variant/40 service-card content-card"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright text-emerald-accent border border-light-outline-variant/50"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"query_stats"}</span>
</div>
<div className={"flex flex-col gap-gutter-sm"}>
<h3 className={"font-headline text-title-lg text-light-on-surface"} data-design-text-token={"title-lg"}>{"FP&A & Treasury Planning"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                  Rolling 13-week cash forecasting, working capital optimization, and board-level KPI dashboards.\n                "}</p>
</div>
</article>

<article className={"h-full rounded-lg bg-light-surface-container-low p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl border border-light-outline-variant/40 service-card content-card"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"}>
<div className={"inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-bright text-emerald-accent border border-light-outline-variant/50"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"handshake"}</span>
</div>
<div className={"flex flex-col gap-gutter-sm"}>
<h3 className={"font-headline text-title-lg text-light-on-surface"} data-design-text-token={"title-lg"}>{"Fractional CFO Desk"}</h3>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                  Embedded senior finance leadership during Series B+ raises, debt refinancing, or leadership transitions.\n                "}</p>
</div>
</article>
</div>
</div>
</section>

<section className={"bg-hero-surface text-on-hero-surface py-section-std-mob md:py-section-std-tab lg:py-section-std-desk section-standard"} id={"impact"}>
<div className={"max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl flex flex-col gap-gutter-lg md:gap-gutter-xl lg:gap-section-compact-mob site-container section-stack"} data-reveal={"rise"}>
<div className={"text-center max-w-2xl mx-auto flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<span className={"font-label text-label-md text-on-hero-muted"}>{"Measured Outcomes"}</span>
<h2 className={"font-headline text-headline-lg-mobile md:text-headline-lg text-on-hero-surface text-balance"}>{"\n              The value behind every partnership is "}<span className={"text-on-hero-muted"}>{"turning strategy into impact"}</span>
</h2>
</div>

<div className={"grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl items-stretch section-grid impact-grid"}>

<article className={"md:col-span-4 rounded-lg bg-light-primary-container border border-on-hero-muted/20 p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl content-card"} data-component-id={"card-action"} data-component-type={"card"} data-component-variant={"action"}>
<header className={"flex items-center justify-between"}>
<h3 className={"font-headline text-title-lg text-on-hero-surface"} data-design-text-token={"title-lg"}>{"Average ROI Realized"}</h3>
<span className={"font-label text-label-sm text-on-hero-muted"} data-design-text-token={"label-sm"}>{"12-MO HORIZON"}</span>
</header>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<p className={"font-body text-body-md text-on-hero-muted"} data-design-text-token={"body-md"}>{"\n                  Structured cost-efficiency and working-capital improvements delivered within the first two quarters.\n                "}</p>
<p className={"font-display text-mono-metric-mobile md:text-mono-metric text-on-hero-surface tabular-nums"} data-design-text-token={"mono-metric"}>{"$4.2M"}</p>
</div>
</article>

<div className={"md:col-span-4 flex flex-col gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl impact-column"}>
<div className={"rounded-lg bg-light-primary-container border border-on-hero-muted/20 p-gutter-20 md:p-gutter-lg flex items-center justify-between gap-gutter-12 md:gap-gutter-md"}>
<div className={"flex -space-x-2"}>
<img alt={"Senior Partner"} className={"w-9 h-9 rounded-full object-cover border-2 border-light-primary-container"} src={"/assets/meridian_advisory_home/image_1.png"} />
<img alt={"Senior Partner"} className={"w-9 h-9 rounded-full object-cover border-2 border-light-primary-container"} src={"/assets/meridian_advisory_home/image_2.png"} />
<img alt={"Senior Partner"} className={"w-9 h-9 rounded-full object-cover border-2 border-light-primary-container"} src={"/assets/meridian_advisory_home/image_3.png"} />
</div>
<span className={"font-label text-label-lg text-on-hero-surface tabular-nums"}>{"20+ Senior Partners"}</span>
</div>
<div className={"flex-1 rounded-lg bg-light-primary-container border border-on-hero-muted/20 p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-12 md:gap-gutter-md"}>
<div className={"flex items-center justify-between"}>
<h3 className={"font-headline text-title-lg text-on-hero-surface"}>{"Tailored Execution"}</h3>
<span aria-hidden={"true"} className={"material-symbols-outlined text-title-lg text-on-hero-muted"}>{"tune"}</span>
</div>
<p className={"font-body text-body-md text-on-hero-muted"}>{"\n                  No recycled playbooks. Every engagement is built around your unit economics, debt covenants, and leadership cadence.\n                "}</p>
</div>
</div>

<div className={"md:col-span-4 flex flex-col gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl impact-column"}>
<div className={"rounded-lg bg-light-primary-container border border-on-hero-muted/20 p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-12 md:gap-gutter-md"}>
<div className={"flex items-baseline justify-between gap-gutter-md"}>
<span className={"font-display text-mono-metric-mobile md:text-mono-metric text-on-hero-surface tabular-nums"}>{"78%"}</span>
<span className={"font-body text-body-sm text-on-hero-muted text-right"}>{"Faster board reporting cycle"}</span>
</div>
</div>
<div className={"flex-1 rounded-lg bg-light-primary-container border border-on-hero-muted/20 p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-12 md:gap-gutter-md"}>
<div className={"flex items-center justify-between"}>
<h3 className={"font-headline text-title-lg text-on-hero-surface"}>{"Decision-Ready Analytics"}</h3>
<span aria-hidden={"true"} className={"material-symbols-outlined text-title-lg text-on-hero-muted"}>{"insights"}</span>
</div>
<p className={"font-body text-body-md text-on-hero-muted"}>{"\n                  We replace fragmented spreadsheets with clean, auditable financial models your board can trust.\n                "}</p>
</div>
</div>
</div>

<div className={"pt-gutter-lg md:pt-gutter-xl border-t border-on-hero-muted/15 flex flex-wrap items-center justify-between gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl text-on-hero-muted"}>
<span className={"font-headline text-title-md tracking-tight"}>{"Vanguardia"}</span>
<span className={"font-headline text-title-md tracking-tight"}>{"Northstar Capital"}</span>
<span className={"font-headline text-title-md tracking-tight"}>{"Hamilton Group"}</span>
<span className={"font-headline text-title-md tracking-tight"}>{"Savannah Bio"}</span>
<span className={"font-headline text-title-md tracking-tight"}>{"Kestrel Logistics"}</span>
</div>
</div>
</section>

<section className={"bg-light-surface-bright py-section-std-mob md:py-section-std-tab lg:py-section-std-desk section-standard"} id={"experts"}>
<div className={"max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl flex flex-col gap-gutter-lg md:gap-gutter-xl lg:gap-section-compact-mob site-container section-stack"} data-reveal={"rise"}>
<div className={"text-center max-w-xl mx-auto flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<h2 className={"font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"}>{"\n              Meet the experts that "}<span className={"text-light-on-surface-variant"}>{"move businesses forward"}</span>
</h2>
</div>
<div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl section-grid"}>
<article className={"flex flex-col gap-gutter-12 md:gap-gutter-md content-card"}>
<div className={"rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant/40"}>
<img alt={"Marcus Vance"} className={"w-full h-auto object-cover aspect-[3/4] media-ratio"} src={"/assets/meridian_advisory_home/image_1.png"} />
</div>
<div className={"flex flex-col gap-gutter-xs"}>
<h3 className={"font-headline text-title-md text-light-on-surface"}>{"Marcus Vance"}</h3>
<p className={"font-body text-body-sm text-light-on-surface-variant"}>{"Managing Partner · Corporate Strategy · 18 yrs"}</p>
</div>
</article>
<article className={"flex flex-col gap-gutter-12 md:gap-gutter-md content-card"}>
<div className={"rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant/40"}>
<img alt={"Claire Lin"} className={"w-full h-auto object-cover aspect-[3/4] media-ratio"} src={"/assets/meridian_advisory_home/image_2.png"} />
</div>
<div className={"flex flex-col gap-gutter-xs"}>
<h3 className={"font-headline text-title-md text-light-on-surface"}>{"Claire Lin, CPA"}</h3>
<p className={"font-body text-body-sm text-light-on-surface-variant"}>{"Senior Partner · Tax & M&A · 14 yrs"}</p>
</div>
</article>
<article className={"flex flex-col gap-gutter-12 md:gap-gutter-md content-card"}>
<div className={"rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant/40"}>
<img alt={"Amanda Shaw"} className={"w-full h-auto object-cover aspect-[3/4] media-ratio"} src={"/assets/meridian_advisory_home/image_3.png"} />
</div>
<div className={"flex flex-col gap-gutter-xs"}>
<h3 className={"font-headline text-title-md text-light-on-surface"}>{"Amanda Shaw"}</h3>
<p className={"font-body text-body-sm text-light-on-surface-variant"}>{"Partner · Capital & Treasury · 12 yrs"}</p>
</div>
</article>
<article className={"flex flex-col gap-gutter-12 md:gap-gutter-md content-card"}>
<div className={"rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant/40"}>
<img alt={"Daniel Okafor"} className={"w-full h-auto object-cover aspect-[3/4] media-ratio"} src={"/assets/meridian_advisory_home/image_4.png"} />
</div>
<div className={"flex flex-col gap-gutter-xs"}>
<h3 className={"font-headline text-title-md text-light-on-surface"}>{"Daniel Okafor"}</h3>
<p className={"font-body text-body-sm text-light-on-surface-variant"}>{"Partner · Operating Transformation · 15 yrs"}</p>
</div>
</article>
</div>
</div>
</section>

<section id={"testimonial"} className={"section-standard bg-light-surface"} aria-label={"Client perspective"}><div className={"site-container"}>
<div className={"rounded-xl bg-light-surface-bright border border-light-outline-variant/50 p-gutter-20 md:p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-40 lg:gap-gutter-2xl items-center section-grid testimonial-card"} data-reveal={"card"}>
<div className={"lg:col-span-4"}>
<div className={"rounded-lg overflow-hidden bg-light-surface-container-low"}>
<img alt={"Elena Rostova, Chief Operating Officer at Kestrel Logistics"} className={"w-full h-auto object-cover aspect-square media-ratio"} src={"/assets/meridian_advisory_home/image_6.png"} />
</div>
</div>
<div className={"lg:col-span-8 flex flex-col gap-gutter-md md:gap-gutter-20 lg:gap-gutter-lg"}>
<span className={"font-label text-label-md text-emerald-accent"}>{"Client Perspective"}</span>
<blockquote className={"font-headline text-headline-sm md:text-headline-md text-light-on-surface text-pretty"}>{"\n                “Meridian restructured our regional tax entities and rebuilt our quarterly forecasting without disrupting day-to-day operations. The clarity we gained paid for the engagement in ninety days.”\n              "}</blockquote>
<div className={"flex flex-col gap-gutter-xs"}>
<span className={"font-headline text-title-md text-light-on-surface"}>{"Elena Rostova"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"Chief Operating Officer, Kestrel Logistics"}</span>
</div>
</div>
</div>
</div></section><section className={"section-standard bg-light-surface-bright"} id={"faq"} aria-labelledby={"faq-heading"}>
<div className={"site-container"}>

<div className={"max-w-3xl mx-auto w-full flex flex-col gap-gutter-lg md:gap-gutter-xl lg:gap-section-compact-mob faq-stack"} data-reveal={"rise"}>
<div className={"text-center flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<span className={"font-label text-label-md text-emerald-accent"}>{"FAQs"}</span>
<h2 className={"font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"} id={"faq-heading"}>{"\n                Frequently asked questions\n              "}</h2>
</div>

<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"} data-component-id={"accordion-group"} data-component-type={"accordion"} data-component-variant={"group"}>
<details className={"group rounded-lg bg-light-surface-bright border border-light-outline-variant/60 px-gutter-20 md:px-gutter-lg py-gutter-md"} name={"faq-group"} open>
<summary className={"flex items-center justify-between gap-gutter-md cursor-pointer list-none"}>
<span className={"font-body text-title-md text-light-on-surface"} data-design-text-token={"title-md"}>{"What types of companies does Meridian Advisory work with?"}</span>
<span aria-hidden={"true"} className={"faq-symbol"}></span>
</summary>
<div className={"pt-gutter-md pr-gutter-xl"}>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                    We advise growth-stage technology, industrial, healthcare, and B2B services companies between $15M and $400M in annual revenue, as well as private equity portfolio leadership teams.\n                  "}</p>
</div>
</details>
<details className={"group rounded-lg bg-light-surface-bright border border-light-outline-variant/60 px-gutter-20 md:px-gutter-lg py-gutter-md"} name={"faq-group"}>
<summary className={"flex items-center justify-between gap-gutter-md cursor-pointer list-none"}>
<span className={"font-body text-title-md text-light-on-surface"} data-design-text-token={"title-md"}>{"How are advisory engagements scoped and priced?"}</span>
<span aria-hidden={"true"} className={"faq-symbol"}></span>
</summary>
<div className={"pt-gutter-md pr-gutter-xl"}>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                    Every mandate begins with a two-week diagnostic sprint at a fixed fee, followed by a transparent quarterly retainer or milestone-based transaction agreement.\n                  "}</p>
</div>
</details>
<details className={"group rounded-lg bg-light-surface-bright border border-light-outline-variant/60 px-gutter-20 md:px-gutter-lg py-gutter-md"} name={"faq-group"}>
<summary className={"flex items-center justify-between gap-gutter-md cursor-pointer list-none"}>
<span className={"font-body text-title-md text-light-on-surface"} data-design-text-token={"title-md"}>{"How quickly can a senior partner join our team?"}</span>
<span aria-hidden={"true"} className={"faq-symbol"}></span>
</summary>
<div className={"pt-gutter-md pr-gutter-xl"}>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                    Following your initial strategy call, a dedicated partner and financial modeling lead can begin diagnostic review within five business days.\n                  "}</p>
</div>
</details>
<details className={"group rounded-lg bg-light-surface-bright border border-light-outline-variant/60 px-gutter-20 md:px-gutter-lg py-gutter-md"} name={"faq-group"}>
<summary className={"flex items-center justify-between gap-gutter-md cursor-pointer list-none"}>
<span className={"font-body text-title-md text-light-on-surface"} data-design-text-token={"title-md"}>{"Is our financial and board data kept strictly confidential?"}</span>
<span aria-hidden={"true"} className={"faq-symbol"}></span>
</summary>
<div className={"pt-gutter-md pr-gutter-xl"}>
<p className={"font-body text-body-md text-light-on-surface-variant"} data-design-text-token={"body-md"}>{"\n                    Yes. All client engagements operate under mutual NDA, SOC 2-aligned data room protocols, and strict partner-level access controls.\n                  "}</p>
</div>
</details>
</div>
</div>
</div>
</section>

<section className={"section-standard bg-hero-surface"} id={"contact"} aria-labelledby={"contact-heading"}>
<div className={"max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl site-container"}>
<div className={"rounded-xl bg-hero-surface text-on-hero-surface p-gutter-20 md:p-gutter-xl lg:p-section-compact-mob flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg md:gap-gutter-40 lg:gap-gutter-2xl cta-panel"} data-reveal={"rise"}>
<div className={"flex flex-col gap-gutter-md md:gap-gutter-20 lg:gap-gutter-lg max-w-xl"}>
<h2 className={"font-headline text-headline-lg-mobile md:text-headline-lg text-on-hero-surface text-balance"} id={"contact-heading"}>{"\n                Ready to accelerate "}<span className={"text-on-hero-muted"}>{"sustainable growth?"}</span>
</h2>
<p className={"font-body text-body-md text-on-hero-muted text-pretty"}>{"\n                Schedule a confidential 30-minute consultation with a senior Meridian partner to review your priorities.\n              "}</p>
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
