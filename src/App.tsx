import { useState } from 'react'
import './App.css'

// Portfolio data for Flutter apps
const portfolioItems = [
  {
    id: 1,
    title: "E-Commerce Pro",
    description: "A full-featured shopping app with real-time inventory, secure payments, and personalized recommendations powered by ML.",
    techStack: ["Flutter", "Firebase", "BLoC", "Stripe"],
    color: "#ec4899",
    icon: "🛒",
    features: ["Real-time sync", "Payment gateway", "Analytics dashboard"]
  },
  {
    id: 2,
    title: "Health Tracker",
    description: "Comprehensive health monitoring app with wearable device integration, custom workout plans, and nutrition tracking.",
    techStack: ["Flutter", "Dart", "Health API", "GraphQL"],
    color: "#10b981",
    icon: "💪",
    features: ["Wearable sync", "AI coaching", "Health reports"]
  },
  {
    id: 3,
    title: "Social Connect",
    description: "Modern social networking platform with real-time messaging, stories, live streaming, and augmented reality filters.",
    techStack: ["Flutter", "WebRTC", "Socket.io", "AWS"],
    color: "#8b5cf6",
    icon: "🌟",
    features: ["Video calls", "AR filters", "Stories"]
  },
  {
    id: 4,
    title: "Finance Manager",
    description: "Personal finance app with expense tracking, budget planning, investment portfolio management, and bill reminders.",
    techStack: ["Flutter", "Plaid API", "Riverpod", "Hive"],
    color: "#f59e0b",
    icon: "💰",
    features: ["Bank sync", "Investments", "Budget alerts"]
  },
  {
    id: 5,
    title: "Travel Buddy",
    description: "Travel planning app with itinerary management, flight bookings, and local recommendations.",
    techStack: ["Flutter", "Google Maps", "Firebase", "REST API"],
    color: "#06b6d4",
    icon: "✈️",
    features: ["Trip planning", "Booking integration", "Local guides"]
  },
  {
    id: 6,
    title: "Food Delivery",
    description: "Food delivery platform with real-time tracking, multiple restaurant integration, and order management.",
    techStack: ["Flutter", "Node.js", "MongoDB", "Stripe"],
    color: "#ef4444",
    icon: "🍔",
    features: ["Real-time tracking", "Multi-restaurant", "Promotions"]
  }
]

const socialLinks = [
  { name: "GitHub", icon: "github", url: "https://github.com", color: "hover:text-white" },
  { name: "LinkedIn", icon: "linkedin", url: "https://linkedin.com", color: "hover:text-blue-400" },
  { name: "Twitter", icon: "twitter", url: "https://twitter.com", color: "hover:text-cyan-400" },
  { name: "Instagram", icon: "instagram", url: "https://instagram.com", color: "hover:text-pink-400" },
  { name: "Email", icon: "mail", url: "mailto:hello@developer.com", color: "hover:text-yellow-400" }
]

const ITEMS_PER_PAGE = 4

