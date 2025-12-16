import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="container hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Transforme Sua Vida Financeira
            <span className="hero-highlight"> Hoje Mesmo</span>
          </h1>
          <p className="hero-description">
            Tome controle total das suas finanças com inteligência artificial.
            Identifique gastos desnecessários, crie metas realistas e alcance
            a liberdade financeira que você sempre sonhou.
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary btn-large">
              Começar Gratuitamente
              <FiArrowRight size={20} />
            </button>
            <p className="hero-cta-note">
              ✨ Sem cartão de crédito necessário
            </p>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">10k+</span>
              <span className="stat-label">Usuários Ativos</span>
            </div>
            <div className="stat">
              <span className="stat-number">R$ 2M+</span>
              <span className="stat-label">Economizados</span>
            </div>
            <div className="stat">
              <span className="stat-number">4.9★</span>
              <span className="stat-label">Avaliação</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-card">
            <div className="hero-card-header">
              <span className="hero-card-icon">📊</span>
              <span>Visão Geral</span>
            </div>
            <div className="hero-card-content">
              <div className="hero-metric">
                <span className="metric-label">Receitas</span>
                <span className="metric-value positive">+ R$ 5.420,00</span>
              </div>
              <div className="hero-metric">
                <span className="metric-label">Despesas</span>
                <span className="metric-value negative">- R$ 3.280,00</span>
              </div>
              <div className="hero-metric hero-metric-highlight">
                <span className="metric-label">Economia</span>
                <span className="metric-value">R$ 2.140,00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <div className="scroll-arrow">↓</div>
        <span>Descubra mais</span>
      </div>
    </section>
  );
};

export default HeroSection;
