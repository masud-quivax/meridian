export default function Hero() {
  return (
    <header className={"relative overflow-hidden bg-hero-surface text-on-hero-surface page-hero inner-hero"}>

<img alt={"Meridian advisors reviewing financial strategy on a tablet"} aria-hidden={"true"} className={"absolute inset-y-0 right-0 w-full lg:left-[24%] lg:w-[76%] h-full object-cover object-[center_35%]"} src={"/assets/services-embedded-0.png"} />

<div aria-hidden={"true"} className={"absolute inset-0 bg-hero-surface/70 lg:hidden"}></div>

<div aria-hidden={"true"} className={"hidden lg:block absolute inset-0 bg-gradient-to-r from-hero-surface from-28% via-hero-surface/85 via-48% to-transparent to-72%"}></div>

<div aria-hidden={"true"} className={"hidden lg:block absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-hero-surface/80 to-transparent"}></div>
<div className={"relative z-10 max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl site-container"}>



<div className={"py-section-std-mob md:py-section-std-tab lg:py-section-lg-desk grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-40 lg:gap-gutter-2xl items-end hero-content"}>
<div className={"lg:col-span-7 flex flex-col gap-gutter-md md:gap-gutter-20 lg:gap-gutter-lg"}>
<span className={"inline-flex items-center gap-gutter-xs font-label text-label-md text-on-hero-surface/90"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-title-md"}>{"add"}</span>
<span>{"Advisory Capabilities"}</span>
</span>
<h1 className={"font-display text-display-lg-mobile md:text-display-lg text-on-hero-surface text-balance"} data-component-id={"typography-display"} data-component-type={"typography"} data-component-variant={"display"} data-design-text-token={"display-lg"} data-reveal={"heading"}>{"\n              Specialized advisory built for "}<span className={"text-on-hero-muted"}>{"critical inflection points"}</span>
</h1>
<p className={"font-body text-body-md md:text-body-lg text-on-hero-surface/90 max-w-prose text-pretty"} data-reveal={"subheading"}>{"\n              From M&A diligence and tax architecture to fractional CFO execution, every mandate is partner-led and measured by enterprise value created.\n            "}</p>
</div>
</div>
</div>
</header>
  );
}