function App() {
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = Math.ceil(portfolioItems.length / ITEMS_PER_PAGE)

  const currentProjects = portfolioItems.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* Simple Background */}
      <div className="fixed inset-0 z-0 bg-[#0a0a0f]" />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500 flex items-center justify-center font-bold text-xl">
              FD
            </div>
            <div>
              <h1 className="font-bold text-lg">Flutter Developer</h1>
              <p className="text-xs text-gray-400">Portfolio 2024</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-8">
            {['Projects', 'About', 'Skills', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-gray-300 hover:text-cyan-400 transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center pt-20">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-sm text-gray-300">Available for freelance work</span>
              </div>

              <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Building
                <span className="text-cyan-400"> Beautiful</span>
                <br />Mobile Experiences
              </h2>

              <p className="text-xl text-gray-400 mb-8 max-w-lg">
                I'm a passionate Flutter developer crafting high-performance,
                pixel-perfect mobile applications that users love.
              </p>

              <div className="flex flex-wrap gap-4">
                <a href="#projects" className="px-8 py-4 rounded-full bg-cyan-500 font-semibold hover:bg-cyan-400 transition-colors">
                  View Projects
                </a>
                <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/5 transition-colors flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download Resume
                </button>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12">
                {[
                  { number: "50+", label: "Projects" },
                  { number: "3+", label: "Years Exp." },
                  { number: "100%", label: "Satisfaction" }
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-3xl font-bold text-cyan-400">{stat.number}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Phone */}
            <div className="relative mx-auto w-[300px] h-[600px]">
              {/* Phone Frame */}
              <div className="absolute inset-0 rounded-[3rem] bg-gray-800 p-3 shadow-2xl">
                <div className="relative w-full h-full rounded-[2.5rem] bg-black overflow-hidden">
                  {/* Dynamic Phone Screen Content */}
                  <div
                    className="absolute inset-0 p-6 transition-colors duration-300"
                    style={{ backgroundColor: portfolioItems[0].color }}
                  >
                    {/* Phone Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl" />

                    {/* App Preview */}
                    <div className="mt-12 space-y-4">
                      <div className="text-4xl mb-6">{portfolioItems[0].icon}</div>
                      <h3 className="text-2xl font-bold text-white">{portfolioItems[0].title}</h3>
                      <p className="text-white/80 text-sm">{portfolioItems[0].description}</p>

                      {/* App Interface Preview */}
                      <div className="mt-6 space-y-2">
                        {portfolioItems[0].features.map((feature, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 bg-white/20 rounded-lg p-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            <span className="text-xs text-white">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {portfolioItems[0].techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 text-xs bg-white/20 rounded-full text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Fake App Buttons */}
                      <div className="flex gap-3 mt-8">
                        <div className="flex-1 bg-white text-black rounded-xl py-3 text-center text-sm font-semibold">
                          Get App
                        </div>
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="min-h-screen py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Featured <span className="text-cyan-400">Projects</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                A showcase of mobile applications I've built with Flutter,
                each representing unique challenges and solutions.
              </p>
            </div>

            {/* Project Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              {currentProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="group relative p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 cursor-pointer overflow-hidden"
                >
                  {/* Background */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                    style={{ backgroundColor: project.color }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                        style={{ backgroundColor: project.color }}
                      >
                        {project.icon}
                      </div>
                      <span className="text-xs text-gray-500">0{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</span>
                    </div>

                    <h3 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Arrow */}
                  <div className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-4 mt-12">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/10 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <div className="flex gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-full transition-colors ${
                      currentPage === page
                        ? 'bg-cyan-500 text-white'
                        : 'bg-white/10 border border-white/10 hover:bg-white/20'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/10 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <p className="text-center text-gray-500 text-sm mt-4">
              Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, portfolioItems.length)} of {portfolioItems.length} projects
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="min-h-screen py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Skills & <span className="text-violet-400">Expertise</span>
              </h2>
            </div>

            {/* Skill Widgets */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Flutter", level: 95, color: "#06b6d4", icon: "📱" },
                { title: "Dart", level: 90, color: "#3b82f6", icon: "🎯" },
                { title: "Firebase", level: 85, color: "#f59e0b", icon: "🔥" },
                { title: "State Management", level: 92, color: "#8b5cf6", icon: "🔄" },
                { title: "REST APIs", level: 88, color: "#10b981", icon: "🌐" },
                { title: "UI/UX Design", level: 85, color: "#ec4899", icon: "🎨" }
              ].map((skill, index) => (
                <div
                  key={index}
                  className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-3xl">{skill.icon}</span>
                    <div>
                      <h3 className="font-semibold">{skill.title}</h3>
                      <p className="text-xs text-gray-500">Expert Level</p>
                    </div>
                  </div>

                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%`, backgroundColor: skill.color }}
                    />
                  </div>

                  <div className="mt-2 text-right text-xs text-gray-500">
                    {skill.level}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen py-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                About <span className="text-pink-400">Me</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="w-full aspect-square rounded-3xl bg-cyan-500/20 p-8">
                  <div className="w-full h-full rounded-2xl bg-gray-800 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-cyan-500 flex items-center justify-center text-5xl">
                        👨‍💻
                      </div>
                      <h3 className="text-xl font-bold">Flutter Developer</h3>
                      <p className="text-gray-400 text-sm">Mobile App Specialist</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 px-4 py-2 rounded-full bg-cyan-500 text-black text-sm font-semibold">
                  🚀 Available
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-lg text-gray-300 leading-relaxed">
                  I'm a passionate <span className="text-cyan-400">Flutter developer</span> with 3+ years of experience
                  building high-quality mobile applications for iOS and Android.
                </p>

                <p className="text-gray-400 leading-relaxed">
                  I specialize in creating beautiful, performant, and user-friendly mobile experiences.
                  My approach combines technical excellence with creative problem-solving to deliver
                  apps that users love.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "✓", text: "Clean Architecture" },
                    { icon: "✓", text: "Test-Driven Development" },
                    { icon: "✓", text: "Agile Methodology" },
                    { icon: "✓", text: "App Store Optimization" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-300">
                      <span className="text-green-400">{item.icon}</span>
                      <span className="text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 pt-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-cyan-400/50 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-blue-400/50 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-cyan-400/50 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-[50vh] py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Let's <span className="text-cyan-400">Connect</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Have a project in mind or want to discuss opportunities?
              Feel free to reach out!
            </p>

            <a
              href="mailto:hello@developer.com"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-cyan-500 font-semibold hover:bg-cyan-400 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Get In Touch
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2024 Flutter Developer. Built with ❤️
            </p>
            <div className="flex gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-gray-500 ${link.color} transition-colors duration-300 hover:scale-110`}
                >
                  {link.icon === 'github' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  )}
                  {link.icon === 'linkedin' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  )}
                  {link.icon === 'twitter' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  )}
                  {link.icon === 'instagram' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                  )}
                  {link.icon === 'mail' && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>

      {/* Floating Dock Navigation - Desktop Only */}
      <div className="hidden lg:flex fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-end gap-2 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10">
          {[
            { icon: "🏠", label: "Home", href: "#" },
            { icon: "📱", label: "Projects", href: "#projects" },
            { icon: "👨‍💻", label: "Skills", href: "#skills" },
            { icon: "👤", label: "About", href: "#about" },
            { icon: "📧", label: "Contact", href: "#contact" }
          ].map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="group relative flex flex-col items-center p-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              <span className="text-2xl mb-1">{item.icon}</span>
              <span className="text-[10px] text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-5">
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
