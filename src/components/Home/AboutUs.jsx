import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";

const AboutUs = () => {
  return (
    <section className="relative bg-[#120d09] py-24 overflow-hidden">
      {/* Background Image - Bumped opacity and added z-0 */}
      <div className="absolute inset-0 opacity-30 z-0">
        <Image
          src="/image/a.jpg"
          alt="Coffee Background"
          fill
          className="object-cover"
          priority
        />
      </div>
      {/* /* Coffee Brown Overlay */} 
<div className="absolute inset-0 z-0 bg-[#231812]/30"></div>

{/* Optional Gradient Overlay */}
<div className="absolute inset-0 z-0 bg-gradient-to-r from-[#120d09]/100 via-[#2b1b12]/100 to-[#120d09]/10"></div>

      {/* Decorative Leaf */}

      {/* Content Container - Added z-10 to force it above the background */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/image/aboutus.png"
                alt="Coffee"
                width={650}
                height={750}
                className="w-full h-[600px] object-cover"
              />
            </div>
          </div>

          {/* Right Content */}
          <div>
            <p className="text-[#c68b59] text-xl italic mb-3">
              About Us
            </p>

            <h2 className="text-5xl lg:text-6xl font-serif text-white leading-tight">
              More Than Just
              <br />
              a <span className="text-[#c68b59]">Coffee</span>
            </h2>

            <p className="text-gray-400 mt-8 leading-8 text-lg">
              At Brew Haven, we believe coffee is more than a drink —
              it's an experience. Every cup we serve is a blend of
              passion, quality, and perfection.
            </p>

            {/* Features */}
            <div className="space-y-5 mt-10">
              {[
                "Sustainably Sourced Beans",
                "Ethically Traded",
                "Freshly Roasted",
                "Barista Crafted",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4"
                >
                  <div className="bg-[#c68b59]/20 p-2 rounded-full">
                    <CheckCircle2
                      className="text-[#c68b59]"
                      size={20}
                    />
                  </div>

                  <span className="text-gray-200 text-lg">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Button */}
            <button className="mt-10 bg-[#c68b59] hover:bg-[#b57a4a] transition px-8 py-4 rounded-xl text-white flex items-center gap-3 text-lg font-medium">
              Learn More
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;