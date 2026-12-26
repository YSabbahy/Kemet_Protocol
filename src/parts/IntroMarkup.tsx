export default function IntroMarkup() {
  return (<><div id={"introOverlay"} className={"stage fixed inset-0 z-40 overflow-hidden flex items-center justify-center bg-[radial-gradient(ellipse_700px_400px_at_50%_8%,rgba(233,192,99,0.10),transparent_65%),radial-gradient(ellipse_1200px_900px_at_50%_50%,#070c1a,#03050c_75%)]"}>
<canvas id={"bg"} className={"absolute inset-0 block w-full h-full"}></canvas>
<div className={"absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.65)_100%)]"}></div>
<div id={"restartBtn"} className={"restart absolute top-6 left-1/2 -translate-x-1/2 z-10 text-[10px] tracking-[0.2em] text-slate-400/40 cursor-pointer select-none opacity-0 transition-opacity duration-500 hover:text-[#e9c063]"}>{" RESTART SEQUENCE "}</div>
<button id={"muteBtn"} type={"button"} className={"absolute top-6 right-6 z-10 text-[10px] tracking-[0.2em] text-slate-400/50 border border-slate-400/20 rounded px-2 py-1 hover:text-[#e9c063] hover:border-[#e9c063]/40 transition-colors"}>{" VOICE: ON "}</button>
<div id={"panel"} className={"relative z-10 panel"}>
<span className={"corner corner-tl"}></span>
<span className={"corner corner-br"}></span>
<p className={"eyebrow"}>{"SYSTEM // KEMET-2099"}</p>
<div className={"idle-block"}>
<div className={"title-line"}>{"INITIATING KEMET PROTOCOL"}</div>
<div className={"input-row"}>
<input id={"nameInput"} type={"text"} maxLength={24} placeholder={"ENTER YOUR NAME"} autoComplete={"off"} spellCheck={false} />
<span className={"enter-hint"}>{"↵ ENTER"}</span>
</div>
</div>
<div className={"hidden active-block"}>
<div id={"activeLine"} className={"title-line"}> </div>
<p className={"status-line"}>{"STATUS: "}<span>{"ONLINE"}</span></p>
<button id={"enterBtn"} className={"enter-btn hidden mt-6 w-full border border-[#e9c063]/50 text-[#e9c063] text-[13px] tracking-[0.3em] py-3 uppercase hover:bg-[#e9c063]/10 hover:border-[#e9c063] transition-colors"}>{" Enter Site "}</button>
</div>
</div>
</div>
</>);
}
