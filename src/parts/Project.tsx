export default function Project() {
  return (<><main id={"viewProject"} className={"page-shell"}>
<div className={"page-inner"}>
<div className={"page-eyebrow"}>
<span>{"SYSTEM // ARCHIVE_LOG_001"}</span>
<span className={"line"}></span>
</div>
<h1 className={"page-title"}>{"The Project"}</h1>
<p id={"projectLeadText"} className={"page-lead"}><span className={"cursor"}></span></p>
<div className={"data-strip"}>
<div className={"data-row"}>
<span className={"k"}>{"SOURCE_INTEGRITY"}</span><span className={"v"}>{"VERIFIED RECORDS ONLY"}</span>
</div>
<div className={"data-row"}>
<span className={"k"}>{"CONTENT_TYPE"}</span><span className={"v"}>{"REAL ARTIFACTS, IMAGINED INTERFACE"}</span>
</div>
<div className={"data-row"}>
<span className={"k"}>{"ACCESS_MODE"}</span><span className={"v"}>{"PUBLIC — NO LOGIN"}</span>
</div>
<div className={"data-row"}>
<span className={"k"}>{"STATUS"}</span><span className={"v"} style={{"color": "#3ff08a"}}>{"ONLINE"}</span>
</div>
</div>
<div className={"page-section"}>
<h2>{"Why 2099"}</h2>
<p>{" Egypt's monuments have already outlasted every empire that came after them. Setting the interface a century into the future is not a claim about what will exist — it's a way of asking a simple question: if a civilization's record had to be rebuilt from nothing, what would be worth keeping? "}</p>
</div>
<div className={"page-section"}>
<h2>{"What is real, what isn't"}</h2>
<p>{" Every artifact in the Data Archives is a real, documented piece of Egyptian history — its dates, location, and discovery are drawn from the historical record. The only thing invented here is the presentation: the terminal aesthetic, the \"decoded file\" framing, the sound and motion around it. "}</p>
</div>
<div className={"page-section"}>
<h2>{"How to read the archive"}</h2>
<p>{" Each section of this system plays a different role. "}<strong style={{"color": "#e9c063"}}>{"Data Archives"}</strong>{" holds the artifacts themselves. "}<strong style={{"color": "#e9c063"}}>{"Capabilities"}</strong>{" holds the numbers and facts behind them. Together they're meant to be explored, not just read. "}</p>
</div>
<a href={"#archives"} className={"page-cta"} data-view={"archives"}>{"Enter the Archives →"}</a>
</div>
</main></>);
}
