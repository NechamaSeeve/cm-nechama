import React, { SVGProps } from 'react';

const XIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M6 6L18 18M6 18L18 6" stroke="#FF0000" strokeWidth="2" />
  </svg>
);

export default XIcon;
