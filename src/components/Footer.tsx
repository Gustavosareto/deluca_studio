"use client";

import Link from "next/link";
import Image from "next/image";
import Reveal from "./Reveal";

export default function Footer() {
    return (
        <footer className="bg-white pt-20">
            <div className="container mx-auto px-4 md:px-8 pb-12 border-b border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-12">
                <Reveal>
                    <Link href="/" className="flex items-center gap-3 mb-8">
                        <Image
                            src="/assets/img/logo.jpg"
                            alt="Deluca Studio Logo"
                            width={60}
                            height={60}
                            className="rounded-full"
                        />
                        <span className="font-vibes text-3xl text-gold">Deluca Studio</span>
                    </Link>

                    <div className="space-y-6">
                        <div>
                            <p className="font-bold mb-1">Localização:</p>
                            <p className="text-muted">R. 2000, 780 - Sala 02</p>
                            <p className="text-muted">Centro, Balneário Camboriú - SC</p>
                            <p className="text-muted">88330-466</p>
                        </div>

                        <div>
                            <p className="font-bold mb-3">Contato:</p>
                            <div className="flex gap-4">
                                <a
                                    href="https://wa.me/5547997687441"
                                    target="_blank"
                                    className="w-11 h-11 rounded-full border border-green-500/20 bg-green-500/10 text-green-500 flex items-center justify-center text-xl hover:bg-green-500 hover:text-white hover:-translate-y-1 transition-all"
                                >
                                    <i className="fa-brands fa-whatsapp"></i>
                                </a>
                                <a
                                    href="https://www.instagram.com/delucastudiobeauty"
                                    target="_blank"
                                    className="w-11 h-11 rounded-full border border-pink-500/20 bg-pink-500/10 text-pink-500 flex items-center justify-center text-xl hover:bg-gradient-to-tr hover:from-orange-400 hover:via-red-500 hover:to-pink-600 hover:text-white hover:-translate-y-1 transition-all"
                                >
                                    <i className="fa-brands fa-instagram"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </Reveal>

                <Reveal>
                    <a href="https://maps.app.goo.gl/P5Qtn3dpfjpL8deD9" target="_blank" className="block group">
                        <div className="h-[250px] w-full rounded-[30px] overflow-hidden border border-gray-100 shadow-sm relative">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14223.869466476879!2d-48.6293427!3d-27.0016147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd60c978f83591c34%3A0xd60c978f83591c34!2sDeluca%20Studio%20Beauty%20-%20Extens%C3%A3o%20de%20C%C3%ADlios!5e0!3m2!1spt-BR!2sbr!4v1705353000000!5m2!1spt-BR!2sbr"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                            <div className="absolute inset-0 bg-transparent group-hover:bg-black/5 transition-colors"></div>
                        </div>
                    </a>
                    <p className="text-right mt-3 text-xs">
                        <a href="https://maps.app.goo.gl/P5Qtn3dpfjpL8deD9" target="_blank" className="text-gold font-medium hover:underline">
                            ➜ Abrir no Google Maps
                        </a>
                    </p>
                </Reveal>
            </div>

            <div className="bg-[#1a1a1a] py-8 text-center text-sm text-gray-500">
                <p>&copy; 2024 <span className="text-gold font-semibold">Deluca Studio</span> Beauty. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}
