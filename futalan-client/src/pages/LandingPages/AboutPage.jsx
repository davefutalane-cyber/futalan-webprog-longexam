import Button from '../../components/Button';
import logo from '../../assets/img/logok.webp';

const AboutPage = () => {
  return (
    <div className="flex w-full flex-col gap-6 bg-[#f5f1e8] text-zinc-900">
      <section className="border-y-2 border-zinc-900 bg-[#f8f4ea] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-center">
          <div className="rounded-3xl border-2 border-[#8b6b1f] bg-gradient-to-br from-[#111111] to-[#2a2112] p-6 shadow-lg">
            <div className="flex min-h-72 items-center justify-center rounded-[1.25rem] border border-[#d4af37] bg-black/30">
              <img
                src={logo}
                alt="BulldogEx"
                className="h-32 w-32 rounded-full border-2 border-[#d4af37] bg-[#f8f4ea] object-contain p-2 shadow-md"
              />
            </div>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#8b6b1f]">
              About the House
            </p>

            <h1 className="max-w-xl text-3xl font-black uppercase leading-tight text-zinc-900 sm:text-4xl lg:text-5xl">
              A refined storefront inspired by the
              <span className="block text-[#8b6b1f]">Kingsman standard.</span>
            </h1>

           <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-700 sm:text-base">
  Kingsman Shop reflects a philosophy of precision, discipline, and refined
  presentation. Every product is curated with the intention of embodying a
  gentleman’s standard—clean, purposeful, and timeless. This storefront is not
  merely a place to browse, but an experience shaped by elegance, confidence,
  and attention to detail.
</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                to="/"
                variant="primary"
                className="border-[#8b6b1f] bg-[#8b6b1f] text-white hover:bg-[#6f5418]"
              >
                Back Home
              </Button>

              <Button
                to="/products"
                className="border-[#8b6b1f] text-[#8b6b1f] hover:bg-[#8b6b1f] hover:text-white"
              >
                Open Products
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-[#f5f1e8] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8b6b1f]">
              Store Overview
            </p>
            <h2 className="mt-2 text-2xl font-bold uppercase text-zinc-900 sm:text-3xl">
              Kingsman Store Metrics
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm">
              <p className="text-3xl font-black text-[#8b6b1f]">08</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Items
              </p>
            </div>

            <div className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm">
              <p className="text-3xl font-black text-[#8b6b1f]">06</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Categories
              </p>
            </div>

            <div className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm">
              <p className="text-3xl font-black text-[#8b6b1f]">03</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Pickup Slots
              </p>
            </div>

            <div className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm">
              <p className="text-3xl font-black text-[#8b6b1f]">24</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Orders
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-[#f8f4ea] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8b6b1f]">
              Operational Flow
            </p>

            <h2 className="mt-2 text-2xl font-bold uppercase text-zinc-900 sm:text-3xl">
              The Gentleman’s Shopping Process
            </h2>

            <div className="mt-6 space-y-4">
              <article className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-lg font-bold uppercase text-zinc-900">
                  Curated Catalog
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Every product is presented with a cleaner and more premium tone,
                  allowing users to browse essentials with confidence and speed.
                </p>
              </article>

              <article className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-lg font-bold uppercase text-zinc-900">
                  Direct Purchase Path
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Product pages are structured to keep price, stock details, and
                  actions highly visible without cluttering the experience.
                </p>
              </article>

              <article className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-lg font-bold uppercase text-zinc-900">
                  Refined Pickup System
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Order flow remains clear and practical for students, combining
                  elegant presentation with straightforward store updates.
                </p>
              </article>
            </div>
          </div>

          <div className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8b6b1f]">
              Signature Categories
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-[#141414] to-[#6e5520]">
                <span className="rounded-full border border-[#d4af37] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f3d57b]">
                  Apparel
                </span>
              </div>

              <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-[#1a1a1a] to-[#8b6b1f]">
                <span className="rounded-full border border-[#d4af37] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f3d57b]">
                  Gadgets
                </span>
              </div>

              <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-[#111111] to-[#4f3c14]">
                <span className="rounded-full border border-[#d4af37] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f3d57b]">
                  Jewelry
                </span>
              </div>

              <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-[#222222] to-[#7b6227]">
                <span className="rounded-full border border-[#d4af37] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f3d57b]">
                  Accessories
                </span>
              </div>
            </div>

            <Button
              to="/products"
              className="mt-5 border-[#8b6b1f] text-[#8b6b1f] hover:bg-[#8b6b1f] hover:text-white"
            >
              View Products
            </Button>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-[#111111] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
              House Philosophy
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase text-white">
              Style, order, and precision
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-300 sm:text-base">
              This concept store is built around a Kingsman-inspired visual
              language: disciplined layouts, elegant tones, and a premium sense
              of detail that makes the interface feel more refined.
            </p>
          </div>

          <div className="rounded-3xl border border-[#d4af37] bg-[#1a1a1a] p-6 text-right shadow-lg">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d4af37]">
              Closing Statement
            </p>
            <p className="mt-3 text-lg font-semibold leading-8 text-white">
              A great storefront should not only function well — it should also
              feel deliberate, polished, and memorable.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;