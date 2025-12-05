

import React from 'react';
import AnimatedSection from '../../components/AnimatedSection';
import { Page } from '../../types';

interface PreschoolPageProps {
    onNavigate: (page: Page) => void;
}

const ProgramHeader = () => (
    <div className="relative h-96 flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <img src="https://picsum.photos/1600/900?random=22" alt="Enfants en préscolaire" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="relative z-10 text-center px-4">
            <AnimatedSection>
                <h1 className="text-4xl md:text-6xl font-extrabold">Programme Préscolaire</h1>
                <p className="text-lg md:text-xl text-gray-200 mt-4">L'aventure de l'apprentissage commence ici.</p>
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
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">Notre Philosophie Pédagogique</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Au niveau préscolaire, nous croyons en une approche centrée sur l'enfant, où l'apprentissage se fait par le jeu, l'exploration et la découverte. Notre objectif est de créer un environnement sûr, stimulant et bienveillant qui favorise la curiosité naturelle des enfants, leur créativité et leur développement social et émotionnel. Nous posons les bases d'un amour durable pour l'apprentissage.
                        </p>
                    </AnimatedSection>
                    <AnimatedSection delay="duration-700">
                        <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Objectifs Clés</h3>
                        <ul className="list-disc list-inside text-gray-600 space-y-2">
                            <li>Développer les compétences linguistiques et de communication.</li>
                            <li>Introduire les concepts pré-mathématiques de manière ludique.</li>
                            <li>Encourager la motricité fine et globale à travers des activités variées.</li>
                            <li>Favoriser l'autonomie, la confiance en soi et l'interaction sociale.</li>
                            <li>Stimuler l'imagination et l'expression artistique.</li>
                        </ul>
                    </AnimatedSection>
                </div>
                <AnimatedSection className="lg:col-span-1">
                    <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">En Bref</h3>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-center"><span className="text-primary-700 mr-2 font-bold">●</span> Âges : 3 à 5 ans</li>
                            <li className="flex items-center"><span className="text-primary-700 mr-2 font-bold">●</span> Niveaux : Petite, Moyenne, Grande Section</li>
                            <li className="flex items-center"><span className="text-primary-700 mr-2 font-bold">●</span> Approche : Apprentissage par le jeu</li>
                            <li className="flex items-center"><span className="text-primary-700 mr-2 font-bold">●</span> Focus : Développement global de l'enfant</li>
                        </ul>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    </section>
);

const CurriculumSection = () => {
    const subjects = [
        { title: 'Langage et Communication', description: 'Ateliers de contes, comptines, et jeux de lettres pour enrichir le vocabulaire et la structure des phrases.' },
        { title: 'Découverte du Monde', description: 'Exploration de l\'environnement, initiation aux concepts scientifiques simples (plantes, animaux, météo).' },
        { title: 'Activités Artistiques', description: 'Peinture, modelage, musique et danse pour développer la créativité et l\'expression personnelle.' },
        { title: 'Activités Physiques', description: 'Parcours de motricité, jeux de groupe et initiation sportive pour le développement corporel et la coordination.' },
    ];
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Nos Domaines d'Apprentissage</h2>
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


const PreschoolPage: React.FC<PreschoolPageProps> = ({ onNavigate }) => {
  return (
    <>
      <ProgramHeader />
      <ProgramDetails onNavigate={onNavigate} />
      <CurriculumSection />
    </>
  );
};

export default PreschoolPage;