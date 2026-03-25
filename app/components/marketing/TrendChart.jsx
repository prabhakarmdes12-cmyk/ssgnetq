import { useId } from 'react';

function buildCoordinates(points, width, height, padding) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const step = points.length > 1 ? (width - padding * 2) / (points.length - 1) : 0;

  return points.map((point, index) => ({
    x: padding + step * index,
    y: height - padding - ((point - min) / range) * (height - padding * 2),
  }));
}

function buildLinePath(coordinates) {
  return coordinates
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ');
}

function buildAreaPath(coordinates, height, padding) {
  const lastPoint = coordinates[coordinates.length - 1];
  const firstPoint = coordinates[0];

  return `${buildLinePath(coordinates)} L ${lastPoint.x} ${height - padding} L ${firstPoint.x} ${height - padding} Z`;
}

export default function TrendChart({
  points,
  label,
  className = '',
  tone = 'cyan',
  compact = false,
}) {
  const chartId = useId().replace(/:/g, '');
  const width = compact ? 260 : 520;
  const height = compact ? 120 : 220;
  const padding = compact ? 10 : 18;
  const coordinates = buildCoordinates(points, width, height, padding);
  const linePath = buildLinePath(coordinates);
  const areaPath = buildAreaPath(coordinates, height, padding);
  const lastPoint = coordinates[coordinates.length - 1];
  const gradientStops =
    tone === 'violet'
      ? ['#8b5cf6', '#60a5fa']
      : ['#67e8f9', '#60a5fa'];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className={`trend-chart ${className}`.trim()}
    >
      <defs>
        <linearGradient id={`${chartId}-line`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={gradientStops[0]} />
          <stop offset="100%" stopColor={gradientStops[1]} />
        </linearGradient>
        <linearGradient id={`${chartId}-area`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={gradientStops[0]} stopOpacity="0.35" />
          <stop offset="100%" stopColor={gradientStops[1]} stopOpacity="0" />
        </linearGradient>
      </defs>

      {Array.from({ length: 4 }).map((_, index) => {
        const y = padding + ((height - padding * 2) / 3) * index;

        return (
          <line
            key={`grid-${index}`}
            x1={padding}
            y1={y}
            x2={width - padding}
            y2={y}
            className="trend-chart-grid"
          />
        );
      })}

      <path d={areaPath} fill={`url(#${chartId}-area)`} />
      <path d={linePath} fill="none" stroke={`url(#${chartId}-line)`} className="trend-chart-line" />

      {coordinates.map((point, index) => (
        <circle
          key={`point-${point.x}-${point.y}`}
          cx={point.x}
          cy={point.y}
          r={index === coordinates.length - 1 ? 4.8 : 3.1}
          className="trend-chart-point"
        />
      ))}

      <circle cx={lastPoint.x} cy={lastPoint.y} r="8" className="trend-chart-point-glow" />
    </svg>
  );
}
