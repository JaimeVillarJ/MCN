import { useState } from 'react';
import ShinyText from './ShinyText';
import convencionLideresImg from '../../public/assets/eventos/convencion-lideres-2027.jpg';
import encuentroDamasImg from '../../public/assets/eventos/encuentro-damas-2027.jpg';

interface Evento {
  id: string;
  titulo: string;
  subtitulo: string;
  categoria: string;
  fecha: string;
  lugar: string;
  img: string;
}

const eventoLideres: Evento = {
  id: 'convencion-lideres',
  titulo: 'Convención de Líderes 2027',
  subtitulo: 'A un nuevo nivel • Auditorio MCN',
  categoria: 'Liderazgo',
  fecha: '21, 22 y 23 de enero',
  lugar: 'Auditorio MCN',
  img: convencionLideresImg,
};

const eventoDamas: Evento = {
  id: 'encuentro-damas',
  titulo: 'Encuentro de Damas: Tu Inagotable Amor',
  subtitulo: 'Juan 5:8 • 25 años MCN',
  categoria: 'Damas',
  fecha: '26, 27 y 28 de febrero',
  lugar: 'Misión Cristiana para las Naciones',
  img: encuentroDamasImg,
};

export const Eventos = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [eventoActivo, setEventoActivo] = useState<Evento | null>(null);

  // Destacados de la semana: únicamente los 2 eventos actuales
  const imagenesTren = [eventoLideres, eventoDamas];

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? imagenesTren.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === imagenesTren.length - 1 ? 0 : prev + 1));
  };

  // Categorías completas: solo aparecen los 2 eventos reales donde corresponden
  const categorias: { titulo: string; eventos: Evento[] }[] = [
    { titulo: '🌟 Sección Liderazgo', eventos: [eventoLideres] },
    { titulo: '♀️ Sección Mujeres', eventos: [eventoDamas] },
    { titulo: '♂️ Sección Caballeros', eventos: [] },
    { titulo: '❤️ Sección Parejas', eventos: [] },
    { titulo: '⚡ Sección Jóvenes', eventos: [] },
    { titulo: '🛹 Sección Adolescentes', eventos: [] },
    { titulo: '🎨 Sección Niños', eventos: [] },
  ];

  const todosLosEventos: Evento[] = [eventoLideres, eventoDamas];

  const TarjetaEvento = ({ evento }: { evento: Evento }) => (
    <button
      type="button"
      onClick={() => setEventoActivo(evento)}
      className="group flex flex-col bg-[#FFFFFF] text-[#22213E] rounded-xl shadow-md overflow-hidden border border-[#F5EBD0]/50 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl text-left cursor-pointer"
    >
      <div className="relative overflow-hidden aspect-[3/4] bg-[#18172E] w-full flex items-center justify-center p-1.5">
        <div className="absolute top-2 left-2 bg-[#263149] text-[9px] font-bold px-2 py-0.5 rounded text-[#F5EBD0] uppercase tracking-wider z-10 shadow-sm">
          Nuevo
        </div>
        <img
          src={evento.img}
          alt={evento.titulo}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-103"
        />
      </div>
      <div className="p-3 flex flex-col flex-grow justify-between bg-[#FFFFFF] w-full">
        <div>
          <h3 className="text-xs font-bold line-clamp-2 tracking-tight text-[#22213E] leading-tight">
            {evento.titulo}
          </h3>
          <span className="inline-block bg-[#F5EBD0] text-[#22213E] text-[9px] font-bold px-1.5 py-0.5 rounded mt-1">
            {evento.categoria}
          </span>
        </div>
        <div className="mt-2 pt-1.5 border-t border-[#F5EBD0]/70">
          <p className="text-[8px] text-[#263149]/65 uppercase font-semibold tracking-wider">Fecha:</p>
          <p className="text-[11px] font-extrabold text-[#263149]">{evento.fecha}</p>
        </div>
      </div>
    </button>
  );

  const SinEventos = () => (
    <div className="rounded-xl border border-dashed border-[#F5EBD0]/30 bg-[#22213E]/40 py-8 px-6 text-center">
      <p className="text-sm font-medium text-[#F5EBD0]/80">
        No hay eventos programados en esta categoría por el momento.
      </p>
    </div>
  );

  return (
    <div
      className="
        text-center
        px-4
        py-8
        md:px-8
        min-h-screen
        text-[#FFFFFF]
        rounded-3xl
        border border-[#F5EBD0]/20
        backdrop-blur-xl
        bg-[#22213E]/70
        shadow-2xl
      "
    >
      {/* 1. TREN DE IMÁGENES SUPERIOR */}
      <div className="relative w-full max-w-5xl mx-auto mb-16 px-12 group">
        <h2 className="text-xs uppercase font-bold tracking-widest text-[#F5EBD0] mb-4 text-left">
          Destacados de la semana
        </h2>

        <div className="w-full overflow-hidden rounded-2xl shadow-2xl border border-[#F5EBD0]/20 bg-[#22213E]/85 p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {imagenesTren.map((item, index) => (
              <button
                type="button"
                key={item.id}
                onClick={() => setEventoActivo(item)}
                className={`relative h-[320px] sm:h-[400px] md:h-[450px] rounded-xl overflow-hidden border shadow-xl bg-[#18172E] cursor-pointer transition-all ${
                  index === currentIndex
                    ? 'border-[#F5EBD0] ring-2 ring-[#F5EBD0]/40'
                    : 'border-[#F5EBD0]/25 opacity-95 hover:opacity-100'
                }`}
              >
                <img
                  src={item.img}
                  alt={item.titulo}
                  className="w-full h-full object-contain p-2"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#22213E] via-[#22213E]/80 to-transparent p-5 text-left">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#F5EBD0]/90 block">
                    {item.fecha}
                  </span>
                  <span className="text-lg md:text-xl font-black tracking-wide uppercase text-[#FFFFFF] drop-shadow-md">
                    {item.titulo}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#22213E]/90 hover:bg-[#F5EBD0] hover:text-[#22213E] border border-[#F5EBD0]/35 w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-2xl text-xl text-[#FFFFFF] cursor-pointer"
        >
          &#10094;
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#22213E]/90 hover:bg-[#F5EBD0] hover:text-[#22213E] border border-[#F5EBD0]/35 w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-2xl text-xl text-[#FFFFFF] cursor-pointer"
        >
          &#10095;
        </button>
      </div>

      <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-16 text-[#FFFFFF]">
        CARTELERA DE EVENTOS
      </h1>

      {/* CONTENEDOR DE TODAS LAS CATEGORÍAS */}
      <div className="max-w-5xl mx-auto space-y-14 px-2">
        {categorias.map((cat) => (
          <div key={cat.titulo} className="text-left">
            <h2 className="text-xl font-extrabold text-[#F5EBD0] mb-4 border-b border-[#F5EBD0]/25 pb-2">
              {cat.titulo}
            </h2>
            {cat.eventos.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {cat.eventos.map((ev) => (
                  <TarjetaEvento key={ev.id} evento={ev} />
                ))}
              </div>
            ) : (
              <SinEventos />
            )}
          </div>
        ))}

        {/* SECCIÓN GENERAL: TODOS LOS EVENTOS */}
        <div className="text-left pt-8 pb-8">
          <div className="mb-6 text-center">
            <ShinyText
              className="text-3xl"
              text="✨ Todos los Eventos ✨"
              speed={2}
              delay={0}
              color="#F5EBD0"
              shineColor="#FFFFFF"
              spread={120}
              direction="left"
              yoyo={false}
              pauseOnHover={false}
              disabled={false}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {todosLosEventos.map((ev) => (
              <TarjetaEvento key={ev.id} evento={ev} />
            ))}
          </div>
        </div>
      </div>

      {/* Visor ampliado del afiche */}
      {eventoActivo && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setEventoActivo(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[92vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setEventoActivo(null)}
              className="self-end mb-2 px-4 py-1.5 rounded-full bg-[#F5EBD0] text-[#22213E] font-bold text-sm hover:bg-white transition cursor-pointer"
            >
              Cerrar ✕
            </button>
            <img
              src={eventoActivo.img}
              alt={eventoActivo.titulo}
              className="max-h-[82vh] w-auto object-contain rounded-2xl shadow-2xl border border-[#F5EBD0]/30"
            />
          </div>
        </div>
      )}
    </div>
  );
};
