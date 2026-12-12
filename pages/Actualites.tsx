import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft, ExternalLink } from 'lucide-react';

type Source = { label: string; url: string };
type Article = {
  slug: string;
  date: string;       // affichage
  title: string;
  lead: string;
  body: { h?: string; p?: string; list?: string[] }[];
  sources: Source[];
  note?: string;
};

// Règle de la maison : un fait = une source. Une plainte n'est pas une condamnation.
export const ARTICLES: Article[] = [
  {
    slug: 'election-annulee-ce-que-dit-le-jugement',
    date: 'Décembre 2026',
    title: "Élection annulée à Vénissieux : ce que dit le jugement",
    lead:
      "Le 29 septembre 2026, le tribunal administratif de Lyon a annulé les municipales de mars. Voici, sans commentaire, ce que la décision établit, ce qu'elle ne dit pas, et la suite.",
    body: [
      {
        h: 'Le scrutin',
        list: [
          "Premier tour le 15 mars 2026, second tour le 22 mars.",
          "La liste d'Idir Boumertit arrive en tête avec 34,11 % des suffrages exprimés.",
          "La liste de Michèle Picard obtient 33,90 %, soit 25 voix de moins.",
          "La liste « Vénissieux Plurielle » arrive troisième avec 20,44 %.",
        ],
      },
      {
        h: 'Ce que le tribunal a jugé',
        p:
          "Saisi de trois recours, le tribunal estime que le candidat qui conduisait la liste « Retrouver Vénissieux ! » et trois de ses colistiers ont produit des justificatifs de domicile falsifiés pour s'inscrire sur la liste électorale de la commune.",
      },
      {
        p:
          "Compte tenu de l'écart de 25 voix entre les deux premières listes, il juge que cette manœuvre a faussé les opérations électorales dans leur ensemble, et annule le scrutin. Les quatre candidats concernés sont déclarés inéligibles : 24 mois pour la tête de liste, 18 mois pour chacun des trois colistiers.",
      },
      {
        h: 'Ce que la décision ne dit pas',
        list: [
          "Elle ne met pas en cause la liste d'Idir Boumertit ni celle de Michèle Picard dans la fraude retenue.",
          "Elle ne désigne aucun gagnant : elle annule tout le scrutin.",
        ],
      },
      {
        h: 'Et maintenant',
        list: [
          "Le maire, Idir Boumertit, a fait appel devant le Conseil d'État, seul recours possible en matière électorale.",
          "Pendant l'appel, les élus restent en fonctions : la ville continue de fonctionner.",
          "Si l'annulation est confirmée, un nouveau scrutin doit être organisé dans un délai de trois mois.",
          "À ce jour, aucune date de nouvelle élection n'est fixée. Elle dépend de la décision du Conseil d'État.",
        ],
      },
      {
        h: 'Pourquoi je publie ceci',
        p:
          "Les Vénissians méritent un scrutin irréprochable. Ce site s'engage à publier des faits datés et sourcés, et à signaler ce qui n'a pas été vérifié.",
      },
    ],
    sources: [
      {
        label: "Tribunal administratif de Lyon : communiqué du 30 septembre 2026 sur les jugements du 29 septembre",
        url: 'https://lyon.tribunal-administratif.fr/decisions-de-justice/dernieres-decisions/elections-municipales-2026-annulation-des-elections-a-vaulx-en-velin-et-a-venissieux-rejet-des-recours-pour-givors-lyon-et-rillieux-la-pape',
      },
      {
        label: "Le Progrès : « Comment ces trois maires LFI agissent malgré l'annulation » (9 novembre 2026), sur le dépôt des recours",
        url: 'https://www.leprogres.fr/elections/2026/11/09/elections-annulees-les-maires-lfi-expliquent-poursuivre-leur-mandat-sereinement',
      },
    ],
    note:
      "Pour la date du nouveau scrutin et le calendrier du Conseil d'État, aucune source officielle n'était disponible à la rédaction de cet article.",
  },
];

const Header = ({ title, lead }: { title: string; lead?: string }) => (
  <section className="bg-slate-900 text-white">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
      <span className="inline-block bg-orange-500 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
        Actualités
      </span>
      <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">{title}</h1>
      {lead && <p className="text-lg md:text-xl text-slate-300 max-w-3xl">{lead}</p>}
    </div>
  </section>
);

