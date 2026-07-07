import Image from "next/image";
import React from "react";
import {
  ArrowRight,
  PlayCircle,
  Coffee,
  Award,
  Heart,
} from "lucide-react";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: "url('/image/bgcoffeee.png')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#1a0f09]/40"></div>

      {/* Left Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#140a05]/75 via-[#1b1009]/60 to-transparent"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto min-h-screen flex items-center justify-between px-8">

        {/* LEFT SIDE */}
        <div className="w-1/2">

          <p className="text-[#d5a67a] italic text-2xl font-serif mb-4">
            Rich. Smooth. Perfect.
          </p>

          <h1 className="text-white text-7xl font-bold leading-tight font-serif">
            Experience
            <br />
            Coffee Like
            <br />
            <span className="text-[#d5a67a]">
              Never Before
            </span>
          </h1>

          <p className="text-gray-300 text-lg mt-8 max-w-md leading-8">
            Handcrafted coffee made from the finest beans,
            brewed to perfection for you.
          </p>

          {/* Buttons */}
          <div className="flex gap-5 mt-10">
            <button className="bg-[#b98558] hover:bg-[#9d724c] transition-all duration-300 px-8 py-4 rounded-xl text-white flex items-center gap-3">
              Explore Menu
              <ArrowRight size={20} />
            </button>

            <button className="border border-gray-500 hover:border-[#b98558] hover:bg-white/5 transition-all duration-300 px-8 py-4 rounded-xl text-white flex items-center gap-3">
              Our Story
              <PlayCircle size={20} />
            </button>
          </div>

          {/* Features */}
          <div className="flex gap-10 mt-16">

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-[#b98558] flex items-center justify-center">
                <Coffee className="text-[#d5a67a]" />
              </div>

              <div>
                <h4 className="text-white font-semibold">Premium</h4>
                <p className="text-gray-400 text-sm">Quality Beans</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-[#b98558] flex items-center justify-center">
                <Award className="text-[#d5a67a]" />
              </div>

              <div>
                <h4 className="text-white font-semibold">Expertly</h4>
                <p className="text-gray-400 text-sm">Roasted</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-[#b98558] flex items-center justify-center">
                <Heart className="text-[#d5a67a]" />
              </div>

              <div>
                <h4 className="text-white font-semibold">Made With</h4>
                <p className="text-gray-400 text-sm">Love</p>
              </div>
            </div>

          </div>

        </div>

      

      </div>
    </section>
  );
};

export default Hero;