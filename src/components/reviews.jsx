import React, { useState, useEffect } from "react";
import { useInView } from "../useInView";
export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ref, isVisible] = useInView(0.2);
  const contents = [
    {
      heading: "Medtronic",
      text: "We have used services team from Xurya for most of our stations,this is our stragetic step to continue to increase the number of solar panel usage for our stations,we are very satisfied number of solar panel usage for our stations,we are very satisfied with the services from Xurya.",
      button: "View case Study",
      name: "Jeniffer Kolobaly",
      position:"CTO EV Medtronic",
      img: "/images/solarparking.jpg",
    },
    {
      heading: "Telia Cygate",
      text: "Housing in the future really needs clean and reliable energy sources,Xurya really helps us to continue developing our renewable energy.",
      button: "View case Study",
      name: "Manahan Mana",
      position:"CTO Hyung Motor",
      img: "/images/solarhouse.jpg",
    },
    {
      heading: "Wind Power",
      text: "Be the one to use wind power for your industry Wind power for industry refers to the use of wind turbines to generate electricity that supports industrial operations, either directly on-site or indirectly through grid supply and power purchase agreements.",
      button: "View case Study",
      name: "Zulfiqar Ali Shah",
      position:"CEO Pakistan Travelogue",
      img: "/images/windindustry.jpg",
    },
  ];
  const duration = 6000;
  const activeContent = contents[activeIndex];
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % contents.length);
    }, duration);

    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <section className="reviews-sec sec-pd1" ref={ref}>
        <div className={`quality-heading ${isVisible ? "slide-show delay-0" : ''}`}>
          <h3>
            See how we solve problems,<span>right on target</span>
          </h3>
        </div>

        <div className="review-box">
          <div className="dynamic-content">
            <div className={`text-person ${isVisible ? "slide-show delay-1" : ''}`}>
              <div className="sub-text-person">
                <h3 className="dynamic-heading" s>
                  {activeContent.heading}
                </h3>
                <p>{activeContent.text}</p>
                <a className="btn-cls green pad">{activeContent.button}</a>
              </div>
              <p className="person-name">{activeContent.name}<span>{activeContent.position}</span></p>
            </div>
            <div className={`dynamic-img ${isVisible ? "slide-show delay-2" : ''}`}>
              <img src={activeContent.img} alt="{activeContent.heading}" />
            </div>
          </div>
        </div>

        <div className="progress-wrapper">
          {contents.map((item, i) => (
            <div key={i} className="progress-indicator">
              <div className="progress-container">
                {/* progress bar */}
                <div
                  className={`progress-bar ${
                    i === activeIndex ? "animate-progress active" 
                    : i < activeIndex ? "completed"
                    : ""
                  }`}
                  style={{
                    animationDuration: `${duration}ms`,
      
                  }}
                ></div>
              </div>
              {/* text label */}
              <p
                className={`progress-label ${
                  i === activeIndex
                    ? "text-green-600 font-bold"
                    : "text-gray-600"
                }`}
              >
                {item.heading}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
