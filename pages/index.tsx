import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, CheckCircle2, Mail, MapPin, Users, Eye, FileText,
  Handshake, Megaphone, Scale, Heart, Sparkles, Vote, Building2,
} from 'lucide-react';
import { PROJECT_PILLARS, DATA_INDICATORS } from '../constants';

const SLOGAN =
  "Pour une mairie indépendante, solidaire et pilotée par ses habitants de Vénissieux.";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block bg-orange-500 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
    {children}
  </span>
);

const PageHeader = ({
  eyebrow, title, lead, dark = false,
}: { eyebrow: string; title: string; lead: string; dark?: boolean }) => (
  <section className={dark ? 'bg-slate-900 text-white' : 'bg-white border-b border-slate-200'}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className={`text-3xl md:text-5xl font-extrabold tracking-tight mb-6 ${dark ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h1>
      <p className={`text-lg md:text-xl max-w-3xl ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{lead}</p>
    </div>
  </section>
);

/* ============================ ACCUEIL ============================ */

export const Home = () => (
  <>
    <section className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <Eyebrow>Municipales 2026 · Vénissieux</Eyebrow>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
          Ahmed <span className="text-orange-500">Matar</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mb-10 italic">« {SLOGAN} »</p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/projet"
            className="inline-flex items-center gap-2 bg-orange-500 text-white px-7 py-3.5 rounded-full font-bold hover:bg-orange-600 transition-all shadow-lg active:scale-95"
          >
            Découvrir le projet <ArrowRight size={18} />
          </Link>
          <Link
            to="/agir"
            className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-7 py-3.5 rounded-full font-bold hover:border-orange-500 hover:text-orange-500 transition-all"
          >
            Rejoindre le mouvement
          </Link>
        </div>
      </div>
    </section>

    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">
          Les finances de la ville · comptes 2025 · source : OFGL
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DATA_INDICATORS.map((d) => (
            <div key={d.label} className="border border-slate-200 rounded-2xl p-6 hover:border-orange-500 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                {d.icon}
                <span className="text-sm font-semibold text-slate-600 leading-tight">{d.label}</span>
              </div>
              <div className="text-3xl font-extrabold text-slate-900">{d.value}</div>
              <div className="text-sm font-semibold text-orange-500 mt-1">{d.trend}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-6">
          Source : OFGL, comptes 2025 (budget principal et annexes consolidés) ; compte financier unique voté en conseil municipal le 15/06/2026.
        </p>
      </div>
    </section>

    <section className="bg-slate-50 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Les 4 piliers du projet</h2>
        <p className="text-slate-600 mb-12 max-w-2xl">
          Quatre priorités, des engagements mesurables, et un suivi publié chaque trimestre.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECT_PILLARS.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-5">{p.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{p.title}</h3>
              <p className="text-slate-600 leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Link
            to="/projet"
            className="inline-flex items-center gap-2 text-orange-500 font-bold hover:gap-3 transition-all"
          >
            Voir le détail des engagements <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>

    <section className="bg-slate-900 text-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-2xl md:text-3xl font-bold leading-relaxed mb-8">
          « Une mairie ne doit pas décider <span className="text-orange-500">à la place</span> des habitants,
          elle doit décider <span className="text-orange-500">avec</span> eux. »
        </p>
        <Link
          to="/methode"
          className="inline-flex items-center gap-2 bg-orange-500 text-white px-7 py-3.5 rounded-full font-bold hover:bg-orange-600 transition-all"
        >
          Notre méthode : la démocratie permanente <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  </>
);

/* ============================ MON PROJET ============================ */

export const Project = () => (
  <>
    <PageHeader
      eyebrow="Mon projet"
      title="Quatre piliers, des engagements mesurables"
      lead="Chaque engagement ci-dessous est daté, chiffré et suivi publiquement. Ce qui n'est pas mesuré n'est pas tenu."
      dark
    />
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {PROJECT_PILLARS.map((pillar) => (
          <article key={pillar.id} className="border-l-4 border-orange-500 pl-6 md:pl-10">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0">{pillar.icon}</div>
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">{pillar.title}</h2>
                <p className="text-slate-600 mt-2 text-lg">{pillar.description}</p>
              </div>
            </div>
            <ul className="space-y-3 mt-6">
              {pillar.details.map((d) => (
                <li key={d} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-orange-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700 leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
    <section className="bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-8 border border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-3">
            <Scale size={22} className="text-orange-500" /> La règle que nous nous imposons
          </h3>
          <p className="text-slate-600 leading-relaxed">
            Tout engagement pris ici fait l'objet d'un indicateur public, mis à jour chaque trimestre.
            Un engagement non tenu est annoncé comme tel, avec sa raison — pas discrètement retiré du site.
          </p>
        </div>
      </div>
    </section>
  </>
);

/* ============================ DÉMOCRATIE PERMANENTE ============================ */

const MECHANISMS = [
  {
    title: 'Budget participatif',
    share: '5 % de l’investissement',
    howItWorks:
      "Les habitants proposent des projets, puis votent sur leur affectation. Le budget est inscrit au budget municipal dès le premier exercice.",
    benefit: 'Les priorités réelles des quartiers sortent du seul bureau du maire.',
    icon: <Vote size={26} className="text-orange-500" />,
  },
  {
    title: 'Référendum d’initiative citoyenne local',
    howItWorks:
      "Au-delà d’un seuil de signatures d’habitants, une décision municipale majeure est soumise au vote de la population.",
    benefit: 'Aucune décision structurante ne passe sans les habitants.',
    icon: <Scale size={26} className="text-orange-500" />,
  },
  {
    title: 'Assemblées citoyennes tirées au sort',
    howItWorks:
      "Des assemblées de Vénissians tirés au sort examinent un sujet précis et rendent un avis public, sur le modèle des conventions citoyennes.",
    benefit: 'Des habitants ordinaires, pas seulement les habitués des réunions.',
    icon: <Users size={26} className="text-orange-500" />,
  },
];

export const DemocracyMethod = () => (
  <>
    <PageHeader
      eyebrow="Méthode"
      title="La démocratie permanente"
      lead="La démocratie ne s'arrête pas le jour du vote. Trois mécanismes donnent aux habitants un pouvoir de décision continu, entre deux élections."
      dark
    />
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {MECHANISMS.map((m, i) => (
          <article key={m.title} className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
                {m.icon}
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {i + 1}. {m.title}
              </h2>
              {m.share && (
                <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {m.share}
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Comment ça marche</h3>
                <p className="text-slate-700 leading-relaxed">{m.howItWorks}</p>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Ce que ça change</h3>
                <p className="text-slate-700 leading-relaxed">{m.benefit}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
    <section className="bg-slate-900 text-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-6 flex items-center gap-3">
          <Eye size={28} className="text-orange-500" /> Décider, puis rendre des comptes
        </h2>
        <p className="text-slate-300 leading-relaxed mb-4">
          Chaque décision issue de ces mécanismes est publiée : qui a proposé, combien a coûté, ce qui a été fait.
          Le suivi est trimestriel et public.
        </p>
        <Link to="/transparence" className="inline-flex items-center gap-2 text-orange-500 font-bold hover:gap-3 transition-all">
          Voir la page Transparence &amp; Data <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  </>
);

/* ============================ TRANSPARENCE & DATA ============================ */

const COMMITMENTS = [
  {
    icon: <FileText size={24} className="text-orange-500" />,
    title: 'Comptes de l’office public de l’habitat',
    text: "Publication annuelle des comptes de la SACOVIV : budget, charges, coût de gestion, ligne par ligne.",
  },
  {
    icon: <Eye size={24} className="text-orange-500" />,
    title: 'Open data municipal',
    text: "Budget, marchés publics, subventions aux associations et état des engagements : publiés en format ouvert.",
  },
  {
    icon: <Building2 size={24} className="text-orange-500" />,
    title: 'Marchés publics traçables',
    text: "Attributaire, montant, procédure et date pour chaque marché, y compris les marchés à procédure adaptée.",
  },
  {
    icon: <Megaphone size={24} className="text-orange-500" />,
    title: 'Délai de réponse garanti',
    text: "Toute demande d’habitant reçoit une réponse écrite sous 15 jours ouvrés, avec un numéro de suivi.",
  },
];

export const Transparency = () => (
  <>
    <PageHeader
      eyebrow="Transparence & Data"
      title="On ne demande pas de nous croire, on demande de vérifier"
      lead="Chaque chiffre publié ici est daté et sourcé. Un chiffre sans source n'est pas publié."
      dark
    />
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">Indicateurs suivis</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DATA_INDICATORS.map((d) => (
            <div key={d.label} className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                {d.icon}
                <span className="text-sm font-semibold text-slate-600 leading-tight">{d.label}</span>
              </div>
              <div className="text-3xl font-extrabold text-slate-900">{d.value}</div>
              <div className="text-sm font-semibold text-orange-500 mt-1">{d.trend}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-6">
          Source : OFGL, comptes 2025 (budget principal et annexes consolidés) ; compte financier unique voté en conseil municipal le 15/06/2026.
        </p>
      </div>
    </section>
    <section className="bg-slate-50 py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-10">Quatre engagements de transparence</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMMITMENTS.map((c) => (
            <div key={c.title} className="bg-white rounded-2xl p-6 border border-slate-200">
              <div className="mb-4">{c.icon}</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{c.title}</h3>
              <p className="text-slate-600 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

/* ============================ PARCOURS & VALEURS ============================ */

const VALUES = [
  {
    icon: <Handshake size={24} className="text-orange-500" />,
    title: 'Indépendance',
    text: "Pas d’appareil, pas de parti qui décide à notre place : les Vénissians d’abord.",
  },
  {
    icon: <Heart size={24} className="text-orange-500" />,
    title: 'Solidarité',
    text: "Un service public qui protège d’abord ceux qui en ont le plus besoin.",
  },
  {
    icon: <Sparkles size={24} className="text-orange-500" />,
    title: 'Proximité',
    text: "Décider au plus près du terrain, quartier par quartier, avec ceux qui y vivent.",
  },
];

// À COMPLÉTER PAR LE CANDIDAT : je n'invente aucun élément de parcours.
const PARCOURS: { annee: string; titre: string; texte: string }[] = [
  {
    annee: '—',
    titre: 'Votre parcours professionnel',
    texte: "[À COMPLÉTER : formation, métier, années.]",
  },
  {
    annee: '—',
    titre: 'Vos engagements associatifs ou locaux',
    texte: "[À COMPLÉTER : associations, collectifs, mandats éventuels.]",
  },
  {
    annee: '—',
    titre: 'Pourquoi cette candidature',
    texte: "[À COMPLÉTER : la raison personnelle qui vous amène à Vénissieux 2026.]",
  },
];

export const About = () => (
  <>
    <PageHeader
      eyebrow="Parcours & Valeurs"
      title="Ahmed Matar"
      lead="Union des Vénissians Indépendants et Solidaires."
      dark
    />
    <section className="bg-white py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-8">Nos valeurs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALUES.map((v) => (
            <div key={v.title} className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <div className="mb-4">{v.icon}</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{v.title}</h3>
              <p className="text-slate-600 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="bg-slate-50 py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Parcours</h2>
        <p className="text-sm font-semibold text-orange-500 mb-10">
          Sections à compléter — aucun élément de parcours n’a été inventé.
        </p>
        <div className="space-y-8 border-l-2 border-slate-200 pl-6">
          {PARCOURS.map((p) => (
            <div key={p.titre} className="relative">
              <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-orange-500" />
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">{p.annee}</div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{p.titre}</h3>
              <p className="text-slate-600 leading-relaxed">{p.texte}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

/* ============================ AGIR AVEC NOUS ============================ */

const ACTIONS = [
  {
    icon: <Users size={24} className="text-orange-500" />,
    title: 'Adhérer au mouvement',
    text: "Rejoindre l’Union des Vénissians Indépendants et Solidaires et participer aux décisions du collectif.",
  },
  {
    icon: <Megaphone size={24} className="text-orange-500" />,
    title: 'Héberger une réunion',
    text: "Un salon, une salle, un local : accueillir une réunion de quartier avec vos voisins.",
  },
  {
    icon: <Heart size={24} className="text-orange-500" />,
    title: 'Donner un peu de temps',
    text: "Distribution, porte-à-porte, aide sur les marchés : chaque heure compte, sans engagement de durée.",
  },
];

export const Involved = () => (
  <>
    <PageHeader
      eyebrow="Agir avec nous"
      title="Cette campagne a besoin de vous"
      lead="Aucune carte, aucun appareil : il suffit d’habiter Vénissieux et d’avoir envie que ça change."
      dark
    />
    <section className="bg-white py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACTIONS.map((a) => (
            <div key={a.title} className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <div className="mb-4">{a.icon}</div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">{a.title}</h2>
              <p className="text-slate-600 leading-relaxed">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="bg-slate-900 text-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-8">Nous contacter</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <a
            href="mailto:contact@matar2026.fr"
            className="flex items-start gap-4 bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-orange-500 transition-colors"
          >
            <Mail size={22} className="text-orange-500 flex-shrink-0 mt-1" />
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Écrire</div>
              <div className="font-semibold">contact@matar2026.fr</div>
            </div>
          </a>
          <div className="flex items-start gap-4 bg-white/5 rounded-2xl p-6 border border-white/10">
            <MapPin size={22} className="text-orange-500 flex-shrink-0 mt-1" />
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Permanence</div>
              <div className="font-semibold">36 rue Auguste Blanqui<br />69200 Vénissieux</div>
            </div>
          </div>
        </div>
        <a
          href="mailto:contact@matar2026.fr?subject=Je%20veux%20agir%20avec%20vous&body=Bonjour%2C%0A%0ANom%20%3A%0AQuartier%20%3A%0ACe%20que%20je%20peux%20faire%20%3A%0A"
          className="inline-flex items-center gap-2 bg-orange-500 text-white px-7 py-3.5 rounded-full font-bold hover:bg-orange-600 transition-all shadow-lg active:scale-95"
        >
          Je veux agir <ArrowRight size={18} />
        </a>
        <p className="text-slate-400 text-sm mt-6">
          Le bouton ouvre votre logiciel de messagerie avec un message prérempli. Aucun formulaire ne stocke vos données.
        </p>
      </div>
    </section>
  </>
);

export { Actualites, ArticlePage, Mentions } from './Actualites';
