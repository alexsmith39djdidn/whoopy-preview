(() => {
  'use strict';

  const BASES = [
    {
      id: 'nevada-sq',
      name: 'Подстолье Невада',
      compatText: 'Квадрат 600 / 700 / 800',
      stock: 326,
      basePrice: 5900,
      discountPrice: 4600,
      compatibleTops: ['top-600', 'top-700', 'top-800', 'top-none'],
      defaultTop: 'top-700',
    },
    {
      id: 'nevada-round',
      name: 'Невада круглое',
      compatText: 'Круг d=700 / d=800',
      stock: 351,
      basePrice: 5750,
      discountPrice: 4600,
      compatibleTops: ['top-d700', 'top-d800', 'top-none'],
      defaultTop: 'top-d800',
    },
    {
      id: 'nevada-double',
      name: 'Невада двойное',
      compatText: 'Большой стол 1200×800',
      stock: 44,
      basePrice: 9300,
      discountPrice: 7990,
      compatibleTops: ['top-big', 'top-none'],
      defaultTop: 'top-big',
    },
    {
      id: 'marco',
      name: 'Подстолье Марко',
      compatText: 'Квадрат 600 / 700',
      stock: 44,
      basePrice: 5450,
      discountPrice: 4710,
      compatibleTops: ['top-600', 'top-700', 'top-none'],
      defaultTop: 'top-700',
    },
    {
      id: 'tampa-sq',
      name: 'Подстолье Тампа',
      compatText: 'Квадрат 700 / 800',
      stock: 143,
      basePrice: 7700,
      discountPrice: 5600,
      compatibleTops: ['top-700', 'top-800', 'top-none'],
      defaultTop: 'top-800',
    },
    {
      id: 'tampa-round',
      name: 'Тампа круглое',
      compatText: 'Круг d=700 / d=800',
      stock: 182,
      basePrice: 7700,
      discountPrice: 5600,
      compatibleTops: ['top-d700', 'top-d800', 'top-none'],
      defaultTop: 'top-d800',
    },
    {
      id: 'tampa-double',
      name: 'Тампа двойное',
      compatText: 'Большой стол 4–6 мест',
      stock: 41,
      basePrice: 12300,
      discountPrice: 9400,
      compatibleTops: ['top-big', 'top-none'],
      defaultTop: 'top-big',
    },
    {
      id: 'montreal',
      name: 'Чугунное Монреаль',
      compatText: 'Квадрат / круг 700–800',
      stock: 14,
      basePrice: 8200,
      discountPrice: 6600,
      compatibleTops: ['top-700', 'top-800', 'top-d700', 'top-d800', 'top-none'],
      defaultTop: 'top-800',
    },
  ];

  const TOPS = [
    {
      id: 'top-600',
      name: 'Профлит 600×600×18',
      sizeText: 'Квадрат · 2 места',
      price: 4023,
      onRequest: false,
    },
    {
      id: 'top-700',
      name: 'Профлит 700×700×18',
      sizeText: 'Квадрат · 2–4 места',
      price: 5438,
      onRequest: false,
    },
    {
      id: 'top-800',
      name: 'Профлит 800×800×18',
      sizeText: 'Квадрат · 4 места',
      price: 6740,
      onRequest: false,
    },
    {
      id: 'top-d800',
      name: 'Профлит круг d=800×18',
      sizeText: 'Круг · 2–4 места',
      price: 7600,
      onRequest: false,
    },
    {
      id: 'top-d700',
      name: 'Профлит круг d=700×18',
      sizeText: 'Круг · 2 места',
      price: 7900,
      onRequest: false,
    },
    {
      id: 'top-big',
      name: 'Большая 1200×800',
      sizeText: 'Для двойных · 4–6 мест',
      price: 0,
      onRequest: true,
    },
  ];

  const CHAIRS = [
    {
      id: 'sofia',
      name: 'Стул София',
      fullName: 'Деревянный венский стул София',
      sub: 'Венский деревянный',
      basePrice: 16200,
      discountPrice: 13450,
    },
    {
      id: 'franz',
      name: 'Стул Франц',
      fullName: 'Деревянный венский стул Франц (мягкое сиденье / венге / орех)',
      sub: 'Мягкое сиденье / венге / орех',
      basePrice: 18990,
      discountPrice: 14960,
    },
    {
      id: 'none',
      name: 'Без стульев',
      fullName: 'Без стульев',
      sub: 'Только столы',
      basePrice: 0,
      discountPrice: 0,
    },
  ];

  const PRESETS = {
    coffee: {
      label: 'Кофейня',
      baseId: 'nevada-sq',
      topId: 'top-700',
      tables: 10,
      chairId: 'sofia',
      chairs: 20,
      mult: 2,
    },
    bistro: {
      label: 'Бистро',
      baseId: 'tampa-round',
      topId: 'top-d800',
      tables: 14,
      chairId: 'franz',
      chairs: 36,
      mult: null,
    },
    custom: {
      label: 'Свой зал',
      baseId: 'tampa-sq',
      topId: 'top-800',
      tables: 12,
      chairId: 'sofia',
      chairs: 24,
      mult: 2,
    },
  };

  const state = {
    preset: 'coffee',
    baseId: 'nevada-sq',
    topId: 'top-700',
    tables: 10,
    chairId: 'sofia',
    chairs: 20,
    mult: 2,
  };

  // DOM refs
  const basesGrid = document.getElementById('bases-grid');
  const topsGrid = document.getElementById('tops-grid');
  const chairsList = document.getElementById('chairs-list');
  const compatPill = document.getElementById('compat-pill');
  const stockNote = document.getElementById('stock-note');
  const stockWarn = document.getElementById('stock-warn');

  const tablesRange = document.getElementById('tables-range');
  const tablesInput = document.getElementById('tables-input');
  const tablesMinus = document.getElementById('tables-minus');
  const tablesPlus = document.getElementById('tables-plus');

  const chairsInput = document.getElementById('chairs-input');
  const chairsMinus = document.getElementById('chairs-minus');
  const chairsPlus = document.getElementById('chairs-plus');
  const chairsQtyRow = document.getElementById('chairs-qty-row');
  const seatsQuick = document.getElementById('seats-quick');

  const smetaTitle = document.getElementById('smeta-title');
  const smetaSeats = document.getElementById('smeta-seats');
  const smetaLines = document.getElementById('smeta-lines');
  const statusBaseText = document.getElementById('status-base-text');
  const statusOrderText = document.getElementById('status-order-text');
  const smetaBasePrice = document.getElementById('smeta-base-price');
  const smetaDiscountPrice = document.getElementById('smeta-discount-price');
  const smetaPerSeat = document.getElementById('smeta-per-seat');
  const smetaSavingBox = document.getElementById('smeta-saving-box');
  const smetaSavingVal = document.getElementById('smeta-saving-val');

  const mobilePrice = document.getElementById('mobile-price');
  const mobileSave = document.getElementById('mobile-save');

  const copyBtn = document.getElementById('copy-smeta-btn');
  const copyLabel = document.getElementById('copy-smeta-label');
  const copyToast = document.getElementById('copy-toast');

  const presetBtns = Array.from(document.querySelectorAll('.preset-btn'));

  function fmt(num) {
    return Math.round(num).toLocaleString('ru-RU').replace(/\u00A0/g, ' ') + ' ₽';
  }

  function plural(n, forms) {
    const abs = Math.abs(n) % 100;
    const n1 = abs % 10;
    if (abs > 10 && abs < 20) return forms[2];
    if (n1 > 1 && n1 < 5) return forms[1];
    if (n1 === 1) return forms[0];
    return forms[2];
  }

  function getBase() {
    return BASES.find((b) => b.id === state.baseId) || BASES[0];
  }

  function getTop() {
    return TOPS.find((t) => t.id === state.topId) || TOPS[0];
  }

  function getChair() {
    return CHAIRS.find((c) => c.id === state.chairId) || CHAIRS[0];
  }

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    state.preset = key;
    state.baseId = p.baseId;
    state.topId = p.topId;
    state.tables = p.tables;
    state.chairId = p.chairId;
    state.chairs = p.chairs;
    state.mult = p.mult;
    renderAll();
  }

  function markCustomIfModified() {
    const p = PRESETS[state.preset];
    if (!p) return;
    const same =
      p.baseId === state.baseId &&
      p.topId === state.topId &&
      p.tables === state.tables &&
      p.chairId === state.chairId &&
      p.chairs === state.chairs;
    if (!same) {
      state.preset = 'custom';
    }
  }

  function renderPresets() {
    presetBtns.forEach((btn) => {
      const active = btn.dataset.preset === state.preset;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderBases() {
    basesGrid.innerHTML = BASES.map((base) => {
      const selected = base.id === state.baseId;
      return `
        <button type="button"
          class="item-card ${selected ? 'is-selected' : ''}"
          data-base-id="${base.id}"
          role="radio"
          aria-checked="${selected}">
          <div class="item-card__top">
            <span class="item-card__name">${base.name}</span>
            <span class="item-card__meta">${base.compatText}</span>
          </div>
          <div class="item-card__bottom">
            <div class="item-price">
              <span class="item-price__now">${fmt(base.discountPrice)}</span>
              <span class="item-price__old">${fmt(base.basePrice)}</span>
            </div>
            <span class="stock-tag">В наличии ${base.stock} шт.</span>
          </div>
        </button>
      `;
    }).join('');
  }

  function renderTops() {
    const base = getBase();
    topsGrid.innerHTML = TOPS.map((top) => {
      const compat = base.compatibleTops.includes(top.id);
      const selected = top.id === state.topId;
      const priceHtml = top.onRequest
        ? `<span class="item-price__now">По запросу</span>`
        : `<span class="item-price__now">${fmt(top.price)}</span>`;
      const badgeHtml = compat
        ? `<span class="compat-tag compat-tag--ok">Совместимо</span>`
        : `<span class="compat-tag compat-tag--no">Другая форма</span>`;
      return `
        <button type="button"
          class="item-card ${selected ? 'is-selected' : ''} ${compat ? '' : 'is-incompat'}"
          data-top-id="${top.id}"
          role="radio"
          aria-checked="${selected}"
          ${compat ? '' : 'disabled'}>
          <div class="item-card__top">
            <span class="item-card__name">${top.name}</span>
            <span class="item-card__meta">${top.sizeText}</span>
          </div>
          <div class="item-card__bottom">
            <div class="item-price">${priceHtml}</div>
            ${badgeHtml}
          </div>
        </button>
      `;
    }).join('');

    const top = getTop();
    if (top.onRequest) {
      compatPill.textContent = `✓ ${base.name} ↔ ${top.name} (цена по запросу)`;
      compatPill.classList.add('is-note');
    } else {
      compatPill.textContent = `✓ Совместимо: ${base.name} ↔ ${top.name}`;
      compatPill.classList.remove('is-note');
    }
  }

  function renderChairs() {
    chairsList.innerHTML = CHAIRS.map((chair) => {
      const selected = chair.id === state.chairId;
      const priceLine =
        chair.id === 'none'
          ? `<span class="chair-card__price">0 ₽</span>`
          : `<div><span class="chair-card__price">${fmt(chair.discountPrice)}</span><span class="chair-card__old">${fmt(chair.basePrice)}</span></div>`;
      return `
        <button type="button"
          class="chair-card ${selected ? 'is-selected' : ''}"
          data-chair-id="${chair.id}"
          role="radio"
          aria-checked="${selected}">
          <div>
            <div class="chair-card__name">${chair.name}</div>
            <div class="chair-card__sub">${chair.sub}</div>
          </div>
          ${priceLine}
        </button>
      `;
    }).join('');

    const noChairs = state.chairId === 'none';
    chairsQtyRow.classList.toggle('is-hidden', noChairs);
    chairsInput.value = noChairs ? 0 : state.chairs;

    Array.from(seatsQuick.querySelectorAll('.chip-btn')).forEach((btn) => {
      const mult = Number(btn.dataset.mult);
      btn.classList.toggle('is-active', !noChairs && state.mult === mult);
    });
  }

  function calcTotals() {
    const base = getBase();
    const top = getTop();
    const chair = getChair();
    const tables = state.tables;
    const chairs = state.chairId === 'none' ? 0 : state.chairs;

    const baseTotalDiscount = base.discountPrice * tables;
    const baseTotalRegular = base.basePrice * tables;

    const topTotal = top.onRequest ? 0 : top.price * tables;

    const chairsTotalDiscount = chair.discountPrice * chairs;
    const chairsTotalRegular = chair.basePrice * chairs;

    const totalDiscount = baseTotalDiscount + topTotal + chairsTotalDiscount;
    const totalRegular = baseTotalRegular + topTotal + chairsTotalRegular;
    const saving = totalRegular - totalDiscount;
    const savingPct = totalRegular > 0 ? (saving / totalRegular) * 100 : 0;

    return {
      base,
      top,
      chair,
      tables,
      chairs,
      baseTotalDiscount,
      baseTotalRegular,
      topTotal,
      chairsTotalDiscount,
      chairsTotalRegular,
      totalDiscount,
      totalRegular,
      saving,
      savingPct,
    };
  }

  function renderControlsAndSmeta() {
    const t = calcTotals();

    tablesRange.value = t.tables;
    tablesInput.value = t.tables;

    if (t.tables <= t.base.stock) {
      stockNote.textContent = `В наличии ${t.base.stock} шт. — хватит на весь зал`;
      stockWarn.hidden = true;
    } else {
      const deficit = t.tables - t.base.stock;
      stockNote.textContent = `На складе ${t.base.stock} шт. (${deficit} шт. под заказ)`;
      stockWarn.hidden = false;
      stockWarn.textContent = `На складе в Москве сейчас ${t.base.stock} шт. модели «${t.base.name}». Оставшиеся ${deficit} шт. менеджер поставит под заказ.`;
    }

    const presetLabel = PRESETS[state.preset] ? PRESETS[state.preset].label : 'Свой зал';
    const tableWord = plural(t.tables, ['стол', 'стола', 'столов']);
    smetaTitle.textContent = `${presetLabel} · ${t.tables} ${tableWord}`;

    const seatsCount = t.chairs > 0 ? t.chairs : t.tables * 2;
    const seatWord = plural(seatsCount, ['место', 'места', 'мест']);
    smetaSeats.textContent = t.chairs > 0 ? `${t.chairs} ${seatWord}` : `~${seatsCount} ${seatWord}`;

    const lines = [];

    lines.push(`
      <div class="smeta-line">
        <div class="smeta-line__info">
          <span class="smeta-line__name">${t.base.name}</span>
          <span class="smeta-line__sub">${t.tables} шт. × ${fmt(t.base.discountPrice)} · склад ${t.base.stock} шт.</span>
        </div>
        <div class="smeta-line__prices">
          <span class="smeta-line__now">${fmt(t.baseTotalDiscount)}</span>
          <span class="smeta-line__old">${fmt(t.baseTotalRegular)}</span>
        </div>
      </div>
    `);

    if (t.top.onRequest) {
      lines.push(`
        <div class="smeta-line">
          <div class="smeta-line__info">
            <span class="smeta-line__name">Столешница ${t.top.name}</span>
            <span class="smeta-line__sub">${t.tables} шт. · расчёт у менеджера</span>
          </div>
          <div class="smeta-line__prices">
            <span class="smeta-line__now">По запросу</span>
          </div>
        </div>
      `);
    } else {
      lines.push(`
        <div class="smeta-line">
          <div class="smeta-line__info">
            <span class="smeta-line__name">Столешница ${t.top.name}</span>
            <span class="smeta-line__sub">${t.tables} шт. × ${fmt(t.top.price)} · под заказ</span>
          </div>
          <div class="smeta-line__prices">
            <span class="smeta-line__now">${fmt(t.topTotal)}</span>
          </div>
        </div>
      `);
    }

    if (t.chairs > 0) {
      const chairTitle = t.chair.name.replace(/^Стул\s+/i, 'Венский стул ');
      lines.push(`
        <div class="smeta-line">
          <div class="smeta-line__info">
            <span class="smeta-line__name">${chairTitle}</span>
            <span class="smeta-line__sub">${t.chairs} шт. × ${fmt(t.chair.discountPrice)} · под заказ</span>
          </div>
          <div class="smeta-line__prices">
            <span class="smeta-line__now">${fmt(t.chairsTotalDiscount)}</span>
            <span class="smeta-line__old">${fmt(t.chairsTotalRegular)}</span>
          </div>
        </div>
      `);
    }

    smetaLines.innerHTML = lines.join('');

    if (t.tables <= t.base.stock) {
      statusBaseText.textContent = `Подстолья (${t.tables} шт.) в наличии в Москве — отгрузка сегодня`;
    } else {
      statusBaseText.textContent = `Подстолья: ${t.base.stock} шт. со склада сегодня, ${t.tables - t.base.stock} шт. под заказ`;
    }

    statusOrderText.textContent =
      t.chairs > 0
        ? 'Столешницы «Профлит» и венские стулья — под заказ'
        : 'Столешницы «Профлит» — под заказ';

    smetaDiscountPrice.textContent = fmt(t.totalDiscount);
    smetaBasePrice.textContent = fmt(t.totalRegular);
    smetaBasePrice.style.display = t.saving > 0 ? '' : 'none';

    if (t.chairs > 0) {
      smetaPerSeat.textContent = `${fmt(t.totalDiscount / t.chairs)} / место`;
    } else {
      smetaPerSeat.textContent = `${fmt(t.totalDiscount / t.tables)} / стол`;
    }

    if (t.saving > 0) {
      const pctStr = t.savingPct.toFixed(1).replace('.', ',');
      smetaSavingBox.style.display = '';
      smetaSavingVal.textContent = `${fmt(t.saving)} (−${pctStr}%)`;
      mobileSave.textContent = `Экономия ${fmt(t.saving)}`;
    } else {
      smetaSavingBox.style.display = 'none';
      mobileSave.textContent = `${t.tables} ${tableWord}`;
    }

    mobilePrice.textContent = fmt(t.totalDiscount);
  }

  function buildCopyText() {
    const t = calcTotals();
    const presetLabel = PRESETS[state.preset] ? PRESETS[state.preset].label : 'Свой зал';
    const pctStr = t.savingPct.toFixed(1).replace('.', ',');
    const lines = [
      `Заявка на комплектацию зала HoReCa (Подстолья.ру)`,
      `Формат: ${presetLabel} (${t.tables} столов${t.chairs > 0 ? `, ${t.chairs} стульев` : ''})`,
      ``,
      `1. ${t.base.name} — ${t.tables} шт. × ${fmt(t.base.discountPrice)} = ${fmt(t.baseTotalDiscount)} (розница ${fmt(t.baseTotalRegular)}, на складе ${t.base.stock} шт.)`,
      t.top.onRequest
        ? `2. Столешница ${t.top.name} — ${t.tables} шт. (цена по запросу)`
        : `2. Столешница ${t.top.name} — ${t.tables} шт. × ${fmt(t.top.price)} = ${fmt(t.topTotal)} (под заказ)`,
    ];

    if (t.chairs > 0) {
      lines.push(
        `3. ${t.chair.fullName} — ${t.chairs} шт. × ${fmt(t.chair.discountPrice)} = ${fmt(t.chairsTotalDiscount)} (розница ${fmt(t.chairsTotalRegular)}, под заказ)`
      );
    }

    lines.push(
      ``,
      `Итого по скидочным ценам: ${fmt(t.totalDiscount)}${t.top.onRequest ? ' + столешницы по запросу' : ''}`,
      `Базовая розница: ${fmt(t.totalRegular)}`,
      `Экономия: ${fmt(t.saving)} (−${pctStr}%)`,
      ``,
      `Контакты для отправки: zakaz@podstolya.ru · @podstolya_bot · +7 (495) 133-82-14`
    );

    return lines.join('\n');
  }

  function renderAll() {
    renderPresets();
    renderBases();
    renderTops();
    renderChairs();
    renderControlsAndSmeta();
  }

  // EVENTS
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
  });

  basesGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-base-id]');
    if (!card) return;
    const newBaseId = card.dataset.baseId;
    if (newBaseId === state.baseId) return;
    state.baseId = newBaseId;
    const base = getBase();
    if (!base.compatibleTops.includes(state.topId)) {
      state.topId = base.defaultTop;
    }
    markCustomIfModified();
    renderAll();
  });

  topsGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-top-id]');
    if (!card || card.disabled) return;
    state.topId = card.dataset.topId;
    markCustomIfModified();
    renderAll();
  });

  chairsList.addEventListener('click', (e) => {
    const card = e.target.closest('[data-chair-id]');
    if (!card) return;
    const newChairId = card.dataset.chairId;
    state.chairId = newChairId;
    if (newChairId !== 'none' && state.chairs === 0) {
      state.chairs = state.tables * (state.mult || 2);
    }
    markCustomIfModified();
    renderAll();
  });

  function setTables(val) {
    const clamped = Math.max(2, Math.min(50, Math.round(Number(val) || 2)));
    state.tables = clamped;
    if (state.chairId !== 'none' && state.mult) {
      state.chairs = Math.min(200, clamped * state.mult);
    }
    markCustomIfModified();
    renderAll();
  }

  tablesRange.addEventListener('input', (e) => setTables(e.target.value));
  tablesInput.addEventListener('change', (e) => setTables(e.target.value));
  tablesMinus.addEventListener('click', () => setTables(state.tables - 1));
  tablesPlus.addEventListener('click', () => setTables(state.tables + 1));

  function setChairs(val) {
    const clamped = Math.max(0, Math.min(200, Math.round(Number(val) || 0)));
    state.chairs = clamped;
    state.mult = null;
    if (clamped === 0) {
      state.chairId = 'none';
    } else if (state.chairId === 'none') {
      state.chairId = 'sofia';
    }
    markCustomIfModified();
    renderAll();
  }

  chairsInput.addEventListener('change', (e) => setChairs(e.target.value));
  chairsMinus.addEventListener('click', () => setChairs(state.chairs - 2));
  chairsPlus.addEventListener('click', () => setChairs(state.chairs + 2));

  seatsQuick.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mult]');
    if (!btn) return;
    const mult = Number(btn.dataset.mult);
    if (state.chairId === 'none') {
      state.chairId = 'sofia';
    }
    state.mult = mult;
    state.chairs = Math.min(200, state.tables * mult);
    markCustomIfModified();
    renderAll();
  });

  let copyTimer = null;
  copyBtn.addEventListener('click', async () => {
    const text = buildCopyText();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      copyBtn.classList.add('is-copied');
      copyLabel.textContent = 'Смета скопирована!';
      copyToast.hidden = false;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyLabel.textContent = 'Скопировать смету для заявки';
      }, 2600);
    } catch (_) {
      copyToast.hidden = false;
      copyToast.textContent = 'Не удалось скопировать автоматически — выделите смету вручную.';
    }
  });

  renderAll();
})();
