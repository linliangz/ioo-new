export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load · WOLAB</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 16px/1.5 system-ui, sans-serif; background: #fff; color: #14171c; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; }
      h1 { font-size: 1.5rem; margin: 0 0 0.5rem; }
      p { color: #5c6570; margin: 0 0 1.5rem; }
      a, button { font: inherit; cursor: pointer; text-decoration: none; border: 0; background: #1b4f8a; color: #fff; padding: 0.7rem 1rem; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing, or go back to the WOLAB home page.</p>
      <button type="button" onclick="location.reload()">Try again</button>
      <a href="/">WOLAB home</a>
    </div>
  </body>
</html>`;
}
