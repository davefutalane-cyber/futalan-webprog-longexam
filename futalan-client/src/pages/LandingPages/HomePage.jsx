import Button from '../../components/Button';
import banner from '../../assets/img/thegoldencircle.jpg';

const HomePage = () => {
  return (
    <div className="flex w-full flex-col gap-6 bg-[#f5f1e8] text-zinc-900">
      <section className="relative h-[78vh] min-h-[520px] max-h-[760px] overflow-hidden border-y-2 border-zinc-900 bg-black px-4 py-6 sm:px-6 lg:px-8">
        <img
          src={banner}
          alt="Kingsman-inspired banner"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/60" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center justify-end">
          <div className="max-w-2xl text-right">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d4af37]">
              Kingsman Collection
            </p>

            <h1 className="text-4xl font-black uppercase leading-tight text-white sm:text-5xl lg:text-6xl">
              Dress Sharp.
              <span className="block text-[#d4af37]">Shop Like a Gentleman.</span>
            </h1>

            <p className="mt-5 ml-auto max-w-xl text-sm leading-7 text-zinc-200 sm:text-base">
              Enter a refined storefront inspired by Kingsman elegance. Discover
              premium apparel, signature accessories, and gentleman essentials
              crafted for a polished and confident look.
            </p>

            <div className="mt-8 flex flex-wrap justify-end gap-3">
              <Button to="/products" className="bg-white text-black hover:bg-[#d4af37] hover:text-black">
                Explore Collection
              </Button>
              <Button to="/about" variant="primary" className="border-[#d4af37] bg-[#d4af37] text-black hover:bg-[#b8922f]">
                About Kingsman
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-[#f8f4ea] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8b6b1f]">
              Store Overview
            </p>
            <h2 className="mt-2 text-2xl font-bold uppercase text-zinc-900 sm:text-3xl">
              Kingsman Highlights
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm">
              <p className="text-3xl font-black text-[#8b6b1f]">08</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Products
              </p>
            </div>

            <div className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm">
              <p className="text-3xl font-black text-[#8b6b1f]">06</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Categories
              </p>
            </div>

            <div className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm">
              <p className="text-3xl font-black text-[#8b6b1f]">24</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Orders
              </p>
            </div>

            <div className="rounded-3xl border-2 border-zinc-900 bg-white p-5 shadow-sm">
              <p className="text-3xl font-black text-[#8b6b1f]">03</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Pickup Slots
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-[#f5f1e8] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8b6b1f]">
              Featured Departments
            </p>
            <h2 className="mt-2 text-2xl font-bold uppercase text-zinc-900 sm:text-3xl">
              Curated Store Sections
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-3xl border-2 border-zinc-900 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-[#1b1b1b] to-[#3c2d0d]">
                <div className="rounded-full border border-[#d4af37] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#f3d57b]">
                  Essentials
                </div>
              </div>

              <h3 className="mt-4 text-lg font-bold uppercase text-zinc-900">
                Gentleman Essentials
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Premium daily pieces including bags, lighters, glasses, and
                signature accessories for a polished lifestyle.
              </p>

              <Button to="/products" className="mt-4 border-[#8b6b1f] text-[#8b6b1f] hover:bg-[#8b6b1f] hover:text-white">
                View Collection
              </Button>
            </article>

            <article className="rounded-3xl border-2 border-zinc-900 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-[#2a2a2a] to-[#6e5520]">
                <div className="rounded-full border border-[#d4af37] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#f3d57b]">
                  Accessories
                </div>
              </div>

              <h3 className="mt-4 text-lg font-bold uppercase text-zinc-900">
                Refined Accessories
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Elegant watches, signet rings, umbrellas, and details inspired
                by the sharp style of the Kingsman world.
              </p>

              <Button to="/products" className="mt-4 border-[#8b6b1f] text-[#8b6b1f] hover:bg-[#8b6b1f] hover:text-white">
                Shop Accessories
              </Button>
            </article>

            <article className="rounded-3xl border-2 border-zinc-900 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-[#141414] to-[#7b6227]">
                <div className="rounded-full border border-[#d4af37] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#f3d57b]">
                  Apparel
                </div>
              </div>

              <h3 className="mt-4 text-lg font-bold uppercase text-zinc-900">
                Tailored Apparel
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Sophisticated suits and polished wardrobe pieces made for a look
                that feels formal, timeless, and distinguished.
              </p>

              <Button to="/products" className="mt-4 border-[#8b6b1f] text-[#8b6b1f] hover:bg-[#8b6b1f] hover:text-white">
                View Apparel
              </Button>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-[#111111] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
              The Kingsman Standard
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase text-white">
              Classic style with modern edge
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-300 sm:text-base">
              This storefront blends elegance, luxury tones, and tailored
              aesthetics inspired by Kingsman. Every section is designed to feel
              premium, clean, and confident.
            </p>
          </div>

          <div className="rounded-3xl border border-[#d4af37] bg-[#1a1a1a] p-6 text-right shadow-lg">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d4af37]">
              Agent Note
            </p>
            <p className="mt-3 text-lg font-semibold leading-8 text-white">
              “Manners maketh man.” Build a storefront that feels elegant,
              intentional, and unforgettable.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;