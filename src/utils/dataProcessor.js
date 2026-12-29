import raw from '../data/filings.json';
import { lakh, date } from './formatters';

const FACTOR = { rupees: 1 / 100000, lakhs: 1, crores: 100 };
export function parseDate(s) {
  const [a, b, c] = s.split(/[-/]/).map(Number);
  return s.includes('/') ? new Date(c, b - 1, a) : new Date(a, b - 1, c);
}
// null stays null: a missing figure is never turned into zero
const toLakh = (v, unit) => v == null || !(unit in FACTOR) ? null : +(v * FACTOR[unit]).toFixed(4);

export function details(f) {
  return [
    f.directors && `Directors: ${f.directors.join(', ')}`,
    f.name,
    f.revenue != null && `Revenue ${lakh(f.rev)}, profit ${lakh(f.pro)}`,
    f.shareholders != null && `${f.shareholders} shareholders`,
    f.shares != null && `${f.shares.toLocaleString('en-IN')} shares`,
    f.lender,
    f.capital_inr != null && `Capital ${lakh(f.capital_inr / 1e5)}`,
    f.raised_inr != null && `Raised ${lakh(f.raised_inr / 1e5)}`,
    f.amount_inr != null && `Amount ${lakh(f.amount_inr / 1e5)}`,
  ].filter(Boolean).join(' · ');
}

export const company = raw.company;
export const filings = raw.filings.map((f, i) => ({
  ...f, key: i, when: parseDate(f.filed),
  rev: toLakh(f.revenue, f.unit), pro: toLakh(f.profit, f.unit),
}));
const count = id => filings.filter(f => f.id === id).length;
export const status = f => f.note === 'Revised' ? 'Revised'
  : count(f.id) > 1 ? 'Duplicate ID'
  : filings.some(o => o.note === 'Revised' && o.financial_year === f.financial_year && o.form === f.form) ? 'Superseded' : 'Filed';
export const sorted = [...filings].sort((a, b) => a.when - b.when);
export const incorporated = date(sorted[0].when);

// One row per year. Sorting by date means a revision replaces the original.
const byYear = {};
sorted.filter(f => f.form === 'Accounts').forEach(f => { byYear[f.financial_year] = f; });
const starts = Object.keys(byYear).map(y => +y.slice(0, 4));
export const years = [];
for (let y = Math.min(...starts); y <= Math.max(...starts); y++) {
  const fy = `${y}-${String(y + 1).slice(2)}`, f = byYear[fy];
  const revenue = f?.rev ?? null, profit = f?.pro ?? null;
  years.push({ fy, revenue, profit, id: f?.id, margin: revenue && profit != null ? (profit / revenue) * 100 : null });
}
export const holders = sorted.filter(f => f.shareholders != null).at(-1);
