'use client';

import {useState} from 'react';
import {brand, navLinks} from '../../content/site';
import SnowToggle from '../ui/SnowToggle';

// Sticky top bar with the monogram, section navigation and a mobile menu toggle.
export default function SiteHeader(){
 const [menu,setMenu]=useState(false);
 return <header className="header">
  <a className="wordmark" href="#home" aria-label="SHRADYASH home"><span className="brand-text">{brand.wordmark}</span><img className="header-logo" src={brand.logo} width="42" height="42" alt=""/></a>
  <nav aria-label="Main navigation" className={menu?'nav open':'nav'}>
   {navLinks.map(link=><a key={link.id} href={'#'+link.id} onClick={()=>setMenu(false)}>{link.label}</a>)}
  </nav>
  <SnowToggle/>
  <button className="menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button>
  <a className="header-contact" href="#contact">Get in touch</a>
 </header>;
}
