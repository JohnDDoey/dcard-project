const nodemailer = require('nodemailer');

exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const { email, region, ageRange, comment } = JSON.parse(event.body);

    // Validate required fields
    if (!email) {
      return {
        statusCode: 400,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ error: 'Email is required' }),
      };
    }

    // Create transporter using environment variables
    const transporter = nodemailer.createTransporter({
      host: 'smtp.mail.yahoo.com',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER, // dcard.int@yahoo.com
        pass: process.env.EMAIL_PASS, // Your Yahoo password
      },
    });

    // Email template
    const emailTemplate = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bienvenue chez DCARD</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8f9fa;
        }
        .container {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 15px;
            padding: 40px;
            color: white;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
        }
        .logo {
            font-size: 2.5em;
            font-weight: bold;
            margin-bottom: 10px;
            background: linear-gradient(45deg, #00ff88, #0088ff);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        .content {
            background: rgba(255,255,255,0.1);
            border-radius: 10px;
            padding: 30px;
            margin: 20px 0;
            backdrop-filter: blur(10px);
        }
        .highlight {
            background: rgba(0,255,136,0.2);
            padding: 15px;
            border-radius: 8px;
            margin: 20px 0;
            border-left: 4px solid #00ff88;
        }
        .cta-button {
            display: inline-block;
            background: linear-gradient(45deg, #00ff88, #0088ff);
            color: white;
            padding: 12px 25px;
            text-decoration: none;
            border-radius: 25px;
            font-weight: bold;
            margin: 10px 5px;
            transition: transform 0.3s ease;
        }
        .cta-button:hover {
            transform: translateY(-2px);
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            font-size: 0.9em;
            opacity: 0.8;
        }
        .globe-emoji {
            font-size: 2em;
            margin: 0 10px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">DCARD</div>
            <h1>Merci de rejoindre l'aventure DCARD <span class="globe-emoji">🌍</span></h1>
        </div>
        
        <div class="content">
            <p><strong>Bonjour,</strong></p>
            
            <p>Merci pour votre intérêt pour DCARD — la solution qui reconnecte les diasporas à leurs racines autrement.</p>
            
            <div class="highlight">
                <p><strong>Votre inscription a été enregistrée avec succès !</strong></p>
                <p>📍 Région : ${region || 'Non spécifiée'}</p>
                ${ageRange ? `<p>👤 Tranche d'âge : ${ageRange}</p>` : ''}
            </div>
            
            <p>Nous vous tiendrons informé(e) en avant-première des prochaines étapes, du lancement de la version bêta et des opportunités de collaboration.</p>
            
            <p><strong>D'ici là, vous pouvez :</strong></p>
            <ul>
                <li>👉 Découvrir notre vision sur <a href="https://dcard.gitbook.io/dcard-docs/" style="color: #00ff88; text-decoration: none;">GitBook / Ressources</a></li>
                <li>👉 Suivre nos avancées sur nos réseaux sociaux</li>
                <li>👉 Explorer notre globe interactif sur le site</li>
            </ul>
            
            <div style="text-align: center; margin: 30px 0;">
                <a href="https://dcard.gitbook.io/dcard-docs/" class="cta-button">📚 Découvrir GitBook</a>
                <a href="https://dcard-coupon.netlify.app" class="cta-button">🌍 Revenir au site</a>
            </div>
        </div>
        
        <div class="footer">
            <p><strong>À très bientôt,</strong><br>
            L'équipe DCARD</p>
            <p>📍 Connecter la diaspora autrement.</p>
            <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.3); margin: 20px 0;">
            <p style="font-size: 0.8em; opacity: 0.7;">
                (Ce message est automatique — vous pouvez simplement répondre à ce mail si vous souhaitez nous contacter directement.)
            </p>
        </div>
    </div>
</body>
</html>
    `;

    // Email options
    const mailOptions = {
      from: `"DCARD Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Merci de rejoindre l\'aventure DCARD 🌍',
      html: emailTemplate,
      text: `
Merci de rejoindre l'aventure DCARD 🌍

Bonjour,

Merci pour votre intérêt pour DCARD — la solution qui reconnecte les diasporas à leurs racines autrement.

Votre inscription a été enregistrée avec succès !
📍 Région : ${region || 'Non spécifiée'}
${ageRange ? `👤 Tranche d'âge : ${ageRange}` : ''}

Nous vous tiendrons informé(e) en avant-première des prochaines étapes, du lancement de la version bêta et des opportunités de collaboration.

D'ici là, vous pouvez :
👉 Découvrir notre vision sur GitBook : https://dcard.gitbook.io/dcard-docs/
👉 Suivre nos avancées sur nos réseaux sociaux
👉 Explorer notre globe interactif sur le site

À très bientôt,
L'équipe DCARD
📍 Connecter la diaspora autrement.

(Ce message est automatique — vous pouvez simplement répondre à ce mail si vous souhaitez nous contacter directement.)
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        success: true, 
        message: 'Welcome email sent successfully' 
      }),
    };

  } catch (error) {
    console.error('Error sending welcome email:', error);
    
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        error: 'Failed to send welcome email',
        details: error.message 
      }),
    };
  }
};
