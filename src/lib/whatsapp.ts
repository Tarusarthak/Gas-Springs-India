const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';

export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function getProductQuoteMessage(productName: string, sku: string): string {
  return `Hello Gas Springs India,\n\nI'm interested in getting a quote for:\n\n*Product:* ${productName}\n*SKU:* ${sku}\n\nPlease provide pricing and availability.\n\nThank you.`;
}

export function getCalculatorQuoteMessage(
  force: number,
  weight: number,
  length: number,
  productName?: string
): string {
  const base = `Hello Gas Springs India,\n\nI've used your calculator and need a gas spring with:\n\n*Required Force:* ${force.toFixed(1)} N\n*Load Weight:* ${weight} kg\n*Stroke Length:* ${length} mm`;
  const product = productName ? `\n*Recommended Product:* ${productName}` : '';
  return `${base}${product}\n\nPlease provide a quote.\n\nThank you.`;
}
