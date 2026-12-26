import type { Entry } from '../types';
export const BASE: Omit<Entry, "region" | "thumb">[] = [
  {
    slug: 'sphinx',
    num: '01',
    glyph: '𓁹',
    img: 'images/pexels-fabio-minetto-293441501-o.webp',
    alt: 'The Great Sphinx of Giza',
    title: 'THE GREAT SPHINX',
    cardDate: 'c. 2500 BCE — Giza',
    cardDesc:
      'Carved from a single limestone ridge, it has watched over Giza for more than 4,500 years — its missing nose still debated today.',
    lead: "Real system file, decoded from the historical record.\n\nA single ridge of limestone, carved into a reclining lion with a\npharaoh's face, has watched over the Giza plateau for roughly\nforty-five centuries. No one alive remembers who gave the order.",
    facts: [
      ['PERIOD', 'c. 2500 BCE — Old Kingdom'],
      ['LOCATION', 'Giza Plateau, Egypt'],
      ['MATERIAL', 'Single limestone bedrock outcrop'],
      ['DIMENSIONS', '~73 m long, ~20 m tall'],
      ['STATUS', 'Largest monolithic statue on Earth'],
    ],
    sections: [
      [
        'The Body of a Lion, the Face of a King',
        "The Sphinx pairs a lion's body with a human head, most likely carved in the likeness of the pharaoh Khafre, whose pyramid and valley temple sit beside it. Rather than being assembled from blocks, the entire figure was cut directly out of the plateau's natural limestone ridge, then finished with quarried blocks for details like the paws.",
      ],
      [
        'The Missing Nose',
        "The nose has been gone for centuries, and nobody knows for certain how it was lost. A popular story blames Napoleon's soldiers using it for target practice, but sketches made before Napoleon ever reached Egypt already show it missing. Other accounts point to deliberate damage in the medieval period; erosion may have played a part too. The true cause is still debated.",
      ],
      [
        'Buried in Sand, Again and Again',
        'Desert sand crept up around the Sphinx for most of its history, at times burying it up to the neck. It was cleared and reburied repeatedly across the centuries — including an attempt by a young Thutmose IV, commemorated on a stone slab between its paws — before a thorough 20th-century excavation finally uncovered it for good.',
      ],
    ],
  },
  {
    slug: 'mask',
    num: '02',
    glyph: '𓊨',
    img: 'images/pexels-aymansm-34784469-1-o.webp',
    alt: "Tutankhamun's golden burial mask",
    title: "TUTANKHAMUN'S MASK",
    cardDate: 'c. 1323 BCE — found 1922',
    cardDesc:
      "Solid gold and lapis lazuli, sealed in the dark for over 3,000 years until Howard Carter's excavation brought it into the light.",
    lead: 'Real system file, decoded from the historical record.\n\nSealed in the dark for over three thousand years, this mask covered the face\nof a teenage pharaoh — until one November day in 1922, when a flickering\ncandle finally caught the glint of gold.',
    facts: [
      ['PERIOD', 'c. 1323 BCE'],
      ['DISCOVERED', '1922, by Howard Carter'],
      ['MATERIAL', 'Solid gold, lapis lazuli, carnelian, glass'],
      ['WEIGHT', '~10.23 kg of gold'],
      ['HOME', 'Egyptian Museum collection, Cairo'],
    ],
    sections: [
      [
        "A Boy King's Burial",
        'Tutankhamun took the throne around age nine and died before turning twenty. His tomb was modest by pharaonic standards, likely never meant for a king — but that very obscurity is why it survived: unlike the grander tombs around it, it was never seriously looted.',
      ],
      [
        "Howard Carter's Discovery",
        "Archaeologist Howard Carter had searched the Valley of the Kings for years before his team uncovered a hidden staircase in November 1922. Peering through a small hole into the antechamber by candlelight, Carter famously described seeing 'wonderful things' — the mask itself was found resting directly over the mummy's head and shoulders.",
      ],
      [
        'Gold and Lapis',
        'The mask was hammered from two sheets of solid gold and fused together, then inlaid with lapis lazuli, carnelian, quartz, obsidian, and colored glass to render the striped nemes headcloth, the braided false beard, and the cobra and vulture emblems of Upper and Lower Egypt.',
      ],
    ],
  },
  {
    slug: 'pyramids',
    num: '03',
    glyph: '𓊪',
    img: 'images/abdelrhman-allam-qwvrtzurfhg-u-o.webp',
    alt: 'The Pyramids of Giza',
    title: 'PYRAMIDS OF GIZA',
    cardDate: 'c. 2560 BCE — Giza',
    cardDesc:
      'Built from roughly 2.3 million blocks for Pharaoh Khufu, it held the record for tallest man-made structure for nearly 3,800 years.',
    lead: 'Real system file, decoded from the historical record.\n\nThree pyramids, one plateau, and roughly 4,600 years of standing exactly\nwhere they were placed. The largest of them held a world record longer than\nalmost anything else humans have ever built.',
    facts: [
      ['PERIOD', 'c. 2560 BCE — Old Kingdom'],
      ['LOCATION', 'Giza Plateau, Egypt'],
      ['BUILT FOR', 'Pharaoh Khufu (Great Pyramid)'],
      ['BLOCKS', '~2.3 million limestone & granite blocks'],
      ['RECORD', 'Tallest man-made structure for ~3,800 years'],
    ],
    sections: [
      [
        'Built for Eternity',
        'The Great Pyramid was raised as a tomb for the pharaoh Khufu, with its two smaller companions built for later rulers of his line. Originally cased in polished white limestone, it would have gleamed across the desert — most of that outer casing was later stripped away for other buildings.',
      ],
      [
        'How It Was Built',
        "Exactly how ancient builders moved and stacked millions of multi-ton blocks without modern machinery is still studied today. Archaeological evidence — including a nearby workers' village — points to a large, organized, and reasonably well-fed labor force rather than the enslaved masses of popular myth, using ramps, sledges, and levers.",
      ],
      [
        'Tallest Structure for Nearly 4,000 Years',
        "At roughly 146.6 meters when finished (erosion and lost casing have brought it down to about 138.5 meters today), the Great Pyramid held the record for tallest human-made structure on Earth for close to 3,800 years, until England's Lincoln Cathedral surpassed it in the 14th century.",
      ],
    ],
  },
  {
    slug: 'rosetta',
    num: '04',
    glyph: '𓏏',
    img: 'images/images-2-o.webp',
    alt: 'The Rosetta Stone',
    title: 'THE ROSETTA STONE',
    cardDate: '196 BCE — found 1799',
    cardDesc:
      'Carved in three scripts, this decree became the exact key that finally cracked hieroglyphics open in 1822 — fitting, for this archive.',
    lead: "Real system file, decoded from the historical record.\n\nA routine administrative decree, carved in three scripts, sat forgotten for\nnearly two thousand years — until it became the single key that reopened a\ncivilization's entire written language.",
    facts: [
      ['CARVED', '196 BCE'],
      ['REDISCOVERED', '1799, near Rosetta'],
      ['MATERIAL', 'Granodiorite stele'],
      ['SCRIPTS', 'Hieroglyphic, Demotic, Ancient Greek'],
      ['HOME', 'British Museum, London (since 1802)'],
    ],
    sections: [
      [
        'A Priestly Decree',
        "The stone records a fairly ordinary decree issued by a council of priests honoring the young pharaoh Ptolemy V. What made it extraordinary wasn't its content, but its form: the same text repeated in three different scripts, so it could be read across Egypt's languages of the day.",
      ],
      [
        "Found by Napoleon's Soldiers",
        "French soldiers rebuilding a fort near the town of Rosetta unearthed the slab in 1799, during Napoleon's Egyptian campaign. After the French surrender it passed to the British under treaty terms and has been housed in the British Museum since 1802.",
      ],
      [
        'The Key That Opened Hieroglyphics',
        'Because the same passage appeared in Greek — a language scholars could already read — the stone gave linguists a way in. It took over two decades of work before Jean-François Champollion published the breakthrough in 1822, finally cracking a script that had been unreadable for centuries.',
      ],
    ],
  },
  {
    slug: 'karnak',
    num: '05',
    glyph: '𓆣',
    img: 'images/pexels-yigithan02-5572502-o.webp',
    alt: 'Karnak Temple complex',
    title: 'KARNAK TEMPLE',
    cardDate: 'c. 2055 BCE – 100 CE',
    cardDesc:
      'Expanded by dozens of pharaohs across more than 2,000 years, Karnak grew into the largest religious complex ever built.',
    lead: 'Real system file, decoded from the historical record.\n\nNo single pharaoh built Karnak. Dozens did, across more than two thousand\nyears, each adding onto the last — until it grew into the largest religious\ncomplex ever constructed.',
    facts: [
      ['PERIOD', 'c. 2055 BCE – 100 CE'],
      ['LOCATION', 'Luxor, Egypt (ancient Thebes)'],
      ['DEDICATED TO', 'Primarily the god Amun-Ra'],
      ['SIZE', '~200 acres of temples, halls & shrines'],
      ['BUILDERS', 'Expanded by 30+ pharaohs over time'],
    ],
    sections: [
      [
        'Two Thousand Years in the Making',
        'Karnak began modestly in the Middle Kingdom and was continually expanded through the New Kingdom and into the Greco-Roman period. Each ruler tended to add their own gate, hall, or shrine, layering roughly two millennia of architecture and ambition onto the same sacred ground.',
      ],
      [
        'The Great Hypostyle Hall',
        "The complex's most famous space is a forest of 134 massive stone columns, some over 20 meters tall, originally roofed and painted in vivid colors. Walking through it was meant to feel like entering a world built for gods, not people.",
      ],
      [
        'A City of Temples',
        "Karnak isn't a single building but an entire precinct — temples to Amun, Mut, and Montu, sacred lakes, obelisks, and processional avenues lined with sphinxes, all connected and expanded generation after generation.",
      ],
    ],
  },
  {
    slug: 'abu-simbel',
    num: '06',
    glyph: '𓅓',
    img: 'images/pexels-keeper-6322875-o.webp',
    alt: 'Abu Simbel temple',
    title: 'ABU SIMBEL',
    cardDate: 'c. 1264 BCE — moved 1968',
    cardDesc:
      'Carved into a mountainside for Ramesses II, the entire temple was cut apart and relocated block-by-block to escape the rising Nile.',
    lead: 'Real system file, decoded from the historical record.\n\nCarved directly into a mountainside for a pharaoh who never lacked for\nconfidence, the entire temple was later cut apart and reassembled elsewhere\nto escape a rising lake.',
    facts: [
      ['PERIOD', 'c. 1264 BCE'],
      ['BUILT FOR', 'Ramesses II and Queen Nefertari'],
      ['LOCATION', 'Nubia, southern Egypt'],
      ['RELOCATED', '1968, block by block'],
      ['FEATURE', 'Sunlight aligns with the sanctuary twice a year'],
    ],
    sections: [
      [
        'Carved Into a Mountain',
        'Rather than building upward, Ramesses II had two temples cut directly into a sandstone cliff — the larger one fronted by four seated colossi of himself, each over 20 meters tall, with a smaller temple beside it honoring Nefertari.',
      ],
      [
        'Saved from the Flood',
        'Construction of the Aswan High Dam in the 1960s threatened to submerge the temples under the rising waters of Lake Nasser. In a UNESCO-led rescue operation, engineers cut the entire monument into more than a thousand blocks and reassembled it on higher ground in 1968, inside an artificial mountain.',
      ],
      [
        'The Sun Festival',
        'The temple was aligned so that, twice a year, sunlight travels down the entire corridor to illuminate statues deep in the inner sanctuary — a piece of astronomical precision built into the design more than 3,000 years ago.',
      ],
    ],
  },
];
