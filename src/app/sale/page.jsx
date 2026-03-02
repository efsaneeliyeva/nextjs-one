import React from "react";

const Sale = () => {
  return (
    <div className="pt-24 max-w-7xl mx-auto px-6">
      <h1 className="text-4xl font-bold mb-12 text-center text-red-600">
        Big Sale - Up To 50% Off
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-gray-200 h-[350px] relative">
          <span className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-sm">
            -50%
          </span>
        </div>

        <div className="bg-gray-200 h-[350px] relative">
          <span className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-sm">
            -30%
          </span>
        </div>

        <div className="bg-gray-200 h-[350px] relative">
          <span className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-sm">
            -40%
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sale;
