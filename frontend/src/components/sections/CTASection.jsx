import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import './CTASection.css';

const CTASection = () => {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-content">
          <h2 className="cta-title">
            Pronto Para Transformar Sua Vida Financeira?
          </h2>
          <p className="cta-description">
            Junte-se a milhares de pessoas que já estão no controle total de suas finanças.
            Comece agora mesmo, é grátis e leva menos de 2 minutos!
          </p>
          <div className="cta-buttons">
            <button className="btn btn-primary btn-large">
              Começar Agora - É Grátis
              <FiArrowRight size={24} />
            </button>
          </div>
          <div className="cta-features">
            <div className="cta-feature">
              <span className="cta-feature-icon">✓</span>
              <span>Sem cartão de crédito</span>
            </div>
            <div className="cta-feature">
              <span className="cta-feature-icon">✓</span>
              <span>100% gratuito</span>
            </div>
            <div className="cta-feature">
              <span className="cta-feature-icon">✓</span>
              <span>Setup em 2 minutos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
