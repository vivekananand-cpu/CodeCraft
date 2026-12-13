export default function Toast({ text, isError, visible }) {
  return (
    <div className={`toast-alert${isError ? " error" : ""}`} role="status" aria-live="polite" hidden={!visible}>
      {text}
    </div>
  );
}
