import { Rocket, Wallet, Users, Handshake } from "lucide-react";
const WhyChooseUs = () => {
  return (
    <section className="why-section container">
      <h2>Why Choose Us</h2>

      <div className="why-grid">
        <div className="why-card">
          <Rocket size={28} />
          <h4>Startup-Friendly</h4>
          <p>
            We work flexibly with startups to support fast growth and evolving business needs.
          </p>
        </div>

        <div className="why-card">
          <Wallet size={28} />
          <h4>Cost-Effective</h4>
          <p>
            Our solutions deliver maximum value while staying within your budget.
          </p>
        </div>

        <div className="why-card">
          <Users size={28} />
          <h4>Skilled Team</h4>
          <p>
            Our experienced professionals bring strong technical and industry expertise.
          </p>
        </div>

        <div className="why-card">
          <Handshake size={28} />
          <h4>Client-Centric</h4>
          <p>
            We prioritize clear communication, transparency, and timely delivery.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
