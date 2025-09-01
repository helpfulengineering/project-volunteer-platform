import { Icon } from '@iconify/react';
import React from 'react';

interface DownArrowProps {
  style?: React.CSSProperties;
  size?: number | string;
  color?: string;
}

const DownArrow: React.FC<DownArrowProps> = ({ style, size = 24, color = 'black' }) => (
  <Icon
    icon="ic:outline-arrow-drop-down"
    width={size}
    height={size}
    style={{ color, ...style }}
  />
);

export default DownArrow;
