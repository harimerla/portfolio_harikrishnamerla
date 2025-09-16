import React, { useState } from "react";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Download,
  Code,
  Server,
  Database,
  Globe,
  Award,
  Calendar,
  ChevronRight,
} from "lucide-react";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const contactEmail = "hmksp12@gmail.com";

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-gray-900">HARI MERLA</div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("experience")}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Experience
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button
                  onClick={() => scrollToSection("home")}
                  className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("skills")}
                  className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600"
                >
                  Skills
                </button>
                <button
                  onClick={() => scrollToSection("experience")}
                  className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600"
                >
                  Experience
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600"
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600"
                >
                  Contact
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-indigo-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                HM
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              HARI KRISHNA MERLA
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Software Engineer
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
              Full Stack Web Developer with 5 years of experience delivering
              high-performance web applications using React.js, TypeScript, and
              Python. Focused on usability, scalability, security, and
              cloud-native delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <Mail size={20} />
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              About
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-2xl p-8 mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Full Stack Web Developer with 5 years of experience delivering
                high-performance web applications using React.js, TypeScript,
                and Python. Skilled in component-driven design, Hooks, Context
                API, RESTful APIs, and SQL with a strong focus on usability,
                scalability, and security.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Experienced with AWS cloud deployment, Docker/Kubernetes, CI/CD
                pipelines, and modern UI frameworks including Tailwind, Chakra
                UI, and shadcn. Comfortable collaborating with SMEs and
                stakeholders to build secure, user-centric solutions, with
                additional expertise in AI/ML as a value-add for automation and
                intelligent features.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="text-blue-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Frontend Development
                </h3>
                <p className="text-gray-600">
                  Creating responsive and interactive user interfaces with
                  modern frameworks
                </p>
              </div>

              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Server className="text-green-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Backend Development
                </h3>
                <p className="text-gray-600">
                  Building robust server-side applications and APIs
                </p>
              </div>

              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="text-purple-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Database Design
                </h3>
                <p className="text-gray-600">
                  Designing and optimizing database structures for performance
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Technical Skills
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <Globe className="text-blue-600 mb-4" size={32} />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Programming
              </h3>
              <div className="space-y-2">
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  Python
                </span>
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm ml-2">
                  Java
                </span>
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  TypeScript
                </span>
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm ml-2">
                  JavaScript
                </span>
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  SQL
                </span>
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm ml-2">
                  HTML/CSS
                </span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <Server className="text-green-600 mb-4" size={32} />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Frameworks & Libraries
              </h3>
              <div className="space-y-2">
                <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  React
                </span>
                <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm ml-2">
                  Next.js
                </span>
                <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  Node.js
                </span>
                <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm ml-2">
                  Django
                </span>
                <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  Flask
                </span>
                <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm ml-2">
                  Tailwind CSS
                </span>
                <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  shadcn
                </span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <Database className="text-purple-600 mb-4" size={32} />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Databases
              </h3>
              <div className="space-y-2">
                <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                  PostgreSQL
                </span>
                <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm ml-2">
                  MongoDB
                </span>
                <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                  Oracle APEX
                </span>
                <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm ml-2">
                  Firebase
                </span>
                <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                  Redis
                </span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <Globe className="text-orange-600 mb-4" size={32} />
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Cloud & DevOps
              </h3>
              <div className="space-y-2">
                <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                  AWS
                </span>
                <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm ml-2">
                  Docker
                </span>
                <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                  Kubernetes
                </span>
                <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm ml-2">
                  CI/CD
                </span>
                <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                  Jenkins
                </span>
                <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm ml-2">
                  Git
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Experience
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="bg-gray-50 rounded-xl p-8 border-l-4 border-blue-600">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Data Information Coordinator / Web Developer
                    </h3>
                    <p className="text-blue-600 font-medium">
                      University of Alabama at Birmingham
                    </p>
                  </div>
                  <div className="flex items-center text-gray-500 mt-2 md:mt-0">
                    <Calendar size={16} className="mr-2" />
                    <span>Jun 2024 - Present · Birmingham, AL, US</span>
                  </div>
                </div>
                <ul className="text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <ChevronRight
                      size={16}
                      className="text-blue-600 mt-1 mr-2 flex-shrink-0"
                    />
                    <span>
                      Built and deployed GeneTerrain with React, Next.js,
                      TypeScript, Tailwind, SSR, and dynamic routing; integrated
                      WebGPU, AG Grid, and Plotly for interactive genomic
                      exploration at scale.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight
                      size={16}
                      className="text-blue-600 mt-1 mr-2 flex-shrink-0"
                    />
                    <span>
                      Used Context API and controlled forms to share filters and
                      validate parameters; optimized rendering with React.memo,
                      useMemo, and useCallback.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight
                      size={16}
                      className="text-blue-600 mt-1 mr-2 flex-shrink-0"
                    />
                    <span>
                      Integrated Flask APIs for real-time data, secured access
                      with Firebase Auth and role-based routing; deployed with
                      Docker on AWS EC2 behind Nginx and monitored via
                      CloudWatch.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight
                      size={16}
                      className="text-blue-600 mt-1 mr-2 flex-shrink-0"
                    />
                    <span>
                      Collaborated on Databricks pipelines for preprocessing
                      large genomic datasets to feed the web app.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-8 border-l-4 border-green-600">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Software Engineer
                    </h3>
                    <p className="text-green-600 font-medium">
                      TCS / Discover Financial
                    </p>
                  </div>
                  <div className="flex items-center text-gray-500 mt-2 md:mt-0">
                    <Calendar size={16} className="mr-2" />
                    <span>Sep 2019 - Jul 2022 · Chicago, IL, US</span>
                  </div>
                </div>
                <ul className="text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <ChevronRight
                      size={16}
                      className="text-green-600 mt-1 mr-2 flex-shrink-0"
                    />
                    <span>
                      Built Ultimatix Assistant portal in React/TypeScript with
                      modular components, controlled forms, and Hooks; Django
                      APIs for workflows and validations.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight
                      size={16}
                      className="text-green-600 mt-1 mr-2 flex-shrink-0"
                    />
                    <span>
                      Integrated SVC + TF‑IDF model to route client queries to
                      Dialogflow; created Python automation to convert Excel
                      datasets into bots.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight
                      size={16}
                      className="text-green-600 mt-1 mr-2 flex-shrink-0"
                    />
                    <span>
                      Built feedback UI and PostgreSQL APIs; added NLP
                      summarization services; containerized microservices with
                      Docker/Gunicorn and added CloudWatch dashboards.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-8 border-l-4 border-purple-600">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Software Engineer
                    </h3>
                    <p className="text-purple-600 font-medium">
                      Trinity Technolabs
                    </p>
                  </div>
                  <div className="flex items-center text-gray-500 mt-2 md:mt-0">
                    <Calendar size={16} className="mr-2" />
                    <span>Jun 2018 - Aug 2019 · Hyderabad, India</span>
                  </div>
                </div>
                <ul className="text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <ChevronRight
                      size={16}
                      className="text-purple-600 mt-1 mr-2 flex-shrink-0"
                    />
                    <span>
                      Built Django enterprise apps with modular backends;
                      designed secure RESTful APIs for microservices
                      interoperability.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight
                      size={16}
                      className="text-purple-600 mt-1 mr-2 flex-shrink-0"
                    />
                    <span>
                      Implemented MongoDB and Redis for data access and caching;
                      automated CI/CD with Jenkins and Docker.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ChevronRight
                      size={16}
                      className="text-purple-600 mt-1 mr-2 flex-shrink-0"
                    />
                    <span>
                      Integrated Tableau dashboards; supported React + Python
                      integrations; used NumPy/Pandas for data cleaning and
                      analytics; leveraged AWS S3/EC2 for hosting.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Projects
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Game Zone
                </h3>
                <p className="text-gray-600 text-sm">
                  Video game discovery app using React 18, TypeScript, Tailwind,
                  Chakra UI, and Bootstrap with modern UI and state management.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Clinical Data Insights using RAG Model
                </h3>
                <p className="text-gray-600 text-sm">
                  RAG solution using Flask, React, LangChain, Firebase, and
                  OpenAI to analyze patient records, summarize, detect
                  anomalies, and surface indicators.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Comedian ChatBot
                </h3>
                <p className="text-gray-600 text-sm">
                  Humor generation assistant using LangChain, OpenAI, Streamlit,
                  and HuggingFace Spaces; hosted for public access.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  SavingsGuru
                </h3>
                <p className="text-gray-600 text-sm">
                  Flask web app built in a 24‑hour hackathon; analyzes user
                  spending with OpenAI and Plotly for insights and
                  visualizations.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  MovieHub
                </h3>
                <p className="text-gray-600 text-sm">
                  Website to retrieve comprehensive movie information using
                  HTML, CSS, JavaScript, REST API, and React.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  GameGuruBot
                </h3>
                <p className="text-gray-600 text-sm">
                  Fine‑tuned Hugging Face openai‑gpt with gaming dataset; used
                  pandas, NLTK, and transformers for preprocessing and training.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities and interesting
              projects. Let's connect and see how we can work together!
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Mail className="text-blue-600" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="text-gray-900 font-medium">
                        <a
                          href={`mailto:${contactEmail}`}
                          className="hover:underline"
                        >
                          {contactEmail}
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Phone className="text-green-600" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="text-gray-900 font-medium">
                        +1 (205) 538 3212
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <MapPin className="text-purple-600" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="text-gray-900 font-medium">
                        Birmingham, AL, US
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-gray-600 mb-4">
                    Connect with me on social media:
                  </p>
                  <div className="flex gap-4">
                    <a
                      href="https://github.com/harimerla/"
                      target="_blank"
                      rel="noreferrer"
                      className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/hari-merla-70b97212a/"
                      target="_blank"
                      rel="noreferrer"
                      className="w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                    >
                      <Linkedin size={20} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
                <h3 className="text-xl font-semibold mb-6">
                  Let's Work Together
                </h3>
                <p className="text-blue-100 mb-6">
                  Whether you have a project in mind or just want to chat about
                  technology, I'd love to hear from you. Drop me a message and
                  I'll get back to you as soon as possible.
                </p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="w-full bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Mail size={20} />
                  Send Message
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-2xl font-bold mb-4">HARI MERLA</div>
            <p className="text-gray-400 mb-6">Software Engineer</p>
            <div className="flex justify-center gap-6 mb-6">
              <a
                href="https://github.com/harimerla/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/hari-merla-70b97212a/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${contactEmail}`}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
            <div className="border-t border-gray-800 pt-6">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} Hari Merla. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
