export default function FilterBar({ filters, reset }) {
  return <div className="filters">{filters.map(([label, value, set, options]) =>
    <label key={label}>{label}<select value={value} onChange={e => set(e.target.value)}>{options.map(o => <option key={o}>{o}</option>)}</select></label>)}
    <button onClick={reset}>Reset filters</button></div>;
}
