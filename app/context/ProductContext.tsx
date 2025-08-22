"use client";
import React from "react"
import axios from "axios"
import {createContext,useContext,useEffect,useState} from "react"
const ProductContext = createContext(null);
const API_BASE_URL = "http://localhost:3000/api"
export const ProductProvider = ({children})=>{
     const [products,setProducts] = useState([]);
     const [data,setData] = useState([]);
     const [cart,setCart] = useState([]);
     const fetchAllProducts = async ()=>{
          const api = await axios.get(`${API_BASE_URL}/products`);
          setProducts(api.data);
          setData(api.data);
     }
     useEffect(() => {
//     getCartItems();
    fetchAllProducts();
  }, []);
  return (
    <ProductContext.Provider value={{ products, data, setData }}>
      {children}
      {/* {console.log(products)} */}
      {/* {console.log("my data:", data)} */}
    </ProductContext.Provider>
  );
}
export default ProductContext;
export const useProductContext = () => useContext(ProductContext);