import React from 'react';
import { ProjectSpec } from '../data/portfolio';

interface SystemDiagramProps {
  type: ProjectSpec['diagramType'];
  accent: string;
}

export const SystemDiagram: React.FC<SystemDiagramProps> = ({ type, accent }) => {
  switch (type) {
    case 'illuminati':
      return (
        <svg viewBox="0 0 420 190" className="h-full w-full">
          <defs>
            <pattern id="grid-illum" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(128,128,128,0.12)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="420" height="190" fill="url(#grid-illum)" />
          <path d="M 88 95 H 155 M 155 95 L 210 50 M 155 95 L 210 140 M 298 50 L 342 95 M 298 140 L 342 95" stroke={accent} strokeWidth="1.6" strokeDasharray="4 4" fill="none" />
          <rect x="20" y="72" width="68" height="46" rx="10" fill="#111827" stroke="#33C09E" strokeOpacity="0.6" />
          <text x="54" y="92" textAnchor="middle" fill="#F9FAFB" fontSize="9" fontFamily="JetBrains Mono">BIFROST</text>
          <text x="54" y="106" textAnchor="middle" fill="#6FC3A8" fontSize="8" fontFamily="JetBrains Mono">GATEWAY</text>

          <rect x="210" y="27" width="88" height="46" rx="10" fill="#111827" stroke={accent} />
          <text x="254" y="48" textAnchor="middle" fill="#F9FAFB" fontSize="9" fontFamily="JetBrains Mono">CHAOS ARENA</text>
          <text x="254" y="61" textAnchor="middle" fill="#33C09E" fontSize="8" fontFamily="JetBrains Mono">12/12 PASS</text>

          <rect x="210" y="117" width="88" height="46" rx="10" fill="#111827" stroke="rgba(255,255,255,0.22)" />
          <text x="254" y="138" textAnchor="middle" fill="#F9FAFB" fontSize="9" fontFamily="JetBrains Mono">TAVILY PLANE</text>
          <text x="254" y="151" textAnchor="middle" fill="#9CA3AF" fontSize="8" fontFamily="JetBrains Mono">RETRIEVAL</text>

          <circle cx="364" cy="95" r="24" fill="#111827" stroke="#33C09E" strokeWidth="1.6" />
          <text x="364" y="93" textAnchor="middle" fill="#F9FAFB" fontSize="9" fontFamily="JetBrains Mono">ARS</text>
          <text x="364" y="106" textAnchor="middle" fill="#33C09E" fontSize="8" fontFamily="JetBrains Mono">99.4%</text>
        </svg>
      );

    case 'vayusutra':
      return (
        <svg viewBox="0 0 420 190" className="h-full w-full">
          <line x1="36" y1="154" x2="392" y2="154" stroke="rgba(128,128,128,0.25)" strokeWidth="1.2" />
          <line x1="36" y1="28" x2="36" y2="154" stroke="rgba(128,128,128,0.25)" strokeWidth="1.2" />
          <path
            d="M 40 128 C 90 118, 118 80, 162 92 C 210 105, 240 46, 290 54 C 330 60, 355 34, 388 38"
            fill="none"
            stroke="#33C09E"
            strokeWidth="2.4"
          />
          <path
            d="M 40 140 C 95 134, 130 116, 175 114 C 225 112, 255 84, 305 78 C 345 73, 365 64, 388 60"
            fill="none"
            stroke="#6B7280"
            strokeOpacity="0.65"
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />
          <circle cx="162" cy="92" r="4" fill="#111827" stroke="#33C09E" strokeWidth="2" />
          <circle cx="290" cy="54" r="4.5" fill="#33C09E" />
          <rect x="242" y="20" width="136" height="24" rx="6" fill="#111827" stroke="#33C09E" />
          <text x="310" y="35" textAnchor="middle" fill="#F9FAFB" fontSize="8.5" fontFamily="JetBrains Mono">
            JEVONS + LASPEYRES
          </text>
          <text x="48" y="40" fill="#6B7280" fontSize="8.5" fontFamily="JetBrains Mono">
            MoSPI CPI 2024 // 6.1.03
          </text>
        </svg>
      );

    case 'edgemed':
      return (
        <svg viewBox="0 0 420 190" className="h-full w-full">
          <circle cx="210" cy="95" r="70" fill="none" stroke="rgba(128,128,128,0.22)" strokeWidth="1" />
          <circle cx="210" cy="95" r="42" fill="none" strokeDasharray="3 3" stroke="#33C09E" strokeOpacity="0.7" />
          {[
            [115, 56],
            [140, 136],
            [282, 58],
            [305, 128],
            [210, 28],
            [210, 162],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <line x1="210" y1="95" x2={cx} y2={cy} stroke="#33C09E" strokeOpacity="0.45" strokeWidth="1.2" />
              <circle cx={cx} cy={cy} r="5" fill="#111827" stroke="#33C09E" />
            </g>
          ))}
          <rect x="155" y="74" width="110" height="42" rx="10" fill="#111827" stroke="#33C09E" />
          <text x="210" y="92" textAnchor="middle" fill="#F9FAFB" fontSize="9" fontFamily="JetBrains Mono">SQLCIPHER</text>
          <text x="210" y="105" textAnchor="middle" fill="#33C09E" fontSize="8" fontFamily="JetBrains Mono">AES-256 · 384-d</text>
        </svg>
      );

    case 'impacttrace':
      return (
        <svg viewBox="0 0 420 190" className="h-full w-full">
          <path d="M 65 95 L 145 48 M 65 95 L 145 142 M 145 48 L 245 48 M 145 142 L 245 106 M 245 48 L 345 72" stroke="rgba(128,128,128,0.35)" strokeWidth="1.4" fill="none" />
          <path d="M 65 95 L 145 48 L 245 48 L 345 72" stroke="#33C09E" strokeWidth="2.2" fill="none" />
          <rect x="28" y="79" width="68" height="32" rx="8" fill="#111827" stroke="#33C09E" />
          <text x="62" y="98" textAnchor="middle" fill="#F9FAFB" fontSize="8.5" fontFamily="JetBrains Mono">delta.cpp</text>

          <rect x="122" y="32" width="76" height="32" rx="8" fill="#111827" stroke="#33C09E" />
          <text x="160" y="51" textAnchor="middle" fill="#F9FAFB" fontSize="8.5" fontFamily="JetBrains Mono">AST GRAPH</text>

          <rect x="122" y="126" width="76" height="32" rx="8" fill="#1F2937" stroke="rgba(255,255,255,0.16)" />
          <text x="160" y="145" textAnchor="middle" fill="#9CA3AF" fontSize="8.5" fontFamily="JetBrains Mono">SKIP SAFE</text>

          <rect x="300" y="56" width="90" height="32" rx="8" fill="#111827" stroke="#33C09E" />
          <text x="345" y="75" textAnchor="middle" fill="#33C09E" fontSize="8.5" fontFamily="JetBrains Mono">CTest RUN</text>
        </svg>
      );

    case 'lockdown':
      return (
        <svg viewBox="0 0 420 190" className="h-full w-full">
          <rect x="44" y="26" width="332" height="138" rx="14" fill="none" stroke="rgba(128,128,128,0.28)" strokeDasharray="6 4" />
          <rect x="64" y="50" width="92" height="90" rx="10" fill="#111827" stroke="#33C09E" />
          <text x="110" y="89" textAnchor="middle" fill="#F9FAFB" fontSize="9.5" fontFamily="JetBrains Mono">58 ROUTES</text>
          <text x="110" y="105" textAnchor="middle" fill="#6FC3A8" fontSize="8" fontFamily="JetBrains Mono">AIR-GAPPED</text>

          <line x1="156" y1="95" x2="210" y2="95" stroke="#33C09E" strokeWidth="1.8" />
          <rect x="210" y="50" width="146" height="90" rx="10" fill="#111827" stroke="rgba(255,255,255,0.2)" />
          <text x="283" y="83" textAnchor="middle" fill="#F9FAFB" fontSize="9.5" fontFamily="JetBrains Mono">SQLITE CORE</text>
          <text x="283" y="99" textAnchor="middle" fill="#9CA3AF" fontSize="8" fontFamily="JetBrains Mono">31 TABLES · 0 DEPS</text>
          <text x="283" y="115" textAnchor="middle" fill="#33C09E" fontSize="8" fontFamily="JetBrains Mono">T1+T2 CERTIFIED</text>
        </svg>
      );

    case 'forge':
      return (
        <svg viewBox="0 0 420 190" className="h-full w-full">
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={38 + i * 92}
                y={60}
                width="74"
                height="70"
                rx="10"
                fill="#111827"
                stroke={i === 1 ? '#33C09E' : 'rgba(255,255,255,0.2)'}
              />
              {i < 3 && (
                <line
                  x1={112 + i * 92}
                  y1={95}
                  x2={130 + i * 92}
                  y2={95}
                  stroke="#33C09E"
                  strokeWidth="1.6"
                />
              )}
            </g>
          ))}
          <text x="75" y="93" textAnchor="middle" fill="#F9FAFB" fontSize="8.5" fontFamily="JetBrains Mono">WAL</text>
          <text x="75" y="107" textAnchor="middle" fill="#9CA3AF" fontSize="7.5" fontFamily="JetBrains Mono">APPEND</text>

          <text x="167" y="93" textAnchor="middle" fill="#33C09E" fontSize="8.5" fontFamily="JetBrains Mono">FSYNC</text>
          <text x="167" y="107" textAnchor="middle" fill="#F9FAFB" fontSize="7.5" fontFamily="JetBrains Mono">COMMIT</text>

          <text x="259" y="93" textAnchor="middle" fill="#F9FAFB" fontSize="8.5" fontFamily="JetBrains Mono">CRC32</text>
          <text x="259" y="107" textAnchor="middle" fill="#33C09E" fontSize="7.5" fontFamily="JetBrains Mono">VERIFY</text>

          <text x="351" y="93" textAnchor="middle" fill="#F9FAFB" fontSize="8.5" fontFamily="JetBrains Mono">TF-IDF</text>
          <text x="351" y="107" textAnchor="middle" fill="#9CA3AF" fontSize="7.5" fontFamily="JetBrains Mono">RANK</text>
        </svg>
      );
  }
};
