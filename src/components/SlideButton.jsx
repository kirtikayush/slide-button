import React from "react";
import { FaApple, FaArrowRight } from "react-icons/fa";
import "./SlideButton.css";

const SlideButton = ({
  width = "270px",
  height = "60px",
  borderRadius = "40px",
  backgroundColor = "#333",
  text = "Download for Mac",
  textColor = "white",
  fontSize = "1.5rem",
  textRight = "20px",
  logoLeft = "20px",
  iconRight = "-40px",
  textHoverTransform = "translateX(-22%)",
  logoHoverTransform = "translateX(-260%)",
  iconHoverTransform = "translateX(-250%)",
  hoverBackgroundColor = "#444",
  buttonTransition = "background-color 0.3s ease",
  elementTransition = "transform 0.5s ease, opacity 0.5s ease",
  buttonShadow = "0 6px 20px rgba(0, 0, 0, 0.3)",
}) => {
  const style = {
    width,
    height,
    borderRadius,
    backgroundColor,
    "--background-color": backgroundColor,
    "--hover-background-color": hoverBackgroundColor,
    "--text-color": textColor,
    "--font-size": fontSize,
    "--text-right": textRight,
    "--logo-left": logoLeft,
    "--icon-right": iconRight,
    "--text-hover-transform": textHoverTransform,
    "--logo-hover-transform": logoHoverTransform,
    "--icon-hover-transform": iconHoverTransform,
    "--button-transition": buttonTransition,
    "--element-transition": elementTransition,
    "--button-shadow": buttonShadow,
  };

  return (
    <div className="button" style={style}>
      <div className="logo-container">
        <FaApple className="button-logo" />
      </div>

      <div className="text-container">
        <span className="button-text">{text}</span>
      </div>

      <div className="icon-container">
        <FaArrowRight className="button-icon" />
      </div>
    </div>
  );
};

export default SlideButton;
