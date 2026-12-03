import React from "react";
import { Html } from "@react-three/drei";
import "./Loader.css";

const FACES = ["front", "back", "right", "left", "top", "bottom"];

const Loader = () => {
  return (
    <Html
      wrapperClass="svc-loader-overlay"
      style={{ pointerEvents: "none" }}
    >
      <div className="svc-loader" role="status" aria-live="polite">
        <div className="svc-loader-stage" aria-hidden="true">
          <span className="svc-loader-shadow" />

          <div className="svc-loader-ghost">
            {FACES.map((face) => (
              <span
                key={face}
                className={`svc-loader-ghost-face svc-loader-ghost-face--${face}`}
              />
            ))}
          </div>

          <div className="svc-loader-cube">
            {FACES.map((face) => (
              <span
                key={face}
                className={`svc-loader-face svc-loader-face--${face}`}
              />
            ))}
          </div>
        </div>

        <p className="svc-loader-text">
          Building the scene
          <span className="svc-loader-dots">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>
      </div>
    </Html>
  );
};

export default Loader;
