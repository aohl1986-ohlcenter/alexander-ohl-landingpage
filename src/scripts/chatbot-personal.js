// chatbot-personal.js — Knowledge Base & Logic für Alexander Ohl (Personal Branding)
// Fokus 1: Alexander Ohl als Person, Werdegang, Skills, Referenzen & Expertise.
// Fokus 2: Pragma-Code als Gründer-Agentur mit Dienstleistungen, Paketen & Preisen.

import { pragmaCodeChannels } from '../data/person';

// ── Preise ──────────────────────────────────────────────────────────────────
// Kommen zur Laufzeit von pragma-code.de: /chatbot-prices.json wird dort aus
// derselben Quelle gebaut wie die Seite /pakete-preise (src/data/pricing.ts im
// Repo modern-it-solutions-astro) und per CORS freigegeben. Bis 25.09.2026
// standen die Preise hier als Text — und waren nach dem Preis-Update vom 23.09.
// veraltet (Stundenkontingente, ein falscher KI-Sprint-Preis und ein Förderversprechen, das Pragma Code nicht geben darf).
// Hier keine Euro-Beträge mehr eintragen.
// Die frühere Rechner-Tabelle (TYPES/ADDONS/PKG) war nie angebunden und ist raus.
const PRICES_URL = 'https://www.pragma-code.de/chatbot-prices.json';
const PC = 'https://www.pragma-code.de';
let pricesPromise = null;
function loadPrices() {
  if (!pricesPromise) {
    pricesPromise = fetch(PRICES_URL)
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null);
  }
  return pricesPromise;
}
const eD = n => `${n.toLocaleString('de-DE')} €`;
const eE = n => `€${n.toLocaleString('en-US')}`;
const fixedOf = (P, id) => P.fixed.find(f => f.id === id);
const pkgD = x => x.price == null ? 'auf Anfrage' : `${x.from ? 'ab ' : ''}${eD(x.price)}`;
const pkgE = x => x.price == null ? 'on request' : `${x.from ? 'from ' : ''}${eE(x.price)}`;
const PRICES_UNAVAILABLE = {
  de: 'Die aktuellen Preise finden Sie auf <a href="https://www.pragma-code.de/pakete-preise" target="_blank" rel="noopener">pragma-code.de/pakete-preise</a>.',
  en: 'You can find the current prices at <a href="https://www.pragma-code.de/en/packages-pricing" target="_blank" rel="noopener">pragma-code.de/en/packages-pricing</a>.'
};

const socialLinks = pragmaCodeChannels.map(({ name, url, display }) =>
  `• <a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${name} · ${display}" title="${name} · ${display}">${name} · ${display}</a>`
).join('<br/>');
const personalLinkedIn = '<a href="https://www.linkedin.com/in/alexander-ohl/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn · Alexander Ohl" title="LinkedIn · Alexander Ohl">LinkedIn</a>';
const socialMediaTopic = {
  id: 'social-media',
  keywords: [
    'social media', 'socials', 'soziale netzwerke', 'sozialen netzwerken',
    'kanal', 'kanaele', 'kanaelen', 'channels', 'folgen', 'follow',
    'instagram', 'youtube', 'tiktok', 'threads', 'facebook'
  ],
  de: `<b>Alexander persönlich:</b> ${personalLinkedIn}<br/><br/><b>Pragma Code (Firma):</b><br/>${socialLinks}`,
  en: `<b>Alexander personally:</b> ${personalLinkedIn}<br/><br/><b>Pragma Code (company):</b><br/>${socialLinks}`
};

const socialContextKeywords = new Set([
  'alexander', 'ohl', 'profil', 'ueber alexander', 'about alexander',
  'pragma code', 'pragma', 'agentur', 'firma', 'unternehmen', 'agency', 'wo'
]);

