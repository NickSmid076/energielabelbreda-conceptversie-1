import { createItem, readItem, readItems, updateItem } from "@directus/sdk";
import { getDirectus } from "./client";
import type { Order, OrderStatus } from "./schema";
import type { CartItem } from "@/types/cart";

export interface CreateOrderInput {
  businessId: string;
  orderNumber: string;
  naam: string;
  email: string;
  telefoon: string;
  postcode: string;
  huisnummer: string;
  items: CartItem[];
  bedrag: number;
  betaalmethode: Order["betaalmethode"];
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  return getDirectus().request(
    createItem("orders", {
      business: input.businessId,
      order_number: input.orderNumber,
      klant_naam: input.naam,
      klant_email: input.email,
      klant_telefoon: input.telefoon,
      postcode: input.postcode,
      huisnummer: input.huisnummer,
      items: input.items,
      bedrag: input.bedrag,
      betaalmethode: input.betaalmethode,
      mollie_payment_id: null,
      status: "nieuw",
    })
  );
}

export async function updateOrderMolliePaymentId(
  orderId: string,
  molliePaymentId: string
): Promise<void> {
  await getDirectus().request(updateItem("orders", orderId, { mollie_payment_id: molliePaymentId }));
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<void> {
  await getDirectus().request(updateItem("orders", orderId, { status }));
}

export async function getOrderById(orderId: string): Promise<Order> {
  return getDirectus().request(readItem("orders", orderId));
}

export async function findOrderByMolliePaymentId(
  molliePaymentId: string
): Promise<Order | undefined> {
  const orders = await getDirectus().request(
    readItems("orders", {
      filter: { mollie_payment_id: { _eq: molliePaymentId } },
      limit: 1,
    })
  );
  return orders[0];
}
