// Нарисованные картинки на случай, если своих фото нет

export function Carbonara() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label="Тарелка пасты карбонара">
      <rect width="400" height="300" fill="#2b0d16" />
      <circle cx="200" cy="155" r="170" fill="#ffc978" opacity=".08" />
      <ellipse cx="200" cy="165" rx="152" ry="118" fill="#000" opacity=".35" />
      <ellipse cx="200" cy="152" rx="150" ry="118" fill="#f6ead9" />
      <ellipse cx="200" cy="152" rx="116" ry="90" fill="#ead9c0" />
      <g fill="none" strokeLinecap="round" strokeWidth="7">
        {Array.from({ length: 26 }, (_, i) => (
          <ellipse
            key={i}
            cx={200 + Math.cos(i * 2.4) * (i % 5) * 7}
            cy={150 + Math.sin(i * 2.4) * (i % 4) * 6}
            rx={30 + ((i * 17) % 42)}
            ry={18 + ((i * 11) % 28)}
            stroke={['#f2c66b', '#e9b552', '#f8d98c'][i % 3]}
            strokeDasharray="120 40"
            transform={`rotate(${(i * 47) % 180} 200 150)`}
          />
        ))}
      </g>
      {[[160, 128], [232, 120], [250, 168], [182, 182], [145, 164], [212, 150], [196, 108]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="19" height="13" rx="4" fill={i % 2 ? '#a8443c' : '#8c2f33'} transform={`rotate(${i * 33} ${x + 9} ${y + 6})`} />
      ))}
      <circle cx="201" cy="143" r="19" fill="#f5a623" />
      <circle cx="195" cy="137" r="6" fill="#ffd37a" />
      {Array.from({ length: 40 }, (_, i) => (
        <circle key={i} cx={130 + ((i * 53) % 142)} cy={95 + ((i * 31) % 112)} r="1.4" fill={i % 3 ? '#fffaf0' : '#2b1a14'} />
      ))}
    </svg>
  )
}

export function CandleRoom() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label="Уютная комната со свечами">
      <rect width="400" height="300" fill="#2a0c15" />
      <rect x="236" y="34" width="116" height="130" rx="58" fill="#120a1e" stroke="#7a1f38" strokeWidth="6" />
      <circle cx="318" cy="76" r="15" fill="#f6ead9" />
      <circle cx="325" cy="71" r="14" fill="#120a1e" />
      {[[262, 90], [284, 62], [276, 128], [328, 122]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.6" fill="#f6ead9" />)}
      <rect y="214" width="400" height="86" fill="#1a070d" />
      <path d="M16 238 Q30 176 112 188 Q170 170 236 196 Q330 182 384 236 L384 270 L16 270Z" fill="#7a1f38" />
      <path d="M40 214 Q60 180 108 192 Q118 216 94 224Z" fill="#f6ead9" />
      <path d="M130 210 Q220 190 384 236 L384 270 L110 270Z" fill="#e9a9b4" opacity=".85" />
      {[[48, 118, 54], [86, 142, 32], [366, 150, 46]].map(([x, y, h], i) => (
        <g key={x}>
          <circle cx={x} cy={y - 8} r="42" fill="#ffc978" opacity=".12" />
          <circle cx={x} cy={y - 8} r="20" fill="#ffc978" opacity=".18" />
          <rect x={x - 9} y={y} width="18" height={h} rx="3" fill="#f6ead9" />
          <path className="flame" style={{ animationDelay: `${i * 0.4}s` }} d={`M${x} ${y - 22} q10 13 0 21 q-10 -8 0 -21`} fill="#ffc978" />
        </g>
      ))}
    </svg>
  )
}

// Вместо постера — наш собственный билет в кино
export function Ticket({ film }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-between bg-cream p-2 text-center sm:p-4 text-wine">
      <span className="font-hand text-lg sm:text-2xl">билет на двоих</span>
      <div className="w-full border-y border-dashed border-wine/40 py-2 sm:py-5">
        <span className="font-display text-2xl leading-none italic sm:text-3xl">«{film}»</span>
      </div>
      <span className="text-[10px] leading-snug sm:text-xs">ряд: диван<br />место: рядом со мной</span>
    </div>
  )
}
