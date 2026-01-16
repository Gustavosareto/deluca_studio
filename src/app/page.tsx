import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-[#fafafa]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left space-y-6">
              <Reveal>
                <p className="text-gold font-medium tracking-wide uppercase text-sm md:text-base">
                  Especialista em Cílios e Estética Avançada
                </p>
              </Reveal>
              <Reveal>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair italic font-bold leading-tight">
                  A Arte de Revelar sua Melhor Versão
                </h1>
              </Reveal>
              <Reveal>
                <p className="text-muted text-lg md:text-xl font-light">
                  “Onde a sofisticação encontra o olhar perfeito”
                </p>
              </Reveal>
              <Reveal className="pt-4">
                <Link
                  href="/agendamento"
                  className="inline-block bg-gold text-white px-10 py-4 rounded-full font-semibold hover:bg-[#B89D5E] hover:-translate-y-1 transition-all shadow-xl"
                >
                  Agendar Horário
                </Link>
              </Reveal>
            </div>

            <div className="relative group lg:ml-auto w-full max-w-[500px] mx-auto lg:mr-0 animate-fade-in-up">
              <div className="relative h-[350px] md:h-[480px] w-full rounded-[40px] overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/assets/img/hero_real.jpg"
                  alt="Extensão de Cílios de Luxo"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-white" id="categorias">
        <div className="container mx-auto px-4 md:px-8 text-center mb-16">
          <Reveal>
            <p className="text-gold uppercase tracking-[3px] text-sm mb-2">Nossas Especialidades</p>
          </Reveal>
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-playfair italic font-bold">Categorias de Serviços</h2>
          </Reveal>
        </div>

        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { id: 1, title: "Extensão de Cílios", img: "/assets/img/cilios_real.jpg" },
              { id: 2, title: "Design de Sobrancelhas", img: "/assets/img/sobrancelhas_real.jpg" },
              { id: 3, title: "NailDesign", img: "/assets/img/nail_design.jpg" }
            ].map((cat) => (
              <Reveal key={cat.id}>
                <div className="group relative h-[450px] rounded-[30px] overflow-hidden shadow-lg border border-gray-100">
                  <Image
                    src={cat.img}
                    alt={cat.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8">
                    <h3 className="text-white text-2xl font-playfair italic">{cat.title}</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <Reveal>
              <Link
                href="/servicos"
                className="inline-block border-2 border-gold text-gold px-8 py-3 rounded-full font-semibold hover:bg-gold hover:text-white transition-all shadow-sm"
              >
                Ver todos os serviços
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* About Specialist Section */}
      <section className="py-24 bg-[#fafafa]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative w-full max-w-[450px] mx-auto lg:ml-0 animate-fade-in-up">
              <div className="relative h-[450px] md:h-[550px] rounded-[40px] overflow-hidden shadow-2xl border-2 border-white">
                <Image
                  src="/assets/img/jeh_perfil.jpg"
                  alt="Jeh Deluca - Especialista em Beleza"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-8">
              <Reveal>
                <p className="text-gold font-medium uppercase tracking-widest">A Especialista</p>
                <h2 className="text-4xl md:text-5xl font-playfair italic font-bold mt-2">Jeh Deluca</h2>
              </Reveal>
              <Reveal>
                <div className="space-y-6 text-muted leading-relaxed text-lg">
                  <p>
                    Referência em estética e cuidado, Jeh Deluca construiu sua trajetória fundamentada na paixão por
                    realçar a beleza natural de cada mulher. Com anos de dedicação e especializações avançadas, ela
                    transformou o Deluca Studio em um sinônimo de excelência e sofisticação.
                  </p>
                  <p>
                    Sua abordagem une técnica técnica de ponta com um olhar artístico, garantindo que cada
                    procedimento seja único e personalizado. Para Jeh, a beleza vai além da estética: é sobre
                    confiança, bem-estar e o cuidado minucioso em cada detalhe.
                  </p>
                  <p className="italic text-gold font-medium text-xl border-l-4 border-gold pl-6 py-2">
                    "Meu objetivo é que cada cliente saia do studio sentindo-se a melhor versão de si mesma."
                  </p>
                </div>
              </Reveal>
              <Reveal className="pt-4">
                <Link
                  href="/agendamento"
                  className="inline-block bg-gold text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#B89D5E] hover:shadow-lg transition-all"
                >
                  Conheça meu trabalho
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 text-center mb-16">
          <Reveal>
            <p className="text-gold uppercase tracking-[3px] text-sm mb-2">Portfólio</p>
          </Reveal>
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-playfair italic font-bold">Acompanhe no Instagram</h2>
          </Reveal>
        </div>

        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Reveal key={i}>
                <a
                  href="https://www.instagram.com/delucastudiobeauty/"
                  target="_blank"
                  className="group relative h-[300px] rounded-[24px] overflow-hidden block"
                >
                  <Image
                    src={`/assets/img/deluca${i}.jpg`}
                    alt="Instagram Post"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white backdrop-blur-[2px]">
                    <span className="text-2xl mb-2">📷</span>
                    <span className="font-medium tracking-wide">Instagram</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <Reveal>
              <a
                href="https://www.instagram.com/delucastudiobeauty/"
                target="_blank"
                className="inline-block border-2 border-gold text-gold px-10 py-3 rounded-full font-semibold hover:bg-gold hover:text-white transition-all"
              >
                @delucastudiobeauty
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
