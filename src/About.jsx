import { Home , User, Code2, Mail } from 'lucide-react';
function About() {
    return (
        <section id="About" className="min-h-screen py-24 px-4 max-w-7xl mx-auto border-t border-slate-900">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                À propos de moi
            </h2>
            
            <div className="space-y-6 text-slate-400">
                <div>
                    <h3 className="text-2xl font-semibold text-slate-200 mb-3">Mon parcours</h3>
                    <p className="leading-relaxed">
                        Actuellement étudiant développeur web à EPITECH Lille, je me forme pour obtenir un 
                        titre professionnel RNCP niveau 5. Passionné par la création d'expériences numériques, 
                        j'apprends chaque jour de nouvelles technologies. Je suis activement à une recherche d'alternance pour septembre 2026
                    </p>
                </div>

                <div>
                    <h3 className="text-2xl font-semibold text-slate-200 mb-3">Mes objectifs</h3>
                    <p className="leading-relaxed">
                        Mon objectif est de devenir développeur full-stack et de créer des applications 
                        web modernes et performantes. Je suis particulièrement intéressé par React, Laravel 
                        et les architectures API.
                    </p>
                </div>

                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 mt-8">
                    <h3 className="text-xl font-semibold text-slate-200 mb-4">Ce que je recherche</h3>
                    <ul className="space-y-2 text-slate-400">
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            Alternance en développement web
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            Projets collaboratifs
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            Opportunités d'apprentissage
                        </li>
                    </ul>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 mt-8">
                      <h3 className="text-xl font-semibold text-slate-200 mb-4 text-center">Ma méthode de travail</h3>
                      <ul className="space-y-2 text-slate-400">
                         <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            Organisation : J'utilise Trello pour suivre mes tâches
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            Rigueur: Je respecte les deadlines des rendus
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            veille : Je me forme en continu pour rester à jour
                        </li>
                         <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            Dynamique : Fidèle et engagé, je m'investis pleinement dans les projets qui me tiennent à coeur
                        </li>
                      </ul>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 mt-8">
                      <h3 className="text-xl font-extrabold text-slate-200 mb-4 text-center">Expériences professionnelles</h3>
                      <ul className="space-y-2 text-slate-400">
                        <h4 className="text-xl font-normal text-slate-200 mb-4">Janvier - Décembre 2024: Déménageur service aux particuliers </h4>
                         <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            - Protéger le mobilier
                            
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            - Chargement / déchargement
                        </li>
                       
                      </ul>
                      <ul className="space-y-2 text-slate-400">
                        <h4 className="text-xl font-normal text-slate-200 mb-4">Mars - Septembre 2023: Manutentionnaire - préparateur de commandes (Ets. de logistique à Seclin) </h4>
                         <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            - Chargement /déchargement
                            
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            - Constitution des colis
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            - Rangement de l'entrepôt
                        </li>
                       
                      </ul>
                </div>
                 <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 mt-8">
                      <h3 className="text-xl font-semibold text-slate-200 mb-4 text-center">Formation</h3>
                      <ul className="space-y-2 text-slate-400">
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            - Formation Actuellement à EPITECH pour l'obtention d'un titre professionnel RNCP niveau 5 de Novembre 2025 à Novembre 2027
                        </li>
                         <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            - Programme BTECH avec l'association Z: Le programme BTECH est un cycle d'ateliers pratiques sur l'informatique et le coding pour accompagner les jeunes adultes vers l'emploi dans le numérique
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            - Formation à SIMPLON : c'est une formation nous permettant la prise en main du swift et swift UI
                        </li>
                       
                      </ul>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 mt-8">
                      <h3 className="text-xl font-semibold text-slate-200 mb-4 text-center">Mes qualités personnelles</h3>
                      <ul className="space-y-2 text-slate-400">
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                           - Je suis une personne très attachée à mes responsabilités et aux tâches qui m'y sont confiées
                        </li>
                         <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                           - Je suis quelqu'un de déterminer, cherche à trouver des solutions face à des situations
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            - Je suis quelqu'un de travailleur et curieux; j'ai à coeur de réussir tout ce que j'entreprend
                        </li>
                         <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                           - Je suis quelqu'un de discipliner
                        </li>
                      </ul>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 mt-8">
                      <h3 className="text-xl font-semibold text-slate-200 mb-4 text-center">Langues</h3>
                      <ul className="space-y-2 text-slate-400">
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                           - Français: parle et écrit (couramment)
                        </li>
                         <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                           - Anglais: parle et écrit (débutant)
                        </li>
                      </ul>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 mt-8">
                      <h3 className="text-xl font-semibold text-slate-200 mb-4 text-center">Centres d'intérêts</h3>
                      <ul className="space-y-2 text-slate-400">
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                           - Football (fan OM, Arsenal,Barcelone)
                        </li>
                         <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                          - Musiques
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                            - Cinéma
                        </li>
                         <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                           - Voyages
                        </li>
                          <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                           - Cuisine africaine
                        </li>
                          <li className="flex items-center gap-2">
                            <span className="text-blue-400"></span>
                           - Jeux vidéos
                        </li>
                      </ul>
                </div>
            </div>
        </section>
    );
}

export default About;




