import { DonutChartProps } from './DonutChart';

type DonutChartSvgTextProps = Partial<
  Pick<DonutChartProps, 'size' | 'strokeWidth' | 'color' | 'backgroundColor'>
> & {
  progress?: number;
};

const clampProgress = (value: number) => Math.min(Math.max(value, 0), 100);

const buildSvg = (props: Required<DonutChartSvgTextProps>) => {
  const radius = (props.size - props.strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashoffset = circumference * (1 - clampProgress(props.progress) / 100);

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ${props.size} ${props.size}">
  <circle cx="${props.size / 2}" cy="${props.size / 2}" r="${radius}" stroke="${props.backgroundColor}" stroke-width="${props.strokeWidth}" fill="none"/>
  <circle cx="${props.size / 2}" cy="${props.size / 2}" r="${radius}" stroke="${props.color}" stroke-width="${props.strokeWidth}" fill="none" stroke-linecap="round" stroke-dasharray="${circumference} ${circumference}" stroke-dashoffset="${dashoffset}" transform="rotate(0 ${props.size / 2} ${props.size / 2})"/>
</svg>
`.trim();
};

export const getDonutChartSvgText = ({
  size = 140,
  strokeWidth = 14,
  color = '#E5E7EB',
  backgroundColor = ' #494949',
  progress = 0,
}: DonutChartSvgTextProps) =>
  buildSvg({
    size,
    strokeWidth,
    color,
    backgroundColor,
    progress: Math.min(100, progress),
  });

export const DonutChartSvgText = (props: DonutChartSvgTextProps) =>
  getDonutChartSvgText(props);
