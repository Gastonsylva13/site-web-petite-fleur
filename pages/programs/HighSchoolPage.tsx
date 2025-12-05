

import React from 'react';
import AnimatedSection from '../../components/AnimatedSection';
import { Page } from '../../types';

interface HighSchoolPageProps {
    onNavigate: (page: Page) => void;
}

const ProgramHeader = () => (
    <div className="relative h-96 flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <img src="https://picsum.photos/1600/900?random=25" alt="Lycéens diplômés" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="relative z-10 text-center px-4">
            <AnimatedSection>
                <h1 className="text-4xl md:text-6xl font-extrabold">Programme Secondaire (Lycée)</h1>
                <p className="text-lg md:text-xl text-gray-200 mt-4">Le tremplin vers l'excellence et les études supérieures.</p>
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
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">Préparer l'Avenir</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Le lycée est la dernière étape avant l'enseignement supérieur. Notre mission est de préparer chaque élève à réussir le baccalauréat avec mention, mais aussi à faire des choix d'orientation éclairés et ambitieux. Le programme combine un tronc commun solide et des enseignements de spécialité exigeants pour permettre à chacun de construire son propre parcours d'excellence.
                        </p>
                    </AnimatedSection>
                    <AnimatedSection delay="duration-700">
                        <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Axes Stratégiques</h2>
                        <ul className="list-disc list-inside text-gray-600 space-y-2">
                            <li>Excellence académique dans toutes les disciplines.</li>
                            <li>Développement de l'autonomie, de la rigueur et de la capacité de travail.</li>
                            <li>Accompagnement personnalisé à l'orientation (Parcoursup, écoles supérieures).</li>
                            <li>Préparation intensive aux épreuves écrites et orales du baccalauréat.</li>
                            <li>Ouverture culturelle et internationale pour former des citoyens éclairés.</li>
                        </ul>
                    </AnimatedSection>
                </div>
                 <AnimatedSection className="lg:col-span-1">
                    <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">En Bref</h3>
                        <ul className="space-y-3 text-gray-700">
                             <li className="flex items-center"><span className="text-primary-700 mr-2 font-bold">●</span> Niveaux : Seconde, Première, Terminale</li>
                            <li className="flex items-center"><span className="text-primary-700 mr-2 font-bold">●</span> Approche : Spécialisation progressive</li>
                            <li className="flex items-center"><span className="text-primary-700 mr-2 font-bold">●</span> Objectif : Réussite au Baccalauréat et orientation</li>
                        </ul>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    </section>
);

const CurriculumSection = () => {
    const subjects = [
        { title: 'Tronc Commun', description: 'Français, Philosophie, Histoire-Géographie, EMC, Langues Vivantes, EPS et Enseignement Scientifique.' },
        { title: 'Spécialités Scientifiques', description: 'Mathématiques, Physique-Chimie, Sciences de la Vie et de la Terre, Numérique et Sciences Informatiques.' },
        { title: 'Spécialités Économiques & Sociales', description: 'Sciences Économiques et Sociales, Histoire-Géographie, Géopolitique et Sciences Politiques.' },
        { title: 'Spécialités Littéraires & Artistiques', description: 'Humanités, Littérature et Philosophie, Langues, Littératures et Cultures Étrangères, Arts.' },
    ];
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Organisation des Enseignements</h2>
                </AnimatedSection>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {subjects.map((subject, index) => (
                        <AnimatedSection key={index} delay={`duration-${500 + index * 150}`}>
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


const HighSchoolPage: React.FC<HighSchoolPageProps> = ({ onNavigate }) => {
  return (
    <>
      <ProgramHeader />
      <ProgramDetails onNavigate={onNavigate} />
      <CurriculumSection />
    </>
  );
};

export default HighSchoolPage;