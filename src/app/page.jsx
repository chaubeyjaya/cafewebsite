import AboutUs from "@/components/Home/AboutUs";
import Hero from "@/components/Home/Hero";
import Popular from "@/components/Home/popular";
import Image from "next/image";

export default function Home() {
  return (
  <>
  <h1 className="text-center">hello</h1>
  <Hero/>
  <AboutUs/>
  <Popular/>
  </>
  );
}