const CARTES = [
  { file: '1-election-annulee.png', alt: "Le tribunal a annulé l'élection de mars" },
  { file: '2-expressions.png', alt: "610 000 € par an pour le journal municipal" },
  { file: '3-ccas.png', alt: "Le CCAS doit gagner en autonomie" },
  { file: '4-conclusion.png', alt: "Les Vénissians méritent un scrutin irréprochable" },
];

export const Actualites = () => (
  <>
    <Header
      title="Vénissieux : les faits, datés et sourcés"
      lead="Un article, une source par affirmation. Ce qui n'est pas vérifié n'est pas publié."
    />
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {ARTICLES.map((a) => (
          <article key={a.slug} className="border border-slate-200 rounded-2xl p-8 hover:border-orange-500 transition-colors">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">{a.date}</div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3">{a.title}</h2>
            <p className="text-slate-600 leading-relaxed mb-5">{a.lead}</p>
            <Link
              to={`/actualites/${a.slug}`}
              className="inline-flex items-center gap-2 text-orange-500 font-bold hover:gap-3 transition-all"
            >
              Lire l'article <ArrowRight size={18} />
            </Link>
          </article>
        ))}
      </div>
    </section>
    <section className="bg-slate-50 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Les cartes de la campagne</h2>
        <p className="text-slate-600 mb-8">Quatre cartes à partager. Chaque chiffre porte sa source.</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CARTES.map((c) => (
            <a key={c.file} href={`/cartes/${c.file}`} download className="block group">
              <img src={`/cartes/${c.file}`} alt={c.alt} loading="lazy" className="w-full rounded-xl shadow-md group-hover:shadow-xl transition-shadow" />
              <span className="mt-2 block text-sm font-bold text-orange-500">Télécharger</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  </>
);

export const ArticlePage = () => {
  const { slug } = useParams();
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-24 text-center">
        <p className="text-slate-600 mb-6">Cet article n'existe pas.</p>
        <Link to="/actualites" className="text-orange-500 font-bold">Retour aux actualités</Link>
      </section>
    );
  }
  return (
    <>
      <Header title={a.title} lead={a.lead} />
      <section className="bg-white py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">{a.date}</div>
          <div className="space-y-6">
            {a.body.map((b, i) => (
              <div key={i}>
                {b.h && <h2 className="text-xl font-extrabold text-slate-900 mb-3 border-l-4 border-orange-500 pl-4">{b.h}</h2>}
                {b.p && <p className="text-slate-700 leading-relaxed text-lg">{b.p}</p>}
                {b.list && (
                  <ul className="space-y-2 list-disc pl-6 text-slate-700 text-lg leading-relaxed">
                    {b.list.map((l) => <li key={l}>{l}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 bg-slate-50 border border-slate-200 rounded-2xl p-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Sources</h3>
            <ul className="space-y-3">
              {a.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer"
                     className="inline-flex items-start gap-2 text-slate-700 hover:text-orange-500">
                    <ExternalLink size={16} className="mt-1 flex-shrink-0" /> <span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            {a.note && <p className="text-sm text-slate-500 mt-4 italic">{a.note}</p>}
          </div>

          <div className="mt-10">
            <Link to="/actualites" className="inline-flex items-center gap-2 text-orange-500 font-bold">
              <ArrowLeft size={18} /> Toutes les actualités
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export const Mentions = () => (
  <>
    <Header title="Mentions légales" />
    <section className="bg-white py-14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-slate-700 text-lg leading-relaxed">
        <p><strong>Éditeur :</strong> Ahmed Matar, 36 rue Auguste Blanqui, 69200 Vénissieux. Contact : contact@matar2026.fr</p>
        <p><strong>Directeur de la publication :</strong> Ahmed Matar.</p>
        <p><strong>Hébergeur :</strong> [À COMPLÉTER : nom, adresse et téléphone de l'hébergeur choisi]</p>
        <p><strong>Données personnelles :</strong> ce site ne collecte aucune donnée ; le bouton « Je veux agir » ouvre simplement votre messagerie.</p>
        <p className="text-sm text-slate-500 italic">
          Les mentions obligatoires exactes sont à faire valider avant la mise en ligne.
        </p>
      </div>
    </section>
  </>
);
