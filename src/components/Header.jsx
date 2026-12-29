import { Menu } from 'lucide-react';
export default function Header({ title, company, toggle }) {
  return <header><button className="menu" onClick={toggle} aria-label="Toggle menu"><Menu /></button><div><h1>{title}</h1><p>{company}</p></div></header>;
}
