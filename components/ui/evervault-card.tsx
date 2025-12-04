"use client";
import { useMotionValue } from "framer-motion";
import React, { useState, useEffect } from "react";
import { useMotionTemplate, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const EvervaultCard = ({
  text,
  className,
}: {
  text?: string;
  className?: string;
}) => {
  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  const [randomString, setRandomString] = useState("");

  useEffect(() => {
    let str = generateRandomString(1500);
    setRandomString(str);
  }, []);

  function onMouseMove({ currentTarget, clientX, clientY }: any) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);

    const str = generateRandomString(1500);
    setRandomString(str);
  }

  return (
    <div
      className={cn(
        "p-0.5 bg-transparent aspect-square flex items-center justify-center w-full h-full relative",
        className
      )}
    >
      <div
        onMouseMove={onMouseMove}
        className="group/card rounded-3xl w-full relative overflow-hidden bg-transparent flex items-center justify-center h-full"
      >
        <CardPattern
          mouseX={mouseX}
          mouseY={mouseY}
          randomString={randomString}
        />
        <div className="relative z-10 flex items-center justify-center">
          <div className="relative h-44 w-44 rounded-full flex items-center justify-center text-white font-bold text-4xl">
            <div className="absolute w-full h-full bg-white/[0.8] dark:bg-black/[0.8] blur-sm rounded-full" />
            <span className="dark:text-white text-black z-20">{text}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export function CardPattern({ mouseX, mouseY, randomString }: any) {
  let maskImage = useMotionTemplate`radial-gradient(250px at ${mouseX}px ${mouseY}px, white, transparent)`;
  let style = { maskImage, WebkitMaskImage: maskImage };

  return (
    <div className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden">
      <div className="absolute inset-0 [mask-image:linear-gradient(white,transparent)] group-hover/card:opacity-50 dark:opacity-100"></div>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-background via-muted to-accent opacity-0 group-hover/card:opacity-100 backdrop-blur-xl transition duration-500"
        style={style}
      />
      <motion.div
        className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition duration-500 dark:mix-blend-overlay mix-blend-multiply"
        style={style}
      >
        <p className="absolute inset-0 text-xs break-words whitespace-pre-wrap text-foreground/40 dark:text-muted-foreground font-mono font-bold transition duration-500">
          {randomString}
        </p>
      </motion.div>
    </div>
  );
}

// 金融市场行业黑话和术语
const financialTerms = [
  "HODL", "FOMO", "FUD", "WAGMI", "GM", "GN", "LFG", "NGMI", "DYOR",
  "ATH", "ATL", "MOON", "REKT", "PUMP", "DUMP", "WHALE", "BEAR", "BULL",
  "DIP", "LONG", "SHORT", "YOLO", "APE", "BAG", "SHILL", "RUG",
  "TO THE MOON", "DIAMOND HANDS", "PAPER HANDS", "WHEN LAMBO",
  "BUY THE DIP", "SELL THE NEWS", "NOT FINANCIAL ADVICE", "NFA",
  "ALPHA", "BETA", "SIGMA", "DEGEN", "ANON", "SER", "PROBABLY NOTHING",
  "FEW", "IYKYK", "BULLISH", "BEARISH", "COPE", "HOPIUM", "COPIUM",
  "LIQUIDATED", "MARGIN CALL", "STOP LOSS", "TAKE PROFIT", "TP", "SL",
  "BREAKOUT", "RESISTANCE", "SUPPORT", "VOLUME", "VOLATILITY",
  "LEVERAGE", "FUTURES", "OPTIONS", "CALLS", "PUTS", "STRIKE",
  "PREMIUM", "THETA", "DELTA", "GAMMA", "VEGA", "IV", "OI",
  "MACD", "RSI", "EMA", "SMA", "FIBONACCI", "BOLLINGER", "STOCH",
  "ACCUMULATION", "DISTRIBUTION", "CONSOLIDATION", "CAPITULATION",
  "EUPHORIA", "DESPAIR", "DENIAL", "GREED", "FEAR", "PANIC",
  "OVERSOLD", "OVERBOUGHT", "DIVERGENCE", "CONVERGENCE",
  "GOLDEN CROSS", "DEATH CROSS", "HEAD AND SHOULDERS", "DOUBLE TOP",
  "DOUBLE BOTTOM", "CUP AND HANDLE", "ASCENDING TRIANGLE",
  "DESCENDING TRIANGLE", "SYMMETRICAL TRIANGLE", "WEDGE", "FLAG",
  "PENNANT", "GAP UP", "GAP DOWN", "BREAKAWAY GAP", "EXHAUSTION GAP",
  "LIQUIDITY", "SLIPPAGE", "SPREAD", "BID", "ASK", "ORDER BOOK",
  "MARKET MAKER", "TAKER", "MAKER", "LIMIT ORDER", "MARKET ORDER",
  "STOP LIMIT", "TRAILING STOP", "ICEBERG ORDER", "FILL OR KILL",
  "GOOD TIL CANCELLED", "IMMEDIATE OR CANCEL", "POST ONLY",
  "REDUCE ONLY", "CLOSE POSITION", "OPEN INTEREST", "FUNDING RATE",
  "PERPETUAL", "SPOT", "DERIVATIVES", "ARBITRAGE", "HEDGE",
  "CORRELATION", "COINTEGRATION", "MEAN REVERSION", "MOMENTUM",
  "TREND FOLLOWING", "SCALPING", "DAY TRADING", "SWING TRADING",
  "POSITION TRADING", "ALGO TRADING", "HFT", "QUANT", "BACKTEST",
  "FORWARD TEST", "PAPER TRADING", "LIVE TRADING", "RISK MANAGEMENT",
  "POSITION SIZING", "KELLY CRITERION", "SHARPE RATIO", "SORTINO RATIO",
  "MAX DRAWDOWN", "WIN RATE", "PROFIT FACTOR", "EXPECTANCY",
  "RISK REWARD", "R:R", "PNL", "ROI", "APY", "APR", "YIELD",
  "STAKING", "FARMING", "MINING", "VALIDATOR", "NODE", "GAS",
  "GWEI", "SATOSHI", "WEI", "BLOCK", "HASH", "NONCE", "DIFFICULTY",
  "HALVING", "EMISSION", "SUPPLY", "CIRCULATING", "MARKET CAP",
  "FULLY DILUTED", "TVL", "VOLUME", "LIQUIDITY POOL", "LP TOKEN",
  "IMPERMANENT LOSS", "SLASHING", "EPOCH", "VALIDATOR SET",
  "CONSENSUS", "PROOF OF WORK", "PROOF OF STAKE", "PROOF OF HISTORY",
  "LAYER 1", "LAYER 2", "ROLLUP", "SIDECHAIN", "BRIDGE", "ORACLE",
  "SMART CONTRACT", "DAPP", "DEFI", "CEFI", "DEX", "CEX", "AMM",
  "ORDERBOOK", "CLOB", "RFQ", "OTC", "P2P", "CUSTODY", "SELF CUSTODY",
  "COLD WALLET", "HOT WALLET", "HARDWARE WALLET", "SEED PHRASE",
  "PRIVATE KEY", "PUBLIC KEY", "ADDRESS", "MULTISIG", "TIMELOCK",
  "0x", "BTC", "ETH", "SOL", "BNB", "ADA", "DOT", "AVAX", "MATIC",
  "LINK", "UNI", "AAVE", "CRV", "SNX", "MKR", "COMP", "YFI",
  "1INCH", "SUSHI", "CAKE", "GMX", "GNS", "PERP", "DYDX", "BLUR",
  "LOOKS", "X2Y2", "OPENSEA", "MAGIC EDEN", "TENSOR", "LOOKSRARE",
  "USDT", "USDC", "DAI", "BUSD", "FRAX", "LUSD", "TUSD", "GUSD",
  "PAXG", "WBTC", "WETH", "STETH", "RETH", "CBETH", "FRXETH",
];

export const generateRandomString = (length: number) => {
  let result = "";
  let charCount = 0;
  
  while (charCount < length) {
    // 随机选择一个金融术语
    const term = financialTerms[Math.floor(Math.random() * financialTerms.length)];
    // 添加术语和空格
    result += term + " ";
    charCount += term.length + 1;
  }
  
  return result.substring(0, length);
};

export const Icon = ({ className, ...rest }: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};

