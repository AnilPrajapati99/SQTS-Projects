import { Facebook, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer-text">
        © {new Date().getFullYear()} Spark Que Tech Solutions. All rights reserved.
      </p>

      <div className="social-icons">
        <a href="#" aria-label="Facebook">
          <Facebook size={20} />
        </a>
        <a href="#" aria-label="LinkedIn">
          <Linkedin size={20} />
        </a>
        <a href="#" aria-label="Twitter">
          <Twitter size={20} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
