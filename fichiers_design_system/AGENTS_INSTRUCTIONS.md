 # CONTEXTE IA



# A FAIRE ET PAS FAIRE
 CE QUI PEUT FAIRE "EXPLOSER" TON QUIZ (ET COMMENT L'ÉVITER)
# ❌ Problème 1 : Trop de requêtes API
Si tu ajoutes un leaderboard ou des comptes utilisateurs :

Mauvaise solution : Appeler une API à chaque question

Bonne solution :

Mettre en cache les données (localStorage)

Envoyer seulement à la fin du quiz

Utiliser Cloudflare Workers (100k req/jour gratuit)

# ❌ Problème 2 : Assets trop lourds
Si tu mets des images/vidéos/sounds énormes :

Mauvaise solution : Charger 10 MB de sons/images

Bonne solution :

Compresse les images (TinyPNG, Squoosh)

Utilise des sons courts (< 500 KB)

Lazy load les assets (ne charge que ce qui est nécessaire)

Utilise Cloudflare Images (5k transforms/mois gratuit)


# ❌ Problème 3 : Code JavaScript non optimisé
Si ton JS est mal écrit :

Mauvaise solution : Boucles infinies, timers non nettoyés

Bonne solution :

Bonne solution :
1. Nettoie les timers (clearInterval, clearTimeout)

2. Évite les DOM updates inutiles

3. Utilise requestAnimationFrame pour les animations

4. Minifie ton JS (outil : terser, esbuild)


# ❌ Problème 4 : Pas de CDN
Si tu héberges sur un VPS gratuit (ex: Oracle Free Tier) :

Mauvaise solution : Un seul serveur pour tout le monde

Bonne solution :

Utilise Cloudflare Pages (CDN inclus)


Excellente question ! La **sécurité** et la **performance** sont critiques, surtout si ton quiz devient viral. Voici un guide complet **DOs & DON'Ts** :

***

# 🛡️ **SÉCURITÉ : CHOSES À FAIRE**

## ✅ **1. VALIDATION DES INPUTS (CRITIQUE)**

### **À faire :**

```javascript
// Dans ton Worker (backend)
export default {
  async fetch(request, env) {
    const { pseudo, score, device_id } = await request.json();

    // ✅ Valider le pseudo (max 20 chars, alphanumeric)
    if (!pseudo || pseudo.length > 20 || !/^[a-zA-Z0-9_]+$/.test(pseudo)) {
      return Response.json({ error: 'Pseudo invalide' }, { status: 400 });
    }

    // ✅ Valider le score (nombre positif, max raisonnable)
    if (typeof score !== 'number' || score < 0 || score > 1000) {
      return Response.json({ error: 'Score invalide' }, { status: 400 });
    }

    // ✅ Valider device_id (format attendu)
    if (device_id && !/^device_[a-z0-9]{9}$/.test(device_id)) {
      return Response.json({ error: 'Device ID invalide' }, { status: 400 });
    }

    // ✅ Sanitiser avant insertion DB
    const sanitizedPseudo = pseudo.replace(/[<>]/g, ''); // Éviter XSS
  }
};
```

**Pourquoi ?**
- Évite les **injections SQL** (même si D1 utilise prepared statements)
- Évite les **XSS** (cross-site scripting)
- Évite les **scores fake** (quelqu'un qui envoie 999999)

***

## ✅ **2. RATE LIMITING (ANTI-SPAM)**

### **À faire :**

```javascript
// Utiliser Cloudflare KV pour le rate limiting
export default {
  async fetch(request, env) {
    const ip = request.headers.get('CF-Connecting-IP');
    const key = `rate_limit:${ip}`;

    // Vérifier le nombre de requêtes
    const count = await env.RATE_LIMIT_KV.get(key) || 0;

    if (count > 100) { // Max 100 requêtes/heure
      return Response.json(
        { error: 'Trop de requêtes, réessayez plus tard' },
        { status: 429 } // Too Many Requests
      );
    }

    // Incrémenter le compteur
    await env.RATE_LIMIT_KV.put(key, parseInt(count) + 1, { expirationTtl: 3600 });

    // ... suite du code
  }
};
```

**Dans `wrangler.toml` :**
```toml
[[kv_namespaces]]
binding = "RATE_LIMIT_KV"
id = "xxxxxxxxxxxxxxxx"  # Créer avec: wrangler kv:namespace create RATE_LIMIT_KV
```

**Pourquoi ?**
- Évite qu'un utilisateur **spam ton API**
- Protège contre les **attaques DDoS basiques**
- Limite les **bots qui scrapent ton leaderboard**

***

## ✅ **3. CORS STRICT (PAS DE WILDCARD)**

### **À faire :**

```javascript
// ❌ MAUVAIS (trop permissif)
const corsHeaders = {
  'Access-Control-Allow-Origin': '*'  // N'IMPORTE QUI peut appeler ton API
};

// ✅ BON (restreint à ton domaine)
const corsHeaders = {
  'Access-Control-Allow-Origin': 'https://monquiz.com',
  'Access-Control-Allow-Methods': 'GET, POST',
  'Access-Control-Allow-Headers': 'Content-Type',
};
```

**Pourquoi ?**
- Évite que **n'importe quel site** appelle ton API
- Protège contre les **attaques CSRF**
- Contrôle qui peut accéder à tes données

***

## ✅ **4. AUTHENTIFICATION (POUR ÉCRIRE)**

### **À faire :**

```javascript
// Option 1: Token simple (pour MVP)
const { token, pseudo, score } = await request.json();
const expectedToken = env.API_TOKEN; // Stocké dans les vars d'environnement

if (token !== expectedToken) {
  return Response.json({ error: 'Non autorisé' }, { status: 401 });
}

// Option 2: JWT (plus sécurisé)
import { verify } from 'hono/jwt';

try {
  const payload = await verify(token, env.JWT_SECRET);
  // payload contient user_id, etc.
} catch {
  return Response.json({ error: 'Token invalide' }, { status: 401 });
}
```

**Pourquoi ?**
- Évite que **n'importe qui** sauvegarde des scores
- Permet de **tracker qui fait quoi**
- Nécessaire si tu ajoutes des **comptes utilisateurs**

***

## ✅ **5. LOGGING & MONITORING**

### **À faire :**

```javascript
export default {
  async fetch(request, env) {
    const startTime = Date.now();
    const ip = request.headers.get('CF-Connecting-IP');
    const path = new URL(request.url).pathname;

    try {
      // ... ton code

      // Logger les requêtes (pour debugging et détection d'attaques)
      console.log(`[${new Date().toISOString()}] ${request.method} ${path} - IP: ${ip} - ${Date.now() - startTime}ms`);

    } catch (error) {
      // Logger les erreurs
      console.error(`[ERROR] ${path} - ${error.message}`);

      // Envoyer à un service de monitoring (ex: Sentry)
      // await fetch('https://sentry.io/api/...', { ... });

      throw error;
    }
  }
};
```

**Pourquoi ?**
- Tu peux **détecter des attaques** (pic de requêtes, IPs suspectes)
- Tu peux **debugger** plus facilement
- Tu sais **ce qui se passe** sur ton API

***

## ✅ **6. HONEYPOT (PIÈGE À BOTS)**

### **À faire :**

```javascript
// Ajouter un champ caché dans ton formulaire HTML
<input type="text" name="honeypot" style="display:none" tabindex="-1" autocomplete="off">

// Dans le backend, vérifier que ce champ est vide
const { honeypot, pseudo, score } = await request.json();

if (honeypot) {
  // Un bot a rempli le champ caché → bloquer
  console.warn(`[HONEYPOT] Bot détecté: ${ip}`);
  return Response.json({ error: 'Non autorisé' }, { status: 403 });
}
```

**Pourquoi ?**
- Les **bots remplissent tous les champs**, même cachés
- Les **humains ne voient pas le champ**
- Tu peux **bloquer les bots** facilement

***

## ✅ **7. CLOUDFLARE DDoS PROTECTION (ACTIVÉE PAR DÉFAUT)**

### **À faire :**

1. Va sur [dash.cloudflare.com](https://dash.cloudflare.com)
2. Sélectionne ton domaine
3. Va dans **Security** → **Settings**
4. Active :
   - ✅ **Security Level: Medium** (ou High si attaqué)
   - ✅ **Challenge for suspicious traffic**
   - ✅ **Auto SSL/TLS**
   - ✅ **Web Application Firewall (WAF)**

**Pourquoi ?**
- Cloudflare **bloque les attaques DDoS** automatiquement
- **Filtre le trafic suspect**
- **Gratuit** et activé par défaut

***

# 🚫 **SÉCURITÉ : CHOSES À NE PAS FAIRE**

## ❌ **1. JAMAIS DE SECRETS DANS LE CODE FRONTEND**

```javascript
// ❌ CATASTROPHE (dans script.js)
const API_KEY = 'sk_live_xxxxx';  // N'IMPORTE QUI PEUT LE VOIR
const DB_PASSWORD = 'monmotdepasse';

// ✅ BON (dans le Worker, côté serveur)
const apiKey = env.API_KEY;  // Stocké dans les vars d'environnement Cloudflare
```

**Pourquoi ?**
- Tout le code frontend est **visible par tous** (clic droit → inspecter)
- Les secrets dans le frontend = **vol garanti**
- Utilise **toujours** les vars d'environnement du Worker

***

## ❌ **2. JAMAIS DE CONFIANCE AVEUGLE**

```javascript
// ❌ NAÏF
const { score } = await request.json();
await env.DB.prepare('INSERT INTO scores (score) VALUES (?)').bind(score).run();
// Quelqu'un peut envoyer score: 999999

// ✅ PARANOÏAQUE (BON)
const { score } = await request.json();
if (typeof score !== 'number' || score < 0 || score > 1000) {
  return Response.json({ error: 'Score invalide' }, { status: 400 });
}
```

**Pourquoi ?**
- **Ne fais jamais confiance** aux inputs utilisateurs
- **Toujours valider** côté serveur
- Un utilisateur malveillant **peut tout modifier** (score, pseudo, etc.)

***

## ❌ **3. JAMAIS DE REQUÊTES SQL DYNAMIQUES**

```javascript
// ❌ DANGEREUX (injection SQL possible)
const pseudo = userInput; // "'; DROP TABLE scores; --"
await env.DB.prepare(`INSERT INTO scores (pseudo) VALUES ('${pseudo}')`).run();

// ✅ BON (prepared statements)
await env.DB.prepare('INSERT INTO scores (pseudo) VALUES (?)').bind(userInput).run();
```

**Pourquoi ?**
- Les **injections SQL** peuvent détruire ta DB
- Cloudflare D1 **supporte les prepared statements** → utilise-les toujours
- **Jamais** de concaténation de strings dans les requêtes SQL

***

## ❌ **4. JAMAIS DE STOCKAGE DE DONNÉES SENSIBLES**

```javascript
// ❌ À NE PAS FAIRE
await env.DB.prepare('INSERT INTO users (email, password) VALUES (?, ?)').bind(email, password).run();
// Stocker des mots de passe en clair = SUICIDE

// ✅ BON
import { hash } from 'bcryptjs';
const hashedPassword = await hash(password, 10);
await env.DB.prepare('INSERT INTO users (email, password) VALUES (?, ?)').bind(email, hashedPassword).run();
```

**Pourquoi ?**
- Si ta DB est compromise, **tous les mots de passe sont volés**
- Utilise **toujours** le hachage (bcrypt, argon2)
- Pour un quiz, **ne demande même pas** d'email/mot de passe au début

***

## ❌ **5. JAMAIS DE DEBUG ACTIVÉ EN PROD**

```javascript
// ❌ DANGEREUX
console.log('DB_PASSWORD:', env.DB_PASSWORD); // Affiché dans les logs
return Response.json({ debug: { query, result } }); // Expose ta DB

// ✅ BON
if (env.DEBUG === 'true') { // Uniquement en dev
  console.log('Debug info...');
}
```

**Pourquoi ?**
- Les logs peuvent être **accessibles publiquement**
- Les infos de debug **exposent ta structure**
- Désactive **toujours** en production

***

## ❌ **6. JAMAIS DE TIMEOUT INFINI**

```javascript
// ❌ DANGEREUX (peut faire planter ton Worker)
while (true) {
  // Boucle infinie accidentelle
}

// ✅ BON
const timeout = setTimeout(() => {
  // Gérer le timeout
}, 5000); // Max 5 secondes
```

**Pourquoi ?**
- Cloudflare Workers a un **timeout max de 10ms** (free tier) ou **30s** (paid)
- Une boucle infinie = **Worker bloqué** = **ton site down**
- **Toujours** mettre des timeouts

***

# ⚡ **PERFORMANCE : CHOSES À FAIRE**

## ✅ **1. MINIFIER TON CODE**

### **À faire :**

```bash
# Installer esbuild
npm install -g esbuild

# Minifier le JS frontend
esbuild public/script.js --minify --bundle --outfile=public/script.min.js

# Mettre à jour index.html
<script src="script.min.js"></script>
```

**Pourquoi ?**
- Réduit la taille de **50-70%**
- Charge **plus vite** pour les utilisateurs
- Moins de **bande passante consommée**

***

## ✅ **2. UTILISER LE CACHE NAVIGATEUR**

### **À faire :**

```javascript
// Dans ton Worker (pour les assets statiques)
if (path === '/script.js' || path === '/styles.css') {
  return new Response(asset, {
    headers: {
      'Content-Type': 'application/javascript',
      'Cache-Control': 'public, max-age=31536000', // 1 an
    }
  });
}
```

**Pourquoi ?**
- Le navigateur **garde en cache** tes fichiers
- Les utilisateurs **re-téléchargent pas** à chaque visite
- **90% de bande passante économisée**

***

## ✅ **3. LAZY LOAD DES ASSETS**

### **À faire :**

```javascript
// ❌ Charge tout d'un coup
const sounds = {
  correct: new Howl({ src: ['correct.mp3'] }),
  wrong: new Howl({ src: ['wrong.mp3'] }),
  background: new Howl({ src: ['background.mp3'] }),
};

// ✅ Charge uniquement quand nécessaire
const sounds = {};

function loadSound(name) {
  if (!sounds[name]) {
    sounds[name] = new Howl({ src: [`${name}.mp3`] });
  }
  return sounds[name];
}

// Utiliser
loadSound('correct').play();
```

**Pourquoi ?**
- Ton site charge **plus vite** au début
- Tu ne télécharges **que ce qui est nécessaire**
- Économise **data et temps**

***

## ✅ **4. INDEXER TA BASE DE DONNÉES**

### **À faire :**

```sql
-- Dans schema.sql
CREATE TABLE scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pseudo TEXT NOT NULL,
  score INTEGER NOT NULL,
  device_id TEXT,
  date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ✅ Index pour accélérer les requêtes
CREATE INDEX idx_scores_score ON scores(score DESC);
CREATE INDEX idx_scores_device ON scores(device_id);
CREATE INDEX idx_scores_date ON scores(date DESC);
```

**Pourquoi ?**
- Sans index : **1 seconde** pour chercher un score
- Avec index : **10 millisecondes**
- **100x plus rapide** sur les grosses tables

***

## ✅ **5. PAGINER LE LEADERBOARD**

### **À faire :**

```javascript
// ❌ Charge tous les scores (lent si 100k+ users)
const { results } = await env.DB.prepare('SELECT * FROM scores').all();

// ✅ Charge uniquement le top 10
const { results } = await env.DB.prepare(
  'SELECT pseudo, score FROM scores ORDER BY score DESC LIMIT 10'
).all();

// ✅ Ou pagination
const page = parseInt(url.searchParams.get('page')) || 1;
const limit = 10;
const offset = (page - 1) * limit;

const { results } = await env.DB.prepare(
  'SELECT pseudo, score FROM scores ORDER BY score DESC LIMIT ? OFFSET ?'
).bind(limit, offset).all();
```

**Pourquoi ?**
- Moins de **données transférées**
- Plus **rapide** à charger
- Moins de **lectures DB** (économise ton free tier)

***

## ✅ **6. METTRE EN CACHE LE LEADERBOARD**

### **À faire :**

```javascript
// Utiliser Cloudflare KV pour cacher le leaderboard
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/scores' && request.method === 'GET') {
      // Vérifier si le leaderboard est en cache
      const cached = await env.LEADERBOARD_CACHE.get('leaderboard');

      if (cached) {
        return new Response(cached, {
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'public, max-age=60' // 1 minute
          }
        });
      }

      // Sinon, charger depuis D1
      const { results } = await env.DB.prepare(
        'SELECT pseudo, score FROM scores ORDER BY score DESC LIMIT 10'
      ).all();

      // Mettre en cache
      const response = JSON.stringify({ scores: results });
      await env.LEADERBOARD_CACHE.put('leaderboard', response, { expirationTtl: 60 });

      return new Response(response, {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, max-age=60'
        }
      });
    }
  }
};
```

**Pourquoi ?**
- Au lieu de **1000 lectures DB/minute**, tu as **1 lecture/minute**
- **Économise ton free tier D1** (5M lectures/mois)
- **10x plus rapide** pour les utilisateurs

***

## ✅ **7. COMPRESSER LES IMAGES**

### **À faire :**

```bash
# Utiliser squoosh.app ou tinypng.com
# Ou en CLI :
npm install -g imagemin-cli

imagemin assets/images/* --out-dir=assets/images-optimized
```

**Objectifs :**
- Images < **100 KB** chacune
- Format **WebP** (meilleure compression que PNG/JPG)
- Dimensions **adaptées** (pas d'image 4000x4000 pour un avatar 100x100)

**Pourquoi ?**
- Une image de 5 MB = **5 secondes de chargement** en 4G
- Une image de 50 KB = **0.5 seconde**
- **90% de bande passante économisée**

***

# 🚫 **PERFORMANCE : CHOSES À NE PAS FAIRE**

## ❌ **1. JAMAIS DE BOUCLES SUR TOUTE LA DB**

```javascript
// ❌ CATASTROPHE (lent et coûteux)
const { results } = await env.DB.prepare('SELECT * FROM scores').all();
results.forEach(row => {
  // Traiter 100k lignes une par une
});

// ✅ BON (agrégation SQL)
const { results } = await env.DB.prepare(
  'SELECT COUNT(*) as total, AVG(score) as average FROM scores'
).all();
```

**Pourquoi ?**
- Charger **100k lignes** = **très lent**
- Ça peut **timeout** ton Worker
- Ça **consomme ton quota D1** très vite

***

## ❌ **2. JAMAIS DE REQUÊTES N+1**

```javascript
// ❌ LENT (100 requêtes pour 100 users)
const users = [{id: 1}, {id: 2}, ...]; // 100 users
for (const user of users) {
  const { results } = await env.DB.prepare(
    'SELECT * FROM scores WHERE user_id = ?'
  ).bind(user.id).all(); // 100 requêtes !
}

// ✅ RAPIDE (1 seule requête)
const userIds = users.map(u => u.id).join(',');
const { results } = await env.DB.prepare(
  `SELECT * FROM scores WHERE user_id IN (${userIds})`
).all(); // 1 requête
```

**Pourquoi ?**
- 100 requêtes = **10x plus lent** que 1 requête
- Ça **sature** ta DB
- **Toujours** batcher les requêtes

***

## ❌ **3. JAMAIS DE SYNC BLOCKING**

```javascript
// ❌ BLOQUE TOUT (mauvaise UX)
function loadLeaderboard() {
  const data = fetch('/scores'); // Bloque l'interface
  display(data);
}

// ✅ ASYNC (ne bloque pas)
async function loadLeaderboard() {
  const data = await fetch('/scores');
  display(data);
}
```

**Pourquoi ?**
- Le sync **bloque l'interface** (freeze)
- L'async **laisse l'UI réactive**
- **Toujours** utiliser async/await

***

## ❌ **4. JAMAIS DE POLLING INCESSANT**

```javascript
// ❌ TUE TON API (1000 requêtes/minute)
setInterval(() => {
  fetch('/scores'); // Toutes les secondes
}, 1000);

// ✅ BON (WebSockets ou moins fréquent)
setInterval(() => {
  fetch('/scores'); // Toutes les 30 secondes
}, 30000);

// ✅ MIEUX (WebSockets avec Cloudflare Durable Objects)
// Le serveur push les updates aux clients
```

**Pourquoi ?**
- Polling = **des milliers de requêtes inutiles**
- Ça **sature ton API**
- Utilise **WebSockets** ou **Server-Sent Events** pour du temps réel

***

## ❌ **5. JAMAIS DE STOCKAGE LOCAL TROP GROS**

```javascript
// ❌ DANGEREUX (localStorage limité à 5-10 MB)
const hugeData = { /* 20 MB de données */ };
localStorage.setItem('gameData', JSON.stringify(hugeData));
// → Erreur: QuotaExceededError

// ✅ BON (IndexedDB pour les gros volumes)
const db = await openDB('MyDB', 1, {
  upgrade(db) {
    db.createObjectStore('gameData');
  }
});
await db.put('gameData', 'key', hugeData);
```

**Pourquoi ?**
- localStorage = **5-10 MB max**
- IndexedDB = **pas de limite** (ou très haute)
- Utilise le **bon outil** selon la taille des données

***

# 📊 **RÉCAPITULATIF ULTIME**

## ✅ **TOUJOURS FAIRE :**

| Catégorie | Action | Pourquoi |
|-----------|--------|----------|
| **Sécurité** | Valider TOUS les inputs | Évite injections, XSS, fake scores |
| **Sécurité** | Rate limiting | Évite spam et DDoS |
| **Sécurité** | CORS strict | Contrôle qui appelle ton API |
| **Sécurité** | Secrets dans env vars | Pas de vol de clés API |
| **Sécurité** | Logging | Détection d'attaques + debug |
| **Performance** | Minifier code | -70% de taille |
| **Performance** | Cache navigateur | -90% de bande passante |
| **Performance** | Indexer DB | 100x plus rapide |
| **Performance** | Pagner requêtes | Moins de données transférées |
| **Performance** | Compresser images | Chargement 10x plus vite |

***

## 🚫 **JAMAIS FAIRE :**

| Catégorie | Action | Conséquence |
|-----------|--------|-------------|
| **Sécurité** | Secrets dans le frontend | Vol garanti |
| **Sécurité** | Confiance aveugle aux inputs | Injection SQL, XSS |
| **Sécurité** | SQL dynamique | Injection SQL possible |
| **Sécurité** | MDP en clair | Tous les comptes compromis |
| **Performance** | Boucles sur toute la DB | Timeout, lenteur extrême |
| **Performance** | Requêtes N+1 | 10x plus lent |
| **Performance** | Polling incessant | API saturée |
| **Performance** | Images non compressées | 5 secondes de chargement |

***

# 🎯 **CHECKLIST AVANT DÉPLOIEMENT**

```markdown
## Sécurité
- [ ] Validation des inputs (pseudo, score, device_id)
- [ ] Rate limiting activé (KV)
- [ ] CORS restreint à mon domaine
- [ ] Secrets dans les vars d'environnement
- [ ] Logging activé
- [ ] Honeypot pour bots

## Performance
- [ ] Code minifié (esbuild)
- [ ] Cache-Control headers
- [ ] Index DB créés
- [ ] Leaderboard paginé (LIMIT 10)
- [ ] Leaderboard en cache (KV)
- [ ] Images compressées (< 100 KB)
- [ ] Sons optimisés (< 500 KB)

## Monitoring
- [ ] Cloudflare Analytics activé
- [ ] Logs vérifiés régulièrement
- [ ] Alertes configurées (si pic de trafic)
```

***

# 🚀 **BONUS : OUTILS GRATUITS**

| Outil | Usage | Lien |
|-------|-------|------|
| **Cloudflare WAF** | Protection DDoS | Inclus avec Cloudflare |
| **Sentry** | Monitoring erreurs | [sentry.io](https://sentry.io) (gratuit 5k erreurs/mois) |
| **Uptime Robot** | Monitoring uptime | [uptimerobot.com](https://uptimerobot.com) (gratuit) |
| **Google PageSpeed** | Test performance | [pagespeed.web.dev](https://pagespeed.web.dev) |
| **Security Headers** | Vérifier headers | [securityheaders.com](https://securityheaders.com) |

***

# ✅ **MON CONSEIL FINAL**

Pour ton MVP :

1. **Commence simple** : Validation + CORS + Rate limiting
2. **Ajoute le cache** : KV pour le leaderboard
3. **Minifie** : esbuild pour le frontend
4. **Compresse** : Images et sons
5. **Surveille** : Cloudflare Analytics + logs

**→ Avec ça, tu es protégé à 95% et ultra-rapide !**

***




💡 MES CONSEILS POUR TOI
✅ FAIS :
Héberge sur Cloudflare Pages (ou Netlify/Vercel)

Optimise tes assets (images, sons)

Minifie ton JS/CSS (outil : Vite, esbuild)

Utilise le cache navigateur (Cache-Control headers)

Lazy load les assets lourds

Teste sur mobile (80% de ton trafic viendra de là)

Ajoute un manifest PWA (ton quiz devient installable)

❌ NE FAIS PAS :
Ne mets pas de backend inutile (reste statique tant que possible)

Ne charge pas 10 MB de sons/images

N'utilise pas de jQuery (inutile, alourdit)

Ne fais pas de polling incessant (appels API toutes les secondes)

N'oublie pas le HTTPS (obligatoire pour les PWA)