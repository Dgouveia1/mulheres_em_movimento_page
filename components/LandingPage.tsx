import React from 'react';
import { Play, Users, TrendingUp, Smartphone, ArrowRight, Star } from 'lucide-react';
import { Logo, RunningLogo, BrandIcon } from './Logo';

interface LandingPageProps {
  onEnterApp: () => void;
}

const ImagePlaceholder: React.FC<{ className?: string, text?: string }> = ({ className = "", text = "Adicione sua Imagem" }) => (
  <div className={`bg-gray-200 flex items-center justify-center relative overflow-hidden group ${className}`}>
    <div className="absolute inset-0 border-2 border-dashed border-gray-400 opacity-20 m-2 rounded-[inherit]"></div>
    <span className="text-gray-400 text-xs font-bold uppercase tracking-widest text-center px-4">{text}</span>
    {/* Hover effect to show it's a placeholder */}
    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
    </div>
  </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-pink-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Logo />
            <button 
              onClick={onEnterApp}
              className="px-6 py-2 rounded-full bg-gradient-to-r from-brand-600 to-purple-600 text-white font-condensed tracking-wider uppercase font-bold hover:shadow-lg hover:shadow-brand-500/30 transition-all transform hover:-translate-y-0.5"
            >
              Área da Aluna
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section Authentic */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Abstract Background Blobs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-pink-100/50 to-purple-100/30 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-brand-50 to-transparent rounded-full blur-3xl -z-10 -translate-x-1/4 translate-y-1/4"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <div className="inline-block mb-4 px-4 py-1 rounded-full border border-brand-200 bg-white/50 backdrop-blur text-brand-700 font-condensed uppercase tracking-widest text-xs">
              Plataforma All-in-one
            </div>
            
            <h1 className="text-5xl md:text-7xl font-condensed text-gray-900 leading-[0.9] mb-6">
              SUA MELHOR <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-purple-600">VERSÃO</span> <br/>
              <span className="font-script text-6xl md:text-8xl text-brand-500 block mt-2 ml-4 transform -rotate-2">Começa Agora</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 max-w-md leading-relaxed font-light">
              Uma experiência de academia digital que entende o corpo e a rotina da mulher moderna. Sem downloads, sem complicações.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onEnterApp}
                className="px-8 py-4 rounded-full bg-brand-600 text-white font-condensed text-lg uppercase tracking-wide hover:bg-brand-700 transition-all shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2 group"
              >
                Matricular Agora
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 rounded-full bg-white text-gray-800 font-condensed text-lg uppercase tracking-wide border border-gray-200 hover:border-brand-200 hover:bg-brand-50 transition-all flex items-center justify-center gap-2">
                <Play className="w-4 h-4 fill-current" />
                Assistir Video
              </button>
            </div>
            
            <div className="mt-10 flex items-center gap-4 text-sm text-gray-500 font-medium">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-300 flex items-center justify-center text-[8px] overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${10+i}`} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                <div className="flex text-yellow-400"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
                <span>+100 Alunas ativas</span>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Organic Shape Composition for Image Placeholder */}
            <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
                <div className="absolute inset-0 bg-brand-200 rounded-[2rem] transform rotate-3 scale-105"></div>
                <div className="absolute inset-0 bg-purple-200 rounded-[2rem] transform -rotate-2 scale-105"></div>
                <ImagePlaceholder className="w-full h-full rounded-[2rem] shadow-2xl relative z-10 clip-organic-1 bg-gray-300 object-cover" text="Foto da Mulher Treinando (Hero)" />
                
                {/* Floating Elements */}
                <div className="absolute -bottom-8 -left-8 bg-white p-4 rounded-2xl shadow-xl z-20 animate-float max-w-[200px]">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-green-100 p-2 rounded-full text-green-600"><TrendingUp size={16} /></div>
                        <span className="font-condensed font-bold uppercase text-sm">Resultado Real</span>
                    </div>
                    <p className="text-xs text-gray-500">"Perdi 4kg em 3 semanas e nunca me senti tão disposta!"</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Identity Strip */}
      <div className="bg-brand-600 py-6 overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap animate-[marquee_20s_linear_infinite]">
          {[1,2,3,4,5,6,7,8,9,10].map(i => (
            <div key={i} className="flex items-center gap-4 opacity-50">
               <span className="text-white font-condensed uppercase tracking-[0.3em] font-bold text-xl">Mulheres em Movimento</span>
               <BrandIcon className="w-6 h-6 stroke-white" />
            </div>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* The Pain (Styled) */}
      <section className="py-24 bg-[#1a1a1a] text-white relative">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 md:order-1">
                 <ImagePlaceholder className="w-full aspect-square clip-organic-2 opacity-80 mix-blend-luminosity" text="Imagem Emocional P&B" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-full text-center max-w-xs">
                        <p className="font-script text-3xl text-brand-300">"Eu me sentia sozinha..."</p>
                    </div>
                 </div>
            </div>
            <div className="order-1 md:order-2">
                <h2 className="text-4xl md:text-5xl font-condensed uppercase mb-6">
                    Treinar sozinha <br/><span className="text-brand-500">não funciona</span>
                </h2>
                <p className="text-gray-400 text-lg mb-8 font-light">
                    Você baixa PDFs que não entende, perde a dieta nas conversas do WhatsApp e a motivação dura menos de uma semana. Chega de fragmentar sua saúde.
                </p>
                
                <div className="grid grid-cols-1 gap-4">
                    {[
                        { title: "Sem Motivação", desc: "A cama sempre vence quando não há ninguém te esperando." },
                        { title: "Desorganização", desc: "Treino no drive, dieta no email, dúvidas no google." },
                        { title: "Solidão", desc: "Ninguém para celebrar suas pequenas vitórias." }
                    ].map((item, idx) => (
                        <div key={idx} className="flex gap-4 items-start border-l-2 border-gray-700 pl-4 py-2 hover:border-brand-500 transition-colors">
                            <div>
                                <h4 className="font-bold font-condensed uppercase text-xl text-gray-200">{item.title}</h4>
                                <p className="text-sm text-gray-500">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* Features Grid (Organic) */}
      <section className="py-24 bg-brand-50 relative">
        <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
                <RunningLogo className="mb-4" />
                <h2 className="text-4xl font-condensed uppercase text-gray-900">Tudo o que você precisa</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="bg-white rounded-[2rem] p-2 shadow-xl hover:transform hover:-translate-y-2 transition-all duration-300">
                    <ImagePlaceholder className="w-full h-48 rounded-[1.5rem] mb-6" text="Print do FitFlix" />
                    <div className="px-6 pb-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-2xl font-condensed uppercase font-bold text-gray-800">FitFlix</h3>
                            <Play className="w-8 h-8 text-brand-500 fill-brand-500" />
                        </div>
                        <p className="text-gray-600 mb-4">Seus treinos organizados como sua série favorita. Playlists, categorias e "continuar assistindo".</p>
                        <ul className="text-sm text-gray-500 space-y-2">
                            <li className="flex items-center gap-2">✓ Sem downloads pesados</li>
                            <li className="flex items-center gap-2">✓ Qualquer dispositivo</li>
                        </ul>
                    </div>
                </div>

                {/* Card 2 - Featured */}
                <div className="bg-purple-900 text-white rounded-[2rem] p-2 shadow-2xl transform md:-translate-y-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500 rounded-full blur-3xl opacity-30"></div>
                    <ImagePlaceholder className="w-full h-48 rounded-[1.5rem] mb-6 bg-purple-800 border-purple-700" text="Print da Rede Social" />
                    <div className="px-6 pb-6 relative z-10">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-2xl font-condensed uppercase font-bold text-white">FitGran</h3>
                            <Users className="w-8 h-8 text-brand-300" />
                        </div>
                        <p className="text-purple-200 mb-4">A comunidade exclusiva. Poste seu progresso, inspire-se e faça amigas com o mesmo objetivo.</p>
                        <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                            <p className="font-script text-xl text-center">"Nunca mais treine sozinha!"</p>
                        </div>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-[2rem] p-2 shadow-xl hover:transform hover:-translate-y-2 transition-all duration-300">
                    <ImagePlaceholder className="w-full h-48 rounded-[1.5rem] mb-6" text="Print de Receitas" />
                    <div className="px-6 pb-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-2xl font-condensed uppercase font-bold text-gray-800">Nutri & Gamificação</h3>
                            <TrendingUp className="w-8 h-8 text-green-500" />
                        </div>
                        <p className="text-gray-600 mb-4">Receitas integradas à sua dieta e um area que celebra cada pequena vitória sua.</p>
                        <ul className="text-sm text-gray-500 space-y-2">
                            <li className="flex items-center gap-2">✓ Gráficos de evolução</li>
                            <li className="flex items-center gap-2">✓ Receitas práticas</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-32 bg-gray-900 overflow-hidden text-center">
         <ImagePlaceholder className="absolute inset-0 w-full h-full opacity-20 mix-blend-overlay object-cover" text="Background Inspirador" />
         <div className="relative z-10 max-w-3xl mx-auto px-4">
             <BrandIcon className="w-20 h-20 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]" />
             <h2 className="text-5xl md:text-7xl font-condensed uppercase text-white mb-8">
                Comece sua <span className="text-brand-500 font-script normal-case text-6xl md:text-8xl align-middle px-4">transformação</span> hoje
             </h2>
             <button 
                onClick={onEnterApp}
                className="px-12 py-5 bg-white text-gray-900 font-condensed text-xl font-bold uppercase tracking-widest hover:bg-brand-500 hover:text-white transition-all duration-300 shadow-[0_0_0_8px_rgba(255,255,255,0.1)] rounded-full"
              >
                Quero Participar
              </button>
         </div>
      </section>
      
      <footer className="bg-black text-gray-600 py-12 text-center text-sm font-condensed uppercase tracking-widest">
        <p>&copy; 2026 Mulheres em Movimento. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default LandingPage;