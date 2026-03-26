import Footer1 from "@/components/footers/Footer1";
import Header18 from "@/components/headers/Header18";
import DashboardNav from "@/components/othersPages/dashboard/DashboardNav";
import AccountEdit from "@/components/othersPages/dashboard/AccountEdit";
import React from "react";

export const metadata = {
  title: "Détails du Compte || CSPD Electric Bike",
  description: "Modifiez vos détails de compte CSPD Electric Bike",
};

export default function page() {
  return (
    <>
      <Header18 />
      <div className="tf-page-title">
        <div className="container-full">
          <div className="heading text-center">Détails du Compte</div>
        </div>
      </div>
      <section className="flat-spacing-11">
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <DashboardNav />
            </div>
            <div className="col-lg-9">
              <AccountEdit />
            </div>
          </div>
        </div>
      </section>
      <Footer1 />
    </>
  );
}
