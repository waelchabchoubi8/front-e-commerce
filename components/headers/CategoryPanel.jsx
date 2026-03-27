"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const DEFAULT_IMG = "/images/shop/cate/cate1.jpg";

export default function CategoryPanel() {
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
        console.error("Erreur chargement catégories:", err);
      }
    };
    fetchCategories();
  }, [STRAPI_URL]);

  const getImageSrc = (item) => {
    const url = item.image?.url;
    if (!url) return DEFAULT_IMG;
    return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
  };

  return (
    <div className="list-categories-inner toolbar-shop-mobile">
      <ul className="nav-ul-mb" id="wrapper-menu-navigation">
        {categories.length > 0
          ? categories.map((cat, index) => (
              <li className="nav-mb-item" key={cat.id ?? index}>
                <Link
                  href={`/shop-default`}
                  className="tf-category-link mb-menu-link"
                >
                  <div className="image">
                    <Image
                      alt={cat.name || "categorie"}
                      src={getImageSrc(cat)}
                      width={40}
                      height={48}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <span className="link">{cat.name}</span>
                </Link>
              </li>
            ))
          : /* Fallback skeleton while loading */
            ["Chargement..."].map((_, i) => (
              <li className="nav-mb-item" key={i}>
                <span className="tf-category-link mb-menu-link">
                  <div className="image" style={{ width: 40, height: 48, background: "#eee", borderRadius: 4 }} />
                  <span className="link" style={{ color: "#ccc" }}>…</span>
                </span>
              </li>
            ))}
      </ul>
      <div className="categories-bottom">
        <Link href={`/category`} className="tf-btn btn-line collection-other-link">
          <span>Voir toutes les catégories</span>
          <i className="icon icon-arrow1-top-left" />
        </Link>
      </div>
    </div>
  );
}
