import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "../components/landing";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "PesaFácil Sistemas | Punto de venta en Acámbaro" },
    { name: "description", content: "Controla kilos, merma y fiado en tu carnicería, pollería o restaurante. Paquetes desde $3,900. Servicio en Acámbaro, Salvatierra, Yuriria, Jerécuaro y Celaya." },
    { property: "og:title", content: "PesaFácil Sistemas | Tu negocio en orden" },
    { property: "og:description", content: "Punto de venta y pesaje para carnicerías, pollerías y restaurantes de Guanajuato. Escríbenos por WhatsApp." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Landing,
});
