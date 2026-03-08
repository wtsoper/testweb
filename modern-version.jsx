import { useState } from 'react';
import { Menu, X, ExternalLink, Github, Linkedin, Mail, ChevronDown, ArrowRight } from 'lucide-react';

export default function ModernPortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState(null);

  const navigation = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Blog', id: 'blog' },
    { name: 'Contact', id: 'contact' }
  ];

  const projects = [
    {
      title: 'Project Alpha',
      description: 'A revolutionary approach to solving modern problems',
      tags: ['React', 'Design', 'Innovation'],
      link: '#'
    },
    {
      title: 'Project Beta',
      description: 'Exploring the intersection of technology and humanity',
      tags: ['UX', 'Research', 'Development'],
      link: '#'
    },
    {
      title: 'Project Gamma',
      description: 'Building tools that matter',
      tags: ['Full Stack', 'Architecture', 'Scaling'],
      link: '#'
    }
  ];

  const blogPosts = [
    { title: 'The Future of Web Design', date: 'Mar 2026', excerpt: 'Thoughts on where design is heading...' },
    { title: 'Learning Through Building', date: 'Feb 2026', excerpt: 'Why hands-on projects teach best...' },
    { title: 'Simplicity in Complexity', date: 'Jan 2026', excerpt: 'Finding elegance in difficult problems...' }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen font-sans">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-screen opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500 rounded-full mix-blend-screen opacity-20 blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 border-b border-slate-700/50 backdrop-blur-md bg-slate-900/80 sticky top-0">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
            William Soper
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {navigation.map(item => (
              <a key={item.id} href={`#${item.id}`} className="text-sm font-medium hover:text-cyan-400 transition duration-300">
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-700/50 bg-slate-800/95 backdrop-blur">
            <div className="px-6 py-4 flex flex-col gap-4">
              {navigation.map(item => (
                <a key={item.id} href={`#${item.id}`} className="text-sm font-medium hover:text-cyan-400 transition">
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative z-10 max-w-6xl mx-auto px-6 py-24 min-h-screen flex flex-col justify-center">
        <div className="space-y-8 max-w-3xl">
          <div className="space-y-4 animate-fade-in">
            <h1 className="text-6xl md:text-7xl font-bold leading-tight">
              Just another human
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                in this beautiful mess
              </span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-xl">
              A creative technologist exploring the intersection of design, development, and human connection. Building things that matter.
            </p>
          </div>

          <div className="flex gap-4 pt-8">
            <a href="#projects" className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-black px-6 py-3 rounded-lg font-semibold transition duration-300 group">
              View Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 border border-cyan-400 hover:bg-cyan-400/10 text-cyan-400 px-6 py-3 rounded-lg font-semibold transition duration-300">
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">About Me</h2>
          <div className="space-y-4 text-slate-300 text-lg leading-relaxed">
            <p>
              With a passion for creating meaningful digital experiences, I blend technical expertise with creative thinking to solve complex problems.
            </p>
            <p>
              I believe in the power of simplicity, the importance of user empathy, and the endless possibilities when design meets technology.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-6">
            {['Design', 'Development', 'Strategy', 'Innovation'].map(skill => (
              <div key={skill} className="bg-slate-700/50 rounded-lg p-4 text-center font-semibold text-cyan-400">
                {skill}
              </div>
            ))}
          </div>
        </div>
        <div className="aspect-square bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-2xl border border-cyan-400/30 flex items-center justify-center">
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-cyan-400 to-teal-400 rounded-full mx-auto mb-4 opacity-50"></div>
            <p className="text-slate-400">Your photo here</p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl md:text-5xl font-bold mb-16">Featured Work</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group bg-gradient-to-br from-slate-700/50 to-slate-800/50 border border-slate-600/50 rounded-xl p-8 hover:border-cyan-400/50 transition duration-300 hover:shadow-2xl hover:shadow-cyan-500/10">
              <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition">{project.title}</h3>
              <p className="text-slate-300 mb-6">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <a href={project.link} className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-semibold group-hover:gap-4 transition">
                View Project
                <ExternalLink size={16} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl md:text-5xl font-bold mb-16">Latest Writing</h2>
        <div className="space-y-6">
          {blogPosts.map((post, idx) => (
            <div key={idx} className="group border-b border-slate-700/50 pb-6 hover:border-cyan-400/50 transition">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition cursor-pointer">
                    {post.title}
                  </h3>
                  <p className="text-slate-400 mb-2">{post.excerpt}</p>
                  <p className="text-sm text-slate-500">{post.date}</p>
                </div>
                <ArrowRight size={20} className="text-slate-500 group-hover:text-cyan-400 transition mt-2 group-hover:translate-x-1 flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-400/30 rounded-2xl p-12 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">Let's Connect</h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Have an idea? Want to collaborate? Reach out and let's create something amazing together.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <a href="mailto:wtsoper@msn.com" className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-black px-8 py-3 rounded-lg font-semibold transition">
              <Mail size={18} />
              Email Me
            </a>
            <a href="#" className="inline-flex items-center gap-2 border border-cyan-400 hover:bg-cyan-400/10 text-cyan-400 px-8 py-3 rounded-lg font-semibold transition">
              <Github size={18} />
              GitHub
            </a>
            <a href="#" className="inline-flex items-center gap-2 border border-cyan-400 hover:bg-cyan-400/10 text-cyan-400 px-8 py-3 rounded-lg font-semibold transition">
              <Linkedin size={18} />
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-700/50 py-8 px-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-sm text-slate-400">
          <p>&copy; 2026 William Soper. All rights reserved.</p>
          <p>Built with React & Creative Vision</p>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}
