import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const BlogHeader = () => (
    <div className="bg-primary-900 text-white py-20 md:py-32">
        <div className="container mx-auto px-6 text-center">
            <AnimatedSection>
                <h1 className="text-4xl md:text-6xl font-extrabold">Notre Blog</h1>
                <p className="text-lg md:text-xl text-primary-200 mt-4 max-w-3xl mx-auto">
                    Revivez les moments forts et découvrez l'actualité de GSEMS LA PETITE FLEUR.
                </p>
            </AnimatedSection>
        </div>
    </div>
);

const BlogArticlesSection = () => {
    const posts = [
        {
            image: 'https://picsum.photos/600/400?random=16',
            category: 'Événement',
            date: '25 JUILLET 2024',
            title: 'Une kermesse de fin d\'année inoubliable',
            content: [
                'La kermesse de fin d\'année a été un succès retentissant, baignant notre campus de soleil, de rires et d\'une énergie contagieuse. Cet événement annuel, attendu par tous, a une fois de plus tenu ses promesses en rassemblant élèves, parents, et membres du personnel pour une journée de célébration et de communauté.',
                'Dès le matin, les stands de jeux colorés ont attiré les foules. De la pêche aux canards pour les plus petits au chamboule-tout pour les plus grands, il y en avait pour tous les goûts. Les éclats de rire fusaient de toutes parts, tandis que les plus compétitifs tentaient de remporter les lots mis en jeu. Le stand de maquillage n\'a pas désempli, transformant les visages des enfants en super-héros et en créatures fantastiques.',
                'Le point culminant de la journée fut sans aucun doute le spectacle de talents, où nos élèves ont démontré une créativité et une confiance remarquables. Chants, danses, tours de magie... la scène a vibré au rythme des applaudissements d\'un public conquis. Ce fut un moment fort, témoignant de l\'épanouissement personnel que nous encourageons au sein de notre école. La journée s\'est terminée en beauté autour d\'un goûter gourmand, laissant à chacun des souvenirs précieux.'
            ]
        },
        {
            image: 'https://picsum.photos/600/400?random=17',
            category: 'Sport',
            date: '18 JUIN 2024',
            title: 'Nos champions remportent le tournoi inter-écoles !',
            content: [
                'C\'est avec une immense fierté que nous célébrons la victoire de notre équipe de football lors du grand tournoi inter-écoles ! Au terme d\'une compétition acharnée et d\'une finale à couper le souffle, nos joueurs ont soulevé la coupe, portant haut les couleurs de GSEMS LA PETITE FLEUR.',
                'Le parcours de l\'équipe n\'a pas été de tout repos. Match après match, ils ont fait preuve d\'un esprit d\'équipe infaillible, d\'une détermination de fer et d\'un fair-play exemplaire. Entraînés avec passion par notre coach, ils ont su allier technique individuelle et stratégie collective pour déjouer leurs adversaires.',
                'Cette victoire est le fruit de mois d\'efforts, de sacrifices et d\'un engagement total. Elle symbolise les valeurs sportives que nous inculquons à nos élèves : le respect, la persévérance et le dépassement de soi. Bravo à nos champions pour cette performance exceptionnelle qui restera gravée dans les annales de l\'école !'
            ]
        },
        {
            image: 'https://picsum.photos/600/400?random=19',
            category: 'Académique',
            date: '22 MAI 2024',
            title: 'Succès au concours national de mathématiques',
            content: [
                'L\'excellence académique est au cœur de notre projet pédagogique, et les résultats de nos élèves au dernier concours national de mathématiques en sont une brillante illustration. Plusieurs de nos collégiens et lycéens se sont distingués par leurs performances remarquables, se classant parmi les meilleurs candidats du pays.',
                'Ce succès témoigne non seulement du talent et du travail acharné de nos élèves, mais aussi de la qualité de l\'enseignement dispensé par notre équipe de professeurs de mathématiques. Leur approche, à la fois rigoureuse et innovante, a permis de développer chez les élèves une véritable passion pour la résolution de problèmes et le raisonnement logique.',
                'Nous félicitons chaleureusement tous les participants pour leur engagement et, bien sûr, nos lauréats pour leurs résultats exceptionnels. Ils sont une source d\'inspiration pour toute notre communauté et confirment notre réputation d\'établissement d\'excellence.'
            ]
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="space-y-24">
                    {posts.map((post, index) => (
                        <AnimatedSection key={index} delay={`duration-${300 + index * 100}`}>
                            <article className="max-w-4xl mx-auto">
                                <img src={post.image} alt={post.title} className="w-full h-auto object-cover rounded-lg shadow-xl mb-8"/>
                                <div className="text-center">
                                    <div className="flex items-center justify-center gap-4 mb-4">
                                        <span className="inline-block bg-primary-100 text-primary-800 text-sm font-semibold px-3 py-1 rounded-full">{post.category}</span>
                                        <p className="text-sm font-medium text-gray-500">{post.date}</p>
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">{post.title}</h2>
                                </div>
                                <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-4">
                                    {post.content.map((paragraph, pIndex) => (
                                        <p key={pIndex}>{paragraph}</p>
                                    ))}
                                </div>
                            </article>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
};

const BlogPage: React.FC = () => {
    return (
        <>
            <BlogHeader />
            <BlogArticlesSection />
        </>
    );
};

export default BlogPage;