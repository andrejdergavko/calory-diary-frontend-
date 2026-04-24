import { View, type ViewStyle } from 'react-native';
import React from 'react';
import { Svg, Circle } from 'react-native-svg';

export type DonutChartProps = {
  size?: number;
  strokeWidth?: number;
  progress: number;
  color?: string;
  backgroundColor?: string;
  style?: ViewStyle;
  children?: React.ReactNode;
};

export const DonutChart = ({
  size = 140,
  strokeWidth = 14,
  progress,
  color = '#707070',
  backgroundColor = '#E5E7EB',
  style,
  children,
}: DonutChartProps) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedProgress = Math.min(Math.max(progress, 0), 100);
  const dashoffset = circumference * (1 - clampedProgress / 100);

  return (
    <View
      style={[
        {
          width: size,
          height: size,
          justifyContent: 'center',
          alignItems: 'center',
        },
        style,
      ]}
    >
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="transparent"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={dashoffset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      {children ? (
        <View
          style={{
            position: 'absolute',
            width: size - strokeWidth * 2,
            height: size - strokeWidth * 2,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {children}
        </View>
      ) : null}
    </View>
  );
};
