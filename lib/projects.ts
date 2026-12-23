export const projects = [
  {
    slug: "gradient",
    figure: {
      src: "/projects/magikarp-front.jpg", back: "/projects/magikarp-back.jpg", width: 1081, height: 1800,
      caption: "CGC grading scans of Magikarp XY143, Gem Mint 10.",
    },
    title: "Gradient",
    date: "2026-12",
    summary: "AI pregrading for CGC to PSA card arbitrage",
    listing: {
      compact: "CGC to PSA regrading arbitrage bot",
      mobile: "FastAPI scanner for CGC to PSA arbitrage",
      full: "FastAPI scanner for CGC 10 to PSA 10 spreads net of grading and resale fees",
    },
    url: "https://gradient-tcg.vercel.app/",
    paragraphs: [
      "The Magikarp above was listed on eBay for $1,009.34. Collectr valued the same card in a PSA 10 at $2,312. The catch was that the 10 on the label came from CGC.",
      "I built Gradient to find Pokémon cards where that gap might be worth paying to have the card regraded. The scanner matches CGC 10 listings on eBay with PSA 10 valuations for the same set, card number and variant.",
      "The most useful part of a seller’s photo is often the barcode. We use Astra 6.3 to read it from the CGC label and pull up CGC’s high-resolution grading images of the front and back. That gives us a much better look at the card than a photo taken through a reflective plastic case.",
      "Astra estimates centering by comparing the widths of opposite borders. It also checks the edges for whitening, the corners for wear and the surface for visible defects. A tiny white spot on a back corner can be easy to miss in a listing thumbnail.",
      "Gradient flags the strongest candidates for me to review. I look at the scans, check the price and decide which cards to buy and send to PSA.",
      "On some of those cards, the projected return is 50–70% after grading and selling fees if the card earns a PSA 10. Before I bid, I also want to know what I’d lose if it comes back a 9. That’s usually what sets my maximum price.",
    ],
  },
  {
    slug: "rivendell",
    figure: {
      src: "/projects/rivendell-home.jpg", width: 1200, height: 720,
      caption: "Rivendell’s homepage.",
    },
    title: "Rivendell",
    date: "2026-11",
    summary: "Syndicate fund backing AI infra and apps",
    listing: {
      compact: "Syndicate backing AI infra and apps",
      mobile: "Syndicate fund backing AI infra and apps",
      full: "Syndicate fund backing AI infra and apps",
    },
    url: "https://rivendellfund.com/",
    paragraphs: [
      "At Rivendell, we invest in early-stage companies building AI infrastructure and applications. We write a $10,000 first check and introduce founders to other investors who can help close the rest of the round.",
      "On the infrastructure side, I’m interested in what happens after an AI agent finishes a task. Say it takes the agent ten tries to get something right. What should it remember on the eleventh? Memorable turns the record of those attempts into a sequence of steps the agent can reuse.",
      "On the applications side, I like to start with a specific job someone has to do every day. Before a patient can get a knee MRI, an orthopedic clinic may need to document why it’s necessary and get approval from the insurer. Auxo Health builds AI agents that handle coding, prior authorization and claims for those clinics.",
      "When a company has only a handful of customers, I want to talk to one of them. What did they do before the product existed? What finally convinced them to switch?",
    ],
  },
  {
    slug: "tesseract",
    figure: {
      src: "/projects/tesseract/figure", width: 1800, height: 1200,
      caption: "T972 tray with three PCIe x16 cards, modeled in Shapr3D.",
    },
    title: "Tesseract",
    date: "2026-09",
    summary: "Analog compute-in-memory for inference on NAND flash",
    listing: {
      compact: "Analog NAND inference accelerator",
      mobile: "Analog in-memory inference on NAND flash",
      full: "Analog compute-in-memory for neural network inference on NAND flash",
    },
    paragraphs: [],
  },
  {
    slug: "formenos",
    figure: {
      src: "/projects/formenos.svg", width: 960, height: 480,
      caption: "Long and short positions in a hypothetical portfolio.",
    },
    title: "Formenos",
    date: "2026-04",
    summary: "Long/short equity hedge fund with 30%+ annual returns",
    listing: {
      compact: "L/S equity fund, 30%+ annual returns",
      mobile: "L/S equity hedge fund, 30%+ annual returns",
      full: "Long/short equity hedge fund with 30%+ annual returns and position-level P&L",
    },
    url: "https://formenos.ai/",
    paragraphs: [
      "I run Formenos, a long/short equity hedge fund. Part of the work is building the software I use to follow the portfolio.",
      "One question behind the dashboard is simple. When a stock moves, how much did it matter to the fund? A big move in a small position can have less impact than a quiet day in a much larger one. And for a short, the direction flips.",
      "The dashboard puts positions and their contributions to performance alongside research, including analyst price targets. That gives me a place to start digging into what changed during the day.",
    ],
  },
  {
    slug: "ember",
    title: "Ember",
    figure: {
      src: "/projects/ember.jpg", width: 1920, height: 1124,
      caption: "Ember, my eight-GPU mining rig, modeled in Shapr3D.",
    },
    date: "2019-06",
    summary: "Multi-GPU Ethereum Mining Rig",
    listing: {
      compact: "Multi-GPU Ethereum Rig at 240 MH/s",
      mobile: "Multi-GPU Ethereum Mining Rig at 240 MH/s",
      full: "Multi-GPU Ethereum Mining Rig averaging 240 MH/s on eight Radeon GPUs",
    },
    paragraphs: [
      "In middle school, I loved building computers. At some point I decided to see how much Ethereum I could mine in our basement. I ended up with eight graphics cards in one machine, a mix of AMD Radeon RX 570s and RX 580s.",
      "Getting all eight cards running was only half the project. Every card needed power and a steady supply of cool air. Whatever heat the fans pulled off the cards ended up in the basement. In effect, I’d built a space heater that paid me in Ethereum.",
      "I installed HiveOS, configured the mining software, and joined a mining pool. My rig contributed computing power alongside other miners, and the pool sent my share of the rewards to my Ethereum wallet.",
      "Across all eight GPUs, the rig averaged 240 MH/s on Ethash. At its peak, it earned me about $50 a day.",
    ],
  },
]
