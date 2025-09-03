import React, { useState, useEffect } from 'react';

// SVG Icons as React Components
const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const skillIcons = {
  React: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -10.23174 23 20.46348" className="w-12 h-12 text-blue-400"><circle cx="0" cy="0" r="2.05" fill="currentColor"></circle><g stroke="currentColor" strokeWidth="1" fill="none"><ellipse rx="11" ry="4.2"></ellipse><ellipse rx="11" ry="4.2" transform="rotate(60)"></ellipse><ellipse rx="11" ry="4.2" transform="rotate(120)"></ellipse></g></svg>,
  HTML5: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-12 h-12 text-orange-500"><path fill="currentColor" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438zM8.5 5.5h8l-.25 3h-4.5l.25 3h4l-.25 3.5L12 16.25l-2.25-.75-.15-2h-3l.3 4.75L12 20l5.25-1.5.9-10.25H4.5z"/></svg>,
  CSS: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-12 h-12 text-blue-500"><path fill="currentColor" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438zM19.5 5.5h-15l.3 3h11.4l-.3 3h-8.1l.3 3h7.5l-.4 3.5L12 18.25l-2.6-.75-.15-2h-3l.3 4.75L12 21l5.25-1.5.9-10.25H19.5z"/></svg>,
  Python: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-12 h-12 text-yellow-400"><path fill="currentColor" d="M12 1.5A9.47 9.47 0 002.5 11v7.5A2.5 2.5 0 005 21h3.5v-5a2.5 2.5 0 015 0v5H17a2.5 2.5 0 002.5-2.5V11A9.47 9.47 0 0012 1.5zm-5 7a2.5 2.5 0 110-5a2.5 2.5 0 010 5zm10 0a2.5 2.5 0 110-5a2.5 2.5 0 010 5z"/></svg>,
  MySQL: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-12 h-12 text-blue-600"><path fill="currentColor" d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8a8 8 0 01-8 8z"/><path fill="currentColor" d="M12.5 5.18V10h3.75a5.25 5.25 0 00-3.75-4.82zM11.5 10V5.18A5.25 5.25 0 007.75 10z"/><path fill="currentColor" d="M12.5 11v5.82a5.25 5.25 0 003.75-4.82H12.5zm-1 0H7.75a5.25 5.25 0 003.75 4.82V11z"/></svg>,
  Figma: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-12 h-12"><path fill="#f24e1e" d="M12 24a6 6 0 01-6-6v-6a6 6 0 1112 0v6a6 6 0 01-6 6z"/><path fill="#ff7262" d="M12 12a6 6 0 01-6-6h12a6 6 0 01-6 6z"/><path fill="#a259ff" d="M6 12a6 6 0 016-6v12a6 6 0 01-6-6z"/><path fill="#1abcfe" d="M12 12a6 6 0 116-6a6 6 0 01-6 6z"/><path fill="#0acf83" d="M12 18a6 6 0 116-6a6 6 0 01-6 6z"/></svg>,
};

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const navLinks = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold text-slate-800 cursor-pointer" onClick={() => scrollToSection('home')}>Rishita.</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map(link => (
                <button key={link} onClick={() => scrollToSection(link.toLowerCase())} className="text-slate-600 hover:text-teal-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  {link}
                </button>
              ))}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-teal-500 focus:outline-none">
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map(link => (
              <button key={link} onClick={() => scrollToSection(link.toLowerCase())} className="text-slate-600 hover:text-teal-500 block px-3 py-2 rounded-md text-base font-medium w-full text-left">
                {link}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="min-h-screen flex items-center justify-center text-center bg-gray-50 pt-20">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-5xl md:text-7xl font-bold text-slate-800 animate-fade-in-down">Upputuri Naga Rishita</h1>
      <p className="mt-4 text-xl md:text-2xl text-teal-600 font-semibold animate-fade-in-up animation-delay-300">Full Stack Developer & Creative Enthusiast</p>
      <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600 animate-fade-in-up animation-delay-600">I’m passionate about building elegant and functional web applications. My expertise spans across modern technologies including React, Python, and SQL, with a keen eye for design using Figma.</p>
      <div className="mt-10 animate-fade-in-up animation-delay-900">
        <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600 transition-transform transform hover:scale-105 shadow-lg">
          Contact Me
        </button>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-20 bg-white">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-4xl font-bold text-slate-800 mb-4">About Me</h2>
      <p className="text-lg text-slate-600 leading-relaxed">As a first-year Computer Science Engineering student, I am deeply fascinated by the ever-evolving world of technology. My passion lies in both full-stack development and the creative realms of UI/UX design. I am constantly exploring new concepts in Artificial Intelligence and am driven by a desire to learn and build innovative solutions.</p>
    </div>
  </section>
);

const Skills = () => {
  const skillsList = ["React", "HTML5", "CSS", "Python", "MySQL", "Figma"];
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-800 text-center mb-12">My Tech Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {skillsList.map(skill => {
            const Icon = skillIcons[skill];
            return (
              <div key={skill} className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow transform hover:-translate-y-1">
                <Icon />
                <p className="mt-4 font-semibold text-slate-700">{skill}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Derm AI",
      description: "An AI-powered skin disease detector that provides preliminary analysis of skin conditions from images.",
      link: "https://derm-ai-eight-ashen.vercel.app/"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-800 text-center mb-12">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(project => (
            <div key={project.title} className="bg-gray-50 rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform">
              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">{project.title}</h3>
                <p className="text-slate-600 mb-4">{project.description}</p>
                <a href={project.link} className="inline-block bg-teal-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors">
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-20 bg-gray-50">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-slate-800 text-center mb-8">Get in Touch</h2>
      <div className="text-center mb-8">
        <a href="mailto:urishita8888@gmail.com" className="text-lg text-teal-600 hover:underline">urishita8888@gmail.com</a>
      </div>
      <form className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700">Name</label>
          <input type="text" id="name" name="name" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
          <input type="email" id="email" name="email" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500" />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
          <textarea id="message" name="message" rows="4" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"></textarea>
        </div>
        <div className="text-center">
          <button type="submit" className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600 transition-transform transform hover:scale-105 shadow-lg">
            Send Message
          </button>
        </div>
      </form>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white py-6">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500">
      <p>&copy; 2025 Upputuri Naga Rishita. All Rights Reserved.</p>
    </div>
  </footer>
);

// --- Main App Component ---

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(section => {
      observer.observe(section);
    });
  }, []);

  return (
    <div className="font-sans bg-gray-50 text-slate-800 antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

