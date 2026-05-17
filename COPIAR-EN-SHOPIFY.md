# Código completo del tema Dolce Antonella

> En Shopify: **Tienda online → Temas → … → Editar código**. Crea cada archivo con la ruta indicada.

## Estructura de carpetas
```
assets/
config/
layout/
locales/
sections/
snippets/
templates/
```

---

## `assets/base.css`

```css
/* Dolce Antonella — moda infantil RN a 8 años (uses CSS variables from layout/theme.liquid) */

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.6;
  color: var(--color-foreground);
  background-color: var(--color-background);
}

img {
  max-width: 100%;
  height: auto;
  vertical-align: middle;
}

a {
  color: var(--color-primary);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
}

a:hover {
  color: var(--color-accent);
}

h1,
h2,
h3,
h4 {
  font-family: var(--font-heading);
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-foreground);
  margin: 0 0 0.5em;
}

p {
  margin: 0 0 1rem;
}

.page-width {
  width: min(100% - 2.5rem, var(--page-width));
  margin-inline: auto;
}

.section-spacing {
  padding-block: var(--section-spacing);
}

.visually-hidden {
  position: absolute !important;
  overflow: hidden;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  clip: rect(0 0 0 0);
}

.skip-link {
  position: absolute;
  left: -9999px;
  z-index: 10000;
  padding: 1rem 1.25rem;
  background: var(--color-primary);
  color: #fff;
  border-radius: var(--radius);
}

.skip-link:focus {
  left: 1rem;
  top: 1rem;
}

.placeholder {
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--color-border) 70%, var(--color-background)) 0%,
    var(--color-border) 100%
  );
}

/* Announcement */
.announcement-bar {
  background: var(--color-primary);
  color: #fff;
  text-align: center;
  padding: 0.65rem 1rem;
  font-size: 0.9rem;
}

.announcement-bar__link {
  color: var(--color-accent);
  margin-left: 0.35rem;
  font-weight: 600;
}

/* Header */
.header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: color-mix(in srgb, var(--color-background) 92%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--color-border);
}

.header__inner {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 4.25rem;
}

.header__menu-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border: none;
  background: transparent;
  color: var(--color-primary);
  cursor: pointer;
  border-radius: var(--radius);
}

@media (min-width: 990px) {
  .header__menu-toggle {
    display: none;
  }
}

.header__menu-icon {
  display: block;
  width: 1.35rem;
  height: 2px;
  background: currentColor;
  box-shadow: 0 -6px 0 currentColor, 0 6px 0 currentColor;
}

.header__logo {
  flex: 1;
  display: flex;
  justify-content: center;
}

@media (min-width: 990px) {
  .header__logo {
    flex: 0;
    justify-content: flex-start;
  }
}

.header__logo-link {
  color: inherit;
  text-decoration: none;
}

.header__logo-link:hover {
  color: var(--color-primary);
}

.header__logo-text {
  font-family: var(--font-heading);
  font-size: clamp(1.35rem, 2vw, 1.75rem);
  letter-spacing: 0.02em;
}

.header__logo-image {
  max-height: 48px;
  width: auto;
}

.header__nav {
  display: none;
}

@media (min-width: 990px) {
  .header__nav {
    display: block;
    flex: 1;
  }
}

.header__nav-list {
  display: flex;
  gap: 1.75rem;
  list-style: none;
  margin: 0;
  padding: 0;
  justify-content: center;
}

.header__nav-link {
  text-decoration: none;
  color: var(--color-muted);
  font-weight: 500;
}

.header__nav-link:hover,
.header__nav-link.is-active {
  color: var(--color-primary);
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.header__action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  color: var(--color-primary);
  border-radius: var(--radius);
  border: none;
  background: transparent;
  cursor: pointer;
  text-decoration: none;
}

.header__action:hover {
  background: color-mix(in srgb, var(--color-accent) 18%, transparent);
  color: var(--color-primary);
}

.header__cart-count {
  position: absolute;
  margin-top: -1.75rem;
  margin-left: 0.75rem;
  min-width: 1.15rem;
  height: 1.15rem;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--color-accent);
  color: #2c2418;
  font-size: 0.65rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.header__cart-toggle {
  position: relative;
}

.header__mobile-nav {
  border-top: 1px solid var(--color-border);
  padding: 1rem 1.25rem 1.5rem;
  background: var(--color-background);
}

.header__mobile-nav[hidden] {
  display: none !important;
}

.header__mobile-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.header__mobile-link {
  display: block;
  padding: 0.65rem 0;
  text-decoration: none;
  color: var(--color-foreground);
  font-weight: 500;
  border-bottom: 1px solid var(--color-border);
}

/* Buttons */
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.85rem 1.75rem;
  border-radius: var(--radius);
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  border: 2px solid transparent;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}

.button:hover {
  transform: translateY(-1px);
}

.button--primary {
  background: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
}

.button--primary:hover {
  box-shadow: 0 8px 24px color-mix(in srgb, var(--color-primary) 35%, transparent);
}

.button--secondary {
  background: transparent;
  color: var(--color-primary);
  border-color: var(--color-accent);
}

.button--secondary:hover {
  background: color-mix(in srgb, var(--color-accent) 15%, transparent);
}

/* Hero */
.hero {
  position: relative;
  min-height: clamp(420px, 70vh, 720px);
  display: grid;
  align-items: end;
  overflow: hidden;
}

.hero__media {
  position: absolute;
  inset: 0;
}

.hero__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__placeholder {
  width: 100%;
  height: 100%;
  background: radial-gradient(
      circle at 30% 20%,
      color-mix(in srgb, var(--color-accent) 35%, var(--color-background)),
      var(--color-primary)
    );
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background: #2c2418;
  opacity: var(--hero-overlay, 0.35);
}

.hero__content {
  position: relative;
  z-index: 1;
  padding-block: 4rem 4.5rem;
  color: #fff;
}

.hero__subheading {
  font-size: 0.95rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: color-mix(in srgb, #fff 85%, var(--color-accent));
  margin-bottom: 0.75rem;
}

.hero__heading {
  font-family: var(--font-heading);
  font-size: clamp(2.25rem, 5vw, 3.75rem);
  color: #fff;
  margin-bottom: 0.75rem;
}

.hero__text {
  max-width: 34rem;
  font-size: 1.1rem;
  color: color-mix(in srgb, #fff 88%, transparent);
  margin-bottom: 1.75rem;
}

.hero__button.button--primary {
  background: var(--color-accent);
  color: #2c2418;
  border-color: var(--color-accent);
}

.hero__button.button--primary:hover {
  background: #fff;
  border-color: #fff;
}

/* Section headers */
.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.75rem 1.5rem;
  margin-bottom: 2rem;
}

.section-header__subheading {
  width: 100%;
  font-size: 0.85rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-muted);
  margin: 0;
}

.section-header__heading {
  flex: 1;
  margin: 0;
  font-size: clamp(1.75rem, 3vw, 2.35rem);
}

.section-header__link {
  font-weight: 600;
  text-decoration: none;
}

/* Product grid */
.product-grid {
  display: grid;
  gap: 1.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.product-grid--2 {
  grid-template-columns: repeat(2, 1fr);
}

.product-grid--3 {
  grid-template-columns: repeat(3, 1fr);
}

.product-grid--4 {
  grid-template-columns: repeat(2, 1fr);
}

@media (min-width: 750px) {
  .product-grid--4 {
    grid-template-columns: repeat(4, 1fr);
  }

  .product-grid--3 {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 749px) {
  .product-grid--3 {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Product card */
.product-card__link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.product-card__media {
  position: relative;
  border-radius: calc(var(--radius) + 4px);
  overflow: hidden;
  aspect-ratio: 4 / 5;
  margin-bottom: 0.85rem;
  border: 1px solid var(--color-border);
}

.product-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.product-card__link:hover .product-card__image {
  transform: scale(1.04);
}

.product-card__placeholder {
  width: 100%;
  height: 100%;
}

.product-card__badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: var(--color-background);
  color: var(--color-primary);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.35rem 0.6rem;
  border-radius: var(--radius);
}

.product-card__title {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  margin: 0 0 0.35rem;
}

.price {
  font-weight: 600;
  color: var(--color-primary);
}

.price__compare {
  margin-left: 0.35rem;
  color: var(--color-muted);
  font-weight: 500;
}

/* Image with text */
.image-with-text__grid {
  display: grid;
  gap: 2rem;
  align-items: center;
}

@media (min-width: 990px) {
  .image-with-text__grid {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }

  .image-with-text__grid--reverse .image-with-text__media {
    order: 2;
  }

  .image-with-text__grid--reverse .image-with-text__content {
    order: 1;
  }
}

.image-with-text__media {
  border-radius: calc(var(--radius) + 6px);
  overflow: hidden;
  border: 1px solid var(--color-border);
}

.image-with-text__image {
  width: 100%;
  display: block;
}

.image-with-text__placeholder {
  aspect-ratio: 4 / 3;
}

.image-with-text__subheading {
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.85rem;
  color: var(--color-muted);
}

.image-with-text__heading {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
}

/* Newsletter */
.newsletter {
  background: linear-gradient(
    120deg,
    color-mix(in srgb, var(--color-accent) 22%, var(--color-background)),
    var(--color-background)
  );
  border-block: 1px solid var(--color-border);
}

.newsletter__inner {
  display: grid;
  gap: 1.5rem;
}

@media (min-width: 750px) {
  .newsletter__inner {
    grid-template-columns: 1fr 1.2fr;
    align-items: center;
  }
}

.newsletter__heading {
  margin-bottom: 0.35rem;
}

.newsletter__fields {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.newsletter__input {
  flex: 1 1 220px;
  padding: 0.85rem 1rem;
  border-radius: var(--radius);
  border: 1px solid var(--color-border);
  background: #fff;
  font: inherit;
}

.newsletter__submit {
  flex-shrink: 0;
}

.newsletter__message {
  margin-top: 0.75rem;
  font-size: 0.95rem;
}

.newsletter__message--success {
  color: var(--color-primary);
}

/* Footer */
.footer {
  background: color-mix(in srgb, var(--color-primary) 9%, var(--color-background));
  border-top: 1px solid var(--color-border);
  padding-block: 3rem 2rem;
}

.footer__grid {
  display: grid;
  gap: 2rem;
}

@media (min-width: 750px) {
  .footer__grid {
    grid-template-columns: 2fr 1fr 1fr;
  }
}

.footer__shop-name {
  font-family: var(--font-heading);
  font-size: 1.35rem;
  margin-bottom: 0.5rem;
}

.footer__description {
  color: var(--color-muted);
  max-width: 28rem;
}

.footer__heading {
  font-size: 1rem;
  margin-bottom: 0.75rem;
}

.footer__links {
  list-style: none;
  margin: 0;
  padding: 0;
}

.footer__links a {
  text-decoration: none;
  color: var(--color-muted);
}

.footer__social {
  list-style: none;
  margin: 0.5rem 0 0;
  padding: 0;
}

.footer__bottom {
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
}

.footer__copyright {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.9rem;
}

.footer__payment {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.footer__payment-icon {
  height: 24px;
  width: auto;
}

/* Main product */
.main-product__grid {
  display: grid;
  gap: 2.5rem;
}

@media (min-width: 990px) {
  .main-product__grid {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: start;
  }
}

.main-product__featured {
  border-radius: calc(var(--radius) + 8px);
  overflow: hidden;
  border: 1px solid var(--color-border);
}

.main-product__image {
  width: 100%;
  display: block;
}

.main-product__placeholder {
  aspect-ratio: 1;
}

.main-product__title {
  font-size: clamp(2rem, 4vw, 2.75rem);
}

.main-product__vendor {
  color: var(--color-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 0.8rem;
}

.main-product__price {
  margin: 1rem 0;
  font-size: 1.25rem;
}

.main-product__variants {
  margin: 1.5rem 0;
  display: grid;
  gap: 1rem;
}

.main-product__option-label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.main-product__select {
  width: 100%;
  padding: 0.65rem 0.75rem;
  border-radius: var(--radius);
  border: 1px solid var(--color-border);
  background: #fff;
  font: inherit;
}

.main-product__qty-label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.main-product__qty {
  width: 6rem;
  padding: 0.65rem 0.75rem;
  border-radius: var(--radius);
  border: 1px solid var(--color-border);
  margin-bottom: 1rem;
}

.main-product__submit {
  width: 100%;
}

@media (min-width: 750px) {
  .main-product__submit {
    width: auto;
    min-width: 220px;
  }
}

.main-product__submit:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* Collection */
.main-collection__title {
  font-size: clamp(2rem, 4vw, 2.6rem);
}

.main-collection__description {
  max-width: 44rem;
  color: var(--color-muted);
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.25rem;
  margin-top: 2.5rem;
}

.pagination__link {
  font-weight: 600;
  text-decoration: none;
}

.pagination__status {
  color: var(--color-muted);
  font-size: 0.95rem;
}

/* Cart page */
.main-cart__title {
  font-size: clamp(2rem, 4vw, 2.5rem);
}

.main-cart__table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1.5rem;
}

.main-cart__table th,
.main-cart__table td {
  padding: 1rem;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
  vertical-align: top;
}

.main-cart__thumb img {
  width: 88px;
  border-radius: var(--radius);
}

.main-cart__product-title {
  font-weight: 600;
  text-decoration: none;
  color: inherit;
}

.main-cart__variant {
  margin: 0.25rem 0;
  color: var(--color-muted);
  font-size: 0.9rem;
}

.main-cart__remove {
  font-size: 0.85rem;
}

.main-cart__qty input {
  width: 4rem;
  padding: 0.35rem;
  border-radius: var(--radius);
  border: 1px solid var(--color-border);
}

.main-cart__footer {
  margin-top: 2rem;
  display: grid;
  gap: 1rem;
}

@media (min-width: 750px) {
  .main-cart__footer {
    grid-template-columns: auto 1fr auto;
    align-items: center;
  }
}

/* Page / 404 */
.main-page__title,
.main-404__title {
  font-size: clamp(2rem, 4vw, 2.75rem);
}

.main-404__inner {
  text-align: center;
  padding-block: 4rem;
}

.main-404__text {
  color: var(--color-muted);
  max-width: 28rem;
  margin-inline: auto;
}

/* Cart drawer */
.cart-drawer {
  position: fixed;
  inset: 0;
  z-index: 100;
  pointer-events: none;
}

.cart-drawer:not([hidden]) {
  pointer-events: auto;
}

.cart-drawer__overlay {
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, #2c2418 45%, transparent);
  opacity: 0;
  transition: opacity 0.25s ease;
}

.cart-drawer:not([hidden]) .cart-drawer__overlay {
  opacity: 1;
}

.cart-drawer__panel {
  position: absolute;
  top: 0;
  right: 0;
  height: 100%;
  width: min(100%, 420px);
  background: var(--color-background);
  border-left: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s ease;
  box-shadow: -12px 0 40px color-mix(in srgb, #000 12%, transparent);
}

.cart-drawer:not([hidden]) .cart-drawer__panel {
  transform: translateX(0);
}

.cart-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--color-border);
}

.cart-drawer__title {
  font-family: var(--font-heading);
  font-size: 1.25rem;
}

.cart-drawer__close {
  border: none;
  background: transparent;
  font-size: 1.75rem;
  line-height: 1;
  cursor: pointer;
  color: var(--color-primary);
}

.cart-drawer__body {
  flex: 1;
  overflow: auto;
  padding: 1.25rem;
}

.cart-drawer__items {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.cart-drawer__item {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 0.85rem;
}

.cart-drawer__item-media img {
  border-radius: var(--radius);
  border: 1px solid var(--color-border);
}

.cart-drawer__item-title {
  font-weight: 600;
  text-decoration: none;
  color: inherit;
}

.cart-drawer__item-variant {
  margin: 0.15rem 0 0;
  font-size: 0.85rem;
  color: var(--color-muted);
}

.cart-drawer__item-meta {
  margin: 0.35rem 0 0;
  font-size: 0.85rem;
  color: var(--color-muted);
}

.cart-drawer__item-price {
  margin: 0.25rem 0 0;
  font-weight: 600;
}

.cart-drawer__remove {
  display: inline-block;
  margin-top: 0.35rem;
  font-size: 0.85rem;
}

.cart-drawer__footer {
  padding: 1.25rem;
  border-top: 1px solid var(--color-border);
  display: grid;
  gap: 0.75rem;
}

.cart-drawer__subtotal {
  display: flex;
  justify-content: space-between;
  margin: 0;
  font-size: 1.05rem;
}

.cart-drawer__checkout {
  width: 100%;
}

.cart-drawer__view-cart {
  text-align: center;
  font-weight: 600;
}

body.cart-drawer-open {
  overflow: hidden;
}

.rte :first-child {
  margin-top: 0;
}

.rte :last-child {
  margin-bottom: 0;
}

/* Comprar por edad */
.section-header--center {
  text-align: center;
  margin-bottom: 2rem;
}

.age-categories__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(2, 1fr);
}

@media (min-width: 750px) {
  .age-categories__grid--3 { grid-template-columns: repeat(3, 1fr); }
  .age-categories__grid--4 { grid-template-columns: repeat(4, 1fr); }
  .age-categories__grid--5 { grid-template-columns: repeat(5, 1fr); }
}

.age-categories__card {
  display: block;
  text-decoration: none;
  color: inherit;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--color-border);
  background: #fff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.age-categories__card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(45, 49, 66, 0.08);
  color: inherit;
}

.age-categories__media {
  aspect-ratio: 4 / 5;
  overflow: hidden;
}

.age-categories__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.age-categories__placeholder {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 120px;
}

.age-categories__content {
  padding: 0.85rem 1rem 1rem;
  text-align: center;
}

.age-categories__title {
  font-size: 1rem;
  margin: 0 0 0.2rem;
}

.age-categories__subtitle {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-muted);
}

.main-product__size-guide {
  margin-top: 1.25rem;
  padding: 1rem 1.15rem;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
}

.main-product__size-guide-title {
  font-size: 1rem;
  margin: 0 0 0.5rem;
}

.product-card__sizes {
  margin: 0.25rem 0 0;
  font-size: 0.8rem;
  color: var(--color-muted);
}

.hero__placeholder {
  background: linear-gradient(135deg, #e8eef3 0%, #f5e6e8 50%, #faf8f6 100%);
}

```

