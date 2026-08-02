import { z } from "zod";

export const cartItemSchema = z.object({
  id: z.string(),
  serviceSlug: z.string(),
  serviceName: z.string(),
  housingType: z.string(),
  housingTypeName: z.string(),
  spoed: z.boolean(),
  price: z.number().positive(),
});
export type CartItem = z.infer<typeof cartItemSchema>;
