const stages = [
  ["Understand the current state", "Map users, workflows, existing software, constraints, and evidence already available."],
  ["Decide and design", "Resolve the scope, interface, architecture, integration, and sequencing decisions that affect the work."],
  ["Build and review", "Work through reviewable increments. The review rhythm should fit the engagement."],
  ["Release, continue, or hand over", "Agree the release boundary, next roadmap, support responsibilities, and access or handoff expectations."],
];

function Block({ x, y, width = 80, height = 40 }) {
  const r = width / 2;
  const d = r / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0 L${r} ${d} v${height} l-${r} ${d} l-${r} -${d} v-${height} Z`} />
      <path fill="none" d={`M-${r} ${d} L0 ${2*d} L${r} ${d} M0 ${2*d} v${height}`} />
    </g>
  );
}

function StageArt({ stage }) {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true" fill="#171717" stroke="currentColor" strokeLinejoin="round">
      {stage === 0 && <>
        <Block x={110} y={40} width={194} height={74} />
        {[108, 123, 138, 153].map(y => (
          <path key={y} fill="none" d={`M18 ${y} l92 47 92-47`} />
        ))}
        <path strokeDasharray="1 3" d="M13 65v23m97 25v24m97-72v23" />
        <Block x={110} y={7} width={194} height={10} />
        <path d="M66 57a44 23 0 0 1 88 0ZM67 61h86l-4 5H71ZM75 70h70l-7 4H82ZM86 77h48q-24 7-48 0Z" />
      </>}
      {stage === 1 && <>
        <Block x={110} y={7} width={92} height={90} />
        <Block x={57} y={116} width={92} height={22} />
        <Block x={57} y={50} width={92} height={63} />
        <Block x={163} y={85} width={92} height={54} />
        <Block x={163} y={59} width={92} height={19} />
        <Block x={110} y={126} width={92} height={40} />
      </>}
      {stage === 2 && [[110,7],[48,91],[172,91],[110,132],[48,39],[172,39],[110,70]].map(([x,y]) =>
        <Block key={y + "-" + x} x={x} y={y} />
      )}
      {stage === 3 && <>
        <Block x={110} y={81} width={204} height={27} />
        <path fill="none" d="M13 149l97 49 97-49" />
        <path strokeDasharray="1 3" d="M23 60v38m15-60v30m17-57v25m110-25v25m17 2v30m15-8v38" />
        <Block x={110} y={14} width={72} height={54} />
        <Block x={110} y={64} width={88} height={51} />
      </>}
    </svg>
  );
}

export default function ProcessCards() {
  return (
    <ol className="delivery-stages" role="list">
      {stages.map(([title, description], index) => (
        <li key={title}>
          <span aria-hidden="true">0{index + 1}/</span>
          <StageArt stage={index} />
          <h3>{title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ol>
  );
}
