import React from "react";
import Image from "next/image";
export default function About() {
  return (
    <>
      <section className="flat-spacing-23 flat-image-text-section">
        <div className="container">
          <div className="tf-grid-layout md-col-2 tf-img-with-text style-4">
            <div className="tf-image-wrap">
              <Image
                className="lazyload w-100"
                data-src="/images/collections/collection-69.jpg"
                alt="collection-img"
                src="/images/collections/collection-69.jpg"
                width={600}
                height={499}
              />
            </div>
            <div className="tf-content-wrap px-0 d-flex justify-content-center w-100">
              <div>
                <div className="heading">Établi en 1967</div>
                <div className="text">
                  Plus de 50 ans d’expertise <br className="d-xl-block d-none" />
                  Depuis sa création à Sfax, CSPD Dammak s’est imposée comme une référence dans le secteur. <br className="d-xl-block d-none" />
                  Grâce à un savoir-faire solide et des partenariats durables, nous avons su évoluer avec le marché. <br className="d-xl-block d-none" />
                  Aujourd’hui, nous continuons d’innover pour offrir des solutions modernes et efficaces, <br className="d-xl-block d-none" />
                  adaptées aux besoins des particuliers comme des professionnels.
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
                    src="/images/collections/collection-71.jpg"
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
                    src="/images/collections/collection-70.jpg"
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
