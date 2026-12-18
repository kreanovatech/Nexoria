import { MaskedHeadline, Reveal } from '../components/Motion.jsx'
import { siteInfo } from '../content.js'
import { Link } from '../router.jsx'

export function LegalPage() {
  return (
    <div>
      <section className="py-14 lg:py-20">
        <div className="site-container max-w-[780px]">
          <Reveal>
            <p className="eyebrow mb-4 text-muted">Informations légales</p>
          </Reveal>
          <MaskedHeadline
            immediate
            lines={['Mentions légales']}
            className="text-h1 mb-5"
          />
          <Reveal delay={1}>
            <p className="text-intro text-muted">
              Informations relatives à l’éditeur du site {siteInfo.name} et à la
              propriété de ses contenus.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line py-12 sm:py-16 lg:py-20">
        <div className="site-container max-w-[780px] space-y-6">
          <Reveal>
            <div className="card p-6 sm:p-8">
              <h2 className="text-h3 mb-3">1. Éditeur du site</h2>
              <div className="text-body space-y-2 text-muted">
                <p>
                  <strong className="text-ink">Dénomination :</strong> {siteInfo.name} — « {siteInfo.tagline} »
                </p>
                <p>
                  <strong className="text-ink">Activité :</strong> Entreprise de
                  services numériques (développement web et applicatif,
                  automatisation WhatsApp, création de contenu, design graphique,
                  montage vidéo, gestion des réseaux sociaux).
                </p>
                <p>
                  <strong className="text-ink">Adresse :</strong> {siteInfo.addressLine1},{' '}
                  {siteInfo.addressLine2}, {siteInfo.country}.
                </p>
                <p>
                  <strong className="text-ink">Contact :</strong>{' '}
                  <a href={`mailto:${siteInfo.email}`} className="font-semibold text-ink underline">
                    {siteInfo.email}
                  </a>
                </p>
                <p>
                  <strong className="text-ink">Direction :</strong> Esdras Thychel
                  MBOULOUKOUE (CEO), Samuel YOKA (Directeur technique), Maria
                  BAKEKOLO (Directrice créative).
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="card p-6 sm:p-8">
              <h2 className="text-h3 mb-3">2. Propriété intellectuelle</h2>
              <p className="text-body text-muted">
                L’ensemble des éléments présents sur ce site (marque Nexoria,
                symbole, charte graphique, textes, visuels et code source) est
                protégé. Toute reproduction ou diffusion sans autorisation
                écrite préalable est interdite.
              </p>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className="card p-6 sm:p-8">
              <h2 className="text-h3 mb-3">3. Responsabilité</h2>
              <p className="text-body text-muted">
                Nexoria veille à l’exactitude des informations présentées sur ce
                site. Chaque projet fait l’objet d’un cadrage et de conditions
                écrites dédiées avant exécution.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export function PrivacyPage() {
  return (
    <div>
      <section className="py-14 lg:py-20">
        <div className="site-container max-w-[780px]">
          <Reveal>
            <p className="eyebrow mb-4 text-muted">Données & confidentialité</p>
          </Reveal>
          <MaskedHeadline
            immediate
            lines={['Politique de confidentialité']}
            className="text-h1 mb-5"
          />
          <Reveal delay={1}>
            <p className="text-intro text-muted">
              Comment {siteInfo.name} traite vos demandes et protège vos
              informations.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line py-12 sm:py-16 lg:py-20">
        <div className="site-container max-w-[780px] space-y-6">
          <Reveal>
            <div className="card p-6 sm:p-8">
              <h2 className="text-h3 mb-3">1. Fonctionnement du formulaire</h2>
              <p className="text-body text-muted">
                Ce site vitrine fonctionne sans base de données de suivi cachée :
                lorsque vous validez le formulaire de contact, votre navigateur
                ouvre votre client de messagerie avec un message prérempli à
                destination de <strong className="text-ink">{siteInfo.email}</strong>.
              </p>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="card p-6 sm:p-8">
              <h2 className="text-h3 mb-3">2. Finalité des échanges</h2>
              <p className="text-body text-muted">
                Les informations transmises par e-mail (nom, coordonnées,
                description du besoin) servent uniquement à répondre à votre
                demande et à préparer le cadrage de votre projet.
              </p>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className="card p-6 sm:p-8">
              <h2 className="text-h3 mb-3">3. Vos droits</h2>
              <p className="text-body text-muted">
                Conformément aux dispositions applicables en République du Congo
                (loi n° 29-2019 sur la protection des données à caractère
                personnel), vous pouvez demander l’accès, la rectification ou la
                suppression de vos échanges en écrivant à{' '}
                <a href={`mailto:${siteInfo.email}`} className="font-semibold text-ink underline">
                  {siteInfo.email}
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export function NotFoundPage() {
  return (
    <section className="py-24 lg:py-32">
      <div className="site-container flex flex-col items-center text-center">
        <p className="eyebrow mb-4 text-muted">404</p>
        <h1 className="text-h1 mb-4">Page introuvable</h1>
        <p className="text-intro mb-8 max-w-[460px] text-muted">
          La page demandée n’existe pas ou a été déplacée.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            Retour à l’accueil
          </Link>
          <Link to="/services" className="btn btn-outline">
            Voir nos services
          </Link>
        </div>
      </div>
    </section>
  )
}
