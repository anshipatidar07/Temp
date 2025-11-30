    import React from "react";

const SkeletonPulse = () => (
  <style>
    {`
      @keyframes pulse {
        0% { opacity: 0.6; }
        50% { opacity: 0.3; }
        100% { opacity: 0.6; }
      }
      .skeleton {
        background-color: #ddd;
        border-radius: 4px;
        animation: pulse 1.5s infinite ease-in-out;
      }
    `}
  </style>
);

const ResortSelectorSkeleton: React.FC = () => {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        marginLeft: "var(--drawer-width, 240px)", // Matches your main component
        transition: "margin-left 0.3s ease-in-out",
      }}
    >
      <SkeletonPulse />

      {/* Left Panel - Resort Grid */}
      <div style={{ flex: 1, padding: "24px", backgroundColor: "white" }}>
        {/* Static Header */}
        <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>
          Select Resorts for Your Event
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
          {/* Generate 4 Skeleton Cards */}
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: "hidden",
                backgroundColor: "white",
                height: "320px", // Approximate height of your real card
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Image Skeleton */}
              <div className="skeleton" style={{ width: "100%", height: "150px" }} />

              <div style={{ padding: "12px", flex: 1, display: "flex", flexDirection: "column" }}>
                {/* Title Skeleton */}
                <div className="skeleton" style={{ width: "70%", height: "20px", marginBottom: "10px" }} />

                {/* Description Lines */}
                <div className="skeleton" style={{ width: "90%", height: "14px", marginBottom: "6px" }} />
                <div className="skeleton" style={{ width: "60%", height: "14px", marginBottom: "16px" }} />

                {/* Buttons Skeleton Row */}
                <div style={{ display: "flex", gap: "8px", marginTop: "auto" }}>
                  <div className="skeleton" style={{ flex: 1, height: "36px", borderRadius: "4px" }} />
                  <div className="skeleton" style={{ flex: 1, height: "36px", borderRadius: "4px" }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel - Sidebar */}
      <div
        style={{
          width: "350px",
          padding: "24px",
          backgroundColor: "#fafafa",
          borderLeft: "1px solid #e0e0e0",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Static Header */}
        <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "16px" }}>
          Selected Resorts (Loading...)
        </h3>

        {/* Selected Items Skeletons */}
        <div style={{ flex: 1, overflowY: "auto", paddingRight: "8px" }}>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                background: "white",
                padding: "8px",
                borderRadius: "6px",
                border: "1px solid #eee",
                marginBottom: "8px",
              }}
            >
              {/* Thumbnail */}
              <div className="skeleton" style={{ width: "40px", height: "40px", marginRight: "10px" }} />
              {/* Text */}
              <div className="skeleton" style={{ flex: 1, height: "16px" }} />
            </div>
          ))}
        </div>

        {/* Static Button (Disabled appearance) */}
        <button
          disabled
          style={{
            marginTop: "16px",
            width: "100%",
            padding: "12px",
            backgroundColor: "#a5d6a7", // Lighter green to indicate loading/disabled
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "not-allowed",
          }}
        >
          Add/Update Resorts
        </button>
      </div>
    </div>
  );
};

export default ResortSelectorSkeleton;