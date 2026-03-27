"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Nav({ isArrow = true, textColor = "", Linkfs = "" }) {
  const pathname = usePathname();
  const [categories, setCategories] = useState([]);
  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${STRAPI_URL}/api/categories?populate=*`);
        const data = await res.json();
        if (data?.data?.length > 0) {
          setCategories(data.data);
        }
      } catch (err) {
        console.error("Nav: Erreur chargement catégories Strapi:", err);
      }
    };
    fetchCategories();
  }, [STRAPI_URL]);

  const isMenuActive = (path) => pathname === path ? "activeMenu" : "";

  // Group categories into columns of 3 for the mega menu
  const chunkSize = 3;
  const columns = [];
  for (let i = 0; i < categories.length; i += chunkSize) {
    columns.push(categories.slice(i, i + chunkSize));
  }

  return (
    <>
      {/* Home */}
      <li className="menu-item">
        <Link
          href="/"
          className={`item-link ${Linkfs} ${textColor} ${isMenuActive("/")}`}
        >
          Accueil
        </Link>
      </li>

      {/* Collection */}
      <li className="menu-item">
        <Link
          href="/collection"
          className={`item-link ${Linkfs} ${textColor} ${isMenuActive("/collection")}`}
        >
          Collection
        </Link>
      </li>

      {/* Catégories — Mega Menu (dynamic from Strapi) */}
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
              {categories.length > 0 ? (
                columns.map((col, colIdx) => (
                  <div className="col-lg-3" key={colIdx}>
                    <div className="mega-menu-item">
                      <div className="menu-heading">
                        {col[0]?.name?.split(" ")[0] || "Catégorie"}
                      </div>
                      <ul className="menu-list">
                        {col.map((cat, idx) => (
                          <li key={idx}>
                            <Link href="/category" className="menu-link-text link">
                              {cat.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))
              ) : (
                // Fallback while loading
                <div className="col-lg-12">
                  <p className="text-muted p-3">Chargement des catégories…</p>
                </div>
              )}

              {/* Promo image */}
              <div className="col-lg-3">
                <div className="collection-item hover-img">
                  <div className="collection-inner">
                    <Link href="/collection" className="collection-image img-style">
                      <Image
                        className="lazyload"
                        src="/images/collections/collection-1.jpg"
                        alt="Promo"
                        width={300}
                        height={350}
                      />
                    </Link>
                    <div className="collection-content">
                      <Link href="/category" className="tf-btn btn-line fs-12">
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
        >
          À propos de nous
        </Link>
      </li>
    </>
  );
}
