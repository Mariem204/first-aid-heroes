import { createApp } from './app.js'

const port = Number(process.env.PORT ?? 3001)
// Par défaut, le serveur répond seulement à cet ordinateur. Mettre HOST=0.0.0.0 chez un hébergeur.
const host = process.env.HOST ?? '127.0.0.1'
createApp().listen(port, host, () => console.log(`Serveur prêt : http://localhost:${port}`))
