const skillCategories = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "TailwindCSS",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Backend",
    skills: [
      "PHP",
      "Node.js",
      "Next.js",
      "Yii2",
    ],
  },
  {
    title: "Bases de Datos",
    skills: [
      "MySQL",
      "SQLite",
    ],
  },
  {
    title: "Herramientas",
    skills: [
      "Git",
      "GitHub",
      "Electron",
      "VS Code",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Tecnologías y Herramientas
          </h2>

          <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-slate-900 rounded-xl p-6 border border-slate-800"
            >
              <h3 className="text-2xl font-semibold mb-6 text-blue-500">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-800 px-4 py-2 rounded-lg text-sm text-slate-300 hover:bg-blue-500 hover:text-white transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}