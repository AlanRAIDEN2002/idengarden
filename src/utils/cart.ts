import type { BalconyGarden, CartItem, Product } from '../types/store';
import { formatINR, isProductVisible, shouldShowProductPrice } from './catalog';

export interface ResolvedCartLine {
  productId: string;
  slug: string;
  name: string;
  image: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export function getUnitPrice(product: Product, variantId: string): number {
  const variant = product.variants.find((v) => v.id === variantId);
  return Math.max(0, product.price + (variant ? variant.priceDelta : 0));
}

export function getBalconyPackageUnitPrice(
  garden: Pick<BalconyGarden, 'startingPrice' | 'packageOptions'>,
  packageOptionId: string
): number {
  const option = garden.packageOptions.find((v) => v.id === packageOptionId);
  return Math.max(0, garden.startingPrice + (option ? option.priceDelta : 0));
}

export function resolveCartLines(
  items: CartItem[],
  products: Product[],
  balconyGardens: BalconyGarden[] = []
): ResolvedCartLine[] {
  const resolved: ResolvedCartLine[] = [];
  for (const item of items) {
    if (item.quantity <= 0) continue;

    const product = products.find((p) => p.id === item.productId);
    if (product) {
      if (!isProductVisible(product) || !shouldShowProductPrice(product)) continue;
      const unitPrice = getUnitPrice(product, item.variantId);
      resolved.push({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.image,
        variantId: item.variantId,
        variantLabel: item.variantLabel,
        unitPrice,
        quantity: item.quantity,
        lineTotal: unitPrice * item.quantity,
      });
      continue;
    }

    const garden = balconyGardens.find((g) => g.id === item.productId);
    if (garden) {
      const unitPrice = getBalconyPackageUnitPrice(garden, item.variantId);
      resolved.push({
        productId: garden.id,
        slug: garden.slug,
        name: garden.name,
        image: garden.mainImage,
        variantId: item.variantId,
        variantLabel: item.variantLabel,
        unitPrice,
        quantity: item.quantity,
        lineTotal: unitPrice * item.quantity,
      });
    }
  }
  return resolved;
}

export function calculateCartSubtotal(lines: ResolvedCartLine[]): number {
  return lines.reduce((sum, line) => sum + line.lineTotal, 0);
}

export function calculateCartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + Math.max(0, item.quantity), 0);
}

export function addOrIncrementCartItem(
  items: CartItem[],
  product: Product,
  variantId?: string,
  quantity = 1
): CartItem[] {
  const chosenVariant =
    product.variants.find((v) => v.id === variantId) ??
    product.variants[0] ?? { id: 'default', label: 'Standard', priceDelta: 0 };

  const existingIndex = items.findIndex(
    (item) => item.productId === product.id && item.variantId === chosenVariant.id
  );

  if (existingIndex >= 0) {
    return items.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: item.quantity + Math.max(1, quantity) }
        : item
    );
  }

  return [
    ...items,
    {
      productId: product.id,
      variantId: chosenVariant.id,
      variantLabel: chosenVariant.label,
      quantity: Math.max(1, quantity),
    },
  ];
}

export function addOrIncrementBalconyCartItem(
  items: CartItem[],
  garden: BalconyGarden,
  packageOptionId?: string,
  quantity = 1
): CartItem[] {
  const chosenOption =
    garden.packageOptions.find((v) => v.id === packageOptionId) ??
    garden.packageOptions[0] ?? { id: 'pkg-standard', label: 'Complete Garden Package', priceDelta: 0 };

  const existingIndex = items.findIndex(
    (item) => item.productId === garden.id && item.variantId === chosenOption.id
  );

  if (existingIndex >= 0) {
    return items.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: item.quantity + Math.max(1, quantity) }
        : item
    );
  }

  return [
    ...items,
    {
      productId: garden.id,
      variantId: chosenOption.id,
      variantLabel: chosenOption.label,
      quantity: Math.max(1, quantity),
    },
  ];
}

export function updateCartItemQuantity(
  items: CartItem[],
  productId: string,
  variantId: string,
  nextQuantity: number
): CartItem[] {
  if (nextQuantity <= 0) {
    return items.filter(
      (item) => !(item.productId === productId && item.variantId === variantId)
    );
  }
  return items.map((item) =>
    item.productId === productId && item.variantId === variantId
      ? { ...item, quantity: nextQuantity }
      : item
  );
}

export function buildWhatsAppOrderMessage(params: {
  orderNumber: string;
  customerName: string;
  phone: string;
  locality: string;
  address: string;
  notes?: string;
  lines: ResolvedCartLine[];
  subtotal: number;
}): string {
  const itemLines = params.lines
    .map(
      (line, index) =>
        `${index + 1}. ${line.name} (${line.variantLabel}) × ${line.quantity} — ${formatINR(line.lineTotal)}`
    )
    .join('\n');

  const sections = [
    `Hello IDEN,`,
    `I would like to confirm my order (${params.orderNumber}):`,
    '',
    itemLines,
    '',
    `Order Total: ${formatINR(params.subtotal)}`,
    `Name: ${params.customerName}`,
    `Phone: ${params.phone}`,
    `Locality: ${params.locality}`,
    `Address: ${params.address}`,
  ];

  if (params.notes && params.notes.trim()) {
    sections.push(`Notes: ${params.notes.trim()}`);
  }

  return sections.join('\n');
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
