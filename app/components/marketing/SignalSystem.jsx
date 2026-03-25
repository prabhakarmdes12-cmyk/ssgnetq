export default function SignalSystem({ className = '' }) {
  return (
    <div className={`signal-system ${className}`.trim()} aria-hidden>
      <span className="orbit orbit-1">
        <span className="orbit-dot" />
      </span>
      <span className="orbit orbit-2 orbit-reverse">
        <span className="orbit-dot" />
      </span>
      <span className="orbit orbit-3">
        <span className="orbit-dot" />
      </span>
      <span className="trace trace-a" />
      <span className="trace trace-b" />
      <span className="trace trace-c" />
    </div>
  );
}
