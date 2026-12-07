import { renderToStaticMarkup } from "react-dom/server";
import { Landing } from "../src/components/landing";
import { COMPANY, WHATSAPP_NUMBER } from "../src/lib/site";

const css = await Bun.file("src/styles.css").text();
const root = css.match(/:root\s*\{([\s\S]*?)\n\}/)?.[1];
if (!root) throw new Error("Missing design tokens");
const landingCss = css.split("/* Shared landing styles are also embedded in the standalone HTML export. */")[1];
if (!landingCss) throw new Error("Missing landing styles");
const styles = `:root{${root}\n--font-display:"Archivo Black",Impact,sans-serif;--font-sans:"Archivo",system-ui,sans-serif;}body{background:var(--background);color:var(--foreground);font-family:var(--font-sans)}${landingCss}`;
const html = `<!DOCTYPE html>
<!-- REEMPLAZAR ANTES DE PUBLICAR:
  PesaFácil Sistemas / PesaFácil: nombre provisional de la empresa.
  ${WHATSAPP_NUMBER}: 52 + número real de 10 dígitos (sin + ni espacios).
  [NOMBRE DEL NEGOCIO], [CIUDAD], [CIFRA]: tres casos con resultados reales verificados.
  [NOMBRE]: nombre del propietario.
  [FOTO]: sustituir .photo-placeholder por <img src="URL_REAL" alt="Foto de NOMBRE" width="135" height="135" loading="lazy" style="border-radius:50%;object-fit:cover">.
  [VIDEO_DEMO_URL]: añadir src="URL_REAL" al video; eliminar .video-placeholder cuando exista video.
  Confirmar los incluidos de los paquetes; son una propuesta, no un catálogo confirmado.
-->
<html lang="es-MX"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${COMPANY} | Punto de venta en Acámbaro</title><meta name="description" content="Controla kilos, merma y fiado en tu carnicería, pollería o restaurante. Desde $3,900. Atención en Acámbaro, Salvatierra, Yuriria, Jerécuaro y Celaya."><meta property="og:title" content="${COMPANY} | Tu negocio en orden"><meta property="og:description" content="Punto de venta y pesaje para negocios de Guanajuato. Hablemos por WhatsApp."><meta property="og:type" content="website"><meta name="twitter:card" content="summary"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;600;800&display=swap" rel="stylesheet"><style>${styles}</style></head><body>${renderToStaticMarkup(<Landing/>)}<script>
// Reemplaza todas las apariciones de ${WHATSAPP_NUMBER} por tu WhatsApp real.
document.querySelectorAll('.wa-button').forEach(function(link){
  link.addEventListener('click',function(event){
    if(link.href.includes('XXXXXXXXXX')){
      event.preventDefault();
      alert('Falta configurar el número de WhatsApp. Reemplaza 52XXXXXXXXXX por 52 y tu número de 10 dígitos antes de publicar.');
    }
  });
});
</script></body></html>`;
await Bun.write("/tmp/site-export/index.html", html);
console.log(`HTML autónomo: ${new TextEncoder().encode(html).length} bytes`);
