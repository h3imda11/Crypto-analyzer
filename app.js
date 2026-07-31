const analyses = {
  "BTC": {
    name: "Bitcoin",
    id: "bitcoin",
    direction: "NEUTRAL",
    event: "Federal Reserve holds rates at 3.50–3.75% with three hawkish dissents, keeping hike pressure alive",
    sentiment: "Neutral – mixed relief from hold offset by elevated-rate uncertainty"
  },
  "ETH": {
    name: "Ethereum",
    id: "ethereum",
    direction: "UP",
    event: "Morgan Stanley launches low-cost spot Ethereum ETP with staking rewards on NYSE Arca",
    sentiment: "Positive – new institutional product and staking yield access"
  },
  "SOL": {
    name: "Solana",
    id: "solana",
    direction: "UP",
    event: "Morgan Stanley launches low-cost Solana ETP with staking on NYSE Arca",
    sentiment: "Positive – institutional product launch and yield pass-through"
  },
  "XRP": {
    name: "XRP",
    id: "ripple",
    direction: "DOWN",
    event: "CLARITY Act Senate odds fall sharply after missed August deadline and legislative delay",
    sentiment: "Negative – regulatory clarity catalyst pushed further out"
  },
  "BNB": {
    name: "BNB",
    id: "binancecoin",
    direction: "NEUTRAL",
    event: "Broader market consolidates after Fed decision; no major BNB-specific catalyst",
    sentiment: "Neutral – follows overall risk sentiment"
  },
  "DOGE": {
    name: "Dogecoin",
    id: "dogecoin",
    direction: "NEUTRAL",
    event: "No single dominant event; meme sector rotates with speculative small-cap flows",
    sentiment: "Neutral – secondary to major macro and institutional moves"
  },
  "ADA": {
    name: "Cardano",
    id: "cardano",
    direction: "NEUTRAL",
    event: "Ouroboros Leios scaling work continues; no major near-term catalyst this week",
    sentiment: "Neutral – development progress but muted market reaction"
  },
  "TRX": {
    name: "TRON",
    id: "tron",
    direction: "NEUTRAL",
    event: "No standout single event; stablecoin activity remains steady on the network",
    sentiment: "Neutral – follows broader market"
  },
  "LINK": {
    name: "Chainlink",
    id: "chainlink",
    direction: "NEUTRAL",
    event: "No major chain-specific event dominating price action this week",
    sentiment: "Neutral – tracks overall crypto risk appetite"
  },
  "AVAX": {
    name: "Avalanche",
    id: "avalanche-2",
    direction: "NEUTRAL",
    event: "No dominant single catalyst; price moves with broader altcoin rotation",
    sentiment: "Neutral"
  },
  "DOT": {
    name: "Polkadot",
    id: "polkadot",
    direction: "NEUTRAL",
    event: "No major standout event driving directional conviction",
    sentiment: "Neutral"
  },
  "MATIC": {
    name: "Polygon",
    id: "matic-network",
    direction: "NEUTRAL",
    event: "No single high-impact event identified this period",
    sentiment: "Neutral"
  },
  "SHIB": {
    name: "Shiba Inu",
    id: "shiba-inu",
    direction: "NEUTRAL",
    event: "Speculative flows into meme names after Fed decision, no unique catalyst",
    sentiment: "Neutral"
  },
  "LTC": {
    name: "Litecoin",
    id: "litecoin",
    direction: "NEUTRAL",
    event: "No major independent catalyst; tracks Bitcoin closely",
    sentiment: "Neutral"
  },
  "BCH": {
    name: "Bitcoin Cash",
    id: "bitcoin-cash",
    direction: "NEUTRAL",
    event: "No standout event; follows Bitcoin price action",
    sentiment: "Neutral"
  },
  "XLM": {
    name: "Stellar",
    id: "stellar",
    direction: "NEUTRAL",
    event: "No dominant single event this week",
    sentiment: "Neutral"
  },
  "XMR": {
    name: "Monero",
    id: "monero",
    direction: "UP",
    event: "Privacy-coin sector quietly outperforms amid broader market turbulence",
    sentiment: "Positive – relative strength in privacy narrative"
  },
  "HYPE": {
    name: "Hyperliquid",
    id: "hyperliquid",
    direction: "DOWN",
    event: "Large HYPE unstaking event and recent perpetual market liquidation spike",
    sentiment: "Negative – supply overhang and volatility risk"
  },
  "ZEC": {
    name: "Zcash",
    id: "zcash",
    direction: "NEUTRAL",
    event: "Continued turnstile migration from Orchard pool after Ironwood activation",
    sentiment: "Neutral – technical migration, limited immediate price driver"
  },
  "USDT": {
    name: "Tether",
    id: "tether",
    direction: "NEUTRAL",
    event: "Stablecoin; no directional price event applicable",
    sentiment: "Neutral – peg maintained"
  },
  "USDC": {
    name: "USD Coin",
    id: "usd-coin",
    direction: "NEUTRAL",
    event: "Stablecoin; no directional price event applicable",
    sentiment: "Neutral – peg maintained"
  }
};