---

## `assets/theme.js`

```js
(() => {
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];

  const strings = window.themeStrings || {};

  function formatMoney(cents, currency) {
    const amount = (Number(cents) || 0) / 100;
    try {
      return new Intl.NumberFormat(document.documentElement.lang || undefined, {
        style: 'currency',
        currency: currency || 'EUR',
      }).format(amount);
    } catch {
      return `${amount.toFixed(2)} ${currency || ''}`.trim();
    }
  }

  /* Mobile menu */
  const menuToggle = qs('[data-menu-toggle]');
  const mobileNav = qs('[data-mobile-nav]');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuToggle.setAttribute('aria-expanded', String(open));
    });
  }

  /* Cart drawer */
  const drawer = qs('[data-cart-drawer]');
  const cartToggle = qs('[data-cart-toggle]');
  const cartCount = qs('[data-cart-count]');

  function setDrawerOpen(open) {
    if (!drawer) return;
    drawer.hidden = !open;
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('cart-drawer-open', open);
  }

  function updateCartCount(count) {
    if (!cartCount) return;
    cartCount.textContent = String(count);
    if (count > 0) cartCount.removeAttribute('hidden');
    else cartCount.setAttribute('hidden', '');
  }

  function lineImageUrl(item) {
    if (item.featured_image && item.featured_image.url) return item.featured_image.url;
    if (typeof item.image === 'string') return item.image;
    return '';
  }

  async function refreshCartUi(openDrawer) {
    try {
      const res = await fetch('/cart.js');
      if (!res.ok) return;
      const cart = await res.json();
      updateCartCount(cart.item_count);
      const subtotalEl = qs('[data-cart-subtotal]', drawer);
      if (subtotalEl) subtotalEl.textContent = formatMoney(cart.total_price, cart.currency);

      const body = qs('[data-cart-drawer-body]', drawer);
      if (body) {
        if (!cart.items.length) {
          body.innerHTML = `
            <p class="cart-drawer__empty">${strings.cartEmpty || ''}</p>
            <a href="${strings.collectionsUrl || '/collections/all'}" class="button button--secondary">${strings.continueShopping || ''}</a>`;
        } else {
          body.innerHTML = `<ul class="cart-drawer__items">${cart.items
            .map((item) => {
              const variant =
                item.variant_title && item.variant_title !== 'Default Title'
                  ? `<p class="cart-drawer__item-variant">${item.variant_title}</p>`
                  : '';
              const img = lineImageUrl(item);
              const thumb = img
                ? `<a href="${item.url}"><img src="${img}" alt="${item.product_title}" loading="lazy" width="72" height="72"></a>`
                : '';
              return `<li class="cart-drawer__item">
                <div class="cart-drawer__item-media">${thumb}</div>
                <div class="cart-drawer__item-details">
                  <a href="${item.url}" class="cart-drawer__item-title">${item.product_title}</a>
                  ${variant}
                  <p class="cart-drawer__item-meta">${item.quantity} × ${formatMoney(item.final_price, cart.currency)}</p>
                  <p class="cart-drawer__item-price">${formatMoney(item.final_line_price, cart.currency)}</p>
                  <a href="${item.url_to_remove}" class="cart-drawer__remove">${strings.remove || 'Remove'}</a>
                </div>
              </li>`;
            })
            .join('')}</ul>`;
        }
      }

      const footer = qs('[data-cart-footer]', drawer);
      if (footer) footer.hidden = cart.item_count === 0;

      if (openDrawer) setDrawerOpen(true);
    } catch (e) {
      console.error(e);
    }
  }

  if (cartToggle) {
    cartToggle.addEventListener('click', () => {
      const open = drawer?.hidden === false;
      setDrawerOpen(!open);
    });
  }

  qsa('[data-cart-close]').forEach((el) => {
    el.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setDrawerOpen(false);
  });

  /* Variant selection */
  function parseProductJson(form) {
    const el = form.querySelector('[data-product-json]');
    if (!el) return null;
    try {
      return JSON.parse(el.textContent);
    } catch {
      return null;
    }
  }

  function currentOptions(form) {
    const selects = qsa('[data-variant-select]', form);
    const sorted = selects.sort(
      (a, b) =>
        Number(a.dataset.optionPosition || 0) - Number(b.dataset.optionPosition || 0),
    );
    return sorted.map((s) => s.value);
  }

  function findVariant(product, options) {
    return product.variants.find((v) => {
      const vals = [v.option1, v.option2, v.option3].filter((x) => x != null && x !== '');
      if (options.length !== vals.length) return false;
      return options.every((opt, i) => vals[i] === opt);
    });
  }

  qsa('form.js-product-form').forEach((form) => {
    const product = parseProductJson(form);
    const idInput = qs('[data-variant-id-input]', form);
    const submit = qs('[data-add-to-cart]', form);

    if (product && idInput) {
      qsa('[data-variant-select]', form).forEach((sel) => {
        sel.addEventListener('change', () => {
          const variant = findVariant(product, currentOptions(form));
          if (!variant) return;
          idInput.value = String(variant.id);
          if (submit) {
            submit.disabled = !variant.available;
            submit.textContent = variant.available
              ? strings.addToCart || 'Add to cart'
              : strings.soldOut || 'Sold out';
          }
        });
      });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = qs('[data-add-to-cart]', form);
      if (btn) btn.disabled = true;

      const fd = new FormData(form);
      try {
        const res = await fetch('/cart/add.js', {
          method: 'POST',
          body: fd,
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) {
          let msg = '';
          try {
            const err = await res.json();
            msg = err.description || err.message || '';
          } catch {
            /* ignore */
          }
          alert(msg || 'Could not add to cart');
          return;
        }
        await refreshCartUi(true);
      } catch (err) {
        console.error(err);
        alert('Could not add to cart');
      } finally {
        const prod = parseProductJson(form);
        const inp = qs('[data-variant-id-input]', form);
        const b = qs('[data-add-to-cart]', form);
        if (b && inp) {
          const variant = prod?.variants?.find((v) => String(v.id) === inp.value);
          if (variant) {
            b.disabled = !variant.available;
            b.textContent = variant.available
              ? strings.addToCart || 'Add to cart'
              : strings.soldOut || 'Sold out';
          } else {
            b.disabled = false;
          }
        } else if (b) {
          b.disabled = false;
        }
      }
    });
  });

  document.addEventListener('cart:refresh', () => refreshCartUi(false));
})();

```

