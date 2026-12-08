export default function Toast({ msg, error = false, show = false }) {
  return (
    <div
      className={`toast ${show ? 'show' : ''} ${error ? 'error' : ''}`}
      role={error ? 'alert' : 'status'}
      aria-live="polite"
    >
      {msg}
    </div>
  );
}