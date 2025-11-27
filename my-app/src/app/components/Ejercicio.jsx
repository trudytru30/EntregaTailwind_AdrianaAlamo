export default function Ejercicio() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Header / Navegación (10 puntos) */}
      <header className="bg-white border-b border-slate-200 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-semibold text-slate-800">TechStore</div>
          
          {/* Icono hamburguesa - visible en móvil, oculto en tablet/desktop */}
          <button className="md:hidden text-2xl text-slate-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
          
          {/* Links - ocultos en móvil, visibles en tablet/desktop */}
          <nav className="hidden md:flex gap-8 items-center">
            <a href="#" className="text-slate-600 hover:text-sky-500 transition-colors">Inicio</a>
            <a href="#" className="text-slate-600 hover:text-sky-500 transition-colors">Productos</a>
            <a href="#" className="text-slate-600 hover:text-sky-500 transition-colors">Ofertas</a>
            <a href="#" className="text-slate-600 hover:text-sky-500 transition-colors">Contacto</a>
          </nav>
        </div>
      </header>

      {/* 2. Sección Hero (15 puntos) */}
      <section className="max-w-7xl mx-auto p-4 md:p-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Imagen - aparece arriba en móvil (order-1), derecha en desktop (order-2) */}
          <div className="order-1 md:order-2 bg-gradient-to-br from-sky-100 to-blue-200 h-80 md:h-96 rounded-2xl"></div>
          
          {/* Texto - aparece abajo en móvil (order-2), izquierda en desktop (order-1) */}
          <div className="order-2 md:order-1 space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-slate-900 leading-tight">
              Tecnología de Última Generación
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Descubre los mejores productos tech al mejor precio. Calidad y elegancia en cada detalle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-sky-500 text-white px-8 py-3 rounded-lg hover:bg-sky-600 transition-colors">
                Comprar Ahora
              </button>
              <button className="bg-white text-slate-700 px-8 py-3 rounded-lg border border-slate-300 hover:border-sky-500 hover:text-sky-600 transition-colors">
                Ver Catálogo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sección de Características (15 puntos) */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-light text-slate-900 text-center mb-12">
            ¿Por Qué Elegirnos?
          </h2>
          
          {/* Grid: 1 col móvil, 2 cols tablet, 4 cols desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="bg-slate-50 p-8 rounded-xl hover:shadow-lg transition-all">
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <img src="https://cdn-icons-png.flaticon.com/512/2769/2769339.png" alt="Envío" className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-medium mb-3 text-slate-800">Envío Gratis</h3>
              <p className="text-slate-600 leading-relaxed">En pedidos mayores a 50€</p>
            </div>
            
            <div className="bg-slate-50 p-8 rounded-xl hover:shadow-lg transition-all">
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <img src="https://cdn-icons-png.flaticon.com/512/3064/3064197.png" alt="Pago Seguro" className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-medium mb-3 text-slate-800">Pago Seguro</h3>
              <p className="text-slate-600 leading-relaxed">Protección total garantizada</p>
            </div>
            
            <div className="bg-slate-50 p-8 rounded-xl hover:shadow-lg transition-all">
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <img src="https://cdn-icons-png.flaticon.com/512/1792/1792931.png" alt="Garantía" className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-medium mb-3 text-slate-800">Garantía 2 Años</h3>
              <p className="text-slate-600 leading-relaxed">Cobertura oficial completa</p>
            </div>
            
            <div className="bg-slate-50 p-8 rounded-xl hover:shadow-lg transition-all">
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <img src="https://cdn-icons-png.flaticon.com/512/2706/2706950.png" alt="Soporte" className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-medium mb-3 text-slate-800">Soporte 24/7</h3>
              <p className="text-slate-600 leading-relaxed">Atención siempre disponible</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Galería de Productos (20 puntos) */}
      <section className="max-w-7xl mx-auto p-4 md:p-8 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-light text-slate-900 text-center mb-12">
          Productos Destacados
        </h2>
        
        {/* Grid: 1 col móvil, 2 cols tablet, 3 cols laptop, 4 cols desktop XL */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Producto 1 - DESTACADO col-span-2 en desktop */}
          <div className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-lg transition-all first:col-span-1 first:sm:col-span-2">
            <div className="bg-gradient-to-br from-slate-100 to-sky-100 h-64 flex items-center justify-center p-8">
              <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400" alt="MacBook Pro" className="w-full h-full object-contain" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium text-slate-800 mb-2">MacBook Pro M3</h3>
              <p className="text-slate-600 text-sm mb-4">Potencia profesional</p>
              <p className="text-3xl font-light text-slate-900 mb-4">2.499€</p>
              <button className="w-full bg-sky-500 text-white py-3 rounded-lg hover:bg-sky-600 transition-colors">
                Añadir al carrito
              </button>
            </div>
          </div>

          {/* Producto 2 */}
          <div className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-lg transition-all">
            <div className="bg-gradient-to-br from-cyan-50 to-sky-100 h-48 flex items-center justify-center p-6">
              <img src="https://images.unsplash.com/photo-1592286927505-4cc4e81b8b53?w=300" alt="iPhone" className="w-full h-full object-contain" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium text-slate-800 mb-2">iPhone 15 Pro</h3>
              <p className="text-slate-600 text-sm mb-4">Titanio y elegancia</p>
              <p className="text-3xl font-light text-slate-900 mb-4">1.199€</p>
              <button className="w-full bg-sky-500 text-white py-3 rounded-lg hover:bg-sky-600 transition-colors">
                Añadir al carrito
              </button>
            </div>
          </div>

          {/* Producto 3 */}
          <div className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-lg transition-all">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 h-48 flex items-center justify-center p-6">
              <img src="https://images.unsplash.com/photo-1545127398-14699f92334b?w=300" alt="AirPods" className="w-full h-full object-contain" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium text-slate-800 mb-2">AirPods Max</h3>
              <p className="text-slate-600 text-sm mb-4">Sonido premium</p>
              <p className="text-3xl font-light text-slate-900 mb-4">579€</p>
              <button className="w-full bg-sky-500 text-white py-3 rounded-lg hover:bg-sky-600 transition-colors">
                Añadir al carrito
              </button>
            </div>
          </div>

          {/* Producto 4 */}
          <div className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-lg transition-all">
            <div className="bg-gradient-to-br from-sky-50 to-cyan-100 h-48 flex items-center justify-center p-6">
              <img src="https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=300" alt="Apple Watch" className="w-full h-full object-contain" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium text-slate-800 mb-2">Apple Watch Ultra</h3>
              <p className="text-slate-600 text-sm mb-4">Para aventureros</p>
              <p className="text-3xl font-light text-slate-900 mb-4">899€</p>
              <button className="w-full bg-sky-500 text-white py-3 rounded-lg hover:bg-sky-600 transition-colors">
                Añadir al carrito
              </button>
            </div>
          </div>

          {/* Producto 5 */}
          <div className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-lg transition-all">
            <div className="bg-gradient-to-br from-slate-50 to-blue-100 h-48 flex items-center justify-center p-6">
              <img src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300" alt="iMac" className="w-full h-full object-contain" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium text-slate-800 mb-2">iMac 24"</h3>
              <p className="text-slate-600 text-sm mb-4">Todo en uno</p>
              <p className="text-3xl font-light text-slate-900 mb-4">1.499€</p>
              <button className="w-full bg-sky-500 text-white py-3 rounded-lg hover:bg-sky-600 transition-colors">
                Añadir al carrito
              </button>
            </div>
          </div>

          {/* Producto 6 */}
          <div className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-lg transition-all">
            <div className="bg-gradient-to-br from-cyan-50 to-blue-100 h-48 flex items-center justify-center p-6">
              <img src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300" alt="Cámara" className="w-full h-full object-contain" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium text-slate-800 mb-2">Canon EOS R6</h3>
              <p className="text-slate-600 text-sm mb-4">Fotografía profesional</p>
              <p className="text-3xl font-light text-slate-900 mb-4">2.799€</p>
              <button className="w-full bg-sky-500 text-white py-3 rounded-lg hover:bg-sky-600 transition-colors">
                Añadir al carrito
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Sección de Estadísticas / Dashboard (20 puntos) */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-light text-slate-900 text-center mb-12">
            Nuestra Tienda en Números
          </h2>
          
          {/* Grid: 1 col móvil, 2 cols tablet, 4 cols desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Métrica DESTACADA - ocupa 2 columnas en tablet y desktop */}
            <div className="bg-gradient-to-br from-sky-400 to-blue-500 text-white p-8 rounded-xl md:col-span-2">
              <h3 className="text-sm uppercase tracking-wider opacity-90 mb-2">Clientes Satisfechos</h3>
              <p className="text-5xl font-light mb-2">50.000+</p>
              <p className="text-sm opacity-90">+12% este mes</p>
            </div>

            {/* Métrica 2 */}
            <div className="bg-slate-100 p-8 rounded-xl border border-slate-200">
              <h3 className="text-sm uppercase tracking-wider text-slate-600 mb-2">Productos</h3>
              <p className="text-5xl font-light text-slate-900 mb-2">2.500+</p>
              <p className="text-sm text-slate-600">+8%</p>
            </div>

            {/* Métrica 3 */}
            <div className="bg-slate-100 p-8 rounded-xl border border-slate-200">
              <h3 className="text-sm uppercase tracking-wider text-slate-600 mb-2">Envíos Diarios</h3>
              <p className="text-5xl font-light text-slate-900 mb-2">1.200</p>
              <p className="text-sm text-slate-600">+15%</p>
            </div>

            {/* Métrica 4 */}
            <div className="bg-slate-100 p-8 rounded-xl border border-slate-200">
              <h3 className="text-sm uppercase tracking-wider text-slate-600 mb-2">Valoración</h3>
              <p className="text-5xl font-light text-slate-900 mb-2">4.9/5</p>
              <p className="text-sm text-slate-600">Excelente</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sección de Testimonios (10 puntos) */}
      <section className="max-w-7xl mx-auto p-4 md:p-8 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-light text-slate-900 text-center mb-12">
          Lo Que Dicen Nuestros Clientes
        </h2>
        
        {/* Grid: 1 col móvil, 3 cols desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Testimonio 1 */}
          <div className="bg-white p-8 rounded-xl border border-slate-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sky-200 to-blue-300"></div>
              <div>
                <h4 className="font-medium text-slate-900">María García</h4>
                <div className="flex gap-1 text-amber-400 text-sm mt-1">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed">
              "Excelente servicio y productos de calidad. Mi MacBook llegó perfectamente empaquetado y en tiempo récord."
            </p>
          </div>

          {/* Testimonio 2 */}
          <div className="bg-white p-8 rounded-xl border border-slate-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-200 to-sky-300"></div>
              <div>
                <h4 className="font-medium text-slate-900">Juan Rodríguez</h4>
                <div className="flex gap-1 text-amber-400 text-sm mt-1">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed">
              "La mejor tienda online que he encontrado. Precios competitivos y una atención al cliente excepcional."
            </p>
          </div>

          {/* Testimonio 3 */}
          <div className="bg-white p-8 rounded-xl border border-slate-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-200 to-indigo-300"></div>
              <div>
                <h4 className="font-medium text-slate-900">Laura Sánchez</h4>
                <div className="flex gap-1 text-amber-400 text-sm mt-1">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed">
              "Compré un iPhone y quedé encantada con todo el proceso. Entrega rápida y producto en perfecto estado."
            </p>
          </div>
        </div>
      </section>

      {/* 7. Footer (10 puntos) */}
      <footer className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          {/* Grid: 1 col móvil, 3 cols tablet */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Sección 1: Información de la empresa */}
            <div>
              <h3 className="text-xl font-semibold mb-4">TechStore</h3>
              <p className="text-slate-400 leading-relaxed">
                Tu tienda de tecnología de confianza desde 2014. Calidad y elegancia en cada producto.
              </p>
            </div>

            {/* Sección 2: Enlaces rápidos */}
            <div>
              <h4 className="text-lg font-medium mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Sobre Nosotros</a></li>
                <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Productos</a></li>
                <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Ofertas</a></li>
                <li><a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">Contacto</a></li>
              </ul>
            </div>

            {/* Sección 3: Newsletter/Suscripción */}
            <div>
              <h4 className="text-lg font-medium mb-4">Newsletter</h4>
              <p className="text-slate-400 mb-4">Suscríbete para recibir las mejores ofertas</p>
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="tu@email.com" 
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <button className="w-full bg-sky-500 px-4 py-3 rounded-lg hover:bg-sky-600 transition-colors">
                  Suscribir
                </button>
              </div>
            </div>
          </div>

          {/* Copyright - col-span-full para ocupar todo el ancho */}
          <div className="border-t border-slate-800 pt-8 text-center text-slate-500">
            <p>© 2024 TechStore. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}