const { useState, useEffect } = React;

function Portfolio() {
    const [scrollY, setScrollY] = useState(0);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
        
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('mousemove', handleMouseMove);
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    useEffect(() => {
        if (window.lucide) {
            lucide.createIcons();
        }
    });

    const skills = [
        { name: 'Python', icon: 'terminal', accent: 'bg-emerald-400' },
        { name: 'HTML/CSS', icon: 'code', accent: 'bg-orange-400' },
        { name: 'JavaScript', icon: 'zap', accent: 'bg-amber-300' },
        { name: 'React', icon: 'cpu', accent: 'bg-sky-400' },
        { name: 'Flask', icon: 'terminal', accent: 'bg-violet-400' },
        { name: 'Django', icon: 'code', accent: 'bg-teal-400' }
    ];

    const projects = [
        {
            title: 'B&K Website',
            desc: 'Modern business website with responsive design and interactive features',
            tech: ['HTML', 'CSS', 'JavaScript'],
            color: 'bg-indigo-500',
            icon: 'globe',
            rotate: '-rotate-2',
            github: 'https://github.com/yourusername/bk-website'
        },
        {
            title: 'Quiz Maker App',
            desc: 'Interactive quiz creation platform with real-time scoring and analytics',
            tech: ['React', 'Flask', 'Python'],
            color: 'bg-fuchsia-500',
            icon: 'brain',
            rotate: 'rotate-1',
            github: 'https://github.com/yourusername/quiz-maker'
        },
        {
            title: 'E-Commerce Platform',
            desc: 'Full-featured online store with cart, checkout, and payment integration',
            tech: ['React', 'Django', 'PostgreSQL'],
            color: 'bg-rose-500',
            icon: 'briefcase',
            rotate: '-rotate-1',
            github: 'https://github.com/yourusername/ecommerce'
        },
        {
            title: 'Wordhunt Solver',
            desc: 'Algorithm-based solver for word puzzle games with optimized search',
            tech: ['Python', 'Algorithms'],
            color: 'bg-cyan-500',
            icon: 'sparkles',
            rotate: 'rotate-2',
            github: 'https://github.com/yourusername/wordhunt-solver'
        },
        {
            title: 'Personal Blog',
            desc: 'Content management system with markdown support and SEO optimization',
            tech: ['Django', 'Python', 'HTML/CSS'],
            color: 'bg-amber-500',
            icon: 'coffee',
            rotate: '-rotate-1',
            github: 'https://github.com/yourusername/blog'
        },
        {
            title: 'Weather App',
            desc: 'Real-time weather application with location-based forecasts and alerts',
            tech: ['React', 'API', 'JavaScript'],
            color: 'bg-blue-500',
            icon: 'cloud-rain',
            rotate: 'rotate-1',
            github: 'https://github.com/yourusername/weather-app'
        }
    ];

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="bg-slate-950 text-white min-h-screen font-sans overflow-x-hidden">
            <div 
                className="fixed w-6 h-6 border-4 border-emerald-400 rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-150"
                style={{ 
                    left: mousePos.x - 12, 
                    top: mousePos.y - 12,
                    transform: scrollY > 100 ? 'scale(1.5)' : 'scale(1)'
                }}
            />

            <nav className={`fixed top-0 w-full z-40 transition-all duration-500 ${scrollY > 50 ? 'bg-slate-950/95 backdrop-blur border-b-4 border-emerald-400' : 'bg-transparent'}`}>
                <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
                    <div className="text-3xl font-black tracking-tighter">
                        <span className="bg-emerald-400 text-slate-950 px-3 py-1 transform -rotate-1 inline-block">DEV</span>
                    </div>
                    <div className="flex gap-12">
                        {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                            <button
                                key={item}
                                onClick={() => scrollToSection(item.toLowerCase())}
                                className="text-white hover:text-emerald-400 font-bold text-lg relative group uppercase tracking-wide transition-colors duration-300"
                            >
                                {item}
                                <span className="absolute -bottom-2 left-0 w-0 h-1 bg-emerald-400 group-hover:w-full transition-all duration-300" />
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            <section id="home" className="min-h-screen flex items-center justify-center relative px-8 pt-20">
                <div className="absolute top-1/4 left-10 w-32 h-32 bg-emerald-400 opacity-10 rotate-45 animate-pulse" style={{ animationDuration: '4s' }} />
                <div className="absolute bottom-1/3 right-20 w-40 h-40 bg-fuchsia-500 opacity-10 rounded-full animate-pulse" style={{ animationDuration: '5s' }} />
                
                <div className="max-w-6xl z-10 relative">
                    <div className="mb-8">
                        <div className="inline-block bg-emerald-400 text-slate-950 px-6 py-3 font-black text-2xl transform -rotate-2 mb-8">
                            FULL STACK DEVELOPER
                        </div>
                    </div>
                    
                    <h1 className="text-8xl md:text-9xl font-black mb-8 leading-none tracking-tighter">
                        <span className="inline-block transform hover:scale-110 transition-transform duration-300 cursor-default">CODE</span>
                        <br />
                        <span className="inline-block transform hover:scale-110 transition-transform duration-300 cursor-default text-emerald-400">CREATE</span>
                        <br />
                        <span className="bg-white text-slate-950 px-4 inline-block transform hover:rotate-2 transition-transform duration-300 cursor-default">INNOVATE</span>
                    </h1>
                    
                    <p className="text-2xl font-bold mb-12 max-w-2xl border-l-8 border-emerald-400 pl-6">
                        Building powerful web solutions that merge creativity with clean, efficient code
                    </p>
                    
                    <button
                        onClick={() => scrollToSection('projects')}
                        className="group bg-emerald-400 text-slate-950 px-10 py-5 font-black text-xl hover:bg-fuchsia-500 hover:text-white transition-all duration-300 transform hover:scale-105 hover:rotate-1 uppercase tracking-wider inline-flex items-center gap-3"
                    >
                        Explore Projects
                        <i data-lucide="external-link" className="w-6 h-6 group-hover:translate-x-2 transition-transform"></i>
                    </button>
                </div>
                
                <button
                    onClick={() => scrollToSection('about')}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce border-4 border-emerald-400 rounded-full p-3 hover:bg-emerald-400 hover:text-slate-950 transition-colors duration-300"
                >
                    <i data-lucide="chevron-down" className="w-8 h-8"></i>
                </button>
            </section>

            <section id="about" className="min-h-screen flex items-center justify-center px-8 py-20 bg-emerald-400 text-slate-950">
                <div className="max-w-6xl w-full z-10">
                    <h2 className="text-7xl font-black mb-16 tracking-tighter">
                        <span className="bg-slate-950 text-emerald-400 px-4 py-2 inline-block transform rotate-1">ABOUT ME</span>
                    </h2>
                    
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="bg-slate-950 p-12 border-8 border-slate-950 transform -rotate-2 hover:rotate-0 transition-all duration-500">
                                <i data-lucide="user" className="w-32 h-32 text-emerald-400 mb-6" stroke-width="2"></i>
                                <div className="text-white">
                                    <p className="text-xl font-bold mb-4">
                                        Hey there! I'm a passionate developer who loves turning ideas into reality through code.
                                    </p>
                                    <p className="text-lg mb-4">
                                        With expertise across the full stack, I build everything from sleek frontends to robust backends.
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-6">
                            <div className="bg-slate-950 text-white p-8 border-l-8 border-fuchsia-500 transform hover:scale-105 transition-transform duration-300">
                                <h3 className="text-3xl font-black mb-3 text-fuchsia-400">PROBLEM SOLVER</h3>
                                <p className="font-semibold text-lg">I thrive on tackling complex challenges and finding elegant solutions that just work.</p>
                            </div>
                            
                            <div className="bg-slate-950 text-white p-8 border-l-8 border-cyan-500 transform hover:scale-105 transition-transform duration-300">
                                <h3 className="text-3xl font-black mb-3 text-cyan-400">LIFELONG LEARNER</h3>
                                <p className="font-semibold text-lg">Always exploring new technologies and pushing the boundaries of what's possible.</p>
                            </div>
                            
                            <div className="bg-slate-950 text-white p-8 border-l-8 border-amber-500 transform hover:scale-105 transition-transform duration-300">
                                <h3 className="text-3xl font-black mb-3 text-amber-400">DETAIL-ORIENTED</h3>
                                <p className="font-semibold text-lg">From pixel-perfect designs to optimized algorithms, I sweat the details.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="skills" className="min-h-screen flex items-center justify-center px-8 py-20">
                <div className="max-w-7xl w-full z-10">
                    <h2 className="text-7xl font-black mb-20 tracking-tighter">
                        <span className="bg-emerald-400 text-slate-950 px-4 py-2 inline-block transform -rotate-1">TECH STACK</span>
                    </h2>
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                        {skills.map((skill, idx) => (
                            <div
                                key={skill.name}
                                className="group relative bg-slate-900 text-white p-10 hover:scale-105 transition-all duration-300 cursor-pointer border-4 border-slate-800 hover:border-emerald-400"
                                style={{ animation: `slideUp 0.6s ease-out ${idx * 0.1}s backwards` }}
                            >
                                <div className={`absolute top-0 left-0 w-full h-2 ${skill.accent} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
                                <div className="relative">
                                    <i data-lucide={skill.icon} className="w-16 h-16 mb-6 group-hover:text-emerald-400 transition-colors duration-300" stroke-width="2.5"></i>
                                    <h3 className="text-3xl font-black uppercase tracking-tight">{skill.name}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="projects" className="min-h-screen flex items-center justify-center px-8 py-20 bg-slate-900">
                <div className="max-w-7xl w-full z-10">
                    <h2 className="text-7xl font-black mb-20 tracking-tighter">
                        <span className="bg-emerald-400 text-slate-950 px-4 py-2 inline-block transform rotate-1">PROJECTS</span>
                    </h2>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {projects.map((project, idx) => (
                            <div
                                key={idx}
                                className={`group bg-slate-950 text-white p-8 hover:scale-105 transition-all duration-500 cursor-pointer transform ${project.rotate} hover:rotate-0 border-4 border-slate-800 hover:border-emerald-400`}
                            >
                                <div className={`w-20 h-20 ${project.color} mb-6 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300`}>
                                    <i data-lucide={project.icon} className="w-10 h-10 text-white" stroke-width="3"></i>
                                </div>
                                
                                <h3 className="text-3xl font-black mb-4 uppercase tracking-tight group-hover:text-emerald-400 transition-colors duration-300">{project.title}</h3>
                                <p className="text-lg mb-6 font-semibold text-gray-400">{project.desc}</p>
                                
                                <div className="flex flex-wrap gap-3 mb-6">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-4 py-2 bg-slate-800 text-emerald-400 font-bold text-sm uppercase tracking-wide border-2 border-slate-700"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                
                                
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-emerald-400 text-slate-950 px-6 py-3 font-black hover:bg-fuchsia-500 hover:text-white transition-all duration-300 transform hover:scale-105 uppercase tracking-wide text-sm"
                                >
                                    <i data-lucide="github" className="w-5 h-5" stroke-width="2.5"></i>
                                    View Code
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="contact" className="min-h-screen flex items-center justify-center px-8 py-20">
                <div className="max-w-5xl w-full text-center z-10">
                    <h2 className="text-7xl md:text-8xl font-black mb-12 tracking-tighter">
                        LET'S <span className="bg-emerald-400 text-slate-950 px-4 inline-block transform -rotate-2">CONNECT</span>
                    </h2>
                    
                    <p className="text-2xl font-bold mb-16 max-w-2xl mx-auto">
                        Have a project in mind? Want to collaborate? I'm always open to exciting opportunities!
                    </p>
                    
                    <div className="flex justify-center gap-8">
                        <button className="group w-24 h-24 bg-slate-800 hover:bg-emerald-400 text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:rotate-12 border-4 border-slate-950">
                            <i data-lucide="github" className="w-12 h-12" stroke-width="2.5"></i>
                        </button>
                        <button className="group w-24 h-24 bg-blue-600 hover:bg-fuchsia-500 text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:rotate-12 border-4 border-slate-950">
                            <i data-lucide="linkedin" className="w-12 h-12" stroke-width="2.5"></i>
                        </button>
                        <button className="group w-24 h-24 bg-rose-600 hover:bg-cyan-500 text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:rotate-12 border-4 border-slate-950">
                            <i data-lucide="mail" className="w-12 h-12" stroke-width="2.5"></i>
                        </button>
                    </div>
                </div>
            </section>

            <footer className="border-t-8 border-emerald-400 py-12 text-center font-black text-xl uppercase tracking-wider bg-slate-900">
                <p className="text-emerald-400">© 2024 — Crafted with Code & Coffee ☕</p>
            </footer>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Portfolio />);