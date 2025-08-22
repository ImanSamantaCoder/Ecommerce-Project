"use client";
import React,{useState} from "react";
import { usePathname,useRouter } from "next/navigation";
export default function Navbar() {
  const [searchTerm,setSearchTerm] = useState("")
  const router = useRouter();
  const handleSubmit = (e)=>{
     e.preventDefault();
     router.push(`/userDashBoard/${searchTerm}`)
     setSearchTerm("")
  }
  console.log(searchTerm);
  return (
   
    <nav className="navbar  justify-content-between navstyle sticky-top mb-3 text-white" style={{backgroundColor:"white"}}>
      <div>
         <a className="navbar-brand" href="#">
        StoreOfIman
      </a>
      </div>
      

      {/* Right Section */}
     
        {/* Search Form */}
        <div className="d-flex justify-content-between searchForm">
           <form className="form-inline d-flex align-items-center formBar" onSubmit={handleSubmit}>
          <input
            className="form-control mr-sm-2"
            type="search"
            placeholder="Search"
            aria-label="Search"
            onChange={(e)=>{setSearchTerm(e.target.value)}}
          />
          <button
            className="btn btn-warning my-2 my-sm-0"
            type="submit"
          >
            Search
          </button>
        </form>
        <div className="offcanvas offcanvas-end " tabIndex="-1" id="offcanvasDarkNavbar" aria-labelledby="offcanvasDarkNavbarLabel" style={{height:"500px",width:"35%"}}>
           <a href="/cart" className="btn btn-outline-primary">
          🛒 Cart
        </a>

        {/* Profile Link */}
        <a href="#profile" className="btn btn-outline-secondary">
          👤 Profile
        </a>
        </div>
       
       
        {/* Cart Link */}
       
        <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasDarkNavbar" aria-controls="offcanvasDarkNavbar" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
     </div>
    </nav>
  );
}


