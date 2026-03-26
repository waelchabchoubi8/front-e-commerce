"use client";
import { brandData as staticBrands } from "@/data/brands";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { Pagination } from "swiper/modules";

export default function Brands() {
  const [brands, setBrands] = useState(staticBrands);
  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await fetch(`${STRAPI_URL}/api/collections?populate=*`);
        const data = await response.json();
        if (data && data.data && data.data.length > 0) {
          const fetchedBrands = data.data.map((item) => ({
            src: item.attributes?.logo?.data?.attributes?.url 
                 ? (item.attributes.logo.data.attributes.url.startsWith('http') 
                    ? item.attributes.logo.data.attributes.url 
                    : `${STRAPI_URL}${item.attributes.logo.data.attributes.url}`)
                 : "/images/brand/default.png",
            alt: item.attributes?.name || "brand",
            width: 160,
            height: 28,
          }));
          setBrands(fetchedBrands);
        }
      } catch (error) {
        console.error("Erreur chargement marques depuis Strapi:", error);
      }
    };
    fetchBrands();
  }, [STRAPI_URL]);

  return (
    <section className="flat-spacing-1 wow fadeIn">
      <div className="container">
        <div className="wrap-carousel wrap-brand wrap-brand-v2">
          <Swiper
            dir="ltr"
            className="swiper tf-sw-brand border-0"
            loop={false}
            autoplay={false}
            spaceBetween={0}
            slidesPerView={6}
            breakpoints={{
              1024: { slidesPerView: 6, spaceBetween: 0 },
              640: { slidesPerView: 3, spaceBetween: 0 },
              0: { slidesPerView: 2, spaceBetween: 0 },
            }}
            modules={[Pagination]}
            pagination={{ clickable: true, el: ".spd112" }}
          >
            {brands.map((brand, index) => (
              <SwiperSlide key={index}>
                <div className="brand-item-v2">
                  <Image
                    className="lazyload"
                    data-src={brand.src}
                    alt={brand.alt}
                    src={brand.src}
                    width={brand.width}
                    height={brand.height}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="sw-dots style-2 sw-pagination-brand justify-content-center spd112" />
        </div>
      </div>
    </section>
  );
}
