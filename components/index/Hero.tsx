export default function Hero() {
  return (
    <header className={"relative overflow-hidden bg-hero-surface text-on-hero-surface page-hero home-hero"}>

<img alt={"Advisors collaborating around a laptop in a sunlit architectural lobby"} aria-hidden={"true"} className={"absolute inset-y-0 right-0 w-full lg:left-[18%] lg:w-[82%] h-full object-cover object-[center_50%]"} src={"/assets/index-embedded-0.png"} />

<div aria-hidden={"true"} className={"absolute inset-0 bg-hero-surface/65 lg:hidden"}></div>

<div aria-hidden={"true"} className={"hidden lg:block absolute inset-0 bg-gradient-to-r from-hero-surface from-24% via-hero-surface/80 via-44% to-transparent to-66%"}></div>

<div aria-hidden={"true"} className={"hidden lg:block absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-hero-surface/80 to-transparent"}></div>
<div className={"relative z-10 max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl site-container"}>



<div className={"py-section-std-mob md:py-section-std-tab lg:py-section-lg-desk grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-40 lg:gap-gutter-2xl items-end hero-content"}>
<div className={"lg:col-span-7 flex flex-col items-start gap-gutter-lg lg:gap-gutter-xl"}>
<div className={"flex flex-col gap-gutter-md md:gap-gutter-20 lg:gap-gutter-lg"}>
<h1 className={"font-display text-display-lg-mobile md:text-display-lg text-on-hero-surface text-balance"} data-component-id={"typography-display"} data-component-type={"typography"} data-component-variant={"display"} data-design-text-token={"display-lg"} data-reveal={"heading"}>{"\n                Shape your growth by investing in "}<span className={"text-on-hero-muted"}>{"strategic advisory"}</span>
</h1>
<p className={"font-body text-body-md md:text-body-lg text-on-hero-surface/90 max-w-prose text-pretty"} data-reveal={"subheading"}>{"\n                Gain clarity, reduce financial risk, and execute high-stakes decisions with senior guidance across corporate strategy, tax architecture, and M&A.\n              "}</p>
</div>
<div className={"flex flex-wrap items-center gap-gutter-12 md:gap-gutter-md"} data-reveal={"rise"}>

<a className={"inline-flex items-center gap-gutter-md rounded-full bg-light-surface-bright text-light-primary pl-gutter-lg pr-gutter-xs py-gutter-xs font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container"} data-component-id={"button-with-icon"} data-component-type={"button"} data-component-variant={"with-icon"} href={"/contact"}>
<span data-design-text-token={"label-lg"}>{"Book a Strategy Call"}</span>
<span aria-hidden={"true"} className={"inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-accent text-on-emerald-accent"}>
<span className={"material-symbols-outlined text-title-md"}>{"arrow_outward"}</span>
</span>
</a>
</div>

<div data-reveal={"rise"} className={"flex flex-wrap items-center gap-gutter-12 md:gap-gutter-md"}>
<div className={"flex -space-x-2"}>
<img alt={"Client executive portrait"} className={"w-9 h-9 rounded-full object-cover border-2 border-hero-surface"} src={"/assets/meridian_advisory_home/image_1.png"} />
<img alt={"Client executive portrait"} className={"w-9 h-9 rounded-full object-cover border-2 border-hero-surface"} src={"/assets/meridian_advisory_home/image_2.png"} />
<img alt={"Client executive portrait"} className={"w-9 h-9 rounded-full object-cover border-2 border-hero-surface"} src={"/assets/meridian_advisory_home/image_3.png"} />
<img alt={"Client executive portrait"} className={"w-9 h-9 rounded-full object-cover border-2 border-hero-surface"} src={"/assets/meridian_advisory_home/image_4.png"} />
</div>
<div className={"flex items-center gap-gutter-xs"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-title-md text-on-hero-surface"} style={{fontVariationSettings: "'FILL' 1"}}>{"star"}</span>
<span className={"font-label text-label-md text-on-hero-surface tabular-nums"}>{"4.92"}</span>
<span className={"font-body text-body-sm text-on-hero-surface/80"}>{"(200+ executive reviews)"}</span>
</div>
</div>
</div>
</div>
</div>
</header>
  );
}
