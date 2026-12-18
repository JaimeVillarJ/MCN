export const Footer = () => {
  return (
    <div>
      <footer className="bg-[#22213E] text-[#FFFFFF] border-t border-[#F5EBD0]/20">
        <div className="max-w-7xl mx-auto px-6 py-12">

          <div className="grid md:grid-cols-3 gap-10">

            {/* Información */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#F5EBD0]">
                Mision Cristiana Para Las Naciones (MCN)
              </h3>

              <p className="text-[#FFFFFF]/80 leading-relaxed">
                Un lugar para crecer en la fe, compartir en comunidad
                y experimentar el amor de Dios.
              </p>
            </div>

            {/* Enlaces */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#F5EBD0]">
                Navegación
              </h4>

              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-[#FFFFFF]/80 hover:text-[#F5EBD0] transition">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#FFFFFF]/80 hover:text-[#F5EBD0] transition">
                    Eventos
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#FFFFFF]/80 hover:text-[#F5EBD0] transition">
                    Comunidad
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#FFFFFF]/80 hover:text-[#F5EBD0] transition">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            {/* Contacto */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#F5EBD0]">
                Contáctanos
              </h4>

              <div className="space-y-3 text-[#FFFFFF]/80">
                <p>📍 Calle 7 Sur # 7A-18</p>
                <p>📞 +57 300 123 4567</p>
                <p>✉️ contacto@iglesia.com</p>
              </div>
            </div>

          </div>

          {/* Línea divisoria */}
          <div className="border-t border-[#F5EBD0]/20 mt-10 pt-6 text-center">
            <p className="text-[#F5EBD0]/80 text-sm">
              © {new Date().getFullYear()} Mision Cristiana Para Las Naciones (MCN). Todos los derechos reservados.
            </p>
          </div>

        </div>
      </footer>
    </div>
  )
}