// Common ticker → CoinGecko id fallbacks for any coin not in analyses
const extraIds = {
  "SUI": "sui",
  "NEAR": "near",
  "APT": "aptos",
  "ARB": "arbitrum",
  "OP": "optimism",
  "INJ": "injective-protocol",
  "FTM": "fantom",
  "AAVE": "aave",
  "UNI": "uniswap",
  "ATOM": "cosmos",
  "FIL": "filecoin",
  "ICP": "internet-computer",
  "VET": "vechain",
  "ALGO": "algorand",
  "HBAR": "hedera-hashgraph",
  "CRO": "crypto-com-chain",
  "TON": "the-open-network",
  "PEPE": "pepe",
  "WIF": "dogwifcoin",
  "BONK": "bonk"
};

const list = document.getElementById("cryptoList");
Object.keys(analyses).forEach(ticker => {
  const opt = document.createElement("option");
  opt.value = ticker;
  opt.label = analyses[ticker].name;
  list.appendChild(opt);
});

const input = document.getElementById("cryptoInput");
const btn = document.getElementById("analyzeBtn");
const result = document.getElementById("result");
const empty = document.getElementById("empty");
const loading = document.getElementById("loading");

function formatPrice(price) {
  if (price >= 1000) return "$" + price.toLocaleString("en-US", { maximumFractionDigits: 0 });
  if (price >= 1) return "$" + price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (price >= 0.01) return "$" + price.toFixed(4);
  return "$" + price.toFixed(6);
}

async function fetchPrice(coinId) {
  try {
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd&include_24hr_change=true`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    if (!data[coinId]) throw new Error("Coin not found");
    return {
      price: data[coinId].usd,
      change: data[coinId].usd_24h_change
    };
  } catch (e) {
    console.warn("Price fetch failed:", e);
    return null;
  }
}

async function showAnalysis(ticker) {
  const key = ticker.trim().toUpperCase();
  const data = analyses[key];
  const coinId = data ? data.id : (extraIds[key] || key.toLowerCase());

  // UI state
  btn.disabled = true;
  loading.classList.remove("hidden");
  result.classList.add("hidden");
  empty.style.display = "none";

  // Fetch live price
  const live = await fetchPrice(coinId);

  // Reset price display
  const priceEl = document.getElementById("r-price");
  const changeEl = document.getElementById("r-change");
  priceEl.textContent = "—";
  changeEl.textContent = "";
  changeEl.className = "change";

  if (live) {
    priceEl.textContent = formatPrice(live.price);
    if (live.change != null) {
      const ch = live.change;
      const sign = ch >= 0 ? "+" : "";
      changeEl.textContent = `${sign}${ch.toFixed(2)}% (24h)`;
      changeEl.className = "change " + (ch > 0.15 ? "up" : ch < -0.15 ? "down" : "flat");
    }
  } else {
    priceEl.textContent = "Price unavailable";
  }

  // Event / sentiment
  if (data) {
    document.getElementById("r-crypto").textContent = `${data.name} (${key})`;
    const dirEl = document.getElementById("r-direction");
    dirEl.textContent = data.direction;
    dirEl.className = "direction " + data.direction.toLowerCase();
    document.getElementById("r-event").textContent = data.event;
    document.getElementById("r-sentiment").textContent = data.sentiment;
  } else {
    document.getElementById("r-crypto").textContent = key;
    const dirEl = document.getElementById("r-direction");
    dirEl.textContent = "NEUTRAL";
    dirEl.className = "direction neutral";
    document.getElementById("r-event").textContent = "No single dominant global event identified for this asset at present";
    document.getElementById("r-sentiment").textContent = "Neutral – insufficient high-impact catalyst";
  }

  loading.classList.add("hidden");
  result.classList.remove("hidden");
  btn.disabled = false;
}

btn.addEventListener("click", () => {
  if (input.value.trim()) showAnalysis(input.value);
});

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && input.value.trim()) showAnalysis(input.value);
});

input.addEventListener("change", () => {
  if (input.value.trim()) showAnalysis(input.value);
});
