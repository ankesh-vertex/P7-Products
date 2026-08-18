import ProductCard from "./ProductCard";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
      category: "Electronics",
      icon: "💻",
    },
    {
      id: 2,
      name: "Smartphone",
      price: 25000,
      category: "Electronics",
      icon: "📱",
    },
    {
      id: 3,
      name: "Headphones",
      price: 2500,
      category: "Audio",
      icon: "🎧",
    },
    {
      id: 4,
      name: "Keyboard",
      price: 1500,
      category: "Accessories",
      icon: "⌨️",
    },
    {
      id: 5,
      name: "Smart Watch",
      price: 4500,
      category: "Wearables",
      icon: "⌚",
    },
    {
      id: 6,
      name: "Camera",
      price: 42000,
      category: "Photography",
      icon: "📷",
    },
    {
      id: 7,
      name: "Gaming Mouse",
      price: 1800,
      category: "Gaming",
      icon: "🖱️",
    },
    {
      id: 8,
      name: "Speaker",
      price: 3200,
      category: "Audio",
      icon: "🔊",
    },
  ];

  return (
    <main className="min-h-screen bg-[#292929] px-5 py-10 text-[#f4eedf] md:px-10">
      <div className="mx-auto max-w-7xl">

        <header className="mb-12 flex flex-col justify-between gap-6 border-b border-[#665f53] pb-8 md:flex-row md:items-end">

          <div>
            <p className="mb-3 text-xs font-bold tracking-[4px] text-[#cfc3aa]">
              PRACTICAL 07 / REACT
            </p>

            <h1 className="text-5xl font-black tracking-tight md:text-6xl">
              PRODUCT<span className="text-[#cfc3aa]">.</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-[#aaa398]">
              A dynamic product collection rendered using map(),
              props and unique keys.
            </p>
          </div>

          <div className="rounded-full border border-[#665f53] bg-[#353535] px-5 py-3">
            <span className="text-xs text-[#aaa398]">ITEMS </span>

            <span className="font-bold text-[#f4eedf]">
              {products.length}
            </span>
          </div>

        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              number={index + 1}
            />
          ))}

        </div>

        <footer className="mt-12 flex flex-wrap justify-between gap-3 border-t border-[#4b4b4b] pt-6 text-[10px] font-bold uppercase tracking-[3px] text-[#777064]">
          <span>List Rendering</span>
          <span>map()</span>
          <span>Unique Keys</span>
          <span>Props</span>
          <span>JSX</span>
        </footer>

      </div>
    </main>
  );
}

export default ProductList;