import { ENTRIES } from '../data/entries';
export default function HomePreviews() {
  return (<><section id={"homePreviews"} className={"home-previews"}>
<div className={"home-previews-inner"}>
<div className={"page-eyebrow home-previews-eyebrow"}>
<span>{"SYSTEM // ARCHIVE INDEX"}</span><span className={"line"}></span>
</div>
<button type={"button"} className={"feature-block"} data-view={"project"}>
<div className={"feature-block-bar"}>
<span className={"tbar-dot tbar-dot--red"}></span>
<span className={"tbar-dot tbar-dot--yellow"}></span>
<span className={"tbar-dot tbar-dot--green"}></span>
<span className={"feature-block-path"}>{"~/kemet/archive_log_001.sys"}</span>
</div>
<div className={"feature-block-body"}>
<span className={"feature-block-tag"}>{"[ 01 ] SYSTEM ORIGIN"}</span>
<h3 className={"feature-block-title"}>{"THE PROJECT"}</h3>
<p className={"feature-block-desc"}>{" Why this archive exists, and what's real versus imagined in it — the manifesto behind Kemet 2099. "}</p>
<span className={"feature-block-cta"}>{"Read the manifesto →"}</span>
</div>
</button>
<div className={"section-row"}>
<a href={"#archives"} className={"archive-block"} data-view={"archives"}>
<span className={"archive-block-glyph"} aria-hidden={"true"}>{"𓋹"}</span>
<span className={"archive-block-tag"}>{"[ 02 ] DATA ARCHIVES"}</span>
<h3 className={"archive-block-title"}>{`${ENTRIES.length} DECODED FILES`}</h3>
<ul className={"archive-block-list"}>
<li>{"The Great Sphinx"}</li>
<li>{"Tutankhamun’s Mask"}</li>
<li>{"Pyramids of Giza"}</li>
<li>{"The Rosetta Stone"}</li>
</ul>
<span className={"archive-block-cta"}>{"Enter archive →"}</span>
</a>
<a href={"#capabilities"} className={"stat-block"} data-view={"capabilities"}>
<span className={"stat-block-glyph"} aria-hidden={"true"}>{"𓊪"}</span>
<span className={"stat-block-tag"}>{"[ 03 ] CAPABILITIES"}</span>
<div className={"stat-block-grid"}>
<div className={"stat-block-item"}><b>{"4,500+"}</b><span>{"years old"}</span></div>
<div className={"stat-block-item"}><b>{"2.3M"}</b><span>{"blocks moved"}</span></div>
<div className={"stat-block-item"}><b>{"20yrs"}</b><span>{"build time"}</span></div>
</div>
<span className={"stat-block-cta"}>{"See the numbers →"}</span>
</a>
</div>
<div className={"timeline-section"}>
<div className={"page-eyebrow home-previews-eyebrow"}>
<span>{"SYSTEM // EVENT LOG"}</span><span className={"line"}></span>
</div>
<h3 className={"timeline-heading"}>{"FIVE THOUSAND YEARS, LOGGED"}</h3>
<div className={"timeline"} id={"kemetTimeline"}>
<div className={"timeline-item"}>
<span className={"timeline-node"}></span>
<div className={"timeline-content"}>
<span className={"timeline-date"}>{"c. 3100 BCE"}</span>
<h4>{"Unification of Egypt"}</h4>
<p>{" Upper and Lower Egypt are unified under a single ruler, traditionally remembered as Narmer. "}</p>
</div>
</div>
<div className={"timeline-item"}>
<span className={"timeline-node"}></span>
<div className={"timeline-content"}>
<span className={"timeline-date"}>{"c. 2560 BCE"}</span>
<h4>{"The Great Pyramid completed"}</h4>
<p>{" The Great Pyramid of Giza is finished as a tomb for Pharaoh Khufu — the last surviving Ancient Wonder of the World. "}</p>
</div>
</div>
<div className={"timeline-item"}>
<span className={"timeline-node"}></span>
<div className={"timeline-content"}>
<span className={"timeline-date"}>{"1279–1213 BCE"}</span>
<h4>{"Reign of Ramesses II"}</h4>
<p>{" One of Egypt's most powerful pharaohs rules for 66 years, leaving behind Abu Simbel and countless monuments. "}</p>
</div>
</div>
<div className={"timeline-item"}>
<span className={"timeline-node"}></span>
<div className={"timeline-content"}>
<span className={"timeline-date"}>{"196 BCE"}</span>
<h4>{"The Rosetta Stone is carved"}</h4>
<p>{" A decree is inscribed in three scripts — hieroglyphic, Demotic, and Greek — the key that would one day unlock the language. "}</p>
</div>
</div>
<div className={"timeline-item"}>
<span className={"timeline-node"}></span>
<div className={"timeline-content"}>
<span className={"timeline-date"}>{"30 BCE"}</span>
<h4>{"Death of Cleopatra VII"}</h4>
<p>{" Egypt's last pharaoh dies, and the civilization becomes a province of Rome, closing the age of the pharaohs. "}</p>
</div>
</div>
<div className={"timeline-item"}>
<span className={"timeline-node"}></span>
<div className={"timeline-content"}>
<span className={"timeline-date"}>{"1799 AD"}</span>
<h4>{"The Rosetta Stone resurfaces"}</h4>
<p>{" Napoleon's soldiers rediscover the stone near the town of Rosetta, ending 1,400 years of silence around hieroglyphics. "}</p>
</div>
</div>
<div className={"timeline-item"}>
<span className={"timeline-node"}></span>
<div className={"timeline-content"}>
<span className={"timeline-date"}>{"1822 AD"}</span>
<h4>{"Hieroglyphics decoded"}</h4>
<p>{" Jean-François Champollion finally cracks the script, reopening three thousand years of Egyptian writing to the world. "}</p>
</div>
</div>
<div className={"timeline-item"}>
<span className={"timeline-node"}></span>
<div className={"timeline-content"}>
<span className={"timeline-date"}>{"1922 AD"}</span>
<h4>{"Tutankhamun's tomb found"}</h4>
<p>{" Howard Carter uncovers the boy king's nearly intact tomb — one of the richest archaeological finds in history. "}</p>
</div>
</div>
</div>
</div>
</div>
</section></>);
}
