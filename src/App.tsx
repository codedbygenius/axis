import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  BarChart3,
  Globe2,
  Sprout,
  Layers,
  HeartHandshake,
  Cpu
} from 'lucide-react';

export default function App() {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference text-white py-6 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
          <a href="#" className="font-display text-xl tracking-tighter font-semibold">AXIS</a>
          
          <div className="hidden md:flex gap-8 text-xs font-medium tracking-widest uppercase">
              <a href="#portfolio" className="hover:opacity-50 transition-opacity">Portfolio</a>
              <a href="#interiors" className="hover:opacity-50 transition-opacity">Interiors</a>
              <a href="#ventures" className="hover:opacity-50 transition-opacity">Ventures</a>
          </div>

          <button className="flex items-center gap-2 group">
              <span className="text-xs uppercase tracking-widest group-hover:opacity-50 transition-opacity">Menu</span>
              <div className="space-y-1">
                  <span className="block w-4 h-[1px] bg-white group-hover:w-6 transition-all duration-300"></span>
                  <span className="block w-4 h-[1px] bg-white group-hover:w-2 transition-all duration-300 ml-auto"></span>
              </div>
          </button>
      </nav>

      <header className="relative h-screen w-full flex flex-col justify-between pt-32 pb-12 px-6 md:px-12 border-b border-white/5 overflow-hidden">
          <div className="absolute inset-0 z-0">
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop" referrerPolicy="no-referrer" alt="Hero Background" className="w-full h-full object-cover opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/50 to-[#050505]"></div>
          </div>
          
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-stone-800/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-orange-900/5 rounded-full blur-[150px] pointer-events-none z-0"></div>

          <div className="max-w-screen-2xl w-full mx-auto relative z-10 h-full flex flex-col justify-center">
              <div className="space-y-8">
                  <div className="flex items-center gap-4 text-xs font-medium text-stone-500 uppercase tracking-[0.3em] animate-pulse">
                      <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                      Est. 2024
                  </div>
                  <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-stone-100 leading-[1] tracking-tight">
                      Enduring <br />
                      <span className="text-stone-700">Assets</span>, Elevated <br />
                      <span className="italic font-serif text-stone-100">Living</span>, <br />
                      <span className="text-stone-400">Future-Focused.</span>
                  </h1>
              </div>
          </div>

          <div className="max-w-screen-2xl w-full mx-auto flex justify-between items-end relative z-10">
              <p className="max-w-xs text-sm text-stone-500 leading-relaxed font-light">
                  We develop and manage high-value real estate across emerging and established markets, blending architectural excellence with long-term investment strategy.
              </p>
              <div className="animate-bounce text-stone-600">
                  <ArrowDown className="w-6 h-6" />
              </div>
          </div>
      </header>

      <div className="border-b border-white/5 py-4 overflow-hidden bg-[#050505]">
          <div className="whitespace-nowrap animate-marquee flex items-center gap-16 text-stone-800 text-sm md:text-base font-display uppercase tracking-widest">
              <span>Cape Town</span> <span>Johannesburg</span> <span>Durban</span> <span>Dubai</span> <span>London</span> <span>Amsterdam</span>
              <span>Cape Town</span> <span>Johannesburg</span> <span>Durban</span> <span>Dubai</span> <span>London</span> <span>Amsterdam</span>
              <span>Cape Town</span> <span>Johannesburg</span> <span>Durban</span> <span>Dubai</span> <span>London</span> <span>Amsterdam</span>
              <span>Cape Town</span> <span>Johannesburg</span> <span>Durban</span> <span>Dubai</span> <span>London</span> <span>Amsterdam</span>
          </div>
      </div>

      <section id="portfolio" className="relative border-b border-white/5">
          <div className="flex flex-col lg:flex-row">
              
              <div className="lg:w-1/3 lg:h-screen lg:sticky lg:top-0 p-6 md:p-12 flex flex-col justify-center border-r border-white/5 bg-[#050505] z-10">
                  <span className="text-xs text-orange-500 uppercase tracking-widest mb-6 block">The Portfolio</span>
                  <h2 className="text-3xl md:text-5xl font-display text-white mb-6 leading-tight">Built to<br />Outlast Time.</h2>
                  <p className="text-stone-500 text-sm leading-relaxed mb-8 max-w-sm">
                      Our portfolio is curated with precision — combining location intelligence, architectural quality, and market foresight. Each asset is selected not just for performance, but for its ability to appreciate in both value and relevance over time.
                  </p>
                  <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4 text-xs text-stone-400 font-mono">
                          <span className="w-12 h-[1px] bg-stone-700"></span>
                          <span>RESIDENTIAL</span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-stone-400 font-mono">
                          <span className="w-12 h-[1px] bg-stone-700"></span>
                          <span>COMMERCIAL</span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-stone-400 font-mono">
                          <span className="w-12 h-[1px] bg-stone-700"></span>
                          <span>MIXED-USE</span>
                      </div>
                  </div>
              </div>

              <div className="lg:w-2/3 bg-[#080808]">
                  
                  <div className="group relative min-h-screen flex items-center p-6 md:p-16 border-b border-white/5 hover:bg-[#0a0a0a] transition-colors duration-500">
                      <div className="w-full">
                          <div className="flex justify-between items-baseline mb-6">
                              <h3 className="text-3xl md:text-5xl font-display text-stone-200 group-hover:text-white transition-colors">01. Skyline Residences</h3>
                              <span className="text-xs font-mono text-stone-600">CPT / 2024</span>
                          </div>
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-900 mb-8 grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out">
                              <img src="https://images.unsplash.com/photo-1752564797922-a8b7fd359f28?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" referrerPolicy="no-referrer" className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-1000" alt="Building" />
                              <div className="reveal-info absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent opacity-0 translate-y-4 transition-all duration-500">
                                  <div className="flex justify-between items-end">
                                      <p className="text-white text-xs tracking-widest uppercase">84 Units • Premium Living</p>
                                      <p className="text-stone-300 font-mono text-xs">R850M Portfolio Value</p>
                                  </div>
                              </div>
                          </div>
                          <div className="flex justify-between items-end border-t border-white/10 pt-6">
                              <p className="text-stone-500 text-sm max-w-md">A refined urban development designed for modern city living, integrating smart home systems, panoramic views, and walkable convenience.</p>
                              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                                  <ArrowUpRight className="w-4 h-4" />
                              </button>
                          </div>
                      </div>
                  </div>

                  <div className="group relative min-h-screen flex items-center p-6 md:p-16 border-b border-white/5 hover:bg-[#0a0a0a] transition-colors duration-500">
                      <div className="w-full">
                          <div className="flex justify-between items-baseline mb-6">
                              <h3 className="text-3xl md:text-5xl font-display text-stone-200 group-hover:text-white transition-colors">02. Terra Vista Estate</h3>
                              <span className="text-xs font-mono text-stone-600">WC / 2023</span>
                          </div>
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-900 mb-8 grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out">
                              <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" referrerPolicy="no-referrer" className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-1000" alt="Concrete House" />
                              <div className="reveal-info absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent opacity-0 translate-y-4 transition-all duration-500">
                                  <div className="flex justify-between items-end">
                                      <p className="text-white text-xs tracking-widest uppercase">Private Estate • Eco Design</p>
                                      <p className="text-stone-300 font-mono text-xs">Nature Reserve Edge</p>
                                  </div>
                              </div>
                          </div>
                          <div className="flex justify-between items-end border-t border-white/10 pt-6">
                              <p className="text-stone-500 text-sm max-w-md">An exclusive residential estate where contemporary architecture meets natural landscapes, prioritising sustainability and privacy.</p>
                              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                                  <ArrowUpRight className="w-4 h-4" />
                              </button>
                          </div>
                      </div>
                  </div>

                  <div className="group relative min-h-screen flex items-center p-6 md:p-16 border-b border-white/5 hover:bg-[#0a0a0a] transition-colors duration-500">
                      <div className="w-full">
                          <div className="flex justify-between items-baseline mb-6">
                              <h3 className="text-3xl md:text-5xl font-display text-stone-200 group-hover:text-white transition-colors">03. Nexus Tower</h3>
                              <span className="text-xs font-mono text-stone-600">JHB / 2025</span>
                          </div>
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-900 mb-8 grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out">
                              <img src="https://plus.unsplash.com/premium_photo-1663956111757-534bcb550932?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" referrerPolicy="no-referrer" className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-1000" alt="Skyscraper" />
                              <div className="reveal-info absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent opacity-0 translate-y-4 transition-all duration-500">
                                  <div className="flex justify-between items-end">
                                      <p className="text-white text-xs tracking-widest uppercase">Mixed Use • Commercial Core</p>
                                      <p className="text-stone-300 font-mono text-xs">Financial District</p>
                                  </div>
                              </div>
                          </div>
                          <div className="flex justify-between items-end border-t border-white/10 pt-6">
                              <p className="text-stone-500 text-sm max-w-md">A landmark commercial hub positioned at the center of economic activity, designed to support modern business ecosystems and innovation.</p>
                              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                                  <ArrowUpRight className="w-4 h-4" />
                              </button>
                          </div>
                      </div>
                  </div>

                  <div className="group relative min-h-screen flex items-center p-6 md:p-16 border-b border-white/5 hover:bg-[#0a0a0a] transition-colors duration-500">
                      <div className="w-full">
                          <div className="flex justify-between items-baseline mb-6">
                              <h3 className="text-3xl md:text-5xl font-display text-stone-200 group-hover:text-white transition-colors">04. Foundry Lofts</h3>
                              <span className="text-xs font-mono text-stone-600">DBN / 2023</span>
                          </div>
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-900 mb-8 grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out">
                              <img src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop" referrerPolicy="no-referrer" className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-1000" alt="Modern Architecture" />
                              <div className="reveal-info absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent opacity-0 translate-y-4 transition-all duration-500">
                                  <div className="flex justify-between items-end">
                                      <p className="text-white text-xs tracking-widest uppercase">Adaptive Reuse • Residential</p>
                                      <p className="text-stone-300 font-mono text-xs">Award-Winning Design</p>
                                  </div>
                              </div>
                          </div>
                          <div className="flex justify-between items-end border-t border-white/10 pt-6">
                              <p className="text-stone-500 text-sm max-w-md">A transformation of industrial heritage into modern living spaces, preserving character while introducing contemporary urban lifestyle elements.</p>
                              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                                  <ArrowUpRight className="w-4 h-4" />
                              </button>
                          </div>
                      </div>
                  </div>

                  <div className="group relative min-h-screen flex items-center p-6 md:p-16 border-b border-white/5 hover:bg-[#0a0a0a] transition-colors duration-500">
                      <div className="w-full">
                          <div className="flex justify-between items-baseline mb-6">
                              <h3 className="text-3xl md:text-5xl font-display text-stone-200 group-hover:text-white transition-colors">05. Eclipse Business Park</h3>
                              <span className="text-xs font-mono text-stone-600">DXB / 2025</span>
                          </div>
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-900 mb-8 grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out">
                              <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop" className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-1000" alt="Modern Dark Building" />
                              <div className="reveal-info absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent opacity-0 translate-y-4 transition-all duration-500">
                                  <div className="flex justify-between items-end">
                                      <p className="text-white text-xs tracking-widest uppercase">Commercial • Corporate HQ</p>
                                      <p className="text-stone-300 font-mono text-xs">Fully Leased</p>
                                  </div>
                              </div>
                          </div>
                          <div className="flex justify-between items-end border-t border-white/10 pt-6">
                              <p className="text-stone-500 text-sm max-w-md">A premium commercial development built for global enterprises, offering cutting-edge infrastructure within a strategic business corridor.</p>
                              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                                  <ArrowUpRight className="w-4 h-4" />
                              </button>
                          </div>
                      </div>
                  </div>

              </div>
          </div>
      </section>

      <div className="relative h-[60vh] w-full overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10 flex items-center justify-center">
              <h2 className="text-4xl md:text-6xl font-display text-white tracking-tight text-center px-4">
                  Real Estate as <br /> <span className="italic font-serif">Strategic Capital.</span>
              </h2>
          </div>
          <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg" className="w-full h-full object-cover fixed-attachment" alt="Abstract Architecture" />
      </div>

      <section id="interiors" className="py-24 bg-[#050505] border-b border-white/5">
          <div className="px-6 md:px-12 mb-12 flex justify-between items-end">
              <div>
                  <span className="text-xs text-orange-500 uppercase tracking-widest mb-2 block">Refined Spaces</span>
                  <h2 className="text-3xl md:text-4xl font-display text-white">Interior Design</h2>
              </div>
              <div className="hidden md:flex gap-4">
                  <span className="text-xs text-stone-500 uppercase tracking-widest self-center">Scroll</span>
                  <ArrowRight className="w-5 h-5 text-stone-500 animate-pulse" />
              </div>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 px-6 md:px-12 pb-8 hide-scrollbar">
              <div className="min-w-[80vw] md:min-w-[45vw] snap-center group relative aspect-[16/9] overflow-hidden bg-stone-900">
                  <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" alt="Interior" />
                  <div className="absolute bottom-4 left-4 z-10">
                      <span className="px-3 py-1 bg-black/50 backdrop-blur text-white text-[10px] uppercase tracking-wider border border-white/10">Executive Lounge • Skyline</span>
                  </div>
              </div>
              <div className="min-w-[80vw] md:min-w-[45vw] snap-center group relative aspect-[16/9] overflow-hidden bg-stone-900">
                  <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" alt="Interior" />
                  <div className="absolute bottom-4 left-4 z-10">
                      <span className="px-3 py-1 bg-black/50 backdrop-blur text-white text-[10px] uppercase tracking-wider border border-white/10">Penthouse Suite • Nexus</span>
                  </div>
              </div>
               <div className="min-w-[80vw] md:min-w-[45vw] snap-center group relative aspect-[16/9] overflow-hidden bg-stone-900">
                  <img src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" alt="Interior" />
                  <div className="absolute bottom-4 left-4 z-10">
                      <span className="px-3 py-1 bg-black/50 backdrop-blur text-white text-[10px] uppercase tracking-wider border border-white/10">Reception • Eclipse</span>
                  </div>
              </div>
               <div className="min-w-[80vw] md:min-w-[45vw] snap-center group relative aspect-[16/9] overflow-hidden bg-stone-900">
                  <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" alt="Interior" />
                  <div className="absolute bottom-4 left-4 z-10">
                      <span className="px-3 py-1 bg-black/50 backdrop-blur text-white text-[10px] uppercase tracking-wider border border-white/10">Private Studio • Terra Vista</span>
                  </div>
              </div>
          </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-[#050505] border-b border-white/5">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
              <div>
                  <span className="text-xs text-stone-500 uppercase tracking-widest mb-6 block">Our Philosophy</span>
                  <h3 className="text-3xl font-display text-white leading-tight mb-8">
                      We build value through space, design, and vision.
                  </h3>
              </div>
              <div className="space-y-8">
                  <p className="text-stone-400 text-sm leading-7">
                      In a rapidly evolving world, tangible assets remain one of the most resilient foundations of wealth. At Axis Property Group, we focus on acquiring and developing properties that deliver both immediate value and long-term growth.
                  </p>
                  <p className="text-stone-400 text-sm leading-7">
                      Our approach combines market intelligence, strategic positioning, and modern design principles — allowing us to unlock opportunities where others see limitations.
                  </p>
                  <div className="flex gap-12 border-t border-white/10 pt-8 mt-8">
                      <div>
                          <span className="block text-3xl font-display text-white mb-1">18%</span>
                          <span className="text-xs text-stone-600 uppercase tracking-widest">Avg Returns</span>
                      </div>
                      <div>
                          <span className="block text-3xl font-display text-white mb-1">2%</span>
                          <span className="text-xs text-stone-600 uppercase tracking-widest">Vacancy Rate</span>
                      </div>
                      <div>
                          <span className="block text-3xl font-display text-white mb-1">6</span>
                          <span className="text-xs text-stone-600 uppercase tracking-widest">Key Markets</span>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      <section id="ventures" className="py-24 border-b border-white/5 bg-[#050505] overflow-hidden">
          <div className="px-6 md:px-12 mb-12 flex justify-between items-end">
              <div>
                  <span className="text-xs text-orange-500 uppercase tracking-widest mb-2 block">Ventures</span>
                  <h2 className="text-3xl md:text-4xl font-display text-white">Growth Platforms</h2>
              </div>
              <div className="hidden md:flex gap-2">
                  <button className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors text-stone-400">
                      <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors text-stone-400">
                      <ArrowRight className="w-5 h-5" />
                  </button>
              </div>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 px-6 md:px-12 pb-12 hide-scrollbar">
              <div className="min-w-[85vw] md:min-w-[400px] snap-center bg-stone-900/30 border border-white/5 p-8 flex flex-col justify-between group hover:border-white/20 transition-all cursor-pointer">
                  <div className="mb-12">
                      <div className="w-10 h-10 bg-orange-900/20 text-orange-500 rounded flex items-center justify-center mb-6">
                          <BarChart3 className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-display text-white mb-3">Property Fund I</h3>
                      <p className="text-stone-500 text-sm font-light leading-relaxed">
                          Focused on high-growth residential developments in emerging urban areas.
                      </p>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-stone-600 border-t border-white/5 pt-4">
                      <span>R250M AUM</span>
                      <span className="group-hover:text-white transition-colors">Details ⤨</span>
                  </div>
              </div>

              <div className="min-w-[85vw] md:min-w-[400px] snap-center bg-stone-900/30 border border-white/5 p-8 flex flex-col justify-between group hover:border-white/20 transition-all cursor-pointer">
                  <div className="mb-12">
                      <div className="w-10 h-10 bg-blue-900/20 text-blue-500 rounded flex items-center justify-center mb-6">
                          <Globe2 className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-display text-white mb-3">Logistics Network</h3>
                      <p className="text-stone-500 text-sm font-light leading-relaxed">
                          Developing infrastructure to support modern supply chain demands.
                      </p>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-stone-600 border-t border-white/5 pt-4">
                      <span>6 Cities</span>
                      <span className="group-hover:text-white transition-colors">Details ⤨</span>
                  </div>
              </div>

              <div className="min-w-[85vw] md:min-w-[400px] snap-center bg-stone-900/30 border border-white/5 p-8 flex flex-col justify-between group hover:border-white/20 transition-all cursor-pointer">
                  <div className="mb-12">
                      <div className="w-10 h-10 bg-emerald-900/20 text-emerald-500 rounded flex items-center justify-center mb-6">
                          <Sprout className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-display text-white mb-3">Sustainable Developments</h3>
                      <p className="text-stone-500 text-sm font-light leading-relaxed">
                          Funding eco-conscious projects aligned with future building standards.
                      </p>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-stone-600 border-t border-white/5 pt-4">
                      <span>Target 12% Returns</span>
                      <span className="group-hover:text-white transition-colors">Details ⤨</span>
                  </div>
              </div>

              <div className="min-w-[85vw] md:min-w-[400px] snap-center bg-stone-900/30 border border-white/5 p-8 flex flex-col justify-between group hover:border-white/20 transition-all cursor-pointer">
                  <div className="mb-12">
                      <div className="w-10 h-10 bg-purple-900/20 text-purple-500 rounded flex items-center justify-center mb-6">
                          <Layers className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-display text-white mb-3">Hospitality Portfolio</h3>
                      <p className="text-stone-500 text-sm font-light leading-relaxed">
                          Boutique hospitality spaces in high-demand travel destinations.
                      </p>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-stone-600 border-t border-white/5 pt-4">
                      <span>12 Properties</span>
                      <span className="group-hover:text-white transition-colors">Details ⤨</span>
                  </div>
              </div>

              <div className="min-w-[85vw] md:min-w-[400px] snap-center bg-stone-900/30 border border-white/5 p-8 flex flex-col justify-between group hover:border-white/20 transition-all cursor-pointer">
                  <div className="mb-12">
                      <div className="w-10 h-10 bg-rose-900/20 text-rose-500 rounded flex items-center justify-center mb-6">
                          <HeartHandshake className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-display text-white mb-3">Urban Regeneration</h3>
                      <p className="text-stone-500 text-sm font-light leading-relaxed">
                          Revitalising underutilised areas through mixed-use development.
                      </p>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-stone-600 border-t border-white/5 pt-4">
                      <span>Public & Private</span>
                      <span className="group-hover:text-white transition-colors">Details ⤨</span>
                  </div>
              </div>

               <div className="min-w-[85vw] md:min-w-[400px] snap-center bg-stone-900/30 border border-white/5 p-8 flex flex-col justify-between group hover:border-white/20 transition-all cursor-pointer">
                  <div className="mb-12">
                      <div className="w-10 h-10 bg-cyan-900/20 text-cyan-500 rounded flex items-center justify-center mb-6">
                          <Cpu className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-display text-white mb-3">Digital Infrastructure</h3>
                      <p className="text-stone-500 text-sm font-light leading-relaxed">
                          Supporting next-generation data and connectivity environments.
                      </p>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-stone-600 border-t border-white/5 pt-4">
                      <span>Tech-Driven Assets</span>
                      <span className="group-hover:text-white transition-colors">Details ⤨</span>
                  </div>
              </div>
          </div>
      </section>

      <section className="py-24 bg-[#050505] px-6 md:px-12">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <div className="col-span-1 md:col-span-2 row-span-2 relative bg-stone-900 rounded-lg overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700" alt="Meeting" />
                  <div className="relative z-10 p-8 h-full flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="text-3xl font-display text-white mb-2">Leadership</h3>
                      <p className="text-stone-300 text-sm font-light">Built on experience, driven by long-term vision and disciplined execution.</p>
                  </div>
              </div>

              <div className="bg-stone-900/40 border border-white/5 p-8 rounded-lg flex flex-col justify-center items-center text-center hover:bg-stone-900/60 transition-colors">
                  <span className="text-4xl md:text-5xl text-white font-light font-display mb-2">R1.8B</span>
                  <span className="text-xs uppercase tracking-widest text-stone-500">Assets Managed</span>
              </div>

              <div className="bg-stone-900/40 border border-white/5 p-8 rounded-lg flex flex-col justify-center items-center text-center hover:bg-stone-900/60 transition-colors">
                  <span className="text-4xl md:text-5xl text-white font-light font-display mb-2">10+</span>
                  <span className="text-xs uppercase tracking-widest text-stone-500">Years Experience</span>
              </div>

              <div className="col-span-1 md:col-span-2 bg-[#0a0a0a] border border-white/5 p-8 rounded-lg flex items-center justify-between group cursor-pointer hover:border-white/20 transition-all">
                  <div>
                      <span className="text-xs text-orange-500 uppercase tracking-widest mb-2 block">Latest Insight</span>
                      <h4 className="text-lg text-white font-light">The rise of integrated living spaces in modern urban environments.</h4>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-4 h-4" />
                  </div>
              </div>
          </div>
      </section>

      <footer className="bg-stone-950 pt-32 pb-12 border-t border-white/10">
          <div className="px-6 md:px-12 max-w-screen-2xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
                  <div>
                      <h2 className="text-6xl md:text-8xl font-display text-stone-100 tracking-tighter mb-8 leading-[0.8]">
                          Build <br /> <span className="text-stone-700">Legacy.</span>
                      </h2>
                  </div>
                  <div className="flex flex-col justify-end items-start lg:items-end">
                      <a href="mailto:hello@axispropertygroup.com" className="group flex items-center gap-4 text-2xl md:text-3xl text-white font-light mb-2">
                          Start a Conversation
                          <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                      </a>
                      <p className="text-stone-500 text-sm">hello@axispropertygroup.com</p>
                  </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12">
                  <div className="flex flex-col gap-4">
                      <span className="text-xs text-stone-500 uppercase tracking-widest">Sitemap</span>
                      <a href="#" className="text-sm text-stone-300 hover:text-white transition-colors">Home</a>
                      <a href="#" className="text-sm text-stone-300 hover:text-white transition-colors">Portfolio</a>
                      <a href="#" className="text-sm text-stone-300 hover:text-white transition-colors">Philosophy</a>
                      <a href="#" className="text-sm text-stone-300 hover:text-white transition-colors">Insights</a>
                  </div>
                  <div className="flex flex-col gap-4">
                      <span className="text-xs text-stone-500 uppercase tracking-widest">Social</span>
                      <a href="#" className="text-sm text-stone-300 hover:text-white transition-colors">LinkedIn</a>
                      <a href="#" className="text-sm text-stone-300 hover:text-white transition-colors">Instagram</a>
                      <a href="#" className="text-sm text-stone-300 hover:text-white transition-colors">X</a>
                  </div>
                  <div className="flex flex-col gap-4">
                      <span className="text-xs text-stone-500 uppercase tracking-widest">Legal</span>
                      <a href="#" className="text-sm text-stone-300 hover:text-white transition-colors">Privacy Policy</a>
                      <a href="#" className="text-sm text-stone-300 hover:text-white transition-colors">Terms of Service</a>
                  </div>
                  <div className="flex flex-col gap-4 justify-end">
                      <span className="text-xs text-stone-600 uppercase tracking-widest">© 2026 Axis Property Group. All rights reserved.</span>
                  </div>
              </div>
          </div>
      </footer>
    </>
  );
}
