import { filings, sorted, years } from './dataProcessor';
import { lakh, pct, date } from './formatters';

export function detect() {
  const out = [];
  const add = (severity, title, ids, text, why, action) => out.push({ severity, title, ids, text, why, action });

  [...new Set(filings.map(f => f.id))].forEach(id => {
    const g = filings.filter(f => f.id === id);
    if (g.length < 2) return;
    const same = g.every(f => f.rev === g[0].rev && f.pro === g[0].pro);
    add('Medium', 'Duplicate filing ID', [id], `${id} appears ${g.length} times (${g.map(f => f.filed).join(' and ')}) with ${same ? 'identical' : 'different'} figures.`,
      'Counting both records would double the year.', 'Confirm against the registry which record is authoritative.');
  });
  sorted.filter(f => f.form === 'Loan repaid').forEach(r => {
    const reg = sorted.find(f => f.form === 'Loan registered' && f.lender === r.lender && f.amount_inr === r.amount_inr);
    if (reg && r.when < reg.when) add('High', 'Loan repaid before it was registered', [r.id, reg.id],
      `Repayment is dated ${date(r.when)}; registration is dated ${date(reg.when)}.`,
      'The loan history cannot be read reliably.', 'Check the charge documents and bank statements. These may also be two separate loans.');
  });
  years.filter(y => !y.id).forEach(y => add('Medium', `No accounts for FY ${y.fy}`, [],
    'This year is absent from the dataset. It is left blank, not zero.', 'Trends across the gap are incomplete.', 'Ask whether the accounts were filed and obtain a copy.'));
  years.slice(1).forEach((y, i) => {
    const p = years[i];
    if (p.revenue == null || y.revenue == null) return;
    const change = (y.revenue / p.revenue - 1) * 100;
    if (change < -80 || change > 500) add('High', `Unusual revenue movement in FY ${y.fy}`, [p.id, y.id],
      `Revenue moved from ${lakh(p.revenue)} to ${lakh(y.revenue)} (${pct(change)}).`,
      'This may be a unit or data-entry inconsistency. Figures are shown as filed.', 'Compare with audited statements and confirm the reporting unit.');
  });
  filings.filter(f => f.note === 'Revised').forEach(n => {
    const o = filings.find(f => f.form === n.form && f.financial_year === n.financial_year && f.id !== n.id);
    if (o) add('Low', `Accounts revised for FY ${n.financial_year}`, [o.id, n.id],
      `Revenue ${lakh(o.rev)} became ${lakh(n.rev)}; profit ${lakh(o.pro)} became ${lakh(n.pro)}.`,
      'Charts use the revised figures.', 'Read the reason given for the revision.');
  });
  const rank = { High: 0, Medium: 1, Low: 2 };
  return out.sort((a, b) => rank[a.severity] - rank[b.severity]);
}
