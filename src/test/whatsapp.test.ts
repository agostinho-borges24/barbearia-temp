import { describe, expect, it } from "vitest";
import { config } from "../config";
import { formatPrice, whatsappLink } from "../lib/whatsapp";

describe("whatsapp", () => {
  it("inclui o serviço na mensagem codificada", () => {
    const url = whatsappLink(config.whatsappServiceMessage("Corte clássico"));
    expect(url).toBe(
      `https://wa.me/${config.whatsapp}?text=${encodeURIComponent("Olá! Quero marcar: Corte clássico (Barbearia Real).")}`,
    );
  });
  it("formata kwanzas", () => {
    expect(formatPrice(3000)).toBe("3.000 Kz");
  });
});
