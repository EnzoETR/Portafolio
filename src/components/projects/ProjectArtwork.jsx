// Estudios geométricos provisionales; se reemplazan por capturas reales.
export function ProjectArtwork({ variant }) {
  return (
    <svg className="project-artwork" viewBox="0 0 400 300" fill="none" aria-hidden="true">
      {variant === 0 && (
        <g stroke="currentColor" strokeWidth="1.3">
          <path d="M55 255 160 92h80l105 163M160 92 118 255M240 92l42 163M200 92v18m0 14v25m0 20v36m0 23v27" />
          <ellipse cx="200" cy="154" rx="84" ry="69" />
          <ellipse cx="200" cy="154" rx="66" ry="53" />
          <path d="m137 137 45 14m36 0 45-14m-63 35v34" strokeWidth="6" />
          <circle cx="200" cy="154" r="19" />
          <path d="M57 69h36m-18-18v36M307 69h36m-18-18v36" opacity=".35" />
        </g>
      )}
      {variant === 1 && (
        <g stroke="currentColor" strokeWidth="1.2">
          <path d="m112 83 137-30 48 174-137 30Z" opacity=".3" />
          <path d="m96 99 137-30 48 174-137 30Z" opacity=".5" />
          <path d="M117 56h151v193H117z" fill="var(--tile-bg)" />
          <path d="M138 83h62m-62 13h105M138 122h105m-105 13h75M138 160h105m-105 13h89M138 211h43" />
          <path d="m262 139 7 19 19 7-19 7-7 19-7-19-19-7 19-7Z" fill="var(--tile-bg)" />
        </g>
      )}
      {variant === 2 && (
        <g stroke="currentColor" strokeWidth="1.2">
          <path d="m75 143 125-87 125 87M95 130v114h210V130M120 244v-91h160v91" />
          <path d="M142 175h36v69h-36zm69 0h47v36h-47zm23 0v36m-23-18h47M178 93V64h25" />
          <path d="M58 244h284M64 255h272" opacity=".35" />
          <path d="M53 102h34m-17-17v34M316 83h26m-13-13v26" opacity=".4" />
        </g>
      )}
    </svg>
  )
}
