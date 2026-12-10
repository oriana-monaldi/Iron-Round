import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const disciplines = [
  { number: '01', title: 'Boxeo recreativo', text: 'Aprendé la base, mejorá tu estado físico y encontrá confianza round a round. No necesitás experiencia previa.', tag: 'TU PRIMER ROUND' },
  { number: '02', title: 'Boxeo competitivo', text: 'Un camino de entrenamiento orientado a quienes buscan profundizar su técnica y prepararse para competir.', tag: 'ENFOQUE COMPETITIVO' },
  { number: '03', title: 'Kickboxing', text: 'Combiná golpes y patadas en sesiones dinámicas que trabajan coordinación, técnica y resistencia.', tag: 'TÉCNICA & MOVIMIENTO' },
  { number: '04', title: 'Preparación física', text: 'Desarrollá fuerza, potencia y capacidad aeróbica con ejercicios funcionales aplicados al entrenamiento.', tag: 'FUERZA & RESISTENCIA' },
  { number: '05', title: 'Entrenamiento personalizado', text: 'Una propuesta individual para trabajar objetivos propios, con atención enfocada en tu proceso.', tag: 'A TU MEDIDA' },
];

const Disciplines = () => {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  useEffect(() => {
    const section = containerRef.current;
    if (!section) return undefined;
    const cards = cardRefs.current;
    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;
        gsap.to(card, { scale: 0.92 - index * 0.018, y: -15 - index * 7, filter: 'blur(5px)', opacity: 0.42, scrollTrigger: { trigger: card, start: `top ${90 + index * 18}px`, end: 'bottom top', scrub: true } });
      });
      cards.forEach(card => {
        if (!card) return;
        const listener = event => { const rect = card.getBoundingClientRect(); card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`); card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`); };
        card.addEventListener('mousemove', listener);
        card._spotlightListener = listener;
      });
    }, section);
    return () => { cards.forEach(card => card?._spotlightListener && card.removeEventListener('mousemove', card._spotlightListener)); ctx.revert(); };
  }, []);
  return (
    <section id="disciplines" ref={containerRef} className="relative w-full bg-[#050505] text-white py-24 md:py-28 px-6 md:px-12 overflow-hidden">
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none"/>
      <div className="relative z-10 max-w-6xl mx-auto w-full space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6"><div className="space-y-3 max-w-2xl"><div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 border border-red-600/40 text-[10px] font-mono uppercase tracking-widest"><span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"/><span className="text-red-500 font-bold">ENTRENÁ A TU MANERA</span><span className="text-white/35">|</span><span className="text-white/70">DISCIPLINAS</span></div><h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[.95]">ENCONTRÁ TU<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">PRÓXIMO ROUND.</span></h2></div><p className="max-w-xs text-sm text-white/55 leading-relaxed">Distintos caminos. La misma energía. Elegí cómo querés entrenar.</p></div>
        <div className="relative flex flex-col gap-8 pb-16">{disciplines.map((item, i) => <article key={item.number} ref={el => { cardRefs.current[i] = el; }} className="sticky w-full p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#1f0a0c] via-[#121212] to-[#090909] border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,.85)] min-h-[220px] md:min-h-[230px] overflow-hidden group hover:border-red-600/50 transition-all" style={{ zIndex: i + 1, top: `${95 + i * 15}px` }}>
          <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'radial-gradient(350px circle at var(--mouse-x) var(--mouse-y),rgba(229,9,20,.16),transparent 70%)' }}/><div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent"/>
          <div className="flex items-center justify-between mb-6 relative z-10"><span className="text-[9px] font-mono font-bold uppercase tracking-widest text-red-500 px-2.5 py-1 rounded bg-red-600/10 border border-red-600/25">{item.tag}</span><span className="text-2xl font-mono font-black text-white/20">{item.number}</span></div>
          <div className="grid lg:grid-cols-12 gap-4 items-center relative z-10"><h3 className="lg:col-span-5 text-2xl md:text-3xl font-black tracking-tight group-hover:text-red-500 transition-colors">{item.title}</h3><p className="lg:col-span-7 text-sm text-white/70 leading-relaxed">{item.text}</p></div><div className="absolute bottom-4 right-4 w-1.5 h-1.5 rounded-full bg-red-600"/>
        </article>)}</div>
      </div>
    </section>
  );
};
export default Disciplines;
