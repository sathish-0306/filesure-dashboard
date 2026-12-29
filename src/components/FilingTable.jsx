import { Fragment, useState } from 'react';
import FilterBar from './FilterBar';
import { filings, details, status } from '../utils/dataProcessor';
import { date } from '../utils/formatters';
const uniq = k => ['All', ...new Set(filings.map(f => f[k]).filter(Boolean))];
export default function FilingTable() {
  const [q, setQ] = useState(''), [type, setType] = useState('All'), [fy, setFy] = useState('All');
  const [sort, setSort] = useState(['when', 1]), [open, setOpen] = useState(null);
  const [key, dir] = sort;
  const rows = filings.filter(f => (type === 'All' || f.form === type) && (fy === 'All' || f.financial_year === fy)
    && `${f.id} ${f.form} ${f.financial_year} ${details(f)} ${status(f)}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => dir * (key === 'when' ? a.when - b.when : String(a[key] ?? '').localeCompare(String(b[key] ?? ''))));
  const head = (label, k) => <th><button onClick={() => setSort([k, key === k ? -dir : 1])}>{label} {key === k ? (dir > 0 ? '▲' : '▼') : ''}</button></th>;
  return <div className="panel">
    <input placeholder="Search filings" value={q} onChange={e => setQ(e.target.value)} />
    <FilterBar filters={[['Type', type, setType, uniq('form')], ['Year', fy, setFy, uniq('financial_year')]]} reset={() => { setQ(''); setType('All'); setFy('All'); setSort(['when', 1]); }} />
    <p>{rows.length} of {filings.length} records. Select a filing ID to expand.</p>
    <div className="scroll"><table><thead><tr>{head('Filing ID', 'id')}{head('Type', 'form')}{head('Filed', 'when')}{head('Year', 'financial_year')}<th>Details</th><th>Status</th></tr></thead>
    <tbody>{rows.map(f => <Fragment key={f.key}><tr>
      <td><button onClick={() => setOpen(open === f.key ? null : f.key)}>{open === f.key ? '−' : '+'} {f.id}</button></td>
      <td>{f.form}</td><td>{date(f.when)}</td><td>{f.financial_year ?? '—'}</td><td>{details(f)}</td><td><span className="tag">{status(f)}</span></td>
    </tr>{open === f.key && <tr><td colSpan="6"><pre>{JSON.stringify(Object.fromEntries(Object.entries(f).filter(([k]) => !['key', 'when', 'rev', 'pro'].includes(k))), null, 2)}</pre></td></tr>}</Fragment>)}</tbody></table></div>
    {!rows.length && <p>No filings match. Reset the filters to see all records.</p>}
  </div>;
}
