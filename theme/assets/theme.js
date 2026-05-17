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
