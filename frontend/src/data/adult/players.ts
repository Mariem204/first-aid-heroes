// La place d'un joueur est gardée dans l'onglet : recharger la page ne le sort pas de la partie.
const playerKey = (code: string) => `first-aid-live:${code}`
export const getPlayer = (code: string) => sessionStorage.getItem(playerKey(code)) ?? undefined
export const savePlayer = (code: string, player: string) => sessionStorage.setItem(playerKey(code), player)
export const forgetPlayer = (code: string) => sessionStorage.removeItem(playerKey(code))
