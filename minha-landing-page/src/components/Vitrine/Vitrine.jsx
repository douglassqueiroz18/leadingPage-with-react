import './Vitrine.css'
import ScrollImage from '../ScrollImage/ScrollImage'
import { useEffect, useRef } from 'react';

const PRODUTOS_PREMIUM = [
  {
    id: 1,
    nome: "Sofá Modular Milano",
    categoria: "Edições Limitadas",
    preco: "R$ 14.200",
    imagem: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    nome: "Poltrona Orvalho",
    categoria: "Peças de Colecionador",
    preco: "R$ 4.800",
    imagem: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    nome: "Mesa de Jantar Ébano",
    categoria: "Alta Marcenaria Autoral",
    preco: "R$ 18.900",
    imagem: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=600&q=80"
  }
];

export default function Vitrine() {
  const headerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); 
        }
      },
      { 
        threshold: 0.15, 
        rootMargin: "0px 0px -50px 0px" 
      }
    );

    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="vitrine-section">
      {/* Ajustado aqui: Adicionada a classe reveal-on-scroll */}
      <div className="vitrine-header reveal-on-scroll" ref={headerRef}>
        <span className="fade-in-element">Curadoria Exclusiva</span>
        <h2 className="fade-in-element">Design Autoral para Gerações</h2>
      </div>

      <div className="produtos-grid">
        {PRODUTOS_PREMIUM.map((produto) => (
          <div key={produto.id} className="produto-card">
            <div className="produto-img-wrapper">
              <ScrollImage src={produto.imagem} alt={produto.nome} />
              <div className="gallery-overlay">
                <span className="view-details-text">Apreciar Obra</span>
              </div>
            </div>
            
            <div className="produto-info">
              <span className="produto-categoria">{produto.categoria}</span>
              <h3 className="produto-nome">{produto.nome}</h3>
              <div className="price-wrapper">
                <p className="produto-preco">{produto.preco}</p>
                <span className="investment-tag">Disponibilidade sob consulta</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
} 