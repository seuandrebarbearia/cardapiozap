(() => {
  if (!['www.siteprolocal.com.br', 'siteprolocal.com.br'].includes(location.hostname)) return;
  const id = 'G-Q20NEKSBLF';
  const key = 'siteprolocal.analytics';
  const banner = document.querySelector('#cookies');
  const preferences = document.querySelector('#preferences');
  const accept = document.querySelector('#accept');
  const decline = document.querySelector('#decline');
  let active = false;

  function start() {
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', id, {allow_google_signals: false, allow_ad_personalization_signals: false});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="https://wa.me/"]');
      if (!link || !active) return;
      const section = link.closest('section, header');
      gtag('event', 'whatsapp_click', {
        placement: section?.id || section?.className || 'cabecalho',
        button_text: link.textContent.trim()
      });
    });
  }

  function choose(allowed) {
    try { localStorage.setItem(key, allowed ? 'yes' : 'no'); } catch {}
    banner.hidden = true;
    if (allowed) start();
    else if (active) {
      active = false;
      window['ga-disable-' + id] = true;
      for (const name of ['_ga', '_ga_' + id.slice(2)]) {
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=siteprolocal.com.br';
        document.cookie = name + '=; Max-Age=0; Path=/';
      }
      location.reload();
    }
  }

  preferences.hidden = false;
  preferences.onclick = () => { banner.hidden = false; decline.focus(); };
  accept.onclick = () => choose(true);
  decline.onclick = () => choose(false);
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  if (saved === 'yes') start();
  else if (saved !== 'no') banner.hidden = false;
})();
