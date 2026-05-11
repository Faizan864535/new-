import { useInView } from "../useInView";
export default function RoundText () {
    const [ref, isVisible] = useInView(0.2);
    return(
        <>
        <section className="round-sec sec-pd1" ref={ref}>
        <div className="quality-rounds">
          <div className={`quality-heading ${isVisible ? 'slide-show delay-0' : ''}`}>
            <h3>
              Focusing on quality, <span>we maintain customer trust</span>
            </h3>
          </div>
          <div className={`quality-text ${isVisible ? 'slide-show delay-1' : ''}`}>
            <p>
              We ensure that every installation we build has strict quality
              checks.Sustainable solutions for an environmentally fiendly and
              renewable future
            </p>
          </div>
        </div>

        <div className="actual-rounds">
          <div className={`round ${isVisible ? "up-show delay-0" : ''}`}>
            <h5 style={{ color: "#00d47e" }}>Trend</h5>
          </div>

          <div className={`round grey ${isVisible ? "up-show delay-1" : ''}`}> <h5>Teila Cygate</h5></div>
          <div className={`round grey ${isVisible ? "up-show delay-2" : ''}`}> <h5>Business</h5></div>
          <div className={`round grey ${isVisible ? "up-show delay-3" : ''}`}> <h5>headspace</h5></div>
          <div className={`round grey ${isVisible ? "up-show delay-4" : ''}`}> <h5>Medtronic</h5></div>
        </div>
         </section>
        </>
    )
}