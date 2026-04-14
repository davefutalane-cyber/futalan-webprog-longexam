import { useParams } from 'react-router-dom';
import Button from '../../components/Button.jsx';
import products from '../../assets/product-content.js';

function ProductPage() {
  const { name } = useParams();

  const product = products.find(
    (product) => product.name.trim().toLowerCase() === name.trim().toLowerCase()
  );

  if (!product) {
    return (
      <div className="flex w-full flex-col gap-6 bg-[#f5f1e8] text-zinc-900">
        <section className="border-y-2 border-zinc-900 bg-[#f8f4ea] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#8b6b1f]">
              Product Archive
            </p>
            <h1 className="mt-3 text-3xl font-black uppercase text-zinc-900 sm:text-4xl">
              Product Not Found
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600">
              The selected item could not be located in the Kingsman collection.
            </p>
            <Button
              to="/products"
              className="mt-6 border-[#8b6b1f] text-[#8b6b1f] hover:bg-[#8b6b1f] hover:text-white"
            >
              Back to Products
            </Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-6 bg-[#f5f1e8] text-zinc-900">
      <section className="border-y-2 border-zinc-900 bg-[#f8f4ea] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4">
            <Button
              to="/products"
              className="border-[#8b6b1f] text-[#8b6b1f] hover:bg-[#8b6b1f] hover:text-white"
            >
              Back to Products
            </Button>
          </div>

          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#8b6b1f]">
            {product.category}
          </p>

          <h1 className="text-3xl font-black uppercase leading-tight text-zinc-900 sm:text-4xl lg:text-5xl">
            {product.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-zinc-600">
            <span className="rounded-full border border-[#d4af37] bg-[#fffaf0] px-4 py-2 font-bold text-[#8b6b1f]">
              {product.price}
            </span>
            <span className="rounded-full border border-zinc-300 bg-white px-4 py-2 uppercase tracking-[0.18em] text-[11px] font-semibold text-zinc-700">
              {product.stock}
            </span>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-[#f5f1e8] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="rounded-[2rem] border-2 border-zinc-900 bg-white p-4 shadow-[0_18px_40px_rgba(0,0,0,0.08)]">
            <div className="mb-4 flex items-center justify-between border-b border-[#d4af37]/35 pb-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8b6b1f]">
                Featured Item
              </p>
              <span className="rounded-full bg-[#111111] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
                Kingsman Select
              </span>
            </div>

            <div className="aspect-4/3 overflow-hidden rounded-[1.5rem] border-2 border-[#8b6b1f] bg-[#e7dfcf]">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-[2rem] border-2 border-zinc-900 bg-white p-6 shadow-[0_18px_40px_rgba(0,0,0,0.08)] sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8b6b1f]">
              Product Brief
            </p>

            <div className="mt-5 space-y-4 text-zinc-700">
              {product.content.map((paragraph, index) => (
                <p
                  key={index}
                  className="whitespace-pre-wrap text-base leading-7 text-zinc-700"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-[#d4af37]/35 bg-[#fffaf0] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8b6b1f]">
                House Standard
              </p>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                This item reflects the Kingsman aesthetic through refined
                styling, premium presentation, and a confident gentleman’s tone.
              </p>
            </div>

            <div className="mt-8 border-t-2 border-zinc-900 pt-6">
              <div className="flex flex-wrap gap-3">
                <Button
                  to="/products"
                  className="border-[#111111] bg-[#111111] text-white hover:bg-[#8b6b1f]"
                >
                  Add to Cart
                </Button>

                <Button
                  to="/products"
                  className="border-[#8b6b1f] text-[#8b6b1f] hover:bg-[#8b6b1f] hover:text-white"
                >
                  Back to Products
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductPage;