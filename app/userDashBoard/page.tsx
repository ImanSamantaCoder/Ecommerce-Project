"use client";
import React, { useState,useEffect } from "react";
import { useProductContext } from "../context/ProductContext";
import { ToastContainer, toast,Bounce } from 'react-toastify';
import { useRouter } from 'next/navigation'
const Page = () => {
  const router = useRouter();
   
     const { data,setData,products } = useProductContext();
  
  useEffect(() => {
    // ✅ whenever this page mounts, reset data
    setData(products);
  }, [products, setData]);

  const [quantities, setQuantities] = useState({}); // quantity per product

  const handleQuantityChange = (productId, change) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max((prev[productId] || 1) + change, 1),
    }));
  };

  const handleAddToCart = async (productId) => {
    const quantity = quantities[productId] || 1;

    const res = await fetch("/api/addToCart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity }),
    });

    const data = await res.json();
    console.log("Cart response:", data);
    toast(data.message)
  };
  
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <div
        className="d-flex justify-content-center flex-wrap"
        style={{ position: "relative" }}
      >
        {data.map((product) => {
          const qty = quantities[product._id] || 1;
          return (
            <div
              className="card me-3 mb-5 p-2 card-hover"
              style={{ width: "18rem" }}
              key={product._id} onClick={()=>{router.push(`/product/${product._id}`)}}
            >
              <img
                src={product.imagesrc}
                className="card-img-top"
                alt={product.title}
                style={{ height: "200px" }}
              />
              <div
                className="d-flex flex-column text-center justify-content-end"
                style={{ height: "170px" }}
              >
                <h5 className="card-title">{product.title}</h5>
                <p>${product.price}</p>
                <div className="d-flex justify-content-between ">
                  <div className="d-flex align-items-center">
                    <button
                      className="btn btn-outline-secondary btn-sm rounded-circle"
                      style={{ width: "30px", height: "30px" }}
                      onClick={(e) => {e.stopPropagation(),handleQuantityChange(product._id, -1)}}
                    >
                      −
                    </button>

                    <span className="mx-3 fw-bold">{qty}</span>

                    <button
                      className="btn btn-outline-secondary btn-sm rounded-circle"
                      style={{ width: "30px", height: "30px" }}
                      onClick={(e) => {e.stopPropagation(),handleQuantityChange(product._id, 1)}}
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={(e) =>{e.stopPropagation(), handleAddToCart(product._id)}}
                    className="btn btn-primary"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Page;
