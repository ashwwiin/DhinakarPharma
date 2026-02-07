export default function ProductsPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
        <h1 className="text-4xl md:text-5xl font-light text-slate-800 mb-6">
          Our <span className="font-bold text-[#004a80]">Products</span>
        </h1>
        <p className="text-lg text-slate-600 mb-12">
          Browse our comprehensive range of pharmaceutical products.
        </p>
        {/* Add your product content here */}
      </div>
    </div>
  );
}