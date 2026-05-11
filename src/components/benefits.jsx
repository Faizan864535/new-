import React, { useState, useEffect } from "react";
import { useInView } from "../useInView";
export default function Benefits() {
  const [ref, isVisible] = useInView(0.2);
  return (
    <>
      <section className="benefit-sec sec-pd1" ref={ref}>
        <div className={`quality-heading ${isVisible ? "slide-show delay-0" : ''}`}>
          <h3>
            We offer quality, <span>with the best materials and service</span>
          </h3>
        </div>
        <div className={`multi-layer-divs ${isVisible ? "slide-show delay-1" : ''}`}>
          <div className="sub-layer-div">
            <div><i className="fa-solid fa-bars"></i></div>
            <h3>Layered security</h3>
            <p>
              With Layered security,we ensure the safety of every until we
              provide
            </p>
          </div>
          <div className="sub-layer-div">
            <div><i className="fa-solid fa-check-circle"></i></div>
            <h3>Quality control of each part</h3>
            <p>Every unit you send is checked carefully for every detail</p>
          </div>

           <div className="sub-layer-div">
            <div><i className="fa-solid fa-comments"></i></div>
            <h3>Reliable customer service</h3>
            <p>Our customer service is available 24 hours a week,with qualified people</p>
          </div>
          
          <div className="sub-layer-div">
             <div><i className="fa-solid fa-book"></i></div>
            <h3>Maintenance maual book</h3>
            <p>
              We provide a guidebook,we ensure that can be used to ensure maximum care        
            </p>
          </div>
          <div className="sub-layer-div">
            <div><i className="fa-solid fa-cube"></i></div>
            <h3>Delivered safely</h3>
            <p>Every unit we send arrives safely and quickly,without any obstacles and drama</p>
          </div>

           <div className="sub-layer-div">
            <div><i className="fa-solid fa-robot"></i></div>
            <h3>Based on artificial intelligence</h3>
            <p>You can and view each unit from your phone,its very easy to use</p>
          </div>
          
        </div>
      </section>
    </>
  );
}
