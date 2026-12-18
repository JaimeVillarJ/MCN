import React, { useEffect, useState } from 'react';

interface YouTubeVideo {
  id: {
    videoId: string;
  };
  snippet: {
    title: string;
    description: string;
    thumbnails: {
      medium: {
        url: string;
      };
    };
  };
}

export const Contenido: React.FC = () => {
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const API_KEY = import.meta.env.VITE_API_KEY;
  const CHANNEL_ID = import.meta.env.VITE_CHANNEL_ID;

  useEffect(() => {
    const fetchChannelVideos = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=15&type=video`
        );

        if (!response.ok) {
          throw new Error('No se pudieron cargar los videos de YouTube.');
        }

        const data = await response.json();
        setVideos(data.items || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado');
      } finally {
        setLoading(false);
      }
    };

    // Validamos simplemente que las variables existan y no estén vacías
    if (API_KEY && CHANNEL_ID) {
      fetchChannelVideos();
    } else {
      setLoading(false);
    }
  }, [API_KEY, CHANNEL_ID]);

  // 1. Estado de Carga (Skeletons ordenados en 3 columnas)
  if (loading) {
    return (
      <div className="max-w-6xl mx-auto my-12 p-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-[#FFFFFF] rounded-2xl p-3 animate-pulse border border-[#F5EBD0]/40">
              <div className="bg-[#F5EBD0]/50 aspect-video rounded-xl w-full mb-3" />
              <div className="h-4 bg-[#263149]/20 rounded w-3/4 mb-2" />
              <div className="h-3 bg-[#263149]/15 rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Si las variables no existen en el .env, avisamos de forma clara
  if (error || !API_KEY || !CHANNEL_ID) {
    return (
      <div className="max-w-md mx-auto my-12 p-6 bg-[#22213E] border border-[#F5EBD0]/40 rounded-2xl text-center shadow-lg">
        <p className="text-sm font-medium text-[#F5EBD0]">
          {error || 'Faltan las variables de entorno. Verifica tu archivo .env en la raíz.'}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto my-12 p-4">
      {/* Encabezado */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-[#FFFFFF] mt-3 tracking-tight">
          CLINICA ESPIRITUAL PARA EL ALMA
        </h2>
        <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-[#F5EBD0]" />
        <p className="text-[#F5EBD0]/85 mt-3 text-sm">
          Explora los contenidos más recientes transmitidos en nuestra plataforma.
        </p>
      </div>

      {/* Grid de Videos - Ajustado estrictamente a máximo 3 columnas */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <a
            key={video.id.videoId}
            href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#FFFFFF] rounded-2xl p-3 border border-[#F5EBD0]/40 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Miniatura */}
              <div className="relative aspect-video rounded-xl overflow-hidden bg-[#22213E]/10 mb-3">
                <img
                  src={video.snippet.thumbnails.medium.url}
                  alt={video.snippet.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#22213E]/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-[#F5EBD0] p-2 rounded-full shadow-md text-[#22213E]">
                    <svg className="w-4 h-4 fill-current ml-0.5" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Título */}
              <h4 className="font-bold text-[#22213E] text-sm line-clamp-2 group-hover:text-[#263149] transition-colors leading-tight">
                {video.snippet.title}
              </h4>
            </div>

            {/* Descripción sutil */}
            <p className="text-[11px] text-[#263149]/70 mt-3 line-clamp-1 border-t border-[#F5EBD0]/60 pt-2">
              {video.snippet.description || 'Ver en YouTube'}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
};