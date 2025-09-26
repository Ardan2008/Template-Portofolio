const projects = [
    {
        title: "Portfolio Website",
        desc: "A modern personal portfolio with neon-futuristic style.",
        img: "src/assets/port.png",
        demo: "#",
        code: "#",
        tags: ["React", "Tailwind", "Framer Motion"],
    },
    {
        title: "E-commerce Store",
        desc: "Frontend for an e-commerce store with product filtering and cart system.",
        img: "src/assets/come.png",
        demo: "#",
        code: "#",
        tags: ["React", "Redux", "API"],
    },
    {
        title: "Analytics Dashboard",
        desc: "Interactive dashboard with charts, real-time data, and dark theme.",
        img: "src/assets/analy.png",
        demo: "#",
        code: "#",
        tags: ["Chart.js", "Dark Mode", "Realtime"],
    },
    {
        title: "Social Media App",
        desc: "Connect with friends and share updates in real-time.",
        img: "src/assets/sma.png",
        demo: "#",
        code: "#",
        tags: ["Firebase", "React Native", "Realtime"],
    },
    {
        title: "Task Manager",
        desc: "Organize your tasks with a sleek, modern interface and keep track of deadlines efficiently.",
        img: "src/assets/task.png",
        demo: "#",
        code: "#",
        tags: ["React", "LocalStorage", "UI/UX"],
    },
    {
        title: "App Coffee",
        desc: "A modern coffee app with menu browsing, favorites, and order tracking.",
        img: "src/assets/coffee.png",
        demo: "#",
        code: "#",
        tags: ["UI/UX"],
    },
];

export default function Projects() {
    return (
        <section
        id="projects"
        className="py-20 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative rounded-4xl"
        >
        <div className="max-w-6xl mx-auto text-center">
            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text 
            bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 mb-4">
            🚀 My Projects
            </h2>
            <p className="text-white/70 mb-12 max-w-2xl mx-auto">
            Here are some of the projects I've worked on recently. Feel free to explore and check out the code!
            </p>

            {/* Project Grid */}
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
                <div
                key={i}
                className="group relative rounded-2xl overflow-hidden bg-white/10 border border-white/20 backdrop-blur-md 
                shadow-lg hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] transition-all duration-500"
                >
                <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="p-5 text-left text-white">
                    <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                    <p className="text-sm text-white/70 mb-3">{p.desc}</p>
                    <div className="flex gap-3">
                    <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-1 rounded-full text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white 
                        hover:from-pink-500 hover:to-rose-500 hover:shadow-[0_0_20px_rgba(236,72,153,0.8)] transition-all duration-300"
                    >
                        Demo
                    </a>
                    <a
                        href={p.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-1 rounded-full text-sm border border-white/30 text-white hover:bg-white/20 transition-all duration-300"
                    >
                        Code
                    </a>
                    </div>
                </div>
                </div>
            ))}
            </div>
        </div>
        </section>
    );
}
