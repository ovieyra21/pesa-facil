import { ArrowDown, ArrowRight, Check, CircleDollarSign, Clock3, FileText, MapPin, MessageCircle, Package, Play, Scale, ShieldCheck, Store, TrendingDown, UserRound, Wallet } from "lucide-react";
import { COMPANY, WHATSAPP_NUMBER, WHATSAPP_TEXT, whatsappUrl } from "../lib/site";
import type { ReactNode } from "react";

function WhatsApp({ children = "Hablemos por WhatsApp", className = "", message = WHATSAPP_TEXT }: { children?: ReactNode; className?: string; message?: string }) {
  return <a className={`wa-button ${className}`} href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" onClick={event => {
    if (WHATSAPP_NUMBER.includes("X")) { event.preventDefault(); window.alert("Falta configurar el número de WhatsApp. Reemplaza 52XXXXXXXXXX por 52 y tu número de 10 dígitos antes de publicar."); }
  }}><MessageCircle size={20} aria-hidden="true" />{children}<ArrowRight size={17} className="button-arrow" aria-hidden="true" /></a>;
}
const benefits = [
  { icon: TrendingDown, title: "Menos merma", text: "Detecta los kilos que se pierden antes de que te cuesten más." },
  { icon: Wallet, title: "El fiado, en orden", text: "Ten claro quién te debe y cuánto falta por cobrar." },
  { icon: Scale, title: "Inventario en kilos", text: "Sabe cuánto tienes, cuánto vendiste y qué necesitas comprar." },
  { icon: CircleDollarSign, title: "Corte de caja claro", text: "Cierra el día sin hacer cuentas en una libreta." },
  { icon: FileText, title: "Facturación CFDI", text: "Factura las ventas sin volver a capturar todo." },
];
const packages = [
  { name: "Básico", subtitle: "Para poner orden desde el primer día.", items: ["Registro de ventas", "Control de inventario", "Corte de caja diario", "Capacitación inicial"] },
  { name: "Carnicería Completa", subtitle: "Para tener cada kilo bajo control.", items: ["Venta e inventario en kilos", "Control de merma y fiado", "Conexión con báscula compatible", "Facturación CFDI"], featured: true },
  { name: "Restaurante", subtitle: "Para cobrar y cerrar sin enredos.", items: ["Registro de pedidos y ventas", "Control de insumos", "Corte de caja diario", "Facturación CFDI"] },
];

function PosIllustration() {
  return <div className="pos-scene" aria-label="Vista ilustrativa del sistema de punto de venta">
    <div className="scene-caption"><span className="status-dot" /> TU NEGOCIO, EN ORDEN</div>
    <div className="pos-screen">
      <div className="screen-top"><span><Scale size={15} /> Punto de venta</span><span className="screen-demo">VISTA ILUSTRATIVA</span></div>
      <div className="screen-body"><aside><Store size={20}/><Scale size={20}/><Package size={20}/><Wallet size={20}/><FileText size={20}/></aside>
        <div className="screen-main"><div className="screen-heading"><strong>Nueva venta</strong><span>Venta por kilo</span></div><div className="mock-search">Buscar producto...</div>
          <div className="product-grid">{["Res", "Pollo", "Cerdo", "Preparados"].map((p, i) => <div className={`product product-${i}`} key={p}><Scale size={30}/><strong>{p}</strong><small>Por kilogramo</small></div>)}</div>
          <div className="sale-line"><span>Producto</span><span>Kilos</span><span>Importe</span></div><div className="sale-line"><strong>Selecciona un producto</strong><span>—</span><span>—</span></div>
          <div className="mock-total"><span>Total de la venta</span><strong>$ —</strong></div><div className="mock-charge">Cobrar venta <ArrowRight size={15}/></div>
        </div></div>
    </div><div className="screen-base"/><div className="floating-note note-kilos"><Scale size={22}/><div><strong>Cada kilo cuenta.</strong><span>Venta y pesaje juntos</span></div></div><div className="floating-note note-caja"><Check size={20}/><div><strong>Sin cuentas a mano.</strong><span>Tu corte, más sencillo</span></div></div>
    <div className="scene-bottom">MENOS LIBRETA. MÁS CONTROL.</div>
  </div>;
}

