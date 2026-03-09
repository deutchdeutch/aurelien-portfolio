import { Mail, Send, Github, MessageSquare } from 'lucide-react';

function Contact() {
    return (
        <section id="Contact" className="py-20 px-4 max-w-3xl mx-auto scroll-mt-24">
            {/* Titre */}
            <div className="mb-16 text-center">
                <h2 className="text-4xl md:text-6xl font-extrabold flex items-center justify-center gap-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                    <Mail size={50} className="text-blue-400" />
                    <span>Me contacter</span>
                </h2>
                <p className="text-slate-400 mt-4"> N'hésitez pas à m'envoyer un message.</p>
            </div>

            {/* Formulaire */}
            <form 
                action="https://formspree.io/f/votre-id" 
                method="POST" 
                className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl shadow-xl space-y-6"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="nom" className="text-sm font-medium text-slate-300">Nom</label>
                        <input 
                            type="text" id="nom" name="nom" required 
                            className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="prenom" className="text-sm font-medium text-slate-300">Prénom</label>
                        <input 
                            type="text" id="prenom" name="prenom" required 
                            className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-300">Email</label>
                    <input 
                        type="email" id="email" name="email" required 
                        className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
                        placeholder="exemple@email.com"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
                    <textarea 
                        id="message" name="message" required rows="4"
                        className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    ></textarea>
                </div>

                <button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                    <Send size={20} /> Envoyer le message
                </button>
            </form>

            {/* Autres moyens de contact */}
            <div className="mt-12 text-center space-y-6">
                <p className="text-slate-400 font-medium">Ou retrouvez-moi sur</p>
                <div className="flex justify-center gap-6">
                    <a 
                        href="mailto:aureliendeutchoua@gmail.com" 
                        className="group flex flex-col items-center gap-2"
                        title="Envoyer un email"
                    >
                        <div className="p-4 bg-slate-900 border border-slate-800 rounded-full group-hover:border-blue-500/50 group-hover:text-blue-400 transition-all">
                            <Mail size={24} />
                        </div>
                        <span className="text-xs text-slate-500">Gmail</span>
                    </a>
                    
                    <a 
                        href="https://github.com/deutchdeutch" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center gap-2"
                        title="Mon profil GitHub"
                    >
                        <div className="p-4 bg-slate-900 border border-slate-800 rounded-full group-hover:border-white/50 group-hover:text-white transition-all">
                            <Github size={24} />
                        </div>
                        <span className="text-xs text-slate-500">GitHub</span>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Contact;