---

## `config/settings_data.json`

```json
{
  "current": {
    "color_background": "#FAF8F6",
    "color_foreground": "#2D3142",
    "color_primary": "#7B8FA3",
    "color_accent": "#D4A5A5",
    "color_muted": "#5C6370",
    "color_border": "#E8E4E0",
    "type_header_font": "playfair_display_n4",
    "type_body_font": "lato_n4",
    "page_width": 1280,
    "section_spacing": 72,
    "border_radius": 8
  }
}

```

---

## `config/settings_schema.json`

```json
[
  {"name":"theme_info","theme_name":"Dolce Antonella","theme_version":"1.0.0","theme_author":"Dolce Antonella","theme_documentation_url":"https://github.com","theme_support_url":"https://github.com"},
  {"name":"Colores","settings":[
    {"type":"color","id":"color_background","label":"Fondo","default":"#FAF8F6"},
    {"type":"color","id":"color_foreground","label":"Texto principal","default":"#2D3142"},
    {"type":"color","id":"color_primary","label":"Color primario","default":"#7B8FA3"},
    {"type":"color","id":"color_accent","label":"Acento","default":"#D4A5A5"},
    {"type":"color","id":"color_muted","label":"Texto secundario","default":"#5C6370"},
    {"type":"color","id":"color_border","label":"Bordes","default":"#E8E4E0"}
  ]},
  {"name":"Tipografia","settings":[
    {"type":"font_picker","id":"type_header_font","label":"Fuente titulos","default":"playfair_display_n4"},
    {"type":"font_picker","id":"type_body_font","label":"Fuente cuerpo","default":"lato_n4"}
  ]},
  {"name":"Diseno","settings":[
    {"type":"range","id":"page_width","min":1000,"max":1600,"step":20,"unit":"px","label":"Ancho maximo","default":1280},
    {"type":"range","id":"section_spacing","min":40,"max":120,"step":4,"unit":"px","label":"Espaciado secciones","default":72},
    {"type":"range","id":"border_radius","min":0,"max":24,"step":2,"unit":"px","label":"Radio bordes","default":8},
    {"type":"image_picker","id":"favicon","label":"Favicon"}
  ]},
  {"name":"Redes sociales","settings":[
    {"type":"text","id":"social_instagram","label":"Instagram URL"},
    {"type":"text","id":"social_facebook","label":"Facebook URL"},
    {"type":"text","id":"social_whatsapp","label":"WhatsApp numero con codigo pais"}
  ]}
]
```

