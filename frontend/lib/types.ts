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
  /** False for made-to-order services: the shop never runs out of them. */
  trackStock: boolean;
  images: string[];
  status: ProductStatus;
  /** Chosen for the landing-page shop strip. */
  featured: boolean;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
};

export const PRODUCT_SORTS = [
  "newest",
  "name",
  "price_asc",
  "price_desc",
  "stock_asc",
  "updated",
] as const;
export type ProductSort = (typeof PRODUCT_SORTS)[number];

/** `low` and `out` read the store-wide threshold from settings. */
export const PRODUCT_STOCK_FILTERS = ["all", "low", "out"] as const;
export type ProductStockFilter = (typeof PRODUCT_STOCK_FILTERS)[number];

export const PRODUCT_BULK_ACTIONS = [
  "publish",
  "unpublish",
  "archive",
  "feature",
  "unfeature",
  "delete",
] as const;
export type ProductBulkAction = (typeof PRODUCT_BULK_ACTIONS)[number];

/** Shared by every paginated admin list. */
export type Paged = {
  total: number;
  page: number;
  perPage: number;
  pages: number;
};

export type ProductListQuery = {
  status?: ProductStatus;
  category?: string;
  /** Name, slug (the SKU) or category. */
  q?: string;
  stock?: ProductStockFilter;
  sort?: ProductSort;
  page?: number;
  perPage?: number;
};

export type ProductListResult = { products: Product[] } & Paged;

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
  /** Counted products at or below the threshold are flagged as low. */
  inventory: { lowStockThreshold: number };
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
  /** Staff-only; never shown to the customer. */
  internalNotes: string | null;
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

export const ORDER_SORTS = ["newest", "oldest", "value_desc"] as const;
export type OrderSort = (typeof ORDER_SORTS)[number];

export type OrderListQuery = {
  status?: OrderStatus;
  /** Booking code, customer name or phone. */
  q?: string;
  /** Inclusive store-time days, `YYYY-MM-DD`. */
  from?: string;
  to?: string;
  sort?: OrderSort;
  page?: number;
  perPage?: number;
};

export type OrderListResult = { orders: Order[] } & Paged;

/* -------------------------------------------------------------- customers */

/** Mirrors `CustomerDto` in backend/src/modules/customers/customers.service.ts. */
export type Customer = {
  id: string;
  name: string;
  /** Empty for walk-in rows that never left an email. */
  email: string;
  phone: string | null;
  avatarUrl: string | null;
  /** False for walk-in rows: no account was ever created. */
  hasAccount: boolean;
  isActive: boolean;
  emailVerifiedAt: string | null;
  /** For walk-ins this is the first contact, not a join date. */
  createdAt: string;
  lastLoginAt: string | null;
  /** Non-cancelled bookings matched by account or phone. */
  orderCount: number;
  /** Paise across those bookings. */
  lifetimeValue: number;
  lastOrderAt: string | null;
  enquiryCount: number;
};

export type CustomerProfile = Omit<
  Customer,
  "orderCount" | "lifetimeValue" | "lastOrderAt" | "enquiryCount"
>;

export type CustomerStats = {
  orders: number;
  cancelled: number;
  completed: number;
  /** Paise, excluding cancelled. */
  lifetimeValue: number;
  enquiries: number;
  firstOrderAt: string | null;
  lastOrderAt: string | null;
};

export type CustomerDetail = {
  customer: CustomerProfile;
  stats: CustomerStats;
  orders: Order[];
  enquiries: Enquiry[];
};

export type CustomerListQuery = {
  /** Name, email or phone. */
  q?: string;
  page?: number;
  perPage?: number;
};

export type CustomerListResult = { customers: Customer[] } & Paged;

/* -------------------------------------------------------------- dashboard */

export const SUMMARY_RANGES = ["today", "week", "month", "all"] as const;
export type SummaryRange = (typeof SUMMARY_RANGES)[number];

export type AdminSummary = {
  products: { published: number; draft: number; archived: number; total: number };
  enquiries: {
    new: number;
    total: number;
    byStatus: Record<EnquiryStatus, number>;
  };
  orders: {
    new: number;
    /** New, confirmed or ready — anything the customer is still waiting on. */
    open: number;
    total: number;
    /** Paise across every booking that was not cancelled. */
    value: number;
    byStatus: Record<OrderStatus, number>;
  };
  inventory: {
    threshold: number;
    low: number;
    out: number;
    /** The most urgent counted products, lowest stock first. */
    items: { id: string; name: string; category: string | null; stock: number }[];
  };
  /** Narrowed by the `range` query; totals above stay all-time. */
  period: {
    key: SummaryRange;
    label: string;
    from: string | null;
    orders: { total: number; new: number; cancelled: number; value: number };
    enquiries: { total: number; new: number };
  };
  generatedAt: string;
};
