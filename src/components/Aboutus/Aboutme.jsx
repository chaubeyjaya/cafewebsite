import React from 'react';
import Image from 'next/image';

const Aboutme = () => {
  return (
    <section className="bg-amber-50/50 py-16 md:py-24 px-6 lg:px-16 text-stone-800 ">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Image Container */}
        <div className="relative w-full h-[450px] sm:h-[550px] rounded-2xl overflow-hidden shadow-2xl group">
          <Image
            src="/image/cafe1.png"
            alt="Coffee Shop Founder roasting coffee beans"
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            priority
          />
          {/* Subtle dark overlay gradient for badge contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          
          {/* Floating Experience Badge */}
          <div className="absolute bottom-6 left-6 bg-stone-900/90 backdrop-blur-md text-amber-100 px-5 py-3 rounded-xl shadow-lg border border-amber-500/20">
            <p className="text-xl font-bold font-serif">12+ Years</p>
            <p className="text-xs tracking-wider uppercase text-amber-200/80">Crafting Perfect Brews</p>
          </div>
        </div>

        {/* Right Column: Text & Story */}
        <div className="flex flex-col space-y-6">
          <div className="space-y-2">
            <span className="text-amber-700 font-semibold text-sm tracking-widest uppercase">
              Meet the Founder
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-stone-900 leading-tight">
              Brewed with Passion, Served with Heart.
            </h2>
          </div>

          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Hi, I&apos;m <span className="font-semibold text-stone-900">Jaya chaubey</span>. What started as a solo trip through the misty coffee farms of Ethiopia turned into an obsession with the perfect cup.
          </p>

          <p className="text-stone-600 text-base leading-relaxed">
            I founded <span className="font-medium text-amber-800">Roast & Ritual</span> with a simple promise: to source ethically grown, single-origin beans and roast them in small batches every single morning. Coffee isn&apos;t just fuel for us — it&apos;s a moment to pause, connect, and savor.
          </p>

          {/* Key Stats / Highlights */}
          <div className="grid grid-cols-2 gap-4 py-4 border-y border-stone-200">
            <div>
              <p className="text-2xl sm:text-3xl font-bold font-serif text-amber-900">100%</p>
              <p className="text-xs sm:text-sm text-stone-500">Ethically Sourced Beans</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold font-serif text-amber-900">50k+</p>
              <p className="text-xs sm:text-sm text-stone-500">Happy Coffee Lovers</p>
            </div>
          </div>

          {/* Action / Signature */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <button className="w-fit bg-amber-800 hover:bg-amber-900 text-amber-50 font-medium px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300">
              Read Our Full Story
            </button>
            <div className="font-serif italic text-stone-500 text-lg">
              — Julian Vance
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Aboutme;
