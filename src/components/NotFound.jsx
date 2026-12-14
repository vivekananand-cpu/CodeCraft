import BackgroundAmbient from "./BackgroundAmbient";

export default function NotFound() {
  return (
    <>
      <BackgroundAmbient />
      <main className="not-found-wrap">
        <div className="not-found-card">
          <span className="not-found-code">404 // ROUTE_NOT_FOUND</span>
          <h1>Looks like this page took a wrong turn.</h1>
          <p>Head back to the CodeCraft homepage to explore DSA, Python, Full-Stack Web Development &amp; Java classes.</p>
          <a href="/" className="btn btn-primary">Back to Home</a>
        </div>
      </main>
    </>
  );
}
