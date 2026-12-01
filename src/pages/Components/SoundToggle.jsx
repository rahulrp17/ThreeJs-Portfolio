import React from "react";
import "./SoundToggle.css";

const SoundToggle = ({ isPlaying = false, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Mute background music" : "Play background music"}
      title={isPlaying ? "Mute background music" : "Play background music"}
      className={`sound-toggle ${isPlaying ? "is-playing" : "is-muted"}`}
    >
      <svg
        viewBox="6 10 40 28"
        className="sound-icon"
        role="img"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="soundSpeakerGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00c6ff" />
            <stop offset="100%" stopColor="#0072ff" />
          </linearGradient>
        </defs>

        {/* speaker body */}
        <path
          className="sound-speaker"
          d="M10 20h6l8-6v20l-8-6h-6z"
          fill="url(#soundSpeakerGrad)"
          stroke="#000"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* animated sound waves (playing only) */}
        <g className="sound-waves">
          <path
            className="sound-wave wave-1"
            d="M30 19.5a7 7 0 0 1 0 9"
            fill="none"
            stroke="#0072ff"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            className="sound-wave wave-2"
            d="M35 14.5a13 13 0 0 1 0 19"
            fill="none"
            stroke="#0092db"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* mute badge (muted only) */}
        <g className="sound-muted-badge">
          <circle
            cx="37"
            cy="23"
            r="7.5"
            fill="#fff"
            stroke="#000"
            strokeWidth="2.5"
          />
          <path
            d="M34 20l6 6M40 20l-6 6"
            fill="none"
            stroke="#000"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </button>
  );
};

export default SoundToggle;
