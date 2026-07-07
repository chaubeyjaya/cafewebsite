"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Iced Caramel Latte",
    price: 199,
    image: "/image/iced-latte1.jpg",
    desc: "Smooth espresso with caramel and chilled milk.",
  },
  {
    id: 2,
    name: "Cappuccino",
    price: 169,
    image: "/image/cappuccino.jpg",
    desc: "Classic cappuccino with rich foam and bold flavor.",
  },
  {
    id: 3,
    name: "Mocha",
    price: 189,
    image: "/image/mocha.jpg",
    desc: "Espresso with chocolate and steamed milk.",
  },
  {
    id: 4,
    name: "Espresso",
    price: 139,
    image: "/image/espresso.jpg",
    desc: "Strong, bold and pure espresso shot.",
  },
];

const OrderPage = () => {
  const searchParams = useSearchParams();
  const id = Number(searchParams.get("id"));

  const product = products.find((item) => item.id === id);

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#120d09] text-white text-3xl">
        Product Not Found
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#120d09] py-16 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div className="bg-[#2b1b14] rounded-3xl p-8 shadow-xl">
          <div className="relative h-[420px] w-full rounded-2xl overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          <h2 className="text-4xl font-bold text-white mt-6">
            {product.name}
          </h2>

          <p className="text-gray-400 mt-4">
            {product.desc}
          </p>

          <h3 className="text-3xl font-bold text-[#d8a76c] mt-6">
            ₹{product.price}
          </h3>
        </div>

        {/* Right Side */}
        <div className="bg-[#2b1b14] rounded-3xl p-8 shadow-xl">

          <h1 className="text-4xl font-bold text-white mb-8">
            Place Your Order
          </h1>

          {/* Quantity */}
          <div className="mb-8">
            <label className="text-white text-lg block mb-3">
              Quantity
            </label>

            <div className="flex items-center gap-5">
              <button
                onClick={() =>
                  quantity > 1 && setQuantity(quantity - 1)
                }
                className="w-12 h-12 rounded-full bg-[#3a261b] text-white text-2xl"
              >
                -
              </button>

              <span className="text-3xl text-white">
                {quantity}
              </span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 rounded-full bg-[#3a261b] text-white text-2xl"
              >
                +
              </button>
            </div>
          </div>

          {/* Form */}

          <div className="space-y-5">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-4 rounded-xl bg-[#3a261b] text-white outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full p-4 rounded-xl bg-[#3a261b] text-white outline-none"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full p-4 rounded-xl bg-[#3a261b] text-white outline-none"
            />

            <textarea
              rows={4}
              placeholder="Delivery Address"
              className="w-full p-4 rounded-xl bg-[#3a261b] text-white outline-none resize-none"
            ></textarea>

          </div>

          {/* Total */}

          <div className="flex justify-between items-center mt-8 border-t border-gray-700 pt-6">

            <span className="text-2xl text-white">
              Total
            </span>

            <span className="text-3xl font-bold text-[#d8a76c]">
              ₹{product.price * quantity}
            </span>

          </div>

          <button
            className="w-full mt-8 bg-[#c68b59] hover:bg-[#b87b49] text-white py-4 rounded-xl text-xl font-semibold transition"
          >
            Place Order
          </button>

        </div>
      </div>
    </section>
  );
};

export default OrderPage;