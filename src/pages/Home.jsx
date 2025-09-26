import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Hero from "../components/Hero";

export default function Home() {
    useEffect(() => {
        AOS.init({ once: true });
    }, []);

    return (
        <>
        {/* Hero Section */}
        <Hero />

        {/* Features Section */}
        <section id="features" className="mt-16 px-6">
            {/* Logo Marquee */}
            <div 
            className="overflow-hidden relative w-full"
            data-aos="fade-up"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
            data-aos-duration="1500"
            >
            <div className="flex gap-16 animate-marquee whitespace-nowrap w-max">
                {/* Logo List (1st Set) */}
                <img src="src/assets/html.png" alt="HTML" className="h-16 w-auto" />
                <img src="src/assets/css.png" alt="CSS" className="h-16 w-auto" />
                <img src="src/assets/tailwind.png" alt="TAILWIND" className="h-16 w-auto" />
                <img src="src/assets/js.png" alt="JavaScript" className="h-16 w-auto" />
                <img src="src/assets/react.png" alt="React" className="h-16 w-auto" />
                <img src="src/assets/laravel.png" alt="Laravel" className="h-16 w-auto" />
                <img src="src/assets/mysql.png" alt="MySQL" className="h-16 w-auto" />

                {/* Logo List (2nd Set - duplicate for seamless loop) */}
                <img src="src/assets/html.png" alt="HTML" className="h-16 w-auto" />
                <img src="src/assets/css.png" alt="CSS" className="h-16 w-auto" />
                <img src="src/assets/tailwind.png" alt="TAILWIND" className="h-16 w-auto" />
                <img src="src/assets/js.png" alt="JavaScript" className="h-16 w-auto" />
                <img src="src/assets/react.png" alt="React" className="h-16 w-auto" />
                <img src="src/assets/laravel.png" alt="Laravel" className="h-16 w-auto" />
                <img src="src/assets/mysql.png" alt="MySQL" className="h-16 w-auto" />

                {/* Logo List (3nd Set - duplicate for seamless loop) */}
                <img src="src/assets/html.png" alt="HTML" className="h-16 w-auto" />
                <img src="src/assets/css.png" alt="CSS" className="h-16 w-auto" />
                <img src="src/assets/tailwind.png" alt="TAILWIND" className="h-16 w-auto" />
                <img src="src/assets/js.png" alt="JavaScript" className="h-16 w-auto" />
                <img src="src/assets/react.png" alt="React" className="h-16 w-auto" />
                <img src="src/assets/laravel.png" alt="Laravel" className="h-16 w-auto" />
                <img src="src/assets/mysql.png" alt="MySQL" className="h-16 w-auto" />
            </div>
            </div>
        </section>

        {/* Service Section */}
        <section id="service" className="py-20 px-4 m-7 sm:px-6 lg:px-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden rounded-3xl shadow-2xl">
        {/* Decorative Background */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/3 w-96 h-96 bg-cyan-500/20 rounded-full filter blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-500/20 rounded-full filter blur-3xl pointer-events-none"></div>

        {/* Section Header */}
        <div className="container mx-auto mb-8 text-white" data-aos="fade-down">
            <div className="text-center">
            <h2 className="text-4xl font-extrabold tracking-wide mb-2 text-white">SERVICE</h2>
            </div>
        </div>

        {/* Section Intro */}
        <div className="container mx-auto">
            <div className="mb-12 text-center md:text-left" data-aos="fade-up" data-aos-delay="300">
            <h5 className="text-3xl md:text-4xl font-extrabold leading-snug text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-lg">
                I Provide<br />
                <span className="text-white/80">Various Digital Services</span>
            </h5>
            <p className="mt-4 text-slate-300 text-sm md:text-base tracking-wide">
                Creative solutions and modern technology for your digital needs.
            </p>
            </div>

            {/* Service Cards */}
            <div className="flex flex-wrap items-stretch -mx-4">
            {/* UI/UX Design */}
            <div className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8">
                <div className="service-card bg-slate-800 p-8 rounded-2xl shadow-xl hover:scale-105 hover:shadow-purple-500/60 transition-transform duration-500 h-full" data-aos="zoom-in" data-aos-delay="600">
                <div className="service-icon bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-white text-3xl shadow-lg">
                    🎨
                </div>
                <h5 className="text-xl font-bold mb-3 text-white">UI/UX Design</h5>
                <p className="text-slate-300 text-sm leading-relaxed">
                    Designing intuitive user experiences (UX) and attractive user interfaces (UI), focusing on usability, accessibility, and visual aesthetics. Involves user research, wireframing, prototyping, and testing.
                </p>
                </div>
            </div>

            {/* Front End Developer */}
            <div className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8">
                <div className="service-card bg-slate-800 p-8 rounded-2xl shadow-xl hover:scale-105 hover:shadow-cyan-400/60 transition-transform duration-500 h-full" data-aos="zoom-in" data-aos-delay="800">
                <div className="service-icon bg-gradient-to-r from-cyan-400 to-blue-500 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-white text-3xl shadow-lg">
                    💻 
                </div>
                <h5 className="text-xl font-bold mb-3 text-white">Front End Developer</h5>
                <p className="text-slate-300 text-sm leading-relaxed">
                    Building responsive and interactive user interfaces using React, Angular, or Vue.js. Transforming visual designs into functional interactive elements in the browser.
                </p>
                </div>
            </div>

            {/* Back End Developer */}
            <div className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8">
                <div className="service-card bg-slate-800 p-8 rounded-2xl shadow-xl hover:scale-105 hover:shadow-yellow-400/60 transition-transform duration-500 h-full" data-aos="zoom-in" data-aos-delay="1000">
                <div className="service-icon bg-gradient-to-r from-yellow-400 to-yellow-600 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-white text-3xl shadow-lg">
                    🗄️
                </div>
                <h5 className="text-xl font-bold mb-3 text-white">Back End Developer</h5>
                <p className="text-slate-300 text-sm leading-relaxed">
                    Developing server-side logic, APIs, and databases to ensure secure, efficient, and well-integrated applications.
                </p>
                </div>
            </div>

            {/* Web Design */}
            <div className="w-full md:w-1/2 lg:w-1/2 px-4 mb-8">
                <div className="service-card bg-slate-800 p-8 rounded-2xl shadow-xl hover:scale-105 hover:shadow-red-500/60 transition-transform duration-500 h-full" data-aos="zoom-in" data-aos-delay="1000">
                <div className="service-icon bg-gradient-to-r from-red-400 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-white text-3xl shadow-lg">
                    🖥️
                </div>
                <h5 className="text-xl font-bold mb-3 text-white">Web Design</h5>
                <p className="text-slate-300 text-sm leading-relaxed">
                    Creating visually appealing layouts and interactive designs for websites, ensuring an intuitive user experience across all devices.
                </p>
                </div>
            </div>

            {/* Mobile Developer */}
            <div className="w-full md:w-1/2 lg:w-1/2 px-4 mb-8">
                <div className="service-card bg-slate-800 p-8 rounded-2xl shadow-xl hover:scale-105 hover:shadow-green-500/60 transition-transform duration-500 h-full" data-aos="zoom-in" data-aos-delay="1200">
                <div className="service-icon bg-gradient-to-r from-green-400 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-white text-3xl shadow-lg">
                    📱
                </div>
                <h5 className="text-xl font-bold mb-3 text-white">Mobile Developer</h5>
                <p className="text-slate-300 text-sm leading-relaxed">
                    Developing mobile applications for iOS and Android, ensuring optimal performance and smooth user experience.
                </p>
                </div>
            </div>
            </div>
        </div>
        </section>

        {/* Portfolio / Skills Section */}
        <section
            id="portfolio"
            className="mt-20 px-6 py-12 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-xl border border-slate-700"
        >
            <h2
            className="text-3xl font-bold text-center text-white mb-10 drop-shadow-lg"
            data-aos="fade-up"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
            data-aos-duration="1500"
            >
            💻 My Skills
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 max-w-5xl mx-auto">
            {/* Skill HTML */}
            <div
                className="card bg-slate-800 border border-slate-700 shadow-lg hover:scale-105 transition-transform duration-300 mx-auto"
                data-aos="fade-up"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
            >
                <div className="card-body text-center">
                <h3 className="card-title text-orange-400 flex items-center justify-center gap-2">
                    <img src="src/assets/html.png" alt="HTML" className="w-6 h-6" />
                    HTML
                </h3>
                <p className="text-slate-300">
                    Well-structured, semantic, and SEO-friendly web markup.
                </p>
                </div>
            </div>

            {/* Skill CSS */}
            <div
                className="card bg-slate-800 border border-slate-700 shadow-lg hover:scale-105 transition-transform duration-300 mx-auto"
                data-aos="fade-up"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="100"
            >
                <div className="card-body text-center">
                <h3 className="card-title text-blue-400 flex items-center justify-center gap-2">
                    <img src="src/assets/css.png" alt="CSS" className="w-6 h-6" />
                    CSS
                </h3>
                <p className="text-slate-300">
                    Skilled in styling with smooth animations and modern, attractive layouts.
                </p>
                </div>
            </div>

            {/* Skill Tailwind */}
            <div
                className="card bg-slate-800 border border-slate-700 shadow-lg hover:scale-105 transition-transform duration-300 mx-auto"
                data-aos="fade-up"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="200"
            >
                <div className="card-body text-center">
                <h3 className="card-title text-sky-400 flex items-center justify-center gap-2">
                    <img src="src/assets/tailwind.png" alt="Tailwind CSS" className="w-6 h-6" />
                    Tailwind
                </h3>
                <p className="text-slate-300">
                    Fast & consistent styling with a modern utility-first framework.
                </p>
                </div>
            </div>

            {/* Skill JavaScript */}
            <div
                className="card bg-slate-800 border border-slate-700 shadow-lg hover:scale-105 transition-transform duration-300 mx-auto"
                data-aos="fade-up"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="300"
            >
                <div className="card-body text-center">
                <h3 className="card-title text-yellow-400 flex items-center justify-center gap-2">
                    <img src="src/assets/js.png" alt="JavaScript" className="w-6 h-6" />
                    JavaScript
                </h3>
                <p className="text-slate-300">
                    Dynamic interactivity with ES6+ and DOM manipulation.
                </p>
                </div>
            </div>

            {/* Skill React */}
            <div
                className="card bg-slate-800 border border-slate-700 shadow-lg hover:scale-105 transition-transform duration-300 mx-auto"
                data-aos="fade-up"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="400"
            >
                <div className="card-body text-center">
                <h3 className="card-title text-cyan-400 flex items-center justify-center gap-2">
                    <img src="src/assets/react.png" alt="React" className="w-6 h-6" />
                    React
                </h3>
                <p className="text-slate-300">
                    Building fast SPAs & reusable components with hooks.
                </p>
                </div>
            </div>

            {/* Skill Laravel */}
            <div
                className="card bg-slate-800 border border-slate-700 shadow-lg hover:scale-105 transition-transform duration-300 mx-auto"
                data-aos="fade-up"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="500"
            >
                <div className="card-body text-center">
                <h3 className="card-title text-red-400 flex items-center justify-center gap-2">
                    <img src="src/assets/laravel.png" alt="Laravel" className="w-6 h-6" />
                    Laravel
                </h3>
                <p className="text-slate-300">
                    Modern PHP framework for robust & scalable backend development.
                </p>
                </div>
            </div>

            {/* Skill MySQL */}
            <div
                className="card bg-slate-800 border border-slate-700 shadow-lg hover:scale-105 transition-transform duration-300 mx-auto"
                data-aos="fade-up"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="600"
            >
                <div className="card-body text-center">
                <h3 className="card-title text-sky-400 flex items-center justify-center gap-2">
                    <img src="src/assets/mysql.png" alt="MySQL" className="w-6 h-6" />
                    MySQL
                </h3>
                <p className="text-slate-300">
                    Relational database with efficient and reliable queries.
                </p>
                </div>
            </div>

            {/* Performance */}
            <div
                className="card bg-slate-800 border border-slate-700 shadow-lg hover:scale-105 transition-transform duration-300 mx-auto"
                data-aos="fade-up"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="700"
            >
                <div className="card-body text-center">
                <h3 className="card-title text-green-400 flex items-center justify-center gap-2">Performance</h3>
                <p className="text-slate-300">
                    Optimized speed & accessibility for the best user experience.
                </p>
                </div>
            </div>

            {/* Collaboration */}
            <div
                className="card bg-slate-800 border border-slate-700 shadow-lg hover:scale-105 transition-transform duration-300 mx-auto"
                data-aos="fade-up"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine"
                data-aos-duration="1500"
                data-aos-delay="800"
            >
                <div className="card-body text-center">
                <h3 className="card-title text-pink-400 flex items-center justify-center gap-2">
                    Collaboration
                </h3>
                <p className="text-slate-300">
                    Experienced with GitHub workflows and team collaboration.
                </p>
                </div>
            </div>
            </div>
        </section>
        </>
    );
}
