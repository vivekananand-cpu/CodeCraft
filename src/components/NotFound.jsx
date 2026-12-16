import BackgroundAmbient from "./BackgroundAmbient";
import { useLang } from "../i18n/LanguageContext";

export default function NotFound() {
  const { t } = useLang();
  return (
    <>
      <BackgroundAmbient />
      <main className="not-found-wrap">
        <div className="not-found-card">
          <span className="not-found-code">404 // ROUTE_NOT_FOUND</span>
          <h1>{t.notFound.title}</h1>
          <p>{t.notFound.body}</p>
          <a href="/" className="btn btn-primary">{t.notFound.home}</a>
        </div>
      </main>
    </>
  );
}
