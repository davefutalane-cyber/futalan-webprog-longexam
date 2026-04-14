import products from '../../assets/product-content.js';
import ProductList from '../../components/ProductList.jsx';

function ProductListPage() {
  return (
    <section className="border-y-2 border-zinc-900 bg-[#f5f1e8] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#8b6b1f]">
          Kingsman Collection
        </p>

        <h1 className="mt-3 mb-3 text-4xl font-black uppercase tracking-tight text-zinc-900 sm:text-5xl">
          Gentleman’s Product Archive
        </h1>

        <p className="mb-8 max-w-3xl text-sm leading-7 text-zinc-600 sm:text-base">
          Explore a curated collection of refined apparel, signature accessories,
          and Kingsman-inspired essentials presented in a sharper, more premium layout.
        </p>

        <ProductList products={products} />
      </div>
    </section>
  );
}

export default ProductListPage;