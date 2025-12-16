import React from 'react';
import Card from '../layout/Card';
import { 
  FiDollarSign, 
  FiTrendingDown, 
  FiTarget, 
  FiPieChart,
  FiCalendar,
  FiBell
} from 'react-icons/fi';
import './FeaturesSection.css';

const FeaturesSection = () => {
  const features = [
    {
      icon: <FiDollarSign size={40} />,
      title: 'Controle de Receitas',
      description: 'Registre todas as suas fontes de renda e categorize receitas recorrentes. Tenha visibilidade total sobre quanto dinheiro entra mensalmente.'
    },
    {
      icon: <FiTrendingDown size={40} />,
      title: 'Gestão de Despesas',
      description: 'Categorize suas despesas por necessidade e frequência. Identifique padrões de gastos e tome decisões mais inteligentes.'
    },
    {
      icon: <FiTarget size={40} />,
      title: 'Metas Financeiras',
      description: 'Defina objetivos financeiros realistas e acompanhe seu progresso. Nossa IA projeta quando você alcançará suas metas.'
    },
    {
      icon: <FiPieChart size={40} />,
      title: 'Análise Inteligente',
      description: 'Visualize seus dados financeiros com gráficos detalhados. Identifique os principais "ofensores" que comprometem seu orçamento.'
    },
    {
      icon: <FiCalendar size={40} />,
      title: 'Projeções Futuras',
      description: 'Baseado em seus hábitos, projetamos gastos e receitas futuras. Planeje-se com antecedência e evite surpresas.'
    },
    {
      icon: <FiBell size={40} />,
      title: 'Alertas Personalizados',
      description: 'Receba notificações sobre vencimentos, metas próximas de serem atingidas e gastos que excedem o planejado.'
    }
  ];

  return (
    <section id="funcionalidades" className="section features-section">
      <div className="container">
        <h2 className="section-title">Como Funciona</h2>
        <p className="section-subtitle">
          Uma plataforma completa para você assumir o controle total das suas finanças
        </p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <Card
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
