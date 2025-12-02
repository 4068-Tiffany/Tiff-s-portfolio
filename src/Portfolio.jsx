import React from "react";
import { FaPython, FaDatabase, FaReact, FaGitAlt } from "react-icons/fa";
import { SiTensorflow, SiKeras, SiTableau, SiScikitlearn, SiNumpy, SiPandas } from "react-icons/si";

export default function Portfolio() {
  const projects = [
    {
      title: "Breast Cancer Survival & Treatment Prediction",
      description:
        "Prediction system using genomic, clinical, and histopathological image data. Logistic Regression, Random Forest, XGBoost, and CNN classifier. Full web deployment for clinician interaction.",
      link: "https://github.com/EAlmadi/Phase5_project.git",
    },
    {
      title: "Twitter (X) Sentiment Analysis System",
      description:
        "NLP system classifying tweets into positive, negative, and neutral sentiments. Preprocessing, TF-IDF features, classification models for brand monitoring.",
      link: "https://github.com/EAlmadi/Phase4_project.git",
    },
    {
      title: "Image Classification (CNN)",
      description:
        "Deep learning image classifier using transfer learning. Evaluated performance with confusion matrices, AUC, and hyperparameter tuning.",
      link: "#",
    },
    {
      title: "SQL Data Analysis Project",
      description:
        "SQL queries for extraction, joins, aggregation, reporting, and visualization of actionable business insights.",
      link: "#",
    },
  ];

  const skills = [
    { name: "Python", icon: <FaPython /> },
    { name: "SQL", icon: <FaDatabase /> },
    { name: "Pandas", icon: <SiPandas /> },
    { name: "NumPy", icon: <SiNumpy /> },
    { name: "Scikit-learn", icon: <SiScikitlearn /> },
    { name: "TensorFlow", icon: <SiTensorflow /> },
    { name: "Keras", icon: <SiKeras /> },
    { name: "React", icon: <FaReact /> },
    { name: "TailwindCSS", icon: null },
    { name: "Git", icon: <FaGitAlt /> },
    { name: "Tableau", icon: <SiTableau /> },
    { name: "Jupyter Notebook", icon: null },
    { name: "Excel", icon: null },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-32 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Hi, I'm Tiffany!
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
          A <span className="font-bold">Data Scientist</span> building interactive, data-driven applications and delivering insights for impactful decision-making.
        </p>
        <a
          href="#projects"
          className="inline-block bg-white text-cyan-600 font-bold px-8 py-3 rounded-full shadow-lg hover:scale-105 hover:bg-gray-200 transition-transform duration-300"
        >
          View Projects
        </a>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-cyan-600">
          Skills
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-2 bg-white shadow-md rounded-full px-4 py-2 hover:scale-105 transition-transform duration-300"
            >
              {skill.icon && <span className="text-cyan-500 text-xl">{skill.icon}</span>}
              <span className="font-semibold">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-gray-100">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-cyan-600">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-4 text-cyan-500">{project.title}</h3>
              <p className="mb-4">{project.description}</p>
              {project.link && project.link !== "#" && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-cyan-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-cyan-600 transition-colors duration-300"
                >
                  View Project
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6 text-center bg-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-cyan-600">
          Contact Me
        </h2>
        <div className="space-y-4 text-lg">
          <p>
            <span className="font-bold">Email:</span>{" "}
            <a
              href="mailto:tiffanycheruu76@gmail.com"
              className="text-cyan-500 hover:underline"
            >
              tiffanycheruu76@gmail.com
            </a>
          </p>
          <p>
            <span className="font-bold">Phone:</span>{" "}
            <a href="tel:+254712664710" className="text-cyan-500 hover:underline">
              0712664710
            </a>
          </p>
          <p>
            <span className="font-bold">LinkedIn:</span>{" "}
            <a
              href="https://www.linkedin.com/in/tiffany-cheruto-chepkwony-9a408b345?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              className="text-cyan-500 hover:underline"
            >
              linkedin.com/in/tiffany-cheruto
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-8">
        © 2025 Tiffany Portfolio. Built with React & TailwindCSS.
      </footer>
    </div>
  );
}
