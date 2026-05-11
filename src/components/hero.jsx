import { useInView } from "../useInView";
export default function Hero() {
  const [ref, isVisible] = useInView(0.2);
  return (
    <>
      <section className="main-hero-sec ">
        <div className="hero-sec sec-pd1" ref={ref}>
          <div
            className={`heading-hero ${isVisible ? "slide-show delay-0" : ""}`}
          >
            <p>#1 Energy provider in the world</p>
            <h1>New Energy for the Future</h1>
            <div className="get-touch">
              <a>
                Get in Touch{" "}
                <span>
                  <i className="fa-solid fa-arrow-right tilted-arrow"></i>
                </span>
              </a>
              <a>
                Our services{" "}
                <span>
                  <i className="fa-solid fa-arrow-right tilted-arrow"></i>
                </span>
              </a>
            </div>
          </div>
          <div
            className={`small-hero-img ${
              isVisible ? "slide-show delay-1" : ""
            }`}
          >
            <div className="img-menu">
              <img src="/images/pexels-pixabay-33493.jpg"></img>
              <i className="fas fa-ellipsis-h"></i>
            </div>
            <div className="recent-project">
              <a>
                <i className="fa-solid fa-arrow-right tilted-arrow border"></i>
              </a>
              <h4>Discover Our Recent Project</h4>
            </div>
          </div>
          <div
            className={`bottom-mil ${isVisible ? "slide-show delay-2" : ""}`}
          >
            <div className="stats">
              <div>
                <h2>6 mil</h2>
                <p>The company's annual net income</p>
              </div>
              <div>
                <h2>315</h2>
                <p>Project's completed worldwide</p>
              </div>
              <div>
                <h2>120K</h2>
                <p>Employee's work in all parts of the world</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
