"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function About() {
  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";
  const [images, setImages] = useState({
    history: "/images/imgesCSPD/HISTORIQUE.png",
    mission1: "/images/imgesCSPD/mission1.png",
    mission2: "/images/imgesCSPD/mission2.png",
  });

  useEffect(() => {
    const fetchSiteImages = async () => {
      try {
        const res = await fetch(`${STRAPI_URL}/api/site-images?populate=*`);
        const data = await res.json();
        
        if (data?.data && data.data.length > 0) {
          const getImgUrl = (nomMatch) => {
            const found = data.data.find(item => {
              const name = item.nom || item.NOM || item.attributes?.nom || item.attributes?.NOM;
              return name === nomMatch;
            });
            if (!found) return null;
            
            const photoData = found.photo || found.PHOTO || found.attributes?.photo?.data?.attributes || found.attributes?.PHOTO?.data?.attributes;
            const imgUrl = photoData?.url;
            if (imgUrl) return imgUrl.startsWith('http') ? imgUrl : `${STRAPI_URL}${imgUrl}`;
            return null;
          };

          setImages(prev => ({
            history: getImgUrl("HISTORIQUE") || prev.history,
            mission1: getImgUrl("mission1") || prev.mission1,
            mission2: getImgUrl("mission2") || prev.mission2,
          }));
        }
      } catch (error) {
        console.error("Erreur de récupération depuis Strapi:", error);
      }
    };
    fetchSiteImages();
  }, [STRAPI_URL]);

  return (
    <>
      <section className="flat-spacing-23 flat-image-text-section">
        <div className="container">
          <div className="tf-grid-layout md-col-2 tf-img-with-text style-4">
            <div className="tf-image-wrap">
              <Image
                className="lazyload w-100"
                data-src={images.history}
                alt="collection-img"
                src={images.history}
                width={600}
                height={499}
              />
            </div>
            <div className="tf-content-wrap px-0 d-flex justify-content-center w-100">
              <div>
                <div className="text">
                  <p style={{ fontWeight: 600, fontSize: "1.1rem", marginBottom: "20px", color: "#222" }}>
                    Plus de 50 ans d’expertise
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "16px" }}>
                    <li style={{ lineHeight: "1.6" }}>
                      <strong style={{ color: "#e63030" }}>1967-1986 | L'Héritage :</strong> <br className="d-md-none" />
                      Fondé à Sfax par Mohamed Damak, CSPD s'impose par sa rigueur et sa passion du métier.
                    </li>
                    <li style={{ lineHeight: "1.6" }}>
                      <strong style={{ color: "#e63030" }}>1991-2007 | L'Ouverture :</strong> <br className="d-md-none" />
                      De grossiste à importateur agréé, nous forgeons des partenariats internationaux de confiance.
                    </li>
                    <li style={{ lineHeight: "1.6" }}>
                      <strong style={{ color: "#e63030" }}>2000 | La Pérennité :</strong> <br className="d-md-none" />
                      Un plan de succession garantit la transmission de nos valeurs d'excellence.
                    </li>
                    <li style={{ lineHeight: "1.6" }}>
                      <strong style={{ color: "#e63030" }}>2023-2025 | L'Innovation :</strong> <br className="d-md-none" />
                      Transformation digitale avec l'application Pneu-Mafamech et développement de nouvelles gammes.
                    </li>
                    <li style={{ lineHeight: "1.6" }}>
                      <strong style={{ color: "#e63030" }}>2026 | L'Expansion :</strong> <br className="d-md-none" />
                      Ouverture d'une nouvelle branche à Tunis pour une proximité renforcée avec nos clients.
                    </li>
                    <li style={{ lineHeight: "1.6" }}>
                      <strong style={{ color: "#e63030" }}>À suivre... | L'Avenir :</strong> <br className="d-md-none" />
                      Nous continuons d'innover pour anticiper vos besoins et redéfinir la mobilité de demain.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="flat-spacing-15">
        <div className="container">
          <div className="tf-grid-layout md-col-2 tf-img-with-text style-4">
            <div className="tf-content-wrap px-0 d-flex justify-content-center w-100">
              <div>
                <div className="heading">Notre mission</div>
                <div className="text">
                  Notre mission est de fournir des pneus de qualité, accessibles et performants <br className="d-xl-block d-none" />
                  pour répondre aux besoins des particuliers et des professionnels. <br className="d-xl-block d-none" />
                  Nous mettons l’accent sur la sécurité, la fiabilité et la satisfaction client <br className="d-xl-block d-none" />
                  afin de garantir une expérience simple, rapide et efficace. <br className="d-xl-block d-none" />
                  Chaque jour, nous nous engageons à vous offrir le meilleur service au meilleur prix.
                </div>
              </div>
            </div>
            <div className="grid-img-group">
              <div className="tf-image-wrap box-img item-1">
                <div className="img-style">
                  <Image
                    className="lazyload"
                    src={images.mission1}
                    data-=""
                    alt="img-slider"
                    width={337}
                    height={388}
                  />
                </div>
              </div>
              <div className="tf-image-wrap box-img item-2">
                <div className="img-style">
                  <Image
                    className="lazyload"
                    src={images.mission2}
                    data-=""
                    alt="img-slider"
                    width={400}
                    height={438}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
