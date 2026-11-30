import { formatARS } from './pricing';
import type { Order, PaymentMethod } from './types';

const PAYMENT_LABEL: Record<PaymentMethod, string> = {
  transfer: 'Transferencia',
  cash: 'Efectivo',
};

/**
 * Spanish (es-AR) order summary for the customer to send to AmiKit.
 * Mentions that shipping is agreed in the chat; never promises installments.
 */
export function buildWhatsAppMessage(order: Order): string {
  const lines: string[] = [`¡Hola AmiKit! Quiero hacer este pedido (código ${order.code}).`, ''];

  lines.push(order.kind === 'kit' ? `Kit: ${order.kitName ?? 'Kit armado'}` : 'Kit armado por mí');
  for (const item of order.items) {
    lines.push(`- ${item.quantity} x ${item.productName}`);
  }
  lines.push('', `Total: ${formatARS(order.total)}`, '');

  lines.push(`Nombre: ${order.customerName}`);
  lines.push(
    order.fulfillment === 'delivery'
      ? `Entrega: envío a ${order.address ?? ''} (envío a coordinar por este chat)`
      : 'Entrega: Retiro en Posadas',
  );
  lines.push(`Pago: ${PAYMENT_LABEL[order.paymentMethod]}`);
  if (order.dedication) lines.push(`Dedicatoria: ${order.dedication}`);

  return lines.join('\n');
}

/** wa.me deep link. Keeps digits only in the phone number. */
export function whatsappUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
