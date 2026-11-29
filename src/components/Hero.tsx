import Image from "next/image";
export default function Hero() {
  return (
    <section className="min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contenido */}
          <div>
            <p className="text-blue-500 font-medium mb-4">
              Desarrollador Web · Yucatán, México
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Ing. Alan Ricardo <br />
              <span className="text-blue-500">Ché Cahúm</span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-slate-300 mt-4">
              Desarrollador Web Full Stack
            </h2>

            <p className="text-slate-400 text-lg mt-6 max-w-xl leading-relaxed">
              Desarrollo aplicaciones web modernas utilizando Next.js, React,
              TypeScript, TailwindCSS, PHP y MySQL. Me enfoco en crear
              soluciones eficientes, escalables y con experiencias de usuario
              intuitivas.
            </p>

            {/* Tecnologías rápidas */}
            <div className="flex flex-wrap gap-3 mt-8">
              {[
                "Next.js",
                "React",
                "TypeScript",
                "TailwindCSS",
                "PHP",
                "MySQL",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-slate-800 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Botones */}
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-lg font-medium">
                Ver Proyectos
              </button>
                <a
                  href="/CV-Alan-Che-Cahum.pdf"
                  target="_blank"
                  className="border border-slate-600 hover:border-blue-500 transition px-6 py-3 rounded-lg font-medium"
                >
                  Descargar CV
                </a>
            
            </div>

            {/* Estadísticas */}
            <div className="flex gap-10 mt-12">
              <div>
                <h3 className="text-3xl font-bold text-blue-500">6+</h3>
                <p className="text-slate-400">Proyectos</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-blue-500">2026</h3>
                <p className="text-slate-400">Egreso de Profesión</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-blue-500">Full Stack</h3>
                <p className="text-slate-400">Desarrollo Web</p>
              </div>
            </div>
          </div>

          {/* Imagen */}
          <div className="flex justify-center">
            <div className="w-100 h-100 rounded-full bg-linear-to-br from-blue-500 to-cyan-500 p-1 shadow-2xl shadow-blue-500/30">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-900">
                <Image
                  src="/Image/perfil.jpeg"
                  alt="Alan Ricardo Ché Cahúm"
                  width={320}
                  height={320}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
