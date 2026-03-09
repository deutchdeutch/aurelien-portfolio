Navbar.jsx
import { Home , User, Code2, Mail } from 'lucide-react';

function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        
        <div className="text-xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Mon portfolio 
        </div>

        <ul className="flex gap-8 items-center text-sm font-medium text-slate-400">
          <li>
            <a href="#Accueil" className="flex items-center gap-2 hover:text-blue-400 transition-colors group">
              <Home size={18} className="group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline">Accueil</span>
            </a>
          </li>
          <li>
            <a href="#About" className="flex items-center gap-2 hover:text-blue-400 transition-colors group">
              <User size={18} className="group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline">À propos</span>
            </a>
          </li>
          <li>
            <a href="#Project" className="flex items-center gap-2 hover:text-blue-400 transition-colors group">
              <Code2 size={18} className="group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline">Réalisations</span>
            </a>
          </li>
          <li>
            <a href="#Contact" className="flex items-center gap-2 hover:text-blue-400 transition-colors group">
              <Mail size={18} className="group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline">Contact</span>
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;






