import {ChevronUp} from 'lucide-react'
const Contact = () => {
  return (
    <section className="contact-section container" id="contact">
      <h2>Get in Touch</h2>
      <p className="contact-subtitle">
        Share your requirements and our team will connect with you shortly.
      </p>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />

        <input type="email" placeholder="Your Email" required />

        <input type="tel" placeholder="Phone Number" required />

        <textarea
          rows="4"
          placeholder="Tell us about your project or requirement"
          required
        ></textarea>

        <button type="submit">Submit</button>
      </form>
      <div className="top">
        <a href="#hero"><ChevronUp size={30}/></a>
      </div>
    </section>
  );
};

export default Contact;
