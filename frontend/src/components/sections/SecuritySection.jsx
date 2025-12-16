import React from 'react';
import { 
  FiLock, 
  FiShield, 
  FiEye, 
  FiServer 
} from 'react-icons/fi';
import './SecuritySection.css';

const SecuritySection = () => {
  return (
    <section id="seguranca" className="section security-section">
      <div className="container">
        <h2 className="section-title">Segurança e Privacidade</h2>
        <p className="section-subtitle">
          Seus dados financeiros protegidos com tecnologia de ponta
        </p>
        
        <div className="security-content">
          <div className="security-image">
            <div className="security-badge">
              <FiShield size={80} />
              <span className="badge-text">100% Seguro</span>
            </div>
          </div>
          
          <div className="security-features">
            <div className="security-feature">
              <div className="feature-icon">
                <FiLock size={32} />
              </div>
              <div className="feature-content">
                <h3>Criptografia de Ponta a Ponta</h3>
                <p>
                  Todos os seus dados são criptografados com padrão bancário AES-256. 
                  Nem mesmo nós conseguimos acessar suas informações financeiras.
                </p>
              </div>
            </div>
            
            <div className="security-feature">
              <div className="feature-icon">
                <FiEye size={32} />
              </div>
              <div className="feature-content">
                <h3>Você Controla Seus Dados</h3>
                <p>
                  Seus dados pertencem a você. Exporte, delete ou modifique suas 
                  informações quando quiser. Transparência total sobre o que coletamos.
                </p>
              </div>
            </div>
            
            <div className="security-feature">
              <div className="feature-icon">
                <FiServer size={32} />
              </div>
              <div className="feature-content">
                <h3>Infraestrutura Confiável</h3>
                <p>
                  Hospedagem em servidores seguros com backup automático diário. 
                  Seus dados estão protegidos contra perda e vazamentos.
                </p>
              </div>
            </div>
            
            <div className="security-feature">
              <div className="feature-icon">
                <FiShield size={32} />
              </div>
              <div className="feature-content">
                <h3>Conformidade com LGPD</h3>
                <p>
                  Cumprimos rigorosamente a Lei Geral de Proteção de Dados. 
                  Sua privacidade é nossa prioridade máxima.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="security-guarantee">
          <p>
            🔒 <strong>Garantia de Segurança:</strong> Nunca vendemos, compartilhamos 
            ou utilizamos seus dados para fins que não sejam melhorar sua experiência 
            no aplicativo.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
