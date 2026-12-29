import parejas from '../../../public/assets/parejas.jpg';
import caballerosLogo from '../../../public/assets/redes/caballeros-logo.png';
import damasLogo from '../../../public/assets/redes/damas-logo.png';
import jovenesLogo from '../../../public/assets/redes/jovenes-logo.png';
import adolescentesLogo from '../../../public/assets/redes/adolescentes-logo.png';
import { Link } from "react-router-dom";

const equipos = [
  { nombre: 'Caballeros', imagen: caballerosLogo, ruta: '/caballeros', isLogo: true },
  { nombre: 'Damas', imagen: damasLogo, ruta: '/damas', isLogo: true },
  { nombre: 'Parejas', imagen: parejas, ruta: '/parejas', isLogo: false },
  { nombre: 'Jóvenes', imagen: jovenesLogo, ruta: '/jovenes', isLogo: true },
  { nombre: 'Adolescentes', imagen: adolescentesLogo, ruta: '/adolescentes', isLogo: true },
];

export const Comunidad = () => {
  return (
    <section
      id="comunidad"
      className="max-w-7xl mx-auto px-6 py-20"
    >
      {/* Título */}
      <div className="text-center mb-14">
        <p className="text-[#F5EBD0] font-semibold tracking-[0.3em] uppercase mb-2">
          Comunidad
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-[#FFFFFF]">
          Nuestros Equipos
        </h1>

        <div className="w-24 h-1 bg-[#F5EBD0] mx-auto mt-4 rounded-full" />
      </div>

      {/* Banners */}
      <div className="flex flex-col gap-8">
        {equipos.map((equipo) => (
          <Link
            key={equipo.nombre}
            to={equipo.ruta}
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              shadow-2xl
              cursor-pointer
              block
              bg-[#263149]
              border border-[#F5EBD0]/20
            "
          >
            {equipo.isLogo ? (
              <div className="w-full aspect-[21/9] bg-[#263149] flex items-center justify-end pr-6 sm:pr-12 md:pr-20">
                <img
                  src={equipo.imagen}
                  alt={equipo.nombre}
                  className="
                    h-[88%]
                    w-auto
                    object-contain
                    transition-transform
                    duration-700
                    group-hover:scale-108
                  "
                />
              </div>
            ) : (
              <img
                src={equipo.imagen}
                alt={equipo.nombre}
                className="
                  w-full
                  aspect-[21/9]
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-110
                "
              />
            )}

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-r
                from-[#22213E]/95
                via-[#263149]/55
                to-transparent
              "
            />

            <div
              className="
                absolute
                inset-0
                flex
                items-center
                px-8
                md:px-12
              "
            >
              <div>
                <h2
                  className="
                    text-3xl
                    md:text-5xl
                    font-bold
                    text-[#FFFFFF]
                    uppercase
                    tracking-wider
                  "
                >
                  {equipo.nombre}
                </h2>

                <div
                  className="
                    mt-4
                    h-1
                    w-16
                    bg-[#F5EBD0]
                    rounded-full
                    transition-all
                    duration-500
                    group-hover:w-32
                  "
                />

                <p
                  className="
                    mt-4
                    text-[#F5EBD0]/90
                    max-w-lg
                    text-sm
                    md:text-base
                  "
                >
                  Forma parte de nuestro equipo de {equipo.nombre.toLowerCase()}.
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
