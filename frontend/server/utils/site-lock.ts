/** Verrou temporaire « site en développement » (voir `server/middleware/site-lock.ts`). */
export const SITE_LOCK_COOKIE = 'carole_site_lock'
export const SITE_LOCK_MAX_AGE = 60 * 60 * 24 * 30

/** Valeur du cookie d'accès : dérivée du mot de passe, le changer redemande donc le mot de passe à tous. */
export const siteLockToken = async (password: string): Promise<string> => {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`carole-site-lock:${password}`))
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
}

/** Page autonome : ne dépend ni de Vue ni de Strapi, et ne laisse rien filtrer du site. */
export const siteLockPage = (invalid: boolean): string => `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Interface en cours de développement · Bureau Carole Calvez</title>
<style>
  *, ::before, ::after { box-sizing: border-box; margin: 0; }
  html { -webkit-text-size-adjust: 100%; }
  body {
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2.5rem;
    min-height: 100svh; padding: 1.625rem; background: #fff; color: #000; text-align: center;
    font: 1.0625rem/1.25rem "EB Garamond", Garamond, Georgia, serif; -webkit-font-smoothing: antialiased;
  }
  .logo { font: 700 1rem/1.125rem "Helvetica Neue", Arial, sans-serif; }
  h1 { font-size: 1.4375rem; line-height: 1.75rem; font-weight: 400; text-wrap: balance; }
  form { width: 100%; max-width: 20rem; font: 1rem/1.25rem "Helvetica Neue", Arial, sans-serif; }
  .field { display: flex; align-items: baseline; gap: 1rem; border-bottom: 1px solid #000; padding-bottom: .25rem; }
  .field:focus-within { box-shadow: 0 1px 0 #000; }
  input, button { font: inherit; color: inherit; background: none; border: 0; border-radius: 0; padding: .25rem 0; }
  input { flex: 1; min-width: 0; }
  input:focus { outline: none; }
  input::placeholder { color: rgb(0 0 0 / .6); opacity: 1; }
  button { cursor: pointer; }
  button:focus-visible { outline: 1px solid #000; outline-offset: 2px; }
  .error { margin-top: .75rem; font-size: .8125rem; text-align: left; }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  @media (width >= 64rem) { h1 { font-size: 1.875rem; line-height: 2.1875rem; } }
</style>
</head>
<body>
<p class="logo">Bureau Carole Calvez</p>
<main>
  <h1>Interface en cours de développement</h1>
</main>
<form method="post">
  <div class="field">
    <label class="sr-only" for="password">Mot de passe</label>
    <input id="password" name="password" type="password" placeholder="Mot de passe" autocomplete="current-password" required autofocus${invalid ? ' aria-invalid="true" aria-describedby="error"' : ''}>
    <button type="submit">Entrer</button>
  </div>
  ${invalid ? '<p class="error" id="error" role="alert">Mot de passe incorrect</p>' : ''}
</form>
</body>
</html>
`
