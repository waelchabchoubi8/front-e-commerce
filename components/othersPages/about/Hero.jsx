import React from "react";
import Image from "next/image";
export default function Hero() {
  return (
    <section className="tf-slideshow about-us-page position-relative">
      <div className="banner-wrapper">
        <Image
          className="lazyload"
          src="/images/imgesCSPD/home.png"
          alt="image-collection"
          width={2000}
          height={1262}
        />
        <div className="box-content text-center">
          <div className="container">
            <div className="text text-white">
              Depuis 1967, CSPD Dammak vous accompagne <br className="d-xl-block d-none" />
              dans toutes vos mobilités.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
