import { useState } from 'react';
import { Sling as Hamburger } from 'hamburger-react';
import './Header.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const links = [["pricing","Pricing"], ["hours","Hours"], ["info","Visit"]];

  return (
    <header>
      <div className="header-inner">
        <span className="logo-mark">cabana</span>
        <nav className="desktop-nav" aria-label="Primary">
          <ul>
            {links.map(([href, label]) => <li key={label}><a href={`#${href}`}>{label}</a></li>)}
          </ul>
        </nav>
        <a href="tel:+13128426243" className="cta-button">(312) 842-6243</a>
        <div className="hamburger-wrapper">
          <Hamburger toggled={isOpen} toggle={setIsOpen} color="#F5F5F2" size={24} direction="right" />
        </div>
      </div>
      {isOpen && (
        <nav className="mobile-nav" aria-label="Mobile">
          <ul>
            {links.map(([href, label]) => <li key={label}><a href={`#${href}`} onClick={() => setIsOpen(false)}>{label}</a></li>)}
          </ul>
        </nav>
      )}
    </header>
  );
}
