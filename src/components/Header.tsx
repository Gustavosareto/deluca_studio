"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ${scrolled ? "bg-white/90 backdrop-blur-md py-2 shadow-sm" : "bg-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-4 md:px-8">
                <nav className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3">
                        <div className={`relative transition-all duration-500 ${scrolled ? "h-12 w-12" : "h-16 w-16"}`}>
                            <Image
                                src="/assets/img/logo.jpg"
                                alt="Deluca Studio Logo"
                                fill
                                className="rounded-full object-contain"
                            />
                        </div>
                        <span className="font-vibes text-2xl md:text-3xl text-gold">Deluca Studio</span>
                    </Link>

                    <ul className="hidden md:flex items-center gap-8">
                        <li>
                            <Link href="/" className="text-foreground hover:text-gold transition-colors font-medium">Home</Link>
                        </li>
                        <li>
                            <Link href="/servicos" className="text-foreground hover:text-gold transition-colors font-medium">Serviços</Link>
                        </li>
                        <li>
                            <Link href="/agendamento" className="text-foreground hover:text-gold transition-colors font-medium">Agendamento</Link>
                        </li>
                    </ul>

                    <Link
                        href="/agendamento"
                        className="bg-gold text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[#B89D5E] hover:-translate-y-1 transition-all shadow-md hover:shadow-lg hidden sm:block"
                    >
                        Agendar Agora
                    </Link>
                </nav>
            </div>
        </header>
    );
}
