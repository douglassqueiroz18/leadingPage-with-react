import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";
import Vitrine from "../Vitrine/Vitrine";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Hero.css";

const BANNERS_HERO = [
  {
    id: 1,
    badge: "Coleção Autoral 2026",
    titulo: "Conforto Atemporal",
    subtitulo:
      "Sofás modulares desenhados para experiências únicas de convivência.",
    imagem:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80",
  },
  {
    id: 2,
    badge: "Alta Marcenaria",
    titulo: "Sustentabilidade Nobre",
    subtitulo: "Mesas em lâminas de ébano e detalhes usinados à mão.",
    imagem:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1920&q=80",
  },
  {
    id: 3,
    badge: "Estúdios Internacionais",
    titulo: "Traços Minimalistas",
    subtitulo:
      "Poltronas que equilibram perfeitamente ergonomia e pura escultura.",
    imagem:
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1920&q=80",
  },
];

export default function Hero() {
  return (
    <div className="page-container">
      <main className="main-content">
        <section className="hero-carousel-section">
          <Swiper
            modules={[Autoplay, EffectCoverflow, Navigation, Pagination]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            coverflowEffect={{
              rotate: 15,       // Um ângulo menor é mais sutil e elegante para o luxo
              stretch: -60,     // Aproximação calculada para sobreposição suave
              depth: 200,       // Profundidade confortável sem distorcer as imagens
              modifier: 1,
              slideShadows: true,
            }}
            autoplay={{ delay: 7000, disableOnInteraction: false }} // 7s para dar tempo de ler e apreciar
            navigation
            pagination={{ clickable: true }}
            loop
          >
            {BANNERS_HERO.map(({ id, badge, titulo, subtitulo, imagem }) => (
              <SwiperSlide key={id}>
                {/* Correção da Inline Style combinada com o gradiente */}
                <div
                  className="slide-bg"
                  style={{ backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%), url(${imagem})` }}
                >
                  <div className="slide-content">
                    <span className="animated-badge">{badge}</span>
                    <h2 className="animated-title">{titulo}</h2>
                    <p className="animated-text">{subtitulo}</p>
                    <div className="animated-button-wrapper">
                      <button>Agendar Consultoria</button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        <section className="vitrine-section">
          <Vitrine />
        </section>
      </main>
    </div>
  );
}
