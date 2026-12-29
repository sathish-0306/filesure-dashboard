import { useState } from 'react';
export default function AnomalyCard({ a }) {
  const [open, setOpen] = useState(false);
  return <div className={`panel flag ${a.severity}`}><span className="tag">{a.severity} severity</span><h2>{a.title}</h2><p>{a.text}</p>
    {a.ids.length > 0 && <p><b>Filings:</b> {a.ids.join(', ')}</p>}
    <button onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Show'} next steps</button>
    {open && <><p><b>Why it matters:</b> {a.why}</p><p><b>Verify:</b> {a.action}</p></>}
  </div>;
}
