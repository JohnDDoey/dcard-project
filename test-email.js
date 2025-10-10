// Script de test pour l'email automatique
// À exécuter après le déploiement pour tester la fonction

const testEmailFunction = async () => {
  const testData = {
    email: 'test@example.com',
    region: 'Europe',
    ageRange: '26-35',
    comment: 'Test depuis le script de test'
  };

  try {
    console.log('🧪 Test de la fonction email...');
    console.log('📧 Données de test:', testData);

    const response = await fetch('/.netlify/functions/send-welcome-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Email envoyé avec succès !');
      console.log('📨 Résultat:', result);
    } else {
      console.error('❌ Erreur lors de l\'envoi:', result);
    }
  } catch (error) {
    console.error('❌ Erreur de connexion:', error);
  }
};

// Instructions d'utilisation
console.log(`
🚀 INSTRUCTIONS DE TEST :

1. Ouvrez la console du navigateur sur votre site déployé
2. Copiez et collez ce script
3. Exécutez : testEmailFunction()

OU

1. Dans la console du navigateur :
fetch('/.netlify/functions/send-welcome-email', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'votre-email@test.com',
    region: 'Europe'
  })
}).then(r => r.json()).then(console.log)

🔧 VÉRIFICATIONS :
- Variables d'environnement configurées dans Netlify
- EMAIL_USER et EMAIL_PASS définis
- Site redéployé après ajout des variables
`);

// Export pour utilisation dans la console
window.testEmailFunction = testEmailFunction;


