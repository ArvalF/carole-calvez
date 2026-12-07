/** Un lien est externe s'il porte un protocole (http, mailto, tel…) */
export const isExternalUrl = (url: string): boolean => /^[a-z][a-z\d+.-]*:/i.test(url)
