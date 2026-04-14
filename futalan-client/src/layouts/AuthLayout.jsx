import { NavLink, Outlet } from 'react-router-dom';

const authLinkClass = ({ isActive }) =>
  [
    'rounded-full border-2 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-2',
    isActive
      ? 'border-zinc-900 bg-zinc-900 text-white'
      : 'border-zinc-300 text-zinc-700 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white',
  ].join(' ');

const AuthLayout = () => {
  return (
    <section className="min-h-screen bg-zinc-100 text-zinc-900">
      <div className="grid min-h-screen w-full lg:grid-cols-[1fr_0.95fr]">
        <div className="flex items-center justify-center border-b-2 border-zinc-300 bg-zinc-200 p-8 sm:p-10 lg:border-b-0 lg:border-r-2 lg:border-zinc-300 lg:p-16">
          <div className="flex w-full max-w-md flex-col items-center justify-center rounded-4xl border-2 border-dashed border-zinc-300 bg-zinc-100/60 p-8 sm:p-10">
            <div className="relative aspect-square w-full max-w-[18rem] border-10 border-zinc-50/90">
              <span className="absolute left-1/2 top-0 h-full w-2 -translate-x-1/2 rotate-45 bg-zinc-50/90" />
              <span className="absolute left-1/2 top-0 h-full w-2 -translate-x-1/2 -rotate-45 bg-zinc-50/90" />
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3" aria-label="Authentication navigation">
              <NavLink to="/" className={authLinkClass}>
                Home
              </NavLink>
              <NavLink to="/auth/signin" className={authLinkClass}>
                Sign In
              </NavLink>
              <NavLink to="/auth/signup" className={authLinkClass}>
                Sign Up
              </NavLink>
            </div>
          </div>
        </div>

        <main className="flex items-center bg-zinc-50 px-6 py-10 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <Outlet />
          </div>
        </main>
      </div>
    </section>
  );
};

export default AuthLayout;