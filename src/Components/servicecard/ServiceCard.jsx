import "./ServiceCard.css";

const ServiceCard = ({ icon, title, description}) => {
  return (
    <div className="service-card" >
      <div className="service-icon">
        {icon}
      </div>

      <h3 className="service-title">{title}</h3>

      <p className="service-desc">
        {description}
      </p>

      <span className="service-link">
        Learn more →
      </span>
    </div>
  );
};

export default ServiceCard;

