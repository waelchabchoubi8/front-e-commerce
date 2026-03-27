import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="tf-slideshow about-us-page position-relative">
      <div className="banner-wrapper" style={{ position: "relative" }}>
        <Image
          className="lazyload"
          src="/images/imgesCSPD/home.png"
          alt="image-collection"
          width={2000}
          height={1262}
          
        />

        {/* Text block fixed at the BOTTOM of the image */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 60%, transparent 100%)",
            padding: "60px 5% 36px",
            textAlign: "center",
          }}
        >
          {/* Main headline */}
          <h1 style={{
            color: "#afadadff",
            fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: 4,
            textShadow: "0 2px 18px rgba(0,0,0,0.5)",
          }}>
            Depuis 1967, l'assurance d'une mobilité maîtrisée.{" "}
           
          </h1>

          
        </div>
      </div>
    </section>
  );
}
