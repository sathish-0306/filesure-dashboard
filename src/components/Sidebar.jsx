import { LayoutDashboard, TrendingUp, History, Table2, ShieldAlert } from 'lucide-react';
import logo from '../assets/logo.svg';
export const PAGES = [['Company Overview', LayoutDashboard], ['Financial Performance', TrendingUp], ['Company Timeline', History], ['Filing Explorer', Table2], ['Data Quality & Insights', ShieldAlert]];
export default function Sidebar({ page, go, open }) {
  return <aside className={open ? 'side open' : 'side'}>
    <div className="logo"><img src={logo} alt="" width="34" />FileSure</div>
    <nav>{PAGES.map(([name, Icon]) => <button key={name} className={page === name ? 'on' : ''} onClick={() => go(name)}><Icon size={18} />{name}</button>)}</nav>
  </aside>;
}
