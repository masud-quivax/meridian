export default function Header() {
  return (
    <div className={"masthead text-on-hero-surface"}><div className={"site-container"}><nav aria-label={"Primary"} className={"flex items-center justify-between py-gutter-lg border-b border-on-hero-muted/20 site-nav"}>
<a className={"flex items-center gap-gutter-sm text-on-hero-surface"} href={"#"}>
<span className={"font-headline text-title-lg tracking-tight"} data-design-text-token={"title-lg"}>{"Meridian"}</span>
</a>
<div className={"hidden lg:flex items-center gap-gutter-xl"}>
<a className={"font-label text-label-lg text-on-hero-muted hover:text-on-hero-surface transition-colors duration-state-change"} data-design-text-token={"label-lg"} href={"/"} aria-current={"page"}>{"Home"}</a>
<a className={"font-label text-label-lg text-on-hero-muted hover:text-on-hero-surface transition-colors duration-state-change"} data-design-text-token={"label-lg"} href={"/about"}>{"About"}</a>
<a className={"font-label text-label-lg text-on-hero-muted hover:text-on-hero-surface transition-colors duration-state-change"} data-design-text-token={"label-lg"} href={"/services"}>{"Services"}</a>
<a className={"font-label text-label-lg text-on-hero-muted hover:text-on-hero-surface transition-colors duration-state-change"} data-design-text-token={"label-lg"} href={"/services#case-studies"}>{"Impact"}</a>
<a className={"font-label text-label-lg text-on-hero-muted hover:text-on-hero-surface transition-colors duration-state-change"} data-design-text-token={"label-lg"} href={"/about#leadership"}>{"Partners"}</a>
<a className={"font-label text-label-lg text-on-hero-muted hover:text-on-hero-surface transition-colors duration-state-change"} data-design-text-token={"label-lg"} href={"#faq"}>{"FAQ"}</a>
</div>
<div className={"flex items-center gap-gutter-sm"}>
<a className={"hidden sm:inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-surface-bright text-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container"} data-component-id={"button-primary"} data-component-type={"button"} data-component-variant={"primary"} href={"/contact"}>
<span data-design-text-token={"label-lg"}>{"Book a Call"}</span>
</a>
<button aria-expanded={"false"} aria-label={"Toggle navigation menu"} className={"lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-on-hero-muted/30 text-on-hero-surface"} id={"mobile-menu-btn"} type={"button"} aria-controls={"mobile-menu"}>
<span aria-hidden={"true"} className={"material-symbols-outlined text-title-lg"}>{"menu"}</span>
</button>
</div>
</nav>
<div className={"lg:hidden py-gutter-md border-b border-on-hero-muted/20 flex flex-col gap-gutter-sm"} hidden id={"mobile-menu"}>
<a className={"py-gutter-xs font-label text-label-lg text-on-hero-surface"} href={"/"} aria-current={"page"}>{"Home"}</a>
<a className={"py-gutter-xs font-label text-label-lg text-on-hero-surface"} href={"/about"}>{"About"}</a>
<a className={"py-gutter-xs font-label text-label-lg text-on-hero-surface"} href={"/services"}>{"Services"}</a>
<a className={"py-gutter-xs font-label text-label-lg text-on-hero-surface"} href={"/services#case-studies"}>{"Impact"}</a>
<a className={"py-gutter-xs font-label text-label-lg text-on-hero-surface"} href={"/about#leadership"}>{"Partners"}</a>
<a className={"py-gutter-xs font-label text-label-lg text-on-hero-surface"} href={"#faq"}>{"FAQ"}</a>
<a className={"mt-gutter-xs inline-flex items-center justify-center rounded-full bg-light-surface-bright text-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg"} href={"/contact"}>{"Book a Call"}</a>
</div>
</div></div>
  );
}
