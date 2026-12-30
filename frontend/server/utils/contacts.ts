/** Carnet d'adresses CardDAV (Infomaniak Contacts), voir `runtimeConfig.contacts`. */
interface ContactsConfig {
  url: string
  user: string
  password: string
}

/**
 * Ajoute une adresse au carnet Infomaniak (une fiche vCard par contact).
 * `email` doit déjà être validé : il est écrit tel quel dans la vCard.
 */
export const addNewsletterContact = async (config: ContactsConfig, email: string): Promise<void> => {
  const { url, user, password } = config
  if (!url || !user || !password) {
    throw new Error('NUXT_CONTACTS_URL, NUXT_CONTACTS_USER ou NUXT_CONTACTS_PASSWORD manquant')
  }

  // Identifiant dérivé de l'adresse : une même personne n'a jamais deux fiches
  const uid = await sha256Hex(email.toLowerCase())
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `UID:${uid}`,
    `N:${email};;;;`,
    `FN:${email}`,
    `EMAIL;TYPE=INTERNET:${email}`,
    'CATEGORIES:Newsletter',
    `NOTE:Inscription newsletter depuis le site le ${new Date().toISOString().slice(0, 10)}`,
    'END:VCARD',
    '',
  ].join('\r\n')

  const credentials = String.fromCharCode(...new TextEncoder().encode(`${user}:${password}`))
  const { status } = await $fetch.raw(`${url.replace(/\/+$/, '')}/${uid}.vcf`, {
    method: 'PUT',
    headers: {
      'Authorization': `Basic ${btoa(credentials)}`,
      'Content-Type': 'text/vcard; charset=utf-8',
      // N'écrase pas une fiche existante, éventuellement complétée à la main dans Infomaniak
      'If-None-Match': '*',
    },
    body: vcard,
    timeout: 10_000,
    ignoreResponseError: true,
  })

  // 412 : la fiche existe déjà, la personne est donc bien inscrite
  if (status !== 412 && (status < 200 || status >= 300)) {
    throw new Error(`le serveur CardDAV a répondu ${status}`)
  }
}
