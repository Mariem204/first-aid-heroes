# Serveur de First Aid Heroes

Il garde les comptes par email, les quiz Premium, les parties en direct et les cas vécus. Il n'a besoin d'aucun paquet : seulement Node 24.

```bash
npm run dev     # serveur sur http://localhost:3001
npm run seed    # comptes d'essai (voir src/seed.js), pour cet ordinateur seulement
npm test        # tests
npm run admin -- adresse@email.com   # donne le rôle admin à un compte existant
```

Pendant le développement, le site (`frontend`, `npm run dev`) envoie les adresses `/api` à ce serveur.

En ligne : lancer `npm run build` dans `frontend`, puis `HOST=0.0.0.0 npm start` ici. Le serveur donne alors le site et l'API à la même adresse. Il faut du HTTPS, et garder le dossier `data` (la base), qui n'est jamais envoyé sur GitHub.

Les parties en direct sont en mémoire : un redémarrage les arrête. Il faut donc un seul serveur.
