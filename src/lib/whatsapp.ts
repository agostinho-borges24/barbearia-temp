import { config } from "../config";

export function whatsappLink(message: string = config.whatsappDefaultMessage): string {
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(value: number): string {
  return `${new Intl.NumberFormat("pt-AO").format(value).replace(/\s/g, ".")} ${config.currency}`;
}
