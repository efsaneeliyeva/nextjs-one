import Link from "next/link";
import React from "react";

const Navbar = () => {

const links =[
  {id:0, title:"Home", path:"/"},
  {id:1, title:"Shop", path:"/shop"},
  {id:2, title:"New", path:"/new"},
  {id:3, title:"Sale", path:"/sale"},
  {id:4, title:"Contact", path:"/contact"},
  {id:5, title:"About", path:"/about"},
]

  return (
    <nav className="bg-white shadow-sm fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <h1 className="text-2xl font-bold tracking-widest text-gray-800">
            EFSANE
          </h1>

          {/* Menu */}
          <ul className="hidden md:flex space-x-8 text-gray-600 font-medium">
            {links.map(({id, title, path}) => {
              return <Link key={id} href={path}  className="hover:text-black transition cursor-pointer"> {title}</Link>
            })}
          </ul>

          {/* Icons */}
          <div className="flex items-center gap-4 text-gray-600">
            <span className="cursor-pointer hover:text-black">🔍</span>
            <span className="cursor-pointer hover:text-black">🛒</span>
            <span className="cursor-pointer hover:text-black">👤</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;