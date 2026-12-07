export const COMPANY = "PesaFácil Sistemas";
export const WHATSAPP_NUMBER = "52XXXXXXXXXX";
export const WHATSAPP_TEXT =
  "Hola, quiero información del sistema de punto de venta para carnicería.";
export const whatsappUrl = (text: string = WHATSAPP_TEXT) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
