export default function MainContent() {
  return (
    <main className={"flex-1 py-section-std-mob md:py-section-std-tab lg:py-section-std-desk section-standard contact-main"}>
<div className={"max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-40 lg:gap-gutter-2xl items-start site-container"}>

<div className={"lg:col-span-5 flex flex-col gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl"}>
<div className={"rounded-xl bg-light-surface-bright border border-light-outline-variant/50 p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg"}>
<h2 className={"font-headline text-headline-sm text-light-on-surface"} data-reveal={"heading"}>{"Your 30-minute call"}</h2>
<div className={"flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<div className={"flex items-start gap-gutter-12 md:gap-gutter-md"}>
<span className={"inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low text-emerald-accent shrink-0 font-label text-label-md tabular-nums"}>{"1"}</span>
<div className={"flex flex-col gap-gutter-xs"}>
<h3 className={"font-headline text-title-md text-light-on-surface"} data-reveal={"heading"}>{"Situation & Priorities"}</h3>
<p className={"font-body text-body-sm text-light-on-surface-variant"}>{"Review your capital structure, tax exposure, or operational bottleneck directly with a partner."}</p>
</div>
</div>
<div className={"flex items-start gap-gutter-12 md:gap-gutter-md"}>
<span className={"inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low text-emerald-accent shrink-0 font-label text-label-md tabular-nums"}>{"2"}</span>
<div className={"flex flex-col gap-gutter-xs"}>
<h3 className={"font-headline text-title-md text-light-on-surface"} data-reveal={"heading"}>{"Diagnostic Scope"}</h3>
<p className={"font-body text-body-sm text-light-on-surface-variant"}>{"Outline a two-week fixed-fee diagnostic or quarterly advisory mandate with clear deliverables."}</p>
</div>
</div>
<div className={"flex items-start gap-gutter-12 md:gap-gutter-md"}>
<span className={"inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low text-emerald-accent shrink-0 font-label text-label-md tabular-nums"}>{"3"}</span>
<div className={"flex flex-col gap-gutter-xs"}>
<h3 className={"font-headline text-title-md text-light-on-surface"} data-reveal={"heading"}>{"Immediate Team Fit"}</h3>
<p className={"font-body text-body-sm text-light-on-surface-variant"}>{"Confirm dedicated partner availability within five business days of kickoff."}</p>
</div>
</div>
</div>
</div>
<div className={"rounded-xl bg-light-surface-bright border border-light-outline-variant/50 p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<h2 className={"font-headline text-title-lg text-light-on-surface"} data-reveal={"heading"}>{"Direct Offices"}</h2>
<div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md md:gap-gutter-lg"}>
<div className={"flex flex-col gap-gutter-xs"}>
<span className={"font-headline text-label-lg text-light-on-surface"}>{"New York"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"450 Lexington Ave, Suite 2100"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"(212) 555-0184"}</span>
</div>
<div className={"flex flex-col gap-gutter-xs"}>
<span className={"font-headline text-label-lg text-light-on-surface"}>{"San Francisco"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"535 Mission St, 18th Floor"}</span>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"(415) 555-0142"}</span>
</div>
</div>
</div>
</div>

<div className={"lg:col-span-7 rounded-xl bg-light-surface-bright border border-light-outline-variant/50 p-gutter-20 md:p-gutter-lg lg:p-gutter-xl booking-panel"} id={"booking-form"} data-reveal={"card"}>
<form className={"flex flex-col gap-gutter-md md:gap-gutter-lg"} id={"consultation-form"}>
<div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md md:gap-gutter-lg"}>
<div className={"flex flex-col gap-gutter-xs"}>
<label className={"font-label text-label-md text-light-on-surface"} htmlFor={"full-name"}>{"Full Name"}</label>
<input className={"rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-emerald-accent focus:ring-emerald-accent"} id={"full-name"} name={"full-name"} placeholder={"Jordan Ellis"} required type={"text"} />
</div>
<div className={"flex flex-col gap-gutter-xs"}>
<label className={"font-label text-label-md text-light-on-surface"} htmlFor={"work-email"}>{"Work Email"}</label>
<input className={"rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-emerald-accent focus:ring-emerald-accent"} id={"work-email"} name={"work-email"} placeholder={"jordan@company.com"} required type={"email"} />
</div>
</div>
<div className={"grid grid-cols-1 sm:grid-cols-2 gap-gutter-md md:gap-gutter-lg"}>
<div className={"flex flex-col gap-gutter-xs"}>
<label className={"font-label text-label-md text-light-on-surface"} htmlFor={"company"}>{"Company Name"}</label>
<input className={"rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-emerald-accent focus:ring-emerald-accent"} id={"company"} name={"company"} placeholder={"Northstar Logistics"} required type={"text"} />
</div>
<div className={"flex flex-col gap-gutter-xs"}>
<label className={"font-label text-label-md text-light-on-surface"} htmlFor={"revenue"}>{"Annual Revenue"}</label>
<select className={"rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-emerald-accent focus:ring-emerald-accent"} id={"revenue"} name={"revenue"}>
<option value={"15-50m"}>{"$15M – $50M"}</option>
<option value={"50-150m"}>{"$50M – $150M"}</option>
<option value={"150-400m"}>{"$150M – $400M"}</option>
<option value={"400m+"}>{"$400M+"}</option>
</select>
</div>
</div>
<div className={"flex flex-col gap-gutter-xs"}>
<label className={"font-label text-label-md text-light-on-surface"} htmlFor={"focus"}>{"Primary Advisory Focus"}</label>
<select className={"rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-emerald-accent focus:ring-emerald-accent"} id={"focus"} name={"focus"}>
<option value={"ma"}>{"Capital & M&A Advisory"}</option>
<option value={"tax"}>{"Corporate Tax Strategy"}</option>
<option value={"ops"}>{"Operating Model Redesign"}</option>
<option value={"cfo"}>{"Fractional CFO Desk"}</option>
<option value={"fpa"}>{"FP&A & Treasury Planning"}</option>
</select>
</div>
<div className={"flex flex-col gap-gutter-xs"}>
<label className={"font-label text-label-md text-light-on-surface"} htmlFor={"notes"}>{"Context & Timeline"}</label>
<textarea className={"rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-emerald-accent focus:ring-emerald-accent"} id={"notes"} name={"notes"} placeholder={"Briefly describe your upcoming transaction, tax review, or operational milestone..."} rows={"4"}></textarea>
</div>
<div className={"flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs"}>
<span className={"font-body text-body-sm text-light-on-surface-variant flex items-center gap-gutter-xs"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-title-md text-emerald-accent"}>{"lock"}</span>
<span>{"Strict NDA & confidentiality protection"}</span>
</span>

<button className={"inline-flex items-center gap-gutter-md rounded-full bg-light-primary text-light-on-primary pl-gutter-lg pr-gutter-xs py-gutter-xs font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container"} data-component-id={"button-with-icon-light"} data-component-type={"button"} data-component-variant={"with-icon"} type={"submit"}>
<span data-design-text-token={"label-lg"}>{"Request Strategy Call"}</span>
<span aria-hidden={"true"} className={"inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-accent text-on-emerald-accent"}>
<span className={"material-symbols-outlined text-title-md"}>{"arrow_outward"}</span>
</span>
</button>
</div>
</form>
<div className={"rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 p-gutter-20 md:p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-12 md:gap-gutter-md"} hidden id={"form-confirmation"}>
<div className={"flex items-center gap-gutter-sm text-emerald-accent"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-headline-sm"}>{"check_circle"}</span>
<h3 className={"font-headline text-title-lg text-light-on-surface"}>{"Consultation Request Received"}</h3>
</div>
<p className={"font-body text-body-md text-light-on-surface-variant"}>{"\n              Thank you. A managing partner will reply within one business day with calendar options and a mutual NDA.\n            "}</p>
</div>
</div>
</div>
</main>
  );
}