export function Landing() {
  return <>
    <a className="skip-link" href="#contenido">Ir al contenido</a>
    <header className="site-header"><div className="wrap header-inner"><a href="#" className="brand" aria-label={`${COMPANY}, inicio`}>PesaFácil<span>SISTEMAS</span></a><nav aria-label="Navegación principal"><a href="#beneficios">Qué resuelve</a><a href="#paquetes">Paquetes</a><a href="#zonas">Zonas de servicio</a></nav><WhatsApp className="header-contact">Escríbeme</WhatsApp></div></header>
    <main id="contenido">
      <section className="hero wrap"><div className="hero-copy"><div className="eyebrow"><span/> SOFTWARE LOCAL · GUANAJUATO</div><h1>Sistema de punto de venta para carnicerías, pollerías y restaurantes.<span>Controla kilos,<br/> merma y fiado.</span></h1><p>Que no se te vaya la ganancia entre la báscula, la libreta y la caja. Lleva el control de tu negocio en un solo lugar.</p><WhatsApp>Quiero controlar mi negocio</WhatsApp><div className="hero-trust"><ShieldCheck size={17}/> Atención directa, aquí en tu región.</div></div><PosIllustration/></section>
      <div className="audience-strip"><div className="wrap"><span>HECHO PARA TU DÍA A DÍA</span><span><Store size={20}/> Carnicerías</span><span><Scale size={20}/> Pollerías</span><span><CircleDollarSign size={20}/> Restaurantes</span><a href="#casos">Conoce los resultados <ArrowDown size={16}/></a></div></div>
      <section id="casos" className="section wrap"><div className="section-heading"><div><div className="eyebrow">01 / NEGOCIOS COMO EL TUYO</div><h2>El control se nota.<br/>En kilos, pesos y tiempo.</h2></div><p>Resultados de clientes de la región.<br/><small>Espacios pendientes de completar con datos reales.</small></p></div>
        <div className="cases-grid">{[{icon:TrendingDown, unit:"kilos menos de merma",text:"Menos pérdida. Más producto para vender."},{icon:Wallet,unit:"pesos recuperados de fiado",text:"Lo que estaba en la libreta, vuelve a la caja."},{icon:Clock3,unit:"horas ahorradas en corte de caja",text:"Cierra más rápido. Vuelve antes a casa."}].map(c=><article className="case-card" key={c.unit}><c.icon size={25}/><div className="case-number"><mark>[CIFRA]</mark></div><h3>{c.unit}</h3><p>{c.text}</p><div className="case-business"><strong>[NOMBRE DEL NEGOCIO]</strong><span><MapPin size={13}/>[CIUDAD]</span></div></article>)}</div>
      </section>
      <section id="beneficios" className="benefits-section"><div className="wrap section"><div className="section-heading"><div><div className="eyebrow">02 / MENOS PROBLEMAS, MÁS CONTROL</div><h2>Deja la libreta.<br/>No dejes tu ganancia.</h2></div><p>Lo que necesitas para trabajar tranquilo.<br/>Sin complicarte el día.</p></div><div className="benefits-grid">{benefits.map(b=><article className="benefit-card" key={b.title}><b.icon size={28}/><h3>{b.title}</h3><p>{b.text}</p></article>)}</div></div></section>
      <section id="paquetes" className="section wrap"><div className="section-heading"><div><div className="eyebrow">03 / ELIGE LO QUE NECESITAS</div><h2>Desde $3,900<span className="currency-label"> MXN</span></h2></div><p>Cuéntame cómo trabajas.<br/>Te recomiendo el paquete que te conviene.</p></div><div className="packages-grid">{packages.map(p=><article className={`package-card ${p.featured ? "featured" : ""}`} key={p.name}>{p.featured&&<div className="package-ribbon">PARA TU CARNICERÍA</div>}<h3>{p.name}</h3><p>{p.subtitle}</p><ul>{p.items.map(item=><li key={item}><Check size={17}/>{item}</li>)}</ul><WhatsApp className={p.featured?"":"wa-outline"} message={`${WHATSAPP_TEXT} Me interesa el paquete ${p.name}.`}>Consultar {p.name}</WhatsApp></article>)}</div><p className="price-note">Precio inicial. El total depende del paquete y de lo que necesite tu negocio. Equipo y timbres CFDI: confirmar al cotizar.</p></section>
      <section id="demo" className="demo-section"><div className="wrap demo-grid"><div><div className="eyebrow">04 / MÍRALO EN ACCIÓN</div><h2>Una venta.<br/>Un minuto.<br/>Así de claro.</h2><p>Mira cómo se pesa un producto, se cobra la venta y se revisa el corte de caja.</p><div className="video-duration"><Clock3 size={17}/> Demo de 60 segundos</div></div><div className="video-frame"><video controls preload="none" playsInline aria-label="Video demo de 60 segundos"><p>Tu navegador no admite video. Solicita la demostración por WhatsApp.</p></video><div className="video-placeholder"><div className="play-circle"><Play size={26} fill="currentColor"/></div><strong>Aquí va tu demostración</strong><span>[VIDEO_DEMO_URL]</span><small>Video real grabado con celular · Pendiente</small></div></div></div></section>
      <section id="zonas" className="section wrap service-section"><div><div className="eyebrow">05 / CERCA DE TU NEGOCIO</div><h2>Atención local.<br/>De verdad.</h2><p>Servicio en tu región. Escríbeme y platicamos sobre tu negocio.</p></div><div className="towns">{["Acámbaro","Salvatierra","Yuriria","Jerécuaro","Celaya"].map(t=><span key={t}><MapPin size={20}/>{t}<Check size={17}/></span>)}</div></section>
      <section id="quien-soy" className="about-section"><div className="wrap about-inner"><div className="photo-placeholder"><UserRound size={54}/><span>[FOTO]</span></div><div><div className="eyebrow">06 / TRATO DIRECTO, SIN VUELTAS</div><h2>Soy [NOMBRE].<br/>Hablemos de tu negocio.</h2><p>Soy [NOMBRE] y desarrollo sistemas para negocios de la región.<br/>Te ayudo a llevar tus ventas, kilos y cuentas en orden.<br/>Te explico cómo usar el sistema, sin palabras complicadas.<br/>Cuando me escribes, hablas directamente conmigo.</p></div><WhatsApp>Platiquemos</WhatsApp></div></section>
    </main><footer className="site-footer"><div className="wrap footer-main"><div><strong>{COMPANY}</strong><p>Tu negocio en orden. Tu ganancia bajo control.</p></div><WhatsApp>Escríbeme por WhatsApp</WhatsApp></div><div className="wrap footer-bottom"><span>Punto de venta y pesaje · Guanajuato, México</span><span>Carnicerías · Pollerías · Restaurantes</span></div></footer>
    <WhatsApp className="floating-whatsapp">WhatsApp</WhatsApp>
  </>;
}
