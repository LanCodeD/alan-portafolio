export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Contacto
          </h2>

          <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Texto */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">
              ¿Trabajamos juntos?
            </h3>

            <p className="text-slate-400 leading-8">
              Estoy interesado en participar en proyectos de desarrollo
              web, aplicaciones de escritorio y soluciones tecnológicas.
              Si deseas conocer más sobre mi experiencia o colaborar en un
              proyecto, no dudes en contactarme.
            </p>
          </div>

          {/* Tarjetas */}
          <div className="space-y-4">

            <a
              href="mailto:tu_correo@gmail.com"
              className="block bg-slate-900 border border-slate-800 hover:border-blue-500 rounded-xl p-5 transition"
            >
              <h4 className="font-semibold text-blue-500">
                Correo electrónico
              </h4>

              <p className="text-slate-400 mt-1">
                lancode17@gmail.com
              </p>
            </a>

            <a
              href="https://github.com/LanCodeD"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-slate-900 border border-slate-800 hover:border-blue-500 rounded-xl p-5 transition"
            >
              <h4 className="font-semibold text-blue-500">
                GitHub
              </h4>

              <p className="text-slate-400 mt-1">
                github.com/LanCodeD
              </p>
            </a>

            {/* <a
              href="https://linkedin.com/in/TU-LINKEDIN"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-slate-900 border border-slate-800 hover:border-blue-500 rounded-xl p-5 transition"
            >
              <h4 className="font-semibold text-blue-500">
                LinkedIn
              </h4>

              <p className="text-slate-400 mt-1">
                Ver perfil profesional
              </p>
            </a> */}

          </div>

        </div>
      </div>
    </section>
  );
}