// ── Q&A Topics (Personal Branding Focus 1 + Pragma-Code Focus 2) ──────────────
const topics = [
  {
    id: 'about-alexander',
    keywords: [
      'alexander', 'ohl', 'über mich', 'ueber mich', 'wer bist du', 'wer ist alexander',
      'profil', 'hintergrund', 'inhaber', 'biographie', 'bio', 'person', 'experience',
      'who is alexander', 'about alexander', 'who are you', 'über alexander'
    ],
    de: `👋 Ich bin <b>Alexander Ohl</b> — KI-Automatisierungs-Engineer, Full-Stack-Entwickler und Gründer von <b>Pragma-Code</b>.<br/><br/>
Seit über <b>15 Jahren</b> entwickle ich digitale Systeme und verknüpfe modernste Softwarearchitekturen mit praxistauglicher KI-Automatisierung für mittelständische Unternehmen im DACH-Raum.<br/><br/>
📍 <b>Stationen:</b> Marine-Soldat (Fregatte Bayern) → Systemadministration → Automatisierungstechnik → Marketing & PPC → Agenturgründung → KI-Automatisierungs-Engineer & Gründer von Pragma-Code.<br/><br/>
🔗 <a href="#werdegang">Werdegang ansehen</a> | <a href="#expertise">Expertise & Skills</a> | <a href="https://www.pragma-code.de/alexander-ohl" target="_blank" rel="noopener">Pragma-Code Profil</a>`,
    en: `👋 I am <b>Alexander Ohl</b> — AI Automation Engineer, Full-Stack Developer, and founder of <b>Pragma-Code</b>.<br/><br/>
For over <b>15 years</b>, I have been building digital systems, combining state-of-the-art software architectures with pragmatic AI automation for SMEs across the DACH region.<br/><br/>
📍 <b>Background:</b> Navy serviceman (Frigate Bayern) → System Administration → Automation Engineering → Marketing & PPC → Agency Founder → AI Automation Engineer & Founder of Pragma-Code.<br/><br/>
🔗 <a href="#career">View Career Timeline</a> | <a href="#expertise">Expertise & Skills</a> | <a href="https://www.pragma-code.de/alexander-ohl" target="_blank" rel="noopener">Pragma-Code Profile</a>`
  },
  {
    id: 'werdegang',
    keywords: [
      'werdegang', 'karriere', 'stationen', 'lebenslauf', 'cv', 'erfahrung', 'geschichte',
      'vergangenheit', 'marine', 'bundeswehr', 'kikxxl', 'est', 'juedische gemeinde',
      'netrise', 'ohlcenter', 'studio 360', 'next choice', 'career', 'timeline', 'background'
    ],
    de: `📜 <b>Beruflicher Werdegang von Alexander Ohl:</b><br/><br/>
• <b>2024–heute:</b> Gründer & KI-Automatisierungs-Engineer bei <b>Pragma-Code</b><br/>
• <b>2023:</b> PPC Manager & Funnel-Optimierung bei Next Choice Agency (u. a. Alando Palais)<br/>
• <b>2020–2023:</b> Gründer der internationalen Digitalagentur Studio 360°<br/>
• <b>2018–2020:</b> Freiberuflicher IT-Freelancer (Remote, bis zu 7 Parallelprojekte)<br/>
• <b>2016–2018:</b> Gründer & Geschäftsführer OHLcenter EDV (Web & IT-Services)<br/>
• <b>2013–2016:</b> Marketing Manager bei Netrise Solution (Cisco/HP Hardware)<br/>
• <b>2012–2013:</b> IT-Systemadministrator bei der Jüdischen Gemeinde Osnabrück<br/>
• <b>2010–2012:</b> Elektroniker für Automatisierungstechnik bei EST GmbH<br/>
• <b>2009–2010:</b> Systemadmin bei KiKxxl GmbH<br/>
• <b>2005–2009:</b> SaZ 4 bei der Deutschen Marine (Fregatte „Bayern" F217)<br/><br/>
🔗 <a href="#werdegang">Vollständigen Werdegang auf der Seite ansehen</a>`,
    en: `📜 <b>Alexander Ohl's Career Timeline:</b><br/><br/>
• <b>2024–present:</b> Founder & AI Automation Engineer at <b>Pragma-Code</b><br/>
• <b>2023:</b> PPC Manager & Funnel Optimization at Next Choice Agency (e.g. Alando Palais)<br/>
• <b>2020–2023:</b> Founder of international digital agency Studio 360°<br/>
• <b>2018–2020:</b> Freelance IT Consultant & Web Developer (up to 7 parallel clients)<br/>
• <b>2016–2018:</b> Founder & Managing Director of OHLcenter EDV<br/>
• <b>2013–2016:</b> Marketing Manager at Netrise Solution (Cisco/HP Hardware)<br/>
• <b>2012–2013:</b> IT System Administrator at Jewish Community Osnabrück<br/>
• <b>2010–2012:</b> Electronics Technician for Automation at EST GmbH<br/>
• <b>2009–2010:</b> IT System Administrator at KiKxxl GmbH<br/>
• <b>2005–2009:</b> Navy Serviceman aboard frigate "Bayern" (F217)<br/><br/>
🔗 <a href="#career">View full timeline on page</a>`
  },
  {
    id: 'ausbildung',
    keywords: [
      'ausbildung', 'studium', 'hochschule', 'mechatronik', 'abitur', 'schule',
      'informatik', 'osnabrueck', 'bersenbrueck', 'sophie scholl', 'education', 'degree', 'university'
    ],
    de: `🎓 <b>Schul- & Hochschulausbildung:</b><br/><br/>
• <b>2013:</b> Mechatronik an der Hochschule Osnabrück (Studium abgebrochen)<br/>
• <b>2009:</b> Abitur über den 2. Bildungsweg am Abendgymnasium Sophie Scholl<br/>
• <b>2004:</b> Berufsfachschule Informatik an der BBS Bersenbrück<br/>
• <b>2004:</b> Realschulabschluss an der Realschule Neuenkirchen<br/><br/>
Die Kombination aus Mechatronik, Informatik und jahrelanger Praxiserfahrung prägt Alexanders pragmatischen IT-Ingenieurs-Ansatz.`,
    en: `🎓 <b>Education:</b><br/><br/>
• <b>2013:</b> Mechatronics at Osnabrück University of Applied Sciences (studies discontinued)<br/>
• <b>2009:</b> Abitur (Evening Grammar School Sophie Scholl)<br/>
• <b>2004:</b> Vocational College for Computer Science at BBS Bersenbrück<br/>
• <b>2004:</b> Secondary School Certificate (Realschule Neuenkirchen)<br/><br/>
The synergy of mechatronics, computer science, and engineering experience forms Alexander's pragmatic approach to modern software.`
  },
  {
    id: 'skills',
    keywords: [
      'skills', 'kenntnisse', 'stack', 'technologien', 'programmierung', 'sprachen',
      'react', 'nextjs', 'astro', 'typescript', 'python', 'php', 'n8n', 'rag', 'ki agenten',
      'docker', 'git', 'seo', 'geo', 'tech stack', 'technologie', 'frameworks'
    ],
    de: `⚡ <b>Tech-Stack & Kernkompetenzen:</b><br/><br/>
• <b>Frontend & Web:</b> React, Next.js, Astro, TypeScript, Tailwind CSS, Vue.js<br/>
• <b>Backend & Daten:</b> Node.js, Python, PHP, REST APIs, SQL, Docker, Git<br/>
• <b>KI & Automatisierung:</b> n8n, RAG-Systeme, LLM-Agenten, RPA, Zapier/Make<br/>
• <b>Sichtbarkeit & E-Commerce:</b> SEO, GEO (Generative Engine Optimization), Shopify, WooCommerce, JTL-Shop<br/><br/>
🔗 <a href="#expertise">Zu den Expertise-Bereichen</a>`,
    en: `⚡ <b>Tech Stack & Core Competencies:</b><br/><br/>
• <b>Frontend & Web:</b> React, Next.js, Astro, TypeScript, Tailwind CSS, Vue.js<br/>
• <b>Backend & Data:</b> Node.js, Python, PHP, REST APIs, SQL, Docker, Git<br/>
• <b>AI & Automation:</b> n8n, RAG systems, LLM agents, RPA, Zapier/Make<br/>
• <b>Visibility & E-Commerce:</b> SEO, GEO (Generative Engine Optimization), Shopify, WooCommerce, JTL-Shop<br/><br/>
🔗 <a href="#expertise">Explore Expertise Sections</a>`
  },
  {
    id: 'referenzen',
    keywords: [
      'referenzen', 'projekte', 'kunden', 'beispiele', 'esentrans', 'imkerpur', 'kk bau',
      'alando', 'kasinopark', 'shooting solutions', 'yms', 'reisemobile', 'n&w', 'physiotherapie',
      'portfolio', 'cases', 'references'
    ],
    de: `📁 <b>Ausgewählte Kundenprojekte & Referenzen:</b><br/><br/>
• <b>EsenTrans (esentrans.de):</b> WordPress-Schema-Plugin (+111 % Klicks)<br/>
• <b>ImkerPur (imkerpur.de/lp):</b> JTL-Shop Erweiterung & SEO-Landingpages<br/>
• <b>N&W Reisemobile (n-w-reisemobile.de):</b> Webdesign, SEO & Social Media<br/>
• <b>Physiotherapie Osnabrück (physiotherapie-osnabrück.com):</b> Webpräsenz & Local SEO<br/>
• <b>Shooting Solutions (shooting-solutions.de):</b> 6-Monate SEO-Sprint (Backlinks, Content)<br/>
• <b>K&K Bau GbR (k-kbau.de):</b> Komplett-Relaunch & SEO für Bauunternehmen<br/>
• <b>Alando Palais (alando-palais.de):</b> Google-Business & Reputation<br/>
• <b>Kasinopark (kasinopark.com):</b> Mehrjährige Webentwicklung & Betreuung<br/>
• <b>YMS Osnabrück (yms-osnabrueck.de):</b> SEO, Sichtbarkeit & Social Media<br/><br/>
🔗 <a href="#referenzen">Referenzen im Detail auf der Seite ansehen</a>`,
    en: `📁 <b>Selected Client Projects & Case Studies:</b><br/><br/>
• <b>EsenTrans (esentrans.de):</b> Custom schema plugin (+111% clicks)<br/>
• <b>ImkerPur (imkerpur.de/lp):</b> JTL-Shop expansion & landing pages<br/>
• <b>N&W Reisemobile (n-w-reisemobile.de):</b> Web design, SEO & social media<br/>
• <b>Physiotherapie Osnabrück (physiotherapie-osnabrück.com):</b> Web presence & local SEO<br/>
• <b>Shooting Solutions (shooting-solutions.de):</b> 6-month SEO sprint (backlinks, content)<br/>
• <b>K&K Bau GbR (k-kbau.de):</b> Full website design, build & SEO<br/>
• <b>Alando Palais (alando-palais.de):</b> Google Business & reputation<br/>
• <b>Kasinopark (kasinopark.com):</b> Multi-year web development & care<br/>
• <b>YMS Osnabrück (yms-osnabrueck.de):</b> Local SEO & social media<br/><br/>
🔗 <a href="#references">View detailed case studies on page</a>`
  },
  {
    id: 'pragma-code',
    keywords: [
      'pragma code', 'pragma', 'agentur', 'firma', 'unternehmen', 'dienstleistungen',
      'services', 'dienstleister', 'beratung', 'consulting', 'agency'
    ],
    de: (P) => `🏢 <b>Über Alexanders Agentur Pragma-Code:</b><br/><br/>
Alexander Ohl führt <b>Pragma-Code</b> als spezialisiertes IT-Consulting & Entwicklungs-Unternehmen für den DACH-Raum.<br/><br/>
<b>Drei Kernsäulen:</b><br/>
1. <b>KI & Automatisierung</b> (n8n-Workflows, RAG, KI-Agenten — Prozess-Check ${pkgD(P.automation[0])}, KI-Sprint ${pkgD(P.automation[1])}, Agent-Betrieb ab ${eD(P.agent[0].price)}/Monat)<br/>
2. <b>Sichtbarkeit (SEO & GEO)</b> (Google-Ranking, KI-Sichtbarkeits-Monitoring ab ${eD(P.monitoring[0].price)}/Monat)<br/>
3. <b>Web & E-Commerce</b> (Astro, Next.js, WordPress-/TYPO3-Migrationen, Shopify, WooCommerce)<br/><br/>
Dazu: die <b>KI-Video-Fabrik</b> (Einrichtung ${pkgD(P.videoSetup[0])}) und <b>Rust-Entwicklung</b> (Performance-Audit ${eD(fixedOf(P, 'rust-audit').price)}).<br/><br/>
<b>Neu:</b> der <b>KI-Telefonassistent</b> (ab ${eD(fixedOf(P, 'telefonassistent-basis').price)}), die <b>Buchhaltungs- & ERP-Anbindung</b> (DATEV, sevDesk, Odoo), die automatisierte <b>Belegverarbeitung</b> und der <b>KI-Produktberater</b> für Shops — fragen Sie einfach nach einem davon.<br/><br/>
💡 Festpreise statt Stundensätze: Scope und Preis werden vor Projektstart schriftlich vereinbart.<br/><br/>
🔗 <a href="https://www.pragma-code.de" target="_blank" rel="noopener">www.pragma-code.de besuchen</a> | <a href="https://www.pragma-code.de/pakete-preise" target="_blank" rel="noopener">Pakete & Preise von Pragma-Code</a>`,
    en: (P) => `🏢 <b>About Alexander's Agency Pragma-Code:</b><br/><br/>
Alexander Ohl operates <b>Pragma-Code</b> as a specialized IT consulting & engineering consultancy for the DACH region.<br/><br/>
<b>Three Core Pillars:</b><br/>
1. <b>AI & Automation</b> (n8n workflows, RAG, AI agents — Process Check ${pkgE(P.automation[0])}, AI Sprint ${pkgE(P.automation[1])}, Agent Operations from ${eE(P.agent[0].price)}/mo)<br/>
2. <b>Visibility (SEO & GEO)</b> (Google ranking, AI Visibility Monitoring from ${eE(P.monitoring[0].price)}/mo)<br/>
3. <b>Web & E-Commerce</b> (Astro, Next.js, WordPress/TYPO3 migrations, Shopify, WooCommerce)<br/><br/>
Plus: the <b>AI Video Factory</b> (setup ${pkgE(P.videoSetup[0])}) and <b>Rust development</b> (Performance Audit ${eE(fixedOf(P, 'rust-audit').price)}).<br/><br/>
<b>New:</b> the <b>AI Phone Assistant</b> (from ${eE(fixedOf(P, 'telefonassistent-basis').price)}), <b>accounting & ERP integration</b> (DATEV, sevDesk, Odoo), automated <b>invoice processing</b> and the <b>AI Product Advisor</b> for shops — just ask about any of them.<br/><br/>
💡 Fixed prices instead of hourly rates: scope and price are agreed in writing before the project starts.<br/><br/>
🔗 <a href="https://www.pragma-code.de/en" target="_blank" rel="noopener">Visit www.pragma-code.de</a> | <a href="https://www.pragma-code.de/en/packages-pricing" target="_blank" rel="noopener">Pragma-Code Packages & Pricing</a>`
  },
  {
    id: 'pragma-loesungen',
    keywords: [
      'telefonassistent', 'telefon assistent', 'ki telefon', 'telefonzentrale', 'anrufe', 'anrufannahme',
      'voicebot', 'voice bot', 'voice agent', 'phone assistant', 'ai phone',
      'erp', 'datev', 'sevdesk', 'lexoffice', 'odoo', 'e-rechnung', 'xrechnung', 'zugferd', 'erp integration',
      'beleg', 'belege', 'belegverarbeitung', 'eingangsrechnung', 'eingangsrechnungen', 'buchhaltung', 'bookkeeping', 'invoice processing',
      'produktberater', 'kaufberatung', 'kaufberater', 'produktfinder', 'product advisor'
    ],
    de: (P) => `🧩 <b>Fertige Lösungen von Pragma-Code</b> — jeweils zum Festpreis:<br/><br/>
📞 <b>KI-Telefonassistent</b> — nimmt Anrufe auf Ihrer bestehenden Nummer an, beantwortet Fragen und schickt eine Rückrufnotiz. Basis ${eD(fixedOf(P, 'telefonassistent-basis').price)} · Plus mit Terminbuchung ${eD(fixedOf(P, 'telefonassistent-plus').price)}. <a href="${PC}/ki-telefonassistent" target="_blank" rel="noopener">Details</a><br/><br/>
🔗 <b>Buchhaltungs- & ERP-Anbindung</b> — Buchhaltung, ERP, Shop und DATEV per API verbunden, E-Rechnung nach EN 16931 inklusive.${P.erp ? ` Start mit dem ${P.erp[0].name.de.replace(/^Der /, '')} für ${pkgD(P.erp[0])}, danach Festpreis für die Umsetzung.` : ''} <a href="${PC}/buchhaltung-erp-anbindung" target="_blank" rel="noopener">Details</a><br/><br/>
🧾 <b>Belegverarbeitung</b> — Belegeingang, KI-Erfassung und Zahlungs-Zuordnung; die Kontierung bleibt bei der Steuerkanzlei.${P.belege ? ` ${P.belege.map(b => `${b.name.de} ${pkgD(b)}`).join(' · ')}.` : ''} <a href="${PC}/belegverarbeitung-automatisieren" target="_blank" rel="noopener">Details</a><br/><br/>
🛍️ <b>KI-Produktberater</b> — führt Shop-Kunden zum passenden Produkt. Prototyp ${eD(fixedOf(P, 'produktberater-prototyp').price)} · Pilot ${eD(fixedOf(P, 'produktberater-pilot').price)}. <a href="${PC}/ki-produktberater" target="_blank" rel="noopener">Details</a><br/><br/>
🔗 <a href="${PC}/pakete-preise" target="_blank" rel="noopener">Alle Pakete & Preise</a>`,
    en: (P) => `🧩 <b>Ready-made solutions from Pragma-Code</b> — each at a fixed price:<br/><br/>
📞 <b>AI Phone Assistant</b> — answers calls on your existing number, responds to questions and sends a callback note. Basis ${eE(fixedOf(P, 'telefonassistent-basis').price)} · Plus with appointment booking ${eE(fixedOf(P, 'telefonassistent-plus').price)}. <a href="${PC}/en/ai-phone-assistant" target="_blank" rel="noopener">Details</a><br/><br/>
🔗 <b>Accounting & ERP Integration</b> — accounting, ERP, shop and DATEV connected via API, e-invoicing to EN 16931 included.${P.erp ? ` Starts with ${P.erp[0].name.en} at ${pkgE(P.erp[0])}, then a fixed price for implementation.` : ''} <a href="${PC}/en/accounting-erp-integration" target="_blank" rel="noopener">Details</a><br/><br/>
🧾 <b>Invoice Processing</b> — document intake, AI capture and payment matching; ledger posting stays with your tax advisor.${P.belege ? ` ${P.belege.map(b => `${b.name.en} ${pkgE(b)}`).join(' · ')}.` : ''} <a href="${PC}/en/invoice-processing-automation" target="_blank" rel="noopener">Details</a><br/><br/>
🛍️ <b>AI Product Advisor</b> — guides shoppers to the right product. Prototype ${eE(fixedOf(P, 'produktberater-prototyp').price)} · Pilot ${eE(fixedOf(P, 'produktberater-pilot').price)}. <a href="${PC}/en/ai-product-advisor" target="_blank" rel="noopener">Details</a><br/><br/>
🔗 <a href="${PC}/en/packages-pricing" target="_blank" rel="noopener">All packages & pricing</a>`
  },
  {
    id: 'preise-pakete',
    keywords: [
      'preise', 'kosten', 'pakete', 'retainer', 'tarif', 'tarife', 'festpreis',
      'stundensatz', 'budget', 'pricing', 'packages', 'rates',
      'prototyp', 'prototype', 'pflichtenheft', 'wartung', 'care', 'maintenance',
      'ki sprint', 'ai sprint', 'prozess check', 'audit', 'bfsg', 'migration', 'was kostet'
    ],
    de: (P) => `💰 <b>Preise & Betreuungstarife bei Pragma-Code:</b><br/><br/>
Festpreise statt Stundensätze — Scope und Preis werden vor Projektstart schriftlich vereinbart.<br/><br/>
<b>📦 Monatliche Umsetzungstarife</b> (${P.retainerMinMonths} Mt. Laufzeit, 2 Mt. gratis bei Jahreszahlung):<br/>
${P.retainers.map(r => `• <b>${r.name.de}</b> — ${eD(r.monthly)}/Monat${r.popular ? ' ⭐ Beliebt' : ''}<br/>`).join('')}• <b>Care-Only</b> (nur Wartung & Uptime) — ab ${eD(P.careOnly.from)}/Monat (${P.careOnly.minMonths} Mt.)<br/><br/>
<b>🔁 Laufende Produkte:</b><br/>
• KI-Sichtbarkeits-Monitoring — ab ${eD(P.monitoring[0].price)}/Monat<br/>
• Agent-Betrieb — ab ${eD(P.agent[0].price)}/Monat<br/>
• KI-Video-Fabrik — Betrieb ab ${eD(P.videoOps[0].monthly)}/Monat (Einrichtung ${pkgD(P.videoSetup[0])})<br/><br/>
<b>⚡ Einmal-Festpreise:</b><br/>
• ${fixedOf(P, 'tiefenanalyse').name.de} — ab ${eD(fixedOf(P, 'tiefenanalyse').price)}<br/>
• ${P.automation[0].name.de} — ${pkgD(P.automation[0])} (wird beim Sprint angerechnet)<br/>
${['bfsg', 'ai-visibility-audit', 'ki-sprint', 'rust-audit'].map(id => `• ${fixedOf(P, id).name.de} — ${eD(fixedOf(P, id).price)}<br/>`).join('')}• Website-Assistent ohne LLM — Basis ${eD(fixedOf(P, 'assistent-basis').price)} · Plus ${eD(fixedOf(P, 'assistent-plus').price)}<br/>
• KI-Telefonassistent — Basis ${eD(fixedOf(P, 'telefonassistent-basis').price)} · Plus ${eD(fixedOf(P, 'telefonassistent-plus').price)}<br/>
• KI-Produktberater — Prototyp ${eD(fixedOf(P, 'produktberater-prototyp').price)} · Pilot ${eD(fixedOf(P, 'produktberater-pilot').price)}<br/>
${P.belege ? `• ${P.belege[0].name.de} (Belegverarbeitung) — ${pkgD(P.belege[0])}<br/>` : ''}${P.erp ? `• ${P.erp[0].name.de} (Buchhaltungs- & ERP-Anbindung) — ${pkgD(P.erp[0])}<br/>` : ''}${P.wpMigration && P.typo3Migration ? `• Migration — WordPress ab ${eD(P.wpMigration[0].price)} · TYPO3 ab ${eD(P.typo3Migration[0].price)}<br/>` : `• ${fixedOf(P, 'migration').name.de} — ab ${eD(fixedOf(P, 'migration').price)}<br/>`}
• ${fixedOf(P, 'fokus-prototyp').name.de} (statt Pflichtenheft) — ${eD(fixedOf(P, 'fokus-prototyp').price)}<br/>
• ${P.automation[2].name.de} — ${pkgD(P.automation[2])}<br/>
• ${fixedOf(P, 'erweiterter-prototyp').name.de} — ${eD(fixedOf(P, 'erweiterter-prototyp').price)}<br/><br/>
🔗 <a href="https://www.pragma-code.de/pakete-preise" target="_blank" rel="noopener">Vollständige Preisliste ansehen</a>`,
    en: (P) => `💰 <b>Pricing & Retainer Plans at Pragma-Code:</b><br/><br/>
Fixed prices instead of hourly rates — scope and price are agreed in writing before the project starts.<br/><br/>
<b>📦 Monthly Retainer Plans</b> (${P.retainerMinMonths}-mo minimum; 2 months free with annual billing):<br/>
${P.retainers.map(r => `• <b>${r.name.en}</b> — ${eE(r.monthly)}/mo${r.popular ? ' ⭐ Popular' : ''}<br/>`).join('')}• <b>Care-Only</b> (maintenance & uptime only) — from ${eE(P.careOnly.from)}/mo (${P.careOnly.minMonths}-mo minimum)<br/><br/>
<b>🔁 Ongoing products:</b><br/>
• AI Visibility Monitoring — from ${eE(P.monitoring[0].price)}/mo<br/>
• Agent Operations — from ${eE(P.agent[0].price)}/mo<br/>
• AI Video Factory — operation from ${eE(P.videoOps[0].monthly)}/mo (setup ${pkgE(P.videoSetup[0])})<br/><br/>
<b>⚡ Fixed-Price Packages:</b><br/>
• ${fixedOf(P, 'tiefenanalyse').name.en} — from ${eE(fixedOf(P, 'tiefenanalyse').price)}<br/>
• The Process Check — ${pkgE(P.automation[0])} (credited towards the Sprint)<br/>
${['bfsg', 'ai-visibility-audit', 'ki-sprint', 'rust-audit'].map(id => `• ${fixedOf(P, id).name.en} — ${eE(fixedOf(P, id).price)}<br/>`).join('')}• Rule-based website assistant — Basis ${eE(fixedOf(P, 'assistent-basis').price)} · Plus ${eE(fixedOf(P, 'assistent-plus').price)}<br/>
• AI phone assistant — Basis ${eE(fixedOf(P, 'telefonassistent-basis').price)} · Plus ${eE(fixedOf(P, 'telefonassistent-plus').price)}<br/>
• AI Product Advisor — Prototype ${eE(fixedOf(P, 'produktberater-prototyp').price)} · Pilot ${eE(fixedOf(P, 'produktberater-pilot').price)}<br/>
${P.belege ? `• ${P.belege[0].name.en} (invoice processing) — ${pkgE(P.belege[0])}<br/>` : ''}${P.erp ? `• ${P.erp[0].name.en} (accounting & ERP integration) — ${pkgE(P.erp[0])}<br/>` : ''}${P.wpMigration && P.typo3Migration ? `• Migration — WordPress from ${eE(P.wpMigration[0].price)} · TYPO3 from ${eE(P.typo3Migration[0].price)}<br/>` : `• ${fixedOf(P, 'migration').name.en} — from ${eE(fixedOf(P, 'migration').price)}<br/>`}
• ${fixedOf(P, 'fokus-prototyp').name.en} (instead of a spec document) — ${eE(fixedOf(P, 'fokus-prototyp').price)}<br/>
• Automation Scale — ${pkgE(P.automation[2])}<br/>
• ${fixedOf(P, 'erweiterter-prototyp').name.en} — ${eE(fixedOf(P, 'erweiterter-prototyp').price)}<br/><br/>
🔗 <a href="https://www.pragma-code.de/en/packages-pricing" target="_blank" rel="noopener">View complete pricing page</a>`
  },
  {
    id: 'kontakt-booking',
    keywords: [
      'kontakt', 'anfrage', 'termin', 'calendly', 'call', 'erstgespraech', 'mail',
      'email', 'schreiben', 'buchen', 'telefon', 'contact', 'book', 'discovery call'
    ],
    de: (P) => `📅 <b>Kontakt & Erstgespräch mit Alexander Ohl:</b><br/><br/>
Sie möchten über ein Projekt, eine Automatisierung oder eine Zusammenarbeit sprechen?<br/><br/>
• <b>Calendly:</b> <a href="https://calendly.com/pragma-code-info/discovery-call" target="_blank" rel="noopener">Kostenloses Erstgespräch${P ? ` (${P.firstCallMinutes} Min.)` : ''} buchen</a><br/>
• <b>Formular:</b> Nutzen Sie das <a href="#kontakt">Kontaktformular</a> unten auf dieser Seite<br/>
• <b>E-Mail:</b> <a href="mailto:info@pragma-code.de">info@pragma-code.de</a><br/>
• <b>LinkedIn:</b> <a href="https://www.linkedin.com/in/alexander-ohl/" target="_blank" rel="noopener">Alexander Ohl auf LinkedIn</a><br/>
• <a href="#pragma-code-social">Pragma Code folgen</a><br/><br/>
🔗 <a href="#kontakt">Zum Kontaktformular springen</a>`,
    en: (P) => `📅 <b>Contact & Consultation with Alexander Ohl:</b><br/><br/>
Would you like to discuss a project, automation, or potential collaboration?<br/><br/>
• <b>Calendly:</b> <a href="https://calendly.com/pragma-code-info/discovery-call" target="_blank" rel="noopener">Book a free discovery call${P ? ` (${P.firstCallMinutes} min)` : ''}</a><br/>
• <b>Form:</b> Use the <a href="#contact">contact form</a> at the bottom of this page<br/>
• <b>Email:</b> <a href="mailto:info@pragma-code.de">info@pragma-code.de</a><br/>
• <b>LinkedIn:</b> <a href="https://www.linkedin.com/in/alexander-ohl/" target="_blank" rel="noopener">Alexander Ohl on LinkedIn</a><br/>
• <a href="#pragma-code-social">Follow Pragma Code</a><br/><br/>
🔗 <a href="#contact">Jump to contact form</a>`
  },
  {
    id: 'prinzipien',
    keywords: [
      'prinzipien', 'grundsaetze', 'philosophie', 'arbeitsweise', 'standards',
      'vendor lock in', 'lock in', 'roi', 'performance', 'dsgvo', 'principles', 'values'
    ],
    de: `⚙️ <b>Alexanders 4 Arbeits- & Architekturprinzipien:</b><br/><br/>
1. <b>Kein Vendor Lock-in (Open-Source-First):</b> n8n, Next.js, Astro, PostgreSQL & saubere APIs. 100 % Eigentum und Datenkontrolle beim Kunden.<br/>
2. <b>Messbarer ROI statt Hype:</b> Jedes KI-Projekt wird an greifbaren Kennzahlen (Zeitersparnis, Leads, Klicks) gemessen.<br/>
3. <b>Radikale Performance:</b> Sub-Sekunden-Ladezeiten & Core Web Vitals 100/100 für beste SEO-Rankings & Conversion.<br/>
4. <b>DSGVO & Datensouveränität:</b> EU/DACH-Hosting, DSGVO-Konformität & optionale On-Premise-LLMs.<br/><br/>
🔗 <a href="#prinzipien">Prinzipien im Detail ansehen</a>`,
    en: `⚙️ <b>Alexander's 4 Core Engineering Principles:</b><br/><br/>
1. <b>No Vendor Lock-in (Open-Source-First):</b> n8n, Next.js, Astro, PostgreSQL & clean APIs. 100% data autonomy for the client.<br/>
2. <b>Measurable ROI Over Hype:</b> Every project is driven by tangible KPIs (saved hours, qualified leads, citations).<br/>
3. <b>Radical Performance:</b> Sub-second load times & 100/100 Core Web Vitals for maximum SEO ranking & conversions.<br/>
4. <b>GDPR & Data Sovereignty:</b> European DACH hosting & optional on-premise LLMs for sensitive business data.<br/><br/>
🔗 <a href="#principles">View principles on page</a>`
  },
  {
    id: 'fachartikel',
    keywords: [
      'fachartikel', 'blog', 'artikel', 'analysen', 'whitepaper', 'deep dive',
      'geo statt seo', 'agentic ai workflows', 'make or buy', 'articles', 'insights'
    ],
    de: `📚 <b>Ausgewählte Fachartikel & Leitfäden:</b><br/><br/>
• <b>GEO statt SEO (2026):</b> Der Masterplan für Markenpräsenz in ChatGPT, Claude & Gemini<br/>
• <b>Agentic AI Workflows:</b> Wie KMU mit n8n & lokalen Modellen Prozesse automatisieren<br/>
• <b>Make or Buy:</b> Wann sich Custom Code mit Next.js & Astro gegenüber SaaS lohnt<br/><br/>
🔗 <a href="#fachartikel">Fachartikel auf dieser Seite ansehen</a> | <a href="https://www.pragma-code.de/blog" target="_blank" rel="noopener">Alle Artikel auf pragma-code.de/blog</a>`,
    en: `📚 <b>Featured Whitepapers & Technical Guides:</b><br/><br/>
• <b>GEO Instead of SEO (2026):</b> The masterplan for brand visibility in ChatGPT, Claude & Gemini<br/>
• <b>Agentic AI Workflows:</b> How SMEs automate routine business logic with n8n<br/>
• <b>Make or Buy:</b> When custom code with Next.js & Astro outperforms SaaS<br/><br/>
🔗 <a href="#articles">View articles on this page</a> | <a href="https://www.pragma-code.de/en/blog" target="_blank" rel="noopener">All whitepapers on pragma-code.de/en/blog</a>`
  },
  {
    id: 'standort-remote',
    keywords: [
      'standort', 'remote', 'wo', 'region', 'osnabrueck', 'dach', 'deutschland',
      'oesterreich', 'schweiz', 'vor ort', 'location', 'remote work'
    ],
    de: `📍 <b>Standort & Arbeitsweise:</b><br/><br/>
Alexander Ohl arbeitet zu <b>100 % remote</b> mit Kunden in ganz Deutschland, Österreich und der Schweiz (DACH-Raum). Persönliche Termine vor Ort in der Region Osnabrück/Münsterland oder per Video-Call sind jederzeit möglich.`,
    en: `📍 <b>Location & Remote Work:</b><br/><br/>
Alexander Ohl works <b>100% remotely</b> with clients across Germany, Austria, and Switzerland (DACH region). On-site meetings in Osnabrück or video calls are arranged flexibly.`
  }
];

