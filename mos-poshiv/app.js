(() => {
  'use strict';

  // 100% реальные открытые позиции и цены с https://mos-poshiv.ru/ (проверено 15.12.2026)
  const CATALOG = [
    {
      id: 'tee-190',
      category: 'Футболки',
      name: 'Футболка оверсайз 190 г',
      fabric: '100% хлопок, пенье компакт',
      density: '190 г/м²',
      priceBase: 1070,
      priceXL: 1177,
      url: 'https://mos-poshiv.ru/store/futbolki/futbolki-190-g/futbolka-oversayz-chernyy-190-g/'
    },
    {
      id: 'tee-230-over',
      category: 'Футболки',
      name: 'Футболка оверсайз 230 г',
      fabric: '100% хлопок, пенье компакт',
      density: '230 г/м²',
      priceBase: 1170,
      priceXL: 1287,
      url: 'https://mos-poshiv.ru/store/futbolki/futbolki-230-g/futbolka-oversayz-chernyy-230-g/'
    },
    {
      id: 'tee-230-std',
      category: 'Футболки',
      name: 'Футболка стандарт 230 г',
      fabric: '100% хлопок, пенье компакт',
      density: '230 г/м²',
      priceBase: 1170,
      priceXL: 1287,
      url: 'https://mos-poshiv.ru/store/futbolki/futbolki-230-g/futbolka-standart-chernyy-230-g/'
    },
    {
      id: 'tee-300-hard',
      category: 'Футболки',
      name: 'Футболка хард 300 г',
      fabric: '100% хлопок, пенье компакт',
      density: '300 г/м²',
      priceBase: 1570,
      priceXL: 1727,
      url: 'https://mos-poshiv.ru/store/futbolki/futbolki-300-g/futbolka-khard-chernyy-300-g/'
    },
    {
      id: 'tee-230-dyed',
      category: 'Футболки',
      name: 'Футболка крашеная 230 г',
      fabric: '100% хлопок, полимерное крашение',
      density: '230 г/м²',
      priceBase: 1800,
      priceXL: 1800,
      url: 'https://mos-poshiv.ru/store/futbolki/futbolki-krashenye/futbolka-krashenaya-bordovyy-230-g/'
    },
    {
      id: 'long-230-std',
      category: 'Лонгсливы',
      name: 'Лонгслив стандарт 230 г',
      fabric: '100% хлопок, пенье компакт',
      density: '230 г/м²',
      priceBase: 1550,
      priceXL: 1705,
      url: 'https://mos-poshiv.ru/store/longslivy/standartnyy-kroy/longsliv-standart-seryy-melanzh-230/'
    },
    {
      id: 'long-230-over',
      category: 'Лонгсливы',
      name: 'Лонгслив оверсайз 230 г',
      fabric: '100% хлопок, пенье компакт',
      density: '230 г/м²',
      priceBase: 1650,
      priceXL: 1815,
      url: 'https://mos-poshiv.ru/store/longslivy/svobodnyy-kroy/longsliv-oversayz-chernyy-230-g/'
    },
    {
      id: 'hoodie-loop',
      category: 'Худи',
      name: 'Худи оверсайз без начёса',
      fabric: '90% хлопок, 10% полиэстер · футер 3-нитка',
      density: '350–380 г/м²',
      priceBase: 2470,
      priceXL: 2717,
      url: 'https://mos-poshiv.ru/store/khudi/khudi-bez-nachesa/khudi-oversayz-bez-nachesa-chernyy/'
    },
    {
      id: 'hoodie-fleece',
      category: 'Худи',
      name: 'Худи оверсайз с начёсом',
      fabric: '90% хлопок, 10% полиэстер · футер 3-нитка',
      density: '350–380 г/м²',
      priceBase: 2470,
      priceXL: 2717,
      url: 'https://mos-poshiv.ru/store/khudi/khudi-s-nachesom/khudi-oversayz-s-nachesom-chernyy/'
    },
    {
      id: 'hoodie-zip',
      category: 'Худи',
      name: 'Худи оверсайз на молнии без начёса',
      fabric: '90% хлопок, 10% полиэстер · пенье компакт',
      density: '350–380 г/м²',
      priceBase: 3300,
      priceXL: 3500,
      url: 'https://mos-poshiv.ru/store/khudi/khudi-na-molnii/khudi-oversayz-na-molnii-bez-nachesa-chernyy/'
    },
    {
      id: 'hoodie-500',
      category: 'Худи',
      name: 'Худи оверсайз без начёса 500 г',
      fabric: '100% хлопок, премиальный футер',
      density: '500 г/м²',
      priceBase: 3900,
      priceXL: 3950,
      url: 'https://mos-poshiv.ru/store/khudi/khudi-500-g/khudi-oversayz-bez-nachesa-chernyy-500g/'
    },
    {
      id: 'sweat-loop',
      category: 'Свитшоты',
      name: 'Свитшот оверсайз без начёса',
      fabric: '90% хлопок, 10% полиэстер · пенье компакт',
      density: '350–380 г/м²',
      priceBase: 2270,
      priceXL: 2497,
      url: 'https://mos-poshiv.ru/store/svitshoty/svitshoty-petlya/svitshot-oversayz-bez-nachesa-belyy/'
    },
    {
      id: 'sweat-fleece',
      category: 'Свитшоты',
      name: 'Свитшот оверсайз с начёсом',
      fabric: '90% хлопок, 10% полиэстер · пенье компакт',
      density: '350–380 г/м²',
      priceBase: 2270,
      priceXL: 2497,
      url: 'https://mos-poshiv.ru/store/svitshoty/svitshoty-s-nachesom/svitshot-oversayz-s-nachesom-chernyy/'
    },
    {
      id: 'sweat-zip',
      category: 'Свитшоты',
      name: 'Свитшот с воротником на молнии',
      fabric: '90% хлопок, 10% полиэстер · пенье компакт',
      density: '350–380 г/м²',
      priceBase: 2850,
      priceXL: 3135,
      url: 'https://mos-poshiv.ru/store/svitshoty/svitshot-na-molnii/svitshot-s-vorotnikom-na-molnii-chernyy/'
    },
    {
      id: 'coach-jacket',
      category: 'Верх и сумки',
      name: 'Тренерская куртка',
      fabric: '60% нейлон, 40% хлопок · подкладка 55% хлопок',
      density: 'плащевая ткань',
      priceBase: 3650,
      priceXL: 3650,
      url: 'https://mos-poshiv.ru/store/verhnaya-odezhda/kurtka-muzhskaya-kouch-chernyy/'
    },
    {
      id: 'tote-bag',
      category: 'Верх и сумки',
      name: 'Сумка-шоппер (канвас)',
      fabric: '100% хлопок · 51×35 см, ручки 50 см',
      density: 'канвас, OneSize',
      priceBase: 450,
      priceXL: 450,
      url: 'https://mos-poshiv.ru/store/aksessuary/sumka/'
    }
  ];

  // Открытые прайс-таблицы типографии https://mos-poshiv.ru/services/
  const DTF_PRICES = {
    A6: { label: 'A6 · 10×15 см', t5_30: 350, t31_99: 250, t100_200: 200 },
    A5: { label: 'A5 · 15×21 см', t5_30: 360, t31_99: 260, t100_200: 220 },
    A4: { label: 'A4 · 21×29 см', t5_30: 450, t31_99: 400, t100_200: 300 },
    A3: { label: 'A3 · 30×40 см', t5_30: 500, t31_99: 450, t100_200: 400 },
    A2: { label: 'A2 · 40×60 см', t5_30: 600, t31_99: 550, t100_200: 480 }
  };

  const DTG_PRICES = {
    A6: { label: 'A6 · 10×15 см', white: [700, 500, 400], color: [850, 750, 650] },
    A5: { label: 'A5 · 15×21 см', white: [750, 650, 500], color: [950, 850, 750] },
    A4: { label: 'A4 · 21×29 см', white: [850, 750, 600], color: [1000, 900, 800] },
    '35x40': { label: '35×40 см', white: [900, 850, 700], color: [1200, 1000, 850] }
  };

  // Шелкография: ступени [30, 40, 50, 100, 200, 300, 400, 500, 1000] × 1..8 цветов
  const SHELKO_TIERS = [30, 40, 50, 100, 200, 300, 400, 500, 1000];
  const SHELKO_PRICES = {
    A4: {
      label: 'A4 · 21×29 см',
      rows: {
        30: [240, 290, 330, 370, 410, 460, 500, 540],
        40: [200, 230, 270, 300, 330, 370, 400, 430],
        50: [170, 210, 230, 260, 290, 320, 350, 380],
        100: [140, 160, 190, 210, 230, 250, 280, 300],
        200: [130, 150, 170, 190, 210, 230, 250, 270],
        300: [110, 140, 160, 170, 190, 210, 230, 250],
        400: [100, 120, 140, 160, 170, 190, 210, 230],
        500: [100, 110, 130, 140, 160, 180, 190, 210],
        1000: [80, 100, 110, 130, 140, 150, 170, 180]
      }
    },
    A3: {
      label: 'A3 · 30×40 см',
      rows: {
        30: [270, 330, 370, 420, 470, 510, 560, 600],
        40: [220, 260, 300, 340, 370, 410, 450, 480],
        50: [190, 230, 260, 300, 330, 360, 390, 420],
        100: [150, 180, 210, 230, 260, 280, 310, 330],
        200: [140, 170, 190, 210, 240, 260, 280, 310],
        300: [130, 150, 170, 200, 220, 240, 260, 280],
        400: [120, 140, 160, 180, 200, 220, 230, 250],
        500: [110, 130, 150, 160, 180, 200, 210, 230],
        1000: [90, 110, 130, 140, 160, 170, 190, 200]
      }
    },
    A2: {
      label: 'A2 · 40×60 см',
      rows: {
        30: [300, 360, 420, 470, 520, 570, 620, 670],
        40: [240, 290, 330, 370, 410, 460, 500, 540],
        50: [210, 260, 290, 330, 360, 400, 430, 470],
        100: [170, 200, 230, 260, 290, 310, 340, 370],
        200: [160, 190, 210, 240, 260, 290, 320, 340],
        300: [140, 170, 190, 220, 240, 260, 290, 310],
        400: [130, 150, 180, 200, 220, 240, 260, 280],
        500: [120, 140, 160, 180, 200, 220, 240, 260],
        1000: [100, 120, 140, 160, 170, 190, 210, 220]
      }
    }
  };

  const PRESETS = {
    team30: {
      items: [
        { id: 'tee-230-over', qty: 20 },
        { id: 'hoodie-loop', qty: 10 }
      ],
      method: 'dtf',
      dtfFormat: 'A4',
      printSides: 1,
      xlShare: 20
    },
    corp100: {
      items: [
        { id: 'tee-230-over', qty: 60 },
        { id: 'hoodie-loop', qty: 40 }
      ],
      method: 'shelko',
      shelkoFormat: 'A4',
      shelkoColors: 2,
      printSides: 1,
      xlShare: 25
    },
    event200: {
      items: [
        { id: 'tee-190', qty: 150 },
        { id: 'tote-bag', qty: 50 }
      ],
      method: 'shelko',
      shelkoFormat: 'A4',
      shelkoColors: 1,
      printSides: 1,
      xlShare: 20
    },
    capsule50: {
      items: [
        { id: 'tee-300-hard', qty: 30 },
        { id: 'hoodie-500', qty: 20 }
      ],
      method: 'vyshivka',
      printSides: 1,
      xlShare: 20
    }
  };

  const state = {
    activeCategory: 'Футболки',
    activePreset: 'team30',
    batch: [
      { id: 'tee-230-over', qty: 20 },
      { id: 'hoodie-loop', qty: 10 }
    ],
    xlShare: 20,
    method: 'dtf',
    dtfFormat: 'A4',
    dtgFormat: 'A4',
    dtgColor: 'color',
    shelkoFormat: 'A4',
    shelkoColors: 2,
    printSides: 1,
    prepMaket: false,
    company: '',
    colorsText: 'Чёрный / базовые из наличия',
    deadline: ''
  };

  const CATEGORIES = ['Футболки', 'Лонгсливы', 'Худи', 'Свитшоты', 'Верх и сумки'];

  // DOM refs
  const catTabsEl = document.getElementById('catTabs');
  const catalogGridEl = document.getElementById('catalogGrid');
  const batchListEl = document.getElementById('batchList');
  const clearBatchBtn = document.getElementById('clearBatchBtn');
  const xlShareRange = document.getElementById('xlShareRange');
  const xlShareVal = document.getElementById('xlShareVal');
  const methodGridEl = document.getElementById('methodGrid');
  const printControlsEl = document.getElementById('printControls');
  const printTipEl = document.getElementById('printTip');
  const prepMaketCheck = document.getElementById('prepMaketCheck');
  const companyInput = document.getElementById('companyInput');
  const colorInput = document.getElementById('colorInput');
  const deadlineInput = document.getElementById('deadlineInput');
  const sumTotalQtyEl = document.getElementById('sumTotalQty');
  const sumTotalPriceEl = document.getElementById('sumTotalPrice');
  const sumUnitPriceEl = document.getElementById('sumUnitPrice');
  const summaryBreakdownEl = document.getElementById('summaryBreakdown');
  const briefTextEl = document.getElementById('briefText');
  const copyBriefBtn = document.getElementById('copyBriefBtn');
  const copyStatusEl = document.getElementById('copyStatus');
  const mailLinkEl = document.getElementById('mailLink');

  const fmtRub = (n) => `${Math.round(n).toLocaleString('ru-RU')} ₽`;
  const getItem = (id) => CATALOG.find((x) => x.id === id);

  function getUnitClothingPrice(item) {
    const share = state.xlShare / 100;
    return item.priceBase * (1 - share) + item.priceXL * share;
  }

  function calcPrintPerUnit(totalQty) {
    if (totalQty <= 0 || state.method === 'none') {
      return { known: true, perUnit: 0, label: 'Без нанесения (чистая база)', note: null };
    }

    if (state.method === 'vyshivka') {
      return {
        known: false,
        perUnit: null,
        label: 'Машинная вышивка (по числу стежков)',
        note: 'По правилам mos-poshiv.ru вышивка считается по числу стежков и программе вышивки после просмотра макета — точную стоимость подтвердит менеджер.'
      };
    }

    if (state.method === 'dtf') {
      const row = DTF_PRICES[state.dtfFormat];
      if (totalQty < 5) {
        return {
          known: false,
          perUnit: null,
          label: `DTF-печать (${row.label})`,
          note: 'Прайс DTF на mos-poshiv.ru начинается от 5 изделий. Для 1–4 шт. подходит прямая печать DTG или индивидуальный расчёт менеджера.'
        };
      }
      if (totalQty > 200) {
        return {
          known: false,
          perUnit: null,
          label: `DTF-печать (${row.label})`,
          note: 'В таблице DTF на mos-poshiv.ru для тиража свыше 200 шт. указано «по запросу» — менеджер даст индивидуальную цену (либо рассмотрите шелкографию).'
        };
      }
      const singleSide = totalQty <= 30 ? row.t5_30 : totalQty <= 99 ? row.t31_99 : row.t100_200;
      const tierTxt = totalQty <= 30 ? '5–30 шт.' : totalQty <= 99 ? '31–99 шт.' : '100–200 шт.';
      return {
        known: true,
        perUnit: singleSide * state.printSides,
        singleSide,
        label: `DTF-печать · ${row.label} · ${state.printSides === 2 ? '2 стороны' : '1 сторона'} (${tierTxt})`,
        note: null
      };
    }

    if (state.method === 'dtg') {
      const row = DTG_PRICES[state.dtgFormat];
      if (totalQty > 50) {
        return {
          known: false,
          perUnit: null,
          label: `Прямая печать DTG (${row.label})`,
          note: 'Открытая таблица DTG на mos-poshiv.ru охватывает тиражи до 50 шт. Для партии более 50 шт. выгоднее DTF или шелкография — либо запрос менеджеру.'
        };
      }
      const arr = state.dtgColor === 'white' ? row.white : row.color;
      const idx = totalQty <= 10 ? 0 : totalQty <= 30 ? 1 : 2;
      const tierTxt = idx === 0 ? 'до 10 шт.' : idx === 1 ? 'до 30 шт.' : 'до 50 шт.';
      const colorTxt = state.dtgColor === 'white' ? 'белые изделия' : 'цветные изделия';
      const singleSide = arr[idx];
      return {
        known: true,
        perUnit: singleSide * state.printSides,
        singleSide,
        label: `DTG-печать · ${row.label} · ${colorTxt} · ${state.printSides === 2 ? '2 стороны' : '1 сторона'} (${tierTxt})`,
        note: null
      };
    }

    if (state.method === 'shelko') {
      const table = SHELKO_PRICES[state.shelkoFormat];
      if (totalQty < 30) {
        return {
          known: false,
          perUnit: null,
          label: `Шелкография (${table.label}, ${state.shelkoColors} цв.)`,
          note: 'Открытые таблицы шелкографии на mos-poshiv.ru начинаются от 30 изделий. Меньшие тиражи просчитываются индивидуально, либо выгоднее выбрать DTF / DTG.'
        };
      }
      let matchedTier = 30;
      for (const t of SHELKO_TIERS) {
        if (totalQty >= t) matchedTier = t;
      }
      const singleSide = table.rows[matchedTier][state.shelkoColors - 1];
      return {
        known: true,
        perUnit: singleSide * state.printSides,
        singleSide,
        label: `Шелкография · ${table.label} · ${state.shelkoColors} цв. · ${state.printSides === 2 ? '2 стороны' : '1 сторона'} (ступень от ${matchedTier} шт.)`,
        note: null
      };
    }

    return { known: true, perUnit: 0, label: 'Без нанесения', note: null };
  }

  function renderTabs() {
    catTabsEl.innerHTML = CATEGORIES.map((cat) => {
      const count = CATALOG.filter((i) => i.category === cat).length;
      const active = cat === state.activeCategory ? 'is-active' : '';
      return `<button type="button" class="cat-tab ${active}" role="tab" aria-selected="${cat === state.activeCategory}" data-cat="${cat}">${cat} (${count})</button>`;
    }).join('');
  }

  function renderCatalog() {
    const items = CATALOG.filter((i) => i.category === state.activeCategory);
    catalogGridEl.innerHTML = items.map((item) => {
      const inBatch = state.batch.find((b) => b.id === item.id);
      const xlNote = item.priceXL > item.priceBase ? ` · XL–4XL: ${fmtRub(item.priceXL)}` : '';
      return `
        <article class="item-card ${inBatch ? 'is-selected' : ''}">
          <div>
            <div class="item-top">
              <h3 class="item-name">${item.name}</h3>
              <span class="item-price">${fmtRub(item.priceBase)}</span>
            </div>
            <p class="item-meta">${item.density} · ${item.fabric}${xlNote}</p>
          </div>
          <div class="item-foot">
            <a class="item-link" href="${item.url}" target="_blank" rel="noopener noreferrer">На mos-poshiv.ru ↗</a>
            <button type="button" class="item-add-btn" data-add="${item.id}">
              ${inBatch ? `В партии (${inBatch.qty} шт.)` : '+ Добавить'}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderBatch() {
    if (state.batch.length === 0) {
      batchListEl.innerHTML = '<div class="batch-empty">Выберите хотя бы одну позицию выше, чтобы рассчитать партию.</div>';
      return;
    }

    batchListEl.innerHTML = state.batch.map((entry) => {
      const item = getItem(entry.id);
      if (!item) return '';
      const unitAvg = getUnitClothingPrice(item);
      const rowTotal = unitAvg * entry.qty;
      return `
        <div class="batch-row" data-row-id="${item.id}">
          <div class="batch-info">
            <span class="batch-title">${item.name}</span>
            <span class="batch-sub">${item.density} · база ${fmtRub(item.priceBase)}${item.priceXL > item.priceBase ? ` / XL–4XL ${fmtRub(item.priceXL)}` : ''}</span>
          </div>
          <div class="qty-control">
            <button type="button" class="qty-btn" data-step="-5" data-id="${item.id}" aria-label="Уменьшить на 5">−</button>
            <input type="number" class="qty-input" min="1" max="5000" value="${entry.qty}" data-qty-id="${item.id}" aria-label="Количество ${item.name}" />
            <button type="button" class="qty-btn" data-step="5" data-id="${item.id}" aria-label="Увеличить на 5">+</button>
          </div>
          <span class="batch-sum">${fmtRub(rowTotal)}</span>
          <button type="button" class="batch-remove" data-remove="${item.id}" aria-label="Убрать позицию">×</button>
        </div>
      `;
    }).join('');
  }

  function renderPrintControls() {
    document.querySelectorAll('.method-card').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.method === state.method);
    });

    const sidesHtml = `
      <div class="control-box">
        <label>Количество мест нанесения</label>
        <div class="pill-group">
          <button type="button" class="pill-opt ${state.printSides === 1 ? 'is-active' : ''}" data-sides="1">1 место (грудь / спина)</button>
          <button type="button" class="pill-opt ${state.printSides === 2 ? 'is-active' : ''}" data-sides="2">2 места (грудь + спина)</button>
        </div>
      </div>
    `;

    if (state.method === 'none') {
      printControlsEl.className = 'print-controls is-single';
      printControlsEl.innerHTML = `<div class="print-info-box">Расчёт только за базовую одежду со склада <strong>mos-poshiv.ru</strong> без нанесения логотипа. Отгрузка со склада в Подмосковье / Москве за 1–2 рабочих дня.</div>`;
      return;
    }

    if (state.method === 'vyshivka') {
      printControlsEl.className = 'print-controls is-single';
      printControlsEl.innerHTML = `<div class="print-info-box"><strong>Машинная вышивка</strong> на mos-poshiv.ru считается по числу стежков в программе вышивки, а не за см² — поэтому точной таблицы нет. В смете ниже указана точная стоимость базовой одежды, а стоимость вышивки менеджер рассчитает по вашему макету.</div>`;
      return;
    }

    if (state.method === 'dtf') {
      printControlsEl.className = 'print-controls';
      printControlsEl.innerHTML = `
        <div class="control-box">
          <label for="dtfFormatSel">Формат принта (прайс DTF)</label>
          <select id="dtfFormatSel">
            ${Object.entries(DTF_PRICES).map(([k, v]) => `<option value="${k}" ${state.dtfFormat === k ? 'selected' : ''}>${v.label} (от ${v.t100_200} до ${v.t5_30} ₽)</option>`).join('')}
          </select>
        </div>
        ${sidesHtml}
      `;
      document.getElementById('dtfFormatSel').addEventListener('change', (e) => {
        state.dtfFormat = e.target.value;
        updateSummary();
      });
    } else if (state.method === 'dtg') {
      printControlsEl.className = 'print-controls';
      printControlsEl.innerHTML = `
        <div class="control-box">
          <label for="dtgFormatSel">Формат принта (прайс DTG)</label>
          <select id="dtgFormatSel">
            ${Object.entries(DTG_PRICES).map(([k, v]) => `<option value="${k}" ${state.dtgFormat === k ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
        </div>
        <div class="control-box">
          <label>Цвет изделий для DTG</label>
          <div class="pill-group">
            <button type="button" class="pill-opt ${state.dtgColor === 'white' ? 'is-active' : ''}" data-dtg-color="white">Белые изделия</button>
            <button type="button" class="pill-opt ${state.dtgColor === 'color' ? 'is-active' : ''}" data-dtg-color="color">Цветные / чёрные</button>
          </div>
        </div>
        ${sidesHtml}
      `;
      document.getElementById('dtgFormatSel').addEventListener('change', (e) => {
        state.dtgFormat = e.target.value;
        updateSummary();
      });
    } else if (state.method === 'shelko') {
      printControlsEl.className = 'print-controls';
      printControlsEl.innerHTML = `
        <div class="control-box">
          <label for="shelkoFormatSel">Формат печати (шелкография)</label>
          <select id="shelkoFormatSel">
            ${Object.entries(SHELKO_PRICES).map(([k, v]) => `<option value="${k}" ${state.shelkoFormat === k ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
        </div>
        <div class="control-box">
          <label for="shelkoColorsSel">Количество цветов в макете (1–8)</label>
          <select id="shelkoColorsSel">
            ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}" ${state.shelkoColors === n ? 'selected' : ''}>${n} ${n === 1 ? 'цвет' : n < 5 ? 'цвета' : 'цветов'}</option>`).join('')}
          </select>
        </div>
        ${sidesHtml}
      `;
      document.getElementById('shelkoFormatSel').addEventListener('change', (e) => {
        state.shelkoFormat = e.target.value;
        updateSummary();
      });
      document.getElementById('shelkoColorsSel').addEventListener('change', (e) => {
        state.shelkoColors = Number(e.target.value);
        updateSummary();
      });
    }
  }

  function updateSummary() {
    const totalQty = state.batch.reduce((s, b) => s + (Number(b.qty) || 0), 0);
    let clothingTotal = 0;
    const itemLines = [];

    for (const entry of state.batch) {
      const item = getItem(entry.id);
      if (!item || entry.qty <= 0) continue;
      const unitAvg = getUnitClothingPrice(item);
      const sum = unitAvg * entry.qty;
      clothingTotal += sum;
      itemLines.push({ item, qty: entry.qty, unitAvg, sum });
    }

    const printInfo = calcPrintPerUnit(totalQty);
    const prepCost = state.prepMaket && state.method !== 'none' ? 2000 : 0;

    if (printInfo.note) {
      printTipEl.hidden = false;
      printTipEl.textContent = printInfo.note;
    } else {
      printTipEl.hidden = true;
    }

    sumTotalQtyEl.textContent = `${totalQty} шт.`;

    if (totalQty === 0) {
      sumTotalPriceEl.textContent = '0 ₽';
      sumUnitPriceEl.textContent = '—';
      summaryBreakdownEl.innerHTML = '<div class="break-row is-muted"><span>Добавьте позиции из каталога слева</span><span>—</span></div>';
      briefTextEl.textContent = 'Добавьте позиции партии, чтобы сформировать бриф.';
      return;
    }

    const printTotal = printInfo.known ? printInfo.perUnit * totalQty : null;
    const grandTotal = clothingTotal + (printTotal || 0) + prepCost;
    const avgUnit = grandTotal / totalQty;

    if (printInfo.known) {
      sumTotalPriceEl.textContent = fmtRub(grandTotal);
      sumUnitPriceEl.textContent = `${fmtRub(avgUnit)} / шт.`;
    } else {
      sumTotalPriceEl.textContent = `${fmtRub(clothingTotal + prepCost)} + нанесение`;
      sumUnitPriceEl.textContent = `${fmtRub(clothingTotal / totalQty)} / шт. (база)`;
    }

    const rows = [];
    for (const line of itemLines) {
      rows.push(`<div class="break-row"><span>${line.item.name} × ${line.qty} шт.</span><strong>${fmtRub(line.sum)}</strong></div>`);
    }

    if (state.method !== 'none') {
      if (printInfo.known) {
        rows.push(`<div class="break-row"><span>${printInfo.label}</span><strong>${fmtRub(printTotal)}</strong></div>`);
        rows.push(`<div class="break-row is-muted"><span>Нанесение за 1 шт.</span><span>${fmtRub(printInfo.perUnit)}</span></div>`);
      } else {
        rows.push(`<div class="break-row"><span>${printInfo.label}</span><strong>по макету</strong></div>`);
      }
    }

    if (prepCost > 0) {
      rows.push(`<div class="break-row"><span>Подготовка / правка макета</span><strong>${fmtRub(prepCost)}</strong></div>`);
    }

    rows.push(`<div class="break-row is-muted"><span>Учтена доля XL–4XL</span><span>${state.xlShare}%</span></div>`);
    summaryBreakdownEl.innerHTML = rows.join('');

    // Build B2B brief text
    const lines = [
      'Здравствуйте! Хотим рассчитать партию корпоративного мерча в Моспошив.',
      ''
    ];
    if (state.company.trim()) lines.push(`Компания / проект: ${state.company.trim()}`);
    lines.push(`Общий тираж: ${totalQty} шт. (доля XL–4XL ~${state.xlShare}%)`);
    lines.push('Состав партии:');
    for (const line of itemLines) {
      lines.push(`- ${line.item.name} (${line.item.density}) — ${line.qty} шт.`);
    }
    lines.push(`Нанесение: ${printInfo.label}`);
    if (prepCost > 0) lines.push('Дополнительно: нужна предпечатная подготовка / правка макета (+2 000 ₽ по прайсу)');
    if (state.colorsText.trim()) lines.push(`Желаемые цвета: ${state.colorsText.trim()}`);
    if (state.deadline.trim()) lines.push(`Желаемый срок: ${state.deadline.trim()}`);
    lines.push('');
    if (printInfo.known) {
      lines.push(`Ориентир по открытым ценам mos-poshiv.ru: ${fmtRub(grandTotal)} (~${fmtRub(avgUnit)} / шт.).`);
    } else {
      lines.push(`Ориентир по базе одежды (mos-poshiv.ru): ${fmtRub(clothingTotal + prepCost)}, стоимость нанесения просим подтвердить по макету.`);
    }
    lines.push('Подскажите, пожалуйста, актуальное наличие на складе и точный расчёт под наш тираж.');

    const brief = lines.join('\n');
    briefTextEl.textContent = brief;

    const mailSubject = encodeURIComponent(`Запрос расчёта мерча · ${totalQty} шт.`);
    const mailBody = encodeURIComponent(brief);
    mailLinkEl.href = `mailto:zakaz@mos-poshiv.ru?subject=${mailSubject}&body=${mailBody}`;
  }

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    state.activePreset = key;
    state.batch = p.items.map((x) => ({ ...x }));
    state.method = p.method;
    if (p.dtfFormat) state.dtfFormat = p.dtfFormat;
    if (p.shelkoFormat) state.shelkoFormat = p.shelkoFormat;
    if (p.shelkoColors) state.shelkoColors = p.shelkoColors;
    state.printSides = p.printSides || 1;
    state.xlShare = p.xlShare ?? 20;
    xlShareRange.value = String(state.xlShare);
    xlShareVal.textContent = `${state.xlShare}%`;

    document.querySelectorAll('.preset-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.preset === key);
    });

    renderCatalog();
    renderBatch();
    renderPrintControls();
    updateSummary();
  }

  // Event listeners
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
  });

  catTabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    state.activeCategory = btn.dataset.cat;
    renderTabs();
    renderCatalog();
  });

  catalogGridEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    const id = btn.dataset.add;
    const existing = state.batch.find((b) => b.id === id);
    if (existing) {
      existing.qty += 10;
    } else {
      state.batch.push({ id, qty: 20 });
    }
    state.activePreset = null;
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('is-active'));
    renderCatalog();
    renderBatch();
    updateSummary();
  });

  batchListEl.addEventListener('click', (e) => {
    const stepBtn = e.target.closest('[data-step]');
    if (stepBtn) {
      const id = stepBtn.dataset.id;
      const step = Number(stepBtn.dataset.step);
      const entry = state.batch.find((b) => b.id === id);
      if (!entry) return;
      entry.qty = Math.max(1, Math.min(5000, entry.qty + step));
      renderCatalog();
      renderBatch();
      updateSummary();
      return;
    }
    const remBtn = e.target.closest('[data-remove]');
    if (remBtn) {
      state.batch = state.batch.filter((b) => b.id !== remBtn.dataset.remove);
      renderCatalog();
      renderBatch();
      updateSummary();
    }
  });

  batchListEl.addEventListener('input', (e) => {
    const inp = e.target.closest('[data-qty-id]');
    if (!inp) return;
    const entry = state.batch.find((b) => b.id === inp.dataset.qtyId);
    if (!entry) return;
    const val = parseInt(inp.value, 10);
    if (!Number.isNaN(val) && val >= 1) {
      entry.qty = Math.min(5000, val);
      const row = inp.closest('.batch-row');
      const item = getItem(entry.id);
      if (row && item) {
        row.querySelector('.batch-sum').textContent = fmtRub(getUnitClothingPrice(item) * entry.qty);
      }
      renderCatalog();
      updateSummary();
    }
  });

  clearBatchBtn.addEventListener('click', () => {
    state.batch = [];
    state.activePreset = null;
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('is-active'));
    renderCatalog();
    renderBatch();
    updateSummary();
  });

  xlShareRange.addEventListener('input', () => {
    state.xlShare = Number(xlShareRange.value);
    xlShareVal.textContent = `${state.xlShare}%`;
    renderBatch();
    updateSummary();
  });

  methodGridEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.method-card');
    if (!btn) return;
    state.method = btn.dataset.method;
    renderPrintControls();
    updateSummary();
  });

  printControlsEl.addEventListener('click', (e) => {
    const sidesBtn = e.target.closest('[data-sides]');
    if (sidesBtn) {
      state.printSides = Number(sidesBtn.dataset.sides);
      renderPrintControls();
      updateSummary();
      return;
    }
    const dtgColBtn = e.target.closest('[data-dtg-color]');
    if (dtgColBtn) {
      state.dtgColor = dtgColBtn.dataset.dtgColor;
      renderPrintControls();
      updateSummary();
    }
  });

  prepMaketCheck.addEventListener('change', () => {
    state.prepMaket = prepMaketCheck.checked;
    updateSummary();
  });

  companyInput.addEventListener('input', () => {
    state.company = companyInput.value;
    updateSummary();
  });

  colorInput.addEventListener('input', () => {
    state.colorsText = colorInput.value;
    updateSummary();
  });

  deadlineInput.addEventListener('input', () => {
    state.deadline = deadlineInput.value;
    updateSummary();
  });

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // fallback below
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  copyBriefBtn.addEventListener('click', async () => {
    const text = briefTextEl.textContent || '';
    const ok = await copyText(text);
    copyStatusEl.textContent = ok
      ? 'Бриф скопирован — можно вставить в Telegram @mos_poshiv2014'
      : 'Откройте блок «Посмотреть текст брифа» ниже и скопируйте вручную';
    setTimeout(() => {
      copyStatusEl.textContent = '';
    }, 4500);
  });

  // Initial render
  renderTabs();
  renderCatalog();
  renderBatch();
  renderPrintControls();
  updateSummary();
})();
