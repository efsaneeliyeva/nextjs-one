import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        
        <div className="grid md:grid-cols-4 gap-10">
          
          <div>
            <h2 className="text-2xl font-bold mb-4">EFSANE</h2>
            <p className="text-gray-600 text-sm">
              Modern və premium geyim kolleksiyaları.
              Stil sənin hekayəndir.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Women</li>
              <li>Men</li>
              <li>Accessories</li>
              <li>New Arrivals</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>FAQ</li>
              <li>Shipping</li>
              <li>Returns</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <p className="text-gray-600 text-sm">
              Baku, Azerbaijan <br />
              info@efsane.com <br />
              +994 50 000 00 00
            </p>
          </div>

        </div>

        <div className="border-t mt-12 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} EFSANE. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;