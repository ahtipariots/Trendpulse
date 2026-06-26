export type Stock = { ticker:string; company:string; sector:string; trend:"Uptrend"|"Sideways"|"Downtrend"; score:number; why:string; };
export const stocks: Stock[] = [
 { ticker:"NVDA", company:"NVIDIA", sector:"Technology", trend:"Uptrend", score:98, why:"Price above 50D and 200D averages" },
 { ticker:"MSFT", company:"Microsoft", sector:"Technology", trend:"Uptrend", score:96, why:"Strong 3-month momentum" },
 { ticker:"META", company:"Meta Platforms", sector:"Communication", trend:"Uptrend", score:95, why:"Strong relative strength" },
 { ticker:"AMZN", company:"Amazon", sector:"Consumer", trend:"Uptrend", score:94, why:"Price above key averages" },
 { ticker:"AVGO", company:"Broadcom", sector:"Technology", trend:"Uptrend", score:93, why:"Strong long-term trend" },
 { ticker:"GOOGL", company:"Alphabet", sector:"Communication", trend:"Sideways", score:72, why:"Price near 50D average" },
 { ticker:"AAPL", company:"Apple", sector:"Technology", trend:"Sideways", score:70, why:"Trend is neutral" },
 { ticker:"JPM", company:"JPMorgan Chase", sector:"Financials", trend:"Uptrend", score:86, why:"Healthy trend structure" },
 { ticker:"LLY", company:"Eli Lilly", sector:"Healthcare", trend:"Uptrend", score:84, why:"Positive momentum" },
 { ticker:"TSLA", company:"Tesla", sector:"Consumer", trend:"Downtrend", score:42, why:"Price below 50D average" },
 { ticker:"UNH", company:"UnitedHealth", sector:"Healthcare", trend:"Downtrend", score:38, why:"Weak momentum" },
 { ticker:"XOM", company:"Exxon Mobil", sector:"Energy", trend:"Sideways", score:61, why:"Range-bound movement" }
];
