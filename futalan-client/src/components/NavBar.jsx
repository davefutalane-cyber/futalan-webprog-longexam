import { NavLink } from 'react-router-dom';
import logo from '../assets/img/logokingsman.jpg';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Sign In', to: '/auth/signin' },
  { label: 'Sign Up', to: '/auth/signup' },
];

const navLinkClassName = ({ isActive }) =>
  [
    'rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-2 focus:ring-offset-[#111111]',
    isActive
      ? 'border-[#d4af37] bg-[#d4af37] text-black'
      : 'border-transparent text-zinc-300 hover:border-[#d4af37] hover:bg-[#1a1a1a] hover:text-[#f5d77a]',
  ].join(' ');

const NavBar = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d4af37]/30 bg-[#111111]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="flex items-center gap-3"
          aria-label="Go to homepage"
        >
          <img
            src={logo}
            alt="Kingsman Shop logo"
            className="h-10 w-10 rounded-full border border-[#d4af37] bg-[#f8f4ea] object-contain p-1"
          />

          <div className="space-y-0.5">
            <p className="text-lg font-black uppercase tracking-[0.2em] text-[#f8f4ea] sm:text-xl">
              Kingsman Shop
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d4af37]">
              Gentlemen’s Collection
            </p>
          </div>
        </NavLink>

        <nav
          className="hidden items-center gap-2 md:flex"
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={navLinkClassName}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default NavBar;