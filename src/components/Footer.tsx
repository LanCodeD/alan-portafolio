export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Marca personal */}
          <div>
            <h3 className="text-xl font-bold">
                Alan Ricardo <span className="text-blue-500">Ché Cahúm</span>
            </h3>

            <p className="text-slate-400 text-sm mt-2">
              Ingeniero en Sistemas Computacionales y Desarrollador Web Full Stack.
            </p>
          </div>

          {/* Enlaces */}
          <div className="flex gap-6 text-slate-400">
            <a
              href="https://github.com/LanCodeD"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition"
            >
              GitHub
            </a>

           {/*  <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition"
            >
              LinkedIn
            </a> */}

            <a
              href="mailto:lancode17@gmail.com"
              className="hover:text-blue-500 transition"
            >
              Correo
            </a>
          </div>
        </div>

        {/* Línea inferior */}
        <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          Desarrollado con Next.js, TypeScript y TailwindCSS • © 2026 Alan
          Ricardo Ché Cahúm
        </div>
      </div>
    </footer>
  );
}
