"use client";

import { slidesData3 as staticSlides } from "@/data/categories";
import Image from "next/image";
import Link from "next/link";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import React, { useEffect, useState } from "react";

export default function Collections() {
  const [slides, setSlides] = useState(staticSlides);
  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const response = await fetch(`${STRAPI_URL}/api/categories?populate=*`);
        const data = await response.json();
        if (data && data.data && data.data.length > 0) {
          const fetchedSlides = data.data.map((item) => ({
            imgSrc: item.attributes?.image?.data?.attributes?.url 
                    ? (item.attributes.image.data.attributes.url.startsWith('http') 
                       ? item.attributes.image.data.attributes.url 
                       : `${STRAPI_URL}${item.attributes.image.data.attributes.url}`)
                    : "/images/slider/bg-electric-bike-1.jpg",
            alt: item.attributes?.name || "collection",
            subTitle: item.attributes?.subtitle || "Electric Bike",
            title: item.attributes?.name || "Perfect Electric Bike",
            description: item.attributes?.description || "The best electric bikes on the market.",
          }));
          setSlides(fetchedSlides);
        }
      } catch (error) {
        console.error("Erreur chargement collections depuis Strapi:", error);
      }
    };
    fetchCollections();
  }, [STRAPI_URL]);

  return (
    <section className="flat-spacing-18 feature-electric-bike">
      <Image
        className="lazyload"
        src="/images/slider/bg-electric-bike-1.jpg"
        alt="background-collection"
        width={1920}
        height={972}
      />
      <div className="container">
        <div className="flat-title wow fadeInUp" data-wow-delay="0s">
          <span className="title fw-6">Perfect Electric Bike</span>
        </div>
        <div className="wrap-carousel">
          <Swiper
            spaceBetween={30}
            breakpoints={{
              1024: { slidesPerView: 3 },
              568: { slidesPerView: 2 },
              0: { slidesPerView: 1 },
            }}
            modules={[Pagination]}
            pagination={{
              clickable: true,
              el: ".spdcolletion",
            }}
            dir="ltr"
            className="swiper tf-sw-testimonial"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div className="banner-gr-item text-center type-2 radius-20">
                  <Link href={`/shop-default`} className="img-style">
                    <Image
                      className="lazyload radius-20"
                      data-src={slide.imgSrc}
                      alt={slide.alt}
                      src={slide.imgSrc}
                      width={550}
                      height={483}
                    />
                  </Link>
                  <div className="content">
                    <p className="sub-title fw-7 mb_10 font-sora">
                      {slide.subTitle}
                    </p>
                    <div className="title mb_10 font-sora">
                      <Link href={`/shop-default`} className="link fw-6">
                        {slide.title}
                      </Link>
                    </div>
                    <p className="desc mb_10">{slide.description}</p>
                    <Link
                      href={`/shop-collection-list`}
                      className="tf-btn style-2 btn-fill radius-60 animate-hover-btn bg_primary border-0"
                    >
                      En savoir plus
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="sw-dots style-2 sw-pagination-testimonial justify-content-center spdcolletion" />
        </div>
      </div>
    </section>
  );
}
