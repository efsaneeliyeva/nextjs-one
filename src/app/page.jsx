import React from "react";

const Home = () => {
  return (
    <div className="pt-16">

      {/* HERO */}
      <section className="relative h-[90vh] bg-[url('https://images.unsplash.com/photo-1520975916090-3105956dac38')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              New Collection 2026
            </h1>
            <button className="bg-white text-black px-8 py-3 font-semibold hover:bg-gray-200 transition">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="group">
            <img
              src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
              alt=""
              className="w-full h-100 object-cover"
            />
            <div className="mt-4">
              <h3 className="text-lg font-medium">Minimal Black Dress</h3>
              <p className="text-gray-500">$79.00</p>
            </div>
          </div>

          <div className="group">
            <img
              src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
              alt=""
              className="w-full h-100 object-cover"
            />
            <div className="mt-4">
              <h3 className="text-lg font-medium">Classic White Shirt</h3>
              <p className="text-gray-500">$59.00</p>
            </div>
          </div>

          <div className="group">
            <img
              src="https://images.unsplash.com/photo-1520975698519-59c0b0d4d8f5"
              alt=""
              className="w-full h-100 object-cover"
            />
            <div className="mt-4">
              <h3 className="text-lg font-medium">Casual Street Jacket</h3>
              <p className="text-gray-500">$129.00</p>
            </div>
          </div>

        </div>
      </section>

      {/* SALE BANNER */}
      <section className="bg-black text-white py-16 text-center">
        <h2 className="text-4xl font-bold mb-4">Up to 50% Off</h2>
        <p className="mb-6 text-gray-300">Limited time offer on selected items</p>
        <button className="bg-white text-black px-8 py-3 font-semibold hover:bg-gray-200 transition">
          Explore Sale
        </button>
      </section>

    </div>
  );
};

export default Home;