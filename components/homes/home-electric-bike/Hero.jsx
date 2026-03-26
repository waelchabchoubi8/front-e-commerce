"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function Hero() {
  const [heroData, setHeroData] = useState({
    subheading: "30% OFF ALL ORDERS",
    heading: "Discover Electric Elegance",
  });
  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const response = await fetch(`${STRAPI_URL}/api/hero?populate=*`);
        const data = await response.json();
        if (data && data.data) {
          setHeroData({
            subheading: data.data.attributes?.subheading || "30% OFF ALL ORDERS",
            heading: data.data.attributes?.heading || "Discover Electric Elegance",
          });
        }
      } catch (error) {
        console.error("Erreur chargement Hero depuis Strapi:", error);
      }
    };
    fetchHero();
  }, [STRAPI_URL]);

  return (
    <section className="tf-slideshow slider-effect-fade slider-video position-relative slider-electric-bike">
      <div className="wrap-slider d-flex">
        <video
          src="/images/video/electric-bike.mp4"
          autoPlay
          muted
          playsInline
          loop
        />
        <div className="box-content">
          <div className="container">
            <div className="card-box bg_dark-1 ms-auto text-center text-md-start">
              <p className="fade-item fade-item-1 text-white subheading d-block">
                {heroData.subheading}
              </p>
              <h3 className="fade-item fade-item-2 text-white heading font-sora">
                {heroData.heading}
              </h3>
              <div className="fade-item fade-item-3">
                <Link
                  href={`/shop-collection-list`}
                  className="mt-0 tf-btn btn-fill animate-hover-btn btn-xl radius-60 border bg_dark-1"
                >
                  <span>
                    Shop collection
                    <i className="icon icon-arrow-right" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
