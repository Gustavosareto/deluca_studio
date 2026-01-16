import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Link from "next/link";

export default function ServicesPage() {
    const serviceGroups = [
        {
            icon: "✨",
            title: "Extensão de Cílios",
            items: [
                { name: "Clássico Fio a Fio", price: "R$ 150", desc: "Técnica milenar para um olhar natural, destacando a beleza dos seus próprios cílios com delicadeza." },
                { name: "Volume Russo", price: "R$ 220", desc: "Cílios ultra volumosos e leves, criando um olhar dramático e luxuoso com textura aveludada." },
                { name: "Fox Eyes (Exclusivo)", price: "R$ 200", desc: "O queridinho do studio. Design alongado que eleva o olhar com sofisticação e sensualidade única." }
            ]
        },
        {
            icon: "📐",
            title: "Sobrancelhas & Design",
            items: [
                { name: "Design Personalizado", price: "R$ 60", desc: "Visagismo facial completo para encontrar o arco perfeito que harmoniza com seu rosto." },
                { name: "Brow Lamination", price: "R$ 130", desc: "Tratamento que deixa os fios alinhados e encorpados, tendência absoluta para sobrancelhas modernas." }
            ]
        },
        {
            icon: "🧖‍♀️",
            title: "Estética & SkinCare",
            items: [
                { name: "Limpeza de Pele Premium", price: "R$ 180", desc: "Protocolo completo com extração profunda, peeling de diamante e máscara regeneradora." },
                { name: "Microagulhamento", price: "R$ 350", desc: "Terapia de indução capilar e de colágeno para rejuvenescimento e tratamento de manchas." }
            ]
        }
    ];

    return (
        <main className="min-h-screen">
            <Header />

            {/* Hero/Intro Section */}
            <section className="pt-44 pb-16 bg-gradient-to-b from-white to-gold/5">
                <div className="container mx-auto px-4 md:px-8 text-center">
                    <Reveal>
                        <p className="text-gold uppercase tracking-[3px] text-sm mb-4">Menu de Experiências</p>
                    </Reveal>
                    <Reveal>
                        <h1 className="text-4xl md:text-6xl font-playfair italic font-bold mb-6">Nossos Serviços</h1>
                    </Reveal>
                    <Reveal className="max-w-2xl mx-auto">
                        <p className="text-muted leading-relaxed text-lg">
                            Cada procedimento no Deluca Studio é planejado para oferecer não apenas um resultado estético,
                            mas uma experiência de cuidado e bem-estar. Escolha o serviço que mais combina com seu momento.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Services List Section */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4 md:px-8 max-w-5xl">
                    <div className="space-y-20">
                        {serviceGroups.map((group, idx) => (
                            <Reveal key={idx} className="bg-white p-8 md:p-12 rounded-[40px] shadow-sm border border-gold/10 hover:shadow-xl transition-all duration-500">
                                <div className="text-3xl mb-4">{group.icon}</div>
                                <h3 className="text-3xl font-playfair italic font-bold text-gold mb-10 pb-4 border-b border-gold/10 inline-block font-playfair">
                                    {group.title}
                                </h3>

                                <div className="space-y-0">
                                    {group.items.map((item, itemIdx) => (
                                        <div
                                            key={itemIdx}
                                            className="group flex flex-col md:flex-row md:items-center justify-between py-8 border-b border-gray-50 last:border-0 hover:pl-4 transition-all duration-300"
                                        >
                                            <div className="flex-1 pr-8">
                                                <h4 className="text-xl font-playfair italic font-bold group-hover:text-gold transition-colors mb-2">
                                                    {item.name}
                                                </h4>
                                                <p className="text-muted text-sm leading-relaxed font-outfit">{item.desc}</p>
                                            </div>
                                            <div className="mt-4 md:mt-0">
                                                <span className="inline-block bg-gold/5 text-gold font-semibold px-6 py-2 rounded-full border border-gold/10 group-hover:bg-gold group-hover:text-white transition-all scale-100 group-hover:scale-110">
                                                    {item.price}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    <div className="text-center mt-24 pb-12">
                        <Reveal>
                            <p className="text-muted italic mb-6 text-lg">Pronta para agendar sua transformação?</p>
                            <Link
                                href="/agendamento"
                                className="inline-block bg-gold text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-[#B89D5E] hover:shadow-2xl hover:-translate-y-1 transition-all"
                            >
                                Agendar Horário Agora
                            </Link>
                        </Reveal>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