---

## `layout/theme.liquid`

```liquid
<!doctype html>
<html class="no-js" lang="{{ request.locale.iso_code }}">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="theme-color" content="{{ settings.color_primary }}">
    <link rel="canonical" href="{{ canonical_url }}">
    {%- if settings.favicon != blank -%}
      <link rel="icon" type="image/png" href="{{ settings.favicon | image_url: width: 32, height: 32 }}">
    {%- endif -%}
    {%- unless settings.type_header_font.system? -%}
      <link rel="preconnect" href="https://fonts.shopifycdn.com" crossorigin>
    {%- endunless -%}
    <title>
      {{ page_title }}
      {%- if current_page != 1 %} &ndash; {{ 'general.meta.page' | t: page: current_page }}{% endif -%}
      {%- unless page_title contains shop.name %} &ndash; {{ shop.name }}{% endunless -%}
    </title>
    {% if page_description %}
      <meta name="description" content="{{ page_description | escape }}">
    {% endif %}
    {% render 'meta-tags' %}
    {{ content_for_header }}
    {{ 'base.css' | asset_url | stylesheet_tag }}
    {%- liquid
      assign body_font_bold = settings.type_body_font | font_modify: 'weight', 'bold'
    %}
    {% style %}
      {{ settings.type_body_font | font_face: font_display: 'swap' }}
      {{ body_font_bold | font_face: font_display: 'swap' }}
      {{ settings.type_header_font | font_face: font_display: 'swap' }}
      :root {
        --font-body: {{ settings.type_body_font.family }}, {{ settings.type_body_font.fallback_families }};
        --font-heading: {{ settings.type_header_font.family }}, {{ settings.type_header_font.fallback_families }};
        --color-background: {{ settings.color_background }};
        --color-foreground: {{ settings.color_foreground }};
        --color-primary: {{ settings.color_primary }};
        --color-accent: {{ settings.color_accent }};
        --color-muted: {{ settings.color_muted }};
        --color-border: {{ settings.color_border }};
        --page-width: {{ settings.page_width }}px;
        --section-spacing: {{ settings.section_spacing }}px;
        --radius: {{ settings.border_radius }}px;
      }
    {% endstyle %}
    <script src="{{ 'theme.js' | asset_url }}" defer></script>
    <script>document.documentElement.className = document.documentElement.className.replace('no-js', 'js');</script>
  </head>
  <body class="template-{{ template.name }}">
    <a class="skip-link" href="#MainContent">{{ 'accessibility.skip_to_content' | t }}</a>
    {% section 'announcement-bar' %}
    {% section 'header' %}
    <main id="MainContent" class="main-content" role="main" tabindex="-1">
      {{ content_for_layout }}
    </main>
    {% section 'footer' %}
    {% render 'cart-drawer' %}
  </body>
</html>

```

---

## `locales/en.default.json`

```json
{
  "general": {
    "meta": {
      "page": "Page {{ page }}"
    },
    "pagination": {
      "previous": "Previous",
      "next": "Next",
      "label": "Pagination"
    },
    "404": {
      "title": "Page not found",
      "subtext": "The page you requested does not exist or has been moved.",
      "back_home": "Back to home"
    }
  },
  "accessibility": {
    "skip_to_content": "Skip to content",
    "close": "Close",
    "menu": "Menu"
  },
  "header": {
    "menu": "Menu",
    "cart": "Cart",
    "search": "Search"
  },
  "cart": {
    "title": "Your cart",
    "empty": "Your cart is empty",
    "subtotal": "Subtotal",
    "checkout": "Checkout",
    "continue_shopping": "Continue shopping",
    "remove": "Remove",
    "quantity": "Quantity",
    "view_full": "View full cart",
    "line_product": "Product",
    "line_total": "Line total",
    "update": "Update cart"
  },
  "products": {
    "add_to_cart": "Add to cart",
    "sold_out": "Sold out",
    "unavailable": "Unavailable",
    "quantity": "Quantity",
    "from_price": "From {{ price }}",
    "size_guide": "Size guide",
    "materials": "Soft, comfortable materials"
  },
  "collections": {
    "title": "Collections",
    "empty": "No products",
    "view_all": "View all",
    "shop_collection": "View collection"
  },
  "newsletter": {
    "heading": "Join our list",
    "subtext": "Get news and offers.",
    "email_placeholder": "Your email",
    "submit": "Subscribe",
    "success": "Thanks for subscribing!"
  },
  "footer": {
    "copyright": "© {{ year }} {{ shop_name }}. All rights reserved."
  },
  "search": {
    "placeholder": "Search products...",
    "no_results": "No results"
  },
  "age_categories": {
    "shop_by_age": "Shop by age"
  }
}
```

---

## `locales/es.json`

```json
{
  "general": {
    "meta": {
      "page": "Pagina {{ page }}"
    },
    "pagination": {
      "previous": "Anterior",
      "next": "Siguiente",
      "label": "Paginación"
    },
    "404": {
      "title": "Página no encontrada",
      "subtext": "La página que buscas no existe o ha sido movida.",
      "back_home": "Volver al inicio"
    }
  },
  "accessibility": {
    "skip_to_content": "Ir al contenido",
    "close": "Cerrar",
    "menu": "Menu"
  },
  "header": {
    "menu": "Menu",
    "cart": "Carrito",
    "search": "Buscar"
  },
  "cart": {
    "title": "Tu carrito",
    "empty": "Tu carrito esta vacio",
    "subtotal": "Subtotal",
    "checkout": "Finalizar compra",
    "continue_shopping": "Seguir comprando",
    "remove": "Eliminar",
    "quantity": "Cantidad",
    "view_full": "Ver carrito completo",
    "line_product": "Producto",
    "line_total": "Total línea",
    "update": "Actualizar carrito"
  },
  "products": {
    "add_to_cart": "Anadir al carrito",
    "sold_out": "Agotado",
    "unavailable": "No disponible",
    "quantity": "Cantidad",
    "from_price": "Desde {{ price }}",
    "size_guide": "Guía de tallas",
    "materials": "Materiales suaves y cómodos"
  },
  "collections": {
    "title": "Colecciones",
    "empty": "No hay productos",
    "view_all": "Ver todo",
    "shop_collection": "Ver colección"
  },
  "newsletter": {
    "heading": "Unete a nuestra lista",
    "subtext": "Recibe novedades y ofertas.",
    "email_placeholder": "Tu correo",
    "submit": "Suscribirme",
    "success": "Gracias por suscribirte!"
  },
  "footer": {
    "copyright": "© {{ year }} {{ shop_name }}. Todos los derechos reservados."
  },
  "search": {
    "placeholder": "Buscar productos...",
    "no_results": "Sin resultados"
  },
  "age_categories": {
    "shop_by_age": "Comprar por edad"
  }
}
```

---

## `sections/age-categories.liquid`

