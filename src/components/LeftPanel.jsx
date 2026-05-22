import React from 'react';
import loginCover from '../assets/Login cover image.png';
import signupCover from '../assets/singup cover.png';
import forgotCover from '../assets/forgot.png';

export default function LeftPanel({ mode }) {
  let coverImage = loginCover;
  let altText = "Login cover";

  if (mode === 'signup') {
    coverImage = signupCover;
    altText = "Signup cover";
  } else if (mode === 'forgot') {
    coverImage = forgotCover;
    altText = "Forgot password cover";
  }

  return (
    <div className="left-panel" style={{ padding: 0 }}>
      <img
        src={coverImage}
        alt={altText}
        style={{ width: '100%', height: '100%', objectFit: 'fill' }}
      />
    </div>
  );
}
