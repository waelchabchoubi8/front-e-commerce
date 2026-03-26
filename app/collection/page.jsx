import Footer1 from "@/components/footers/Footer1";
import Header18 from "@/components/headers/Header18";
import ShopDefault from "@/components/shop/ShopDefault";
import React from "react";

//import Topbar4 from "@/components/headers/Topbar4";

export const metadata = {
  title: "Collection || CSPD Dammak",
  description: "Découvrez nos collections CSPD Dammak.",
};
export default function page() {
  return (
    <>

      <Header18 />
      <div className="tf-page-title">
        <div className="container-full">
          <div className="heading text-center">New Arrival</div>
          <p className="text-center text-2 text_black-2 mt_5">
            Shop through our latest selection of Fashion
          </p>
        </div>
      </div>
      <ShopDefault />
      <Footer1 />
    </>
  );
}
