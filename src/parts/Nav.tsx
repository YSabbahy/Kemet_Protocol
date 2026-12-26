export default function Nav() {
  return (<><nav id={"siteNav"} className={"site-nav"}>
<div className={"site-nav-inner"}>
<a href={"#home"} className={"nav-logo"} data-view={"home"}>{"KEMET"}<span>{"_2099"}</span></a>
<button id={"navToggle"} className={"nav-toggle"} aria-label={"Toggle navigation"} aria-expanded={"false"}>
<span></span><span></span><span></span>
</button>
<div id={"navLinks"} className={"nav-links"}>
<a href={"#home"} className={"nav-link"} data-view={"home"}>{"HOME"}</a>
<a href={"#project"} className={"nav-link"} data-view={"project"}>{"THE PROJECT"}</a>
<a href={"#archives"} className={"nav-link"} data-view={"archives"}>{"DATA ARCHIVES"}</a>
<a href={"#capabilities"} className={"nav-link"} data-view={"capabilities"}>{"CAPABILITIES"}</a>
<a href={"#contact"} className={"nav-link"} data-view={"contact"}>{"CONTACT"}</a>
<button type={"button"} id={"navRestart"} className={"nav-link nav-restart"} title={"Go back to the name-entry terminal"}>{" ⟲ RESTART "}</button>
</div>
</div>
</nav></>);
}
