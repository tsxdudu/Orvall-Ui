export default function Hero() {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-yellow-200 via-black/50 to-yellow-600 flex items-center justify-center relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              O Melhor Serviço
              <span className="text-yellow-400 block">Meteorológico</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Soluções inovadoras para monitoramento meteorológico e captura de água do orvalho, ideais para regiões com escassez hídrica e com foco em sustentabilidade.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
              Começar Agora
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-black font-bold px-8 py-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105">
              Saiba Mais
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-yellow-400 text-4xl font-bold mb-2">24/7</div>
              <div className="text-white font-semibold">Monitoramento</div>
              <div className="text-gray-300 text-sm">Contínuo e preciso</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-yellow-400 text-4xl font-bold mb-2">+100</div>
              <div className="text-white font-semibold">Clientes</div>
              <div className="text-gray-300 text-sm">Satisfeitos</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-yellow-400 text-4xl font-bold mb-2">99.9%</div>
              <div className="text-white font-semibold">Precisão</div>
              <div className="text-gray-300 text-sm">Garantida</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
