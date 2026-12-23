export const projects = [
  {
    slug: "gradient",
    figure: {
      src: "/projects/gradient.svg", width: 960, height: 480,
      caption: "Two grading labels for the same card.",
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
      "How much is a 10 worth? For trading cards, the answer depends in part on who graded the card. A CGC 10 and a PSA 10 can sell for different prices, even when the cards underneath the labels are the same edition.",
      "I built Gradient to find those gaps. The JavaScript scanner matches CGC 10 Pokémon cards on eBay with Collectr’s PSA 10 valuations. I use Astra 6.3 to estimate grades from listing photos and calculate the most I’d pay after grading and transaction fees.",
      "The tricky part is figuring out how much of the gap survives regrading. There’s a fee to pay, time spent waiting, and a chance the card comes back a 9. That last possibility can change the whole calculation.",
    ],
  },
  {
    slug: "rivendell",
    figure: {
      src: "/projects/rivendell.svg", width: 960, height: 480,
      caption: "An illustration of the valley that gives Rivendell its name.",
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
      "Rivendell is where I invest in early-stage companies. It gives me a different way to think about a question I also spend time on at Formenos. What can I learn about a business from the evidence available today?",
      "With a public company, I can often go back years and compare what management said with what happened. An early-stage company might have only a handful of customers. In that case, a useful place to start is with one of them. What did they do before the product existed, and what convinced them to switch?",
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
    summary: "Multi-GPU Ethereum Mining Rig averaging 240 MH/s on eight Radeon RX 570 and RX 580 cards",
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
