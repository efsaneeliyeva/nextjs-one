import React from "react";

const About = () => {
  return (
    <div className="pt-24 max-w-6xl mx-auto px-6">
      
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b"
          alt=""
          className="w-full h-[500px] object-cover rounded"
        />

        <div>
          <h1 className="text-4xl font-bold mb-6">Our Story</h1>
          <p className="text-gray-600 leading-7 mb-4">
            EFSANE – modern və premium geyim brendidir. Biz sadəliyi,
            eleganlığı və keyfiyyəti bir araya gətiririk.
          </p>
          <p className="text-gray-600 leading-7">
            Hər kolleksiya öz hekayəsini danışır. Stil sənin kimliyindir.
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;
