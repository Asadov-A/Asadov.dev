export default function BrandGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="6" y="0" width="6" height="3" fill="#eef4fb" />
      <rect x="3" y="3" width="3" height="6" fill="#eef4fb" />
      <rect x="12" y="3" width="3" height="6" fill="#eef4fb" />
      <rect x="3" y="9" width="12" height="3" fill="#e2b264" />
      <rect x="0" y="12" width="3" height="6" fill="#eef4fb" />
      <rect x="15" y="12" width="3" height="6" fill="#eef4fb" />
    </svg>
  );
}
