/* Rovana Trip - instant booking confirmation.
   Loaded on every trip page. It takes over the #bk-form submit so the customer
   sees a full confirmation on the page right away and the WhatsApp message is a
   finished booking instead of an enquiry. If this file fails to load, the
   page's own inline handler still runs as a fallback. */
(function () {
  'use strict';

  var LANGS = ['en', 'ar', 'ru', 'it', 'tr', 'de'];
  var EP = 'https://api.web3forms.com/submit';
  var KEY = '360590d7-7255-4b48-9bea-7e233b7fdfc1';
  var MP = ['meeting point', 'التجمّع', 'التجمع', 'место встречи', 'punto di incontro', 'buluşma noktası', 'treffpunkt'];

  var S = {
    en: {
      title: 'Booking received', sub: 'We have your details. We will confirm your booking on WhatsApp shortly.',
      ref: 'Booking ref', trip: 'Trip', date: 'Date', people: 'People', total: 'Total', pickup: 'Pickup',
      hotel: 'Hotel', park: 'Park fees', name: 'Name', phone: 'Phone', email: 'Email', notes: 'Notes',
      parkPay: 'Paid on the day', parkInc: 'Included',
      copy: 'Copy details', copied: 'Copied', save: 'Save details', wa: 'Open WhatsApp', close: 'Close',
      waOpen: 'A WhatsApp message is open - tap send so we get it straight away.',
      waBlocked: 'Your browser blocked the WhatsApp tab. Tap the button below to open it.',
      mailSending: 'Sending a copy to our team...', mailOk: 'A copy also went to our team by email.',
      mailFail: 'The email copy did not go through - please send the WhatsApp message.',
      msgHead: 'Booking request - Rovana Trip', msgRef: 'Ref',
      msgConfirm: 'Please confirm this booking by replying OK.',
      adults: 'adults', adult: 'adult', children: 'children (5-10.5)', child: 'child (5-10.5)', infants: 'infants', infant: 'infant',
      missing: 'Please add ', badEmail: 'That email does not look right, please check it.'
    },
    ar: {
      title: 'تم استلام حجزك', sub: 'وصلتنا تفاصيلك. هنأكدلك الحجز على واتساب في أقرب وقت.',
      ref: 'رقم الحجز', trip: 'الرحلة', date: 'التاريخ', people: 'الأفراد', total: 'الإجمالي', pickup: 'الاستلام',
      hotel: 'الفندق', park: 'رسوم المحمية', name: 'الاسم', phone: 'التليفون', email: 'الإيميل', notes: 'ملاحظات',
      parkPay: 'تُدفع في اليوم', parkInc: 'مشمولة',
      copy: 'انسخ التفاصيل', copied: 'اتنسخت', save: 'احفظ التفاصيل', wa: 'افتح واتساب', close: 'إغلاق',
      waOpen: 'رسالة واتساب مفتوحة - دوس إرسال عشان توصلنا فورًا.',
      waBlocked: 'المتصفح منع فتح واتساب. اضغط الزرار اللي تحت.',
      mailSending: 'بنبعت نسخة لفريقنا...', mailOk: 'اتبعتت نسخة لفريقنا على الإيميل كمان.',
      mailFail: 'نسخة الإيميل ما اتبعتتش - ابعت رسالة الواتساب.',
      msgHead: 'طلب حجز - روفانا تريب', msgRef: 'رقم الحجز',
      msgConfirm: 'أكد الحجز بالرد بـ OK.',
      adults: 'كبار', adult: 'فرد', children: 'أطفال \u2066(5-10.5)\u2069', child: 'طفل \u2066(5-10.5)\u2069', infants: 'رضع', infant: 'رضيع',
      missing: 'ناقص: ', badEmail: 'الإيميل مش مظبوط، راجعه.'
    },
    ru: {
      title: 'Заявка получена', sub: 'Мы получили ваши данные и скоро подтвердим бронирование в WhatsApp.',
      ref: 'Номер заявки', trip: 'Экскурсия', date: 'Дата', people: 'Участники', total: 'Итого', pickup: 'Трансфер',
      hotel: 'Отель', park: 'Парковый сбор', name: 'Имя', phone: 'Телефон', email: 'E-mail', notes: 'Примечания',
      parkPay: 'Оплачивается на месте', parkInc: 'Включён',
      copy: 'Скопировать', copied: 'Скопировано', save: 'Сохранить', wa: 'Открыть WhatsApp', close: 'Закрыть',
      waOpen: 'Сообщение в WhatsApp открыто - нажмите «Отправить», чтобы мы получили его сразу.',
      waBlocked: 'Браузер заблокировал вкладку WhatsApp. Нажмите кнопку ниже.',
      mailSending: 'Отправляем копию нашей команде...', mailOk: 'Копия также отправлена нашей команде по почте.',
      mailFail: 'Копия на почту не отправилась - отправьте сообщение в WhatsApp.',
      msgHead: 'Заявка на бронирование - Rovana Trip', msgRef: 'Номер',
      msgConfirm: 'Подтвердите бронирование ответом OK.',
      adults: 'взрослых', adult: 'взрослый', children: 'детей (5-10,5)', child: 'ребёнок (5-10,5)', infants: 'младенцев', infant: 'младенец',
      missing: 'Добавьте: ', badEmail: 'Похоже, e-mail указан неверно. Проверьте его.'
    },
    it: {
      title: 'Prenotazione ricevuta', sub: 'Abbiamo i tuoi dati. Confermeremo la prenotazione su WhatsApp a breve.',
      ref: 'Codice prenotazione', trip: 'Escursione', date: 'Data', people: 'Persone', total: 'Totale', pickup: 'Pick-up',
      hotel: 'Hotel', park: 'Ingresso parco', name: 'Nome', phone: 'Telefono', email: 'Email', notes: 'Note',
      parkPay: 'Da pagare in loco', parkInc: 'Incluso',
      copy: 'Copia dettagli', copied: 'Copiato', save: 'Salva dettagli', wa: 'Apri WhatsApp', close: 'Chiudi',
      waOpen: 'Un messaggio WhatsApp è aperto: premi invio così ci arriva subito.',
      waBlocked: 'Il browser ha bloccato la scheda WhatsApp. Tocca il pulsante qui sotto.',
      mailSending: 'Invio una copia al nostro team...', mailOk: 'Una copia è arrivata anche al nostro team via email.',
      mailFail: 'La copia via email non è partita: invia il messaggio WhatsApp.',
      msgHead: 'Richiesta di prenotazione - Rovana Trip', msgRef: 'Codice',
      msgConfirm: 'Conferma la prenotazione rispondendo OK.',
      adults: 'adulti', adult: 'adulto', children: 'bambini (5-10,5)', child: 'bambino (5-10,5)', infants: 'neonati', infant: 'neonato',
      missing: 'Aggiungi: ', badEmail: 'Questa email non sembra corretta, controllala.'
    },
    tr: {
      title: 'Rezervasyon alındı', sub: 'Bilgileriniz bize ulaştı. Rezervasyonu kısa süre içinde WhatsApp\'tan onaylayacağız.',
      ref: 'Rezervasyon no', trip: 'Tur', date: 'Tarih', people: 'Kişiler', total: 'Toplam', pickup: 'Alış',
      hotel: 'Otel', park: 'Park girişi', name: 'Ad', phone: 'Telefon', email: 'E-posta', notes: 'Notlar',
      parkPay: 'Gün içinde ödenir', parkInc: 'Dahil',
      copy: 'Detayları kopyala', copied: 'Kopyalandı', save: 'Detayları kaydet', wa: 'WhatsApp\'ı aç', close: 'Kapat',
      waOpen: 'WhatsApp mesajı açıldı - bize hemen ulaşması için gönder\'e basın.',
      waBlocked: 'Tarayıcı WhatsApp sekmesini engelledi. Aşağıdaki düğmeye dokunun.',
      mailSending: 'Ekibimize kopya gönderiliyor...', mailOk: 'Ekibimize e-posta ile de kopya gitti.',
      mailFail: 'E-posta kopyası gönderilemedi - lütfen WhatsApp mesajını gönderin.',
      msgHead: 'Rezervasyon talebi - Rovana Trip', msgRef: 'No',
      msgConfirm: 'Rezervasyonu onaylamak için OK yazıp gönderin.',
      adults: 'yetişkin', adult: 'yetişkin', children: 'çocuk (5-10,5)', child: 'çocuk (5-10,5)', infants: 'bebek', infant: 'bebek',
      missing: 'Ekleyin: ', badEmail: 'E-posta doğru görünmüyor, lütfen kontrol edin.'
    },
    de: {
      title: 'Buchung erhalten', sub: 'Wir haben Ihre Daten. Wir bestätigen die Buchung in Kürze per WhatsApp.',
      ref: 'Buchungsnummer', trip: 'Tour', date: 'Datum', people: 'Personen', total: 'Gesamt', pickup: 'Abholung',
      hotel: 'Hotel', park: 'Parkgebühr', name: 'Name', phone: 'Telefon', email: 'E-Mail', notes: 'Hinweise',
      parkPay: 'Zahlung vor Ort', parkInc: 'Inklusive',
      copy: 'Details kopieren', copied: 'Kopiert', save: 'Details speichern', wa: 'WhatsApp öffnen', close: 'Schließen',
      waOpen: 'Eine WhatsApp-Nachricht ist geöffnet - tippen Sie auf Senden, damit sie sofort bei uns ist.',
      waBlocked: 'Der Browser hat den WhatsApp-Tab blockiert. Tippen Sie auf die Schaltfläche unten.',
      mailSending: 'Kopie wird an unser Team gesendet...', mailOk: 'Eine Kopie ging auch per E-Mail an unser Team.',
      mailFail: 'Die E-Mail-Kopie ging nicht raus - bitte senden Sie die WhatsApp-Nachricht.',
      msgHead: 'Buchungsanfrage - Rovana Trip', msgRef: 'Nr.',
      msgConfirm: 'Bitte bestätigen Sie die Buchung mit einer Antwort "OK".',
      adults: 'Erwachsene', adult: 'Erwachsener', children: 'Kinder (5-10,5)', child: 'Kind (5-10,5)', infants: 'Kleinkinder', infant: 'Kleinkind',
      missing: 'Bitte ergänzen: ', badEmail: 'Diese E-Mail sieht nicht richtig aus, bitte prüfen.'
    }
  };

  var CSS = [
    '.rv-ov{position:fixed;inset:0;z-index:9999;background:rgba(10,46,77,.6);display:flex;align-items:flex-start;justify-content:center;padding:14px;overflow:auto;-webkit-overflow-scrolling:touch}',
    '.rv-card{background:#fff;border-radius:18px;max-width:520px;width:100%;padding:22px 18px 18px;box-shadow:0 12px 44px rgba(0,0,0,.28);margin:auto;position:relative;font-family:Arial,sans-serif;color:#222;text-align:start}',
    '.rv-x{position:absolute;inset-inline-end:10px;top:8px;background:none;border:0;font-size:26px;line-height:1;color:#8a99a8;cursor:pointer;padding:6px 8px;font-family:inherit}',
    '.rv-ic{width:54px;height:54px;border-radius:50%;background:#e8f7ee;color:#177a45;font-size:30px;font-weight:900;display:flex;align-items:center;justify-content:center;margin:0 auto 10px}',
    '.rv-h{font-size:21px;font-weight:900;color:#0a2e4d;text-align:center;margin:0 0 6px;line-height:1.3}',
    '.rv-sub{font-size:14px;color:#5b6b7c;line-height:1.5;text-align:center;margin:0 0 14px}',
    '.rv-ref{text-align:center;font-size:13px;color:#5b6b7c;margin:0 0 14px}',
    '.rv-ref b{color:#0a2e4d;font-size:15px;letter-spacing:.5px}',
    '.rv-rows{border:1px solid #dbe7f2;background:#f7fafd;border-radius:12px;padding:4px 12px;margin:0 0 12px}',
    '.rv-r{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #e6eef6;font-size:14px;line-height:1.45}',
    '.rv-r:last-child{border-bottom:0}',
    '.rv-r span{color:#5b6b7c;flex:0 0 auto}',
    '.rv-r b{color:#0a2e4d;font-weight:700;text-align:end}',
    '.rv-r b.rv-strong{font-size:18px;font-weight:900}',
    '.rv-mail{font-size:12.5px;line-height:1.5;margin:0 0 12px;color:#5b6b7c;text-align:center}',
    '.rv-mail.ok{color:#177a45}.rv-mail.err{color:#b03a2e}',
    '.rv-act{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.rv-b{display:block;text-align:center;border:1px solid #0a2e4d;background:#fff;color:#0a2e4d;border-radius:24px;padding:12px 10px;font-size:14px;font-weight:800;font-family:inherit;cursor:pointer;text-decoration:none;line-height:1.2}',
    '.rv-b.rv-primary{background:#0a2e4d;color:#fff}',
    '.rv-b.rv-wa{grid-column:1/-1;background:#25D366;border-color:#25D366;color:#fff;margin-top:2px}',
    '.rv-inline{background:#fff;border:1px solid #dbe7f2;border-radius:16px;padding:18px;margin:18px 0 4px;box-shadow:0 2px 10px rgba(10,46,77,.06)}',
    '.rv-inline .rv-ic{margin:0 auto 8px}',
    '@media(max-width:380px){.rv-act{grid-template-columns:1fr}.rv-r{font-size:13px}}'
  ].join('');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pageLang() {
    try { if (typeof lang !== 'undefined' && LANGS.indexOf(lang) >= 0) return lang; } catch (e) {}
    var m = location.pathname.match(/^\/(ar|ru|it|tr|de)(\/|$)/);
    if (m) return m[1];
    var q = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(q) >= 0) return q;
    return 'en';
  }

  function money(c, v) {
    try { if (typeof fmt === 'function') return fmt(c, v); } catch (e) {}
    if (c === 'EUR') return v + '\u20ac';
    if (c === 'USD') return '$' + v;
    return v + ' EGP';
  }

  function fmtDate(iso, L) {
    var d = new Date(iso + 'T12:00:00');
    if (isNaN(d.getTime())) return iso;
    var loc = { en: 'en-GB', ar: 'ar-EG-u-nu-latn', ru: 'ru-RU', it: 'it-IT', tr: 'tr-TR', de: 'de-DE' }[L] || 'en-GB';
    try {
      return d.toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) { return iso; }
  }

  function readForm() {
    function g(id) { var e = document.getElementById(id); return e ? String(e.value || '').trim() : ''; }
    return {
      name: g('bk-name'), date: g('bk-date'), adults: g('bk-adults') || '1', children: g('bk-children') || '0',
      infants: g('bk-infants') || '0', hotel: g('bk-hotel'), phone: g('bk-phone'), email: g('bk-email'), notes: g('bk-notes')
    };
  }

  function tripInfo(L) {
    var t = null;
    try { t = (typeof trip !== 'undefined' && trip) ? trip : null; } catch (e) {}
    if (!t) return null;
    var c = 'EUR';
    try { if (typeof curr !== 'undefined' && curr) c = curr; } catch (e) {}
    var price = 0;
    try { price = Number(t.price[String(c).toLowerCase()] || t.price.eur) || 0; } catch (e) {}
    var park = false;
    try {
      park = (t.exc || []).some(function (x) {
        var s = String((x && x.en) || '').toLowerCase();
        return s.indexOf('park') > -1 || s.indexOf('protectorate') > -1;
      });
    } catch (e) {}
    var title = '';
    try { title = t.title[L] || t.title.en; } catch (e) { title = document.title; }
    var pickup = '';
    try {
      var w = WTB_DATA[t.slug], k = (w.know[L] || w.know.en || []);
      for (var i = 0; i < k.length; i++) {
        if (MP.indexOf(String(k[i][0] || '').toLowerCase()) > -1) { pickup = k[i][1]; break; }
      }
      if (!pickup && k.length) pickup = k[0][1];
      pickup = stripLabel(pickup);
    } catch (e) {}
    return { slug: t.slug, title: title, titleEn: (t.title && t.title.en) || title, curr: c, price: price, park: park, pickup: pickup };
  }

  var RANGE = /(\d{1,2}:\d{2}[\u2010-\u2015\-]\d{1,2}:\d{2})/g;

  // Keep time ranges like 07:30-08:30 in reading order inside RTL text.
  function isoText(v) {
    return String(v == null ? '' : v).replace(RANGE, '\u2066$1\u2069');
  }

  function isoHTML(v) {
    return esc(v).replace(RANGE, '<bdi dir="ltr">$1</bdi>');
  }

  var STRIP = ['pickup', 'pick-up', 'pick up', 'abholung', 'трансфер', 'al\u0131\u015f', '\u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645', 'transfer'];

  function stripLabel(v) {
    var s = String(v || '').trim();
    var low = s.toLowerCase();
    for (var i = 0; i < STRIP.length; i++) {
      var w = STRIP[i];
      if (low.indexOf(w + ' ') === 0) return s.slice(w.length).trim();
    }
    return s;
  }

  function peopleText(d, T) {
    var out = [];
    out.push(d.adults + ' ' + (d.adults === '1' ? T.adult : T.adults));
    if (d.children !== '0') out.push(d.children + ' ' + (d.children === '1' ? T.child : T.children));
    if (d.infants !== '0') out.push(d.infants + ' ' + (d.infants === '1' ? T.infant : T.infants));
    return out.join(' \u00b7 ');
  }

  function totalOf(ti, d) {
    var ad = parseInt(d.adults, 10) || 1, ch = parseInt(d.children, 10) || 0;
    return ti.price * ad + Math.round(ti.price * 0.5) * ch;
  }

  function buildMessage(d, ti, T, L, ref, total) {
    var rows = [];
    rows.push(T.msgHead);
    rows.push(T.msgRef + ': ' + ref);
    rows.push(T.trip + ': ' + ti.title);
    rows.push(T.date + ': ' + fmtDate(d.date, L));
    rows.push(T.people + ': ' + peopleText(d, T));
    rows.push(T.hotel + ': ' + d.hotel);
    if (ti.pickup) rows.push(T.pickup + ': ' + (L === 'ar' ? isoText(ti.pickup) : ti.pickup));
    rows.push(T.total + ': ' + money(ti.curr, total));
    if (ti.park) rows.push(T.park + ': ' + T.parkPay);
    rows.push(T.name + ': ' + d.name);
    rows.push(T.phone + ': ' + d.phone);
    if (d.email) rows.push(T.email + ': ' + d.email);
    if (d.notes) rows.push(T.notes + ': ' + d.notes);
    rows.push('');
    rows.push(T.msgConfirm);
    return rows.join('\n');
  }

  function rowsHTML(d, ti, T, L, total) {
    var out = [];
    function row(k, v, strong) { out.push('<div class="rv-r"><span>' + esc(k) + '</span><b' + (strong ? ' class="rv-strong"' : '') + '>' + v + '</b></div>'); }
    row(T.trip, esc(ti.title));
    row(T.date, esc(fmtDate(d.date, L)));
    row(T.people, esc(peopleText(d, T)));
    row(T.total, esc(money(ti.curr, total)), true);
    if (ti.pickup) row(T.pickup, L === 'ar' ? isoHTML(ti.pickup) : esc(ti.pickup));
    if (ti.park) row(T.park, esc(T.parkPay));
    row(T.hotel, esc(d.hotel));
    return '<div class="rv-rows">' + out.join('') + '</div>';
  }

  function cardHTML(d, ti, T, L, ref, total, wa, inline) {
    var h = '';
    h += '<div class="rv-ic">\u2713</div>';
    h += '<h2 class="rv-h">' + esc(T.title) + '</h2>';
    h += '<p class="rv-sub">' + esc(T.sub) + '</p>';
    h += '<div class="rv-ref">' + esc(T.ref) + ' <b>' + esc(ref) + '</b></div>';
    h += rowsHTML(d, ti, T, L, total);
    h += '<p class="rv-mail" data-rv-mail>' + esc(T.waOpen) + '</p>';
    h += '<div class="rv-act">';
    h += '<button type="button" class="rv-b rv-primary" data-rv-copy>' + esc(T.copy) + '</button>';
    h += '<button type="button" class="rv-b" data-rv-save>' + esc(T.save) + '</button>';
    h += '<a class="rv-b rv-wa" href="' + esc(wa) + '" target="_blank" rel="noopener">' + esc(T.wa) + '</a>';
    h += '</div>';
    return h;
  }

  function wire(root, msg, T, wa, fileName) {
    var copyBtn = root.querySelector('[data-rv-copy]');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      var done = function () { copyBtn.textContent = T.copied; setTimeout(function () { copyBtn.textContent = T.copy; }, 2200); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).then(done, function () { legacyCopy(msg); done(); });
      } else { legacyCopy(msg); done(); }
    });
    var saveBtn = root.querySelector('[data-rv-save]');
    if (saveBtn) saveBtn.addEventListener('click', function () { download(fileName, msg); });
    var mailEl = root.querySelector('[data-rv-mail]');
    root.__rvMail = mailEl;
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  function download(name, text) {
    try {
      var blob = new Blob(['\ufeff' + text], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = name;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); document.body.removeChild(a); }, 1500);
    } catch (e) {}
  }

  function setStatus(kind, text, wa) {
    var st = document.getElementById('bk-status');
    if (!st) return;
    st.className = 'bk-status show' + (kind ? ' ' + kind : '');
    st.innerHTML = esc(text) + (wa ? ' <a href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a>' : '');
  }

  var lastOverlay = null;

  function openOverlay(html, msg, T, wa, fileName, onClose) {
    var ov = document.createElement('div');
    ov.className = 'rv-ov';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    var card = document.createElement('div');
    card.className = 'rv-card';
    card.innerHTML = '<button type="button" class="rv-x" aria-label="' + esc(T.close) + '">&times;</button>' + html;
    ov.appendChild(card);
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    wire(card, msg, T, wa, fileName);
    function close() {
      ov.parentNode && ov.parentNode.removeChild(ov);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      lastOverlay = null;
      if (typeof onClose === 'function') onClose();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    card.querySelector('.rv-x').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', onKey);
    lastOverlay = { el: ov, close: close };
    var x = card.querySelector('.rv-x');
    if (x && x.focus) x.focus();
    return lastOverlay;
  }

  function ensureCSS() {
    if (document.getElementById('rv-css')) return;
    var st = document.createElement('style');
    st.id = 'rv-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function submit(form) {
    var L = pageLang(), T = S[L] || S.en;
    var d = readForm();
    var ti = tripInfo(L);
    if (!ti) { setStatus('err', T.mailFail, null); return; }

    var missing = [];
    if (!d.name) missing.push(T.name);
    if (!d.date) missing.push(T.date);
    if (!d.hotel) missing.push(T.hotel);
    if (!d.phone) missing.push(T.phone);
    if (!d.email) missing.push(T.email);
    if (missing.length) { setStatus('err', T.missing + missing.join(', ')); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { setStatus('err', T.badEmail); return; }

    var total = totalOf(ti, d);
    var now = new Date();
    var ref = 'RV-' + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0') + '-' +
      String(Math.floor(1000 + Math.random() * 9000));
    var msg = buildMessage(d, ti, T, L, ref, total);
    var wa = 'https://wa.me/201070887170?text=' + encodeURIComponent(msg);
    var fileName = 'Rovana-Trip-' + ref + '.txt';

    // Open WhatsApp first, inside the click, so the popup is not blocked.
    var win = null;
    try { win = window.open(wa, '_blank'); } catch (e) {}

    ensureCSS();

    var btn = document.getElementById('bk-submit');
    if (btn) btn.disabled = true;

    // Confirmation on the page: overlay now, and a standing card where the form was.
    var book = document.getElementById('book');
    var old = document.getElementById('rv-inline');
    if (old) old.parentNode.removeChild(old);
    var inlineCard = null;
    if (book) {
      var card = document.createElement('div');
      card.className = 'rv-inline';
      card.id = 'rv-inline';
      card.innerHTML = cardHTML(d, ti, T, L, ref, total, wa);
      card.style.display = 'none';
      book.parentNode.insertBefore(card, book.nextSibling);
      book.style.display = 'none';
      wire(card, msg, T, wa, fileName);
      inlineCard = card;
    }

    // The overlay carries the same card; the standing one appears once it closes.
    var overlay = openOverlay(cardHTML(d, ti, T, L, ref, total, wa), msg, T, wa, fileName, function () {
      if (inlineCard) inlineCard.style.display = '';
      var ic = document.querySelector('#rv-inline [data-rv-mail]');
      if (ic && lastMail) { ic.className = 'rv-mail' + (lastMail[0] ? ' ' + lastMail[0] : ''); ic.textContent = lastMail[1]; }
    });
    var lastMail = null;

    var mailEl = overlay && overlay.el.querySelector('[data-rv-mail]');
    var mailInline = document.querySelector('#rv-inline [data-rv-mail]');
    function setMail(kind, text) {
      lastMail = [kind, text];
      [mailEl, mailInline].forEach(function (el) {
        if (!el) return;
        el.className = 'rv-mail' + (kind ? ' ' + kind : '');
        el.textContent = text;
      });
    }
    if (!win) setMail('err', T.waBlocked); else setMail('', T.waOpen);
    setStatus('', T.waOpen, wa);

    var ctrl = new AbortController();
    var timer = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 15000);
    fetch(EP, {
      method: 'POST', signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        'access_key': KEY,
        'from_name': 'Rovana Trip website',
        'subject': 'Booking ' + ref + ': ' + ti.titleEn + ' - ' + d.date,
        'Booking ref': ref, 'Trip': ti.titleEn, 'Language': L, 'Date': d.date,
        'Adults': d.adults, 'Children': d.children, 'Infants': d.infants,
        'Hotel': d.hotel, 'Phone': d.phone, 'Email': d.email, 'Notes': d.notes,
        'Total': money(ti.curr, total), 'Pickup': ti.pickup || '',
        'Park fees': ti.park ? T.parkPay : '',
        'botcheck': false
      })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (String(j.success) !== 'true') throw new Error(j.message || 'failed');
      setMail('ok', T.mailOk);
      setStatus('ok', T.mailOk, wa);
    }).catch(function () {
      setMail('err', T.mailFail);
      setStatus('err', T.mailFail, wa);
    }).then(function () {
      clearTimeout(timer);
      if (btn) btn.disabled = false;
    });
  }

  function boot() {
    if (!document.getElementById('bk-form')) return;
    // Capture phase on document: runs before the page's own inline handler,
    // which is then stopped, so the old enquiry-style message never goes out.
    document.addEventListener('submit', function (ev) {
      var f = ev.target;
      if (!f || f.id !== 'bk-form') return;
      ev.preventDefault();
      ev.stopPropagation();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      submit(f);
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
