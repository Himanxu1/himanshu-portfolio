"use client";

const Skills = () => {
  // Extracted technologies from your projects
  const frontendSkills = [
    "React.js",
    "Next.js",
    "TypeScript",
    "TailwindCSS",
    "Vite.js",
    "Redux Toolkit",
    "Framer Motion",
    "shadcn/ui",
  ];

  const backendSkills = [
    "Node.js",
    "Express.js",
    "TypeORM",
    "Prisma",
    "Langchain",
    "Bull MQ",
    "OpenAI API",
    "Firebase",
  ];

  const databaseSkills = ["MySQL", "MongoDB", "PostgreSQL", "Redis"];

  const toolsSkills = [
    "Git & GitHub",
    "GCP Cloud Storage",
    "Cloudflare",
    "Vercel",
    "Docker",
    "Yup & Formik",
  ];

  const skillCategories = [
    {
      title: "Frontend",
      icon: "🎨",
      skills: frontendSkills,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Backend",
      icon: "⚙️",
      skills: backendSkills,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Database",
      icon: "🗄️",
      skills: databaseSkills,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Tools & Cloud",
      icon: "🚀",
      skills: toolsSkills,
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Technical Skills
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Technologies and tools I use to build amazing projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              style={{
                animationDelay: `${categoryIndex * 0.1}s`,
              }}
            >
              {/* Category Header */}
              <div className="text-center mb-6">
                <div
                  className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center mb-4`}
                >
                  <span className="text-2xl">{category.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill}
                    className="flex items-center p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors duration-200"
                    style={{
                      animationDelay: `${categoryIndex * 0.1 + skillIndex * 0.05}s`,
                    }}
                  >
                    <div
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color} mr-3`}
                    />
                    <span className="text-slate-700 font-medium text-sm">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-slate-50 to-blue-50 rounded-2xl">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            Full Stack Development
          </h3>
          <p className="text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Experienced in building end-to-end applications with modern
            JavaScript frameworks, robust backend systems, and scalable cloud
            infrastructure. Passionate about creating efficient, maintainable,
            and user-friendly solutions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Skills;
