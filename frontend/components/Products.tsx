"use client";

import { useEffect, useState } from "react";
import styles from "./Products.module.css";

const WHATSAPP_NUMBER = "919959895500";

type Product = {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  category: string | null;
  price: number;
  fittingCharge: number;
  stock: number;
  images: string[];
  featured: boolean;
};

function formatINR(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

function buyLink(product: Product): string {
  const message = `Hi Hunterz! I'd like to buy the ${product.name} (${formatINR(
    product.price,
  )}). Is it available?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function FlameIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0"
    >
      <path d="M12.9 2.3a.75.75 0 0 0-1.22.25c-.75 1.88-2.02 3.35-3.36 4.78C6.64 9.1 5 10.95 5 14a7 7 0 1 0 14 0c0-3.44-1.85-6.66-4.1-8.88a9.8 9.8 0 0 0-2-2.82Zm-.9 16.2a3.5 3.5 0 0 1-3.5-3.5c0-1.48.72-2.66 1.72-3.77.38-.42.77-.83 1.15-1.25.25 1.24 1.01 2.27 2.13 2.79a.75.75 0 0 0 1.06-.62c.06-.61.01-1.25-.14-1.89.69 1.04 1.08 2.23 1.08 3.54a3.5 3.5 0 0 1-3.5 4.7Z" />
    </svg>
  );
}

function BookmarkIcon({ saved }: { saved: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={saved ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M6.5 4.5h11a1 1 0 0 1 1 1v14.8a.4.4 0 0 1-.66.3L12 15.8l-5.84 4.8a.4.4 0 0 1-.66-.3V5.5a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

function CartPlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[19px] w-[19px] shrink-0"
    >
      <circle cx="9" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
      <path d="M2.5 4h2.6l2.1 10.6a1.5 1.5 0 0 0 1.47 1.2h8.9a1.5 1.5 0 0 0 1.45-1.12l1.48-5.68H6.4" />
      <path d="M13 7.5v4M11 9.5h4" />
    </svg>
  );
}

/**
 * The live shop wall ("Shop the studio · More Than Accessories").
 * Reads the published catalogue from `/api/v1/products` and presents each item
 * in a frosted glassmorphic showcase card with WhatsApp checkout.
 */
export default function Products() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, true>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/v1/products?limit=12", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("catalogue"))))
      .then((body: { products?: Product[] }) => setProducts(body.products ?? []))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setFailed(true);
      });

    return () => controller.abort();
  }, []);

  const toggleSaved = (id: string) => {
    setSavedIds((current) => ({ ...current, [id]: !current[id] }));
  };

  // A failed or empty catalogue removes the section instead of leaving a hole.
  if (failed || (products !== null && products.length === 0)) return null;

  return (
    <section
      id="products"
      className={styles.section}
      aria-labelledby="products-heading"
    >
      {/* ── Titanium Grey Backdrop + Ambient Glass Refraction Orbs ── */}
      <div aria-hidden="true" className={styles.backdrop}>
        <div className={styles.greyWash} />
        <div className={styles.studioGrid} />
        <div className={styles.glassOrbCrimsonTop} />
        <div className={styles.glassOrbBlueLeft} />
        <div className={styles.glassOrbCyanRight} />
        <div className={styles.topRim} />
        <div className={styles.bottomRim} />
      </div>

      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.eyebrowRow}>
            <span aria-hidden="true" className={styles.eyebrowLineLeft} />
            <span className={styles.eyebrowText}>Shop the studio</span>
            <span aria-hidden="true" className={styles.eyebrowLineRight} />
          </div>

          <h2 id="products-heading" className={styles.heading}>
            <span className={styles.headingWhite}>More Than </span>
            <span className={styles.headingCrimson}>Accessories</span>
          </h2>

          <p className={styles.subtitle}>
            Parts and upgrades we keep on the shelf — priced, fitted in-house and ready to book.
            Tap Buy Now and we&apos;ll confirm your slot on WhatsApp.
          </p>
        </div>

        <ul className={styles.grid}>
          {products === null
            ? Array.from({ length: 4 }, (_, index) => (
                <li key={index} className={styles.gridItem}>
                  <div className={`${styles.skeletonCard} animate-pulse`}>
                    <div className={styles.skeletonMedia} />
                    <div className={styles.skeletonLineLg} />
                    <div className={styles.skeletonLineSm} />
                    <div className={styles.skeletonBtn} />
                  </div>
                </li>
              ))
            : products.map((product) => {
                const isSaved = Boolean(savedIds[product.id]);
                const subtitleText = product.summary || product.category;

                return (
                  <li key={product.id} className={styles.gridItem}>
                    <article className={styles.glassCard}>
                      <span aria-hidden="true" className={styles.cardGlint} />

                      {/* Top Row: Hot Sale / Category Pill + Bookmark */}
                      <div className={styles.cardTop}>
                        {product.featured ? (
                          <span className={styles.hotBadge}>
                            <FlameIcon />
                            Hot Sale
                          </span>
                        ) : (
                          <span className={styles.categoryBadge}>
                            {product.category || "In Stock"}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => toggleSaved(product.id)}
                          aria-pressed={isSaved}
                          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
                          className={`${styles.bookmarkBtn} ${isSaved ? styles.isSaved : ""}`}
                        >
                          <BookmarkIcon saved={isSaved} />
                        </button>
                      </div>

                      {/* Center Floating Product Visual */}
                      <div className={styles.mediaFrame}>
                        {product.images[0] && !brokenImages[product.id] ? (
                          // Operator-supplied URLs bypass next/image's host allowlist.
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            loading="lazy"
                            onError={() =>
                              setBrokenImages((current) => ({ ...current, [product.id]: true }))
                            }
                            className={styles.productImg}
                          />
                        ) : (
                          <span className={styles.mediaPlaceholder}>Hunterz</span>
                        )}
                      </div>

                      {/* Centered Title, Subtitle, Price & Emerald CTA */}
                      <div className={styles.cardBody}>
                        <h3 className={styles.productTitle}>{product.name}</h3>

                        {subtitleText ? (
                          <p className={styles.productSubtitle}>{subtitleText}</p>
                        ) : null}

                        <div className={styles.priceBlock}>
                          <span className={styles.priceValue}>{formatINR(product.price)}</span>
                          <span className={styles.fittingNote}>
                            {product.fittingCharge > 0
                              ? `+ ${formatINR(product.fittingCharge)} fitting`
                              : "Fitting included"}
                          </span>
                        </div>

                        <a
                          href={buyLink(product)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.buyButton}
                          /* The visible label is only "Buy Now", so the link carries
                             the product name for screen readers. */
                          aria-label={`Buy ${product.name} on WhatsApp`}
                        >
                          <span aria-hidden="true" className={styles.buyButtonSheen} />
                          <CartPlusIcon />
                          <span className="relative">Buy Now</span>
                        </a>
                      </div>
                    </article>
                  </li>
                );
              })}
        </ul>
      </div>
    </section>
  );
}
