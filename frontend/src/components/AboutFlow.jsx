import "./AboutFlow.css";

export default function AboutFlow() {
  return (
    <section className="ae" aria-labelledby="ae-t">
      <div className="ae-wrap">
        <div className="ae-txt">
          <h2 id="ae-t">Konark Energy Inc.</h2>
          <p className="ae-p1">
            Konark Energy is a forward-looking renewable energy company committed to reshaping
            energy generation, storage, and consumption.
          </p>
          <p className="ae-p2">
            We specialize in manufacturing high-performance PV modules and developing advanced
            Battery Energy Storage Systems (BESS), delivering integrated solutions that combine
            efficiency, reliability, and sustainability.
          </p>
          <div className="ae-val">
            EFFICIENCY <i>/</i> RELIABILITY <i>/</i> SUSTAINABILITY
          </div>
        </div>

        <div
          className="ae-vis"
          role="img"
          aria-label="Solar panel field"
        >
          <div className="ae-photo" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
