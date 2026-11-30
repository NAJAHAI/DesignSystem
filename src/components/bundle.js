/* @ds-bundle: {"format":4,"namespace":"Najah","components":[{"name":"Logo"},{"name":"Button"},{"name":"Badge"},{"name":"Card"},{"name":"Field"},{"name":"Tabs"},{"name":"DataTable"},{"name":"Notice"},{"name":"Ruler"},{"name":"Header"},{"name":"Hero"},{"name":"Section"},{"name":"Footer"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  var useState = React.useState;
  var useRef = React.useRef;
  var useId = React.useId;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(' ');
  }

  /* ---------- icons: 24px grid, 1.75 stroke, square caps, currentColor ---------- */
  function svgIcon(paths) {
    return function Icon(props) {
      var size = (props && props.size) || 20;
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.75, strokeLinecap: 'square', strokeLinejoin: 'miter', 'aria-hidden': 'true', focusable: 'false'
      }, paths.map(function (d, i) { return h('path', { key: i, d: d }); }));
    };
  }
  var Icons = {
    Arrow: svgIcon(['M4 12h16', 'M14 6l6 6-6 6']),
    Check: svgIcon(['M4 12.5l5 5L20 6.5']),
    Alert: svgIcon(['M12 4l9 16H3z', 'M12 10v4', 'M12 17v.5']),
    Info: svgIcon(['M12 3a9 9 0 100 18 9 9 0 000-18z', 'M12 11v6', 'M12 7.5v.5']),
    Close: svgIcon(['M5 5l14 14', 'M19 5L5 19']),
    Menu: svgIcon(['M4 7h16', 'M4 12h16', 'M4 17h16'])
  };

  /* ---------- Logo ---------- */
  var LOGO_DIMS = {
    lockup: [643, 276],
    primary: [643, 200],
    compact: [451, 122],
    symbol: [400, 400]
  };

  function LogoRuler(props) {
    var H = props.height, c = props.center, ink = props.ink, minor = props.minor, major = props.major, mark = props.mark || ink, fade = props.fade;
    var ticks = [];
    for (var k = -Math.ceil(c / 12); k <= Math.ceil((H - c) / 12); k++) {
      var y = c + 12 * k;
      if (y < 0 || y > H) continue;
      var isCenter = k === 0;
      var isMajor = k % 4 === 0;
      var w = isCenter || isMajor ? 10 : 6;
      var bg = isCenter ? mark : isMajor ? major : minor;
      var top = isCenter ? y - 1 : y;
      var ht = isCenter ? 2 : 1;
      var op = fade && !isCenter ? (isMajor ? fade.major : fade.minor) : 1;
      ticks.push(h('span', { key: 'l' + k, style: { position: 'absolute', left: 12, top: top, width: w, height: ht, background: bg, opacity: op } }));
      ticks.push(h('span', { key: 'r' + k, style: { position: 'absolute', right: 12, top: top, width: w, height: ht, background: bg, opacity: op } }));
    }
    return h('div', {
      'aria-hidden': 'true',
      style: {
        position: 'absolute', left: 0, top: 0, width: 170, height: H, overflow: 'hidden',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 14%, #000 86%, transparent 100%)',
        maskImage: 'linear-gradient(to bottom, transparent 0, #000 14%, #000 86%, transparent 100%)'
      }
    }, ticks);
  }

  var mont = "'Montserrat', 'Inter', sans-serif";
  var cairo = "'Cairo', sans-serif";

  function Logo(props) {
    var variant = props.variant || 'primary';
    var tone = props.tone || 'auto';
    var ink, paper, minor, major, fade = null;
    if (tone === 'onDark') { ink = '#ffffff'; paper = '#080808'; minor = '#2a2a2a'; major = '#3d3d3d'; }
    else if (tone === 'onLight') { ink = '#080808'; paper = '#ffffff'; minor = '#e2e2e2'; major = '#b8b8b8'; }
    else if (tone === 'inverse') { ink = 'var(--ink-inverse, #ffffff)'; paper = 'var(--surface-inverse, #080808)'; minor = major = 'var(--ink-inverse-muted, #b8b8b8)'; fade = { minor: 0.35, major: 0.7 }; }
    else { ink = 'var(--ink, #080808)'; paper = 'var(--surface, #ffffff)'; minor = 'var(--line, #e2e2e2)'; major = 'var(--line-major, #b8b8b8)'; }
    var scale = props.scale || 1;
    var mark = props.accent === false ? ink : '#00e676';
    var dims = LOGO_DIMS[variant] || LOGO_DIMS.primary;
    var W = dims[0], Ht = dims[1];
    var label = props.label || 'NAJAH AI';
    var frame = variant === 'symbol' ? 8 : variant === 'compact' ? 4 : 4;
    var boxBase = { position: 'relative', width: W, height: Ht, boxSizing: 'border-box', background: paper, border: frame + 'px solid ' + ink, overflow: 'hidden' };
    var inner = [];

    if (variant === 'primary') {
      inner.push(h('div', { key: 'b', style: { position: 'absolute', left: 0, top: 0, width: 465, height: 192, background: ink } }));
      inner.push(h('div', { key: 't', style: { position: 'absolute', left: 0, top: 48, width: 465, boxSizing: 'border-box', padding: '0 40px' } },
        h('div', { style: { fontFamily: mont, fontWeight: 700, fontSize: 96, lineHeight: 1, letterSpacing: '0.08em', color: paper, whiteSpace: 'nowrap' } }, 'NAJAH')));
      inner.push(h('div', { key: 'p', style: { position: 'absolute', left: 465, top: 0, width: 170, height: 192 } },
        h(LogoRuler, { height: 192, center: 96, ink: ink, minor: minor, major: major, mark: mark, fade: fade }),
        h('div', { style: { position: 'absolute', left: 0, top: 48, width: 170, height: 96, textAlign: 'center', fontFamily: mont, fontWeight: 700, fontSize: 96, lineHeight: 1, letterSpacing: '.08em', paddingLeft: '.08em', boxSizing: 'border-box', color: ink, whiteSpace: 'nowrap' } }, 'AI')));
    } else if (variant === 'lockup') {
      inner.push(h('div', { key: 'b', style: { position: 'absolute', left: 0, top: 0, width: 465, height: 268, background: ink } }));
      inner.push(h('div', { key: 't', style: { position: 'absolute', left: 0, top: 86, width: 465, boxSizing: 'border-box', padding: '0 40px', display: 'flex', flexDirection: 'column', gap: 12 } },
        h('div', { style: { fontFamily: mont, fontWeight: 700, fontSize: 96, lineHeight: 1, letterSpacing: '0.08em', color: paper, whiteSpace: 'nowrap' } }, 'NAJAH'),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
          h('div', { style: { fontFamily: mont, fontWeight: 700, fontSize: 13, lineHeight: 1.2, letterSpacing: '2.23px', marginLeft: 8, color: paper, whiteSpace: 'nowrap' } }, 'ALNAJAH ALMUDAMUN TRADING CO. L.L.C'),
          h('div', { dir: 'rtl', lang: 'ar', style: { fontFamily: cairo, fontWeight: 700, fontSize: 19.2, marginRight: 6.5, color: paper, whiteSpace: 'nowrap', letterSpacing: '3.5px' } }, 'النــــجــــاح المضــــمــــون للتــــجــــارة ذ.م.م'))));
      inner.push(h('div', { key: 'p', style: { position: 'absolute', left: 465, top: 0, width: 170, height: 268 } },
        h(LogoRuler, { height: 268, center: 134, ink: ink, minor: minor, major: major, mark: mark, fade: fade }),
        h('div', { style: { position: 'absolute', left: 0, top: 86, width: 170, height: 96, textAlign: 'center', fontFamily: mont, fontWeight: 700, fontSize: 96, lineHeight: 1, letterSpacing: '.08em', paddingLeft: '.08em', boxSizing: 'border-box', color: ink, whiteSpace: 'nowrap' } }, 'AI')));
    } else if (variant === 'symbol') {
      inner.push(h('div', { key: 'b', style: { position: 'absolute', left: 0, top: 0, width: 192, height: 384, background: ink } }));
      inner.push(h('div', { key: 'n', style: { position: 'absolute', left: 0, top: 0, width: 192, height: 384, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mont, fontWeight: 700, fontSize: 130, lineHeight: 1, letterSpacing: '0.04em', paddingLeft: '0.04em', paddingRight: 8, boxSizing: 'border-box', color: paper } }, 'N'));
      inner.push(h('div', { key: 'a', style: { position: 'absolute', left: 192, top: 0, width: 192, height: 384, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mont, fontWeight: 700, fontSize: 130, lineHeight: 1, letterSpacing: '0.04em', paddingLeft: '0.04em', boxSizing: 'border-box', color: ink } }, 'AI'));
    } else {
      /* compact: one line, black box + white box, as printed on the business cards */
      boxBase.display = 'flex';
      boxBase.padding = 0;
      inner.push(h('div', { key: 'b', style: { width: 314, height: '100%', background: ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mont, fontWeight: 700, fontSize: 62, lineHeight: 1, letterSpacing: '0.1em', paddingLeft: '0.1em', color: paper, whiteSpace: 'nowrap', boxSizing: 'border-box' } }, 'NAJAH'));
      inner.push(h('div', { key: 'a', style: { flex: 1, height: '100%', background: paper, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mont, fontWeight: 700, fontSize: 62, lineHeight: 1, letterSpacing: '0.1em', paddingLeft: '0.1em', color: ink, whiteSpace: 'nowrap', boxSizing: 'border-box' } }, 'AI'));
    }

    return h('div', {
      role: 'img', 'aria-label': label, className: cx('nj-logo', props.className),
      style: Object.assign({ width: W * scale, height: Ht * scale, display: 'inline-block', flex: 'none', direction: 'ltr' }, props.style)
    }, h('div', { style: { width: W, height: Ht, transform: 'scale(' + scale + ')', transformOrigin: 'top left' } }, h('div', { style: boxBase }, inner)));
  }

  /* ---------- Button ---------- */
  function Button(props) {
    var variant = props.variant || 'primary';
    var size = props.size || 'md';
    var Tag = props.href ? 'a' : 'button';
    var attrs = {
      className: cx('nj-btn', 'nj-btn--' + variant, 'nj-btn--' + size, props.block && 'nj-btn--block', props.className),
      onClick: props.onClick
    };
    if (props.href) {
      attrs.href = props.disabled ? undefined : props.href;
      if (props.disabled) attrs['aria-disabled'] = 'true';
    } else {
      attrs.type = props.type || 'button';
      attrs.disabled = !!props.disabled;
    }
    if (props.ariaLabel) attrs['aria-label'] = props.ariaLabel;
    return h(Tag, attrs,
      h('span', { className: 'nj-btn__label' }, props.children),
      props.arrow ? h('span', { className: 'nj-btn__icon' }, h(Icons.Arrow, { size: 18 })) : null);
  }

  /* ---------- Badge ---------- */
  function Badge(props) {
    var tone = props.tone || 'neutral';
    var iconFor = { success: Icons.Check, warning: Icons.Alert, danger: Icons.Alert };
    var Ic = iconFor[tone];
    return h('span', { className: cx('nj-badge', 'nj-badge--' + tone, props.className) },
      Ic ? h(Ic, { size: 14 }) : null, props.children);
  }

  /* ---------- Card ---------- */
  function Card(props) {
    var tone = props.tone || 'default';
    var Tag = props.href ? 'a' : (props.as || 'div');
    var attrs = { className: cx('nj-card', 'nj-card--' + tone, props.href && 'nj-card--link', props.className) };
    if (props.href) attrs.href = props.href;
    return h(Tag, attrs,
      props.eyebrow ? h('div', { className: 'nj-card__eyebrow eyebrow' }, props.eyebrow) : null,
      props.title ? h('h3', { className: 'nj-card__title h3' }, props.title) : null,
      props.children ? h('div', { className: 'nj-card__body body' }, props.children) : null,
      props.footer ? h('div', { className: 'nj-card__footer' }, props.footer) : null);
  }

  /* ---------- Field ---------- */
  function Field(props) {
    var autoId = useId();
    var id = props.id || ('nj-' + autoId.replace(/:/g, ''));
    var hintId = id + '-hint', errId = id + '-err';
    var multiline = !!props.multiline;
    var describedBy = [props.hint ? hintId : null, props.error ? errId : null].filter(Boolean).join(' ') || undefined;
    var control = h(multiline ? 'textarea' : 'input', {
      id: id, className: cx('nj-field__control', props.error && 'is-invalid'),
      type: multiline ? undefined : (props.type || 'text'), rows: multiline ? (props.rows || 4) : undefined,
      placeholder: props.placeholder, value: props.value, defaultValue: props.defaultValue, onChange: props.onChange,
      disabled: props.disabled, required: props.required, dir: props.dir, lang: props.lang, name: props.name,
      'aria-invalid': props.error ? 'true' : undefined, 'aria-describedby': describedBy
    });
    return h('div', { className: cx('nj-field', props.className) },
      h('label', { className: 'nj-field__label', htmlFor: id }, props.label, props.required ? h('span', { className: 'nj-field__req', 'aria-hidden': 'true' }, ' *') : null),
      control,
      props.hint && !props.error ? h('div', { id: hintId, className: 'nj-field__hint' }, props.hint) : null,
      props.error ? h('div', { id: errId, className: 'nj-field__error', role: 'alert' }, h(Icons.Alert, { size: 16 }), h('span', null, h('strong', null, 'Error: '), props.error)) : null);
  }

  /* ---------- Tabs ---------- */
  function Tabs(props) {
    var items = props.items || [];
    var st = useState(props.defaultValue || (items[0] && items[0].id));
    var value = props.value !== undefined ? props.value : st[0];
    var base = useId().replace(/:/g, '');
    var refs = useRef({});
    function select(id) { if (props.onChange) props.onChange(id); if (props.value === undefined) st[1](id); }
    function onKey(e, i) {
      var n = items.length, next = null;
      var rtl = (e.currentTarget.closest('[dir]') || {}).dir === 'rtl';
      if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) next = (i + 1) % n;
      else if (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft')) next = (i - 1 + n) % n;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = n - 1;
      if (next !== null) { e.preventDefault(); select(items[next].id); var el = refs.current[items[next].id]; if (el) el.focus(); }
    }
    return h('div', { className: cx('nj-tabs', props.className) },
      h('div', { role: 'tablist', 'aria-label': props.label, className: 'nj-tabs__list' },
        items.map(function (it, i) {
          var on = it.id === value;
          return h('button', {
            key: it.id, type: 'button', role: 'tab', id: base + '-t-' + it.id, 'aria-selected': on, 'aria-controls': base + '-p-' + it.id,
            tabIndex: on ? 0 : -1, className: cx('nj-tabs__tab', on && 'is-selected'),
            ref: function (el) { refs.current[it.id] = el; }, onClick: function () { select(it.id); }, onKeyDown: function (e) { onKey(e, i); }
          }, it.label);
        })),
      items.map(function (it) {
        return it.id === value ? h('div', { key: it.id, role: 'tabpanel', id: base + '-p-' + it.id, 'aria-labelledby': base + '-t-' + it.id, tabIndex: 0, className: 'nj-tabs__panel' }, it.content) : null;
      }));
  }

  /* ---------- DataTable ---------- */
  function DataTable(props) {
    var cols = props.columns || [], rows = props.rows || [];
    return h('div', { className: cx('nj-table-wrap', props.className), tabIndex: 0, role: 'region', 'aria-label': props.caption || 'Table' },
      h('table', { className: 'nj-table' },
        props.caption ? h('caption', { className: 'nj-table__caption' }, props.caption) : null,
        h('thead', null, h('tr', null, cols.map(function (c) {
          return h('th', { key: c.key, scope: 'col', className: c.align === 'end' ? 'is-end' : undefined }, c.header);
        }))),
        h('tbody', null, rows.map(function (r, i) {
          return h('tr', { key: r.id || i }, cols.map(function (c, j) {
            var v = c.render ? c.render(r) : r[c.key];
            return j === 0 ? h('th', { key: c.key, scope: 'row', className: 'nj-table__rowhead' }, v) : h('td', { key: c.key, className: c.align === 'end' ? 'is-end' : undefined }, v);
          }));
        }))));
  }

  /* ---------- Notice ---------- */
  var NOTICE = { info: ['Note', Icons.Info], success: ['Success', Icons.Check], warning: ['Warning', Icons.Alert], danger: ['Error', Icons.Alert] };
  function Notice(props) {
    var tone = props.tone || 'info';
    var def = NOTICE[tone] || NOTICE.info;
    var Ic = def[1];
    return h('div', { className: cx('nj-notice', 'nj-notice--' + tone, props.className), role: tone === 'danger' ? 'alert' : 'status' },
      h('span', { className: 'nj-notice__icon' }, h(Ic, { size: 20 })),
      h('div', { className: 'nj-notice__text' },
        h('div', { className: 'nj-notice__title' }, h('span', { className: 'nj-notice__word' }, def[0] + (props.title ? ': ' : '')), props.title),
        props.children ? h('div', { className: 'nj-notice__body' }, props.children) : null),
      props.onDismiss ? h('button', { type: 'button', className: 'nj-notice__close', 'aria-label': 'Dismiss', onClick: props.onDismiss }, h(Icons.Close, { size: 18 })) : null);
  }


  /* ---------- Ruler: the brand motif, drawn from tokens ---------- */
  function Ruler(props) {
    var H = props.height || 288, c = Math.round(H / 2), ticks = [];
    var accent = props.accent !== false;
    for (var k = -Math.ceil(c / 12); k <= Math.ceil((H - c) / 12); k++) {
      var y = c + 12 * k;
      if (y < 0 || y > H) continue;
      var kind = k === 0 ? 'mark' : (k % 4 === 0 ? 'major' : 'minor');
      var top = k === 0 ? y - 1 : y;
      ticks.push(h('span', { key: 'l' + k, className: 'nj-ruler__t nj-ruler__t--' + kind + (kind === 'mark' && !accent ? ' is-ink' : ''), style: { top: top, insetInlineStart: 0 } }));
      ticks.push(h('span', { key: 'r' + k, className: 'nj-ruler__t nj-ruler__t--' + kind + (kind === 'mark' && !accent ? ' is-ink' : ''), style: { top: top, insetInlineEnd: 0 } }));
    }
    return h('div', { className: cx('nj-ruler', props.className), style: { height: H }, 'aria-hidden': 'true' }, ticks);
  }

  /* ---------- Header ---------- */
  function Header(props) {
    var st = useState(false), open = st[0], setOpen = st[1];
    var id = 'nj-nav-' + useId().replace(/:/g, '');
    var nav = props.nav || [], langs = props.languages || [];
    return h('header', { className: cx('nj-header', props.tone === 'inverse' && 'nj-header--inverse', props.className) },
      h('div', { className: 'nj-container nj-header__bar' },
        h('a', { className: 'nj-header__brand', href: props.brandHref || '/', 'aria-label': 'NAJAH AI home' },
          props.logo || h(Logo, { variant: 'compact', scale: 0.3, tone: props.tone === 'inverse' ? 'inverse' : 'auto' })),
        h('nav', { id: id, className: cx('nj-header__nav', open && 'is-open'), 'aria-label': props.navLabel || 'Main' },
          h('ul', { className: 'nj-header__list' }, nav.map(function (it) {
            return h('li', { key: it.href }, h('a', { href: it.href, className: 'nj-header__link', 'aria-current': it.current ? 'page' : undefined }, it.label));
          }))),
        h('div', { className: 'nj-header__tools' },
          langs.length ? h('ul', { className: 'nj-lang', 'aria-label': props.languagesLabel || 'Language' }, langs.map(function (l) {
            return h('li', { key: l.code }, h('a', { href: l.href || '#', lang: l.code, hrefLang: l.code, className: 'nj-lang__item', 'aria-current': l.current ? 'true' : undefined }, l.label));
          })) : null,
          props.cta || null,
          h('button', { type: 'button', className: 'nj-header__menu', 'aria-expanded': open, 'aria-controls': id, onClick: function () { setOpen(!open); } }, h(open ? Icons.Close : Icons.Menu, { size: 22 }), h('span', { className: 'nj-sr' }, open ? 'Close menu' : 'Open menu')))));
  }

  /* ---------- Hero ---------- */
  function Hero(props) {
    var tone = props.tone || 'default';
    return h('section', { className: cx('nj-hero', 'nj-hero--' + tone, props.className) },
      h('div', { className: 'nj-container nj-hero__grid' },
        h('div', { className: 'nj-hero__text' },
          props.eyebrow ? h('p', { className: 'nj-hero__eyebrow eyebrow' }, props.eyebrow) : null,
          h('h1', { className: 'nj-hero__title display' }, props.title),
          props.lead ? h('p', { className: 'nj-hero__lead body-lg' }, props.lead) : null,
          props.actions ? h('div', { className: 'nj-hero__actions' }, props.actions) : null),
        props.ruler !== false ? h('div', { className: 'nj-hero__ruler' }, h(Ruler, { height: 360 })) : null));
  }

  /* ---------- Section ---------- */
  function Section(props) {
    var tone = props.tone || 'default';
    return h('section', { id: props.id, className: cx('nj-section', 'nj-section--' + tone, props.className) },
      h('div', { className: 'nj-container' },
        props.eyebrow || props.title || props.lead ? h('div', { className: 'nj-section__head' },
          props.eyebrow ? h('p', { className: 'nj-section__eyebrow eyebrow' }, props.eyebrow) : null,
          props.title ? h('h2', { className: 'nj-section__title h2' }, props.title) : null,
          props.lead ? h('p', { className: 'nj-section__lead body-lg' }, props.lead) : null) : null,
        props.children));
  }

  /* ---------- Footer ---------- */
  function Footer(props) {
    var cols = props.columns || [];
    return h('footer', { className: cx('nj-footer', props.className) },
      h('div', { className: 'nj-container' },
        h('div', { className: 'nj-footer__grid' },
          h('div', { className: 'nj-footer__brand' },
            props.logo || h(Logo, { variant: 'compact', scale: 0.4, tone: 'inverse' }),
            props.contact ? h('div', { className: 'nj-footer__contact body-sm' }, props.contact) : null),
          cols.map(function (c) {
            return h('nav', { key: c.title, className: 'nj-footer__col', 'aria-label': c.title },
              h('h2', { className: 'nj-footer__heading eyebrow' }, c.title),
              h('ul', { className: 'nj-footer__list' }, c.links.map(function (l) { return h('li', { key: l.href }, h('a', { href: l.href, className: 'nj-footer__link' }, l.label)); })));
          })),
        props.legal ? h('div', { className: 'nj-footer__legal caption' }, props.legal) : null));
  }

  window.Najah = { Logo: Logo, Button: Button, Badge: Badge, Card: Card, Field: Field, Tabs: Tabs, DataTable: DataTable, Notice: Notice, Ruler: Ruler, Header: Header, Hero: Hero, Section: Section, Footer: Footer, Icons: Icons };
})();
