import React from 'react';
import Card from '../layout/Card';
import { 
  FiTrendingUp, 
  FiAlertCircle, 
  FiZap, 
  FiSmile 
} from 'react-icons/fi';
import './BenefitsSection.css';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: <FiTrendingUp size={40} />,
      title: 'Economize Mais',
      description: 'Nossa análise identifica gastos desnecessários e sugere onde você pode economizar. Usuários economizam em média 30% de suas despesas mensais.'
    },
    {
      icon: <FiAlertCircle size={40} />,
      title: 'Identifique Ofensores',
      description: 'Descubra quais categorias de despesas estão comprometendo seu orçamento. Tome ações direcionadas onde realmente importa.'
    },
    {
      icon: <FiZap size={40} />,
      title: 'Decisões Rápidas',
      description: 'Interface descomplicada e intuitiva. Registre transações em segundos e tenha insights instantâneos sobre sua situação financeira.'
    },
    {
      icon: <FiSmile size={40} />,
      title: 'Tranquilidade Financeira',
      description: 'Durma tranquilo sabendo exatamente onde está seu dinheiro. Planeje o futuro com confiança e alcance seus sonhos.'
    }
  ];

  return (
    <section id="beneficios" className="section benefits-section">
      <div className="container">
        <h2 className="section-title">Por Que Utilizar</h2>
        <p className="section-subtitle">
          Transforme sua relação com o dinheiro e conquiste a liberdade financeira
        </p>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
        
        <div className="benefits-cta">
          <h3>Pronto para transformar sua vida financeira?</h3>
          <p>Junte-se a milhares de pessoas que já estão no controle de suas finanças</p>
          <button className="btn btn-primary btn-large">
            Começar Agora - É Grátis
          </button>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
