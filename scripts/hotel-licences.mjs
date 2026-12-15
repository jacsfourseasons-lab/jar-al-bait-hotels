// Single shared source of truth for Saudi Ministry of Tourism hotel licence records.
// Used identically across Homepage ("Our Hotels"), Portfolio ("Discover Our Hotels"),
// and the shared Footer ("Hotel Licences" / "تراخيص الفنادق") in both EN and AR.

export const HOTEL_LICENCE_LABELS = {
  en: {
    footerTitle: 'Hotel Licences',
    tradeName: 'Trade Name',
    licenceNumber: 'Ministry of Tourism Licence No.',
    classification: 'Official Classification'
  },
  ar: {
    footerTitle: 'تراخيص الفنادق',
    tradeName: 'الاسم التجاري',
    licenceNumber: 'رقم ترخيص وزارة السياحة',
    classification: 'التصنيف الرسمي'
  }
};

export const HOTEL_LICENCES = {
  jarAlBait: {
    id: 'jar-al-bait',
    published: true,
    propertyHeading: {
      en: 'Jar AL Bait Hotel',
      ar: 'فندق جار البيت'
    },
    tradeName: {
      en: 'Jar AL Bait Hotel',
      ar: 'فندق جار البيت الفندقية'
    },
    licenceNumber: '10007326',
    classification: {
      en: 'One star',
      ar: 'نجمة واحدة'
    }
  },
  ozPark: {
    id: 'oz-park',
    // Held unpublished until the full Ministry of Tourism certificate confirms licence
    // 10013139 is assigned to OZ Park Hotel in Al Qunfudhah and the approved English
    // trade name is confirmed (no placeholders are ever published).
    published: false,
    propertyHeading: {
      en: 'OZ Park Hotel',
      ar: 'فندق أوز بارك'
    },
    tradeName: {
      en: '',
      ar: 'شركة جار البيت لتشغيل الفنادق'
    },
    licenceNumber: '10013139',
    classification: {
      en: 'One star',
      ar: 'نجمة واحدة'
    }
  }
};

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function isPublishable(record) {
  return Boolean(
    record &&
      record.published === true &&
      record.tradeName?.en?.trim() &&
      record.tradeName?.ar?.trim() &&
      record.licenceNumber?.trim() &&
      record.classification?.en?.trim() &&
      record.classification?.ar?.trim()
  );
}

function renderFieldsDl(record, lang, baseClass) {
  const L = HOTEL_LICENCE_LABELS[lang];
  return `<dl class="${baseClass}__list">` +
    `<div class="${baseClass}__row"><dt class="${baseClass}__label">${escapeHtml(L.tradeName)}</dt><dd class="${baseClass}__value">${escapeHtml(record.tradeName[lang])}</dd></div>` +
    `<div class="${baseClass}__row"><dt class="${baseClass}__label">${escapeHtml(L.licenceNumber)}</dt><dd class="${baseClass}__value"><span dir="ltr" class="jab-licence-num">${escapeHtml(record.licenceNumber)}</span></dd></div>` +
    `<div class="${baseClass}__row"><dt class="${baseClass}__label">${escapeHtml(L.classification)}</dt><dd class="${baseClass}__value">${escapeHtml(record.classification[lang])}</dd></div>` +
    `</dl>`;
}

export function renderHotelCardLicence(key, lang) {
  const record = HOTEL_LICENCES[key];
  if (!isPublishable(record)) return '';
  const ariaLabel = lang === 'ar'
    ? `بيانات ترخيص وزارة السياحة — ${record.propertyHeading.ar}`
    : `Ministry of Tourism licence details — ${record.propertyHeading.en}`;
  return `<div class="jab-licence-block" data-hotel-licence="${escapeHtml(record.id)}" role="group" aria-label="${escapeHtml(ariaLabel)}">${renderFieldsDl(record, lang, 'jab-licence-block')}</div>`;
}

export function renderFooterLicences(lang) {
  const entries = Object.values(HOTEL_LICENCES).filter(isPublishable);
  if (!entries.length) return '';
  const L = HOTEL_LICENCE_LABELS[lang];
  const cards = entries
    .map(
      (rec) =>
        `<div class="jab-footer-licences__item" data-hotel-licence="${escapeHtml(rec.id)}">` +
        `<h4 class="jab-footer-licences__hotel">${escapeHtml(rec.propertyHeading[lang])}</h4>` +
        renderFieldsDl(rec, lang, 'jab-footer-licences') +
        `</div>`
    )
    .join('');

  return (
    `<section class="jab-footer-licences" aria-labelledby="jab-footer-licences-title">` +
    `<h3 id="jab-footer-licences-title" class="jab-footer-licences__heading">${escapeHtml(L.footerTitle)}</h3>` +
    `<div class="jab-footer-licences__grid">${cards}</div>` +
    `</section>`
  );
}

export function injectHotelLicences(html, lang) {
  return html
    .replaceAll('<!--JAB_LICENCE_CARD:jarAlBait-->', renderHotelCardLicence('jarAlBait', lang))
    .replaceAll('<!--JAB_LICENCE_CARD:ozPark-->', renderHotelCardLicence('ozPark', lang))
    .replaceAll('<!--JAB_LICENCE_FOOTER-->', renderFooterLicences(lang));
}
