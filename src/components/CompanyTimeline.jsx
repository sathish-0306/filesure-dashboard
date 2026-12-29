import { useState } from 'react';
import { sorted, details, status } from '../utils/dataProcessor';
import { date } from '../utils/formatters';
export default function CompanyTimeline() {
  const [open, setOpen] = useState(null);
  return <ol className="timeline">{sorted.map(f => <li key={f.key}><button onClick={() => setOpen(open === f.key ? null : f.key)} aria-expanded={open === f.key}>
    <time>{date(f.when)}</time><b>{f.form}</b><em>{f.id} · {status(f)}</em>
    {open === f.key && <p>{f.financial_year && `FY ${f.financial_year}. `}{details(f)}</p>}
  </button></li>)}</ol>;
}
