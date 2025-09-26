import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import TextType from '../components/TextType';

export default function Hero() {
    useEffect(() => {
        AOS.init({ once: true });
    }, []);

    return (
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl shadow-xl">
        
        {/* Background Glow */}
        <div className="absolute inset-0">
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-cyan-500/30 rounded-full blur-3xl animate-pulse delay-300" />
        </div>

        <div className="hero-content relative z-10 flex flex-col-reverse md:flex-row items-center gap-10 px-6 text-center md:text-left">
            
            {/* Text Section */}
            <div className="max-w-xl">
            <h2 
                data-aos="fade-right"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                className="text-lg text-cyan-400 font-mono mb-2"
            >
                👋 Hello, I am
            </h2>

            <h1
                data-aos="fade-right"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="200"
                className="relative text-4xl md:text-6xl font-extrabold leading-tight bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 bg-clip-text text-transparent animate-gradient-x"
                style={{
                textShadow: `
                    0 0 10px rgba(168,85,247,0.7),
                    0 0 20px rgba(236,72,153,0.6),
                    0 0 30px rgba(59,130,246,0.5)
                `,
                transform: "perspective(800px) rotateX(8deg) rotateY(-6deg)",
                animation: "float 4s ease-in-out infinite",
                }}
            >
                Ardan <span className="text-purple-400">Ramadhan</span> Putra{" "}
                <span className="text-purple-400">Hidayat</span>
            </h1>

            <h3 
                data-aos="fade-right"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="400"
                className="text-xl md:text-2xl text-slate-300 mt-2 mb-6"
            >
                <TextType
                text={["I'm Fullstack Developper.", "Transforming ideas into scalable, comprehensive digital solutions"]}
                typingSpeed={75}
                pauseDuration={1500}
                showCursor={true}
                cursorCharacter="|"
                />
            </h3>

            <p 
                data-aos="fade-right"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="600"
                className="text-lg text-slate-400 mb-6"
            >
                I build modern websites using React, Tailwind, and futuristic designs.
                I focus on performance, responsiveness, and a delightful user experience.
            </p>

            {/* Social Icons */}
            <div
            data-aos="fade-up"
            data-aos-delay="900"
            className="flex gap-6 justify-center md:justify-start mb-6"
            >
            {[
                { href: "https://www.facebook.com/share/18m5uES7Tc/", src: "src/assets/facebook.png", color: "shadow-blue-500/70" },
                { href: "https://www.instagram.com/codeofardan?igsh=MWszbnR4eXk5dHF6NQ==", src: "src/assets/instagram.png", color: "shadow-pink-500/70" },
                { href: "https://www.tiktok.com/@yoo_selen?_t=ZS-8yUN6GOFctW&_r=1", src: "src/assets/tiktok.png", color: "shadow-black/60" },
                { href: "https://github.com/Ardan2008", src: "src/assets/github.png", color: "shadow-gray-400/70" },
                { href: "https://youtube.com/@yoo_selen?si=MO8DJ-rBaHxJCfr-", src: "src/assets/youtube.png", color: "shadow-red-500/70" },
            ].map((item, idx) => (
                <a
                key={idx}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative w-12 h-12 flex items-center justify-center transition-transform duration-500 transform hover:scale-125 hover:-translate-y-2`}
                >
                {/* Glow effect */}
                <span
                    className={`absolute w-full h-full rounded-full ${item.color} opacity-50 blur-2xl animate-[pulse_2s_infinite]`}
                ></span>

                {/* Icon with extra shadow */}
                <img
                    src={item.src}
                    alt="icon"
                    className="relative w-8 h-8 object-contain drop-shadow-lg transition-all duration-500 hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.7)]"
                />
                </a>
            ))}
            </div>

            {/* Buttons */}
            <div 
                data-aos="fade-up"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="800"
                className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
                <a
                href="/project"
                className="btn px-8 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-white font-semibold shadow-lg shadow-cyan-500/30 transition-all duration-300"
                >
                🚀 View Projects
                </a>
                <a
                href="/cv.pdf"
                target="_blank"
                className="btn px-8 py-3 rounded-full bg-purple-500 hover:bg-purple-400 text-white font-semibold shadow-lg shadow-purple-500/30 transition-all duration-300"
                >
                📄 Download CV
                </a>
            </div>
            </div>

            {/* Image Section */}
            <div 
            data-aos="fade-left"
            data-aos-offset="500"
            data-aos-easing="ease-in-sine"
            data-aos-duration="5000"
            className="relative flex items-center justify-center md:ml-12"
            > 
            {/* Emoji Orbit */}
            <div className="absolute w-72 h-72 md:w-96 md:h-96 animate-spin-slow rounded-full flex items-center justify-center">
                <span className="absolute -top-0 text-3xl">🔥</span>
                <span className="absolute -right-0 text-3xl">🚀</span>
                <span className="absolute -bottom-0 text-3xl">✨</span>
                <span className="absolute -left-0 text-3xl">🌙</span>
            </div>

            {/* Foto */}
            <img
                src="src/assets/Ardan.jpg"
                alt="Profile"
                className="relative w-40 h-40 md:w-60 md:h-60 rounded-full object-cover 
                        border-4 border-cyan-400 
                        shadow-[0_0_25px_rgba(0,255,255,0.6)] 
                        hover:scale-110 transition-transform duration-500"
            />
            </div>
        </div>
        </section>
    );
}
