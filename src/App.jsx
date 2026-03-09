
import Navbar from './Navbar';
import Accueil from './Accueil';
import About from './About';
import Project from './Project';
import Contact from './Contact';

function App() {
  return (
    
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30 scroll-smooth">
      <Navbar />
      <Accueil />
      <About />
      <Project />
      <Contact />
      
   <footer className="py-8 border-2 border-slate-900 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} - Aurelien Deutchoua. Étudiant développeur web au titre professionnel (RNCP niveau 5) à EPITECH LILLE.</p>
      </footer>


    </div >
  );
}

export default App;
  
