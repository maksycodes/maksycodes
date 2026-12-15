import { modelCareStandardPanel } from "@/content/home";

// A circular seal: ring text running around a solid berry disc with the
// "MCS" initials — an authored SVG, not a photo or an icon-font glyph.
export function ModelCareStandardEmblem({ size = 120 }: { size?: number }) {
  const id = "mcs-ring-path";
  return (
    <svg
      viewBox="0 0 160 160"
      width={size}
      height={size}
      role="img"
      aria-label={modelCareStandardPanel.emblemRingText}
    >
      <defs>
        <path id={id} d="M 80,80 m -62,0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0" />
      </defs>
      <circle cx="80" cy="80" r="78" fill="none" stroke="#2E1A22" strokeWidth="1" data-claude-anchor="ring" />
      <circle cx="80" cy="80" r="40" fill="#A8395A" data-claude-anchor="disc" />
      <text
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="2.5"
        fill="#2E1A22"
        data-claude-text-id="mcs-ring-label"
      >
        <textPath href={`#${id}`} startOffset="0%">
          {modelCareStandardPanel.emblemRingText}
        </textPath>
      </text>
      <text
        x="80"
        y="85"
        textAnchor="middle"
        fontSize="22"
        fontStyle="italic"
        fill="#FBF6EF"
        fontFamily="Georgia, serif"
        data-claude-text-id="mcs-initials"
      >
        {modelCareStandardPanel.emblemInitials}
      </text>
    </svg>
  );
}
