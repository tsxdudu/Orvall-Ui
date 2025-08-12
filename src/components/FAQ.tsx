'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Como funciona a instalação dos equipamentos meteorológicos?",
      answer: "Nossa equipe técnica especializada realiza toda a instalação gratuitamente. O processo inclui análise do local, montagem dos equipamentos, configuração da conectividade e testes de funcionamento. A instalação completa leva aproximadamente 2-4 horas e inclui treinamento básico para sua equipe."
    },
    {
      question: "Quais dados meteorológicos são monitorados pela Orvall?",
      answer: "Nossos sistemas monitoram temperatura, umidade relativa, pressão atmosférica, velocidade e direção do vento, precipitação, radiação solar, índice UV, ponto de orvalho, visibilidade e diversos outros parâmetros climáticos específicos conforme sua necessidade."
    },
    {
      question: "Qual a diferença entre os planos Starter, Professional e Enterprise?",
      answer: "O plano Starter é ideal para pequenas empresas com necessidades básicas. O Professional oferece recursos avançados e suporte prioritário, sendo perfeito para médias empresas. O Enterprise inclui recursos ilimitados, IA avançada, consultoria dedicada e SLA garantido, ideal para grandes corporações."
    },
    {
      question: "É possível integrar a Orvall com outros sistemas de automação?",
      answer: "Sim! Oferecemos APIs REST e WebSocket, SDKs para múltiplas linguagens de programação e webhooks para integração em tempo real. Nossos sistemas são compatíveis com principais plataformas de automação industrial, ERPs e sistemas de gestão empresarial."
    },
    {
      question: "Como funciona o suporte técnico?",
      answer: "Oferecemos suporte 24/7 através de múltiplos canais: chat online, email, telefone e sistema de tickets. Nossos planos Professional e Enterprise incluem suporte prioritário com tempo de resposta garantido e acesso a especialistas técnicos dedicados."
    },
    {
      question: "Posso fazer um teste antes de contratar?",
      answer: "Absolutamente! Oferecemos um período de teste gratuito de 14 dias para todos os planos, incluindo instalação temporária de equipamentos. Durante o teste, você terá acesso completo aos recursos do plano escolhido e suporte técnico dedicado."
    },
    {
      question: "Os dados são seguros e protegidos?",
      answer: "Sim, utilizamos criptografia SSL/TLS, servidores seguros em nuvem com backup automático e cumprimos rigorosamente a LGPD. Possuímos certificação ISO 27001 e todos os dados são armazenados em datacenters brasileiros com alta disponibilidade."
    },
    {
      question: "Qual a precisão dos dados meteorológicos?",
      answer: "Nossos equipamentos oferecem precisão de 99.9% com calibração automática e validação cruzada de dados. Utilizamos sensores de grau meteorológico profissional e algoritmos de IA para correção e validação contínua das medições."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Perguntas <span className="text-yellow-400">Frequentes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Esclarecemos as principais dúvidas sobre nossos serviços e soluções meteorológicas.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-black pr-4">
                  {faq.question}
                </h3>
                <svg 
                  className={`w-5 h-5 text-yellow-400 transform transition-transform duration-200 flex-shrink-0 ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {openFaq === index && (
                <div className="px-6 pb-4">
                  <div className="border-t border-gray-200 pt-4">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-black mb-4">
              Ainda tem dúvidas?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Nossa equipe de especialistas está disponível para esclarecer qualquer questão específica sobre nossas soluções.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105">
                Falar com Especialista
              </button>
              <button className="border-2 border-black text-black hover:bg-black hover:text-white font-bold px-6 py-3 rounded-lg transition-all duration-300">
                Agendar Demonstração
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
