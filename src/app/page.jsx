import AboutUs from "@/components/Home/AboutUs";
import Hero from "@/components/Home/Hero";
import Popular from "@/components/Home/popular";
import NavBar from "@/components/Navbar/NavBar";
import Image from "next/image";

export default function Home() {
  return (
  <>
 <NavBar/>
  <Hero/>
  <AboutUs/>
  <Popular/>
  </>
  );
}
