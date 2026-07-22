import React from 'react';
import Image from 'next/image';
import { Coffee, Award, HeartHandshake, ArrowRight } from 'lucide-react';

const Aboutus = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 lg:px-24 overflow-hidden text-stone-100 mt-2">
      {/* 1. Background Image Layer */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/image/cafe1.png"
          alt="Coffee Shop Atmosphere"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* 2. Light Overlay */}
      <div className="absolute inset-0 -z-10 bg-stone-950/60 backdrop-blur-[2px]" />

      <div className="max-w-7xl mx-auto space-y-24 relative z-10">
        
        {/* Hero / Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Main Showcase Image */}
          <div className="relative">
            {/* Added a subtle glassmorphism container around the showcase photo */}
            <div className="relative h-[350px] sm:h-[520px] w-full rounded-2xl overflow-hidden shadow-2xl border border-amber-500/20 bg-stone-900/40 backdrop-blur-sm group">
              <Image
                src="/image/yes.png"
                alt="Barista brewing coffee"
                fill
                /* Removed mix-blend-screen. Use object-cover with soft mask for seamless blending */
                className="object-cover opacity-90 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              {/* Optional: Subtle vignette overlay inside the card to integrate with dark theme */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating Glassmorphism Badge */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-stone-900/90 backdrop-blur-md text-amber-50 p-6 rounded-2xl shadow-2xl flex items-center gap-4 max-w-xs border border-amber-500/30">
              <div className="p-3 bg-amber-600/30 rounded-xl text-amber-400">
                <Coffee className="w-8 h-8" />
              </div>
              <div>
                <p className="text-2xl font-bold font-serif text-amber-200">10+ Years</p>
                <p className="text-xs text-stone-300">Crafting perfect brews since 2014</p>
              </div>
            </div>
          </div>

          {/* Story Text */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
              <Coffee className="w-3.5 h-3.5" /> Our Story
            </div>

            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-amber-50 leading-tight">
              Crafting Moments, <br />
              <span className="italic font-normal text-amber-400">One Cup at a Time.</span>
            </h2>

            <p className="text-stone-300 leading-relaxed text-lg">
              What started as a tiny corner espresso cart born out of a relentless passion for single-origin beans has grown into a neighborhood sanctuary. We believe coffee isn't just a morning routine—it&apos;s an art form, a conversation starter, and a daily ritual worth savoring.
            </p>

            <p className="text-stone-400 leading-relaxed">
              Every bean we grind is ethically sourced from smallholder farms across Colombia, Ethiopia, and Guatemala, roasted in small batches, and crafted by baristas who genuinely care about your brew.
            </p>

            <div className="pt-4 flex items-center gap-6">
              <button className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-amber-600/20 hover:shadow-amber-500/30">
                Explore Our Menu <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-amber-500/20 pt-16">
          
          <div className="bg-stone-900/50 backdrop-blur-md p-8 rounded-2xl border border-amber-500/20 shadow-xl hover:border-amber-500/40 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-amber-100">Ethically Sourced</h3>
            <p className="text-stone-400 text-sm leading-relaxed">
              We deal directly with sustainable farmers, ensuring fair wages and the highest quality organic crop every season.
            </p>
          </div>

          <div className="bg-stone-900/50 backdrop-blur-md p-8 rounded-2xl border border-amber-500/20 shadow-xl hover:border-amber-500/40 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Coffee className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-amber-100">In-House Roasting</h3>
            <p className="text-stone-400 text-sm leading-relaxed">
              Roasted weekly in small batches right here in our cafe to bring out complex flavor profiles and peak freshness.
            </p>
          </div>

          <div className="bg-stone-900/50 backdrop-blur-md p-8 rounded-2xl border border-amber-500/20 shadow-xl hover:border-amber-500/40 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-amber-100">Community First</h3>
            <p className="text-stone-400 text-sm leading-relaxed">
              Designed as a space to work, slow down, connect with friends, or simply get lost in a good book with a warm mug.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Aboutus;