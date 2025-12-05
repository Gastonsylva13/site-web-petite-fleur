

import React from 'react';
import AnimatedSection from '../../components/AnimatedSection';
import { Page } from '../../types';

interface MiddleSchoolPageProps {
    onNavigate: (page: Page) => void;
}

const ProgramHeader = () => (
    <div className="relative h-96 flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <img src="https://picsum.photos/1600/900?random=24" alt="Collégiens en laboratoire" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="relative z-10 text-center px-4">
            <AnimatedSection>
                <h1 className="text-4xl md:text-6xl font-extrabold">Programme Moyen (Collège)</h1>
                <p className="text-lg md:text-xl text-gray-200 mt-4">Approfondir les savoirs, forger l'esprit critique.</p>
            </AnimatedSection>
        </div>
    </div>
);

const ProgramDetails: React.FC<{ onNavigate: (page: Page) => void }> = ({ onNavigate }) => (
    <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
            <div className="mb-12">
                <button 
                    onClick={() => onNavigate('home')}
                    className="inline-flex items-center text-primary-700 font-semibold hover:text-primary-800 transition-colors duration-300 group"
                >
                    <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Retour à l'accueil
                </button>
            </div>
            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                    <AnimatedSection>
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">Un Tournant dans la Scolarité</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Le collège marque l'entrée dans une nouvelle phase de l'apprentissage. Notre programme vise à consolider les acquis de l'école élémentaire, à approfondir les connaissances dans chaque discipline et à développer la pensée critique et l'organisation. Nous accompagnons les élèves dans la construction de leur autonomie intellectuelle et les préparons aux défis du lycée.
                        </p>
                    </AnimatedSection>
                    <AnimatedSection delay="duration-700">
                        <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Nos Priorités</h2>
                        <ul className="list-disc list-inside text-gray-600 space-y-2">
                            <li>Renforcer la maîtrise des langages (français, langues étrangères, langages scientifiques).</li>
                            <li>Développer le raisonnement, l'argumentation et l'esprit critique.</li>
                            <li>Promouvoir des méthodes de travail efficaces et l'organisation personnelle.</li>
                            <li>Construire une culture générale solide et ouverte sur le monde.</li>
                            <li>Accompagner chaque élève dans son parcours d'orientation.</li>
                        </ul>
                    </AnimatedSection>
                </div>
                 <AnimatedSection className="lg:col-span-1">
                    <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">En Bref</h3>
                        <ul className="space-y-3 text-gray-700">
                             <li className="flex items-center"><span className="text-primary-700 mr-2 font-bold">●</span> Niveaux : 6ème, 5ème, 4ème, 3ème</li>
                            <li className="flex items-center"><span className="text-primary-700 mr-2 font-bold">●</span> Approche : Disciplinaire et transversale</li>
                            <li className="flex items-center"><span className="text-primary-700 mr-2 font-bold">●</span> Focus : Autonomie et pensée critique</li>
                        </ul>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    </section>
);

const CurriculumSection = () => {
    const subjects = [
        { title: 'Français', description: 'Étude de la littérature, analyse de textes, grammaire approfondie et argumentation.' },
        { title: 'Mathématiques', description: 'Algèbre, géométrie, statistiques et probabilités pour structurer le raisonnement.' },
        { title: 'Physique-Chimie & SVT', description: 'Démarche expérimentale pour comprendre les phénomènes physiques, chimiques et biologiques.' },
        { title: 'Histoire-Géographie-EMC', description: 'Analyse des sociétés passées et présentes et formation du citoyen.' },
        { title: 'Langues Vivantes (LV1 & LV2)', description: 'Communication orale et écrite, découverte de nouvelles cultures.' },
        { title: 'Technologie & Arts', description: 'Conception d\'objets techniques, arts plastiques et éducation musicale pour la créativité.' },
    ];
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Disciplines Enseignées</h2>
                </AnimatedSection>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {subjects.map((subject, index) => (
                        <AnimatedSection key={index} delay={`duration-${500 + index * 100}`}>
                            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-primary-500 h-full">
                                <h3 className="text-xl font-bold mb-2">{subject.title}</h3>
                                <p className="text-gray-600">{subject.description}</p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
};


const MiddleSchoolPage: React.FC<MiddleSchoolPageProps> = ({ onNavigate }) => {
  return (
    <>
      <ProgramHeader />
      <ProgramDetails onNavigate={onNavigate} />
      <CurriculumSection />
    </>
  );
};

export default MiddleSchoolPage;