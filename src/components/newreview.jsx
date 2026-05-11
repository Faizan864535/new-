import { useState, useEffect } from "react";
const [activeIndex, setActiveIndex] = useState(0);
const contents = [
  {
    heading: "Medtronic",
    text: "We have used services team from Xurya for most of our stations,this is our stragetic step to continue to increase the number of solar panel usage for our stations,we are very satisfied number of solar panel usage for our stations,we are very satisfied with the services from Xurya.",
    button: "View case Study",
    name: "Jeniffer Kolobaly CTO EV Medtronic",
    img: "/images/solarparking.jpg",
    progressLabel: "Electric car charging station",
  },
  {
    heading: "Telia Cygate",
    text: "Housing in the future really needs clean and reliable energy sources,Xurya really helps us to continue developing our renewable energy.",
    button: "View case Study",
    name: "Manahan Mana CTO Hyung Motor",
    img: "/images/solarhouse.jpg",
    progressLabel: "Residential solar panels",
  },
  {
    heading: "Wind Power",
    text: "Be the one to use wind power for your industry Wind power for industry refers to the use of wind turbines to generate electricity that supports industrial operations, either directly on-site or indirectly through grid supply and power purchase agreements.",
    button: "View case Study",
    name: "John Doe",
    img: "/images/windindustry.jpg",
    progressLabel: "Wind power for industry",
  },
];
const duration = 4000;
const activeContent = contents[activeIndex];

export default function NewReview() {
  return (
    <>
      <section>
        <div className="progress-wrapper">
          {contents.map((item, i) => {
            <div className="progress-indicator" key={i}>
              <div className="progress-container">
                <div
                  className={`progress-bar ${
                    i === activeIndex ? "animation-progress" : ""
                  }`}
                  style={{
                    animationDirection: `${duration}ms`,
                    width:
                      i < activeIndex
                        ? "100%"
                        : i === activeIndex
                        ? "0%"
                        : "0%",

                    backgroundColor:
                      i === activeIndex
                        ? "darkgreen"
                        : i < activeIndex
                        ? "lightgreen"
                        : "lightgray",
                  }}
                ></div>
              </div>

              <p
                className={`progress-label ${
                  i === activeIndex ? "font-green bold-green" : "font-green"
                }`}
              >
                {activeContent.progressLabel}
              </p>
            </div>;
          })}
        </div>
      </section>
    </>
  );
}
