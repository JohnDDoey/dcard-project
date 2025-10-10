# Configuration Email Automatique DCARD

## 📧 Variables d'environnement nécessaires

Pour que le système d'email automatique fonctionne, vous devez configurer ces variables d'environnement dans Netlify :

### 1. Dans Netlify Dashboard :
1. Allez dans **Site settings** → **Environment variables**
2. Ajoutez ces variables :

```
EMAIL_USER = votre-email@gmail.com
EMAIL_PASS = votre-mot-de-passe-application
```

### 2. Configuration Gmail (recommandé) :

#### Pour Gmail :
1. **Activez l'authentification à 2 facteurs** sur votre compte Gmail
2. **Générez un mot de passe d'application** :
   - Allez dans Paramètres Google → Sécurité
   - Activez la validation en 2 étapes
   - Générez un mot de passe d'application pour "Mail"
   - Utilisez ce mot de passe (pas votre mot de passe Gmail normal)

#### Alternative - Services email dédiés :
- **SendGrid** : Plus professionnel, gratuit jusqu'à 100 emails/jour
- **Mailgun** : Excellent pour les applications
- **Amazon SES** : Économique pour gros volumes

### 3. Test de la fonction :
Une fois déployé, testez avec :
```bash
curl -X POST https://votre-site.netlify.app/.netlify/functions/send-welcome-email \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","region":"Europe"}'
```

## 🎨 Template Email

L'email inclut :
- ✅ Design responsive et moderne
- ✅ Logo DCARD stylisé
- ✅ Informations personnalisées (région, âge)
- ✅ Liens vers GitBook et le site
- ✅ Version texte et HTML
- ✅ Message automatique professionnel

## 🔧 Personnalisation

Pour modifier le template email, éditez le fichier :
`landingdcard/netlify/functions/send-welcome-email.js`

### Sections personnalisables :
- **Objet** : Ligne 78
- **Contenu** : Lignes 80-150
- **Design** : CSS dans `<style>` (lignes 10-50)
- **Liens** : URLs dans le template

## 🚀 Déploiement

1. **Commit et push** les changements
2. **Configurez les variables d'environnement** dans Netlify
3. **Redeployez** le site
4. **Testez** le formulaire

## 📊 Monitoring

Les logs des emails sont visibles dans :
- **Netlify Functions** → **Function logs**
- **Console du navigateur** (côté client)

## 🛠️ Dépannage

### Erreurs courantes :
1. **"Invalid login"** : Vérifiez EMAIL_USER et EMAIL_PASS
2. **"Function timeout"** : Augmentez le timeout dans netlify.toml
3. **"CORS error"** : Vérifiez les headers dans la fonction

### Solutions :
```toml
# netlify.toml
[functions]
  timeout = 10
```


