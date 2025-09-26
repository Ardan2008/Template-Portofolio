import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Contact() {
    useEffect(() => {
        AOS.init({ once: true });
    }, []);

    return (
        <section
            id="contact"
            className="mt-1 px-6 py-16 bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-slate-900/80 border border-slate-700 rounded-3xl shadow-2xl shadow-cyan-500/20 relative overflow-hidden"
        >
            {/* Background animated glow */}
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-200" />

            {/* Header */}
            <h2
                data-aos="fade-up"
                data-aos-easing="ease-in-out"
                data-aos-duration="1500"
                className="text-3xl md:text-4xl font-extrabold text-center mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent drop-shadow-lg"
            >
                📩 Contact Us
            </h2>

            <p
                data-aos="fade-up"
                data-aos-easing="ease-in-out"
                data-aos-delay="200"
                data-aos-duration="1500"
                className="text-center text-slate-300 mb-10 max-w-2xl mx-auto"
            >
                Have questions, suggestions, or want to collaborate? Fill out the form below, 
                and we will respond to your message promptly. 🚀
            </p>

            {/* Form */}
            <form
                data-aos="fade-up"
                data-aos-easing="ease-in-out"
                data-aos-delay="400"
                data-aos-duration="1500"
                className="max-w-3xl mx-auto grid gap-6"
            >
                <div className="grid sm:grid-cols-2 gap-4">
                    <input
                        type="text"
                        placeholder="Name"
                        data-aos="fade-up"
                        data-aos-easing="ease-in-out"
                        data-aos-delay="500"
                        data-aos-duration="1500"
                        className="input w-full bg-slate-800/70 border border-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400 focus:border-transparent rounded-2xl transition-all duration-300"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        data-aos="fade-up"
                        data-aos-easing="ease-in-out"
                        data-aos-delay="600"
                        data-aos-duration="1500"
                        className="input w-full bg-slate-800/70 border border-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-purple-400 focus:border-transparent rounded-2xl transition-all duration-300"
                    />
                </div>
                <textarea
                    placeholder="Message"
                    rows={5}
                    data-aos="fade-up"
                    data-aos-easing="ease-in-out"
                    data-aos-delay="700"
                    data-aos-duration="1500"
                    className="textarea w-full bg-slate-800/70 border border-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400 focus:border-transparent rounded-2xl transition-all duration-300 resize-none"
                ></textarea>
                <button
                    data-aos="zoom-in"
                    data-aos-easing="ease-in-out"
                    data-aos-delay="900"
                    data-aos-duration="1500"
                    className="btn w-max mx-auto rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white font-semibold px-10 py-3 shadow-lg shadow-cyan-500/30 hover:scale-105 transition-all duration-300"
                >
                    Send 🚀
                </button>
            </form>
        </section>
    );
}
