import { describe, expect, it } from "vitest";
import { whatsappUrl, WHATSAPP_NUMBER } from "../lib/site";

describe("WhatsApp contact", () => {
  it("uses wa.me and a Spanish message mentioning punto de venta para carnicería", () => {
    const url = new URL(whatsappUrl());
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe(`/${WHATSAPP_NUMBER}`);
    expect(url.searchParams.get("text")).toBe("Hola, quiero información del sistema de punto de venta para carnicería.");
  });
  it("keeps the chosen package in its message", () => {
    const text = "Hola, quiero información del sistema de punto de venta para carnicería. Me interesa el paquete Carnicería Completa.";
    expect(new URL(whatsappUrl(text)).searchParams.get("text")).toBe(text);
  });
});
