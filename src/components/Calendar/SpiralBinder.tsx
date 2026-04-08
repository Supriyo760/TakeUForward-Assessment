import React from "react";

export const SpiralBinder: React.FC = () => {
  return (
    <div className="spiral-binder">
      {Array.from({ length: 24 }).map((_, i) => (
        <div key={i} className="spiral-ring">
          {/* Top hole */}
          <div className="spiral-hole" />
          {/* Metal ring */}
          <div className="spiral-metal" />
          {/* Bottom hole */}
          <div className="spiral-hole" style={{ marginTop: "0.125rem" }} />
        </div>
      ))}
      {/* Hanging nail/wall hook */}
      <div className="calendar-hook">
        <div className="hook-nail" />
        <div className="hook-wire" />
      </div>
    </div>
  );
};

