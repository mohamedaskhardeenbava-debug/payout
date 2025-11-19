import React, { useState } from "react";
import "./Navbar.css";


export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="payouti-navbar">
      
        <a className="navbar-brand d-flex align-items-center" href="/">
          <h2 className="payouti-logo">Payouti</h2>
        </a>

        

        <div >
          <ul className="list  ms-auto mb-2 mb-lg-0 align-items-lg-center">

            <li className="nav-item">
              <a className="nav-link payouti-link" href="#benefits">Benefits</a>
            </li>

            <li className="nav-item">
              <a className="nav-link payouti-link" href="#pricing">Pricing</a>
            </li>

            <li className="nav-item">
              <a className="nav-link payouti-link" href="#faq">FAQ's</a>
            </li>
          </ul>
        </div>

            <button className="book-started">
              <span className="book-default"><a href="">Book now</a></span>
              <span className="book-hover"><a href="">Book now</a></span>
            </button>

          
        
      
    </nav>
  );
}
