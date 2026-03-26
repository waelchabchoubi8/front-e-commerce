import Footer1 from "@/components/footers/Footer1";
import Header18 from "@/components/headers/Header18";
import About from "@/components/othersPages/about/About";
import Features from "@/components/othersPages/about/Features";
import FlatTitle from "@/components/othersPages/about/FlatTitle";
import Hero from "@/components/othersPages/about/Hero";
import ShopGram from "@/components/othersPages/about/ShopGram";
import Testimonials from "@/components/othersPages/about/Testimonials";
import React from "react";

// import Topbar4 from "@/components/headers/Topbar4";

export const metadata = {
  title: "À propos de nous || CSPD Dammak",
  description: "Découvrez l'histoire et la mission de CSPD Dammak, expert en mobilité depuis 1967.",
};
export default function page() {
  return (
    <>
{/* <Topbar4 /> */}
      <Header18 />
      <Hero />
      <FlatTitle />
      <div className="container">
        <div className="line"></div>
      </div>
      <About />
      <Features />
      <Testimonials />
      <div className="container">
        <div className="line"></div>
      </div>
      <ShopGram />
      <Footer1 />
    </>
  );
}