```liquid
{% comment %} Comprar por edad: RN a 8 años + accesorios {% endcomment %}
<section class="age-categories section-spacing">
  <div class="page-width">
    <div class="section-header section-header--center">
      {%- if section.settings.subheading != blank -%}
        <p class="section-header__subheading">{{ section.settings.subheading }}</p>
      {%- endif -%}
      {%- if section.settings.heading != blank -%}
        <h2 class="section-header__heading">{{ section.settings.heading }}</h2>
      {%- endif -%}
    </div>

    {%- if section.blocks.size > 0 -%}
      <ul class="age-categories__grid age-categories__grid--{{ section.settings.columns }}">
        {%- for block in section.blocks -%}
          {%- assign coll = block.settings.collection -%}
          <li class="age-categories__item" {{ block.shopify_attributes }}>
            <a class="age-categories__card" href="{% if coll != blank %}{{ coll.url }}{% else %}#{% endif %}">
              <div class="age-categories__media">
                {%- if block.settings.image != blank -%}
                  {{
                    block.settings.image
                    | image_url: width: 500
                    | image_tag:
                      class: 'age-categories__image',
                      loading: 'lazy',
                      sizes: '(min-width: 750px) 20vw, 45vw',
                      widths: '200, 300, 400, 500',
                      alt: block.settings.title
                  }}
                {%- elsif coll != blank and coll.featured_image -%}
                  {{
                    coll.featured_image
                    | image_url: width: 500
                    | image_tag: class: 'age-categories__image', loading: 'lazy', alt: block.settings.title
                  }}
                {%- else -%}
                  <span class="age-categories__placeholder placeholder" aria-hidden="true"></span>
                {%- endif -%}
              </div>
              <div class="age-categories__content">
                <h3 class="age-categories__title">{{ block.settings.title }}</h3>
                {%- if block.settings.subtitle != blank -%}
                  <p class="age-categories__subtitle">{{ block.settings.subtitle }}</p>
                {%- endif -%}
              </div>
            </a>
          </li>
        {%- endfor -%}
      </ul>
    {%- endif -%}
  </div>
</section>

{% schema %}
{
  "name": "Comprar por edad",
  "tag": "section",
  "settings": [
    {
      "type": "text",
      "id": "subheading",
      "label": "Subtítulo",
      "default": "Encuentra la talla perfecta"
    },
    {
      "type": "text",
      "id": "heading",
      "label": "Título",
      "default": "Comprar por edad"
    },
    {
      "type": "range",
      "id": "columns",
      "min": 2,
      "max": 5,
      "step": 1,
      "label": "Columnas en escritorio",
      "default": 5
    }
  ],
  "blocks": [
    {
      "type": "category",
      "name": "Categoría",
      "settings": [
        { "type": "text", "id": "title", "label": "Título", "default": "Categoría" },
        { "type": "text", "id": "subtitle", "label": "Rango / descripción", "default": "" },
        { "type": "collection", "id": "collection", "label": "Colección" },
        { "type": "image_picker", "id": "image", "label": "Imagen (opcional)" }
      ]
    }
  ],
  "presets": [
    {
      "name": "Comprar por edad",
      "blocks": [
        { "type": "category", "settings": { "title": "Recién nacido", "subtitle": "RN · Prematuro" } },
        { "type": "category", "settings": { "title": "Bebé", "subtitle": "0 a 12 meses" } },
        { "type": "category", "settings": { "title": "Niño pequeño", "subtitle": "1 a 3 años" } },
        { "type": "category", "settings": { "title": "Niño", "subtitle": "4 a 8 años" } },
        { "type": "category", "settings": { "title": "Accesorios", "subtitle": "Gorros, mantas y más" } }
      ]
    }
  ]
}
{% endschema %}

```

---

## `sections/announcement-bar.liquid`

```liquid
{%- if section.settings.message != blank -%}
  <div class="announcement-bar" role="region" aria-label="{{ section.settings.announcement_label }}">
    <p class="announcement-bar__text">
      {{ section.settings.message }}
      {%- if section.settings.link != blank and section.settings.link_label != blank -%}
        <a href="{{ section.settings.link }}" class="announcement-bar__link">{{ section.settings.link_label }}</a>
      {%- endif -%}
    </p>
  </div>
{%- endif -%}

{% schema %}
{
  "name": "Barra de anuncios",
  "settings": [
    {
      "type": "text",
      "id": "announcement_label",
      "label": "Etiqueta de accesibilidad",
      "default": "Anuncio"
    },
    {
      "type": "text",
      "id": "message",
      "label": "Mensaje",
      "default": "Ropa y accesorios de RN a 8 años · Envío gratis desde 50 €"
    },
    {
      "type": "url",
      "id": "link",
      "label": "Enlace"
    },
    {
      "type": "text",
      "id": "link_label",
      "label": "Texto del enlace",
      "default": "Ver más"
    }
  ]
}
{% endschema %}

```

---

## `sections/featured-collection.liquid`

```liquid
{%- assign collection = section.settings.collection -%}

<section class="featured-collection section-spacing">
  <div class="page-width">
    <div class="section-header">
      {%- if section.settings.subheading != blank -%}
        <p class="section-header__subheading">{{ section.settings.subheading }}</p>
      {%- endif -%}
      {%- if section.settings.heading != blank -%}
        <h2 class="section-header__heading">{{ section.settings.heading }}</h2>
      {%- endif -%}
      {%- if section.settings.show_view_all and collection != blank -%}
        <a href="{{ collection.url }}" class="section-header__link">{{ 'collections.view_all' | t }}</a>
      {%- endif -%}
    </div>

    {%- if collection != blank and collection.products_count > 0 -%}
      <ul class="product-grid product-grid--{{ section.settings.columns }}">
        {%- for product in collection.products limit: section.settings.products_to_show -%}
          <li class="product-grid__item">
            {% render 'product-card', product: product %}
          </li>
        {%- endfor -%}
      </ul>
    {%- else -%}
      <ul class="product-grid product-grid--{{ section.settings.columns }}">
        {%- for i in (1..section.settings.products_to_show) -%}
          <li class="product-grid__item">
            <div class="product-card product-card--placeholder">
              <div class="product-card__media placeholder"></div>
              <p class="product-card__title">Conjunto bebé algodón</p>
              <p class="product-card__price">€0,00</p>
            </div>
          </li>
        {%- endfor -%}
      </ul>
    {%- endif -%}
  </div>
</section>

{% schema %}
{
  "name": "Colección destacada",
  "tag": "section",
  "settings": [
    {
      "type": "text",
      "id": "subheading",
      "label": "Subtítulo",
      "default": "Temporada actual"
    },
    {
      "type": "text",
      "id": "heading",
      "label": "Título",
      "default": "Lo más nuevo"
    },
    {
      "type": "collection",
      "id": "collection",
      "label": "Colección"
    },
    {
      "type": "range",
      "id": "products_to_show",
      "min": 2,
      "max": 12,
      "step": 1,
      "label": "Productos a mostrar",
      "default": 4
    },
    {
      "type": "range",
      "id": "columns",
      "min": 2,
      "max": 4,
      "step": 1,
      "label": "Columnas en escritorio",
      "default": 4
    },
    {
      "type": "checkbox",
      "id": "show_view_all",
      "label": "Mostrar enlace Ver todo",
      "default": true
    }
  ],
  "presets": [
    {
      "name": "Colección destacada"
    }
  ]
}
{% endschema %}

```

---

## `sections/footer.liquid`

```liquid
<footer class="footer">
  <div class="footer__inner page-width">
    <div class="footer__grid">
      <div class="footer__brand">
        {%- if section.settings.logo != blank -%}
          {{ section.settings.logo | image_url: width: 200 | image_tag: class: 'footer__logo', alt: shop.name }}
        {%- else -%}
          <p class="footer__shop-name">{{ shop.name }}</p>
        {%- endif -%}
        {%- if section.settings.description != blank -%}
          <p class="footer__description">{{ section.settings.description }}</p>
        {%- endif -%}
      </div>

      {%- if section.settings.menu.links.size > 0 -%}
        <div class="footer__column">
          <h3 class="footer__heading">{{ section.settings.menu_title }}</h3>
          <ul class="footer__links">
            {%- for link in section.settings.menu.links -%}
              <li><a href="{{ link.url }}">{{ link.title }}</a></li>
            {%- endfor -%}
          </ul>
        </div>
      {%- endif -%}

      <div class="footer__column">
        <h3 class="footer__heading">{{ section.settings.contact_title }}</h3>
        {%- if shop.email != blank -%}
          <p><a href="mailto:{{ shop.email }}">{{ shop.email }}</a></p>
        {%- endif -%}
        <ul class="footer__social">
          {%- if settings.social_instagram != blank -%}
            <li><a href="{{ settings.social_instagram }}" target="_blank" rel="noopener">Instagram</a></li>
          {%- endif -%}
          {%- if settings.social_facebook != blank -%}
            <li><a href="{{ settings.social_facebook }}" target="_blank" rel="noopener">Facebook</a></li>
          {%- endif -%}
          {%- if settings.social_whatsapp != blank -%}
            <li>
              <a href="https://wa.me/{{ settings.social_whatsapp }}" target="_blank" rel="noopener">WhatsApp</a>
            </li>
          {%- endif -%}
        </ul>
      </div>
    </div>

    <div class="footer__bottom">
      <p class="footer__copyright">
        {{ 'footer.copyright' | t: year: 'now' | date: '%Y', shop_name: shop.name }}
      </p>
      <div class="footer__payment">
        {%- for type in shop.enabled_payment_types -%}
          {{ type | payment_type_svg_tag: class: 'footer__payment-icon' }}
        {%- endfor -%}
      </div>
    </div>
  </div>
</footer>

{% schema %}
{
  "name": "Pie de página",
  "settings": [
    {
      "type": "image_picker",
      "id": "logo",
      "label": "Logo"
    },
    {
      "type": "textarea",
      "id": "description",
      "label": "Descripción",
      "default": "Ropa y accesorios para bebés y niños de recién nacido a 8 años. Calidad, comodidad y estilo en cada prenda."
    },
    {
      "type": "text",
      "id": "menu_title",
      "label": "Título del menú",
      "default": "Tienda"
    },
    {
      "type": "link_list",
      "id": "menu",
      "label": "Menú del pie",
      "default": "footer"
    },
    {
      "type": "text",
      "id": "contact_title",
      "label": "Título contacto",
      "default": "Contacto"
    }
  ]
}
{% endschema %}

```

---

## `sections/header.liquid`

