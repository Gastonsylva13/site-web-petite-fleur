

import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import DownloadIcon from '../components/icons/DownloadIcon';

const InformationHeader = () => (
    <div className="bg-primary-900 text-white py-20 md:py-32">
        <div className="container mx-auto px-6 text-center">
            <AnimatedSection>
                <h1 className="text-4xl md:text-6xl font-extrabold">Centre d'Informations</h1>
                <p className="text-lg md:text-xl text-primary-200 mt-4 max-w-3xl mx-auto">
                    Toutes les ressources et annonces importantes à portée de main.
                </p>
            </AnimatedSection>
        </div>
    </div>
);

const DocumentLink: React.FC<{title: string, description: string, file: string}> = ({ title, description, file }) => (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-grow">
            <h3 className="font-bold text-lg text-gray-800">{title}</h3>
            <p className="text-gray-500 text-sm mt-1">{description}</p>
        </div>
        <a href={file} download className="flex-shrink-0 inline-flex items-center bg-primary-700 text-white px-4 py-2 rounded-full hover:bg-primary-800 transition-colors duration-300 shadow-sm font-medium">
            <DownloadIcon />
            <span className="ml-2 text-sm">Télécharger</span>
        </a>
    </div>
);

const DownloadsSection = () => {
    const pdfUrl = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

    const generalDocuments = [
        { title: "Règlement Intérieur de l'École", description: "Consultez les règles de vie de notre établissement.", file: pdfUrl },
        { title: "Calendrier Scolaire 2024-2025", description: "Dates clés, vacances et jours fériés.", file: pdfUrl },
    ];

    const schoolLifeDocuments = [
        { title: "Menu de la cantine (Septembre)", description: "Découvrez les repas équilibrés proposés ce mois-ci.", file: pdfUrl },
        { title: "Charte de la vie scolaire", description: "Les droits et devoirs de chaque membre de la communauté.", file: pdfUrl },
        { title: "Projet d'établissement 2024-2027", description: "Nos ambitions et axes pédagogiques pour les années à venir.", file: pdfUrl },
        { title: "Informations Assurance Scolaire", description: "Tout savoir sur la couverture et les démarches.", file: pdfUrl },
    ];
    
    const levels = [
        {
            name: "Préscolaire",
            documents: [
                { title: "Formulaire d'inscription - Préscolaire", description: "Pour les élèves de la petite à la grande section.", file: pdfUrl },
                { title: "Liste des Fournitures - Préscolaire", description: "Matériel requis pour l'année.", file: pdfUrl },
                { title: "Fiche de Renseignements - Préscolaire", description: "À remplir et nous retourner.", file: pdfUrl },
            ]
        },
        {
            name: "Élémentaire",
            documents: [
                { title: "Formulaire d'inscription - Élémentaire", description: "Pour les élèves du CP au CM2.", file: pdfUrl },
                { title: "Liste des Fournitures - Élémentaire", description: "Matériel requis pour chaque classe.", file: pdfUrl },
                { title: "Fiche de Renseignements - Élémentaire", description: "À remplir et nous retourner.", file: pdfUrl },
            ]
        },
        {
            name: "Moyen",
            documents: [
                { title: "Formulaire d'inscription - Collège", description: "Pour les élèves de la 6ème à la 3ème.", file: pdfUrl },
                { title: "Liste des Fournitures - Collège", description: "Matériel requis pour chaque niveau.", file: pdfUrl },
                { title: "Fiche de Renseignements - Collège", description: "À remplir et nous retourner.", file: pdfUrl },
            ]
        },
        {
            name: "Secondaire",
            documents: [
                 { title: "Formulaire d'inscription - Lycée", description: "Pour les élèves de la Seconde à la Terminale.", file: pdfUrl },
                { title: "Liste des Fournitures - Lycée", description: "Matériel requis pour chaque filière.", file: pdfUrl },
                { title: "Fiche de Renseignements - Lycée", description: "À remplir et nous retourner.", file: pdfUrl },
            ]
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Fiches & Documents</h2>
                    <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16">
                        Téléchargez les documents importants pour la vie scolaire, classés par catégorie et par niveau.
                    </p>
                </AnimatedSection>

                {/* General Documents */}
                <div className="max-w-5xl mx-auto mb-16">
                    <AnimatedSection>
                        <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-primary-200 pb-2">Documents Généraux</h3>
                    </AnimatedSection>
                     <div className="grid md:grid-cols-2 gap-6">
                        {generalDocuments.map((doc, index) => (
                           <AnimatedSection key={index} delay={`duration-${500 + index * 100}`}>
                             <DocumentLink {...doc} />
                           </AnimatedSection>
                        ))}
                    </div>
                </div>

                {/* School Life Documents */}
                <div className="max-w-5xl mx-auto mb-16">
                    <AnimatedSection>
                        <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-primary-200 pb-2">Vie Scolaire & Cantine</h3>
                    </AnimatedSection>
                     <div className="grid md:grid-cols-2 gap-6">
                        {schoolLifeDocuments.map((doc, index) => (
                           <AnimatedSection key={index} delay={`duration-${500 + index * 100}`}>
                             <DocumentLink {...doc} />
                           </AnimatedSection>
                        ))}
                    </div>
                </div>


                {/* Documents by Level */}
                {levels.map((level, levelIndex) => (
                    <div key={level.name} className="max-w-5xl mx-auto mb-16">
                        <AnimatedSection delay={`duration-${500 + levelIndex * 100}`}>
                            <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-primary-200 pb-2">{level.name}</h3>
                        </AnimatedSection>
                        <div className="grid md:grid-cols-2 gap-6">
                            {level.documents.map((doc, docIndex) => (
                                <AnimatedSection key={doc.title} delay={`duration-${500 + docIndex * 100}`}>
                                   <DocumentLink {...doc} />
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

const AnnouncementsSection = () => {
    const announcements = [
        { date: '15 AOÛT 2024', category: 'Événement', title: 'Journée Portes Ouvertes', description: "Venez découvrir notre campus, rencontrer nos professeurs et explorer nos programmes lors de notre journée portes ouvertes annuelle." },
        { date: '02 SEP 2024', category: 'Académique', title: 'Rentrée Scolaire 2024-2025', description: "Nous sommes ravis d'accueillir nos étudiants pour une nouvelle année d'apprentissage et de découvertes." },
        { date: '20 SEP 2024', category: 'Sport', title: 'Inscriptions aux Clubs Sportifs', description: "Les inscriptions pour le football, le basketball et l'athlétisme sont maintenant ouvertes. Rejoignez une équipe !" },
        { date: '05 OCT 2024', category: 'Culture', title: 'Spectacle de Théâtre de l\'École', description: "Nos talentueux étudiants de la troupe de théâtre présenteront leur nouvelle pièce. Réservez vos places !" },
    ];
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                     <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Annonces Récentes</h2>
                     <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
                        Restez informé des dernières nouvelles et des événements à venir.
                     </p>
                </AnimatedSection>
                <div className="mt-12 max-w-4xl mx-auto space-y-8">
                     {announcements.map((item, index) => (
                        <AnimatedSection key={index} delay={`duration-${500 + index * 100}`}>
                            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-primary-500">
                                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2">
                                    <p className="text-sm font-bold text-primary-700">{item.date}</p>
                                    <span className="mt-2 sm:mt-0 inline-block bg-primary-100 text-primary-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">{item.category}</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{item.description}</p>
                            </div>
                        </AnimatedSection>
                     ))}
                </div>
            </div>
        </section>
    );
};

const InformationPage: React.FC = () => {
  return (
    <>
      <InformationHeader />
      <DownloadsSection />
      <AnnouncementsSection />
    </>
  );
};

export default InformationPage;