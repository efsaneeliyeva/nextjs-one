import Link from "next/link";
import React from "react";

const Shop = () => {
 const products = [
  {
    id: 1,
    name: "Black Oversize Coat",
    price: 149,
    category: "Women",
    isNew: true,
    discount: 0,
    image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a"
  },
  {
    id: 2,
    name: "Minimal White Shirt",
    price: 69,
    category: "Women",
    isNew: false,
    discount: 20,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 3,
    name: "Street Style Hoodie",
    price: 89,
    category: "Men",
    isNew: true,
    discount: 0,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
  },
  {
    id: 4,
    name: "Classic Denim Jacket",
    price: 119,
    category: "Men",
    isNew: false,
    discount: 30,
    image: "https://assets.digitalcontent.marksandspencer.app/images/w_2560,q_auto,f_auto/SD_10_T18_4782_E0_X_EC_0/Classic-Denim-Jacket"
  },
  {
    id: 5,
    name: "Elegant Beige Dress",
    price: 159,
    category: "Women",
    isNew: true,
    discount: 0,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c"
  },
  {
    id: 6,
    name: "Modern Leather Bag",
    price: 199,
    category: "Accessories",
    isNew: false,
    discount: 15,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3"
  },
  {
    id: 7,
    name: "Casual Sneakers",
    price: 129,
    category: "Accessories",
    isNew: true,
    discount: 0,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    id: 8,
    name: "Luxury Black Suit",
    price: 299,
    category: "Men",
    isNew: false,
    discount: 40,
    image: "https://www.bonsoir.co.in/cdn/shop/files/Black_Designer_Suit_with_Front_Crystal_work.jpg?crop=center&height=5760&v=1748426202&width=4000"
  },
  {
    id: 9,
    name: "Soft Knit Sweater",
    price: 79,
    category: "Women",
    isNew: false,
    discount: 10,
    image: "https://gant.in/cdn/shop/files/GWW23-004800511130_1_2d7bf716-d09e-4d85-ae7c-c5dff58c15a5_550x550.jpg?v=1764855367"
  },
  {
    id: 10,
    name: "Classic Sunglasses",
    price: 59,
    category: "Accessories",
    isNew: true,
    discount: 0,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
  }
];

  return (
    <div className="pt-24 max-w-7xl mx-auto px-6">
      <h1 className="text-4xl font-bold mb-12 text-center">Shop</h1>

      <div className="grid md:grid-cols-4 gap-15">
        {products.map((item) => (
          <Link key={item.id}  href={"/shop/" + item.id}>
          <div className="group">
            <img src={item.image} alt="" className="w-full h-87.5 object-cover"/>
            <h3 className="font-medium">{item.name}</h3>
            <div className="flex justify-between items-center">
            <p className="text-gray-500">{item.category}</p>
            <p className="text-gray-500">{item.price} $</p>
            </div>
          </div>
          </Link>
        ))}
      </div>
    </div>
    
    
  );
};

export default Shop;
