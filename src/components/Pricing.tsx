export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "299",
      period: "mês",
      description: "Perfeito para pequenas empresas e startups",
      features: [
        "Previsão de 7 dias",
        "API básica (1.000 chamadas/mês)",
        "Relatórios semanais",
        "Suporte por email",
        "1 estação meteorológica",
        "Dashboard básico"
      ],
      popular: false,
      cta: "Começar Agora"
    },
    {
      name: "Professional",
      price: "599",
      period: "mês",
      description: "Ideal para empresas em crescimento",
      features: [
        "Previsão de 15 dias",
        "API avançada (10.000 chamadas/mês)",
        "Relatórios personalizados",
        "Suporte prioritário 24/7",
        "Até 5 estações meteorológicas",
        "Dashboard avançado",
        "Alertas em tempo real",
        "Integração com sistemas"
      ],
      popular: true,
      cta: "Mais Popular"
    },
    {
      name: "Enterprise",
      price: "1.299",
      period: "mês",
      description: "Solução completa para grandes corporações",
      features: [
        "Previsão ilimitada",
        "API enterprise (chamadas ilimitadas)",
        "Relatórios customizados",
        "Suporte dedicado 24/7",
        "Estações meteorológicas ilimitadas",
        "Dashboard personalizado",
        "IA e machine learning",
        "Consultoria especializada",
        "SLA garantido",
        "Treinamento da equipe"
      ],
      popular: false,
      cta: "Falar com Vendas"
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Escolha o <span className="text-yellow-400">Plano Ideal</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluções flexíveis que crescem com o seu negócio. Todos os planos incluem instalação gratuita e migração de dados.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-2xl p-8 ${
                plan.popular 
                  ? 'bg-yellow-400 text-black transform scale-105' 
                  : 'bg-white text-black'
              } transition-all duration-300 hover:shadow-2xl`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-white text-yellow-500 px-4 py-2 rounded-full text-sm font-bold">
                    MAIS POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`${plan.popular ? 'text-black/70' : 'text-gray-600'} mb-4`}>
                  {plan.description}
                </p>
                <div className="flex items-center justify-center">
                  <span className="text-sm font-medium">R$</span>
                  <span className="text-5xl font-bold mx-1">{plan.price}</span>
                  <span className="text-sm font-medium">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <svg 
                      className={`w-5 h-5 mr-3 flex-shrink-0 ${
                        plan.popular ? 'text-black' : 'text-yellow-400'
                      }`} 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={`${plan.popular ? 'text-black' : 'text-gray-700'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                  plan.popular
                    ? 'bg-black text-yellow-400 hover:bg-gray-900'
                    : 'bg-yellow-400 text-black hover:bg-yellow-500'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Não tem certeza qual plano escolher?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Nossa equipe de especialistas pode ajudar você a encontrar a solução perfeita para suas necessidades específicas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-lg transition-all duration-300">
                Falar com Consultor
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-black font-bold px-6 py-3 rounded-lg transition-all duration-300">
                Teste Grátis por 14 Dias
              </button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="text-white">
              <div className="text-yellow-400 text-3xl font-bold mb-2">30 dias</div>
              <div className="font-semibold">Garantia de reembolso</div>
            </div>
            <div className="text-white">
              <div className="text-yellow-400 text-3xl font-bold mb-2">99.9%</div>
              <div className="font-semibold">Uptime garantido</div>
            </div>
            <div className="text-white">
              <div className="text-yellow-400 text-3xl font-bold mb-2">24/7</div>
              <div className="font-semibold">Suporte técnico</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
