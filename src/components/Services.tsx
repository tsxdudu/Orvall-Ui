export default function Services() {
  const services = [
    {
      title: "Previsão Meteorológica Avançada",
      description: "Projeções meteorológicas detalhadas e precisas que ajudam na tomada de decisões para diversas atividades, como agricultura, construção civil e eventos ao ar livre.",
      features: ["Precisão de 99.9%", "Alertas em tempo real", "Análise preditiva", "Dashboard interativo"],
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      )
    },
    {
      title: "Monitoramento Climático",
      description: "Acesso a dados meteorológicos atualizados continuamente, incluindo temperatura, umidade, pressão atmosférica, velocidade e direção do vento, entre outros.",
      features: ["Sensores de última geração", "Transmissão 5G", "Backup de energia", "Manutenção remota"],
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Análise de Riscos Climáticos",
      description: "Sistema de alerta rápido para condições climáticas severas, como tempestades, ventanias ou calor extremo, permitindo que os clientes se preparem com antecedência. ",
      features: ["Modelagem de riscos", "Seguro paramétrico", "Planos de contingência", "Consultoria especializada"],
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Análise Histórica de Dados Meteorológicos",
      description: "Acesso a dados históricos para análise de tendências climáticas, auxiliando em decisões estratégicas de longo prazo.",
      features: ["Índices agrometeorológicos", "Irrigação inteligente", "Prevenção de pragas", "Otimização de colheita"],
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      title: "Integração com Aplicativos e Plataformas",
      description: "Compatibilidade com aplicativos móveis e plataformas web, permitindo que os dados sejam acessados facilmente de qualquer lugar.",
      features: ["REST API", "WebSocket real-time", "SDK multiplataforma", "Documentação completa"],
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Relatórios Personalizados",
      description: "Geração de relatórios meteorológicos personalizados para necessidades específicas, como planejamento de colheitas, análise de impacto climático em obras ou gerenciamento de logística.",
      features: ["Auditoria climática", "Certificações ambientais", "Redução de pegada de carbono", "ESG compliance"],
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Nossos <span className="text-yellow-400">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluções completas em meteorologia para diferentes setores, desde agricultura até grandes corporações.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 hover:border-yellow-400 group"
            >
              <div className="text-yellow-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-black mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 text-yellow-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className="w-full bg-black hover:bg-yellow-400 hover:text-black text-white font-semibold py-3 rounded-lg transition-all duration-300">
                Saiba Mais
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-black mb-4">
            Precisa de uma solução personalizada?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Nossa equipe de especialistas pode desenvolver soluções sob medida para suas necessidades específicas.
          </p>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105">
            Falar com Especialista
          </button>
        </div>
      </div>
    </section>
  );
}
