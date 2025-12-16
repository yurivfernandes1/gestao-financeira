import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import './FAQSection.css';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'O aplicativo é realmente gratuito?',
      answer: 'Sim! As principais funcionalidades são 100% gratuitas para sempre. Você pode controlar receitas, despesas, criar metas e visualizar análises sem pagar nada. Estamos desenvolvendo recursos premium adicionais, mas o core do app permanecerá gratuito.'
    },
    {
      question: 'Meus dados estão seguros?',
      answer: 'Absolutamente! Utilizamos criptografia de ponta a ponta com padrão bancário AES-256. Seus dados são armazenados em servidores seguros com backup automático. Cumprimos rigorosamente a LGPD e nunca vendemos ou compartilhamos suas informações.'
    },
    {
      question: 'Funciona em celular e computador?',
      answer: 'Sim! Nosso aplicativo é um PWA (Progressive Web App), funcionando perfeitamente em navegadores web e pode ser instalado no seu celular como um app nativo. Seus dados sincronizam automaticamente entre todos os dispositivos.'
    },
    {
      question: 'Como funciona a análise de dados?',
      answer: 'Nossa IA analisa seus padrões de gastos e receitas para identificar tendências, projetar despesas futuras e destacar os principais "ofensores" do seu orçamento. Você recebe insights personalizados sobre como economizar mais e gastar melhor.'
    },
    {
      question: 'Posso exportar meus dados?',
      answer: 'Sim! Seus dados pertencem a você. Você pode exportar todas as suas informações financeiras a qualquer momento. O plano Premium (em desenvolvimento) oferecerá formatos adicionais de exportação e relatórios personalizados.'
    },
    {
      question: 'Preciso de conhecimento técnico para usar?',
      answer: 'De forma alguma! Desenvolvemos o app para ser o mais intuitivo possível. A interface é descomplicada e você consegue começar a usar em segundos. Além disso, oferecemos tutoriais e suporte por email para qualquer dúvida.'
    },
    {
      question: 'Como faço para começar?',
      answer: 'É muito simples! Clique no botão "Começar Agora", crie sua conta gratuita e pronto. Em poucos minutos você já estará registrando suas primeiras transações e terá acesso a todas as funcionalidades básicas.'
    },
    {
      question: 'Quais são os recursos premium?',
      answer: 'Estamos desenvolvendo recursos premium que incluirão análise preditiva avançada, relatórios personalizados detalhados, exportação em múltiplos formatos e suporte prioritário. Cadastre-se agora no plano gratuito e seja notificado quando lançarmos!'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        <h2 className="section-title">Perguntas Frequentes</h2>
        <p className="section-subtitle">
          Tire suas dúvidas sobre o aplicativo
        </p>
        
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'faq-item-open' : ''}`}
            >
              <button 
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                {openIndex === index ? (
                  <FiChevronUp size={24} />
                ) : (
                  <FiChevronDown size={24} />
                )}
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="faq-contact">
          <p>Não encontrou a resposta que procurava?</p>
          <button className="btn btn-secondary">
            Entre em Contato
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
