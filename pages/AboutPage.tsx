import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const AboutHeader = () => (
    <div className="bg-primary-900 text-white py-20 md:py-32">
        <div className="container mx-auto px-6 text-center">
            <AnimatedSection>
                <h1 className="text-4xl md:text-6xl font-extrabold">Notre Histoire & Mission</h1>
                <p className="text-lg md:text-xl text-primary-200 mt-4 max-w-3xl mx-auto">
                    Découvrez les valeurs et la vision qui animent l'École Excellence depuis sa création.
                </p>
            </AnimatedSection>
        </div>
    </div>
);

const MissionSection = () => (
    <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <AnimatedSection>
                    <img src="https://picsum.photos/600/400?random=7" alt="Notre campus" className="rounded-lg shadow-xl w-full" />
                </AnimatedSection>
                <AnimatedSection delay="duration-700">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Notre Mission</h2>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                        Notre mission est de fournir une éducation de classe mondiale qui prépare les étudiants non seulement à exceller sur le plan académique, mais aussi à devenir des citoyens du monde responsables, critiques et créatifs. Nous nous engageons à cultiver un environnement d'apprentissage inclusif et stimulant.
                    </p>
                    <h3 className="text-2xl font-bold text-gray-800 mt-6 mb-3">Nos Valeurs</h3>
                    <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li><strong>Excellence :</strong> Viser le plus haut niveau dans tout ce que nous faisons.</li>
                        <li><strong>Intégrité :</strong> Agir avec honnêteté et éthique.</li>
                        <li><strong>Innovation :</strong> Encourager la curiosité et les nouvelles idées.</li>
                        <li><strong>Communauté :</strong> Favoriser un sentiment d'appartenance et de respect mutuel.</li>
                    </ul>
                </AnimatedSection>
            </div>
        </div>
    </section>
);

const TeamSection = () => {
    const team = [
        { name: 'Dr. Émilie Dubois', title: 'Directrice de l\'école', image: 'https://picsum.photos/200/200?random=8' },
        { name: 'Mr. Lucas Bernard', title: 'Responsable des admissions', image: 'https://picsum.photos/200/200?random=9' },
        { name: 'Mme. Chloé Lambert', title: 'Directrice des études', image: 'https://picsum.photos/200/200?random=10' },
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Rencontrez Notre Équipe Dirigeante</h2>
                </AnimatedSection>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {team.map((member, index) => (
                         <AnimatedSection key={index} delay={`duration-${500 + index * 200}`}>
                            <div className="text-center bg-white p-6 rounded-lg shadow-md">
                                <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
                                <h4 className="text-xl font-bold">{member.name}</h4>
                                <p className="text-primary-700">{member.title}</p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
};

const CampusLifeSection = () => {
    const images = [
        'https://picsum.photos/600/400?random=11',
        'https://picsum.photos/600/400?random=12',
        'https://picsum.photos/600/400?random=13',
        'https://picsum.photos/600/400?random=14',
    ];
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">La Vie sur le Campus</h2>
                </AnimatedSection>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((src, index) => (
                        <AnimatedSection key={index} delay={`duration-${300 + index * 100}`}>
                            <div className="overflow-hidden rounded-lg shadow-lg">
                                <img src={src} alt={`Vie sur le campus ${index + 1}`} className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500" />
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
};


const AboutPage: React.FC = () => {
  return (
    <>
      <AboutHeader />
      <MissionSection />
      <TeamSection />
      <CampusLifeSection />
    </>
  );
};

export default AboutPage;