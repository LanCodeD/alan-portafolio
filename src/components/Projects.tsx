"use client";

import { useState } from "react";
import ProjectGalleryModal from "./ProjectGalleryModal";
import ProyectoCarrusel from "./ProyectoCarrusel";
const projects = [
  {
    title: "Generador de Notas de Servicio",
    description:
      "Aplicación de escritorio para automatizar la generación de notas de servicio y seguimiento de equipos en talleres de reparación.",
    technologies: [
      "Electron",
      "TypeScript",
      "Node Js",
      "SQLite",
      "TailwindCSS",
    ],
    github: "https://github.com/LanCodeD/Generador-de-Notas-de-Servicio",
    images: [
      "/Image/proyectos/Notas/notas-servicio.png",
      "/Image/proyectos/Notas/notas-servicio2.png",
      "/Image/proyectos/Notas/notas-servicio3.png",
    ],
  },

  {
    title: "Sistema de Gestión de Convenios",
    description:
      "Primera versión de una plataforma para la administración y seguimiento de convenios institucionales.",
    technologies: [
      "React",
      "TypeScript",
      "Next JS",
      "MySQL",
      "Tailwindcss",
      "Cloudinary",
    ],
    github: "https://github.com/LanCodeD/itsva_convenios/tree/almacenamiento-local",
    images: [
      "/Image/proyectos/Convenios/convenios.png",
      "/Image/proyectos/Convenios/convenios2.png",
      "/Image/proyectos/Convenios/convenios3.png",
      "/Image/proyectos/Convenios/convenios4.png",
      "/Image/proyectos/Convenios/convenios5.png",
      "/Image/proyectos/Convenios/convenios6.png",
      "/Image/proyectos/Convenios/convenios7.png",
      "/Image/proyectos/Convenios/convenios8.png",
      "/Image/proyectos/Convenios/convenios9.png",
      "/Image/proyectos/Convenios/convenios10.png",
    ],
  },

  {
    title: "Sistema de Vinculación",
    description:
      "Proyecto de residencia profesional enfocado en la gestión de convenios, procesos institucionales y bolsa de trabajo.",
    technologies: [
      "React",
      "TypeScript",
      "Next JS",
      "NextAuth.js",
      "MySQL",
      "Tailwindcss",
      "Prisma",
    ],
    github: "https://github.com/LanCodeD/Vinculacion",
    images: [
      "/Image/proyectos/Vinculacion/vinculacion.png",
      "/Image/proyectos/Vinculacion/vinculacion2.png",
      "/Image/proyectos/Vinculacion/vinculacion3.png",
      "/Image/proyectos/Vinculacion/vinculacion4.png",
      "/Image/proyectos/Vinculacion/vinculacion5.png",
      "/Image/proyectos/Vinculacion/vinculacion6.png",
      "/Image/proyectos/Vinculacion/vinculacion7.png",
      "/Image/proyectos/Vinculacion/vinculacion8.png",
      "/Image/proyectos/Vinculacion/vinculacion9.png",
      "/Image/proyectos/Vinculacion/vinculacion10.png",
      "/Image/proyectos/Vinculacion/vinculacion11.png",
      "/Image/proyectos/Vinculacion/vinculacion12.png",
      "/Image/proyectos/Vinculacion/vinculacion13.png",
    ],
  },

  {
    title: "Sistema RBAC con Yii2",
    description:
      "Implementación de control de acceso basado en roles y permisos utilizando Yii2 Framework.",
    technologies: ["PHP", "Yii2", "MySQL"],
    github: "https://github.com/LanCodeD/Yii2Framework",
    images: ["/Image/proyectos/Yii2/yii2.png"],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">Proyectos Destacados</h2>

          <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="
    bg-slate-900
    rounded-xl
    overflow-hidden
    border
    border-slate-800
    hover:border-blue-500
    hover:-translate-y-1
    transition-all
    duration-300
  "
            >
              {/* Imagen */}
              <div
                className="
              relative
              h-80
              overflow-hidden
  "
              >
                <ProyectoCarrusel
                  images={project.images}
                  title={project.title}
                />
              </div>

              {/* Contenido */}
              <div className="p-6">
                <h3 className="text-2xl font-semibold">{project.title}</h3>

                <p className="text-slate-400 mt-3">{project.description}</p>

                {/* Tecnologías */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="
            bg-slate-800
            text-slate-300
            px-3
            py-1
            rounded-md
            text-sm
          "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Botón */}
                <div className="mt-6 flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
      inline-flex
      items-center
      bg-blue-600
      hover:bg-blue-700
      px-4
      py-2
      rounded-lg
    "
                  >
                    Ver en GitHub
                  </a>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="
      border
      border-slate-600
      hover:border-blue-500
      px-4
      py-2
      rounded-lg
    "
                  >
                    Ver galería
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedProject && (
        <ProjectGalleryModal
          images={selectedProject.images}
          title={selectedProject.title}
          isOpen={true}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
