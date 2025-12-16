import React from 'react';
import { FiStar } from 'react-icons/fi';
import './TestimonialsSection.css';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Maria Silva',
      role: 'Professora',
      avatar: '👩‍🏫',
      rating: 5,
      text: 'Nunca imaginei que controlar minhas finanças poderia ser tão simples! Em 3 meses já economizei R$ 1.200 que antes não sabia para onde ia. O app mudou minha vida!'
    },
    {
      name: 'João Santos',
      role: 'Desenvolvedor',
      avatar: '👨‍💻',
      rating: 5,
      text: 'A análise de dados é impressionante! Descobri que gastava 40% a mais com delivery do que imaginava. Agora estou no controle total e conseguindo poupar para minha casa própria.'
    },
    {
      name: 'Ana Costa',
      role: 'Empreendedora',
      avatar: '👩‍💼',
      rating: 5,
      text: 'Como empreendedora, sempre foi um desafio separar finanças pessoais e do negócio. Este app me ajudou a organizar tudo. A interface é linda e super intuitiva!'
    },
    {
      name: 'Carlos Oliveira',
      role: 'Estudante',
      avatar: '👨‍🎓',
      rating: 5,
      text: 'Perfeito para estudantes! Consigo acompanhar meu orçamento apertado e ainda poupar um pouco todo mês. As projeções me ajudam a planejar melhor minhas despesas.'
    },
    {
      name: 'Fernanda Lima',
      role: 'Designer',
      avatar: '👩‍🎨',
      rating: 5,
      text: 'Adoro o design minimalista e a paleta de cores. Além de funcional, é um prazer usar o app diariamente. Recomendo para todos os meus amigos!'
    },
    {
      name: 'Pedro Almeida',
      role: 'Médico',
      avatar: '👨‍⚕️',
      rating: 5,
      text: 'Com a rotina corrida, era difícil acompanhar minhas finanças. Agora registro tudo rapidamente e tenho relatórios detalhados. A segurança dos dados me deixa muito tranquilo.'
    }
  ];

  return (
    <section id="depoimentos" className="section testimonials-section">
      <div className="container">
        <h2 className="section-title">O Que Nossos Usuários Dizem</h2>
        <p className="section-subtitle">
          Histórias reais de pessoas que transformaram suas finanças
        </p>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">{testimonial.avatar}</div>
                <div className="testimonial-info">
                  <h4 className="testimonial-name">{testimonial.name}</h4>
                  <p className="testimonial-role">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} size={16} fill="var(--color-orange)" color="var(--color-orange)" />
                ))}
              </div>
              
              <p className="testimonial-text">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
