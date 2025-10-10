'use client';

import Layout from '@/components/Layout';
import Link from 'next/link';

function ResourcesContent() {
  const gitbookUrl = "https://dcard.gitbook.io/dcard-docs/";

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 to-white/30 backdrop-blur-sm">
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Titre principal */}
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-8 text-center bg-black/20 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-xl">
            DCARD Knowledge Hub
            </h1>

          {/* Contenu principal */}
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-xl space-y-6">
            <p className="text-xl text-white/90 leading-relaxed">
              Explorez toute la documentation officielle de DCARD :
              vision, intégration, guides utilisateurs et ressources pour partenaires.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="flex items-start space-x-3 mb-4">
                <span className="text-3xl">💡</span>
                <div>
                  <p className="text-lg text-white/90 font-semibold mb-2">
                    Notre documentation est désormais centralisée sur GitBook – DCARD Hub
                  </p>
                  <p className="text-white/80">
                    Consultez nos guides, notre vision et nos ressources techniques en un seul endroit.
                  </p>
                </div>
              </div>
            </div>

            {/* Bouton d'accès */}
            <div className="flex justify-center pt-6">
              <a
                href={gitbookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span>🔗</span>
                <span>Accéder à la documentation DCARD</span>
              </a>
            </div>
            </div>
          </div>
        </section>
      </div>
  );
}

export default function ResourcesPage() {
  return (
    <Layout>
      <ResourcesContent />
    </Layout>
  );
}