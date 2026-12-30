"use client";
import Container from "./Container";
import Logo from "../ui/Logo";
const links=[{label:"Capabilities",href:"#capabilities"},{label:"Engagements",href:"#engagements"},{label:"Research",href:"/lab"},{label:"About",href:"#about"},{label:"Contact",href:"#contact"}];
export default function Navbar(){return <header className="site-header sticky top-0 z-50"><Container><div className="flex h-[78px] items-center justify-between"><Logo/><nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">{links.map(item=><a key={item.label} href={item.href} className="site-link text-[13px] font-medium">{item.label}</a>)}</nav><a href="#contact" className="primary-button hidden sm:inline-flex">Get in touch <span aria-hidden="true">↗</span></a></div></Container></header>}
