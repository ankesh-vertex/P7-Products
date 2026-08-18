function ProductCard({ product, number }) {
  return (
    <article className="group relative overflow-hidden rounded-[24px] border border-[#665f53] bg-[#353535] p-4 shadow-[0_15px_40px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-2 hover:border-[#cfc3aa] hover:shadow-[0_25px_50px_rgba(0,0,0,0.4)]">

      <div className="absolute right-4 top-4 z-10 text-[10px] font-bold tracking-[2px] text-[#777064]">
        {String(number).padStart(2, "0")}
      </div>

      <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-[18px] bg-[#e3dac8]">

        <div className="absolute h-28 w-28 rounded-full bg-[#cfc3aa]/20 blur-2xl transition duration-500 group-hover:bg-[#cfc3aa]/30" />

        <span className="relative text-7xl transition duration-500 group-hover:scale-125 group-hover:-rotate-6">
          {product.icon}
        </span>

      </div>

      <div className="px-1 pb-1 pt-5">

        <div className="flex items-center justify-between">

          <span className="rounded-full bg-[#e3dac8] px-3 py-1 text-[9px] font-bold uppercase tracking-[1px] text-[#353535]">
            {product.category}
          </span>

          <span className="text-[#777064] transition duration-300 group-hover:text-[#f4eedf]">
            ↗
          </span>

        </div>

        <h2 className="mt-4 text-xl font-bold text-[#f4eedf]">
          {product.name}
        </h2>

        <div className="mt-5 flex items-end justify-between border-t border-[#665f53] pt-4">

          <div>
            <p className="text-[9px] uppercase tracking-[2px] text-[#777064]">
              Price
            </p>

            <p className="mt-1 text-2xl font-black text-[#f4eedf]">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="h-1 w-10 rounded-full bg-[#cfc3aa] transition-all duration-300 group-hover:w-16" />

        </div>

      </div>

    </article>
  );
}

export default ProductCard;