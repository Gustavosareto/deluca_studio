"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Check } from "lucide-react";

export default function BookingPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [bookingData, setBookingData] = useState({
        services: [] as { name: string; price: number }[],
        professional: "",
        date: "",
        time: "",
        name: "",
        phone: "",
    });

    const servicesList = [
        { name: "Extensão de Cílios", price: 150 },
        { name: "Sobrancelhas & Design", price: 50 },
        { name: "Brow Lamination", price: 120 },
        { name: "Limpeza de Pele", price: 180 },
        { name: "Microagulhamento", price: 250 },
        { name: "Fox Eyes", price: 200 }
    ];

    const totalPrice = bookingData.services.reduce((acc, s) => acc + s.price, 0);

    const [modal, setModal] = useState({ show: false, title: "", message: "" });

    const showAlert = (title: string, message: string) => {
        setModal({ show: true, title, message });
    };

    const closeModal = () => {
        setModal({ ...modal, show: false });
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.replace(/\D/g, ""); // Remove tudo que não é número

        if (value.length <= 11) {
            // Aplica a máscara (99) 99999-9999 ou (99) 9999-9999
            value = value.replace(/^(\d{2})(\d)/g, "($1) $2");
            value = value.replace(/(\d)(\d{4})$/, "$1-$2");
        } else {
            value = value.substring(0, 11); // Limita a 11 dígitos
        }

        setBookingData({ ...bookingData, phone: value });
    };

    const toggleService = (serviceName: string, price: number) => {
        setBookingData((prev) => {
            const exists = prev.services.find((s) => s.name === serviceName);
            return {
                ...prev,
                services: exists
                    ? prev.services.filter((s) => s.name !== serviceName)
                    : [...prev.services, { name: serviceName, price }],
            };
        });
    };

    const nextStep = () => {
        if (currentStep === 1) {
            if (bookingData.services.length === 0) {
                showAlert("Ops!", "Por favor, selecione pelo menos um serviço para continuar.");
                return;
            }
        } else if (currentStep === 2) {
            if (!bookingData.professional) {
                showAlert("Escolha sua Especialista", "É importante selecionar quem irá cuidar de você.");
                return;
            }
        } else if (currentStep === 3) {
            if (!bookingData.date || !bookingData.time) {
                showAlert("Quase lá!", "Selecione uma data e um horário disponível.");
                return;
            }
        }

        if (currentStep < 4) {
            setCurrentStep(currentStep + 1);
            window.scrollTo(0, 0);
        } else {
            const phoneDigits = bookingData.phone.replace(/\D/g, "");
            if (!bookingData.name || phoneDigits.length < 10) {
                showAlert("Dados Incompletos", "Por favor, informe seu nome e um WhatsApp válido para confirmar.");
                return;
            }
            showAlert("Sucesso! ✨", "Reserva enviada! Entraremos em contato via WhatsApp.");
            setTimeout(() => {
                window.location.href = "/";
            }, 3000);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
            window.scrollTo(0, 0);
        }
    };

    const steps = [
        { title: "Escolha seus Serviços", subtitle: "Selecione um ou mais procedimentos para o seu momento de cuidado" },
        { title: "Escolha o Especialista", subtitle: "Nossos profissionais estão prontos para realçar sua beleza" },
        { title: "Data & Horário", subtitle: "Selecione o melhor momento para sua visita" },
        { title: "Finalizar Reserva", subtitle: "Confira os detalhes e confirme seu agendamento" },
    ];

    return (
        <main className="min-h-screen bg-[#fdfdfd]">
            <Header />

            <section className="pt-32 pb-24 px-4 font-outfit">
                <div className="max-w-4xl mx-auto bg-white rounded-[40px] shadow-2xl shadow-gold/5 border border-gold/10 p-8 md:p-12 overflow-hidden">

                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-playfair italic font-bold mb-3">{steps[currentStep - 1].title}</h2>
                        <p className="text-muted">{steps[currentStep - 1].subtitle}</p>
                    </div>

                    {/* STEP 1: SERVICES */}
                    {currentStep === 1 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {servicesList.map((service) => (
                                <button
                                    key={service.name}
                                    onClick={() => toggleService(service.name, service.price)}
                                    className={`relative p-6 rounded-2xl border-2 text-left transition-all duration-300 group ${bookingData.services.find(s => s.name === service.name)
                                        ? "border-sage bg-sage/5 shadow-md scale-[1.02]"
                                        : "border-gray-100 bg-white hover:border-gold/30 hover:bg-gold/5"
                                        }`}
                                >
                                    <div className="pr-10">
                                        <h4 className="text-xl font-playfair italic font-bold mb-1 text-black">{service.name}</h4>
                                        <div className="flex justify-between items-center">
                                            <p className="text-sm text-gold">Procedimento especializado</p>
                                            <p className="text-sm font-bold text-black border-l border-gray-200 pl-3">R$ {service.price}</p>
                                        </div>
                                    </div>
                                    {bookingData.services.find(s => s.name === service.name) && (
                                        <div className="absolute top-4 right-4 w-7 h-7 bg-sage text-white rounded-full flex items-center justify-center animate-in zoom-in duration-300">
                                            <Check size={16} />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* STEP 2: PROFESSIONAL */}
                    {currentStep === 2 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { name: "Jeh Deluca", role: "Especialista Principal" },
                                { name: "Ana Paula", role: "Especialista em Cílios" },
                                { name: "Mariana Silva", role: "Estética & SkinCare" },
                                { name: "Equipe Deluca", role: "Primeiro disponível" }
                            ].map((prof) => (
                                <button
                                    key={prof.name}
                                    onClick={() => setBookingData({ ...bookingData, professional: prof.name })}
                                    className={`relative p-6 rounded-2xl border-2 text-left transition-all duration-300 ${bookingData.professional === prof.name
                                        ? "border-sage bg-sage/5 shadow-md scale-[1.02]"
                                        : "border-gray-100 bg-white hover:border-gold/30 hover:bg-gold/5"
                                        }`}
                                >
                                    <div className="pr-10">
                                        <h4 className="text-xl font-playfair italic font-bold mb-1 text-black">{prof.name}</h4>
                                        <p className="text-sm text-muted">{prof.role}</p>
                                    </div>
                                    {bookingData.professional === prof.name && (
                                        <div className="absolute top-4 right-4 w-7 h-7 bg-sage text-white rounded-full flex items-center justify-center animate-in zoom-in duration-300">
                                            <Check size={16} />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* STEP 3: DATE & TIME */}
                    {currentStep === 3 && (
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <label className="text-xs font-bold uppercase text-gold tracking-widest block">Escolha o Dia</label>
                                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide py-2">
                                    {Array.from({ length: 14 }).map((_, i) => {
                                        const date = new Date();
                                        date.setDate(date.getDate() + i);
                                        const isoDate = date.toISOString().split('T')[0];
                                        const dayName = date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
                                        const dayNum = date.getDate();

                                        return (
                                            <button
                                                key={i}
                                                onClick={() => setBookingData({ ...bookingData, date: isoDate })}
                                                className={`min-w-[70px] flex flex-col items-center py-4 rounded-2xl border-2 transition-all shrink-0 ${bookingData.date === isoDate
                                                    ? "bg-gold text-white border-gold shadow-lg -translate-y-1"
                                                    : "bg-white border-gray-100 text-foreground hover:border-gold/30"
                                                    }`}
                                            >
                                                <span className="text-[10px] uppercase font-bold mb-1">{dayName}</span>
                                                <span className="text-xl font-bold font-playfair">{dayNum}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-xs font-bold uppercase text-gold tracking-widest block">Horários Disponíveis</label>
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                    {["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"].map((time) => (
                                        <button
                                            key={time}
                                            onClick={() => setBookingData({ ...bookingData, time })}
                                            className={`py-3 rounded-xl border-2 font-semibold transition-all ${bookingData.time === time
                                                ? "bg-sage text-white border-sage"
                                                : "border-gray-100 hover:border-gold/30"
                                                }`}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 4: CONFIRMATION */}
                    {currentStep === 4 && (
                        <div className="space-y-8">
                            <div className="bg-[#fafafa] p-8 rounded-[30px] border border-gray-100 space-y-4">
                                <div className="flex justify-between items-start py-4 border-b border-gray-200/50">
                                    <span className="text-muted text-sm uppercase font-bold tracking-tighter pt-1">Serviços</span>
                                    <div className="flex flex-wrap justify-end gap-2 max-w-[300px]">
                                        {bookingData.services.map((s) => (
                                            <span key={s.name} className="bg-gold/5 text-gold text-[10px] font-bold uppercase px-3 py-1.5 rounded-lg border border-gold/10 whitespace-nowrap">
                                                {s.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-gray-200/50">
                                    <span className="text-muted text-sm uppercase font-bold tracking-tighter">Profissional</span>
                                    <span className="font-playfair font-bold text-black">{bookingData.professional}</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-gray-200/50">
                                    <span className="text-muted text-sm uppercase font-bold tracking-tighter">Data e Hora</span>
                                    <span className="font-bold text-black">
                                        {bookingData.date.split('-').reverse().join('/')} às {bookingData.time}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center py-4 bg-sage/5 px-4 -mx-4 rounded-b-[30px] mt-4">
                                    <span className="text-black text-sm uppercase font-black tracking-widest">Valor Total</span>
                                    <span className="text-2xl font-playfair font-black text-sage">R$ {totalPrice.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="Seu Nome Completo"
                                    value={bookingData.name}
                                    onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                                    className="w-full p-4 md:p-5 rounded-2xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                                />
                                <input
                                    type="tel"
                                    placeholder="Seu WhatsApp"
                                    value={bookingData.phone}
                                    onChange={handlePhoneChange}
                                    maxLength={15}
                                    className="w-full p-4 md:p-5 rounded-2xl border border-gray-200 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all"
                                />
                            </div>
                        </div>
                    )}

                    {/* NAVIGATION */}
                    <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-100">
                        <button
                            onClick={prevStep}
                            className={`px-8 py-3 rounded-full font-bold transition-all ${currentStep === 1 ? "opacity-0 cursor-default" : "border-2 border-gold text-gold hover:bg-gold hover:text-white"
                                }`}
                        >
                            Anterior
                        </button>
                        <button
                            onClick={nextStep}
                            className="px-10 py-3 rounded-full bg-gold text-white font-bold shadow-lg shadow-gold/20 hover:bg-[#B89D5E] hover:-translate-y-1 transition-all"
                        >
                            {currentStep === 4 ? "Confirmar Reserva" : "Próximo Passo"}
                        </button>
                    </div>
                </div>
            </section>

            {/* LUXURY MODAL */}
            {modal.show && (
                <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={closeModal}></div>
                    <div className="relative bg-white p-10 rounded-[40px] shadow-2xl w-full max-w-[450px] text-center border border-gold/20 animate-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 text-gold text-3xl">
                            ✨
                        </div>
                        <h3 className="text-3xl font-playfair italic font-bold mb-4">{modal.title}</h3>
                        <p className="text-muted leading-relaxed mb-8">{modal.message}</p>
                        <button
                            onClick={closeModal}
                            className="w-full py-4 bg-gold text-white rounded-full font-bold shadow-xl hover:bg-[#B89D5E] transition-all"
                        >
                            Entendido
                        </button>
                    </div>
                </div>
            )}

            <Footer />
        </main>
    );
}
