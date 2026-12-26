export default function Hero() {
  return (<><section id={"hero"} className={"kemet-section revealed"}>
<div className={"rays"}></div>
<div className={"glow-core"}></div>
<div className={"hiero-layer"} id={"hiero-layer"}></div>
<div className={"hiero-fade"}></div>
<div className={"hud-frame"}><span id={"hudGlyph"}>{"𓂀"}</span></div>
<svg className={"accent-star"} style={{"top": "6%", "left": "16%", "width": "26px", "height": "26px", "animationDelay": "0.2s"}} viewBox={"0 0 24 24"} fill={"currentColor"}>
<path d={"M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z"} />
</svg>
<svg className={"accent-star"} style={{"top": "5%", "right": "24%", "width": "20px", "height": "20px", "animationDelay": "1.1s"}} viewBox={"0 0 24 24"} fill={"currentColor"}>
<path d={"M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z"} />
</svg>
<svg className={"accent-star"} style={{"bottom": "6%", "right": "3%", "width": "22px", "height": "22px", "animationDelay": "0.6s"}} viewBox={"0 0 24 24"} fill={"currentColor"}>
<path d={"M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z"} />
</svg>
<div className={"sparks"} id={"sparks"}></div>
<div className={"vignette"}></div>
<div className={"stage-kemet"}>
<div className={"mask-wrap"} id={"maskWrap"}>
<div className={"mask-beam"}></div>
<div className={"mask-rings"}><i></i><i></i></div>
<img src={"images/4dbaa5c7-da29-4729-a01c-21d410-o.webp"} className={"mask-img"} fetchPriority="high" alt={""} />
<div className={"scan-sweep"}></div>
</div>
<div className={"info-panel"}>
<div className={"kemet-eyebrow"}>
<svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
<path d={"M1 12C4 6 9 3.5 12 3.5S20 6 23 12C20 18 15 20.5 12 20.5S4 18 1 12Z"} />
<circle cx={"12"} cy={"12"} r={"3.4"} fill={"currentColor"} stroke={"none"} />
</svg>
<span>{"KEMET NEURAL ARCHIVE"}</span>
<span className={"line"}></span>
</div>
<h1 className={"kemet-title"}>{" KEMET 2099: THE"}<br />{"DIGITAL AWAKENING "}<svg className={"cursor-ico"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#cfe0ff"} strokeWidth={"1.6"}>
<path d={"M5 3 L5 19 L9.5 15 L12.5 21 L15 19.7 L12 13.8 L18 13.5 Z"} />
</svg>
</h1>
<div className={"kemet-fact"} id={"kemetFact"}>
<div className={"kemet-fact-head"}>
<span className={"kemet-fact-tag"}>{"SYSTEM // RANDOM DATA FILE"}</span>
<button type={"button"} id={"factNextBtn"} className={"kemet-fact-next"} title={"Decode another file"} aria-label={"Decode another file"}>{" ↻ "}</button>
</div>
<p className={"kemet-fact-text"} id={"kemetFactText"}><span className={"cursor"}></span></p>
<div className={"kemet-fact-foot"}>
<span id={"kemetFactIdx"}>{"FILE 01"}</span><span className={"dot"}>{"●"}</span><span>{"DECODED"}</span>
</div>
</div>
</div>
</div>
<div className={"status-panel"}>
<div className={"status-row"}>{"SYSTEM STATUS: "}<b className={"status-online"}>{"ONLINE"}</b></div>
<div className={"status-row"}>{"SYNC_LEVEL: "}<b id={"syncVal"}>{"99.8%"}</b></div>
<div className={"bar-track"}><div className={"bar-fill"}></div></div>
<div className={"status-row"} style={{"marginTop": "8px"}}>{"CPU_TEMP: "}<b>{"45°C"}</b></div>
</div>
</section></>);
}
