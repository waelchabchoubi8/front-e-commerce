"use client";
import Image from "next/image";
import { testimonials16, thumbImages } from "@/data/testimonials";
import React, { useState, useEffect } from "react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Testimonials() {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  
  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";
  const [dynamicThumbs, setDynamicThumbs] = useState(thumbImages);
  const [dynamicTestimonials, setDynamicTestimonials] = useState(testimonials16);

  useEffect(() => {
    const fetchSiteImages = async () => {
      try {
        const res = await fetch(`${STRAPI_URL}/api/site-images?populate=*`);
        const data = await res.json();
        
        if (data?.data && data.data.length > 0) {
          // Filtrer uniquement les images dont le nom contient "avisClient"
          const avisImages = data.data.filter(item => {
              const name = item.nom || item.NOM || item.attributes?.nom || item.attributes?.NOM || "";
              return name.toLowerCase().includes("avisclient");
          });

          // Extraire dynamiquement les URLs des images
          const fetchedImages = avisImages.map((item) => {
            // Supporte à la fois Strapi v4 et Strapi v5
            const photoData = item.photo || item.PHOTO || item.attributes?.photo?.data?.attributes || item.attributes?.PHOTO?.data?.attributes;
            const imgUrl = photoData?.url;
            
            if (imgUrl) {
                return imgUrl.startsWith('http') ? imgUrl : `${STRAPI_URL}${imgUrl}`;
            }

            return "/images/imgesCSPD/avisClient.png";
          });

          // S'il n'y a pas d'images trouvées avec le nom 'avisClient', on évite de casser le carrousel
          if (fetchedImages.length > 0) {
            // Crée les miniatures basées sur les données récupérées
            const newThumbs = fetchedImages.map((url, i) => ({
              imgSrc: url,
              alt: `site-image-${i}`,
              width: 750,
              height: 851,
            }));
            
            setDynamicThumbs(newThumbs);

            // Lier ces images aux témoignages statiques
            // S'il y a plus d'images que de témoignages statiques, on réutilise le dernier texte
            const newTestimonials = newThumbs.map((thumb, i) => {
               const baseTesti = testimonials16[i] || testimonials16[testimonials16.length - 1];
               return {
                 ...baseTesti,
                 authorImg: thumb.imgSrc
               };
            });
            
            setDynamicTestimonials(newTestimonials);
          }
        }
      } catch (error) {
        console.error("Erreur de récupération depuis Strapi:", error);
      }
    };
    fetchSiteImages();
  }, [STRAPI_URL]);

  return (
    <section className="flat-testimonial-v2 flat-spacing-24">
      <div className="container">
        <div className="wrapper-thumbs-testimonial-v2 flat-thumbs-testimonial">
          <div className="box-left">
            <Swiper
              dir="ltr"
              spaceBetween={40} // Swiper data-space-lg
              breakpoints={{
                768: { spaceBetween: 30 }, // Swiper data-space-md equivalent
              }}
              slidesPerView={1}
              className="swiper tf-sw-tes-2"
              thumbs={{ swiper: thumbsSwiper }}
              modules={[Thumbs, Navigation, Pagination]}
              navigation={{
                prevEl: ".snbp305",
                nextEl: ".snbn305",
              }}
              pagination={{ clickable: true, el: ".spd305" }}
            >
              {dynamicTestimonials.map((testimonial, index) => (
                <SwiperSlide key={index}>
                  <div className="testimonial-item lg lg-2">
                    <h4 className="mb_40">Avis de nos clients</h4>
                    <div className="icon">
                      <Image
                        src={testimonial.quoteSrc}
                        alt="Quote"
                        width={37}
                        height={25}
                      />
                    </div>
                    <div className="rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <i key={i} className="icon-start" />
                      ))}
                    </div>
                    <p className="text">{testimonial.text}</p>
                    <div className="author box-author">
                      <div className="box-img d-md-none rounded-0">
                        <Image
                          src={testimonial.authorImg}
                          alt="Author"
                          width={750}
                          height={851}
                        />
                      </div>
                      <div className="content">
                        <div className="name">{testimonial.authorName}</div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="d-md-flex d-none box-sw-navigation">
              <div className="nav-sw nav-next-slider nav-next-tes-2 snbp305">
                <span className="icon icon-arrow-left" />
              </div>
              <div className="nav-sw nav-prev-slider nav-prev-tes-2 snbn305">
                <span className="icon icon-arrow-right" />
              </div>
            </div>
            <div className="d-md-none sw-dots style-2 sw-pagination-tes-2 spd305" />
          </div>
          <div className="box-right">
            <Swiper
              dir="ltr"
              spaceBetween={30} // Corresponds to data-space
              slidesPerView={1}
              pagination={{ clickable: true, clickable: true }}
              className="swiper tf-thumb-tes"
              onSwiper={setThumbsSwiper}
              modules={[Thumbs]}
            >
              {dynamicThumbs.map((image, index) => (
                <SwiperSlide key={index}>
                  <div className="img-sw-thumb">
                    <Image
                      src={image.imgSrc}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="lazyload img-product"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
