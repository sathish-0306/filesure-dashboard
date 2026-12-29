import { useState } from 'react';
import Sidebar, { PAGES } from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import { company } from './utils/dataProcessor';
export default function App() {
  const [page, setPage] = useState(PAGES[0][0]), [open, setOpen] = useState(false);
  const go = p => { setPage(p); setOpen(false); window.scrollTo(0, 0); };
  return <div className="app"><Sidebar page={page} go={go} open={open} />
    <main><Header title={page} company={company} toggle={() => setOpen(!open)} /><Dashboard page={page} go={go} /></main></div>;
}
