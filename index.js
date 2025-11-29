(() => {
  function CountOne() {
    const numberEl = document.querySelector('h3');
    if (!numberEl) {
      console.warn('Elemen <h3> tidak ditemukan untuk di-increment.');
      return;
    }

    const text = (numberEl.textContent || '').trim();
    const current = parseInt(text, 10);
    const safeCurrent = Number.isNaN(current) ? 0 : current;

    numberEl.textContent = String(safeCurrent + 1);
  }

  // Pastikan fungsi tersedia di global window untuk onclick="CountOne()"
  window.CountOne = CountOne;
})();
