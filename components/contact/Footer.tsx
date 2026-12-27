export default function Footer() {
  return (
    <footer className={"bg-light-surface-bright border-t border-light-outline-variant/50 py-section-compact-mob md:py-section-compact-tab lg:py-section-compact-desk site-footer"}>
<div className={"max-w-[1440px] w-full mx-auto px-gutter-lg md:px-gutter-xl lg:px-gutter-2xl flex flex-col gap-gutter-lg md:gap-gutter-xl lg:gap-section-compact-mob site-container"} data-reveal={"rise"}>
<div className={"grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-40 lg:gap-gutter-2xl"}>
<div className={"md:col-span-5 flex flex-col gap-gutter-12 md:gap-gutter-md"}>
<a className={"flex items-center gap-gutter-sm text-light-primary"} href={"/"}>
<span className={"font-headline text-title-lg"}>{"Meridian Advisory"}</span>
</a>
<p className={"font-body text-body-sm text-light-on-surface-variant max-w-sm"}>{"\n              Independent corporate strategy, tax architecture, and M&A advisory for mid-market leaders.\n            "}</p>
</div>
<div className={"md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-gutter-md md:gap-gutter-lg lg:gap-gutter-xl"}>
<div className={"flex flex-col gap-gutter-sm"}>
<span className={"font-headline text-label-lg text-light-on-surface"}>{"Practice"}</span>
<a className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"} href={"/about"}>{"About Us"}</a>
<a className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"} href={"/services"}>{"Services"}</a>
<a className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"} href={"/services#case-studies"}>{"Client Impact"}</a>
</div>
<div className={"flex flex-col gap-gutter-sm"}>
<span className={"font-headline text-label-lg text-light-on-surface"}>{"Resources"}</span>
<a className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"} href={"/about#leadership"}>{"Leadership"}</a>
<a className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"} href={"/#faq"}>{"FAQ"}</a>
<a className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"} href={"#booking-form"}>{"Contact"}</a>
</div>
<div className={"flex flex-col gap-gutter-sm"}>
<span className={"font-headline text-label-lg text-light-on-surface"}>{"Legal"}</span>
<a className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"} href={"#booking-form"}>{"Privacy Policy"}</a>
<a className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"} href={"#booking-form"}>{"Terms of Engagement"}</a>
<a className={"font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface"} href={"#booking-form"}>{"Disclosures"}</a>
</div>
</div>
</div>
<div className={"pt-gutter-lg border-t border-light-outline-variant/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm"}>
<span className={"font-body text-body-sm text-light-on-surface-variant"}>{"© 2026 Meridian Advisory Partners LLP. All rights reserved."}</span>
<span className={"font-label text-label-sm text-light-on-surface-variant"}>{"New York · San Francisco"}</span>
</div>
</div>
</footer>
  );
}
