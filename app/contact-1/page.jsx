import Footer1 from "@/components/footers/Footer1";
import Header18 from "@/components/headers/Header18";
// import Topbar4 from "@/components/headers/Topbar4";
import React from "react";

export const metadata = {
  title: "Contact || CSPD Dammak",
  description: "Contactez CSPD Dammak pour vos besoins en pneumatiques et mobilité électrique.",
};

export default function page() {
  return (
    <>
{/* <Topbar4 /> */}
      <Header18 />
      <div className="tf-page-title style-2">
        <div className="container-full">
          <div className="heading text-center">Contactez-nous</div>
        </div>
      </div>
      <section className="flat-spacing-21">
        <div className="container">
          <div className="tf-grid-layout gap30 lg-col-2">
            <div className="tf-content-left">
              <h5 className="mb_20">Nos Coordonnées</h5>
              <div className="mb_20">
                <p className="mb_15">
                  <strong>Adresse :</strong> Rue Sidi Salem, Route de Gabès, 0.5 Sfax, Tunisie
                </p>
                <p className="mb_15">
                  <strong>Tél :</strong> +216 70 160 881 | +216 74 467 467
                </p>
                <p className="mb_15">
                  <strong>Fax :</strong> +216 74 210 004
                </p>
                <p className="mb_15">
                  <strong>Email :</strong> <a href="mailto:commercial.sfax@cspddammak.com">commercial.sfax@cspddammak.com</a>
                </p>
                <h6 className="mt_30 mb_10">Assistance WhatsApp</h6>
                <p className="mb_15">
                  Service Commercial : <a href="https://wa.me/21658448859">+216 58 448 859</a> |{" "}
                  <a href="https://wa.me/21658448860">+216 58 448 860</a>
                </p>
                <h6 className="mt_30 mb_10">Horaires d'ouverture</h6>
                <p className="mb_15">
                  Lundi - Vendredi : 08:00 – 17:30 <br />
                  Samedi : 08:00 – 13:00 <br />
                  Dimanche : Fermé
                </p>
              </div>
              <ul className="tf-social-icon d-flex gap-20 style-default">
                <li><a href="#" className="box-icon w_34 round social-facebook social-line"><i className="icon fs-14 icon-fb"></i></a></li>
              </ul>
            </div>
            <div className="tf-content-right">
              <h5 className="mb_20">Envoyez-nous un message</h5>
              <form className="form-contact" id="contactform" action="#" method="post">
                <div className="d-flex gap-15 mb_15">
                  <fieldset className="w-100">
                    <input type="text" name="name" id="name" required placeholder="Votre Nom *" />
                  </fieldset>
                  <fieldset className="w-100">
                    <input type="email" name="email" id="email" required placeholder="Votre Email *" />
                  </fieldset>
                </div>
                <div className="mb_15">
                  <textarea placeholder="Votre Message" name="message" id="message" required cols="30" rows="10"></textarea>
                </div>
                <div className="send-wrap">
                  <button type="button" className="tf-btn w-100 radius-3 btn-fill animate-hover-btn justify-content-center">
                    Envoyer le message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer1 />
    </>
  );
}
