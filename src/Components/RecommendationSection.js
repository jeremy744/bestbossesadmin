import React from "react";
import RecommendationCard from "./RecommendationCard";
import { Link } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
const RecommendationSection = ({ title, data, loading }) => {
  const viewAllPath = title === "Pending Recommendations" 
    ? "/dashboard/pending_requests" 
    : "/dashboard/bosses_list";

  return (
    <div style={{
      backgroundColor: "#fff",
      borderRadius: "12px",
      padding: "24px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "16px"
      }}>
        <h2 style={{ 
          fontSize: "20px", 
          fontWeight: "600", 
          margin: 0,
          fontFamily:"Urbanist"
        }}>{title}</h2>
        <Link 
          to={viewAllPath}
          style={{ 
            color: "#000000", 
            textDecoration: "underline",
            fontSize: "14px",
            fontWeight: "500",
            fontFamily: "Urbanist"
          }}
        >
          View All
        </Link>
      </div>

      {loading ? (
        <div style={{ 
          display: "flex", 
          justifyContent: "center", 
          padding: "32px" 
        }}>
          <CircularProgress size={32} />
        </div>
      ) : data.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {data.map((item, index) => (
            <RecommendationCard key={index} {...item} />
          ))}
        </div>
      ) : (
        <p style={{ 
          textAlign: "center", 
          color: "#64748b",
          padding: "32px"
        }}>
          No recommendations found
        </p>
      )}
    </div>
  );
};

export default RecommendationSection;