```liquid
<header class="header" data-header>
  <div class="header__inner page-width">
    <button
      type="button"
      class="header__menu-toggle"
      aria-label="{{ 'accessibility.menu' | t }}"
      aria-expanded="false"
      data-menu-toggle
    >
      <span class="header__menu-icon"></span>
    </button>

    <div class="header__logo">
      <a href="{{ routes.root_url }}" class="header__logo-link">
        {%- if section.settings.logo != blank -%}
          {{
            section.settings.logo
            | image_url: width: 280
            | image_tag: class: 'header__logo-image', alt: shop.name, widths: '140, 200, 280'
          }}
        {%- else -%}
          <span class="header__logo-text">{{ shop.name }}</span>
        {%- endif -%}
      </a>
    </div>

    <nav class="header__nav" data-nav aria-label="{{ 'header.menu' | t }}">
      <ul class="header__nav-list">
        {%- for link in section.settings.menu.links -%}
          <li class="header__nav-item">
            <a href="{{ link.url }}" class="header__nav-link{% if link.active %} is-active{% endif %}">
              {{ link.title }}
            </a>
          </li>
        {%- endfor -%}
      </ul>
    </nav>

    <div class="header__actions">
      <a href="{{ routes.search_url }}" class="header__action" aria-label="{{ 'header.search' | t }}">
        {% render 'icon-search' %}
      </a>
      <button
        type="button"
        class="header__action header__cart-toggle"
        aria-label="{{ 'header.cart' | t }}"
        data-cart-toggle
      >
        {% render 'icon-cart' %}
        <span class="header__cart-count" data-cart-count{% if cart.item_count == 0 %} hidden{% endif %}>
          {{ cart.item_count }}
        </span>
      </button>
    </div>
  </div>

  <div class="header__mobile-nav" data-mobile-nav hidden>
    <ul class="header__mobile-list">
      {%- for link in section.settings.menu.links -%}
        <li>
          <a href="{{ link.url }}" class="header__mobile-link">{{ link.title }}</a>
        </li>
      {%- endfor -%}
    </ul>
  </div>
</header>

{% schema %}
{
  "name": "Cabecera",
  "settings": [
    {
      "type": "image_picker",
      "id": "logo",
      "label": "Logo"
    },
    {
      "type": "link_list",
      "id": "menu",
      "label": "Menú",
      "default": "main-menu"
    }
  ]
}
{% endschema %}

```

---

## `sections/hero-banner.liquid`

```liquid
<section class="hero section-hero" {% if section.settings.image != blank %}style="--hero-overlay: {{ section.settings.overlay_opacity | divided_by: 100.0 }}"{% endif %}>
  <div class="hero__media">
    {%- if section.settings.image != blank -%}
      {{
        section.settings.image
        | image_url: width: 2000
        | image_tag:
          class: 'hero__image',
          loading: 'eager',
          sizes: '100vw',
          widths: '750, 1100, 1500, 2000',
          alt: section.settings.image.alt | default: section.settings.heading
      }}
    {%- else -%}
      <div class="hero__placeholder" aria-hidden="true"></div>
    {%- endif -%}
    <div class="hero__overlay"></div>
  </div>

  <div class="hero__content page-width">
    {%- if section.settings.subheading != blank -%}
      <p class="hero__subheading">{{ section.settings.subheading }}</p>
    {%- endif -%}
    {%- if section.settings.heading != blank -%}
      <h1 class="hero__heading">{{ section.settings.heading }}</h1>
    {%- endif -%}
    {%- if section.settings.text != blank -%}
      <p class="hero__text">{{ section.settings.text }}</p>
    {%- endif -%}
    {%- if section.settings.button_label != blank -%}
      <a href="{{ section.settings.button_link }}" class="button button--primary hero__button">
        {{ section.settings.button_label }}
      </a>
    {%- endif -%}
  </div>
</section>

{% schema %}
{
  "name": "Banner principal",
  "tag": "section",
  "class": "section-hero",
  "settings": [
    {
      "type": "image_picker",
      "id": "image",
      "label": "Imagen de fondo"
    },
    {
      "type": "range",
      "id": "overlay_opacity",
      "min": 0,
      "max": 80,
      "step": 5,
      "unit": "%",
      "label": "Opacidad del overlay",
      "default": 35
    },
    {
      "type": "text",
      "id": "subheading",
      "label": "Subtítulo",
      "default": "Ropa y accesorios · RN a 8 años"
    },
    {
      "type": "text",
      "id": "heading",
      "label": "Título",
      "default": "Dolce Antonella"
    },
    {
      "type": "textarea",
      "id": "text",
      "label": "Texto",
      "default": "Moda infantil suave y cómoda para cada etapa: desde recién nacido hasta los 8 años, con accesorios para completar el look."
    },
    {
      "type": "text",
      "id": "button_label",
      "label": "Texto del botón",
      "default": "Ver tienda"
    },
    {
      "type": "url",
      "id": "button_link",
      "label": "Enlace del botón"
    }
  ],
  "presets": [
    {
      "name": "Banner principal"
    }
  ]
}
{% endschema %}

```

---

## `sections/image-with-text.liquid`

```liquid
<section class="image-with-text section-spacing">
  <div class="page-width">
    <div class="image-with-text__grid{% if section.settings.layout == 'text_first' %} image-with-text__grid--reverse{% endif %}">
      <div class="image-with-text__media">
        {%- if section.settings.image != blank -%}
          {{
            section.settings.image
            | image_url: width: 1200
            | image_tag: class: 'image-with-text__image', loading: 'lazy', sizes: '(min-width: 990px) 50vw, 100vw', widths: '400, 600, 800, 1200'
          }}
        {%- else -%}
          <div class="image-with-text__placeholder placeholder"></div>
        {%- endif -%}
      </div>
      <div class="image-with-text__content">
        {%- if section.settings.subheading != blank -%}
          <p class="image-with-text__subheading">{{ section.settings.subheading }}</p>
        {%- endif -%}
        {%- if section.settings.heading != blank -%}
          <h2 class="image-with-text__heading">{{ section.settings.heading }}</h2>
        {%- endif -%}
        {%- if section.settings.text != blank -%}
          <div class="image-with-text__text rte">{{ section.settings.text }}</div>
        {%- endif -%}
        {%- if section.settings.button_label != blank -%}
          <a href="{{ section.settings.button_link }}" class="button button--secondary">
            {{ section.settings.button_label }}
          </a>
        {%- endif -%}
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Imagen con texto",
  "tag": "section",
  "settings": [
    {
      "type": "image_picker",
      "id": "image",
      "label": "Imagen"
    },
    {
      "type": "select",
      "id": "layout",
      "label": "Disposición",
      "options": [
        { "value": "image_first", "label": "Imagen primero" },
        { "value": "text_first", "label": "Texto primero" }
      ],
      "default": "image_first"
    },
    {
      "type": "text",
      "id": "subheading",
      "label": "Subtítulo",
      "default": "Para los más pequeños"
    },
    {
      "type": "text",
      "id": "heading",
      "label": "Título",
      "default": "Ropa que crece con ellos"
    },
    {
      "type": "richtext",
      "id": "text",
      "label": "Texto",
      "default": "<p>Prendas pensadas para la piel delicada del bebé y la comodidad del niño en el día a día. Desde bodies de RN hasta looks de 8 años, más accesorios.</p>"
    },
    {
      "type": "text",
      "id": "button_label",
      "label": "Texto del botón",
      "default": "Ver colecciones"
    },
    {
      "type": "url",
      "id": "button_link",
      "label": "Enlace"
    }
  ],
  "presets": [
    {
      "name": "Imagen con texto"
    }
  ]
}
{% endschema %}

```

---

## `sections/main-404.liquid`

```liquid
<section class="main-404 section-spacing">
  <div class="page-width main-404__inner">
    <h1 class="main-404__title">{{ 'general.404.title' | t }}</h1>
    <p class="main-404__text">{{ 'general.404.subtext' | t }}</p>
    <a href="{{ routes.root_url }}" class="button button--primary">{{ 'general.404.back_home' | t }}</a>
  </div>
</section>

{% schema %}
{
  "name": "Página 404",
  "tag": "section",
  "settings": []
}
{% endschema %}

```

---

## `sections/main-cart.liquid`

