export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = {
    company: [
      { name: 'Sobre Nós', href: '#about' },
      { name: 'Nossa Equipe', href: '#team' },
      { name: 'Carreiras', href: '#careers' },
      { name: 'Imprensa', href: '#press' },
    ],
    services: [
      { name: 'Previsão Meteorológica', href: '#services' },
      { name: 'Monitoramento IoT', href: '#services' },
      { name: 'Análise de Riscos', href: '#services' },
      { name: 'API Enterprise', href: '#services' },
    ],
    support: [
      { name: 'Central de Ajuda', href: '#help' },
      { name: 'Documentação', href: '#docs' },
      { name: 'Status do Sistema', href: '#status' },
      { name: 'Contato', href: '#contact' },
    ],
    legal: [
      { name: 'Política de Privacidade', href: '#privacy' },
      { name: 'Termos de Uso', href: '#terms' },
      { name: 'Cookies', href: '#cookies' },
      { name: 'LGPD', href: '#lgpd' },
    ],
  };

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold text-white mb-4">
              <span className="text-yellow-400">Orv</span>all
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Revolucionando a gestão meteorológica com tecnologia de ponta.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider mb-4">
              Empresa
            </h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider mb-4">
              Serviços
            </h3>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider mb-4">
              Suporte
            </h3>
            <ul className="space-y-3">
              {navigation.support.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              © {currentYear} Orvall. Todos os direitos reservados.
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-6">
              <div className="flex items-center text-gray-400 text-sm">
                <svg className="w-4 h-4 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                LGPD Compliance
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
