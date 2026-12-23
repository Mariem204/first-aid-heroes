# Atelier 3D

Sources des avatars et des icônes 3D du site (modèles originaux, dessinés en code).

1. `npm install --no-save three` dans ce dossier
2. `node server.mjs`, puis ouvrir http://localhost:5199
3. Dans la console : `await K.shootKid('doctor', { name: 'avatar-doctor' })` ou `await I.shootIcon('star', { name: 'icon-star' })`
4. Les images arrivent dans `out/` ; les copier sans leur préfixe dans `frontend/src/assets/3d/avatars` ou `icons`

## Coloriages

`await L.sheet('call')` dessine une scène de `lines.js` au trait (`sheet-call.webp` dans `out/`). La copier sans son préfixe dans `frontend/src/assets/coloring`.

## Histoires animées

`stories.js` contient les décors et les poses des vidéos des missions.
`await S.pose('lina-wave')`, `await S.place('home')` ou `await S.asleep()` créent `story-….webp` dans `out/` ;
les copier dans `frontend/src/assets/story` sans le préfixe `story-` (ni `place-`).
Le casque du logo : `await I2.shootIcon2('rescue', { name: 'icon-rescue' })`.
