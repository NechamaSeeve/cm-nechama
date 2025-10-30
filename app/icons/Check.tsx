import React from 'react';

const Check = ({ width = 8, height = 6, className = '', style = {} }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 8 6"
    fill="none"
    className={className}
    style={{ opacity: 1, ...style }}
  >
    <path
      d="M1 3L3 5L7 1"
      stroke="#0A1C38"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Check;
