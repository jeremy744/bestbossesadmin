import React from "react";
import { useNavigate } from "react-router-dom";

const RecommendationCard = ({ name, company, industry, image, id, viewType = "pending" }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (viewType === "recent") {
      navigate(`/bosses?bossId=${id}`);
    } else {
      navigate(`/recommendations/${id}`);
    }
  };

  const buttonLabel = viewType === "recent" ? "View Details" : "Read Recommendation";

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src={image}
          alt={name}
          style={{ width: "40px", height: "40px", borderRadius: "50%", marginRight: "12px" }}
        />
        <div>
          <div style={{ fontWeight: "600" }}>{name}</div>
          <div style={{ fontSize: "13px", color: "#555" }}>{company}</div>
          <div style={{ fontSize: "12px", color: "#999" }}>{industry}</div>
        </div>
      </div>
      <button
        style={{
          border: "1px solid #12188A",
          color: "#12188A",
          borderRadius: "20px",
          padding: "6px 12px",
          fontSize: "13px",
          fontWeight: "500",
          backgroundColor: "#EDEEFF",
          cursor: "pointer",
          fontFamily: "Urbanist",
        }}
        onClick={handleClick}
      >
        {buttonLabel}
      </button>
    </div>
  );
};

export default RecommendationCard;