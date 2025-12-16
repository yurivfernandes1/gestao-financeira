import React from 'react';
import { FiCheck } from 'react-icons/fi';
import Card from '../layout/Card';
import './PricingSection.css';

const PricingSection = () => {
  const plans = [
    {
      name: 'Gratuito',
      price: 'R$ 0',
      period: '/mês',
      description: 'Perfeito para começar sua jornada financeira',
      features: [
        'Controle de receitas e despesas',
        'Categorização básica',
        'Metas financeiras ilimitadas',
        'Análise de dados mensais',
        'Suporte por email',
        'Acesso via web e mobile'
      ],
      cta: 'Começar Gratuitamente',
      highlight: false
    },
    {
      name: 'Premium',
      price: 'Em Breve',
      period: '',
      description: 'Funcionalidades avançadas para o máximo controle',
      features: [
        'Tudo do plano Gratuito',
        'IA para análise preditiva',
        'Identificação de ofensores',
        'Projeções futuras ilimitadas',
        'Relatórios personalizados',
        'Exportação de dados',
        'Suporte prioritário',
        'Sem anúncios'
      ],
      cta: 'Em Breve',
      highlight: true
    }
  ];

  return (
    <section id="planos" className="section pricing-section">
      <div className="container">
        <h2 className="section-title">Planos e Preços</h2>
        <p className="section-subtitle">
          Comece gratuitamente e tenha acesso às principais funcionalidades
        </p>
        
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`pricing-card ${plan.highlight ? 'pricing-card-highlight' : ''}`}
            >
              {plan.highlight && (
                <div className="pricing-badge">Mais Popular</div>
              )}
              
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">
                <span className="price">{plan.price}</span>
                {plan.period && <span className="period">{plan.period}</span>}
              </div>
              <p className="plan-description">{plan.description}</p>
              
              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="feature-item">
                    <FiCheck className="feature-check" size={20} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`btn ${plan.highlight ? 'btn-primary' : 'btn-secondary'} btn-full`}
                disabled={plan.cta === 'Em Breve'}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
        
        <div className="pricing-note">
          <p>
            💡 <strong>Nota:</strong> O plano Premium está em desenvolvimento. 
            Cadastre-se gratuitamente agora e seja notificado quando lançarmos!
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
