
import { Home, User, Code2, Mail } from 'lucide-react';

function Accueil() {

    return (
        <>
            <main className='pt-20 px-4 max-w-7xl mx-auto'>
                <section id="Accueil" className="py-12 flex flex-col gap-8 scroll-mt-24">

                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Bienvenue sur mon portfolio</h1>
                        <p className="text-lg text-slate-400 max-w-2xl"> Je suis étudiant développeur web au sein  Epitech Lille pour l'obtention d'un titre professionnel RNCP niveau 5,  passionné par la création d'expériences numériques innovantes.</p>
                    </div>
                    <div className='p-3.5'>
                        <div className="flex gap-4">
                            <a href="#Contact" className="px-6 py-3 border border-slate-700 hover:bg-slate-800 rounded-lg font-medium transition-all">Me contacter</a>
                            <a href="#Project" className="px-6 py-3 border border-slate-700 hover:bg-slate-800 rounded-lg font-medium transition-all">Voir mes réalisations</a>
                        </div>
                        <div className="mt-8 p-6 bg-slate-900/50 border border-slate-800 rounded-2xl h-auto">
                            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-center">
                                <Code2 size={20} className="text-blue-400" /> Mes compétences
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-slate-400">
                                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm text-center"> HTML & CSS </span>
                                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm text-center"> Tailwind CSS</span>
                                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm text-center">
                                    PHP & phpMyAdmin
                                </span>
                                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm text-center"> Swift & SwiftUI (quelques connaissances)</span>
                                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm text-center"> Git & GitHub</span>
                                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm text-center">JavaScript</span>
                                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm text-center"> MySQL (Bases de données)</span>
                                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm text-center">
                                    React (en apprentissage)
                                </span>
                                 <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm text-center">
                                    Laravel (en apprentissage)
                                </span>
                            </div>
                        </div>
                    </div>

                </section>
            </main>


        </>
    )

} export default Accueil;