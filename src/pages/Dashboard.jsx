import { useState } from 'react';
import { IndianRupee, TrendingUp, Percent, Users } from 'lucide-react';
import KPICard from '../components/KPICard';
import RevenueChart from '../components/RevenueChart';
import ProfitChart from '../components/ProfitChart';
import CompanyTimeline from '../components/CompanyTimeline';
import FilingTable from '../components/FilingTable';
import AnomalyCard from '../components/AnomalyCard';
import FilterBar from '../components/FilterBar';
import { years, holders, incorporated } from '../utils/dataProcessor';
import { detect } from '../utils/anomalyDetector';
import { lakh, pct } from '../utils/formatters';

export default function Dashboard({ page, go }) {
  const all = years.map(y => y.fy);
  const [from, setFrom] = useState(all[0]), [to, setTo] = useState(all.at(-1));
  const data = years.filter(y => y.fy >= from && y.fy <= to);
  const last = years.at(-1), prev = years.at(-2), flags = detect();
  const change = (a, b) => a == null || !b ? null : ((a - b) / Math.abs(b)) * 100;
  const losses = years.filter(y => y.profit < 0).map(y => y.fy);

  if (page === 'Company Timeline') return <CompanyTimeline />;
  if (page === 'Filing Explorer') return <FilingTable />;
  if (page === 'Data Quality & Insights') return <><h2>Things worth a closer look</h2><p>These are data checks, not evidence of fraud or misconduct.</p><div className="grid">{flags.map(a => <AnomalyCard key={a.title} a={a} />)}</div></>;
  if (page === 'Financial Performance') return <>
    <FilterBar filters={[['From', from, v => { setFrom(v); if (v > to) setTo(v); }, all], ['To', to, v => { setTo(v); if (v < from) setFrom(v); }, all]]} reset={() => { setFrom(all[0]); setTo(all.at(-1)); }} />
    <p>Showing FY {from} to {to}. Gaps mean no figure is available. FY 2023-24 is shown as filed and looks unreliable.</p>
    <RevenueChart data={data} /><div className="grid"><ProfitChart data={data} /><ProfitChart data={data} compare /></div></>;
  return <>
    <p className="lead">Incorporated {incorporated}. Latest accounts: FY {last.fy}.</p>
    <div className="grid four">
      <KPICard tone="violet" icon={IndianRupee} label="Latest revenue" value={lakh(last.revenue)} note={`${pct(change(last.revenue, prev.revenue))} vs FY ${prev.fy} (suspect base)`} />
      <KPICard tone="teal" icon={TrendingUp} label="Latest net profit" value={lakh(last.profit)} note={`${pct(change(last.profit, years.find(y => y.fy === '2022-23')?.profit))} vs FY 2022-23`} />
      <KPICard tone="coral" icon={Percent} label="Profit margin" value={last.margin == null ? 'Not available' : `${last.margin.toFixed(1)}%`} note="Profit ÷ revenue" />
      <KPICard tone="blue" icon={Users} label="Shareholders" value={holders.shareholders} note={`Last reported FY ${holders.financial_year}`} />
    </div>
    <div className="panel"><h2>The story in one minute</h2>
      <p>Revenue rose from {lakh(years[0].revenue)} in FY {years[0].fy} to {lakh(last.revenue)} in FY {last.fy}, but not steadily.</p>
      <p>Losses were reported in FY {losses.join(' and ')}.</p>
      <p>Compared with FY 2022-23 ({lakh(years.find(y => y.fy === '2022-23')?.revenue)}), latest revenue is {pct(change(last.revenue, years.find(y => y.fy === '2022-23')?.revenue))}. This skips the doubtful FY 2023-24 figure.</p>
      <button onClick={() => go('Data Quality & Insights')}>Review {flags.length} data flags</button></div>
    <RevenueChart data={years} />
  </>;
}
