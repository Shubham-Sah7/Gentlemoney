/**
 * Illustrative market snapshot datasets for Gentle Money (Market Home).
 * Note: All figures are static sample data for design prototyping and are
 * explicitly labelled as non-live illustrative snapshots in the UI.
 */

export type AssetCategoryId =
  | "all"
  | "stocks"
  | "mutual-funds"
  | "commodities"
  | "currencies"

export type TimeframeId = "1D" | "1W" | "1M"
export type StockFocusTab = "gainers" | "losers" | "active"
export type MarketCapFilter = "large" | "mid" | "small" | "all"
export type MarketSessionId = "dec-10" | "dec-09" | "dec-08"

export interface MarketCategory {
  id: AssetCategoryId
  label: string
}

export const MARKET_CATEGORIES: MarketCategory[] = [
  { id: "all", label: "All Assets" },
  { id: "stocks", label: "Stocks" },
  { id: "mutual-funds", label: "Mutual Funds" },
  { id: "commodities", label: "Commodities" },
  { id: "currencies", label: "Currencies" },
]

export interface IndexSeriesSnapshot {
  value: number
  changePts: number
  changePct: number
  prevClose: number
  dayLow: number
  dayHigh: number
  series: Record<TimeframeId, number[]>
}

export interface MarketIndexItem {
  id: "nifty-50" | "sensex" | "nifty-bank" | "nifty-500"
  name: string
  exchange: "NSE" | "BSE"
  snapshot: IndexSeriesSnapshot
}

export interface StockFocusItem {
  symbol: string
  monogram: string
  company: string
  sector: string
  cap: Exclude<MarketCapFilter, "all">
  price: number
  changePct: number
  changeAbs: number
  volumeText: string
  dayRange: string
  peRatio: string
  sparkline: number[]
}

export type SectorIconKey =
  | "finance"
  | "trading"
  | "textile"
  | "capital-goods"
  | "it"
  | "pharma"
  | "auto"
  | "energy"

export interface SectorBreadthItem {
  id: string
  name: string
  icon: SectorIconKey
  totalStocks: number
  advancing: number
  declining: number
  unchanged: number
  avgChangePct: number
}

export interface CrossAssetHighlight {
  id: string
  categoryTarget: Exclude<AssetCategoryId, "all">
  categoryLabel: string
  name: string
  subtitle: string
  valueText: string
  deltaText: string
  isPositive: boolean
  series: number[]
}

export interface MarketSessionSnapshot {
  id: MarketSessionId
  shortDate: string
  fullDate: string
  sessionStatus: string
  indices: MarketIndexItem[]
  stocks: StockFocusItem[]
  sectors: SectorBreadthItem[]
  listedStocksTotal: number
  totalMarketCapText: string
  crossAssets: CrossAssetHighlight[]
}

