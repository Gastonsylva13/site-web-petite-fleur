import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Page } from '../types';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const HeroSection: React.FC<{ onNavigate: (page: Page) => void }> = ({ onNavigate }) => (
  <div className="relative h-[60vh] md:h-[80vh] min-h-[400px] flex items-center justify-center text-white">
    <div className="absolute inset-0 bg-black opacity-50"></div>
    <img src="https://picsum.photos/1600/900?random=1" alt="Campus" className="absolute inset-0 w-full h-full object-cover"/>
    <div className="relative z-10 text-center px-4">
      <AnimatedSection>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-lg">
          Bienvenue à GSEMS LA PETITE FLEUR
        </h1>
      </AnimatedSection>
      <AnimatedSection delay="duration-700">
        <p className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto drop-shadow-md">
          FLEURISSONS AVEC SAGESSE L'AVENIR DES ENFANTS
        </p>
      </AnimatedSection>
      <AnimatedSection delay="duration-1000">
        <button onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })} className="bg-primary-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-800 transition-all duration-300 transform hover:scale-105 shadow-lg">
          Découvrir nos programmes
        </button>
      </AnimatedSection>
    </div>
  </div>
);

const StatsSection = () => {
    const stats = [
        { value: '98%', label: 'Taux de réussite' },
        { value: '50+', label: 'Professeurs experts' },
        { value: '20+', label: 'Ans d\'expérience' },
        { value: '1000+', label: 'Étudiants diplômés' },
    ];
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <AnimatedSection key={index} delay={`duration-${300 + index * 200}`}>
                            <div className="p-4">
                                <p className="text-4xl md:text-5xl font-bold text-primary-700 mb-2">{stat.value}</p>
                                <p className="text-gray-600 font-medium">{stat.label}</p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ProgramsSection: React.FC<{ onNavigate: (page: Page) => void }> = ({ onNavigate }) => {
    const programs = [
        { title: 'Préscolaire', description: 'L\'éveil des tout-petits dans un environnement ludique et bienveillant.', image: 'https://picsum.photos/400/300?random=2', page: 'program-preschool' as Page },
        { title: 'Élémentaire', description: 'Acquisition des savoirs fondamentaux et développement de l\'autonomie.', image: 'https://picsum.photos/400/300?random=3', page: 'program-elementary' as Page },
        { title: 'Moyen (Collège)', description: 'Approfondissement des connaissances et préparation au monde de demain.', image: 'https://picsum.photos/400/300?random=4', page: 'program-middle' as Page },
        { title: 'Secondaire (Lycée)', description: 'Vers l\'excellence académique et l\'orientation post-baccalauréat.', image: 'https://picsum.photos/400/300?random=5', page: 'program-secondary' as Page },
    ];
    return (
        <section id="programs" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Nos Programmes Éducatifs</h2>
                </AnimatedSection>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {programs.map((program, index) => (
                        <AnimatedSection key={index} delay={`duration-${500 + index * 150}`}>
                            <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
                                <img src={program.image} alt={program.title} className="w-full h-48 object-cover" />
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                                    <p className="text-gray-600 mb-4 flex-grow">{program.description}</p>
                                    <a onClick={() => onNavigate(program.page)} className="text-primary-700 font-semibold hover:underline mt-auto cursor-pointer">En savoir plus &rarr;</a>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
};

const TestimonialsSection = () => {
    const testimonials = [
        { quote: "Cette école a changé ma vie. Les professeurs sont incroyables et m'ont poussé à atteindre mon plein potentiel.", name: 'Marie Dupont', class: 'Promotion 2022', image: 'https://picsum.photos/100/100?random=6' },
        { quote: "Un environnement stimulant et bienveillant. J'ai noué des amitiés pour la vie et acquis des compétences inestimables.", name: 'Jean Martin', class: 'Promotion 2023', image: 'https://picsum.photos/100/100?random=7' },
    ];
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Ce que nos étudiants disent</h2>
                </AnimatedSection>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {testimonials.map((testimonial, index) => (
                         <AnimatedSection key={index} delay={`duration-${500 + index * 200}`}>
                            <div className="bg-gray-50 p-8 rounded-lg shadow-sm">
                                <p className="text-gray-700 italic text-lg mb-6">"{testimonial.quote}"</p>
                                <div className="flex items-center">
                                    <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full mr-4 object-cover" />
                                    <div>
                                        <p className="font-bold text-gray-800">{testimonial.name}</p>
                                        <p className="text-gray-500">{testimonial.class}</p>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
};

const CtaSection: React.FC<{ onNavigate: (page: Page) => void }> = ({ onNavigate }) => (
    <section className="py-20 bg-primary-800 text-white">
        <div className="container mx-auto px-6 text-center">
            <AnimatedSection>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt à commencer votre voyage ?</h2>
                <p className="text-primary-200 text-lg mb-8 max-w-2xl mx-auto">Rejoignez une communauté d'apprenants passionnés et construisez votre avenir avec nous.</p>
                <a onClick={() => onNavigate('contact')} className="cursor-pointer bg-white text-primary-800 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-200 transition-colors duration-300 transform hover:scale-105 shadow-lg">
                    Postuler Maintenant
                </a>
            </AnimatedSection>
        </div>
    </section>
);


const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <>
      <HeroSection onNavigate={onNavigate} />
      <StatsSection />
      <ProgramsSection onNavigate={onNavigate} />
      <TestimonialsSection />
      <CtaSection onNavigate={onNavigate} />
    </>
  );
};

export default HomePage;