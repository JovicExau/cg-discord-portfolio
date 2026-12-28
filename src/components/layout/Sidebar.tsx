'use client';
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems } from "@/data/navigation";
export default function Sidebar() {
 const pathname = usePathname();
 const [open,setOpen] = useState(false);
 return <header className="site-header"><div className="nav-inner">
 <Link href="/" className="brand" onClick={()=>setOpen(false)} aria-label="Jovic BATA-NGUIMBI, accueil"><span className="brand-mark">JB<span>.</span></span><span className="brand-name">Jovic BATA-NGUIMBI<small>Portfolio personnel</small></span></Link>
 <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}>{open?"Fermer":"Menu"}</button>
 <nav id="main-nav" className={open?"main-nav open":"main-nav"} aria-label="Navigation principale">{navigationItems.map(item=><Link key={item.href} href={item.href} aria-current={pathname===item.href?"page":undefined} className={item.href==="/contact"?"nav-contact":""} onClick={()=>setOpen(false)}>{item.name}</Link>)}</nav>
 </div></header>;
}