export const MARKET_SESSIONS: MarketSessionSnapshot[] = [
  {
    id: "dec-10",
    shortDate: "10 Dec '26",
    fullDate: "Thu, 10 Dec 2026",
    sessionStatus: "Sample Close",
    listedStocksTotal: 5706,
    totalMarketCapText: "₹520L Cr",
    indices: [
      {
        id: "nifty-50",
        name: "NIFTY 50",
        exchange: "NSE",
        snapshot: {
          value: 24618.4,
          changePts: 142.35,
          changePct: 0.58,
          prevClose: 24476.05,
          dayLow: 24432.1,
          dayHigh: 24658.9,
          series: {
            "1D": [
              24476, 24455, 24490, 24518, 24495, 24542, 24570, 24558, 24594,
              24618,
            ],
            "1W": [
              24180, 24250, 24210, 24340, 24410, 24388, 24495, 24540, 24618,
            ],
            "1M": [
              23820, 23940, 23890, 24060, 24190, 24120, 24310, 24475, 24618,
            ],
          },
        },
      },
      {
        id: "sensex",
        name: "SENSEX",
        exchange: "BSE",
        snapshot: {
          value: 81142.85,
          changePts: 428.6,
          changePct: 0.53,
          prevClose: 80714.25,
          dayLow: 80590.4,
          dayHigh: 81260.15,
          series: {
            "1D": [
              80714, 80645, 80730, 80810, 80775, 80915, 80980, 81040, 81095,
              81143,
            ],
            "1W": [
              79840, 80010, 79960, 80280, 80490, 80410, 80780, 80940, 81143,
            ],
            "1M": [
              78650, 79020, 78910, 79440, 79890, 79720, 80280, 80710, 81143,
            ],
          },
        },
      },
      {
        id: "nifty-bank",
        name: "NIFTY BANK",
        exchange: "NSE",
        snapshot: {
          value: 52894.15,
          changePts: -186.45,
          changePct: -0.35,
          prevClose: 53080.6,
          dayLow: 52740.8,
          dayHigh: 53155.2,
          series: {
            "1D": [
              53081, 53120, 53055, 53010, 52970, 52995, 52910, 52865, 52915,
              52894,
            ],
            "1W": [
              53240, 53190, 53280, 53150, 53090, 53110, 53010, 52940, 52894,
            ],
            "1M": [
              52110, 52450, 52690, 52980, 53210, 53140, 53060, 52990, 52894,
            ],
          },
        },
      },
      {
        id: "nifty-500",
        name: "NIFTY 500",
        exchange: "NSE",
        snapshot: {
          value: 22486.7,
          changePts: 92.15,
          changePct: 0.41,
          prevClose: 22394.55,
          dayLow: 22340.0,
          dayHigh: 22512.3,
          series: {
            "1D": [
              22395, 22370, 22405, 22425, 22412, 22440, 22455, 22462, 22474,
              22487,
            ],
            "1W": [
              22120, 22190, 22160, 22245, 22310, 22290, 22385, 22430, 22487,
            ],
            "1M": [
              21790, 21910, 21880, 22050, 22180, 22140, 22290, 22395, 22487,
            ],
          },
        },
      },
    ],
    stocks: [
      // Large Cap — Gainers & Losers & Most Active
      {
        symbol: "BAJAJHLDNG",
        monogram: "BH",
        company: "Bajaj Holdings & Investment Ltd.",
        sector: "Financial Services",
        cap: "large",
        price: 11833.0,
        changePct: 3.58,
        changeAbs: 408.9,
        volumeText: "4.2L vol",
        dayRange: "₹11,410 – ₹11,895",
        peRatio: "18.4x",
        sparkline: [11420, 11460, 11520, 11495, 11610, 11690, 11755, 11833],
      },
      {
        symbol: "ADANIENSOL",
        monogram: "AE",
        company: "Adani Energy Solutions Ltd.",
        sector: "Power Transmission",
        cap: "large",
        price: 1327.8,
        changePct: 2.93,
        changeAbs: 37.8,
        volumeText: "3.9M vol",
        dayRange: "₹1,284 – ₹1,338",
        peRatio: "46.2x",
        sparkline: [1290, 1296, 1292, 1304, 1312, 1308, 1321, 1328],
      },
      {
        symbol: "TRENT",
        monogram: "TR",
        company: "Trent Ltd.",
        sector: "Retail",
        cap: "large",
        price: 6842.5,
        changePct: 2.41,
        changeAbs: 161.0,
        volumeText: "1.8M vol",
        dayRange: "₹6,675 – ₹6,868",
        peRatio: "82.1x",
        sparkline: [6680, 6705, 6740, 6725, 6780, 6805, 6822, 6843],
      },
      {
        symbol: "BEL",
        monogram: "BL",
        company: "Bharat Electronics Ltd.",
        sector: "Capital Goods",
        cap: "large",
        price: 318.45,
        changePct: 1.98,
        changeAbs: 6.18,
        volumeText: "18.4M vol",
        dayRange: "₹311 – ₹320",
        peRatio: "41.7x",
        sparkline: [312, 313, 314, 313.5, 315.8, 317.1, 317.6, 318.5],
      },
      {
        symbol: "RELIANCE",
        monogram: "RI",
        company: "Reliance Industries Ltd.",
        sector: "Energy & Retail",
        cap: "large",
        price: 1348.2,
        changePct: 1.46,
        changeAbs: 19.4,
        volumeText: "14.2M vol",
        dayRange: "₹1,326 – ₹1,353",
        peRatio: "25.8x",
        sparkline: [1329, 1332, 1335, 1333, 1340, 1344, 1345, 1348],
      },
      {
        symbol: "INFY",
        monogram: "IN",
        company: "Infosys Ltd.",
        sector: "Information Tech",
        cap: "large",
        price: 1894.6,
        changePct: -2.18,
        changeAbs: -42.2,
        volumeText: "9.6M vol",
        dayRange: "₹1,886 – ₹1,938",
        peRatio: "27.4x",
        sparkline: [1936, 1930, 1922, 1916, 1908, 1901, 1898, 1895],
      },
      {
        symbol: "TCS",
        monogram: "TC",
        company: "Tata Consultancy Services Ltd.",
        sector: "Information Tech",
        cap: "large",
        price: 4168.0,
        changePct: -1.84,
        changeAbs: -78.1,
        volumeText: "3.7M vol",
        dayRange: "₹4,152 – ₹4,250",
        peRatio: "29.9x",
        sparkline: [4246, 4235, 4218, 4204, 4195, 4184, 4175, 4168],
      },
      {
        symbol: "INDUSINDBK",
        monogram: "IB",
        company: "IndusInd Bank Ltd.",
        sector: "Banking",
        cap: "large",
        price: 1012.35,
        changePct: -1.62,
        changeAbs: -16.65,
        volumeText: "8.1M vol",
        dayRange: "₹1,008 – ₹1,032",
        peRatio: "11.2x",
        sparkline: [1029, 1026, 1021, 1019, 1016, 1015, 1013, 1012],
      },
      {
        symbol: "HDFCBANK",
        monogram: "HB",
        company: "HDFC Bank Ltd.",
        sector: "Banking",
        cap: "large",
        price: 1784.5,
        changePct: -0.78,
        changeAbs: -14.05,
        volumeText: "16.8M vol",
        dayRange: "₹1,778 – ₹1,802",
        peRatio: "19.6x",
        sparkline: [1798, 1796, 1792, 1790, 1789, 1786, 1785, 1785],
      },
      // Mid Cap
      {
        symbol: "DIXON",
        monogram: "DX",
        company: "Dixon Technologies (India) Ltd.",
        sector: "Electronics Mfg",
        cap: "mid",
        price: 15420.0,
        changePct: 4.12,
        changeAbs: 610.2,
        volumeText: "920K vol",
        dayRange: "₹14,810 – ₹15,510",
        peRatio: "94.3x",
        sparkline: [14820, 14950, 15040, 15110, 15220, 15310, 15380, 15420],
      },
      {
        symbol: "PERSISTENT",
        monogram: "PS",
        company: "Persistent Systems Ltd.",
        sector: "Information Tech",
        cap: "mid",
        price: 5984.0,
        changePct: -2.45,
        changeAbs: -150.3,
        volumeText: "1.4M vol",
        dayRange: "₹5,960 – ₹6,145",
        peRatio: "61.8x",
        sparkline: [6134, 6110, 6085, 6050, 6035, 6010, 5995, 5984],
      },
      {
        symbol: "SUZLON",
        monogram: "SZ",
        company: "Suzlon Energy Ltd.",
        sector: "Renewables",
        cap: "mid",
        price: 68.4,
        changePct: 2.86,
        changeAbs: 1.9,
        volumeText: "44.6M vol",
        dayRange: "₹66.2 – ₹69.1",
        peRatio: "72.4x",
        sparkline: [66.5, 66.8, 67.2, 67.1, 67.7, 68.0, 68.2, 68.4],
      },
      {
        symbol: "COFORGE",
        monogram: "CF",
        company: "Coforge Ltd.",
        sector: "Information Tech",
        cap: "mid",
        price: 8342.15,
        changePct: -1.91,
        changeAbs: -162.4,
        volumeText: "760K vol",
        dayRange: "₹8,315 – ₹8,520",
        peRatio: "54.1x",
        sparkline: [8504, 8480, 8455, 8425, 8405, 8380, 8360, 8342],
      },
      {
        symbol: "KALYANKJIL",
        monogram: "KJ",
        company: "Kalyan Jewellers India Ltd.",
        sector: "Consumer Retail",
        cap: "mid",
        price: 724.6,
        changePct: 3.15,
        changeAbs: 22.1,
        volumeText: "7.8M vol",
        dayRange: "₹701 – ₹731",
        peRatio: "88.2x",
        sparkline: [703, 706, 710, 714, 718, 720, 722, 725],
      },
      // Small Cap
      {
        symbol: "KPIL",
        monogram: "KP",
        company: "Kalpataru Projects International Ltd.",
        sector: "Capital Goods",
        cap: "small",
        price: 1294.0,
        changePct: 4.84,
        changeAbs: 59.75,
        volumeText: "2.3M vol",
        dayRange: "₹1,232 – ₹1,306",
        peRatio: "33.5x",
        sparkline: [1234, 1244, 1255, 1262, 1274, 1281, 1289, 1294],
      },
      {
        symbol: "WELSPUNLIV",
        monogram: "WL",
        company: "Welspun Living Ltd.",
        sector: "Textile",
        cap: "small",
        price: 174.25,
        changePct: 3.42,
        changeAbs: 5.76,
        volumeText: "5.9M vol",
        dayRange: "₹168 – ₹176",
        peRatio: "22.1x",
        sparkline: [168.5, 169.4, 170.2, 171.0, 172.1, 173.0, 173.8, 174.3],
      },
      {
        symbol: "TANLA",
        monogram: "TN",
        company: "Tanla Platforms Ltd.",
        sector: "Software Services",
        cap: "small",
        price: 742.8,
        changePct: -3.12,
        changeAbs: -23.9,
        volumeText: "1.9M vol",
        dayRange: "₹738 – ₹768",
        peRatio: "18.9x",
        sparkline: [766, 763, 759, 754, 751, 747, 745, 743],
      },
      {
        symbol: "RBLBANK",
        monogram: "RB",
        company: "RBL Bank Ltd.",
        sector: "Banking",
        cap: "small",
        price: 186.4,
        changePct: -2.28,
        changeAbs: -4.35,
        volumeText: "11.2M vol",
        dayRange: "₹184 – ₹192",
        peRatio: "10.8x",
        sparkline: [191, 190, 189.2, 188.5, 188.0, 187.4, 186.9, 186.4],
      },
    ],
    sectors: [
      {
        id: "finance",
        name: "Finance",
        icon: "finance",
        totalStocks: 666,
        advancing: 246,
        declining: 317,
        unchanged: 103,
        avgChangePct: -0.24,
      },
      {
        id: "trading",
        name: "Trading",
        icon: "trading",
        totalStocks: 526,
        advancing: 216,
        declining: 241,
        unchanged: 69,
        avgChangePct: -0.11,
      },
      {
        id: "textile",
        name: "Textile",
        icon: "textile",
        totalStocks: 367,
        advancing: 168,
        declining: 155,
        unchanged: 44,
        avgChangePct: 0.64,
      },
      {
        id: "capital-goods",
        name: "Capital Goods",
        icon: "capital-goods",
        totalStocks: 413,
        advancing: 146,
        declining: 233,
        unchanged: 34,
        avgChangePct: -0.48,
      },
      {
        id: "it",
        name: "IT",
        icon: "it",
        totalStocks: 327,
        advancing: 115,
        declining: 182,
        unchanged: 30,
        avgChangePct: -1.14,
      },
      {
        id: "pharma",
        name: "Pharma & Healthcare",
        icon: "pharma",
        totalStocks: 284,
        advancing: 164,
        declining: 102,
        unchanged: 18,
        avgChangePct: 0.92,
      },
      {
        id: "auto",
        name: "Automobile",
        icon: "auto",
        totalStocks: 198,
        advancing: 112,
        declining: 74,
        unchanged: 12,
        avgChangePct: 0.71,
      },
      {
        id: "energy",
        name: "Energy & Power",
        icon: "energy",
        totalStocks: 176,
        advancing: 104,
        declining: 61,
        unchanged: 11,
        avgChangePct: 0.85,
      },
    ],
    crossAssets: [
      {
        id: "gold-10g",
        categoryTarget: "commodities",
        categoryLabel: "Commodities",
        name: "Gold (10g)",
        subtitle: "MCX Spot Ref",
        valueText: "₹1,30,640",
        deltaText: "+0.21%",
        isPositive: true,
        series: [129800, 130050, 129980, 130320, 130410, 130520, 130640],
      },
      {
        id: "usd-inr",
        categoryTarget: "currencies",
        categoryLabel: "Currencies",
        name: "USD / INR",
        subtitle: "FX Reference",
        valueText: "₹92.71",
        deltaText: "+0.15%",
        isPositive: true,
        series: [92.42, 92.48, 92.54, 92.51, 92.62, 92.68, 92.71],
      },
      {
        id: "parag-parikh",
        categoryTarget: "mutual-funds",
        categoryLabel: "Mutual Funds",
        name: "Parag Parikh Flexi",
        subtitle: "3Y Rolling Return",
        valueText: "+18.95%",
        deltaText: "Equity · Flexi",
        isPositive: true,
        series: [17.8, 18.0, 18.2, 18.4, 18.6, 18.8, 18.95],
      },
      {
        id: "silver-1kg",
        categoryTarget: "commodities",
        categoryLabel: "Commodities",
        name: "Silver (1kg)",
        subtitle: "MCX Spot Ref",
        valueText: "₹1,65,506",
        deltaText: "-0.40%",
        isPositive: false,
        series: [166320, 166410, 166180, 165980, 165740, 165620, 165506],
      },
    ],
  },
  {
    id: "dec-09",
    shortDate: "09 Dec '26",
    fullDate: "Wed, 09 Dec 2026",
    sessionStatus: "Sample Close",
    listedStocksTotal: 5704,
    totalMarketCapText: "₹517L Cr",
    indices: [
      {
        id: "nifty-50",
        name: "NIFTY 50",
        exchange: "NSE",
        snapshot: {
          value: 24476.05,
          changePts: -68.9,
          changePct: -0.28,
          prevClose: 24544.95,
          dayLow: 24410.2,
          dayHigh: 24585.4,
          series: {
            "1D": [24545, 24565, 24530, 24510, 24495, 24468, 24482, 24476],
            "1W": [24210, 24290, 24360, 24415, 24545, 24476],
            "1M": [23820, 23940, 24060, 24190, 24310, 24545, 24476],
          },
        },
      },
      {
        id: "sensex",
        name: "SENSEX",
        exchange: "BSE",
        snapshot: {
          value: 80714.25,
          changePts: -194.1,
          changePct: -0.24,
          prevClose: 80908.35,
          dayLow: 80520.0,
          dayHigh: 81010.5,
          series: {
            "1D": [80908, 80955, 80890, 80840, 80785, 80740, 80714],
            "1W": [79980, 80180, 80420, 80680, 80908, 80714],
            "1M": [78650, 79020, 79440, 79890, 80280, 80908, 80714],
          },
        },
      },
      {
        id: "nifty-bank",
        name: "NIFTY BANK",
        exchange: "NSE",
        snapshot: {
          value: 53080.6,
          changePts: 214.2,
          changePct: 0.41,
          prevClose: 52866.4,
          dayLow: 52815.0,
          dayHigh: 53140.9,
          series: {
            "1D": [52866, 52910, 52940, 52995, 53035, 53060, 53081],
            "1W": [52620, 52740, 52810, 52866, 53081],
            "1M": [52110, 52450, 52690, 52866, 53081],
          },
        },
      },
      {
        id: "nifty-500",
        name: "NIFTY 500",
        exchange: "NSE",
        snapshot: {
          value: 22394.55,
          changePts: -41.2,
          changePct: -0.18,
          prevClose: 22435.75,
          dayLow: 22350.4,
          dayHigh: 22460.1,
          series: {
            "1D": [22436, 22445, 22430, 22418, 22405, 22398, 22395],
            "1W": [22160, 22245, 22310, 22436, 22395],
            "1M": [21790, 21910, 22050, 22180, 22436, 22395],
          },
        },
      },
    ],
    stocks: [
      {
        symbol: "HDFCBANK",
        monogram: "HB",
        company: "HDFC Bank Ltd.",
        sector: "Banking",
        cap: "large",
        price: 1798.55,
        changePct: 1.84,
        changeAbs: 32.5,
        volumeText: "15.1M vol",
        dayRange: "₹1,768 – ₹1,804",
        peRatio: "19.8x",
        sparkline: [1766, 1774, 1780, 1786, 1791, 1795, 1799],
      },
      {
        symbol: "BAJAJHLDNG",
        monogram: "BH",
        company: "Bajaj Holdings & Investment Ltd.",
        sector: "Financial Services",
        cap: "large",
        price: 11424.1,
        changePct: 1.32,
        changeAbs: 148.8,
        volumeText: "3.1L vol",
        dayRange: "₹11,260 – ₹11,450",
        peRatio: "17.8x",
        sparkline: [11275, 11300, 11340, 11375, 11402, 11424],
      },
      {
        symbol: "RELIANCE",
        monogram: "RI",
        company: "Reliance Industries Ltd.",
        sector: "Energy & Retail",
        cap: "large",
        price: 1328.8,
        changePct: -0.94,
        changeAbs: -12.6,
        volumeText: "11.8M vol",
        dayRange: "₹1,322 – ₹1,346",
        peRatio: "25.4x",
        sparkline: [1341, 1339, 1336, 1332, 1330, 1329],
      },
      {
        symbol: "INFY",
        monogram: "IN",
        company: "Infosys Ltd.",
        sector: "Information Tech",
        cap: "large",
        price: 1936.8,
        changePct: 1.45,
        changeAbs: 27.7,
        volumeText: "7.2M vol",
        dayRange: "₹1,908 – ₹1,942",
        peRatio: "28.0x",
        sparkline: [1909, 1915, 1921, 1928, 1933, 1937],
      },
      {
        symbol: "DIXON",
        monogram: "DX",
        company: "Dixon Technologies (India) Ltd.",
        sector: "Electronics Mfg",
        cap: "mid",
        price: 14809.8,
        changePct: 2.15,
        changeAbs: 311.6,
        volumeText: "680K vol",
        dayRange: "₹14,500 – ₹14,890",
        peRatio: "90.6x",
        sparkline: [14500, 14580, 14640, 14710, 14765, 14810],
      },
      {
        symbol: "KPIL",
        monogram: "KP",
        company: "Kalpataru Projects International Ltd.",
        sector: "Capital Goods",
        cap: "small",
        price: 1234.25,
        changePct: -1.48,
        changeAbs: -18.55,
        volumeText: "1.4M vol",
        dayRange: "₹1,226 – ₹1,258",
        peRatio: "31.9x",
        sparkline: [1253, 1249, 1245, 1241, 1237, 1234],
      },
    ],
    sectors: [
      {
        id: "finance",
        name: "Finance",
        icon: "finance",
        totalStocks: 666,
        advancing: 358,
        declining: 242,
        unchanged: 66,
        avgChangePct: 0.48,
      },
      {
        id: "trading",
        name: "Trading",
        icon: "trading",
        totalStocks: 526,
        advancing: 230,
        declining: 229,
        unchanged: 67,
        avgChangePct: 0.04,
      },
      {
        id: "textile",
        name: "Textile",
        icon: "textile",
        totalStocks: 367,
        advancing: 148,
        declining: 179,
        unchanged: 40,
        avgChangePct: -0.32,
      },
      {
        id: "capital-goods",
        name: "Capital Goods",
        icon: "capital-goods",
        totalStocks: 413,
        advancing: 192,
        declining: 186,
        unchanged: 35,
        avgChangePct: 0.19,
      },
      {
        id: "it",
        name: "IT",
        icon: "it",
        totalStocks: 327,
        advancing: 211,
        declining: 94,
        unchanged: 22,
        avgChangePct: 1.08,
      },
    ],
    crossAssets: [
      {
        id: "gold-10g",
        categoryTarget: "commodities",
        categoryLabel: "Commodities",
        name: "Gold (10g)",
        subtitle: "MCX Spot Ref",
        valueText: "₹1,30,366",
        deltaText: "+0.34%",
        isPositive: true,
        series: [129800, 129920, 130040, 130180, 130290, 130366],
      },
      {
        id: "usd-inr",
        categoryTarget: "currencies",
        categoryLabel: "Currencies",
        name: "USD / INR",
        subtitle: "FX Reference",
        valueText: "₹92.57",
        deltaText: "-0.08%",
        isPositive: false,
        series: [92.65, 92.63, 92.61, 92.59, 92.58, 92.57],
      },
      {
        id: "parag-parikh",
        categoryTarget: "mutual-funds",
        categoryLabel: "Mutual Funds",
        name: "Parag Parikh Flexi",
        subtitle: "3Y Rolling Return",
        valueText: "+18.88%",
        deltaText: "Equity · Flexi",
        isPositive: true,
        series: [17.8, 18.0, 18.2, 18.4, 18.6, 18.88],
      },
    ],
  },
  {
    id: "dec-08",
    shortDate: "08 Dec '26",
    fullDate: "Tue, 08 Dec 2026",
    sessionStatus: "Sample Close",
    listedStocksTotal: 5702,
    totalMarketCapText: "₹518L Cr",
    indices: [
      {
        id: "nifty-50",
        name: "NIFTY 50",
        exchange: "NSE",
        snapshot: {
          value: 24544.95,
          changePts: 118.4,
          changePct: 0.48,
          prevClose: 24426.55,
          dayLow: 24405.0,
          dayHigh: 24572.1,
          series: {
            "1D": [24427, 24445, 24470, 24495, 24512, 24530, 24545],
            "1W": [24120, 24210, 24290, 24360, 24427, 24545],
            "1M": [23820, 23940, 24060, 24190, 24427, 24545],
          },
        },
      },
      {
        id: "sensex",
        name: "SENSEX",
        exchange: "BSE",
        snapshot: {
          value: 80908.35,
          changePts: 362.75,
          changePct: 0.45,
          prevClose: 80545.6,
          dayLow: 80490.2,
          dayHigh: 80970.4,
          series: {
            "1D": [80546, 80610, 80685, 80740, 80815, 80870, 80908],
            "1W": [79840, 80010, 80280, 80546, 80908],
            "1M": [78650, 79020, 79440, 80546, 80908],
          },
        },
      },
      {
        id: "nifty-bank",
        name: "NIFTY BANK",
        exchange: "NSE",
        snapshot: {
          value: 52866.4,
          changePts: 145.8,
          changePct: 0.28,
          prevClose: 52720.6,
          dayLow: 52680.0,
          dayHigh: 52920.5,
          series: {
            "1D": [52721, 52750, 52780, 52815, 52840, 52866],
            "1W": [52490, 52580, 52650, 52721, 52866],
            "1M": [52110, 52450, 52721, 52866],
          },
        },
      },
      {
        id: "nifty-500",
        name: "NIFTY 500",
        exchange: "NSE",
        snapshot: {
          value: 22435.75,
          changePts: 109.6,
          changePct: 0.49,
          prevClose: 22326.15,
          dayLow: 22310.8,
          dayHigh: 22458.2,
          series: {
            "1D": [22326, 22348, 22372, 22395, 22418, 22436],
            "1W": [22120, 22190, 22245, 22326, 22436],
            "1M": [21790, 21910, 22050, 22326, 22436],
          },
        },
      },
    ],
    stocks: [
      {
        symbol: "TRENT",
        monogram: "TR",
        company: "Trent Ltd.",
        sector: "Retail",
        cap: "large",
        price: 6681.5,
        changePct: 2.64,
        changeAbs: 171.8,
        volumeText: "1.6M vol",
        dayRange: "₹6,515 – ₹6,710",
        peRatio: "80.2x",
        sparkline: [6510, 6545, 6590, 6620, 6655, 6682],
      },
      {
        symbol: "BEL",
        monogram: "BL",
        company: "Bharat Electronics Ltd.",
        sector: "Capital Goods",
        cap: "large",
        price: 312.27,
        changePct: 2.18,
        changeAbs: 6.66,
        volumeText: "16.1M vol",
        dayRange: "₹306 – ₹314",
        peRatio: "40.9x",
        sparkline: [305.6, 307.1, 308.4, 310.0, 311.2, 312.3],
      },
      {
        symbol: "TCS",
        monogram: "TC",
        company: "Tata Consultancy Services Ltd.",
        sector: "Information Tech",
        cap: "large",
        price: 4246.1,
        changePct: -0.68,
        changeAbs: -29.1,
        volumeText: "2.9M vol",
        dayRange: "₹4,230 – ₹4,282",
        peRatio: "30.4x",
        sparkline: [4275, 4268, 4261, 4254, 4249, 4246],
      },
      {
        symbol: "SUZLON",
        monogram: "SZ",
        company: "Suzlon Energy Ltd.",
        sector: "Renewables",
        cap: "mid",
        price: 66.5,
        changePct: 3.1,
        changeAbs: 2.0,
        volumeText: "39.2M vol",
        dayRange: "₹64.5 – ₹67.2",
        peRatio: "70.4x",
        sparkline: [64.5, 64.9, 65.4, 65.9, 66.2, 66.5],
      },
    ],
    sectors: [
      {
        id: "finance",
        name: "Finance",
        icon: "finance",
        totalStocks: 666,
        advancing: 344,
        declining: 256,
        unchanged: 66,
        avgChangePct: 0.42,
      },
      {
        id: "trading",
        name: "Trading",
        icon: "trading",
        totalStocks: 526,
        advancing: 268,
        declining: 198,
        unchanged: 60,
        avgChangePct: 0.56,
      },
      {
        id: "textile",
        name: "Textile",
        icon: "textile",
        totalStocks: 367,
        advancing: 194,
        declining: 132,
        unchanged: 41,
        avgChangePct: 0.78,
      },
      {
        id: "capital-goods",
        name: "Capital Goods",
        icon: "capital-goods",
        totalStocks: 413,
        advancing: 248,
        declining: 132,
        unchanged: 33,
        avgChangePct: 1.12,
      },
      {
        id: "it",
        name: "IT",
        icon: "it",
        totalStocks: 327,
        advancing: 132,
        declining: 164,
        unchanged: 31,
        avgChangePct: -0.35,
      },
    ],
    crossAssets: [
      {
        id: "gold-10g",
        categoryTarget: "commodities",
        categoryLabel: "Commodities",
        name: "Gold (10g)",
        subtitle: "MCX Spot Ref",
        valueText: "₹1,29,924",
        deltaText: "-0.12%",
        isPositive: false,
        series: [130120, 130080, 130010, 129980, 129924],
      },
      {
        id: "usd-inr",
        categoryTarget: "currencies",
        categoryLabel: "Currencies",
        name: "USD / INR",
        subtitle: "FX Reference",
        valueText: "₹92.64",
        deltaText: "+0.09%",
        isPositive: true,
        series: [92.54, 92.56, 92.59, 92.61, 92.64],
      },
    ],
  },
]

export function formatIndianNumber(value: number, decimals = 2): string {
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

export function formatInrPrice(value: number): string {
  return `₹${formatIndianNumber(value, 2)}`
}
