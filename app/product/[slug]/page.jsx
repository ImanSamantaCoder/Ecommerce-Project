"use client"
import React,{useState,useEffect} from 'react'
import { useParams } from 'next/navigation'
const page = () => {
   const params = useParams();
   const [data,setData] = useState([]);
   const productId=params.slug;
   console.log(productId);
   useEffect(() => {
  const fetchProduct = async () => {
    console.log("lets");
    const res = await fetch(`/api/products/${productId}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    const particularProduct = await res.json();
    console.log("particular product data:", particularProduct);
    setData(particularProduct)
  };

  fetchProduct(); // 👈 CALL it
}, [productId]);

  return (
    <div className="container-fluid" style={{background: "linear-gradient(135deg, #000000 0%, #ff007f 100%)"}}>
      <div className="row d-flex p-2 flex-wrap p-2">
        <div className="card product-details-col align-items-center " style={{border:"none",background: "linear-gradient(135deg, #000000 0%, #ff007f 100%)"}}>
          <div class="card-body d-flex justify-content-center align-items-center">
          <img src={data.imagesrc}  alt="Centered Image" style={{objectFit:"contain", height: "100%", width: "100%"}}/>
  </div>
        </div>
        <div className="card product-details-col" style={{border:"none",background: "linear-gradient(135deg, #000000 0%, #ff007f 100%)"}}>
          <div className="card-title text-center">
            <h1 className="text-white">{data.title}</h1>
          </div>
          <p className='card-text text-white'>
            description:{data.description}</p>
          <p className='card-text text-white'>
            Price:₹{data.price}</p>
            <div className="p-5 d-flex justify-content-around" >
                <button className="btn btn-success">Order Now</button>
                <button className="btn btn-primary">AddTo Cart</button>
            </div>
          
        </div>
      </div>
    </div>
  )
}

export default page
