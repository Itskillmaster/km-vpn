import { useId } from "react";

interface SparklineProps {
  data: number[];
  color?: string;
}

export function Sparkline({ data, color = "#06b6d4" }: SparklineProps) {
  const gradId = useId();
  const width = 120;
  const height = 30;
  const max = Math.max(...data, 1024);

  const coords = data.map((val, idx) => {
    const x = (idx / Math.max(data.length - 1, 1)) * width;
    const y = height - (val / max) * (height - 6) - 3;
    return { x, y };
  });

  const linePoints = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPoints = `0,${height} ${linePoints} ${width},${height}`;
  const last = coords[coords.length - 1] ?? { x: width, y: height - 3 };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-8 overflow-visible"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <polygon fill={`url(#${gradId})`} points={areaPoints} />
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={linePoints}
      />
      <circle cx={last.x} cy={last.y} r="2.2" fill={color} />
    </svg>
  );
}
