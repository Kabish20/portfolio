import React from "react";
import { SpotlightCard } from "../motion/MotionPrimitives";

const GlassCard = ({ className = "", children, style, spotlightColor, ...props }) => {
  return (
    <SpotlightCard
      className={`panel ${className}`}
      style={style}
      spotlightColor={spotlightColor}
      {...props}
    >
      {children}
    </SpotlightCard>
  );
};

export default GlassCard;
