import { Code2, ExternalLink, Github } from 'lucide-react';
import imgBtech from "./assets/premierBtech-projet.png";
import imgkliviohtml from "./assets/Klivio-html.png";
import imgkliviotaildwin from "./assets/klivio-tailwind.png";
import imgresto from "./assets/Capture d’écran du 2026-01-10 21-30-39.png";
import imgcinema from "./assets/cinema.png";
import imggenerateur from "./assets/generateur-cv.png";
function Project() {
    return (
        <section id="Project" className="py-20 px-4 max-w-7xl mx-auto scroll-mt-24">
            {/* Titre de la section */}
            <div className="mb-16">
                <h2 className="text-4xl md:text-6xl font-extrabold flex items-center justify-center gap-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                    <Code2 size={50} className="text-blue-400" />
                    <span>Mes réalisations</span>
                </h2>
            </div>

            {/* Grille des projets */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* Carte Projet - On peut répéter ce bloc pour chaque projet */}
                {[
                    {
                        title: "Btech HTML/CSS",
                        desc: "Site de E-commerce de produits africains",
                        img: imgBtech,
                        demo: "https://deutchdeutch.github.io/premier-projet/",
                        repo: "https://github.com/deutchdeutch/premier-projet/blob/main/index.html"
                    },
                    {
                        title: "Klivio HTML/CSS",
                        desc: "Premier projet EPITECH: vente de formation en ligne",
                        img: imgkliviohtml,
                        demo: "https://laughing-succotash-zr1jq4p.pages.github.io/html_css/index.html",
                        repo: "https://github.com/EpitechWebAcademiePromo2027/..."
                    },
                    {
                        title: "Klivio Tailwind",
                        desc: "Premier projet EPITECH: version Tailwind CSS",
                        img: imgkliviotaildwin,
                        demo: "https://laughing-succotash-zr1jq4p.pages.github.io/tailwind/tailwind.html",
                        repo: "https://github.com/EpitechWebAcademiePromo2027/..."
                    },
                    {
                        title: "Site Restauration",
                        desc: "Site vitrine pour intégrer EPITECH",
                        img: imgresto,
                        demo: "https://deutchdeutch.github.io/site-test-epitech/",
                        repo: "https://github.com/deutchdeutch/site-test-epitech/blob/main/index.html"
                    },
                    {
                        title: "Site de gestion de salle de cinéma",
                        desc: "Site pour gestion des salles, films et séances",
                        img: imgcinema,
                        demo: "https://deutchdeutch.github.io/my-cinema/",
                        repo: "https://github.com/deutchdeutch/my-cinema/blob/main/index.html"

                    },
                    {
                        title: "site de générateur de cv",
                        desc: "Génerer un cv sans utiliser word",
                        img: imggenerateur,
                        demo: "https://deutchdeutch.github.io/projet-academique-generateur-cv/",
                        repo: "https://github.com/deutchdeutch/projet-academique-generateur-cv/blob/main/index.html"
                    }
                ].map((item, index) => (
                    <div key={index} className="group bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all hover:-translate-y-2">
                        {/* Image avec zoom au survol */}
                        <div className="relative h-48 overflow-hidden">
                            <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        
                        {/* Contenu de la carte */}
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                            <p className="text-slate-400 text-sm mb-6 line-clamp-2">{item.desc}</p>
                            
                            <div className="flex gap-4">
                                <a href={item.demo} target="_blank" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors">
                                    <ExternalLink size={16} /> Démo
                                </a>
                                <a href={item.repo} target="_blank" className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors">
                                    <Github size={20} />
                                </a>
                            </div>
                        </div>
                    </div>
                ))}

            </div>
        </section>
    );
}

export default Project;