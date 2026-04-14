import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t-2 border-zinc-900 bg-[#111111] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#d4af37]">
            Kingsman Shop
          </p>
          <h3 className="mt-3 text-2xl font-black uppercase text-white">
            Refined style for the modern gentleman
          </h3>
          <p className="mt-4 text-sm leading-7 text-zinc-300">
            Kingsman Shop delivers a premium storefront experience inspired by
            elegance, discipline, and timeless presentation. Explore curated
            pieces designed with confidence and sophistication in mind.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d4af37]">
              Navigation
            </p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-zinc-300">
              <Link to="/" className="transition hover:text-[#d4af37]">
                Home
              </Link>
              <Link to="/about" className="transition hover:text-[#d4af37]">
                About
              </Link>
              <Link to="/products" className="transition hover:text-[#d4af37]">
                Products
              </Link>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d4af37]">
              Account
            </p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-zinc-300">
              <Link to="/auth/signin" className="transition hover:text-[#d4af37]">
                Sign In
              </Link>
              <Link to="/auth/signup" className="transition hover:text-[#d4af37]">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#d4af37]/20 px-6 py-4 text-center text-sm text-zinc-400">
        © 2026 Kingsman Shop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
