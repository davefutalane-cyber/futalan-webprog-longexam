import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#f5f1e8] px-6 py-16 text-zinc-900">
      <div className="w-full max-w-3xl rounded-[2rem] border-2 border-zinc-900 bg-white p-10 text-center shadow-[0_18px_40px_rgba(0,0,0,0.08)] sm:p-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#8b6b1f]">
          Lost in the Archive
        </p>

        <h1 className="mt-4 text-6xl font-black uppercase leading-none text-zinc-900 sm:text-7xl">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-black uppercase text-zinc-900 sm:text-3xl">
          Page Not Found
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-zinc-600 sm:text-base">
          The page you are trying to access cannot be found in the Kingsman
          archive. It may have been moved, removed, or never existed.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="rounded-full border-2 border-[#111111] bg-[#111111] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white transition hover:bg-[#8b6b1f]"
          >
            Back Home
          </Link>

          <Link
            to="/products"
            className="rounded-full border-2 border-[#8b6b1f] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8b6b1f] transition hover:bg-[#8b6b1f] hover:text-white"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;