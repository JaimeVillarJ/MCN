import ProfileCard from "../ProfileCard";
import adol1 from "../../../public/assets/equipos/adolescentes1.jpg";
import adol2 from "../../../public/assets/equipos/adolescentes2.jpg";
import adol3 from "../../../public/assets/equipos/adolescentes3.jpg";
import adol4 from "../../../public/assets/equipos/adolescentes4.jpg";
import adol5 from "../../../public/assets/equipos/adolescentes5.jpg";
import adol6 from "../../../public/assets/equipos/adolescentes6.jpg";

const caballeros = [
  {
    imagen: adol1,
    nombres: "Juan Pérez",
  },
  {
    imagen: adol2,
    nombres: "Carlos Rodríguez",
  },
  {
    imagen: adol3,
    nombres: "Luis Fernández",
  },
  {
    imagen: adol4,
    nombres: "Miguel Sánchez",
  },
  {
    imagen: adol5,
    nombres: "David Ramírez",
  },
  {
    imagen: adol6,
    nombres: "Javier Morales",
  },
];

export const Adolescentes = () => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">
      {/* Título */}
      <div className="text-center mb-10 md:mb-16">
        <p className="text-[#F5EBD0] uppercase tracking-[0.3em] text-xs sm:text-sm font-semibold">
          Comunidad
        </p>

        <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFFFFF]">
          Equipo de Caballeros
        </h1>

        <p className="mt-6 text-base sm:text-lg md:text-2xl text-[#FFFFFF]/90 max-w-4xl mx-auto px-2">
          Comunícate con los miembros del equipo de caballeros para fortalecer
          tu relación y crecer juntos en la fe.
        </p>

        <div className="w-20 md:w-24 h-1 bg-[#F5EBD0] mx-auto mt-5 rounded-full" />
      </div>

      {/* Grid de ProfileCards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {caballeros.map((caballero, index) => (
          <ProfileCard
            key={index}
            name={caballero.nombres}
            title="Equipo de Caballeros"
            handle="caballeros"
            status="Disponible"
            contactText="Contactar"
            avatarUrl={caballero.imagen}
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={false}
            onContactClick={() => console.log('Contact clicked')}
            behindGlowColor="rgba(245, 235, 208, 0.45)"
            iconUrl="/assets/demo/iconpattern.png"
            behindGlowEnabled
            innerGradient="linear-gradient(145deg,#263149cc 0%,#22213Eee 100%)"
          />
        ))}
      </div>
    </section>
  );
};