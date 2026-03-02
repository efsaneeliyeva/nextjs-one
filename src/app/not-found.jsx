import Link from "next/link";
import React from "react";

const NotFound = () => {
  return (
    <div className="relative h-screen bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d')] bg-cover bg-center">
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
        
        <div className="text-center text-white px-6">
          
          <h1 className="text-7xl md:text-9xl font-bold tracking-widest mb-6">
            404
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Oops! This page is out of style 👠
          </h2>

          <p className="text-gray-300 mb-8 max-w-lg mx-auto">
            Axtardığınız səhifə tapılmadı. Ola bilsin silinib və ya mövcud deyil.
            Amma narahat olmayın — yeni kolleksiya sizi gözləyir ✨
          </p>

          <Link
            href="/"
            className="bg-white text-black px-8 py-3 font-semibold hover:bg-gray-200 transition"
          >
            Back to Home
          </Link>

        </div>

      </div>
    </div>
  );
};

export default NotFound;