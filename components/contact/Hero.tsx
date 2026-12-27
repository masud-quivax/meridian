export default function Hero() {
  return (
    <header className={"relative overflow-hidden bg-hero-surface text-on-hero-surface page-hero inner-hero"}>

<img alt={"Senior partner working on strategic financial models"} aria-hidden={"true"} className={"absolute inset-y-0 right-0 w-full lg:left-[34%] lg:w-[66%] h-full object-cover object-[center_45%]"} src={"/assets/contact-embedded-0.png"} />

<div aria-hidden={"true"} className={"absolute inset-0 bg-hero-surface/70 lg:hidden"}></div>

<div aria-hidden={"true"} className={"hidden lg:block absolute inset-0 bg-gradient-to-r from-hero-surface from-30% via-hero-surface/85 via-50% to-transparent to-75%"}></div>

<div aria-hidden={"true"} className={"hidden lg:block absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-hero-surface/80 to-transparent"}></div>
<div className={"relative z-10 max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl site-container"}>



<div className={"py-section-std-mob md:py-section-std-tab lg:py-section-lg-desk max-w-2xl flex flex-col gap-gutter-md md:gap-gutter-20 lg:gap-gutter-lg hero-content"}>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<span className={"inline-flex items-center gap-gutter-xs font-label text-label-md text-on-hero-surface/90"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-title-md"}>{"add"}</span>
<span>{"Confidential Consultation"}</span>
</span>
<h1 className={"font-display text-display-lg-mobile md:text-display-lg text-on-hero-surface text-balance"} data-component-id={"typography-display"} data-component-type={"typography"} data-component-variant={"display"} data-design-text-token={"display-lg"} data-reveal={"heading"}>{"\n              Schedule a strategy call "}<span className={"text-on-hero-muted"}>{"with a senior partner"}</span>
</h1>
</div>
<p className={"font-body text-body-md md:text-body-lg text-on-hero-surface/90 text-pretty"} data-reveal={"subheading"}>{"\n            Share your timeline and priorities. A managing partner responds within one business day with proposed times and a mutual NDA if required.\n          "}</p>
</div>
</div>
</header>
  );
}
