'use client';
import { useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation } from '@/data/navigation';
import { Wordmark } from './brand';
import { ModalButton } from './modal';
export function AnnouncementBar() {
  return <div className="announcement"><div className="container"><p>APB SEASON 01 <span>|</span> MUMBAI <span>|</span> FEBRUARY 2027</p><ModalButton payload={{type:'register'}}>Team registrations are now open <span className="announcement-tag">DEMO</span></ModalButton></div></div>;
}
export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  return <header className="site-header"><div className="container header-inner"><a href="#home" aria-label="APB home" className="brand-link"><Wordmark /><span className="brand-byline">AN INITIATIVE BY <b>iignite</b></span></a><nav aria-label="Primary" className="desktop-nav">{navigation.map(item => <a key={item.href} href={item.href} className={item.href === '#home' ? 'active' : ''}>{item.label}</a>)}</nav><ModalButton payload={{type:'register'}} className="button primary header-register" label="Register your team">Register<span className="register-wide"> your</span> team</ModalButton><button type="button" className="icon-button menu-trigger" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><Menu aria-hidden="true" /></button></div>
    <dialog ref={menu} className="mobile-menu" aria-labelledby="menu-heading"><div className="mobile-menu-top"><h1 id="menu-heading">EXPLORE APB</h1><form method="dialog"><button className="icon-button" aria-label="Close navigation" autoFocus><X aria-hidden="true" /></button></form></div><nav aria-label="Mobile primary">{navigation.map(item => <a key={item.href} href={item.href} onClick={() => menu.current?.close()}>{item.label}</a>)}</nav><div onClick={() => menu.current?.close()}><ModalButton payload={{type:'register'}} className="button primary">Register your team</ModalButton></div><p className="fineprint">SEASON 01 / MUMBAI / 2027</p></dialog>
  </header>;
}
