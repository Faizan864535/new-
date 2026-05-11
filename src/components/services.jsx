import { useInView } from "../useInView";
export default function Services() {
  const [ref, isVisible] = useInView(0.2);
  return (
    <>
      <section className="services-sec sec-pd1">
        <div className="serv-head-img" ref={ref}>
          <div className="heading-details">
            <div className={`quality-heading ${isVisible ? 'slide-show delay-0' : ''}`}>
              <h3>
                Trusted service, <span>for your various needs</span>
              </h3>
              <a className="btn-cls green pad">
                Get in Touch{" "}
                <span>
                  {" "}
                  <i className="fa-solid fa-arrow-right tilted-arrow"></i>
                </span>
              </a>
            </div>
            <div className={`product-details ${isVisible ? "slide-show delay-1" : ''}`}>
              <div className="sub-detail">
                <h5>01</h5>
                <h4>Solar panels for Home</h4>
                <a>View Details</a>
              </div>
              <div className="sub-detail">
                <h5>01</h5>
                <h4>Solar panels for Home</h4>
                <a>View Details</a>
              </div>
              <div className="sub-detail">
                <h5>01</h5>
                <h4>Solar panels for Home</h4>
                <a>View Details</a>
              </div>
              <div className="sub-detail">
                <h5>01</h5>
                <h4>Solar panels for Home</h4>
                <a>View Details</a>
              </div>
            </div>
          </div>

          <div className={`secondary-img ${isVisible ? 'slide-show delay-2' : ''}`}>
            <img src="/images/mansolar.jpg"></img>
          </div>
        </div>
      </section>
    </>
  );
}
