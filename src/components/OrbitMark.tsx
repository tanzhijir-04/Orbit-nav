type OrbitMarkProps = {
  className?: string
}

function OrbitMark({ className = '' }: OrbitMarkProps) {
  return <span className={`orbit-mark ${className}`.trim()} role="img" aria-label="Orbit Nav logo">
    <span className="orbit-mark__ring" aria-hidden="true"><i /></span>
  </span>
}

export default OrbitMark
