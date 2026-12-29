import { ResponsiveContainer, BarChart, Bar, Cell, XAxis, YAxis, Tooltip, Legend, ReferenceLine } from 'recharts';
import { lakh } from '../utils/formatters';
export default function ProfitChart({ data, compare }) {
  return <div className="panel"><h2>{compare ? 'Revenue vs profit' : 'Profit and loss'} (₹ lakhs)</h2><ResponsiveContainer height={280}><BarChart data={data}>
    <XAxis dataKey="fy" /><YAxis /><Tooltip formatter={lakh} /><ReferenceLine y={0} stroke="#64748b" />
    {compare && <Legend />}{compare && <Bar dataKey="revenue" name="Revenue" fill="#6d28d9" radius={[6, 6, 0, 0]} />}
    <Bar dataKey="profit" name="Profit" fill="#06b6d4">{!compare && data.map(d => <Cell key={d.fy} fill={d.profit < 0 ? '#f43f5e' : '#10b981'} />)}</Bar>
  </BarChart></ResponsiveContainer></div>;
}
