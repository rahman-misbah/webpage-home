export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-8 py-16 overflow-hidden bg-grid-effect font-mono">
      <main className="w-full max-w-3xl flex flex-col gap-16">
        
        {/* Hero Section */}
        <section className="flex flex-col gap-4">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight m-0 hover-glitch animate-typing text-white whitespace-nowrap overflow-hidden">
              Hi, I'm Misbahur Rahman
            </h1>
          </div>
          <p className="text-lg md:text-xl text-[#555] max-w-2xl opacity-0 animate-fade-in" style={{ animationDelay: '2.5s' }}>
            Software Engineer specializing in modern web technologies, scalable systems, and elegant user interfaces.
            Welcome to my digital workspace.
          </p>
        </section>

        {/* About Section */}
        <section className="animate-fade-in" style={{ animationDelay: '2.8s' }}>
          <h2 className="text-2xl mb-6 pb-2 border-b border-[#333] text-[#eaeaea]">_about</h2>
          <p className="text-[#555] leading-relaxed">
            I build things for the web. Currently focused on creating high-performance, accessible, and 
            beautiful web applications. When I'm not coding, I'm exploring new technologies and writing about my findings.
          </p>
        </section>

        {/* Projects Section */}
        <section className="animate-fade-in" style={{ animationDelay: '3s' }}>
          <h2 className="text-2xl mb-6 pb-2 border-b border-[#333] text-[#eaeaea]">_projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="project-card border border-[#333] p-6 bg-black/60 backdrop-blur-sm transition-all duration-300 hover:border-white hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(255,255,255,0.1)]">
              <h3 className="text-xl mb-2 text-white">Project Alpha</h3>
              <p className="text-[#555] text-sm">
                A high-performance distributed computing framework built with Rust and WebAssembly.
              </p>
            </div>

            <div className="project-card border border-[#333] p-6 bg-black/60 backdrop-blur-sm transition-all duration-300 hover:border-white hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(255,255,255,0.1)]">
              <h3 className="text-xl mb-2 text-white">Neural UI</h3>
              <p className="text-[#555] text-sm">
                A React component library that uses AI to adapt its design to user preferences in real-time.
              </p>
            </div>

            <div className="project-card border border-[#333] p-6 bg-black/60 backdrop-blur-sm transition-all duration-300 hover:border-white hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(255,255,255,0.1)]">
              <h3 className="text-xl mb-2 text-white">Data Mesh</h3>
              <p className="text-[#555] text-sm">
                Real-time data visualization dashboard capable of processing millions of events per second.
              </p>
            </div>

          </div>
        </section>

        {/* Contact Section */}
        <section className="animate-fade-in flex gap-4" style={{ animationDelay: '3.5s' }}>
          <h2 className="text-2xl mb-6 pb-2 border-b border-[#333] text-[#eaeaea] w-full hidden">_contact</h2>
          <a href="mailto:hello@example.com" className="inline-flex items-center px-4 py-2 border border-[#333] transition-all duration-200 hover:bg-[#eaeaea] hover:text-[#050505] hover:border-[#eaeaea]">
            Email
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 border border-[#333] transition-all duration-200 hover:bg-[#eaeaea] hover:text-[#050505] hover:border-[#eaeaea]">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 border border-[#333] transition-all duration-200 hover:bg-[#eaeaea] hover:text-[#050505] hover:border-[#eaeaea]">
            LinkedIn
          </a>
        </section>

      </main>
    </div>
  );
}
