"use client";
import Link from "next/link";
import React from "react";
import Image from "next/image";
import { categoryMenu } from "@/data/menu";
import { usePathname } from "next/navigation";

export default function Nav({ isArrow = true, textColor = "", Linkfs = "" }) {
  const pathname = usePathname();

  const isMenuActive = (path) => {
    return pathname === path ? "activeMenu" : "";
  };

  return (
    <>
      {/* Home */}
      <li className="menu-item">
        <Link
          href="/"
          className={`item-link ${Linkfs} ${textColor} ${isMenuActive("/")}`}
          onClick={() => console.log("Navigation vers : Accueil (/)")}
        >
          Accueil
        </Link>
      </li>

      {/* Collection */}
      <li className="menu-item">
        <Link
          href="/collection"
          className={`item-link ${Linkfs} ${textColor} ${isMenuActive("/collection")}`}
          onClick={() => console.log("Navigation vers : Collection (/collection)")}
        >
          Collection
        </Link>
      </li>

      {/* Catégorie (Mega Menu) */}
      <li className="menu-item">
        <a
          href="#"
          className={`item-link ${Linkfs} ${textColor} ${pathname.includes("/category") ? "activeMenu" : ""}`}
        >
          Catégories
          {isArrow ? <i className="icon icon-arrow-down" /> : ""}
        </a>
        <div className="sub-menu mega-menu">
          <div className="container">
            <div className="row">
              {categoryMenu.map((menu, index) => (
                <div className="col-lg-3" key={index}>
                  <div className="mega-menu-item">
                    <div className="menu-heading">{menu.heading}</div>
                    <ul className="menu-list">
                      {menu.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <Link
                            href={link.href}
                            onClick={() => console.log(`Navigation vers catégorie : ${link.text} (${link.href})`)}
                            className="menu-link-text link"
                          >
                            {link.text}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}

              {/* Image promotionnelle dans le méga menu */}
              <div className="col-lg-3">
                <div className="collection-item hover-img">
                  <div className="collection-inner">
                    <Link href="/shop-default" className="collection-image img-style">
                      <Image
                        className="lazyload"
                        src="/images/collections/collection-1.jpg"
                        alt="Promo"
                        width="300"
                        height="350"
                      />
                    </Link>
                    <div className="collection-content">
                      <Link href="/shop-default" className="tf-btn btn-line fs-12">
                        VOIR TOUT
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </li>

      {/* À propos de nous */}
      <li className="menu-item">
        <Link
          href="/about-us"
          className={`item-link ${Linkfs} ${textColor} ${isMenuActive("/about-us")}`}
          onClick={() => console.log("Navigation vers : À propos (/about-us)")}
        >
          À propos de nous
        </Link>
      </li>
    </>
  );
}
