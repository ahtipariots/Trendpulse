"use client";
import { Activity, Search, ShieldCheck, Zap } from "lucide-react";
import { useMemo, useState } from "react";
import { stocks } from "./stocks";
function trendIcon(trend:string){ if(trend==="Uptrend") return "🟢"; if(trend==="Sideways") return "🟡"; return "🔴"; }
function trendClass(trend:string){ if(trend==="Uptrend") return "up"; if(trend==="Sideways") return "side"; return "down"; }
export default function Home(){
 const [search,setSearch]=useState(""); const [trend,setTrend]=useState("All");
 const filtered=useMemo(()=>stocks.filter(stock=>{const s=search.toLowerCase(); return (stock.ticker.toLowerCase().includes(s)||stock.company.toLowerCase().includes(s)||stock.sector.toLowerCase().includes(s))&&(trend==="All"||stock.trend===trend)}),[search,trend]);
 const uptrend=stocks.filter(s=>s.trend==="Uptrend").length; const sideways=stocks.filter(s=>s.trend==="Sideways").length; const downtrend=stocks.filter(s=>s.trend==="Downtrend").length;
 const marketScore=Math.round(stocks.reduce((sum,s)=>sum+s.score,0)/stocks.length); const topStocks=[...stocks].sort((a,b)=>b.score-a.score).slice(0,5);
 return <main>
  <nav className="nav"><div className="logo"><div className="pulse"><Activity size={24}/></div><div><strong>TrendPulse</strong><span>Top 100 US Stocks</span></div></div><button className="proButton">Pro coming soon</button></nav>
  <section className="hero"><div><div className="pill"><Zap size={16}/> Simple market view for beginner investors</div><h1>Know the market trend in 30 seconds.</h1><p>TrendPulse turns large-cap stock trends into a simple score, clear colors and short explanations.</p></div><div className="marketCard"><span>TrendPulse Market Score</span><strong>{marketScore}</strong><p>{marketScore>=75?"Healthy market":marketScore>=50?"Neutral market":"Weak market"}</p></div></section>
  <section className="stats"><div className="statCard upBorder"><span>Uptrend</span><strong>{uptrend}</strong><small>Stocks above key trend levels</small></div><div className="statCard sideBorder"><span>Sideways</span><strong>{sideways}</strong><small>Neutral or consolidating</small></div><div className="statCard downBorder"><span>Downtrend</span><strong>{downtrend}</strong><small>Weak trend structure</small></div></section>
  <section className="twoColumns"><div className="panel"><h2>Top strongest stocks</h2><div className="rankList">{topStocks.map((stock,index)=><div className="rankRow" key={stock.ticker}><div><span className="rank">{index+1}</span><strong>{stock.company}</strong><small>{stock.ticker}</small></div><b>{stock.score}</b></div>)}</div></div><div className="panel"><h2>Today's market summary</h2><p className="summary">Technology remains the strongest group in this demo version. Most leading mega-cap stocks are still in an uptrend, while a few consumer and healthcare names are weaker.</p><div className="summaryPoint"><ShieldCheck size={18}/> Free version: Top 100 stocks, trend and score.</div><div className="summaryPoint"><Zap size={18}/> Pro version: alerts, watchlist and deeper analysis.</div></div></section>
  <section className="panel"><div className="tableTop"><div><h2>USA100 trend table</h2><p>Demo data now. Real market data comes next.</p></div><div className="controls"><div className="searchBox"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search stock..." /></div><select value={trend} onChange={e=>setTrend(e.target.value)}><option>All</option><option>Uptrend</option><option>Sideways</option><option>Downtrend</option></select></div></div>
   <div className="heatMap">{stocks.map(stock=><div key={stock.ticker} className={`heatBox ${trendClass(stock.trend)}`} title={`${stock.company}: ${stock.score}`}>{stock.ticker}</div>)}</div>
   <div className="tableWrap"><table><thead><tr><th>Ticker</th><th>Company</th><th>Trend</th><th>Score</th><th>Sector</th><th>Why?</th></tr></thead><tbody>{filtered.map(stock=><tr key={stock.ticker}><td><strong>{stock.ticker}</strong></td><td>{stock.company}</td><td><span className={`badge ${trendClass(stock.trend)}`}>{trendIcon(stock.trend)} {stock.trend}</span></td><td><b>{stock.score}</b></td><td>{stock.sector}</td><td className="why">{stock.why}</td></tr>)}</tbody></table></div>
  </section>
 </main>
}
