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
        <svg viewBox="0 0 420 200" className="h-full w-full">
          <defs>
            <pattern id="grid-illum" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(244,241,234,0.05)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="420" height="200" fill="url(#grid-illum)" />
          {/* Bifrost Gateway -> 4 Engines -> Chaos Probe */}
          <path d="M 85 100 H 155 M 155 100 L 210 52 M 155 100 L 210 148 M 295 52 L 345 100 M 295 148 L 345 100" stroke={accent} strokeWidth="1.6" strokeDasharray="4 4" fill="none" />
          <rect x="20" y="76" width="68" height="48" rx="8" fill="#13151B" stroke="#F4F1EA" strokeOpacity="0.25" />
          <text x="54" y="97" textAnchor="middle" fill="#F4F1EA" fontSize="9" fontFamily="JetBrains Mono">BIFROST</text>
          <text x="54" y="111" textAnchor="middle" fill={accent} fontSize="8" fontFamily="JetBrains Mono">GATEWAY</text>

          <rect x="210" y="28" width="88" height="46" rx="8" fill="#13151B" stroke={accent} strokeOpacity="0.8" />
          <text x="254" y="49" textAnchor="middle" fill="#F4F1EA" fontSize="9" fontFamily="JetBrains Mono">CHAOS ARENA</text>
          <text x="254" y="63" textAnchor="middle" fill="#00E5A3" fontSize="8" fontFamily="JetBrains Mono">12/12 PASS</text>

          <rect x="210" y="126" width="88" height="46" rx="8" fill="#13151B" stroke="#F4F1EA" strokeOpacity="0.25" />
          <text x="254" y="147" textAnchor="middle" fill="#F4F1EA" fontSize="9" fontFamily="JetBrains Mono">TAVILY PLANE</text>
          <text x="254" y="161" textAnchor="middle" fill="#8E92A0" fontSize="8" fontFamily="JetBrains Mono">RETRIEVAL</text>

          <circle cx="362" cy="100" r="24" fill="#13151B" stroke="#00E5A3" strokeWidth="1.5" />
          <text x="362" y="98" textAnchor="middle" fill="#F4F1EA" fontSize="9" fontFamily="JetBrains Mono">ARS</text>
          <text x="362" y="110" textAnchor="middle" fill="#00E5A3" fontSize="8" fontFamily="JetBrains Mono">99.4%</text>
        </svg>
      );

    case 'vayusutra':
      return (
        <svg viewBox="0 0 420 200" className="h-full w-full">
          <line x1="36" y1="162" x2="392" y2="162" stroke="#1F222C" strokeWidth="1.5" />
          <line x1="36" y1="28" x2="36" y2="162" stroke="#1F222C" strokeWidth="1.5" />
          <path
            d="M 40 132 C 90 120, 118 82, 162 94 C 210 107, 240 48, 290 56 C 330 62, 355 34, 388 38"
            fill="none"
            stroke={accent}
            strokeWidth="2.4"
          />
          <path
            d="M 40 144 C 95 138, 130 118, 175 116 C 225 114, 255 86, 305 80 C 345 75, 365 66, 388 62"
            fill="none"
            stroke="#F4F1EA"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <circle cx="162" cy="94" r="4" fill="#F4F1EA" />
          <circle cx="290" cy="56" r="4.5" fill={accent} />
          <rect x="242" y="22" width="136" height="24" rx="5" fill="#13151B" stroke={accent} strokeOpacity="0.6" />
          <text x="310" y="37" textAnchor="middle" fill="#F4F1EA" fontSize="8.5" fontFamily="JetBrains Mono">
            JEVONS + LASPEYRES
          </text>
          <text x="48" y="42" fill="#8E92A0" fontSize="8.5" fontFamily="JetBrains Mono">
            MoSPI CPI 2024 // GROUP 6.1.03
          </text>
        </svg>
      );

    case 'edgemed':
      return (
        <svg viewBox="0 0 420 200" className="h-full w-full">
          <g stroke="#1F222C" strokeWidth="1">
            <circle cx="210" cy="100" r="72" fill="none" />
            <circle cx="210" cy="100" r="44" fill="none" strokeDasharray="3 3" stroke={accent} strokeOpacity="0.55" />
          </g>
          {[
            [115, 58],
            [140, 142],
            [282, 62],
            [305, 132],
            [210, 32],
            [210, 168],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <line x1="210" y1="100" x2={cx} y2={cy} stroke={accent} strokeOpacity="0.35" strokeWidth="1.2" />
              <circle cx={cx} cy={cy} r="5" fill="#13151B" stroke="#F4F1EA" strokeOpacity="0.6" />
            </g>
          ))}
          <rect x="155" y="79" width="110" height="42" rx="8" fill="#13151B" stroke={accent} />
          <text x="210" y="97" textAnchor="middle" fill="#F4F1EA" fontSize="9" fontFamily="JetBrains Mono">SQLCIPHER</text>
          <text x="210" y="110" textAnchor="middle" fill="#00E5A3" fontSize="8" fontFamily="JetBrains Mono">AES-256 · 384-d</text>
        </svg>
      );

    case 'impacttrace':
      return (
        <svg viewBox="0 0 420 200" className="h-full w-full">
          <path d="M 65 100 L 145 50 M 65 100 L 145 150 M 145 50 L 245 50 M 145 150 L 245 110 M 245 50 L 345 75" stroke="#8E92A0" strokeOpacity="0.35" strokeWidth="1.5" fill="none" />
          <path d="M 65 100 L 145 50 L 245 50 L 345 75" stroke={accent} strokeWidth="2.2" fill="none" />
          <rect x="28" y="84" width="68" height="32" rx="6" fill="#13151B" stroke={accent} />
          <text x="62" y="103" textAnchor="middle" fill="#F4F1EA" fontSize="8.5" fontFamily="JetBrains Mono">delta.cpp</text>

          <rect x="122" y="34" width="76" height="32" rx="6" fill="#13151B" stroke={accent} />
          <text x="160" y="53" textAnchor="middle" fill="#F4F1EA" fontSize="8.5" fontFamily="JetBrains Mono">AST GRAPH</text>

          <rect x="122" y="134" width="76" height="32" rx="6" fill="#13151B" stroke="#1F222C" />
          <text x="160" y="153" textAnchor="middle" fill="#8E92A0" fontSize="8.5" fontFamily="JetBrains Mono">SKIP SAFE</text>

          <rect x="300" y="59" width="90" height="32" rx="6" fill="#13151B" stroke="#00E5A3" />
          <text x="345" y="78" textAnchor="middle" fill="#00E5A3" fontSize="8.5" fontFamily="JetBrains Mono">CTest RUN</text>
        </svg>
      );

    case 'lockdown':
      return (
        <svg viewBox="0 0 420 200" className="h-full w-full">
          <rect x="44" y="28" width="332" height="144" rx="12" fill="none" stroke="#1F222C" strokeDasharray="6 4" />
          <rect x="64" y="54" width="92" height="92" rx="8" fill="#13151B" stroke={accent} />
          <text x="110" y="94" textAnchor="middle" fill="#F4F1EA" fontSize="9.5" fontFamily="JetBrains Mono">58 ROUTES</text>
          <text x="110" y="110" textAnchor="middle" fill={accent} fontSize="8" fontFamily="JetBrains Mono">AIR-GAPPED</text>

          <line x1="156" y1="100" x2="210" y2="100" stroke={accent} strokeWidth="1.8" />
          <rect x="210" y="54" width="146" height="92" rx="8" fill="#13151B" stroke="#F4F1EA" strokeOpacity="0.25" />
          <text x="283" y="88" textAnchor="middle" fill="#F4F1EA" fontSize="9.5" fontFamily="JetBrains Mono">SQLITE CORE</text>
          <text x="283" y="104" textAnchor="middle" fill="#8E92A0" fontSize="8" fontFamily="JetBrains Mono">31 TABLES · 0 DEPS</text>
          <text x="283" y="120" textAnchor="middle" fill="#00E5A3" fontSize="8" fontFamily="JetBrains Mono">T1+T2 CERTIFIED</text>
        </svg>
      );

    case 'forge':
      return (
        <svg viewBox="0 0 420 200" className="h-full w-full">
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={38 + i * 92}
                y={64}
                width="74"
                height="72"
                rx="8"
                fill="#13151B"
                stroke={i === 1 ? accent : '#1F222C'}
              />
              {i < 3 && (
                <line
                  x1={112 + i * 92}
                  y1={100}
                  x2={130 + i * 92}
                  y2={100}
                  stroke={accent}
                  strokeWidth="1.6"
                />
              )}
            </g>
          ))}
          <text x="75" y="98" textAnchor="middle" fill="#F4F1EA" fontSize="8.5" fontFamily="JetBrains Mono">WAL</text>
          <text x="75" y="112" textAnchor="middle" fill="#8E92A0" fontSize="7.5" fontFamily="JetBrains Mono">APPEND</text>

          <text x="167" y="98" textAnchor="middle" fill={accent} fontSize="8.5" fontFamily="JetBrains Mono">FSYNC</text>
          <text x="167" y="112" textAnchor="middle" fill="#F4F1EA" fontSize="7.5" fontFamily="JetBrains Mono">COMMIT</text>

          <text x="259" y="98" textAnchor="middle" fill="#F4F1EA" fontSize="8.5" fontFamily="JetBrains Mono">CRC32</text>
          <text x="259" y="112" textAnchor="middle" fill="#00E5A3" fontSize="7.5" fontFamily="JetBrains Mono">VERIFY</text>

          <text x="351" y="98" textAnchor="middle" fill="#F4F1EA" fontSize="8.5" fontFamily="JetBrains Mono">TF-IDF</text>
          <text x="351" y="112" textAnchor="middle" fill="#8E92A0" fontSize="7.5" fontFamily="JetBrains Mono">RANK</text>
        </svg>
      );
  }
};
