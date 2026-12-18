import React, { useState } from 'react';

interface PaymentCardProps {
  name: string;
  number: string;
  logoUrl: string;
  qrUrl: string;
  brandColor: string;
  textColor: string;
}

export const Donaciones: React.FC = () => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, name: string) => {
    navigator.clipboard.writeText(text.replace(/\s/g, '')); // Copia el número sin espacios
    setCopiedText(name);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const platforms: PaymentCardProps[] = [
    {
      name: 'Nequi',
      number: '300 123 4567',
      // Logo oficial o texto representativo (puedes cambiarlo por tu asset local)
      logoUrl: 'https://images.unsplash.com/photo-1614680376593-902f74fa0d41?w=100&auto=format&fit=crop&q=60', // Placeholder elegante
      qrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=nequi-example',
      brandColor: 'bg-gradient-to-br from-[#22213E] via-[#263149] to-[#22213E]',
      textColor: 'text-[#F5EBD0]'
    },
    {
      name: 'Daviplata',
      number: '310 987 6543',
      logoUrl: 'https://images.unsplash.com/photo-1614680376739-414d95ff43df?w=100&auto=format&fit=crop&q=60', // Placeholder elegante
      qrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=daviplata-example',
      brandColor: 'bg-gradient-to-br from-[#263149] via-[#22213E] to-[#263149]',
      textColor: 'text-[#F5EBD0]'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto my-12 p-8 bg-[#FFFFFF] rounded-3xl shadow-2xl border border-[#F5EBD0]/70">
      {/* Encabezado Principal */}
      <div className="text-center mb-10">
        <span className="text-xs font-semibold text-[#22213E] bg-[#F5EBD0] px-4 py-1.5 rounded-full uppercase tracking-wider">
          Apoya nuestra misión
        </span>
        <h2 className="text-3xl font-extrabold text-[#22213E] mt-3 tracking-tight">
          Ofrendas y Donaciones
        </h2>
        <p className="text-[#263149]/80 mt-2 max-w-md mx-auto text-sm leading-relaxed">
          Tu generosidad hace posible continuar con nuestra obra y servicio comunitario. Elige tu método preferido.
        </p>
      </div>

      {/* Grid de Tarjetas */}
      <div className="grid md:grid-cols-2 gap-6">
        {platforms.map((platform) => (
          <div
            key={platform.name}
            className={`relative overflow-hidden p-6 rounded-2xl ${platform.brandColor} border border-[#F5EBD0]/25 text-[#FFFFFF] shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl flex flex-col justify-between`}
          >
            {/* Fondo decorativo sutil */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#F5EBD0]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex justify-between items-start gap-4">
              {/* Información de la cuenta */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl font-black tracking-wider uppercase text-[#F5EBD0]">
                    {platform.name}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#F5EBD0] animate-pulse" />
                </div>
                
                <p className="text-xs text-[#F5EBD0]/75 font-medium uppercase tracking-wide">
                  Número de cuenta
                </p>
                <p className="text-2xl font-mono font-bold tracking-widest mt-0.5 text-[#FFFFFF]">
                  {platform.number}
                </p>

                {/* Botón interactivo para copiar */}
                <button
                  onClick={() => handleCopy(platform.number, platform.name)}
                  className="mt-4 flex items-center gap-1.5 px-3 py-1.5 bg-[#F5EBD0]/15 hover:bg-[#F5EBD0]/25 active:bg-[#F5EBD0]/35 rounded-lg text-xs font-medium transition-colors border border-[#F5EBD0]/30 backdrop-blur-sm cursor-pointer"
                >
                  {copiedText === platform.name ? (
                    <>
                      <svg className="w-3.5 h-3.5 text-[#F5EBD0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-[#F5EBD0] font-semibold">¡Copiado!</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5 text-[#F5EBD0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                      <span className="text-[#FFFFFF]">Copiar número</span>
                    </>
                  )}
                </button>
              </div>

              {/* Contenedor del QR expuesto */}
              <div className="bg-[#FFFFFF] p-2.5 rounded-xl shadow-lg border border-[#F5EBD0]/40 flex flex-col items-center shrink-0">
                <img
                  src={platform.qrUrl}
                  alt={`QR ${platform.name}`}
                  className="w-28 h-28 object-contain"
                />
                <span className="text-[10px] text-[#263149] font-semibold mt-1.5 uppercase tracking-wide">
                  Escanear QR
                </span>
              </div>
            </div>

            {/* Nota al pie de la tarjeta */}
            <div className="mt-6 pt-3 border-t border-[#F5EBD0]/20 flex justify-between items-center text-xs text-[#FFFFFF]/70">
              <span>Transferencia directa</span>
              <span className="font-medium text-[#F5EBD0]">Sin comisiones</span>
            </div>
          </div>
        ))}
      </div>

      {/* Versículo / Nota final de la Iglesia */}
      <div className="mt-10 text-center border-t border-[#263149]/15 pt-6">
        <p className="text-xs italic text-[#263149]/80 max-w-lg mx-auto leading-relaxed">
          "Cada uno dé como propuso en su corazón; no con tristeza, ni por necesidad, porque Dios ama al dador alegre." 
          <span className="block font-medium mt-1 not-italic text-[#22213E]">— 2 Corintios 9:7</span>
        </p>
      </div>
    </div>
  );
};