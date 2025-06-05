import React from "react";

const StatCard = ({ icon, label, value }) => {
  return (
    <div style={{
      backgroundColor: "#fff",
      padding: "24px",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      display: "flex",
      gap: "16px",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div style={{
        width: "58px",
        height: "58px",
        backgroundColor: "#F5F6FE",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid #12188A"
      }}>
        {icon}
      </div>
      <div>
        <div style={{ 
          fontSize: "18px", 
          color: "#171A56",
          marginBottom: "4px",
          fontStyle:"normal",
          fontWeight: "500" ,
          linweHeight: "normal",
          fontFeatureSettings: "'liga' off, 'clig' off"
        }}>
          {label}
        </div>
        <div style={{ 
          fontSize: "24px", 
          fontWeight: "700", 
          color: "#171A56"
        }}>
          {value}
        </div>
      </div>
    </div>
  );
};

export default StatCard;