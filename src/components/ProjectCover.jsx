import { asset } from '../lib/content.js'

const palette = {
  ink: '#0B1B24',
  panel: '#102A36',
  text: '#F4F7F8',
  muted: '#9DB6C1',
  line: '#DCE8EC',
  accent: '#38BDF8',
}

const mono = "'JetBrains Mono Variable', monospace"
const display = "'Bricolage Grotesque Variable', sans-serif"
const serif = "'Newsreader Variable', serif"

function Grid() {
  return (
    <g stroke={palette.line} strokeOpacity="0.05">
      {Array.from({ length: 20 }, (_, index) => (
        <line key={`v-${index}`} x1={index * 60} y1="0" x2={index * 60} y2="750" />
      ))}
      {Array.from({ length: 13 }, (_, index) => (
        <line key={`h-${index}`} x1="0" y1={index * 60} x2="1200" y2={index * 60} />
      ))}
    </g>
  )
}

function RecordsMotif() {
  return (
    <g>
      <rect
        x="96"
        y="150"
        width="420"
        height="300"
        fill={palette.ink}
        stroke={palette.line}
        strokeOpacity="0.14"
      />
      <text x="120" y="184" fill={palette.muted} fontSize="13" fontFamily={mono}>
        appointments
      </text>
      {Array.from({ length: 7 }, (_, col) =>
        Array.from({ length: 4 }, (_, row) => {
          const active = col === 3 && row === 1
          return (
            <rect
              key={`${col}-${row}`}
              x={120 + col * 52}
              y={210 + row * 52}
              width="40"
              height="40"
              fill={active ? palette.accent : palette.panel}
              stroke={palette.line}
              strokeOpacity={active ? 0 : 0.12}
            />
          )
        }),
      )}

      <rect
        x="580"
        y="150"
        width="460"
        height="300"
        fill={palette.ink}
        stroke={palette.line}
        strokeOpacity="0.14"
      />
      <circle
        cx="636"
        cy="210"
        r="28"
        fill={palette.panel}
        stroke={palette.accent}
        strokeOpacity="0.6"
      />
      <text
        x="636"
        y="217"
        textAnchor="middle"
        fill={palette.accent}
        fontSize="18"
        fontFamily={display}
      >
        A
      </text>
      <rect x="682" y="188" width="220" height="12" fill={palette.line} fillOpacity="0.55" />
      <rect x="682" y="212" width="150" height="8" fill={palette.muted} fillOpacity="0.45" />
      <rect x="610" y="270" width="400" height="1" fill={palette.line} fillOpacity="0.15" />
      {[0, 1, 2, 3].map((index) => (
        <g key={index}>
          <rect
            x="610"
            y={292 + index * 34}
            width={index === 1 ? 210 : 300}
            height="8"
            fill={palette.muted}
            fillOpacity="0.35"
          />
          <rect
            x="930"
            y={292 + index * 34}
            width="80"
            height="8"
            fill={index === 0 ? palette.accent : palette.muted}
            fillOpacity={index === 0 ? 0.9 : 0.3}
          />
        </g>
      ))}

      <rect
        x="96"
        y="480"
        width="944"
        height="72"
        fill={palette.ink}
        stroke={palette.line}
        strokeOpacity="0.14"
      />
      <text x="120" y="522" fill={palette.muted} fontSize="13" fontFamily={mono}>
        prescription
      </text>
      {[0, 1, 2].map((index) => (
        <rect
          key={index}
          x={300 + index * 120}
          y="502"
          width="88"
          height="28"
          rx="14"
          fill={palette.panel}
          stroke={palette.accent}
          strokeOpacity="0.4"
        />
      ))}
    </g>
  )
}

function RoutesMotif() {
  return (
    <g>
      <rect
        x="96"
        y="150"
        width="500"
        height="402"
        fill={palette.ink}
        stroke={palette.line}
        strokeOpacity="0.14"
      />
      <text x="120" y="184" fill={palette.muted} fontSize="13" fontFamily={mono}>
        distribution
      </text>
      <g stroke={palette.accent} strokeOpacity="0.5" strokeDasharray="4 6">
        <path d="M180 360 300 250 430 330 520 230" fill="none" />
        <path d="M300 250 360 430 500 400" fill="none" />
      </g>
      {[
        [180, 360],
        [300, 250],
        [430, 330],
        [520, 230],
        [360, 430],
        [500, 400],
      ].map(([x, y], index) => (
        <g key={index}>
          <circle
            cx={x}
            cy={y}
            r="14"
            fill={palette.panel}
            stroke={palette.accent}
            strokeOpacity="0.8"
          />
          <circle cx={x} cy={y} r="4" fill={palette.accent} />
        </g>
      ))}

      <rect
        x="640"
        y="150"
        width="400"
        height="240"
        fill={palette.ink}
        stroke={palette.line}
        strokeOpacity="0.14"
      />
      <text x="664" y="184" fill={palette.muted} fontSize="13" fontFamily={mono}>
        stock by center
      </text>
      {[60, 100, 140, 90, 170].map((height, index) => (
        <rect
          key={index}
          x={680 + index * 64}
          y={370 - height}
          width="36"
          height={height}
          fill={index === 4 ? palette.accent : palette.panel}
          stroke={palette.line}
          strokeOpacity={index === 4 ? 0 : 0.12}
        />
      ))}

      <rect
        x="640"
        y="420"
        width="400"
        height="132"
        fill={palette.ink}
        stroke={palette.line}
        strokeOpacity="0.14"
      />
      <text x="664" y="454" fill={palette.muted} fontSize="13" fontFamily={mono}>
        invoice
      </text>
      <rect x="664" y="474" width="240" height="8" fill={palette.muted} fillOpacity="0.4" />
      <rect x="664" y="494" width="180" height="8" fill={palette.muted} fillOpacity="0.3" />
      <rect
        x="920"
        y="470"
        width="96"
        height="40"
        fill={palette.accent}
        fillOpacity="0.15"
        stroke={palette.accent}
        strokeOpacity="0.5"
      />
      <text
        x="968"
        y="496"
        textAnchor="middle"
        fill={palette.accent}
        fontSize="13"
        fontFamily={mono}
      >
        paid
      </text>
    </g>
  )
}

