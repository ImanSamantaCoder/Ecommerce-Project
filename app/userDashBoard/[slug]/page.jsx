"use client";
import React, { useEffect } from "react";
import UserDashboard from "../../userDashBoard/page";
import { useProductContext } from "../../context/ProductContext";

export default function Page({ params }) {
  const { slug } = params;
  const { products, data, setData } = useProductContext();

  useEffect(() => {
    if (slug && products?.length > 0) {
      const items = products.filter((p) =>
        p.title.toLowerCase().includes(slug.toLowerCase())
      );
      setData(items);
    }

    // ✅ reset data when leaving the search page
    return () => {
      setData(products);
    };
  }, [slug, products, setData]);

  return <UserDashboard data={data} />;
}
