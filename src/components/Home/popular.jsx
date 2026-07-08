"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

const products = [
  {
    id: 1,
    name: "Iced Caramel Latte",
    desc: "Smooth espresso with caramel and chilled milk.",
    price: "₹199",
    image: "/image/iced-latte1.jpg",
  },
  {
    id: 2,
    name: "Cappuccino",
    desc: "Classic cappuccino with rich foam and bold flavor.",
    price: "₹169",
    image: "/image/cappuccino.jpg",
  },
  {
    id: 3,
    name: "Mocha",
    desc: "Espresso with chocolate and steamed milk.",
    price: "₹189",
    image: "/image/mocha.jpg",
  },
  {
    id: 4,
    name: "Espresso",
    desc: "Strong, bold and pure espresso shot.",
    price: "₹139",
    image: "/image/espresso.jpg",
  },
  {
    id: 5,
    name: "Flat White",
    desc: "Smooth ristretto shots with velvety steamed milk.",
    price: "₹179",
    image: "/image/flat-white.jpg",
  },
  {
    id: 6,
    name: "Americano",
    desc: "Rich espresso shots topped with hot water.",
    price: "₹149",
    image: "/image/americano.jpg",
  },
  {
    id: 7,
    name: "Irish Coffee",
    desc: "Classic hot coffee paired with rich, creamy notes.",
    price: "₹249",
    image: "/image/irish-coffee.jpg",
  },
  {
    id: 8,
    name: "Hazelnut Frappé",
    desc: "Blended iced coffee with premium hazelnut syrup.",
    price: "₹219",
    image: "/image/hazelnut-frappe.jpg",
  },
];

const Popular = () => {
  const router = useRouter();

  return (
    <section className="relative bg-[#120d09] py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-10">
        <Image
          src="/image/popular-bg.png"
          alt="Background"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#120d09]/70"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#c68b59] text-2xl italic mb-2">
            Our Signature
          </p>

          <h2 className="text-5xl md:text-6xl font-serif text-white">
            Popular Picks
          </h2>

          <div className="flex justify-center items-center mt-5">
            <div className="w-20 h-[2px] bg-[#6b4a33]" />
            <div className="w-3 h-3 rounded-full bg-[#c68b59] mx-3"></div>
            <div className="w-20 h-[2px] bg-[#6b4a33]" />
          </div>
        </div>

        <div className="relative">
          {/* Left Arrow */}
          <button className="hidden lg:flex absolute -left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#2b1b14] text-white items-center justify-center hover:bg-[#c68b59] transition z-20">
            <ChevronLeft size={22} />
          </button>

          {/* Right Arrow */}
          <button className="hidden lg:flex absolute -right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#2b1b14] text-white items-center justify-center hover:bg-[#c68b59] transition z-20">
            <ChevronRight size={22} />
          </button>

          {/* Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((item) => (
              <div
                key={item.id}
                className="bg-[#2b1b14] border border-[#4b3426] rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300 flex flex-col shadow-lg"
              >
                {/* Product Image */}
                <div className="relative w-full h-72 overflow-hidden rounded-t-3xl">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover object-top hover:scale-105 transition duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-semibold text-white">
                    {item.name}
                  </h3>

                  <p className="text-gray-400 text-sm leading-6 mt-3">
                    {item.desc}
                  </p>

                  <div className="flex justify-between items-center mt-auto pt-6">
                    <span className="text-3xl font-bold text-[#f0d0a4]">
                      {item.price}
                    </span>

                    {/* Buy Now Button */}
                    <button
                      onClick={() => router.push(`/order?id=${item.id}`)}
                      className="px-5 py-2.5 rounded-full border border-[#8a6245] text-sm font-medium text-[#d5a679] hover:bg-[#c68b59] hover:text-white transition-all duration-200"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Popular;