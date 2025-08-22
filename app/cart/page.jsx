"use client";
import React, { useState, useEffect } from "react";

const Page = () => {
  const [cartData, setCartData] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const res = await fetch("/api/getCartItems", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch cart items");
        }

        const data = await res.json();
        setCartData(data.cart);
      } catch (error) {
        console.error("Error fetching cart items:", error);
      }
    };

    fetchCartItems();
  }, []);

  // Calculate total whenever cartData changes
  useEffect(() => {
    if (cartData.length > 0) {
      const total = cartData.reduce(
        (acc, item) => acc + Number(item.product.price) * item.quantity,
        0
      );
      setTotalPrice(total);
    } else {
      setTotalPrice(0);
    }
  }, [cartData]);

  // Delete all cart items
  const handleDelete = async () => {
    try {
      const res = await fetch("/api/deleteCartItems", {
        method: "DELETE",
      });
      if (res.ok) {
        setCartData([]); // ✅ Clear state so UI updates immediately
      }
    } catch (err) {
      console.error("Error deleting cart items:", err);
    }
  };
  const handleDeleteItem = async (productId) => {
  try {
    const res = await fetch(`/api/deleteCartItems/${productId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      // remove item locally from state so UI updates immediately
      setCartData(prev => prev.filter(item => item.product._id !== productId));
    } else {
      console.error("Failed to delete item:", await res.json());
    }
  } catch (err) {
    console.error("Error deleting cart item:", err);
  }
};

  return (
    <div>
     

      <div className="text-center d-flex flex-column justify-content-center align-content-center align-items-center">
        {cartData.map((cartProduct) => (
          <div key={cartProduct._id} className="w-100 mb-5">
            {/* Product row */}
            <div
              className="d-flex flex-row justify-content-between border"
              style={{ border: "0.1px solid grey" }}
            >
              {/* Image & Dropdown */}
              <div
                className="d-flex flex-column justify-content-center align-items-center"
                style={{ width: "45%" }}
              >
                <img
                  src={cartProduct.product.imagesrc}
                  alt={cartProduct.product.title}
                  style={{
                    maxHeight: "200px",
                    width: "200px",
                    objectFit: "contain",
                  }}
                />

                {/* Dropdown */}
                <div className="btn-group mt-5 mb-5">
                  <button
                    type="button"
                    className="btn btn-danger dropdown-toggle"
                    data-bs-toggle="dropdown"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    {cartProduct.quantity}
                  </button>
                  <div className="dropdown-menu">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <a key={num} className="dropdown-item" href="#">
                        {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div
                className="fs-4 d-flex flex-column align-items-center"
                style={{ width: "45%" }}
              >
                <p className="fw-bold">{cartProduct.product.title}</p>
                <div className="fw-bold">₹{cartProduct.product.price}</div>
              </div>
            </div>

            {/* Example Bootstrap Row */}
           
              <div className="d-flex justify-content-between align-items-center mt-5" style={{width:"100%"}} >
                <div className="first" style={{marginLeft:"20%"}}>
                  <button className="btn btn-danger m" onClick={()=>{handleDeleteItem(cartProduct.productId)}}>Remove Item</button>
                </div>
                <div className="second" style={{marginRight:"20%"}}>
                  <button className="btn btn-warning">Buy Now</button>
                </div>
              </div>
            </div>
          
        ))}
      </div>
      <div className="d-flex justify-content-center align-items-center mt-5" style={{ width: "100%" }}><button className="btn btn-danger mb-4" onClick={handleDelete}>
        Delete All Items
      </button></div>
       

      {/* Total Price Row */}
      <div className="d-flex justify-content-center align-items-center mt-5" style={{ width: "100%" }}>
        <div className="card" style={{ width: "18rem" }}>
          <h5 className="card-title">Total Price: ₹{totalPrice}</h5>
          <div className="card-body">
            <a href="#" className="btn btn-warning">
              Order Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
