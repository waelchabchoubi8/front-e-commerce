import Footer1 from "@/components/footers/Footer1";
import Header18 from "@/components/headers/Header18";
import Image from "next/image";
import Link from "next/link";
import React from "react";
export const metadata = {
  title: "Page non trouvée || CSPD Dammak",
  description: "Désolé, la page que vous recherchez est introuvable sur le site de CSPD Dammak.",
};
export default function notFound() {
  return (
    <>
      <Header18 />
      <section className="page-404-wrap">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="image">
                <Image
                  alt="image"
                  src="/images/item/404.svg"
                  width="394"
                  height="319"
                />
              </div>
              <div className="title">Oups... ce lien est rompu.</div>
              <p>
                Désolé pour ce désagrément. Retournez à notre page d'accueil pour
                consulter nos dernières collections.
              </p>
              <Link
                href="/"
                className="tf-btn btn-sm radius-3 btn-fill btn-icon animate-hover-btn"
              >
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer1 />
    </>
  );
}