function CoursesMotif() {
  return (
    <g>
      <rect
        x="96"
        y="150"
        width="420"
        height="402"
        fill={palette.ink}
        stroke={palette.line}
        strokeOpacity="0.14"
      />
      <text x="120" y="184" fill={palette.muted} fontSize="13" fontFamily={mono}>
        courses
      </text>
      {[0, 1, 2].map((index) => (
        <g key={index}>
          <rect
            x="120"
            y={210 + index * 104}
            width="372"
            height="84"
            fill={palette.panel}
            stroke={index === 1 ? palette.accent : palette.line}
            strokeOpacity={index === 1 ? 0.7 : 0.12}
          />
          <rect
            x="140"
            y={232 + index * 104}
            width="150"
            height="10"
            fill={palette.line}
            fillOpacity="0.55"
          />
          <rect
            x="140"
            y={256 + index * 104}
            width="220"
            height="7"
            fill={palette.muted}
            fillOpacity="0.35"
          />
          <circle
            cx="462"
            cy={252 + index * 104}
            r="12"
            fill="none"
            stroke={index === 1 ? palette.accent : palette.muted}
            strokeOpacity={index === 1 ? 1 : 0.4}
          />
        </g>
      ))}

      <rect
        x="560"
        y="150"
        width="480"
        height="402"
        fill={palette.ink}
        stroke={palette.line}
        strokeOpacity="0.14"
      />
      <text x="584" y="184" fill={palette.muted} fontSize="13" fontFamily={mono}>
        grades
      </text>
      <rect x="584" y="210" width="432" height="36" fill={palette.panel} />
      <text x="600" y="233" fill={palette.muted} fontSize="12" fontFamily={mono}>
        student
      </text>
      <text x="900" y="233" fill={palette.muted} fontSize="12" fontFamily={mono}>
        grade
      </text>
      {[0, 1, 2, 3, 4].map((index) => (
        <g key={index}>
          <rect
            x="584"
            y={260 + index * 48}
            width="432"
            height="1"
            fill={palette.line}
            fillOpacity="0.12"
          />
          <rect
            x="600"
            y={276 + index * 48}
            width={120 + index * 20}
            height="8"
            fill={palette.muted}
            fillOpacity="0.35"
          />
          <rect
            x="900"
            y={270 + index * 48}
            width="52"
            height="20"
            fill={index === 2 ? palette.accent : palette.panel}
            fillOpacity={index === 2 ? 0.9 : 1}
          />
        </g>
      ))}
      <rect x="584" y="500" width="432" height="1" fill={palette.line} fillOpacity="0.12" />
      <text x="584" y="528" fill={palette.muted} fontSize="12" fontFamily={mono}>
        enrollment progress
      </text>
      <rect x="584" y="542" width="432" height="6" fill={palette.panel} />
      <rect x="584" y="542" width="300" height="6" fill={palette.accent} />
    </g>
  )
}

const motifs = {
  records: RecordsMotif,
  routes: RoutesMotif,
  courses: CoursesMotif,
}

export default function ProjectCover({ project }) {
  if (project.cover) {
    return (
      <img
        className="project-cover"
        src={asset(project.cover)}
        alt={`${project.title} preview`}
        loading="lazy"
        width="1200"
        height="750"
      />
    )
  }

  const Motif = motifs[project.motif] || RecordsMotif

  return (
    <svg
      className="project-cover"
      viewBox="0 0 1200 750"
      role="img"
      aria-label={`${project.title} cover`}
    >
      <rect width="1200" height="750" fill={palette.ink} />
      <Grid />
      <rect
        x="56"
        y="56"
        width="1088"
        height="638"
        fill={palette.panel}
        stroke={palette.line}
        strokeOpacity="0.16"
      />
      <rect x="56" y="56" width="1088" height="52" fill={palette.ink} fillOpacity="0.45" />
      <circle cx="84" cy="82" r="5" fill={palette.accent} />
      <circle cx="104" cy="82" r="5" fill={palette.line} fillOpacity="0.35" />
      <circle cx="124" cy="82" r="5" fill={palette.line} fillOpacity="0.35" />
      <text x="160" y="88" fill={palette.muted} fontSize="13" fontFamily={mono}>
        {project.subtitle}
      </text>

      <Motif />

      <text
        x="96"
        y="620"
        fill={palette.text}
        fontSize="52"
        fontWeight="700"
        letterSpacing="-1.5"
        fontFamily={display}
      >
        {project.title}
      </text>
      <text x="96" y="656" fill={palette.muted} fontSize="22" fontFamily={serif}>
        {project.subtitle}
      </text>
      <text
        x="1104"
        y="646"
        textAnchor="end"
        fill={palette.accent}
        fontSize="13"
        fontFamily={mono}
      >
        {project.year}
      </text>
    </svg>
  )
}
