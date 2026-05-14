import { z } from "zod";

// ── Auth ──────────────────────────────────────────────────────────────────────
export const RegisterBody = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
});

export const LoginBody = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

// ── Products ──────────────────────────────────────────────────────────────────
export const CreateProductBody = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  price: z.number().positive(),
  originalPrice: z.number().positive().optional(),
  currency: z.string().default("RUB"),
  duration: z.string().min(1),
  category: z.string().min(1),
  imageUrl: z.string().url().optional(),
  badge: z.string().optional(),
  stock: z.number().int().nonnegative().default(999),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
});

export const UpdateProductBody = CreateProductBody.partial();

export const UpdateProductParams = z.object({
  id: z.coerce.number().int().positive(),
});

// ── Orders ────────────────────────────────────────────────────────────────────
export const CreateOrderBody = z.object({
  productId: z.number().int().positive(),
  currency: z.string().optional(),
  promoCode: z.string().optional(),
});

// ── Reviews ───────────────────────────────────────────────────────────────────
export const CreateReviewBody = z.object({
  productId: z.number().int().positive(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().optional(),
});

export const CreateReviewParams = z.object({
  id: z.coerce.number().int().positive(),
});

// ── Promo Codes ───────────────────────────────────────────────────────────────
export const ValidatePromoBody = z.object({
  code: z.string().min(1),
  productId: z.number().int().positive().optional(),
});

export const CreatePromoBody = z.object({
  code: z.string().min(1),
  discountType: z.enum(["percent", "fixed"]),
  discountValue: z.number().positive(),
  maxUses: z.number().int().positive().optional(),
  expiresAt: z.string().datetime().optional(),
  isActive: z.boolean().default(true),
});

export const DeletePromoParams = z.object({
  id: z.coerce.number().int().positive(),
});

// ── Currencies ────────────────────────────────────────────────────────────────
export const CreateCurrencyBody = z.object({
  code: z.string().min(1).max(10),
  name: z.string().min(1),
  symbol: z.string().min(1),
  rate: z.number().positive(),
  isActive: z.boolean().default(true),
});

export const UpdateCurrencyBody = CreateCurrencyBody.partial();

export const UpdateCurrencyParams = z.object({
  id: z.coerce.number().int().positive(),
});

// ── Settings ──────────────────────────────────────────────────────────────────
export const UpdateSettingsBody = z.object({
  siteName: z.string().optional(),
  supportEmail: z.string().email().optional(),
  supportTelegram: z.string().optional(),
  bannerText: z.string().optional(),
  bannerEnabled: z.boolean().optional(),
  maintenanceMode: z.boolean().optional(),
});

// ── User / Profile ────────────────────────────────────────────────────────────
export const UpdateProfileBody = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
});

// ── Admin ─────────────────────────────────────────────────────────────────────
export const UpdateAdminUserBody = z.object({
  name: z.string().optional(),
  email: z.string().email().optional(),
  role: z.enum(["user", "admin"]).optional(),
  isBlocked: z.boolean().optional(),
});

export const UpdateAdminUserParams = z.object({
  id: z.coerce.number().int().positive(),
});

export const DeleteAdminUserParams = z.object({
  id: z.coerce.number().int().positive(),
});

export const UpdateAdminOrderBody = z.object({
  status: z.enum(["pending", "active", "expired", "cancelled"]).optional(),
});

export const UpdateAdminOrderParams = z.object({
  id: z.coerce.number().int().positive(),
});

// ── Health ────────────────────────────────────────────────────────────────────
export const HealthCheckResponse = z.object({
  status: z.literal("ok"),
  timestamp: z.string().optional(),
});