const fallbacks = {
  de: 'Dazu habe ich keine genauen Details. Ich kann Ihnen Fragen zu Alexanders Werdegang, seinen Skills, Kundenprojekten oder seiner Agentur Pragma-Code beantworten. Möchten Sie direkt einen Termin vereinbaren? <br/><br/>🔗 <a href="https://calendly.com/pragma-code-info/discovery-call" target="_blank" rel="noopener">Discovery-Call bei Calendly buchen</a> | <a href="#kontakt">Nachricht senden</a>',
  en: 'I don\'t have specific details on that. I can answer questions about Alexander\'s career, tech stack, client projects, or his agency Pragma-Code. Would you like to schedule a call? <br/><br/>🔗 <a href="https://calendly.com/pragma-code-info/discovery-call" target="_blank" rel="noopener">Book a discovery call on Calendly</a> | <a href="#contact">Send a message</a>'
};

const CALENDLY_URL = 'https://calendly.com/pragma-code-info/discovery-call';

function cleanInput(text) {
  return text.toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=_`~()?]/g, '')
    .replace(/-/g, ' ')
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/\s+/g, ' ')
    .trim();
}

function findBestResponse(userInput, lang) {
  const cleaned = cleanInput(userInput);
  const words = cleaned.split(/\s+/);
  let best = null;
  let maxMatches = 0;
  let bestIsSocialContext = false;

  for (const topic of topics) {
    let matches = 0;
    let onlySocialContext = true;
    for (const keyword of topic.keywords) {
      const cleanedKeyword = cleanInput(keyword);
      const matched = cleanedKeyword.length <= 4 && !cleanedKeyword.includes(' ')
        ? words.includes(cleanedKeyword)
        : cleaned.includes(cleanedKeyword);
      if (matched) {
        matches++;
        onlySocialContext &&= socialContextKeywords.has(cleanedKeyword);
      }
    }
    if (matches > maxMatches) {
      maxMatches = matches;
      best = topic;
      bestIsSocialContext = onlySocialContext;
    }
  }

  // Namen und „wo“ liefern bei Fragen nach Kanälen nur den Kontext.
  if ((!best || bestIsSocialContext) && socialMediaTopic.keywords.some(keyword =>
    ` ${cleaned} `.includes(` ${keyword} `)
  )) {
    return socialMediaTopic;
  }
  return best;
}

// Topic-Texte sind entweder Strings oder Funktionen (P) => String. P kann null
// sein (Preisdatei nicht erreichbar) — Funktionen, die Preise brauchen, werfen
// dann, und der Bot verweist auf die Preisseite statt stumm zu bleiben.
function responseTextOf(topic, lang, P) {
  if (!topic) return null;
  const text = topic[lang] || topic['de'];
  if (typeof text !== 'function') return text;
  try {
    return text(P);
  } catch (e) {
    return PRICES_UNAVAILABLE[lang] || PRICES_UNAVAILABLE.de;
  }
}

function initChatbot() {
  const trigger = document.getElementById('chatbot-trigger');
  const triggerIcon = document.getElementById('chatbot-trigger-icon');
  const win = document.getElementById('chatbot-window');
  const closeBtn = document.getElementById('chatbot-close');
  const minimizeBtn = document.getElementById('chatbot-minimize');
  const themeToggleBtn = document.getElementById('chatbot-theme-toggle');
  const themeIcon = document.getElementById('chatbot-theme-icon');
  const form = document.getElementById('chatbot-form');
  const input = document.getElementById('chatbot-input');
  const messages = document.getElementById('chatbot-messages');
  const quickReplies = document.getElementById('chatbot-quick-replies');

  if (!win || !form || !input || !messages || !quickReplies) return;
  if (!trigger && !window.__chatbotStandaloneMode) return;

  // Theme Toggle Handler
  function updateThemeIcon(theme) {
    if (themeIcon) {
      themeIcon.className = theme === 'light' ? 'ph ph-moon' : 'ph ph-sun';
    }
  }

  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  updateThemeIcon(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      const nextTheme = cur === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('theme', nextTheme);
      updateThemeIcon(nextTheme);

      // Ensure Light Mode CSS is loaded if toggling to light
      if (nextTheme === 'light' && typeof window.__ensureLightCss === 'function') {
        window.__ensureLightCss();
      }
    });
  }

  const isEn = window.location.pathname === '/en' || window.location.pathname.startsWith('/en/');
  const lang = isEn ? 'en' : 'de';

  // Dynamic greeting
  const hour = new Date().getHours();
  const timeGreeting = lang === 'de' 
    ? (hour < 12 ? 'Guten Morgen' : hour < 18 ? 'Guten Tag' : 'Guten Abend')
    : (hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening');
  const welcomeText = lang === 'de'
    ? `${timeGreeting}! 👋 Ich bin der KI-Assistent von Alexander Ohl. Fragen Sie mich gerne zu seinem Werdegang, seinen Skills oder Projekten!`
    : `${timeGreeting}! 👋 I am Alexander Ohl's AI Assistant. Feel free to ask about his background, skills, or projects!`;
  
  const firstBubble = messages.querySelector('.chat-bubble');
  if (firstBubble) firstBubble.textContent = welcomeText;

  let contactState = { active: false, step: 0, name: '', email: '', message: '' };

  const defaultChips = [
    { query: lang === 'de' ? 'Werdegang' : 'Career Timeline', label: lang === 'de' ? '📜 Werdegang' : '📜 Career' },
    { query: lang === 'de' ? 'Skills & Stack' : 'Skills & Stack', label: lang === 'de' ? '⚡ Skills' : '⚡ Skills' },
    { query: lang === 'de' ? 'Über Pragma-Code' : 'About Pragma-Code', label: lang === 'de' ? '🏢 Pragma-Code' : '🏢 Pragma-Code' },
    { query: lang === 'de' ? 'Preise & Tarife' : 'Prices & Retainers', label: lang === 'de' ? '💰 Preise' : '💰 Pricing' },
    { query: 'book_appointment', label: lang === 'de' ? '📅 Termin buchen' : '📅 Book Call' }
  ];

  function renderQuickReplies(chips) {
    quickReplies.innerHTML = '';
    chips.forEach(chip => {
      const btn = document.createElement('button');
      btn.className = 'qr-chip';
      if (chip.isPrimary) btn.classList.add('primary');
      btn.setAttribute('data-query', chip.query);
      btn.textContent = chip.label;
      quickReplies.appendChild(btn);
    });
  }

  function showDefaultQuickReplies() {
    renderQuickReplies(defaultChips);
  }

  function toggleChat(forceClose = false) {
    const isOpen = win.classList.contains('active');
    const shouldOpen = !isOpen && !forceClose;

    if (shouldOpen) {
      win.classList.add('active');
      win.removeAttribute('inert');
      if (triggerIcon) triggerIcon.className = 'ph ph-x';
      document.body.classList.add('chatbot-open');
      trackViewport(true);
      loadPrices();
      // Mobil nicht ins Eingabefeld fokussieren: das holt sofort die Tastatur
      // und verdeckt die Themen-Chips. Der Fokus geht trotzdem in den Dialog,
      // weil der Chat-Button im Vollbild ausgeblendet ist.
      if (isMobileView()) {
        (minimizeBtn || closeBtn || input).focus({ preventScroll: true });
      } else {
        input.focus();
      }
    } else {
      win.classList.remove('active');
      win.setAttribute('inert', '');
      if (triggerIcon) triggerIcon.className = 'ph ph-chat-centered-text';
      document.body.classList.remove('chatbot-open');
      trackViewport(false);
    }
  }

  // Mobil: Fenster an den sichtbaren Ausschnitt binden. iOS (und Chrome ab 108)
  // verkleinern beim Einblenden der Tastatur nur den visualViewport; solange der
  // Chat offen ist, übernimmt das Fenster dessen Höhe und Oberkante
  // (--cb-vh/--cb-top, ausgewertet in chatbot.css ≤600px). Nicht auf /assistent:
  // dort ist das Fenster position:relative, ein `top` würde es verschieben.
  function isMobileView() {
    return window.matchMedia('(max-width: 600px)').matches;
  }
  function syncViewport() {
    const vv = window.visualViewport;
    if (!vv) return;
    win.style.setProperty('--cb-vh', `${vv.height}px`);
    win.style.setProperty('--cb-top', `${vv.offsetTop}px`);
  }
  function trackViewport(on) {
    const vv = window.visualViewport;
    if (!vv || window.__chatbotStandaloneMode) return;
    if (on) {
      syncViewport();
      vv.addEventListener('resize', syncViewport);
      vv.addEventListener('scroll', syncViewport);
    } else {
      vv.removeEventListener('resize', syncViewport);
      vv.removeEventListener('scroll', syncViewport);
      win.style.removeProperty('--cb-vh');
      win.style.removeProperty('--cb-top');
    }
  }

  if (trigger) {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      toggleChat();
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', () => toggleChat(true));
  if (minimizeBtn) minimizeBtn.addEventListener('click', () => toggleChat(true));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && win.classList.contains('active')) {
      toggleChat(true);
    }
  });

  if (window.__chatbotOpenRequested) {
    window.__chatbotOpenRequested = false;
    toggleChat();
  }

  function addMessage(text, sender) {
    const bubbleContainer = document.createElement('div');
    bubbleContainer.className = `chat-message ${sender} fade-in`;
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.innerHTML = text;
    // Seiten-Anker (#werdegang, #kontakt …) existieren nur auf der Start-/EN-Seite.
    // Auf /assistent laeuft derselbe Chatbot standalone — dort zeigen sie ins Leere.
    // Fehlt das Ziel im DOM, auf die passende Seite umbiegen.
    bubble.querySelectorAll('a[href^="#"]').forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      if (!id || document.getElementById(id)) return;
      a.setAttribute('href', (isEn ? '/en' : '/') + '#' + id);
    });
    bubbleContainer.appendChild(bubble);
    messages.appendChild(bubbleContainer);
    messages.scrollTop = messages.scrollHeight;
  }

  function showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'chat-message bot typing fade-in';
    indicator.id = 'chatbot-typing-indicator';
    indicator.innerHTML = `
      <div class="chat-bubble typing-dots">
        <span></span><span></span><span></span>
      </div>
    `;
    messages.appendChild(indicator);
    messages.scrollTop = messages.scrollHeight;
    return indicator;
  }

  async function showAppointmentOptions() {
    const P = await loadPrices();
    const minDe = P ? ` (${P.firstCallMinutes} Min.)` : '';
    const minEn = P ? ` (${P.firstCallMinutes} min)` : '';
    const msg = lang === 'de'
      ? `Sehr gerne! Ein kostenloses <b>Erstgespräch</b> mit Alexander${minDe} buchen Sie direkt hier:<br/><br/>📅 <a href="${CALENDLY_URL}" target="_blank" rel="noopener">Termin bei Calendly auswählen</a><br/><br/>Alternativ können Sie auch direkt eine Nachricht im <a href="#kontakt">Kontaktformular</a> hinterlassen.`
      : `Gladly! You can book a free <b>discovery call</b> with Alexander${minEn} right here:<br/><br/>📅 <a href="${CALENDLY_URL}" target="_blank" rel="noopener">Select slot on Calendly</a><br/><br/>Alternatively, leave a message in the <a href="#contact">contact form</a>.`;
    addMessage(msg, 'bot');
    renderQuickReplies([
      { query: lang === 'de' ? 'Werdegang' : 'Career', label: lang === 'de' ? '📜 Werdegang' : '📜 Career' },
      { query: 'overview', label: lang === 'de' ? '← Übersicht' : '← Overview' }
    ]);
  }

  function handleUserMessage(text) {
    if (!text.trim()) return;

    const cleaned = cleanInput(text);

    // Fragen zum KI-Telefonassistenten enthalten oft "Anruf" oder "phone" — sie
    // gehören zur Produktantwort, nicht zur Terminbuchung (07.11.2026).
    const aboutPhoneProduct = /telefon ?assistent|ki telefon|phone assistant|ai phone|voice ?(bot|agent)|anrufannahme|telefonzentrale/.test(cleaned);

    if (!aboutPhoneProduct && (cleaned.includes('termin') || cleaned.includes('buchen') || cleaned.includes('meeting') ||
        cleaned.includes('calendly') || cleaned.includes('call') || cleaned.includes('erstgespraech') ||
        cleaned.includes('anruf') || cleaned.includes('telefonat') || cleaned.includes('rueckruf') ||
        cleaned.includes('appointment') || cleaned.includes('phone'))) {
      const typing = showTypingIndicator();
      setTimeout(() => {
        if (typing && typing.parentNode) typing.parentNode.removeChild(typing);
        showAppointmentOptions();
      }, 500);
      return;
    }

    const typingIndicator = showTypingIndicator();
    const matchedTopic = findBestResponse(text, lang);
    const typingDelay = Math.max(600, Math.min(1400, text.length * 12));

    Promise.all([
      loadPrices(),
      new Promise(resolve => setTimeout(resolve, typingDelay))
    ]).then(([P]) => {
      if (typingIndicator && typingIndicator.parentNode) {
        typingIndicator.parentNode.removeChild(typingIndicator);
      }
      const response = responseTextOf(matchedTopic, lang, P) || fallbacks[lang];
      addMessage(response, 'bot');
      renderQuickReplies([
        { query: lang === 'de' ? 'Über Pragma-Code' : 'About Pragma-Code', label: lang === 'de' ? '🏢 Pragma-Code' : '🏢 Pragma-Code' },
        { query: lang === 'de' ? 'Preise & Tarife' : 'Prices & Retainers', label: lang === 'de' ? '💰 Preise' : '💰 Pricing' },
        { query: 'book_appointment', label: lang === 'de' ? '📅 Termin buchen' : '📅 Book Call', isPrimary: true },
        { query: 'overview', label: lang === 'de' ? '← Übersicht' : '← Overview' }
      ]);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value ? input.value.trim() : '';
    if (!val) {
      const emptyHint = lang === 'de'
        ? 'Bitte geben Sie eine Frage ein oder wählen Sie ein Thema aus.'
        : 'Please enter a question or select a topic above.';
      addMessage(emptyHint, 'bot');
      return;
    }
    handleUserMessage(val);
    input.value = '';
  });

  quickReplies.addEventListener('click', (e) => {
    const target = e.target;
    if (target.classList.contains('qr-chip')) {
      const query = target.getAttribute('data-query');
      if (!query) return;

      if (query === 'book_appointment') {
        addMessage(lang === 'de' ? 'Termin buchen' : 'Book a Call', 'user');
        showAppointmentOptions();
      } else if (query === 'overview') {
        addMessage(lang === 'de' ? 'Zurück zur Übersicht' : 'Back to Overview', 'user');
        showDefaultQuickReplies();
        addMessage(lang === 'de' ? 'Wie kann ich Ihnen weiterhelfen?' : 'How else can I help you?', 'bot');
      } else {
        addMessage(query, 'user');
        handleUserMessage(query);
      }
    }
  });
}

export { initChatbot };
