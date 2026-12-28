const folha = (x, y, r) => <path transform={`translate(${x} ${y}) rotate(${r})`} d="M0 0C8-16 28-18 40-10 30 6 12 10 0 0Z" fill="#2d9d5b" />;
const brilho = <ellipse cx="72" cy="78" rx="11" ry="18" transform="rotate(32 72 78)" fill="#fff" opacity=".35" />;
const talo = <path d="M100 56c-2-14 2-24 10-30" stroke="#7a4a21" strokeWidth="8" fill="none" strokeLinecap="round" />;

const desenhos = {
  banana: <>
    <path d="M40 62c4 62 56 104 132 74-6 40-52 52-86 36C48 154 26 106 40 62Z" fill="#ffd60a" />
    <path d="M48 62c14 50 58 80 124 74-48 24-126-2-124-74Z" fill="#ffea5c" />
    <path d="M38 66l-2-22 14-2 2 20Z" fill="#6b4a16" /><circle cx="171" cy="137" r="6" fill="#6b4a16" />
  </>,
  abacaxi: <>
    <path d="M100 78C76 62 70 40 72 22c14 8 20 18 22 28C92 30 96 16 104 6c10 14 10 30 6 44 4-12 14-24 26-28 0 22-10 44-36 56Z" fill="#2d9d5b" />
    <ellipse cx="100" cy="130" rx="50" ry="60" fill="#ffb703" />
    <path d="M58 100l74 80M52 132l48 52M80 76l70 76M142 100l-74 80M148 132l-48 52M120 76l-70 76" stroke="#c97b00" strokeWidth="3.5" />
  </>,
  mamao: <>
    <path d="M100 24c30 0 36 34 46 64 16 46-2 92-46 92s-62-46-46-92c10-30 16-64 46-64Z" fill="#f77f00" />
    <path d="M100 40c20 0 26 30 34 54 12 38-4 72-34 72s-46-34-34-72c8-24 14-54 34-54Z" fill="#ffaa4c" />
    <ellipse cx="100" cy="124" rx="17" ry="34" fill="#c2410c" />
    {[[94,106],[106,112],[96,122],[107,130],[95,140],[103,148]].map(([x,y])=><circle key={y} cx={x} cy={y} r="5" fill="#2b2118" />)}
  </>,
  maca: <>
    <path d="M100 62c20-18 70-12 70 42 0 40-30 78-48 78-10 0-14-6-22-6s-12 6-22 6c-18 0-48-38-48-78 0-54 50-60 70-42Z" fill="#e63946" />
    {talo}{folha(108, 40, -6)}{brilho}
  </>,
  goiaba: <>
    <circle cx="100" cy="112" r="68" fill="#a7c957" /><circle cx="100" cy="112" r="55" fill="#ff8fab" /><circle cx="100" cy="112" r="28" fill="#ff6f91" />
    {[0,45,90,135,180,225,270,315].map(a=><ellipse key={a} cx="100" cy="92" rx="3.5" ry="5" fill="#fff1c1" transform={`rotate(${a} 100 112)`} />)}
    {folha(98, 44, -20)}
  </>,
  laranja: <>
    <circle cx="100" cy="112" r="68" fill="#ff9f1c" />{brilho}
    {[[120,140],[134,122],[108,156],[140,100],[126,160]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="2.5" fill="#d97400" />)}
    <circle cx="100" cy="48" r="6" fill="#2b6b3f" />{folha(102, 46, -12)}
  </>,
  ovos: <>
    {[[62,98],[100,88],[138,98]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="24" ry="32" fill="#f4d3a1" />)}
    {[[80,116],[120,116]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="24" ry="32" fill="#fbe4bd" />)}
    <path d="M24 122h152l-14 46a10 10 0 0 1-10 7H48a10 10 0 0 1-10-7Z" fill="#8d6e63" />
    <path d="M24 122q19 24 38 0t38 0 38 0 38 0" fill="#a1887f" />
  </>,
  abacate: <>
    <path d="M100 24c26 0 30 32 42 56 34 58 4 104-42 104S24 138 58 80c12-24 16-56 42-56Z" fill="#386641" />
    <path d="M100 38c18 0 22 28 33 49 27 48 3 82-33 82s-60-34-33-82c11-21 15-49 33-49Z" fill="#dbe86b" />
    <circle cx="100" cy="126" r="30" fill="#8b5a2b" /><circle cx="90" cy="116" r="8" fill="#b07d4f" />
  </>,
  abobora: <>
    <ellipse cx="62" cy="118" rx="38" ry="55" fill="#e8630a" /><ellipse cx="138" cy="118" rx="38" ry="55" fill="#e8630a" />
    <ellipse cx="80" cy="118" rx="34" ry="60" fill="#f48c06" /><ellipse cx="120" cy="118" rx="34" ry="60" fill="#f48c06" />
    <ellipse cx="100" cy="118" rx="26" ry="62" fill="#ff9e2c" />
    <path d="M94 60c0-16 2-26 16-32l8 12c-10 4-10 12-10 20Z" fill="#4f772d" />
  </>,
  abobrinha: <g transform="rotate(42 100 105)">
    <rect x="68" y="30" width="64" height="152" rx="32" fill="#2d6a4f" />
    <path d="M84 46v118M100 40v132M116 46v118" stroke="#74c69d" strokeWidth="4" strokeDasharray="14 8" strokeLinecap="round" />
    <rect x="90" y="14" width="20" height="22" rx="6" fill="#b5a642" />
  </g>,
  alface: <>
    {[0,40,80,120,160,200,240,280,320].map(a=><circle key={a} cx="100" cy="62" r="34" fill="#4caf50" transform={`rotate(${a} 100 108)`} />)}
    {[20,80,140,200,260,320].map(a=><circle key={a} cx="100" cy="82" r="30" fill="#80d35b" transform={`rotate(${a} 100 108)`} />)}
    <circle cx="100" cy="108" r="34" fill="#b7ec7a" />
    <path d="M100 136V86M100 112l-18-16M100 104l18-16" stroke="#eaffd0" strokeWidth="5" fill="none" strokeLinecap="round" />
  </>,
  alho: <>
    <path d="M100 30c4 34 68 48 68 96 0 34-30 50-68 50s-68-16-68-50c0-48 64-62 68-96Z" fill="#f3ecf7" stroke="#9d7bb5" strokeWidth="5" />
    <path d="M100 52c-26 34-40 80-12 122M100 52c26 34 40 80 12 122M100 52v122" stroke="#b79ccb" strokeWidth="4" fill="none" />
    <path d="M84 176l-6 12M100 177v13M116 176l6 12" stroke="#a98b6b" strokeWidth="4" strokeLinecap="round" />
  </>,
};

export default function Fruta({ slug, foto, nome = '', className = '' }) {
  if (foto) return <img className={className} src={foto} alt={nome} />;
  return (
    <svg className={className} viewBox="0 0 200 200" role={nome ? 'img' : undefined} aria-label={nome || undefined} aria-hidden={nome ? undefined : true}>
      {desenhos[slug]}
    </svg>
  );
}
