// Runs on the fallback host (app.pickleducks.com) when the app is not installed:
// the same path is forwarded to the website, so the existing /game/<id> and
// /g/<token> routes handle the visitor exactly as they do today.
location.replace(
  "https://pickleducks.com" + location.pathname + location.search + location.hash
);