```liquid
<section class="main-cart section-spacing">
  <div class="page-width">
    <h1 class="main-cart__title">{{ 'cart.title' | t }}</h1>

    {%- if cart.item_count == 0 -%}
      <p class="main-cart__empty">{{ 'cart.empty' | t }}</p>
      <a href="{{ routes.all_products_collection_url }}" class="button button--secondary">{{ 'cart.continue_shopping' | t }}</a>
    {%- else -%}
      <form action="{{ routes.cart_url }}" method="post" class="main-cart__form" id="cart">
        <table class="main-cart__table">
          <thead>
            <tr>
              <th colspan="2">{{ 'cart.line_product' | t }}</th>
              <th>{{ 'cart.quantity' | t }}</th>
              <th>{{ 'cart.line_total' | t }}</th>
            </tr>
          </thead>
          <tbody>
            {%- for item in cart.items -%}
              <tr class="main-cart__row">
                <td class="main-cart__thumb">
                  {%- if item.image -%}
                    {{ item.image | image_url: width: 160 | image_tag: loading: 'lazy', alt: item.title }}
                  {%- endif -%}
                </td>
                <td class="main-cart__details">
                  <a href="{{ item.url }}" class="main-cart__product-title">{{ item.product.title }}</a>
                  {%- unless item.product.has_only_default_variant -%}
                    <p class="main-cart__variant">{{ item.variant.title }}</p>
                  {%- endunless -%}
                  <a href="{{ item.url_to_remove }}" class="main-cart__remove">{{ 'cart.remove' | t }}</a>
                </td>
                <td class="main-cart__qty">
                  <input type="number" name="updates[]" value="{{ item.quantity }}" min="0" aria-label="{{ 'cart.quantity' | t }}">
                </td>
                <td class="main-cart__total">{{ item.final_line_price | money }}</td>
              </tr>
            {%- endfor -%}
          </tbody>
        </table>

        <div class="main-cart__footer">
          <button type="submit" name="update" class="button button--secondary">{{ 'cart.update' | t }}</button>
          <p class="main-cart__subtotal">
            {{ 'cart.subtotal' | t }}: <strong>{{ cart.total_price | money }}</strong>
          </p>
          <button type="submit" name="checkout" class="button button--primary">{{ 'cart.checkout' | t }}</button>
        </div>
      </form>
    {%- endif -%}
  </div>
</section>

{% schema %}
{
  "name": "Carrito principal",
  "tag": "section",
  "settings": []
}
{% endschema %}

```

---

## `sections/main-collection.liquid`

```liquid
{%- paginate collection.products by section.settings.products_per_page -%}
<section class="main-collection section-spacing">
  <div class="page-width">
    <header class="main-collection__header">
      <h1 class="main-collection__title">{{ collection.title }}</h1>
      {%- if collection.description != blank -%}
        <div class="main-collection__description rte">{{ collection.description }}</div>
      {%- endif -%}
    </header>

    {%- if collection.products_count > 0 -%}
      <ul class="product-grid product-grid--{{ section.settings.columns }}">
        {%- for product in collection.products -%}
          <li class="product-grid__item">
            {% render 'product-card', product: product %}
          </li>
        {%- endfor -%}
      </ul>

      {%- if paginate.pages > 1 -%}
        <nav class="pagination" aria-label="{{ 'general.pagination.label' | t }}">
          {%- if paginate.previous -%}
            <a href="{{ paginate.previous.url }}" class="pagination__link">{{ 'general.pagination.previous' | t }}</a>
          {%- endif -%}
          <span class="pagination__status">{{ paginate.current_page }} / {{ paginate.pages }}</span>
          {%- if paginate.next -%}
            <a href="{{ paginate.next.url }}" class="pagination__link">{{ 'general.pagination.next' | t }}</a>
          {%- endif -%}
        </nav>
      {%- endif -%}
    {%- else -%}
      <p class="main-collection__empty">{{ 'collections.empty' | t }}</p>
    {%- endif -%}
  </div>
</section>
{%- endpaginate -%}

{% schema %}
{
  "name": "Colección principal",
  "tag": "section",
  "settings": [
    {
      "type": "range",
      "id": "products_per_page",
      "min": 4,
      "max": 24,
      "step": 4,
      "label": "Productos por página",
      "default": 12
    },
    {
      "type": "range",
      "id": "columns",
      "min": 2,
      "max": 4,
      "step": 1,
      "label": "Columnas en escritorio",
      "default": 4
    }
  ]
}
{% endschema %}

```

---

## `sections/main-page.liquid`

```liquid
<section class="main-page section-spacing">
  <div class="page-width">
    <h1 class="main-page__title">{{ page.title }}</h1>
    <div class="main-page__content rte">{{ page.content }}</div>
  </div>
</section>

{% schema %}
{
  "name": "Página principal",
  "tag": "section",
  "settings": []
}
{% endschema %}

```

---

## `sections/main-product.liquid`

```liquid
<section class="main-product section-spacing" id="Product-{{ section.id }}">
  <div class="page-width main-product__grid">
    <div class="main-product__media">
      {%- if product.featured_media -%}
        <div class="main-product__featured">
          {{
            product.featured_media
            | image_url: width: 1400
            | image_tag:
              loading: 'eager',
              class: 'main-product__image',
              sizes: '(min-width: 990px) 50vw, 100vw',
              widths: '400, 600, 800, 1100, 1400',
              alt: product.featured_media.alt | escape
          }}
        </div>
      {%- else -%}
        <div class="main-product__placeholder placeholder"></div>
      {%- endif -%}
    </div>

    <div class="main-product__info">
      <h1 class="main-product__title">{{ product.title }}</h1>
      {%- if section.settings.show_vendor and product.vendor != blank -%}
        <p class="main-product__vendor">{{ product.vendor }}</p>
      {%- endif -%}
      <div class="main-product__price">{% render 'price', product: product %}</div>

      {%- if product.description != blank -%}
        <div class="main-product__description rte">{{ product.description }}</div>
      {%- endif -%}

      {%- if section.settings.size_guide != blank -%}
        <div class="main-product__size-guide rte">
          <h3 class="main-product__size-guide-title">{{ section.settings.size_guide_heading }}</h3>
          {{ section.settings.size_guide }}
        </div>
      {%- endif -%}

      {%- assign product_form_id = 'product-form-' | append: section.id -%}
      {%- form 'product', product, id: product_form_id, class: 'main-product__form js-product-form' -%}
        <input type="hidden" name="id" value="{{ product.selected_or_first_available_variant.id }}" data-variant-id-input>

        {%- unless product.has_only_default_variant -%}
          <div class="main-product__variants">
            {%- for option in product.options_with_values -%}
              <div class="main-product__option">
                <label class="main-product__option-label" for="Option-{{ section.id }}-{{ forloop.index0 }}">{{ option.name }}</label>
                <select
                  id="Option-{{ section.id }}-{{ forloop.index0 }}"
                  class="main-product__select"
                  data-option-position="{{ option.position }}"
                  data-variant-select
                >
                  {%- for value in option.values -%}
                    <option
                      value="{{ value | escape }}"
                      {% if option.selected_value == value %}selected{% endif %}
                    >
                      {{ value }}
                    </option>
                  {%- endfor -%}
                </select>
              </div>
            {%- endfor -%}
          </div>
          <script type="application/json" data-product-json>{{ product | json }}</script>
        {%- endunless -%}

        <label class="main-product__qty-label" for="Quantity-{{ section.id }}">{{ 'products.quantity' | t }}</label>
        <input
          id="Quantity-{{ section.id }}"
          type="number"
          name="quantity"
          value="1"
          min="1"
          class="main-product__qty"
        >

        <button
          type="submit"
          name="add"
          class="button button--primary main-product__submit"
          {% unless product.available %}disabled{% endunless %}
          data-add-to-cart
        >
          {%- if product.available -%}
            {{ 'products.add_to_cart' | t }}
          {%- else -%}
            {{ 'products.sold_out' | t }}
          {%- endif -%}
        </button>
      {%- endform -%}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Producto principal",
  "tag": "section",
  "settings": [
    {"type":"text","id":"size_guide_heading","label":"Titulo guia de tallas","default":"Guia de tallas"},
    {"type":"richtext","id":"size_guide","label":"Guia de tallas (opcional)","info":"Tabla o consejos RN a 8 anos"},
    {
      "type": "checkbox",
      "id": "show_vendor",
      "label": "Mostrar marca",
      "default": true
    }
  ]
}
{% endschema %}

```

---

## `sections/newsletter.liquid`

```liquid
<section class="newsletter section-spacing">
  <div class="page-width newsletter__inner">
    <div class="newsletter__content">
      {%- if section.settings.heading != blank -%}
        <h2 class="newsletter__heading">{{ section.settings.heading }}</h2>
      {%- endif -%}
      {%- if section.settings.subtext != blank -%}
        <p class="newsletter__subtext">{{ section.settings.subtext }}</p>
      {%- endif -%}
    </div>
    {% form 'customer', class: 'newsletter__form' %}
      <input type="hidden" name="contact[tags]" value="newsletter">
      <div class="newsletter__fields">
        <label class="visually-hidden" for="newsletter-email-{{ section.id }}">{{ 'newsletter.email_placeholder' | t }}</label>
        <input
          id="newsletter-email-{{ section.id }}"
          type="email"
          name="contact[email]"
          value="{{ form.email }}"
          autocorrect="off"
          autocapitalize="off"
          autocomplete="email"
          placeholder="{{ 'newsletter.email_placeholder' | t }}"
          required
          class="newsletter__input"
        >
        <button type="submit" class="button button--primary newsletter__submit">{{ section.settings.button_label }}</button>
      </div>
      {%- if form.posted_successfully? -%}
        <p class="newsletter__message newsletter__message--success">{{ 'newsletter.success' | t }}</p>
      {%- elsif form.errors -%}
        <p class="newsletter__message newsletter__message--error">{{ form.errors | default_errors }}</p>
      {%- endif -%}
    {% endform %}
  </div>
</section>

{% schema %}
{
  "name": "Boletín",
  "tag": "section",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Título",
      "default": "Únete a nuestra lista"
    },
    {
      "type": "textarea",
      "id": "subtext",
      "label": "Texto",
      "default": "Novedades de temporada, guías de tallas y ofertas en ropa y accesorios infantiles."
    },
    {
      "type": "text",
      "id": "button_label",
      "label": "Texto del botón",
      "default": "Suscribirme"
    }
  ],
  "presets": [
    {
      "name": "Boletín"
    }
  ]
}
{% endschema %}

```

