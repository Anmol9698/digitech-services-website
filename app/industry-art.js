const scenes = {
  property: (
    <>
      <path className="art-side" d="M30 25l13-8v56h-13zM72 37l16-8v44H72z" />
      <path className="art-paper" d="M43 17l23 7v49H43zM88 29l16 5v39H88z" />
      <path className="art-line" d="M50 31l9 2m-9 7l9 2m-9 7l9 2m-9 7l9 2m35-19l5 1m-5 7l5 1m-5 7l5 1" />
      <path className="art-accent" d="M55 52l15-12 17 13v20H55z" />
      <path className="art-side" d="M51 54l19-17 21 17-5 4-16-13-15 13z" />
      <path className="art-paper" d="M66 73V61h9v12" />
    </>
  ),
  education: (
    <>
      <path className="art-side" d="M20 50l21-9 24 10 24-10 20 9v19L65 81 20 69z" />
      <path className="art-paper" d="M25 52l17-7 23 9 23-9 16 7v12L65 76l-40-12z" />
      <path className="art-line" d="M65 55v20M33 57l23 8m19 0l21-8M37 62l19 7m19 0l14-5" />
      <path className="art-side" d="M47 33v9q18 14 36 0v-9" />
      <path className="art-accent" d="M34 31l31-15 31 15-31 16z" />
      <path className="art-line" d="M65 31l25 9v7" />
      <circle className="art-paper" cx="90" cy="49" r="3" />
    </>
  ),
  construction: (
    <>
      <path className="art-side" d="M33 21h9v51h-9zM23 72h32v6H23zM28 24h75v7H28z" />
      <path className="art-line" d="M33 34l9 10-9 10 9 11m-4-47l16 6m37 7v18m-11 8l11-8 11 8" />
      <path className="art-accent" d="M78 57h26v15H78z" />
      <path className="art-paper" d="M79 57l6-5h24l-5 5z" />
      <path className="art-line" d="M85 63l5 4m4-4l5 4" />
      <path className="art-paper" d="M48 46h11v8H48z" />
    </>
  ),
  healthcare: (
    <>
      <rect className="art-side" x="35" y="30" width="69" height="46" rx="8" />
      <rect className="art-paper" x="29" y="25" width="69" height="45" rx="8" />
      <path className="art-side" d="M49 22q0-8 8-8h13q8 0 8 8v3h-6v-3q0-2-2-2H57q-2 0-2 2v3h-6z" />
      <path className="art-accent" d="M63 61S45 51 45 41c0-9 11-11 18-4 7-7 18-5 18 4 0 10-18 20-18 20z" />
      <path className="art-line" d="M49 47h8l3-5 5 10 3-5h8" />
    </>
  ),
  storefront: (
    <>
      <path className="art-side" d="M91 31l11 7v34H91z" />
      <path className="art-paper" d="M30 34h62v38H30zM40 23h43v10H40z" />
      <path className="art-accent" d="M36 33h52l8 15q-5 8-12 0-5 8-12 0-5 8-12 0-5 8-12 0-5 8-12 0-7 8-12 0z" />
      <path className="art-line" d="M48 34l-4 13m16-13v13m13-13l3 13m-30-19h30" />
      <path className="art-side" d="M39 55h22v11H39zM69 53h14v19H69z" />
      <path className="art-line" d="M33 73h66m-55-15h12m18 4h2" />
    </>
  ),
  office: (
    <>
      <path className="art-side" d="M30 36h64l9 8v29H30z" />
      <path className="art-accent" d="M37 31h53q6 0 6 6v29H28V39q0-8 9-8z" />
      <path className="art-paper" d="M47 31v-6q0-4 4-4h21q4 0 4 4v6h-6v-4H53v4z" />
      <path className="art-line" d="M29 46q31 14 66 0" />
      <rect className="art-paper" x="55" y="45" width="14" height="11" rx="2" />
      <path className="art-paper" d="M78 53l23-4 6 23-23 4z" />
      <path className="art-line" d="M88 64l4 3 7-9" />
    </>
  ),
  retail: (
    <>
      <path className="art-side" d="M70 32l13 4 6 38-18-3z" />
      <path className="art-paper" d="M33 32h37l3 40H27z" />
      <path className="art-line" d="M42 37V26a9 9 0 0118 0v11" />
      <path className="art-side" d="M94 46l8 4 3 24-12 2z" />
      <path className="art-accent" d="M67 46h27l2 30H63z" />
      <path className="art-line" d="M73 51v-8a7 7 0 0114 0v8m-48 4l17 0m-12 5h7" />
    </>
  ),
  hospitality: (
    <>
      <path className="art-side" d="M24 69h83v7H24z" />
      <path className="art-paper" d="M30 67v-5a35 30 0 0170 0v5z" />
      <path className="art-accent" d="M39 58q5-16 21-20m-31 26h72" />
      <path className="art-side" d="M60 31a5 5 0 1110 0z" />
      <path className="art-line" d="M31 29v12m-6-6h12m59-10v10m-5-5h10m-18-13v6m-3-3h6" />
    </>
  ),
};

export default function IndustryArt({ scene }) {
  return (
    <svg className="industry-illustration" viewBox="0 0 130 92" aria-hidden="true">
      <ellipse className="art-shadow" cx="65" cy="79" rx="46" ry="6" />
      <g className="art-object" strokeLinejoin="round" strokeLinecap="round">
        {scenes[scene]}
      </g>
    </svg>
  );
}
