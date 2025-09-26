import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function About() {
    useEffect(() => {
        AOS.init({ once: true });
    }, []);

    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl shadow-xl overflow-hidden px-6 py-16">
        {/* Background Glow */}
        <div className="absolute inset-0">
            <div className="absolute -top-16 -left-16 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-cyan-500/30 rounded-full blur-3xl animate-pulse delay-300" />
        </div>

        <div className="relative z-10 max-w-4xl text-center text-slate-200">
            {/* Title */}
            <h1
            data-aos="fade-up"
            data-aos-easing="ease-in-sine"
            data-aos-duration="1500"
            className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-4"
            >
            ✨ About Me
            </h1>

            {/* Intro Paragraph */}
            <p
            data-aos="fade-up"
            data-aos-easing="ease-in-sine"
            data-aos-delay="200"
            data-aos-duration="1500"
            className="text-lg leading-relaxed mb-8"
            >
            I am a <span className="text-cyan-400 font-semibold">Fullstack Developer</span> focused on building modern web applications with React, Tailwind, and Node.js. 
            My goal is to create user experiences that are fast, scalable, 
            and aesthetic. 🚀
            </p>

            {/* Portfolio & Experience */}
            <div className="grid gap-6 sm:grid-cols-2 text-left mt-10">
            <div
                data-aos="fade-up"
                data-aos-easing="ease-in-sine"
                data-aos-delay="400"
                data-aos-duration="1500"
                className="p-6 rounded-xl border border-slate-700 shadow-lg bg-slate-800/50 
                        hover:scale-105 hover:shadow-cyan-500/40 
                        hover:bg-gradient-to-r hover:from-slate-700/70 hover:via-slate-800/70 hover:to-slate-700/70
                        transition-all duration-700 ease-in-out"
            >
                <h3 className="text-xl font-semibold text-cyan-400 mb-2">📂 Portfolio</h3>
                <p className="text-slate-300">
                Completed various <span className="text-white font-bold">projects from school assignments</span>, 
                such as landing pages, simple websites, and database-based systems.
                </p>
            </div>

            <div
                data-aos="fade-up"
                data-aos-easing="ease-in-sine"
                data-aos-delay="600"
                data-aos-duration="1500"
                className="p-6 rounded-xl border border-slate-700 shadow-lg bg-slate-800/50 
                        hover:scale-105 hover:shadow-purple-500/40 
                        hover:bg-gradient-to-r hover:from-slate-700/70 hover:via-slate-800/70 hover:to-slate-700/70
                        transition-all duration-700 ease-in-out"
            >
                <h3 className="text-xl font-semibold text-purple-400 mb-2">🏆 Experience</h3>
                <p className="text-slate-300">
                Experienced in <span className="text-white font-bold">team collaboration</span>, using <span className="text-white font-bold">GitHub</span> for storing projects and working together effectively.
                </p>
            </div>
            </div>

            {/* Skill Overview */}
            <div className="mt-12">
            <h2
                data-aos="fade-up"
                data-aos-easing="ease-in-sine"
                data-aos-delay="800"
                data-aos-duration="1500"
                className="text-3xl font-bold text-white mb-6"
            >
                ⚡ Skill Overview
            </h2>

            <div className="space-y-6 text-left">
                {[
                { name: "HTML", img: "src/assets/html.png", value: 90, color: "bg-orange-400", delay: 900 },
                { name: "CSS", img: "src/assets/css.png", value: 70, color: "bg-blue-400", delay: 1000 },
                { name: "Tailwind CSS", img: "src/assets/tailwind.png", value: 45, color: "bg-teal-400", delay: 1100 },
                { name: "JavaScript", img: "src/assets/js.png", value: 45, color: "bg-yellow-400", delay: 1200 },
                { name: "React", img: "src/assets/react.png", value: 20, color: "bg-cyan-400", delay: 1300 },
                { name: "Laravel", img: "src/assets/laravel.png", value: 30, color: "bg-red-400", delay: 1400 },
                { name: "MySQL", img: "src/assets/mysql.png", value: 30, color: "bg-sky-400", delay: 1500 },
                ].map(skill => (
                <div
                    key={skill.name}
                    data-aos="fade-up"
                    data-aos-easing="ease-in-sine"
                    data-aos-delay={skill.delay}
                    data-aos-duration="1500"
                >
                    <div className="flex justify-between mb-1 items-center">
                    <span className="text-slate-300 flex items-center gap-2">
                        <img src={skill.img} alt={skill.name} className="w-6 h-6" />
                        {skill.name}
                    </span>
                    <span className="text-slate-400">{skill.value}%</span>
                    </div>
                    <div className="w-full bg-slate-700 h-3 rounded-full overflow-hidden">
                    <div
                        className={`${skill.color} h-3 rounded-full transition-all duration-1000`}
                        style={{ width: `${skill.value}%` }}
                    ></div>
                    </div>
                </div>
                ))}
            </div>
            </div>


            {/* Education Timeline */}
            <div className="mt-20 max-w-6xl mx-auto text-slate-200">
                <h2
                    data-aos="fade-up"
                    data-aos-easing="ease-in-sine"
                    data-aos-duration="1500"
                    className="text-3xl font-bold text-white mb-12 text-center"
                >
                    🎓 Education History
                </h2>

                <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-center justify-center">
                    {/* Left Timeline */}
                    <div className="border-l-2 border-cyan-800/100 pl-2.5 space-y-8">
                    {[{
                        year: "2013 - 2015",
                        school: "TK PGRI 2 MARTOPURO",
                        location: "Purwosari, Pasuruan Regency",
                    },{
                        year: "2015 - 2021",
                        school: "SDN MARTOPURO 2",
                        location: "Purwosari, Pasuruan Regency",
                    },{
                        year: "2021 - 2024",
                        school: "SMP Negeri 1 Purwosari",
                        location: "Purwosari, Pasuruan Regency",
                    },{
                        year: "2024 - Present",
                        school: "SMK Negeri 1 Purwosari",
                        location: "Purwosari, Pasuruan Regency",
                        major: "Software Engineering",
                    }].map((edu, index) => (
                        <div
                        key={edu.school}
                        data-aos="fade-up"
                        data-aos-delay={200 + index * 200}
                        data-aos-duration="1500"
                        className="relative text-start"
                        >
                        <span className="absolute -left-4 top-0 w-3 h-3 rounded-full bg-cyan-500"></span>
                        <h3 className="text-xl font-semibold text-white">{edu.school}</h3>
                        <span className="text-slate-400 text-sm">{edu.year}</span>
                        {edu.major && (
                            <p className="text-slate-300 text-sm italic">Specialization: {edu.major}</p>
                        )}
                        <p className="text-slate-400 text-sm">Location: {edu.location}</p>
                        </div>
                    ))}
                    </div>

                    {/* Right Images */}
                    <div className="relative flex-10 ml-65 max-h-180 flex-col items-end gap-20">
                    <img
                        src="/src/assets/head.png"
                        alt="Education 1"
                        className="w-64 h-40 object-cover rounded-lg shadow-xl translate-y-6"
                    />
                    <img
                        src="/src/assets/pnt.png"
                        alt="Education 2"
                        className="w-64 h-40 object-cover rounded-lg shadow-xl translate-x-15"
                    />
                    <img
                        src="/src/assets/mlm.png"
                        alt="Education 3"
                        className="w-64 h-40 object-cover rounded-lg shadow-xl -translate-y-8 translate-x-6"
                    />
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div
            data-aos="fade-up"
            data-aos-easing="ease-in-sine"
            data-aos-delay="1500"
            data-aos-duration="1500"
            className="mt-12"
            >
            <a
            href="/contact"
            className="relative inline-block px-8 py-3 rounded-full font-semibold text-white overflow-hidden group transition-all duration-500 
                        bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 
                        shadow-lg shadow-cyan-500/40
                        hover:scale-105 hover:shadow-cyan-500/70"
            >
            <span className="relative z-10">Contact Me</span>
            {/* Glow Overlay */}
            <span className="absolute inset-0 bg-white/10 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500"></span>
            </a>
            </div>
        </div>
        </section>
    );
}
