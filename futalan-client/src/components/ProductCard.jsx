import Button from './Button';

const ProductCard = ({ product, index }) => {
  return (
    <article className="rounded-[2rem] border-2 border-zinc-900 bg-white p-4 shadow-[0_14px_32px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(0,0,0,0.12)]">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8b6b1f]">
          Kingsman Select
        </p>

        <span className="rounded-full border border-[#d4af37] bg-[#fffaf0] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b6b1f]">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="overflow-hidden rounded-[1.5rem] border border-[#d4af37]/40 bg-[#e9dfcc]">
        <div className="flex aspect-4/3 items-center justify-center overflow-hidden bg-gradient-to-br from-[#181818] via-[#2b2418] to-[#8b6b1f]/40">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
          />
        </div>
      </div>

      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
        {product.category}
      </p>

      <h3 className="mt-2 text-xl font-black leading-tight text-zinc-900">
        {product.title}
      </h3>

      <p className="mt-3 inline-flex rounded-full border border-[#d4af37] bg-[#fffaf0] px-4 py-2 text-sm font-bold text-[#8b6b1f]">
        {product.price}
      </p>

      <p className="mt-4 min-h-[72px] text-sm leading-6 text-zinc-600">
        {product.content[0]}
      </p>

      <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
        {product.stock}
      </p>

      <Button
        to={`/products/${product.name}`}
        className="mt-5 border-[#111111] bg-[#111111] text-white hover:bg-[#8b6b1f] hover:text-white"
      >
        View Product
      </Button>
    </article>
  );
};

export default ProductCard;