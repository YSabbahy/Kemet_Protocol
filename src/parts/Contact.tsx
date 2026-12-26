export default function Contact() {
  return (<><main id={"viewContact"} className={"page-shell"}>
<div className={"page-inner"}>
<div className={"page-eyebrow"}>
<span>{"SYSTEM // TRANSMISSION_LINK"}</span>
<span className={"line"}></span>
</div>
<h1 className={"page-title"}>{"Contact"}</h1>
<p id={"contactLeadText"} className={"page-lead"}><span className={"cursor"}></span></p>
<div className={"contact-grid"} id={"contactGrid"}>
<a href={"https://wa.me/201015155161"} target={"_blank"} rel={"noopener"} className={"contact-card"}>
<span className={"contact-card-glyph"} aria-hidden={"true"}>{"𓅓"}</span>
<span className={"contact-card-tag"}>{"[ 01 ] OPEN CHANNEL"}</span>
<h3>{"WhatsApp"}</h3>
<p>{" Fastest way to reach me directly — questions, feedback, or collaboration requests. "}</p>
<span className={"contact-card-cta"}>{"Start chat →"}</span>
</a>
<a href={"https://www.linkedin.com/in/youssef-sabbahy-cs"} target={"_blank"} rel={"noopener"} className={"contact-card"}>
<span className={"contact-card-glyph"} aria-hidden={"true"}>{"𓋹"}</span>
<span className={"contact-card-tag"}>{"[ 02 ] PROFESSIONAL LINK"}</span>
<h3>{"LinkedIn"}</h3>
<p>{"Connect for work, opportunities, or to see the rest of what I've built."}</p>
<span className={"contact-card-cta"}>{"View profile →"}</span>
</a>
<a href={"https://github.com/YSabbahy"} target={"_blank"} rel={"noopener"} className={"contact-card"}>
<span className={"contact-card-glyph"} aria-hidden={"true"}>{"𓆣"}</span>
<span className={"contact-card-tag"}>{"[ 03 ] SOURCE ARCHIVE"}</span>
<h3>{"GitHub"}</h3>
<p>{"Browse the code behind this project and everything else in the repository."}</p>
<span className={"contact-card-cta"}>{"Open repo →"}</span>
</a>
</div>
<div className={"contact-panel"}>
<div className={"contact-panel-head"}>
<span className={"dot"}>{"●"}</span>
<span className={"label"}>{"DIRECT TRANSMISSION // OPTIONAL"}</span>
</div>
<form id={"contactForm"}>
<div className={"contact-field"}>
<label htmlFor={"contactName"}>{"Name"}</label>
<input type={"text"} id={"contactName"} name={"name"} placeholder={"Your name"} autoComplete={"off"} required />
</div>
<div className={"contact-field"}>
<label htmlFor={"contactEmail"}>{"Email"}</label>
<input type={"email"} id={"contactEmail"} name={"email"} placeholder={"you@example.com"} autoComplete={"off"} required />
</div>
<div className={"contact-field"}>
<label htmlFor={"contactMessage"}>{"Message"}</label>
<textarea id={"contactMessage"} name={"message"} rows={5} placeholder={"Write your message..."} required></textarea>
</div>
<button type={"submit"} className={"contact-submit"}>{"Transmit Message"}</button>
<div className={"contact-status"} id={"contactStatus"}></div>
</form>
</div>
<div className={"page-section"}>
<h2>{"Response time"}</h2>
<p>{" Messages sent through "}<strong style={{"color": "#e9c063"}}>{"WhatsApp"}</strong>{" get the fastest reply. The form above and LinkedIn are checked regularly but may take a little longer. "}</p>
</div>
<a href={"#home"} data-view={"home"} className={"page-cta"}>{"Back to Home →"}</a>
</div>
</main></>);
}
