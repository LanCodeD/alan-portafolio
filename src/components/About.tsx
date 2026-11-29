export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">Sobre mí</h2>

          <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-slate-400 leading-8 text-lg">
              Soy Ingeniero en Sistemas Computacionales y desarrollador Full
              Stack, especializado en la creación de aplicaciones web modernas
              utilizando React, Next.js, TypeScript, PHP y MySQL.
            </p>

            <p className="text-slate-400 leading-8 text-lg mt-6">
              He desarrollado proyectos académicos, institucionales y personales
              enfocados en la automatización de procesos, gestión de información
              y desarrollo de soluciones tecnológicas. Mi experiencia incluye
              aplicaciones web, sistemas administrativos y software de
              escritorio para la gestión de soporte técnico.
            </p>

            <p className="text-slate-400 leading-8 text-lg mt-6">
              Me apasiona transformar ideas en soluciones funcionales, aplicar
              buenas prácticas de desarrollo y construir aplicaciones que
              generen un impacto real para los usuarios. Disfruto aprender
              nuevas tecnologías, afrontar desafíos técnicos y participar en
              proyectos que me permitan seguir creciendo profesionalmente como
              Ingeniero en Sistemas Computacionales y Desarrollador Full Stack.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900 p-6 rounded-xl">
              <h3 className="text-3xl font-bold text-blue-500">4+</h3>
              <p className="text-slate-400 mt-2">Proyectos desarrollados</p>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl">
              <h3 className="text-3xl font-bold text-blue-500">Full Stack</h3>
              <p className="text-slate-400 mt-2">Desarrollo web</p>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl">
              <h3 className="text-3xl font-bold text-blue-500">Next.js</h3>
              <p className="text-slate-400 mt-2">Framework principal</p>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl">
              <h3 className="text-3xl font-bold text-blue-500">2026</h3>
              <p className="text-slate-400 mt-2">Egreso universitario</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
