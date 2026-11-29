export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-bold text-white"
        >
          Lan<span className="text-blue-500">CodeD</span>
        </a>

        {/* Menú */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#about"
            className="text-slate-300 hover:text-blue-500 transition"
          >
            Sobre mí
          </a>

          <a
            href="#skills"
            className="text-slate-300 hover:text-blue-500 transition"
          >
            Tecnologías
          </a>

          <a
            href="#projects"
            className="text-slate-300 hover:text-blue-500 transition"
          >
            Proyectos
          </a>

          <a
            href="#contact"
            className="text-slate-300 hover:text-blue-500 transition"
          >
            Contacto
          </a>
        </div>
      </div>
    </nav>
  );
}