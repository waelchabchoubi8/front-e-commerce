"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Hero() {
  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";
  const [heroImg, setHeroImg] = useState("/images/imgesCSPD/home.png");

  useEffect(() => {
    const fetchSiteImages = async () => {
      try {
        const res = await fetch(`${STRAPI_URL}/api/site-images?populate=*`);
        const data = await res.json();
        
        if (data?.data && data.data.length > 0) {
          const found = data.data.find(item => {
            const name = item.nom || item.NOM || item.attributes?.nom || item.attributes?.NOM || "";
            // Accepte à la fois "homeApropos" et "homeApropos.png"
            return name.includes("homeApropos");
          });

          if (found) {
            const photoData = found.photo || found.PHOTO || found.attributes?.photo?.data?.attributes || found.attributes?.PHOTO?.data?.attributes;
            const imgUrl = photoData?.url;
            if (imgUrl) {
              setHeroImg(imgUrl.startsWith('http') ? imgUrl : `${STRAPI_URL}${imgUrl}`);
            }
          }
        }
      } catch (error) {
        console.error("Erreur de récupération depuis Strapi:", error);
      }
    };
    fetchSiteImages();
  }, [STRAPI_URL]);

  return (
    <section className="tf-slideshow about-us-page position-relative">
      <div className="banner-wrapper" style={{ position: "relative" }}>
        <Image
          className="lazyload"
          src={heroImg}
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
