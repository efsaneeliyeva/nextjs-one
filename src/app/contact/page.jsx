import React from "react";

const Contact = () => {
  return (
    <div className="pt-24 max-w-3xl mx-auto px-6">
      <h1 className="text-4xl font-bold mb-10 text-center">Contact Us</h1>

      <form className="space-y-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 outline-none focus:border-black"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 outline-none focus:border-black"
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full border p-3 outline-none focus:border-black"
        ></textarea>

        <button className="bg-black text-white px-8 py-3 hover:bg-gray-800 transition">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
