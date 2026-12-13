import { LEFT_BRANCH, RIGHT_BRANCH, type BranchDefinition } from "../utils/scallopedGeometry";

function BranchSvg({
  branch,
  color,
  className,
}: {
  branch: BranchDefinition;
  color: string;
  className: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 460"
      aria-hidden="true"
      focusable="false"
    >
      {branch.stems.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke={color}
          strokeWidth={i === 0 ? 11 : 7}
          strokeLinecap="round"
          fill="none"
        />
      ))}
      {branch.leaves.map((d, i) => (
        <path key={i} d={d} fill={color} />
      ))}
    </svg>
  );
}

export function BotanicalBackdrop() {
  return (
    <div className="botanical-backdrop" aria-hidden="true">
      <div className="sunlight-pool sunlight-pool--top" />
      <div className="sunlight-pool sunlight-pool--lower" />

      <div className="foliage-layer foliage-layer--deep">
        <BranchSvg branch={LEFT_BRANCH} color="#8A6870" className="foliage-branch foliage-branch--tl-deep" />
        <BranchSvg branch={RIGHT_BRANCH} color="#8A6870" className="foliage-branch foliage-branch--tr-deep" />
      </div>

      <div className="foliage-layer foliage-layer--crisp">
        <BranchSvg branch={LEFT_BRANCH} color="#74525A" className="foliage-branch foliage-branch--tl-crisp" />
        <BranchSvg branch={RIGHT_BRANCH} color="#74525A" className="foliage-branch foliage-branch--tr-crisp" />
        <BranchSvg branch={LEFT_BRANCH} color="#7D5B63" className="foliage-branch foliage-branch--bl" />
        <BranchSvg branch={RIGHT_BRANCH} color="#7D5B63" className="foliage-branch foliage-branch--br" />
      </div>
    </div>
  );
}
