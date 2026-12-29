export default function KPICard({ label, value, note, icon: Icon, tone }) {
  return <div className={`kpi ${tone}`}><Icon size={22} /><span>{label}</span><strong>{value}</strong><small>{note}</small></div>;
}
