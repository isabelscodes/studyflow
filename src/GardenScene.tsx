/** Original, code-drawn woodland illustration. No external image assets. */
export default function GardenScene({ progress }: { progress: number }) {
  const blossoms = [
    { x: 96, y: 227, s: 1 },
    { x: 157, y: 251, s: .79 },
    { x: 275, y: 252, s: .92 },
    { x: 389, y: 246, s: .83 },
    { x: 501, y: 236, s: 1.08 },
  ];
  const growing = Math.floor(Math.min(Math.max(progress, 0), 100) / 20);
  return (
    <svg className="garden-illustration" viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="woodland-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dceee0"/><stop offset="1" stopColor="#fff1cf"/>
        </linearGradient>
        <linearGradient id="hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#96c79a"/><stop offset="1" stopColor="#76a77f"/>
        </linearGradient>
      </defs>
      <rect width="560" height="290" fill="url(#woodland-sky)"/>
      <circle cx="452" cy="58" r="35" fill="#ffe5a1" opacity=".9" className="sun-disc"/>
      <g fill="#fffef5" opacity=".87" className="garden-cloud">
        <ellipse cx="132" cy="53" rx="47" ry="12"/><circle cx="119" cy="43" r="20"/><circle cx="147" cy="45" r="16"/>
        <ellipse cx="358" cy="34" rx="30" ry="9"/><circle cx="352" cy="26" r="13"/>
      </g>
      <g fill="none" stroke="#73967c" strokeWidth="2" strokeLinecap="round" opacity=".5">
        <path d="M246 62q7-8 15 0q7-8 15 0"/><path d="M284 49q5-6 11 0q5-6 11 0"/>
      </g>
      <path d="M0 185Q91 100 193 175Q289 114 389 177Q469 129 560 177V290H0Z" fill="#c3d8ae"/>
      <path d="M0 220Q123 155 221 219Q348 160 560 218V290H0Z" fill="#a7cda2"/>
      <path d="M0 253Q99 199 189 244Q304 198 398 238Q475 207 560 233V290H0Z" fill="url(#hill-front)"/>
      <path d="M0 282Q107 242 218 273Q339 245 453 267Q512 251 560 265V290H0Z" fill="#64976f" opacity=".6"/>
      <g transform="translate(328 114)">
        <path d="M-15 56L55 0L126 56Z" fill="#aa6b5c"/>
        <path d="M-5 56H115V141H-5Z" rx="3" fill="#fff1d5"/>
        <path d="M-15 56L55 0L126 56" fill="none" stroke="#81534e" strokeWidth="7" strokeLinejoin="round"/>
        <path d="M73 21V-12H94V41" fill="#c9957c"/>
        <rect x="16" y="77" width="30" height="30" rx="7" fill="#a4c9c0" stroke="#fff" strokeWidth="5"/>
        <path d="M31 78V106M17 93H46" stroke="#fff" strokeWidth="3"/>
        <path d="M63 87Q63 70 81 70Q99 70 99 87V141H63Z" fill="#956c57"/>
        <circle cx="91" cy="108" r="3" fill="#f4d59b"/>
        <path d="M-18 139Q53 127 123 139" fill="none" stroke="#93b48a" strokeWidth="7"/>
      </g>
      <g transform="translate(482 110)">
        <path d="M5 75V151" stroke="#8a7658" strokeWidth="19" strokeLinecap="round"/>
        <path d="M5 88L-19 65M5 99L30 78" stroke="#8a7658" strokeWidth="10" strokeLinecap="round"/>
        <circle cx="-19" cy="57" r="46" fill="#70a681"/><circle cx="29" cy="50" r="42" fill="#7bb18a"/>
        <circle cx="2" cy="28" r="56" fill="#86bc90"/><circle cx="-3" cy="-8" r="36" fill="#96c99c"/>
        <g fill="#b3d7a8" opacity=".7"><circle cx="-39" cy="41" r="8"/><circle cx="13" cy="9" r="11"/><circle cx="40" cy="54" r="8"/></g>
      </g>
      <ellipse cx="228" cy="266" rx="59" ry="11" fill="#b9dac0"/>
      <ellipse cx="236" cy="267" rx="45" ry="7" fill="#a5cbb8"/>
      <path d="M219 267q11-9 23 0m-37-1q6-4 12 0" stroke="#e6f0dc" strokeWidth="2" fill="none"/>
      <g transform="translate(86 229)">
        <path d="M0 16Q9 1 34 12Q43 9 48 16Q56 15 60 18Q62 26 51 26H11Q0 26 0 16" fill="#ecd3a8"/>
        <circle cx="25" cy="10" r="17" fill="#dba781"/>
        <path d="M17 17q-8-12 4-21q15-6 17 9q0 12-13 13q-13 0-12-12" fill="none" stroke="#ac796a" strokeWidth="3" strokeLinecap="round"/>
        <path d="M49 14V1M56 15V2" stroke="#8e7860" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="49" cy="0" r="2.5" fill="#8e7860"/><circle cx="56" cy="1" r="2.5" fill="#8e7860"/>
        <circle cx="54" cy="15" r="1.5" fill="#6a6154"/>
      </g>
      <g transform="translate(282 111)" className="butterfly"><path d="M0 0Q-28-18-21 9Q-13 23 0 6Q12 23 21 9Q27-17 0 0" fill="#e9a5a6" opacity=".85"/><path d="M0-3V13" stroke="#875f61" strokeWidth="2"/></g>
      {blossoms.map(({x,y,s},i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} className={i < growing ? 'garden-bloom blooming' : 'garden-bloom budding'}>
        <path d="M0 0V-20" stroke="#537e55" strokeWidth="3" strokeLinecap="round"/><path d="M0-10Q-13-21-16-9Q-7-2 0-10M0-14Q13-22 16-13Q8-6 0-14" fill="#7db282"/>
        {i < growing ? <g fill={i % 2 ? '#f5c4bf' : '#fff6dc'}>
          <ellipse cy="-28" ry="8" rx="5"/><ellipse cx="9" cy="-20" rx="8" ry="5"/><ellipse cy="-12" rx="5" ry="8"/><ellipse cx="-9" cy="-20" rx="8" ry="5"/><circle cy="-20" r="5" fill="#dfb66d"/>
        </g> : <circle cy="-20" r="5" fill="#83a98c"/>}
      </g>)}
      <g fill="#f3edbb" opacity=".95"><circle cx="41" cy="185" r="2"/><circle cx="175" cy="200" r="2.5"/><circle cx="294" cy="196" r="2"/><circle cx="542" cy="211" r="3"/></g>
    </svg>
  );
}