---

## `snippets/cart-drawer.liquid`

```liquid
<div id="CartDrawer" class="cart-drawer" data-cart-drawer aria-hidden="true" hidden>
  <div class="cart-drawer__overlay" data-cart-close tabindex="-1"></div>
  <div class="cart-drawer__panel" role="dialog" aria-labelledby="cart-drawer-title" aria-modal="true">
    <div class="cart-drawer__header">
      <h2 id="cart-drawer-title" class="cart-drawer__title">{{ 'cart.title' | t }}</h2>
      <button type="button" class="cart-drawer__close" data-cart-close aria-label="{{ 'accessibility.close' | t }}">
        <span aria-hidden="true">&times;</span>
      </button>
    </div>
    <div class="cart-drawer__body" data-cart-drawer-body>
      {%- if cart.item_count == 0 -%}
        <p class="cart-drawer__empty">{{ 'cart.empty' | t }}</p>
        <a href="{{ routes.all_products_collection_url }}" class="button button--secondary">{{ 'cart.continue_shopping' | t }}</a>
      {%- else -%}
        <ul class="cart-drawer__items">
          {%- for item in cart.items -%}
            <li class="cart-drawer__item">
              <div class="cart-drawer__item-media">
                {%- if item.image -%}
                  <a href="{{ item.url }}">{{ item.image | image_url: width: 160 | image_tag: loading: 'lazy', alt: item.title }}</a>
                {%- endif -%}
              </div>
              <div class="cart-drawer__item-details">
                <a href="{{ item.url }}" class="cart-drawer__item-title">{{ item.product.title }}</a>
                {%- unless item.product.has_only_default_variant -%}
                  <p class="cart-drawer__item-variant">{{ item.variant.title }}</p>
                {%- endunless -%}
                <p class="cart-drawer__item-meta">{{ item.quantity }} × {{ item.final_price | money }}</p>
                <p class="cart-drawer__item-price">{{ item.final_line_price | money }}</p>
                <a href="{{ item.url_to_remove }}" class="cart-drawer__remove">{{ 'cart.remove' | t }}</a>
              </div>
            </li>
          {%- endfor -%}
        </ul>
      {%- endif -%}
    </div>
    <div class="cart-drawer__footer" data-cart-footer{% if cart.item_count == 0 %} hidden{% endif %}>
      <p class="cart-drawer__subtotal">
        <span>{{ 'cart.subtotal' | t }}</span>
        <strong data-cart-subtotal>{{ cart.total_price | money }}</strong>
      </p>
      <form action="{{ routes.cart_url }}" method="post" class="cart-drawer__checkout-form">
        <button type="submit" name="checkout" class="button button--primary cart-drawer__checkout">{{ 'cart.checkout' | t }}</button>
      </form>
      <a href="{{ routes.cart_url }}" class="cart-drawer__view-cart">{{ 'cart.view_full' | t }}</a>
    </div>
  </div>
</div>
<script>
  window.themeStrings = {
    cartEmpty: {{ 'cart.empty' | json }},
    continueShopping: {{ 'cart.continue_shopping' | json }},
    remove: {{ 'cart.remove' | json }},
    addToCart: {{ 'products.add_to_cart' | json }},
    soldOut: {{ 'products.sold_out' | json }},
    collectionsUrl: {{ routes.all_products_collection_url | json }}
  };
</script>

```

---

## `snippets/icon-cart.liquid`

```liquid
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
  <path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M6 6L5 3H2"/>
</svg>

```

---

## `snippets/icon-search.liquid`

```liquid
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
  <circle cx="11" cy="11" r="7"/><path d="M20 20l-3-3"/>
</svg>

```

---

## `snippets/meta-tags.liquid`

```liquid
{% comment %} Open Graph and Twitter cards {% endcomment %}
<meta property="og:site_name" content="{{ shop.name | escape }}">
<meta property="og:url" content="{{ canonical_url }}">
<meta property="og:title" content="{{ page_title | escape }}">
<meta property="og:type" content="website">
{%- if page_image -%}
  <meta property="og:image" content="{{ page_image | image_url: width: 1200 }}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
{%- endif -%}
{%- if page_description -%}
  <meta property="og:description" content="{{ page_description | escape }}">
{%- endif -%}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{{ page_title | escape }}">
{%- if page_description -%}
  <meta name="twitter:description" content="{{ page_description | escape }}">
{%- endif -%}

```

---

## `snippets/price.liquid`

```liquid
{%- liquid
  assign compare_at = product.compare_at_price
  assign price = product.price
  assign on_sale = false
  if compare_at > price
    assign on_sale = true
  endif
-%}

<span class="price{% if on_sale %} price--on-sale{% endif %}">
  {%- if product.price_varies -%}
    <span class="price__from">{{ 'products.from_price' | t: price: product.price_min | money }}</span>
  {%- else -%}
    <span class="price__regular">{{ price | money }}</span>
  {%- endif -%}
  {%- if on_sale -%}
    <s class="price__compare">{{ compare_at | money }}</s>
  {%- endif -%}
</span>

```

---

## `snippets/product-card.liquid`

```liquid
<article class="product-card">
  <a href="{{ product.url }}" class="product-card__link">
    <div class="product-card__media">
      {%- if product.featured_image -%}
        {{
          product.featured_image
          | image_url: width: 600
          | image_tag:
            class: 'product-card__image',
            loading: 'lazy',
            sizes: '(min-width: 990px) 25vw, 50vw',
            widths: '300, 400, 500, 600',
            alt: product.featured_image.alt | escape
        }}
      {%- else -%}
        <div class="product-card__placeholder placeholder"></div>
      {%- endif -%}
      {%- unless product.available -%}
        <span class="product-card__badge">{{ 'products.sold_out' | t }}</span>
      {%- endunless -%}
    </div>
    <h3 class="product-card__title">{{ product.title }}</h3>
    {%- for option in product.options_with_values -%}
      {%- assign on = option.name | downcase -%}
      {%- if on == 'talla' or on == 'size' or on == 'tamaño' or on == 'tamano' -%}
        <p class="product-card__sizes">{{ option.values | join: ', ' }}</p>
      {%- endif -%}
    {%- endfor -%}
    {% render 'price', product: product %}
  </a>
</article>

```

---

## `templates/404.json`

```json
{
  "sections": {
    "main": {
      "type": "main-404",
      "settings": {}
    }
  },
  "order": [
    "main"
  ]
}
```

---

## `templates/cart.json`

```json
{
  "sections": {
    "main": {
      "type": "main-cart",
      "settings": {}
    }
  },
  "order": [
    "main"
  ]
}
```

---

## `templates/collection.json`

```json
{
  "sections": {
    "main": {
      "type": "main-collection",
      "settings": {}
    }
  },
  "order": [
    "main"
  ]
}
```

---

## `templates/index.json`

```json
{
  "sections": {
    "hero": { "type": "hero-banner", "settings": {} },
    "ages": {
      "type": "age-categories",
      "settings": {},
      "blocks": {
        "rn": { "type": "category", "settings": { "title": "Recién nacido", "subtitle": "RN · Prematuro" } },
        "baby": { "type": "category", "settings": { "title": "Bebé", "subtitle": "0 a 12 meses" } },
        "toddler": { "type": "category", "settings": { "title": "Niño pequeño", "subtitle": "1 a 3 años" } },
        "kid": { "type": "category", "settings": { "title": "Niño", "subtitle": "4 a 8 años" } },
        "accessories": { "type": "category", "settings": { "title": "Accesorios", "subtitle": "Gorros, mantas y más" } }
      },
      "block_order": ["rn", "baby", "toddler", "kid", "accessories"]
    },
    "featured": { "type": "featured-collection", "settings": {} },
    "story": { "type": "image-with-text", "settings": {} },
    "newsletter": { "type": "newsletter", "settings": {} }
  },
  "order": ["hero", "ages", "featured", "story", "newsletter"]
}

```

---

## `templates/page.json`

```json
{
  "sections": {
    "main": {
      "type": "main-page",
      "settings": {}
    }
  },
  "order": [
    "main"
  ]
}
```

---

## `templates/product.json`

```json
{
  "sections": {
    "main": {
      "type": "main-product",
      "settings": {}
    }
  },
  "order": [
    "main"
  ]
}
```
