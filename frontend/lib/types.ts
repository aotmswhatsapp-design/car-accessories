/** Mirrors the `Role` enum in backend/prisma/schema.prisma. */
export type Role = "ADMIN" | "STAFF" | "CUSTOMER";

export type PublicUser = {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  phone: string | null;
  role: Role;
  createdAt: string;
  lastLoginAt: string | null;
};

export const STAFF_ROLES: Role[] = ["ADMIN", "STAFF"];

export function isStaff(user: PublicUser | null | undefined): boolean {
  return Boolean(user && STAFF_ROLES.includes(user.role));
}

/* ------------------------------------------------------------- dashboard */

export const ENQUIRY_STATUSES = ["NEW", "CONTACTED", "QUOTED", "WON", "LOST"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

/** Mirrors `EnquiryDto` in backend/src/modules/enquiries/enquiries.service.ts. */
export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  vehicle: string | null;
  service: string;
  requirement: string | null;
  source: string | null;
  status: EnquiryStatus;
  notes: string | null;
  contactedAt: string | null;
  createdAt: string;
  updatedAt: string;
  handledBy: string | null;
};

export const PRODUCT_STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

/** Mirrors `ProductDto` in backend/src/modules/products/products.service.ts. */
export type Product = {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  description: string | null;
  category: string | null;
  /** Paise. Divide by 100 to show rupees. */
  price: number;
  fittingCharge: number;
  stock: number;
  images: string[];
  status: ProductStatus;
  /** Chosen for the landing-page shop strip. */
  featured: boolean;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
};

/* ------------------------------------------------------------------- shop */

/** Mirrors `CategoryDto` in backend/src/modules/categories/categories.service.ts. */
export type Category = {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
  /** Products currently carrying this category name. */
  productCount: number;
};

export type DiscountType = "PERCENT" | "FLAT";

/** Mirrors `CouponDto` in backend/src/modules/coupons/coupons.service.ts. */
export type Coupon = {
  id: string;
  code: string;
  description: string | null;
  type: DiscountType;
  /** Whole percent, only meaningful when `type` is PERCENT. */
  percentOff: number | null;
  /** Paise, only meaningful when `type` is FLAT. */
  amountOff: number | null;
  /** Minimum subtotal + fitting, in paise. */
  minSubtotal: number;
  maxRedemptions: number | null;
  usedCount: number;
  startsAt: string | null;
  expiresAt: string | null;
  active: boolean;
  createdAt: string;
};

/** Mirrors `SettingsDto` in backend/src/modules/settings/settings.service.ts. */
export type StoreSettings = {
  tax: { enabled: boolean; ratePercent: number };
  store: { name: string; phone: string; email: string; gstin: string };
};

export const ORDER_STATUSES = [
  "NEW",
  "CONFIRMED",
  "READY",
  "COMPLETED",
  "CANCELLED",
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

/** Mirrors `OrderItemDto` in backend/src/modules/orders/orders.service.ts. */
export type OrderItem = {
  id: string;
  productId: string | null;
  name: string;
  image: string | null;
  /** Paise, frozen at the moment the booking was placed. */
  price: number;
  fittingCharge: number;
  quantity: number;
};

/** Mirrors `OrderDto` in backend/src/modules/orders/orders.service.ts. */
export type Order = {
  id: string;
  /** Reference the customer quotes on the phone, e.g. `HZ-7K3M9`. */
  code: string;
  name: string;
  phone: string;
  email: string | null;
  vehicle: string | null;
  notes: string | null;
  subtotal: number;
  fitting: number;
  /** Code that was applied, if any. */
  couponCode: string | null;
  /** Paise taken off (subtotal + fitting). */
  discount: number;
  /** Whole GST percent used for this booking. */
  taxRate: number;
  /** Paise of GST. */
  tax: number;
  total: number;
  status: OrderStatus;
  /** Units of this booking are currently held out of stock. */
  stockReduced: boolean;
  handledBy: string | null;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
};

export type AdminSummary = {
  products: { published: number; draft: number; archived: number; total: number };
  enquiries: {
    new: number;
    total: number;
    byStatus: Record<EnquiryStatus, number>;
  };
  orders: {
    new: number;
    total: number;
    /** Paise across every booking that was not cancelled. */
    value: number;
    byStatus: Record<OrderStatus, number>;
  };
  generatedAt: string;
};
