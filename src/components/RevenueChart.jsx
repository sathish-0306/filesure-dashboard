import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { lakh } from '../utils/formatters';
export default function RevenueChart({ data }) {
  return <div className="panel"><h2>Revenue trend (₹ lakhs)</h2><ResponsiveContainer height={280}><AreaChart data={data}>
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#7c3aed" stopOpacity={0.8} /><stop offset="1" stopColor="#22d3ee" stopOpacity={0.05} /></linearGradient></defs>
    <CartesianGrid vertical={false} stroke="#eee8fb" /><XAxis dataKey="fy" /><YAxis /><Tooltip formatter={lakh} />
    <Area dataKey="revenue" name="Revenue" stroke="#6d28d9" strokeWidth={3} fill="url(#g)" dot={{ r: 4 }} />
  </AreaChart></ResponsiveContainer></div>;
}
