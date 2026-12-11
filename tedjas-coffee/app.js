(() => {
  'use strict';

  // Реальные лоты из открытого каталога tedjas.coffee (проверено 11.12.2026)
  const CATALOG = {
    espresso: [
      {
        id: 'ethiopia-sidamo-esp',
        name: 'Эфиопия Сидамо',
        price1kg: 2609,
        composition: 'Моносорт · 100% арабика · Q 84',
        roast: 'под эспрессо',
        notes: ['жёлтые фрукты', 'молочный шоколад', 'цветы', 'цедра апельсина'],
        url: 'https://tedjas.coffee/product/jefiopija-sidamo/'
      },
      {
        id: 'cesaria',
        name: 'CESARIA',
        price1kg: 2682,
        composition: 'Бленд · 100% арабика',
        roast: 'под эспрессо',
        notes: ['какао', 'специи', 'чернослив', 'яблоко'],
        url: 'https://tedjas.coffee/product/cesaria/'
      },
      {
        id: 'brazil-santos',
        name: 'Бразилия Сантос',
        price1kg: 2490,
        composition: 'Моносорт · 100% арабика · Q 82',
        roast: 'под эспрессо',
        notes: ['карамель', 'молочный шоколад', 'фундук'],
        url: 'https://tedjas.coffee/product/brazilija-santos/'
      },
      {
        id: 'colombia-supremo-esp',
        name: 'Колумбия Супремо',
        price1kg: 2824,
        composition: 'Моносорт · 100% арабика · Q 84',
        roast: 'под эспрессо',
        notes: ['какао', 'красное яблоко', 'специи'],
        url: 'https://tedjas.coffee/product/kolumbija-supremo/'
      },
      {
        id: 'tinerfe',
        name: 'TINERFE',
        price1kg: 2976,
        composition: 'Бленд · 100% арабика',
        roast: 'под эспрессо',
        notes: ['жёлтые фрукты', 'карамель', 'тёмный шоколад'],
        url: 'https://tedjas.coffee/product/tinerfe/'
      }
    ],
    milk: [
      {
        id: 'brazil-mogiana',
        name: 'Бразилия Можиана',
        price1kg: 2490,
        composition: 'Моносорт · 100% арабика · Q 83',
        roast: 'под эспрессо и молоко',
        notes: ['грецкий орех', 'молочный шоколад', 'сухофрукты'],
        url: 'https://tedjas.coffee/product/brazilija-mozhiana/'
      },
      {
        id: 'velvet',
        name: 'VELVET',
        price1kg: 2316,
        composition: 'Бленд · 80% арабика / 20% робуста',
        roast: 'под эспрессо и молоко',
        notes: ['брауни', 'какао', 'фундук'],
        url: 'https://tedjas.coffee/product/velvet/'
      },
      {
        id: 'etna',
        name: 'ETNA',
        price1kg: 2227,
        composition: 'Бленд · 60% арабика / 40% робуста',
        roast: 'для офиса и молока',
        notes: ['арахис', 'солёная карамель', 'тёмный шоколад'],
        url: 'https://tedjas.coffee/product/etna/'
      },
      {
        id: 'agora',
        name: 'AGORA',
        price1kg: 2350,
        composition: 'Бленд · 80% арабика / 20% робуста',
        roast: 'под эспрессо и молоко',
        notes: ['гвоздика', 'горький шоколад', 'карамель', 'цветы'],
        url: 'https://tedjas.coffee/product/agora/'
      },
      {
        id: 'instinct',
        name: 'INSTINCT',
        price1kg: 1786,
        composition: 'Бленд · 20% арабика / 80% робуста',
        roast: 'для офиса и молока',
        notes: ['горький шоколад', 'табачный лист', 'фундук'],
        url: 'https://tedjas.coffee/product/instinct/'
      }
    ],
    filter: [
      {
        id: 'ethiopia-limu-filter',
        name: 'Эфиопия Лиму',
        price1kg: 2922,
        composition: 'Фильтр · 100% арабика · Q 85',
        roast: 'под фильтр',
        notes: ['жасмин', 'карамель', 'тёмные ягоды'],
        url: 'https://tedjas.coffee/product/jefiopija-limu-filter/'
      },
      {
        id: 'colombia-supremo-filter',
        name: 'Колумбия Супремо',
        price1kg: 2824,
        composition: 'Фильтр · 100% арабика · Q 84',
        roast: 'под фильтр',
        notes: ['зелёное яблоко', 'какао', 'молочный шоколад', 'орехи'],
        url: 'https://tedjas.coffee/product/kolumbija-supremo-2/'
      },
      {
        id: 'brazil-sao-paulo-filter',
        name: 'Бразилия Сан-Паулу',
        price1kg: 2490,
        composition: 'Фильтр · 100% арабика · Q 83',
        roast: 'под фильтр',
        notes: ['карамель', 'орехи', 'сладкие цитрусы'],
        url: 'https://tedjas.coffee/product/brazilija-san-paulu/'
      },
      {
        id: 'ethiopia-sidamo-filter',
        name: 'Эфиопия Сидамо',
        price1kg: 2609,
        composition: 'Фильтр · 100% арабика · Q 84',
        roast: 'под фильтр',
        notes: ['жёлтые фрукты', 'пряные специи', 'ромашка'],
        url: 'https://tedjas.coffee/product/jefiopija-sidamo-2/'
      },
      {
        id: 'sumatra-gayo-filter',
        name: 'Индонезия Суматра Гайо Беланги',
        price1kg: 3039,
        composition: 'Фильтр · 100% арабика · Q 85,25',
        roast: 'под фильтр',
        notes: ['лист чёрной смородины', 'специи', 'чернослив', 'шоколад'],
        url: 'https://tedjas.coffee/product/indonezija-sumatra-gajo-belangi-2/'
      }
    ]
  };

  const FORMATS = {
    coffee_shop: {
      label: 'Кофейня',
      shares: { espresso: 0.35, milk: 0.45, filter: 0.20 },
      mixText: '35% эспрессо · 45% молочные · 20% фильтр',
      defaults: {
        espresso: 'ethiopia-sidamo-esp',
        milk: 'brazil-mogiana',
        filter: 'ethiopia-limu-filter'
      }
    },
    restaurant: {
      label: 'Ресторан / HoReCa',
      shares: { espresso: 0.40, milk: 0.50, filter: 0.10 },
      mixText: '40% эспрессо · 50% молочные · 10% фильтр',
      defaults: {
        espresso: 'cesaria',
        milk: 'velvet',
        filter: 'colombia-supremo-filter'
      }
    },
    office: {
      label: 'Офис',
      shares: { espresso: 0.50, milk: 0.40, filter: 0.10 },
      mixText: '50% эспрессо / американо · 40% молочные · 10% фильтр',
      defaults: {
        espresso: 'brazil-santos',
        milk: 'etna',
        filter: 'brazil-sao-paulo-filter'
      }
    }
  };

  const ROLE_LABELS = {
    espresso: 'Эспрессо',
    milk: 'Молочные',
    filter: 'Фильтр'
  };

  const DISCOUNT = 0.35;
  const CUP_GRAMS = 18;
  const TG_URL = 'https://t.me/coffeetedjas';

  const state = {
    format: 'coffee_shop',
    kg: 40,
    currentPrice: 2800,
    selected: { ...FORMATS.coffee_shop.defaults }
  };

  const el = {
    segBtns: Array.from(document.querySelectorAll('.seg-btn')),
    kgInput: document.getElementById('kg-input'),
    kgRange: document.getElementById('kg-range'),
    cupsEstimate: document.getElementById('cups-estimate'),
    presets: Array.from(document.querySelectorAll('.preset-chip')),
    priceInput: document.getElementById('price-input'),
    priceRange: document.getElementById('price-range'),
    mixDescription: document.getElementById('mix-description'),

    resFirstCup: document.getElementById('res-first-cup'),
    resCurrentCup: document.getElementById('res-current-cup'),
    resCatalogCup: document.getElementById('res-catalog-cup'),
    resFirstSavingLabel: document.getElementById('res-first-saving-label'),
    resFirstSaving: document.getElementById('res-first-saving'),
    resFirstBatchTotal: document.getElementById('res-first-batch-total'),
    resYearLabel: document.getElementById('res-year-label'),
    resYearSaving: document.getElementById('res-year-saving'),
    resYearHint: document.getElementById('res-year-hint'),
    resAvgCatalog: document.getElementById('res-avg-catalog'),
    resAvgFirst: document.getElementById('res-avg-first'),
    resCupsCount: document.getElementById('res-cups-count'),

    lotsGrid: document.getElementById('lots-grid'),
    btnDegustation: document.getElementById('btn-degustation'),
    btnToggleBrief: document.getElementById('btn-toggle-brief'),
    btnCopyOnly: document.getElementById('btn-copy-only'),
    briefPreview: document.getElementById('brief-preview'),
    briefText: document.getElementById('brief-text'),
    copyToast: document.getElementById('copy-toast')
  };

  const fmtInt = (n) => Math.round(n).toLocaleString('ru-RU');
  const fmtRub = (n) => `${fmtInt(n)} ₽`;
  const fmtCup = (n) => `${n.toFixed(1).replace('.', ',')} ₽`;

  function getLot(role) {
    const id = state.selected[role];
    return CATALOG[role].find((item) => item.id === id) || CATALOG[role][0];
  }

  function compute() {
    const fmt = FORMATS[state.format];
    const lots = {
      espresso: getLot('espresso'),
      milk: getLot('milk'),
      filter: getLot('filter')
    };

    const avgCatalogPrice = Math.round(
      lots.espresso.price1kg * fmt.shares.espresso +
      lots.milk.price1kg * fmt.shares.milk +
      lots.filter.price1kg * fmt.shares.filter
    );
    const avgFirstPrice = Math.round(avgCatalogPrice * (1 - DISCOUNT));

    const cupsPerMonth = Math.round((state.kg * 1000) / CUP_GRAMS);
    const currentCup = (state.currentPrice * CUP_GRAMS) / 1000;
    const firstCup = (avgFirstPrice * CUP_GRAMS) / 1000;
    const catalogCup = (avgCatalogPrice * CUP_GRAMS) / 1000;

    const currentMonthTotal = state.kg * state.currentPrice;
    const firstBatchTotal = state.kg * avgFirstPrice;
    const catalogMonthTotal = state.kg * avgCatalogPrice;

    const firstSavingVsCurrent = currentMonthTotal - firstBatchTotal;
    const firstDiscountAmount = catalogMonthTotal - firstBatchTotal;

    const yearCurrentTotal = currentMonthTotal * 12;
    const yearTedjasCatalogTotal = firstBatchTotal + catalogMonthTotal * 11;
    const yearSavingVsCurrent = yearCurrentTotal - yearTedjasCatalogTotal;

    return {
      fmt,
      lots,
      avgCatalogPrice,
      avgFirstPrice,
      cupsPerMonth,
      currentCup,
      firstCup,
      catalogCup,
      currentMonthTotal,
      firstBatchTotal,
      firstSavingVsCurrent,
      firstDiscountAmount,
      yearSavingVsCurrent
    };
  }

  function buildBrief(calc) {
    const savingLine = calc.firstSavingVsCurrent >= 0
      ? `выгода на 1-й партии ${fmtRub(calc.firstSavingVsCurrent)} против текущей закупки`
      : `скидка −35% даёт −${fmtRub(calc.firstDiscountAmount)} от цены открытого каталога`;

    const yearLine = calc.yearSavingVsCurrent > 0
      ? `• Ориентир экономии за год (с учётом −35% на 1-й заказ): ${fmtRub(calc.yearSavingVsCurrent)}`
      : `• Дальше — по индивидуальному оптовому прайсу под объём ${state.kg} кг/мес`;

    return [
      'Здравствуйте! Хочу получить бесплатный дегустационный сет TEDJAS.',
      `• Формат точки: ${calc.fmt.label}`,
      `• Расход: ${state.kg} кг/мес (≈ ${fmtInt(calc.cupsPerMonth)} чашек по 18 г)`,
      `• Текущая цена закупки: ${fmtRub(state.currentPrice)}/кг`,
      '• Выбранные лоты из каталога tedjas.coffee:',
      `  — Эспрессо: ${calc.lots.espresso.name} (${fmtRub(calc.lots.espresso.price1kg)}/кг)`,
      `  — Молочные: ${calc.lots.milk.name} (${fmtRub(calc.lots.milk.price1kg)}/кг)`,
      `  — Фильтр: ${calc.lots.filter.name} (${fmtRub(calc.lots.filter.price1kg)}/кг)`,
      `• 1-я партия (−35%): ${fmtRub(calc.firstBatchTotal)} (~${fmtCup(calc.firstCup)}/чашка), ${savingLine}`,
      yearLine,
      'Пришлите, пожалуйста, актуальный оптовый прайс и условия дегустации.'
    ].join('\n');
  }

  function renderLots(calc) {
    const roles = ['espresso', 'milk', 'filter'];
    el.lotsGrid.innerHTML = roles.map((role) => {
      const lot = calc.lots[role];
      const sharePct = Math.round(calc.fmt.shares[role] * 100);
      const firstPrice = Math.round(lot.price1kg * (1 - DISCOUNT));
      const optionsHtml = CATALOG[role].map((item) => (
        `<option value="${item.id}" ${item.id === lot.id ? 'selected' : ''}>${item.name} — ${fmtRub(item.price1kg)}/кг</option>`
      )).join('');

      const notesHtml = lot.notes.map((n) => `<span class="note-tag">${n}</span>`).join('');

      return `
        <article class="lot-card">
          <div class="lot-top">
            <span class="lot-role">${ROLE_LABELS[role]}</span>
            <span class="lot-share">доля ${sharePct}%</span>
          </div>
          <div class="lot-title-row">
            <h3 class="lot-title"><a href="${lot.url}" target="_blank" rel="noopener">${lot.name} ↗</a></h3>
          </div>
          <div class="lot-meta">${lot.composition} · ${lot.roast}</div>
          <div class="lot-notes">${notesHtml}</div>
          <div class="lot-pricing">
            <span class="lot-price-main">${fmtRub(lot.price1kg)} <small style="font-family:var(--font-sans);font-size:12px;font-weight:400;color:var(--ink-muted)">/ 1 кг</small></span>
            <span class="lot-price-first">1-й заказ: ${fmtRub(firstPrice)}</span>
          </div>
          <div class="lot-select-wrap">
            <label for="select-${role}">Заменить лот из каталога</label>
            <select class="lot-select" id="select-${role}" data-role="${role}">
              ${optionsHtml}
            </select>
          </div>
        </article>
      `;
    }).join('');

    el.lotsGrid.querySelectorAll('.lot-select').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const role = e.target.dataset.role;
        state.selected[role] = e.target.value;
        updateAll();
      });
    });
  }

  function updateAll() {
    const calc = compute();

    el.mixDescription.textContent = calc.fmt.mixText;
    el.cupsEstimate.textContent = `≈ ${fmtInt(calc.cupsPerMonth)} чашек / мес`;

    el.resFirstCup.textContent = fmtCup(calc.firstCup);
    el.resCurrentCup.textContent = `сейчас ${fmtCup(calc.currentCup)}`;
    el.resCurrentCup.classList.toggle('no-strike', calc.firstCup >= calc.currentCup);
    el.resCatalogCup.textContent = `По открытому каталогу без опт. скидки: ${fmtCup(calc.catalogCup)} / чашка`;

    if (calc.firstSavingVsCurrent >= 0) {
      el.resFirstSavingLabel.textContent = 'Экономия на 1-й партии (−35%)';
      el.resFirstSaving.textContent = fmtRub(calc.firstSavingVsCurrent);
      el.resFirstBatchTotal.textContent = `1-я партия: ${fmtRub(calc.firstBatchTotal)} вместо ${fmtRub(calc.currentMonthTotal)}`;
    } else {
      el.resFirstSavingLabel.textContent = 'Скидка −35% на 1-ю партию';
      el.resFirstSaving.textContent = fmtRub(calc.firstDiscountAmount);
      el.resFirstBatchTotal.textContent = `1-я партия: ${fmtRub(calc.firstBatchTotal)} (ниже каталога на 35%)`;
    }

    if (calc.yearSavingVsCurrent > 0) {
      el.resYearLabel.textContent = 'Ориентировочно за год';
      el.resYearSaving.textContent = fmtRub(calc.yearSavingVsCurrent);
      el.resYearHint.textContent = '1-й мес. −35% + 11 мес. по открытому каталогу';
    } else {
      el.resYearLabel.textContent = 'Потенциал на оптовом прайсе';
      el.resYearSaving.textContent = `−${fmtRub(calc.firstDiscountAmount)} старт`;
      el.resYearHint.textContent = 'Далее оптовая цена под ваш объём — ниже открытого каталога';
    }

    el.resAvgCatalog.textContent = `${fmtRub(calc.avgCatalogPrice)}/кг`;
    el.resAvgFirst.textContent = `${fmtRub(calc.avgFirstPrice)}/кг`;
    el.resCupsCount.textContent = `${fmtInt(calc.cupsPerMonth)} шт.`;

    el.presets.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.kg) === state.kg);
    });

    el.briefText.textContent = buildBrief(calc);
    renderLots(calc);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  let toastTimer = null;
  function showToast(msg) {
    el.copyToast.textContent = msg;
    el.copyToast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.copyToast.classList.remove('is-visible');
    }, 5000);
  }

  // Events
  el.segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const fmt = btn.dataset.format;
      if (!FORMATS[fmt]) return;
      state.format = fmt;
      state.selected = { ...FORMATS[fmt].defaults };
      el.segBtns.forEach((b) => {
        const active = b.dataset.format === fmt;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      updateAll();
    });
  });

  function setKg(val) {
    const clamped = Math.max(5, Math.min(200, Math.round(Number(val) || 5)));
    state.kg = clamped;
    el.kgInput.value = clamped;
    el.kgRange.value = clamped;
    updateAll();
  }

  el.kgRange.addEventListener('input', (e) => setKg(e.target.value));
  el.kgInput.addEventListener('change', (e) => setKg(e.target.value));
  el.kgInput.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (v >= 5 && v <= 200) {
      state.kg = Math.round(v);
      el.kgRange.value = state.kg;
      updateAll();
    }
  });

  el.presets.forEach((btn) => {
    btn.addEventListener('click', () => setKg(btn.dataset.kg));
  });

  function setPrice(val) {
    const clamped = Math.max(1000, Math.min(5000, Math.round(Number(val) || 2800)));
    state.currentPrice = clamped;
    el.priceInput.value = clamped;
    el.priceRange.value = Math.max(1200, Math.min(4500, clamped));
    updateAll();
  }

  el.priceRange.addEventListener('input', (e) => setPrice(e.target.value));
  el.priceInput.addEventListener('change', (e) => setPrice(e.target.value));
  el.priceInput.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (v >= 1000 && v <= 5000) {
      state.currentPrice = Math.round(v);
      el.priceRange.value = Math.max(1200, Math.min(4500, state.currentPrice));
      updateAll();
    }
  });

  el.btnToggleBrief.addEventListener('click', () => {
    const hidden = el.briefPreview.hidden;
    el.briefPreview.hidden = !hidden;
    el.btnToggleBrief.textContent = hidden ? 'Скрыть текст брифа' : 'Посмотреть текст брифа';
  });

  el.btnCopyOnly.addEventListener('click', async () => {
    const ok = await copyText(el.briefText.textContent);
    showToast(ok ? 'Бриф скопирован в буфер обмена.' : 'Выделите и скопируйте текст брифа ниже.');
  });

  el.btnDegustation.addEventListener('click', async () => {
    const text = el.briefText.textContent;
    const ok = await copyText(text);
    el.briefPreview.hidden = false;
    el.btnToggleBrief.textContent = 'Скрыть текст брифа';
    showToast(
      ok
        ? 'Бриф скопирован в буфер — открываем Telegram @coffeetedjas, просто нажмите «Вставить».'
        : 'Открываем Telegram @coffeetedjas — текст брифа готов ниже.'
    );
    window.open(TG_URL, '_blank', 'noopener');
  });

  updateAll();
})();
