export default function Footer() {
  return (<><footer className={"site-footer"}>
<div className={"site-footer-inner"}>
<div className={"footer-brand"}>
<span className={"footer-logo"}>{"KEMET"}<span>{"_2099"}</span></span>
<p className={"footer-tagline"}>{" An interactive look at ancient Egypt — real artifacts, imagined interface. "}</p>
</div>
<div className={"footer-col"}>
<span className={"footer-col-title"}>{"NAVIGATE"}</span>
<a href={"#home"}>{"Home"}</a>
<a href={"#project"}>{"The Project"}</a>
<a href={"#archives"} data-view={"archives"}>{"Data Archives"}</a>
<a href={"#capabilities"} data-view={"capabilities"}>{"Capabilities"}</a>
</div>
<div className={"footer-col"}>
<span className={"footer-col-title"}>{"SYSTEM"}</span>
<span className={"footer-status-row"}>{"STATUS: "}<b className={"status-online"}>{"ONLINE"}</b></span>
<a href={"#contact"} className={"footer-contact-link"} data-view={"contact"}>{"Get in touch →"}</a>
</div>
</div>
<div className={"site-footer-bottom"}>
<span>{"© 2099 KEMET PROTOCOL — a fictional interface built over real history."}</span>
</div>
</footer></>);
}
