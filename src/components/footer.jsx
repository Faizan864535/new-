import { useInView } from "../useInView";
export default function Footer() {
  const [ref, isVisible] = useInView(0.2);
  return (
    <>
      <section className="footer-sec sec-pd1" ref={ref}>
        <div className="upper-footer">
          <div className={`quality-heading white-color ${isVisible ? "slide-show delay-0" : ''}`}>
            <h3>
              Its time to support zero pollution,
              <br className="sml-br" /><span>with renewable resources</span>
            </h3>
            <div className="green-icon-text">
             <div className="sub-green-icon-text">
              <i className="fa-solid fa-check-circle"></i>
               <p>Experienced for more than 10 years</p>
             </div>
             <div className="sub-green-icon-text">
               <i className="fa-solid fa-check-circle"></i>
               <p>Support for the latest technology</p>
             </div>
            </div>
          </div>

          <div className={`sub-footer-text ${isVisible ? "slide-show delay-1" : ''}`}>
            <p>By increasing the effectiveness and efficiency use,the use of renewable
              resources is very profitable for all industrial services </p>
            <a className="btn-cls green pad white">
              Get in Touch{" "}
              <span>
                {" "}
                <i className="fa-solid fa-arrow-right tilted-arrow new-arrow"></i>
              </span>
            </a>
          </div>
        </div>
        <div className={`footer-nav-class nav-class-white ${isVisible ? "slide-show delay-2" : ''}`}>
          <div className="nav-logo">
            <h2>Xurya</h2>
          </div>
          <ul className="footer-nav-list nav-list-footer">
            <li>Home</li>
            <li>About Us</li>
            <li>Features</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
          <div className="footer-nav-login">
            <div><a><i className="fab fa-linkedin text-white text-2xl"></i></a></div>
            <div><a><i className="fab fa-twitter text-white text-2xl"></i></a></div>
            <div><a><i className="fab fa-facebook text-white text-2xl"></i></a></div>
            <div><a><i className="fab fa-instagram text-white text-2xl"></i></a></div>
            
          </div>
        </div>
        <div className="footer-line"></div>
        <div className="bottom-ft-text">
           <div className="copy-text">
           <p>2024 Xurya Inc,All rights reserved</p>
           </div>

           <div className="terms-policy">
            <p>Terms of Service</p>
            <p>Privacy Policy</p>
           </div>
        </div>
      </section>
    </>
  );
}
