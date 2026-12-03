// <coffee-bundle>: pick N coffees, see the bundle price, add them to the cart in one request.
// The discount itself is an automatic discount in Shopify admin; this only shows what the customer will pay.

class CoffeeBundle extends HTMLElement {
  connectedCallback() {
    this.size = Number(this.dataset.size) || 3;
    this.discount = Number(this.dataset.discount) || 0;
    this.boxes = [...this.querySelectorAll('input[name="coffee"]')];
    this.button = this.querySelector('[data-add]');
    if (!this.button) return;
    this.addEventListener('change', () => this.update());
    this.button.addEventListener('click', () => this.add());
    this.update();
  }

  get picked() {
    return this.boxes.filter((b) => b.checked);
  }

  money(cents) {
    const format = this.dataset.moneyFormat || '{{amount}}';
    const amount = (cents / 100).toFixed(2);
    return format.replace(/\{\{\s*amount[a-z_]*\s*\}\}/, amount.replace('.', ','));
  }

  update() {
    const picked = this.picked;
    const full = picked.reduce((sum, b) => sum + Number(b.dataset.price), 0);
    const left = this.size - picked.length;
    // once the set is full, the rest can't be ticked until one is unticked
    this.boxes.forEach((b) => {
      if (!b.checked) b.disabled = left <= 0 || b.closest('.is-sold-out') !== null;
    });

    const status = this.querySelector('[data-status]');
    const total = this.querySelector('[data-total]');
    const was = this.querySelector('[data-full]');
    if (left > 0) {
      status.textContent = picked.length ? `Mai alege ${left}` : `Alege ${this.size} cafele`;
      total.textContent = picked.length ? this.money(full) : '';
      was.textContent = '';
    } else {
      status.textContent = picked.map((b) => b.dataset.title).join(' · ');
      was.textContent = this.discount ? this.money(full) : '';
      total.textContent = this.money(Math.round(full * (1 - this.discount / 100)));
    }
    this.button.disabled = left !== 0;
  }

  async add() {
    const error = this.querySelector('[data-error]');
    error.hidden = true;
    this.button.disabled = true;
    this.button.setAttribute('aria-busy', 'true');
    const bundle = `set-${Date.now().toString(36)}`;
    try {
      const res = await fetch(`${window.Shopify?.routes?.root ?? '/'}cart/add.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // the underscore hides the property from the customer but keeps the set together for the shop
        body: JSON.stringify({ items: this.picked.map((b) => ({ id: Number(b.value), quantity: 1, properties: { _set: bundle } })) }),
      });
      if (!res.ok) throw new Error((await res.json()).description || res.statusText);
      this.picked.forEach((b) => (b.checked = false));
      this.update();
      document.dispatchEvent(new CustomEvent('cart:refresh', { bubbles: true }));
      this.button.textContent = 'Adăugat în coș ✓';
      setTimeout(() => (this.button.textContent = 'Adaugă setul în coș'), 2500);
    } catch (e) {
      error.textContent = `Nu s-a putut adăuga: ${e.message}`;
      error.hidden = false;
    } finally {
      this.button.removeAttribute('aria-busy');
      this.update();
    }
  }
}

if (!customElements.get('coffee-bundle')) customElements.define('coffee-bundle', CoffeeBundle);
