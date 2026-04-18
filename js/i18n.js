/**
 * Afín Landing Page — Translations
 *
 * 📖 HOW COPY WORKS ON THIS SITE (two files, on purpose):
 *
 *   1. index.html  → English fallback shown before JS loads + to search engines
 *   2. js/i18n.js  → Full translations for EN/DE/ES, swapped in at runtime
 *
 *   When editing English copy: update BOTH files. The English string in
 *   index.html and the `en:` string here must match.
 *   When editing German or Spanish: update ONLY this file.
 *
 *   To add a new string:
 *     1. Add the key to all three languages below (en, de, es)
 *     2. In index.html, add the element with `data-i18n="your_key"` and
 *        put the English text as its content (the fallback)
 *
 * AI-generated translations — professional review required before wider launch.
 */

const I18N = {
  en: {
    // Navbar
    nav_logo: 'Afín',
    nav_cta: 'Join waitlist',

    // Hero
    hero_headline: 'Motherhood doesn\u2019t have to be this lonely.',
    hero_body: 'Let us come back together, one day at a time.',
    hero_subhead: "Join the waitlist. Be the first to know when Af\u00EDn launches.",
    hero_cta: 'Save my spot',
    hero_input_placeholder: 'Your email',
    hero_disclaimer: 'One email, when we\u2019re ready. That\u2019s it.',

    // Hero — dictionary entry. Clarifies "Afín" (Spanish for kindred / like-
    // minded) from the first frame. Headword + IPA are identical across all
    // three locales (they live in index.html, not here). The gloss is split
    // into two keys so the emphasis word can be per-locale: `_emph` is the
    // bolded lead word, `_gloss` is the rest (starts with punctuation).
    hero_definition_pos: 'adj.',
    hero_definition_emph: 'Kindred',
    hero_definition_gloss: '; of like mind. Connected by something deeper than distance.',
    hero_definition_tagline: 'A friendship app for new mothers.',

    // Recognition
    recognition_title: 'Sound familiar?',
    recognition_card_1_title: 'The quiet scroll at 2am',
    recognition_card_1_body: "You're awake. Again. You open your phone, but scrolling doesn't equal connection.",
    recognition_card_2_title: 'The playground pause',
    recognition_card_2_body: "You see another mom. You almost say something. You don't.",
    recognition_card_3_title: 'The WhatsApp graveyard',
    recognition_card_3_body: 'You joined 4 groups. None of them became real friendships.',
    recognition_card_4_title: 'The calendar with nothing on it',
    recognition_card_4_body: 'Free morning. No one to call. You stay home again.',

    // Promise — 3 pillars (the emotional WHY: kindred / plan / village)
    promise_title: 'Not another WhatsApp group.',
    promise_pillar_1_title: 'Someone who actually gets it.',
    promise_pillar_1_body: "Language, values, your kid\u2019s stage and temperament, your own rhythm. The quiet things that turn \u201Ca mom nearby\u201D into someone af\u00EDn to you.",
    promise_pillar_2_title: 'A caf\u00E9. A day. A yes.',
    promise_pillar_2_body: "One-to-one if a group feels like too much. A small pod. A bigger table when you\u2019re ready. Every way in comes with a real first meetup. No \u201Cwe should totally hang out someday.\u201D",
    promise_pillar_3_title: 'Still there at 2am.',
    promise_pillar_3_body: "A pediatrician rec from down the street. A \u201Cthat playground\u2019s closed today\u201D before you leave the house. A \u201Cme too\u201D on the hard Tuesdays from someone who walks your same blocks. The village lives where you live.",

    // How It Works — the method (three parallel pillars, not a funnel)
    // Key prefix kept as `features_*` to avoid breaking HTML data-i18n refs.
    features_title: 'How Af\u00EDn works.',
    features_pillar_1_title: 'We match on more than postcode.',
    features_pillar_1_body: "Two minutes to tell us about your language, values, your kid\u2019s stage, the rhythm of your days. Then we look for moms whose shape of life fits yours, beyond your street.",
    features_pillar_2_title: 'We make the first move.',
    features_pillar_2_body: "No swiping, no dead-end hellos. We suggest a small handful of moms on your wavelength and propose a real first meetup. One-on-one or a small group, a caf\u00E9 nearby, a time that works. You just say yes.",
    features_pillar_3_title: 'We keep the village warm.',
    features_pillar_3_body: "Your own space with the mothers you\u2019ve met. A bigger room for your whole neighborhood: which Kita has spots, which playground is worth the walk, which pediatrician picks up at 9pm. The village knows your blocks. And it\u2019s here from day one.",

    // Social proof
    social_stat_1_number: '70%',
    social_stat_1_label: 'of mothers say motherhood is lonelier than expected',
    social_stat_2_number: '1 in 5',
    social_stat_2_label: 'feels that loneliness every single day',
    social_stat_3_number: '0',
    social_stat_3_label: 'apps that actually help you meet. Until now.',
    social_stat_3_label_pre: 'apps that actually help you meet.',
    social_stat_3_label_em: 'Until now.',

    // Final CTA
    cta_headline: "You weren\u2019t meant to do this alone.",
    cta_subhead: "Join the waitlist. We\u2019ll let you know when Af\u00EDn is ready near you.",
    cta_optional_label: "What\u2019s the hardest part of motherhood without your people nearby?",
    cta_optional_tag: '(optional)',
    cta_optional_hint: 'Share this when you sign up. It helps us build what you actually need.',
    cta_counter_joining: 'Moms are starting to join',
    cta_counter_waiting: '{count} moms are already waiting',
    cta_counter_over: 'Over {count} moms are waiting',

    // CTA disclaimer
    cta_disclaimer: 'Takes 5 seconds. We only email when it matters.',

    // Trust badge
    form_trust: 'Your data stays in the EU. GDPR compliant.',

    // Form states
    form_success: "You\u2019re in. We\u2019ll write when Af\u00EDn launches near you.",
    form_already: "You\u2019re already on the list. We\u2019ll write when we launch near you.",
    form_error_empty: 'Please enter your email address',
    form_error_invalid: "That doesn\u2019t look like an email address",
    form_error_network: 'Something went wrong. Please try again.',
    form_error_rate_limit: 'Too many attempts. Please try again later.',
    form_add_another: 'Invite a friend',

    // Footer
    footer_made_in: 'Made with \u2661 in Berlin',
    footer_privacy: 'Privacy Policy',
    footer_impressum: 'Impressum',
    footer_contact: 'Contact',
    footer_copyright: '\u00A9 2026 Afín. All rights reserved.',

    // Footer
    footer_tagline: 'Motherhood, accompanied.',

    // Stats & CTA extras
    stats_source: 'Source: Motherly State of Motherhood Survey, 2024',
    // cta_trust_signal removed — validation is location-agnostic

    // Accessibility
    skip_to_content: 'Skip to content',
    lang_toggle_label: 'Switch language to {lang}',
    noscript_message: 'This page works best with JavaScript enabled. To join the waitlist, email us at info@afin-app.com',

    // --- Legal Modals ---

    // Impressum
    impressum_title: 'Legal Notice',
    impressum_info_title: 'Information pursuant to Sect. 5 German Telemedia Act (TMG)',
    impressum_operator_label: 'Operator:',
    impressum_operator_name: 'Afín',
    impressum_operator_address: '10317 Berlin, Germany',
    impressum_contact_title: 'Contact',
    impressum_email_label: 'Email:',
    impressum_responsible_title: 'Person responsible for content pursuant to Sect. 55, para. 2 RStV',
    impressum_responsible_name: 'Afín',
    impressum_responsible_address: '10317 Berlin, Germany',
    impressum_liability_content_title: 'Liability for Content',
    impressum_liability_content_p1: 'As a service provider, we are responsible for our own content on these pages in accordance with general legislation pursuant to Sect. 7, para. 1 TMG. However, pursuant to Sect. 8 to 10 TMG, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.',
    impressum_liability_content_p2: 'Obligations to remove or block the use of information under general law remain unaffected. However, liability in this regard is only possible from the time of knowledge of a specific infringement. Upon becoming aware of such violations, we will remove this content immediately.',
    impressum_liability_links_title: 'Liability for Links',
    impressum_liability_links_p1: 'Our website contains links to external third-party websites over whose content we have no influence. Therefore, we cannot accept any liability for this third-party content. The respective provider or operator of the linked pages is always responsible for the content of those pages.',
    impressum_liability_links_p2: 'The linked pages were checked for possible legal violations at the time of linking. Illegal content was not recognizable at the time of linking. Permanent monitoring of the content of linked pages is not reasonable without concrete evidence of a legal violation. Upon becoming aware of infringements, we will remove such links immediately.',
    impressum_copyright_title: 'Copyright',
    impressum_copyright_p1: 'The content and works created by the site operators on these pages are subject to German copyright law. Duplication, processing, distribution, or any form of commercialization of such material beyond the scope of copyright law requires the prior written consent of its respective author or creator.',

    // Privacy Policy
    privacy_title: 'Privacy Policy',
    privacy_intro: 'We take the protection of your personal data very seriously. Below we explain what data we collect, why we collect it, and how we handle it.',
    privacy_responsible_title: 'Responsible Party',
    privacy_responsible_name: 'Afín',
    privacy_responsible_address: '10317 Berlin, Germany',
    privacy_responsible_email_label: 'Email:',
    privacy_data_collection_title: 'What Data We Collect',
    privacy_data_collection_p1: 'When you sign up for our waitlist, we collect your email address and, optionally, a short free-text response. No other personal data is collected through this website.',
    privacy_purpose_title: 'Purpose',
    privacy_purpose_p1: 'We use your email address solely to notify you when the Af\u00EDn app launches in your area. Your optional text response helps us understand the needs of future users.',
    privacy_storage_title: 'Data Storage',
    privacy_storage_p1: 'Your data is stored in Supabase, hosted in Frankfurt, Germany (EU). Data does not leave the European Union.',
    privacy_cookies_title: 'Cookies',
    privacy_cookies_p1: 'This website does not use tracking cookies. We store your language preference in your browser\u2019s local storage for convenience. No analytics cookies are set.',
    privacy_third_party_title: 'Third-Party Sharing',
    privacy_third_party_p1: 'We do not share your personal data with third parties for marketing or any other purpose.',
    privacy_hosting_title: 'Hosting',
    privacy_hosting_p1: 'This website is hosted by Netlify, Inc. When you visit our pages, Netlify may collect standard server log data (IP address, browser type, access time). This processing is based on our legitimate interest in providing a stable, secure website.',
    privacy_fonts_title: 'Google Fonts',
    privacy_fonts_p1: 'This website uses fonts from Google Fonts, loaded from Google servers. When your browser loads these fonts, your IP address is transmitted to Google. For more information, see Google\u2019s privacy policy.',
    privacy_rights_title: 'Your Rights Under GDPR',
    privacy_rights_p1: 'You have the right to access, rectify, erase, restrict processing, and port your personal data. You also have the right to object to processing and to lodge a complaint with a supervisory authority.',
    privacy_rights_p2: 'To exercise any of these rights, please contact us at info@afin-app.com.',
    privacy_deletion_title: 'Data Deletion',
    privacy_deletion_p1: 'You may request the deletion of your data at any time by emailing info@afin-app.com. We will process your request promptly.',

    // Contact
    contact_title: 'Contact',
    contact_description: 'Have a question, suggestion, or just want to say hello?',
    contact_copy_btn: 'Copy email',
    contact_copied: 'Copied!',
    contact_copied_feedback: 'Email address copied to clipboard.',
  },

  de: {
    nav_logo: 'Afín',
    nav_cta: 'Warteliste',

    hero_headline: 'Muttersein muss nicht so einsam sein.',
    hero_body: 'Lass uns wieder zueinander finden, einen Tag nach dem anderen.',
    hero_subhead: 'Trag dich auf die Warteliste. Erfahre als Erste, wenn Af\u00EDn startet.',
    hero_cta: 'Platz sichern',
    hero_input_placeholder: 'Deine E-Mail',
    hero_disclaimer: 'Eine E-Mail, wenn wir soweit sind. Mehr nicht.',

    // Hero — dictionary entry. Uses "Wahlverwandtschaft" (Goethe's "elective
    // affinity") — a literary German term for deep, chosen kinship that
    // matches the brand's Mediterranean-literary voice.
    hero_definition_pos: 'Adj.',
    hero_definition_emph: 'Verwandt',
    hero_definition_gloss: ', gleichgesinnt. Durch Wahlverwandtschaft verbunden.',
    hero_definition_tagline: 'Eine Freundschafts-App f\u00FCr junge M\u00FCtter.',

    recognition_title: 'Kommt dir das bekannt vor?',
    recognition_card_1_title: 'Das leise Scrollen um zwei Uhr nachts',
    recognition_card_1_body: 'Du bist wach. Schon wieder. Du \u00F6ffnest dein Handy, aber Scrollen ist keine Verbindung.',
    recognition_card_2_title: 'Die Pause auf dem Spielplatz',
    recognition_card_2_body: 'Du siehst eine andere Mutter. Du sagst fast etwas. Du sagst es nicht.',
    recognition_card_3_title: 'Der WhatsApp-Friedhof',
    recognition_card_3_body: 'Du bist vier Gruppen beigetreten. Keine davon wurde zu echter Freundschaft.',
    recognition_card_4_title: 'Der Kalender mit nichts drin',
    recognition_card_4_body: 'Freier Vormittag. Niemand zum Anrufen. Du bleibst wieder zuhause.',

    promise_title: 'Keine weitere WhatsApp-Gruppe.',
    promise_pillar_1_title: 'Eine, die dich wirklich versteht.',
    promise_pillar_1_body: 'Sprache, Werte, das Alter und Temperament deines Kindes, dein eigener Rhythmus. Die leisen Dinge, die aus \u201Eeiner Mutter in der N\u00E4he\u201C jemanden machen, der wirklich af\u00EDn zu dir ist.',
    promise_pillar_2_title: 'Ein Caf\u00E9. Ein Tag. Ein Ja.',
    promise_pillar_2_body: 'Eins-zu-eins, wenn dir eine Gruppe zu viel ist. Eine kleine Runde, wenn das dein Tempo ist. Ein gr\u00F6\u00DFerer Tisch, wenn du so weit bist. Jeder Weg hinein kommt mit einem echten ersten Treffen. Kein \u201EWir sollten uns echt mal treffen.\u201C',
    promise_pillar_3_title: 'Noch da um zwei Uhr nachts.',
    promise_pillar_3_body: 'Eine Kinderarzt-Empfehlung aus deiner Stra\u00DFe. Ein \u201EDer Spielplatz ist heute zu\u201C, bevor du das Haus verl\u00E4sst. Ein \u201EMir geht\u2019s genauso\u201C an den schweren Dienstagen von jemandem, der dieselben Wege l\u00E4uft. Das Dorf lebt, wo du lebst.',

    features_title: 'So funktioniert Af\u00EDn.',
    features_pillar_1_title: 'Wir matchen auf mehr als Postleitzahl.',
    features_pillar_1_body: 'Zwei Minuten, um uns von deiner Sprache, deinen Werten, der Phase deines Kindes und dem Rhythmus deiner Tage zu erz\u00E4hlen. Dann suchen wir M\u00FCtter, deren Alltag zu deinem passt, \u00FCber deine Stra\u00DFe hinaus.',
    features_pillar_2_title: 'Wir machen den ersten Schritt.',
    features_pillar_2_body: 'Kein Swipen, kein \u201EHi\u201C ins Leere. Wir schlagen dir eine kleine Auswahl an M\u00FCttern auf deiner Wellenl\u00E4nge vor und ein echtes erstes Treffen: 1:1 oder kleine Gruppe, ein Caf\u00E9 in der N\u00E4he, eine Uhrzeit, die passt. Du sagst nur Ja.',
    features_pillar_3_title: 'Wir halten das Dorf warm.',
    features_pillar_3_body: 'Dein eigener Raum mit den M\u00FCttern, die du getroffen hast. Ein gr\u00F6\u00DFerer Raum f\u00FCr dein ganzes Viertel: welche Kita noch Pl\u00E4tze hat, welcher Spielplatz den Weg lohnt, welche Kinder\u00E4rztin um 21 Uhr ans Telefon geht. Das Dorf kennt deine Stra\u00DFen. Und es ist da vom ersten Tag an.',

    social_stat_1_number: '70%',
    social_stat_1_label: 'der M\u00FCtter sagen, Mutterschaft ist einsamer als erwartet',
    social_stat_2_number: '1 von 5',
    social_stat_2_label: 'sp\u00FCrt diese Einsamkeit jeden einzelnen Tag',
    social_stat_3_number: '0',
    social_stat_3_label: 'Apps, die dir wirklich beim Treffen helfen. Bis jetzt.',
    social_stat_3_label_pre: 'Apps, die dir wirklich beim Treffen helfen.',
    social_stat_3_label_em: 'Bis jetzt.',

    cta_headline: 'Du warst nie daf\u00FCr gedacht, das allein zu machen.',
    cta_subhead: 'Trag dich auf die Warteliste. Wir melden uns, sobald Af\u00EDn bei dir verf\u00FCgbar ist.',
    cta_optional_label: 'Was ist das Schwierigste am Muttersein ohne deine Leute in der N\u00E4he?',
    cta_optional_tag: '(optional)',
    cta_optional_hint: 'Teile uns das mit, wenn du dich anmeldest. So k\u00F6nnen wir bauen, was du wirklich brauchst.',
    cta_counter_joining: 'M\u00FCtter melden sich an',
    cta_counter_waiting: '{count} M\u00FCtter warten bereits',
    cta_counter_over: '\u00DCber {count} M\u00FCtter warten',

    cta_disclaimer: 'Dauert 5 Sekunden. Wir mailen nur, wenn es z\u00E4hlt.',
    form_trust: 'Deine Daten bleiben in der EU. DSGVO-konform.',

    form_success: 'Du bist dabei. Wir schreiben, wenn Af\u00EDn bei dir startet.',
    form_already: 'Du stehst schon auf der Liste. Wir schreiben, wenn wir bei dir starten.',
    form_error_empty: 'Bitte gib deine E-Mail-Adresse ein',
    form_error_invalid: 'Das sieht nicht wie eine E-Mail-Adresse aus',
    form_error_network: 'Etwas ist schiefgelaufen. Bitte versuch es nochmal.',
    form_error_rate_limit: 'Zu viele Versuche. Bitte versuche es sp\u00e4ter nochmal.',
    form_add_another: 'Eine Freundin einladen',

    footer_made_in: 'Made with \u2661 in Berlin',
    footer_privacy: 'Datenschutz',
    footer_impressum: 'Impressum',
    footer_contact: 'Kontakt',
    footer_copyright: '\u00A9 2026 Afín. Alle Rechte vorbehalten.',

    // Footer
    footer_tagline: 'Mutterschaft, begleitet.',

    // Stats & CTA extras
    stats_source: 'Quelle: Motherly State of Motherhood Survey, 2024',
    // cta_trust_signal removed — validation is location-agnostic

    skip_to_content: 'Zum Inhalt springen',
    lang_toggle_label: 'Sprache wechseln zu {lang}',
    noscript_message: 'Diese Seite funktioniert am besten mit JavaScript. Um dich f\u00FCr die Warteliste anzumelden, schreib uns an info@afin-app.com',

    // --- Legal Modals ---

    // Impressum
    impressum_title: 'Impressum',
    impressum_info_title: 'Angaben gem\u00E4\u00DF \u00A7 5 TMG',
    impressum_operator_label: 'Betreiber:',
    impressum_operator_name: 'Afín',
    impressum_operator_address: '10317 Berlin, Deutschland',
    impressum_contact_title: 'Kontakt',
    impressum_email_label: 'E-Mail:',
    impressum_responsible_title: 'Verantwortlich f\u00FCr den Inhalt nach \u00A7 55 Abs. 2 RStV',
    impressum_responsible_name: 'Afín',
    impressum_responsible_address: '10317 Berlin, Deutschland',
    impressum_liability_content_title: 'Haftung f\u00FCr Inhalte',
    impressum_liability_content_p1: 'Als Diensteanbieter sind wir gem\u00E4\u00DF \u00A7 7 Abs. 1 TMG f\u00FCr eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach \u00A7\u00A7 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, \u00FCbermittelte oder gespeicherte fremde Informationen zu \u00FCberwachen oder nach Umst\u00E4nden zu forschen, die auf eine rechtswidrige T\u00E4tigkeit hinweisen.',
    impressum_liability_content_p2: 'Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unber\u00FChrt. Eine diesbez\u00FCgliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung m\u00F6glich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.',
    impressum_liability_links_title: 'Haftung f\u00FCr Links',
    impressum_liability_links_p1: 'Unser Angebot enth\u00E4lt Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb k\u00F6nnen wir f\u00FCr diese fremden Inhalte auch keine Gew\u00E4hr \u00FCbernehmen. F\u00FCr die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.',
    impressum_liability_links_p2: 'Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf m\u00F6gliche Rechtsverst\u00F6\u00DFe \u00FCberpr\u00FCft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.',
    impressum_copyright_title: 'Urheberrecht',
    impressum_copyright_p1: 'Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielf\u00E4ltigung, Bearbeitung, Verbreitung und jede Art der Verwertung au\u00DFerhalb der Grenzen des Urheberrechtes bed\u00FCrfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.',

    // Privacy Policy
    privacy_title: 'Datenschutzerkl\u00E4rung',
    privacy_intro: 'Wir nehmen den Schutz deiner pers\u00F6nlichen Daten sehr ernst. Im Folgenden erl\u00E4utern wir, welche Daten wir erheben, warum wir sie erheben und wie wir damit umgehen.',
    privacy_responsible_title: 'Verantwortliche Stelle',
    privacy_responsible_name: 'Afín',
    privacy_responsible_address: '10317 Berlin, Deutschland',
    privacy_responsible_email_label: 'E-Mail:',
    privacy_data_collection_title: 'Welche Daten wir erheben',
    privacy_data_collection_p1: 'Wenn du dich f\u00FCr unsere Warteliste anmeldest, erheben wir deine E-Mail-Adresse und optional eine kurze Freitextantwort. Dar\u00FCber hinaus werden keine weiteren personenbezogenen Daten \u00FCber diese Website erhoben.',
    privacy_purpose_title: 'Zweck',
    privacy_purpose_p1: 'Wir verwenden deine E-Mail-Adresse ausschlie\u00DFlich, um dich zu benachrichtigen, wenn die Af\u00EDn-App in deiner Gegend verf\u00FCgbar ist. Deine optionale Textantwort hilft uns, die Bed\u00FCrfnisse zuk\u00FCnftiger Nutzerinnen zu verstehen.',
    privacy_storage_title: 'Datenspeicherung',
    privacy_storage_p1: 'Deine Daten werden bei Supabase gespeichert, gehostet in Frankfurt am Main, Deutschland (EU). Daten verlassen die Europ\u00E4ische Union nicht.',
    privacy_cookies_title: 'Cookies',
    privacy_cookies_p1: 'Diese Website verwendet keine Tracking-Cookies. Wir speichern deine Sprachpr\u00E4ferenz im Local Storage deines Browsers. Es werden keine Analyse-Cookies gesetzt.',
    privacy_third_party_title: 'Weitergabe an Dritte',
    privacy_third_party_p1: 'Wir geben deine personenbezogenen Daten nicht an Dritte f\u00FCr Marketing- oder sonstige Zwecke weiter.',
    privacy_hosting_title: 'Hosting',
    privacy_hosting_p1: 'Diese Website wird von Netlify, Inc. gehostet. Beim Besuch unserer Seiten kann Netlify standardm\u00E4\u00DFige Server-Logdaten erheben (IP-Adresse, Browsertyp, Zugriffszeit). Diese Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses an einer stabilen und sicheren Bereitstellung der Website.',
    privacy_fonts_title: 'Google Fonts',
    privacy_fonts_p1: 'Diese Website nutzt Schriftarten von Google Fonts, die von Google-Servern geladen werden. Dabei wird deine IP-Adresse an Google \u00FCbermittelt. Weitere Informationen findest du in der Datenschutzerkl\u00E4rung von Google.',
    privacy_rights_title: 'Deine Rechte nach der DSGVO',
    privacy_rights_p1: 'Du hast das Recht auf Auskunft, Berichtigung, L\u00F6schung, Einschr\u00E4nkung der Verarbeitung und Daten\u00FCbertragbarkeit. Zudem hast du das Recht, der Verarbeitung zu widersprechen und Beschwerde bei einer Aufsichtsbeh\u00F6rde einzureichen.',
    privacy_rights_p2: 'Um eines dieser Rechte auszu\u00FCben, kontaktiere uns bitte unter info@afin-app.com.',
    privacy_deletion_title: 'Datenl\u00F6schung',
    privacy_deletion_p1: 'Du kannst jederzeit die L\u00F6schung deiner Daten per E-Mail an info@afin-app.com beantragen. Wir werden deiner Anfrage zeitnah nachkommen.',

    // Contact
    contact_title: 'Kontakt',
    contact_description: 'Hast du eine Frage, einen Vorschlag oder m\u00F6chtest einfach Hallo sagen?',
    contact_copy_btn: 'E-Mail kopieren',
    contact_copied: 'Kopiert!',
    contact_copied_feedback: 'E-Mail-Adresse in die Zwischenablage kopiert.',
  },

  es: {
    nav_logo: 'Afín',
    nav_cta: 'Unirme',

    hero_headline: 'La maternidad no tiene que ser tan solitaria.',
    hero_body: 'Volvamos a encontrarnos, un d\u00EDa a la vez.',
    hero_subhead: 'Ap\u00FAntate a la lista de espera. S\u00E9 la primera en saber cuando Af\u00EDn est\u00E9 lista.',
    hero_cta: 'Ap\u00FAntame',
    hero_input_placeholder: 'Tu email',
    hero_disclaimer: 'Un solo email, cuando estemos listas. Nada m\u00E1s.',

    // Hero — dictionary entry. "Afines" echoes the Promise P1 title
    // ("Afines, no solo cercanas") — small recursive reference into the
    // body of the page.
    hero_definition_pos: 'adj.',
    hero_definition_emph: 'Afines',
    hero_definition_gloss: ', no solo cercanas. Conectadas por afinidad, m\u00E1s all\u00E1 de la distancia.',
    hero_definition_tagline: 'Una app de amistad para madres primerizas.',

    recognition_title: '\u00BFTe suena?',
    recognition_card_1_title: 'El scroll silencioso a las 2 de la madrugada',
    recognition_card_1_body: 'Est\u00E1s despierta. Otra vez. Abres el m\u00F3vil, pero hacer scroll no es conexi\u00F3n.',
    recognition_card_2_title: 'La pausa en el parque',
    recognition_card_2_body: 'Ves a otra madre. Casi le dices algo. No lo haces.',
    recognition_card_3_title: 'El cementerio de WhatsApp',
    recognition_card_3_body: 'Te uniste a cuatro grupos. Ninguno se convirti\u00F3 en amistad de verdad.',
    recognition_card_4_title: 'El calendario sin nada',
    recognition_card_4_body: 'Ma\u00F1ana libre. Nadie a quien llamar. Te quedas en casa otra vez.',

    promise_title: 'No es otro grupo de WhatsApp.',
    promise_pillar_1_title: 'Alguien que de verdad te entiende.',
    promise_pillar_1_body: 'Idioma, valores, la etapa y el car\u00E1cter de tu hijo, tu propio ritmo. Las cosas sutiles que convierten \u201Cuna mam\u00E1 cerca\u201D en alguien af\u00EDn a ti.',
    promise_pillar_2_title: 'Un caf\u00E9. Un d\u00EDa. Un s\u00ED.',
    promise_pillar_2_body: 'Un t\u00FA a t\u00FA si un grupo se siente demasiado. Un grupito. Una mesa m\u00E1s grande cuando est\u00E9s lista. Cada forma de entrar trae una primera quedada real. Nada de \u201Ctendr\u00EDamos que quedar alg\u00FAn d\u00EDa\u201D.',
    promise_pillar_3_title: 'Todav\u00EDa ah\u00ED a las 2 de la madrugada.',
    promise_pillar_3_body: 'Una recomendaci\u00F3n de pediatra de tu misma calle. Un \u201Cese parque est\u00E1 cerrado hoy\u201D antes de que salgas de casa. Un \u201Cyo tambi\u00E9n\u201D en los martes dif\u00EDciles de alguien que camina tus mismas cuadras. La tribu vive donde vives t\u00FA.',

    features_title: 'As\u00ED funciona Af\u00EDn.',
    features_pillar_1_title: 'Hacemos match con m\u00E1s que tu c\u00F3digo postal.',
    features_pillar_1_body: 'Dos minutos para contarnos sobre tu idioma, tus valores, la etapa de tu hijo, el ritmo de tus d\u00EDas. Luego buscamos madres cuya vida tenga una forma parecida a la tuya, m\u00E1s all\u00E1 de tu calle.',
    features_pillar_2_title: 'Damos el primer paso.',
    features_pillar_2_body: 'Nada de swiping, nada de \u00ABhola\u00BB sin respuesta. Te proponemos un pu\u00F1ado peque\u00F1o de madres en tu misma onda y una primera quedada real. Cara a cara o un grupito, un caf\u00E9 cerca, una hora que funciona. T\u00FA solo dices que s\u00ED.',
    features_pillar_3_title: 'Mantenemos la tribu cerca.',
    features_pillar_3_body: 'Tu propio espacio con las madres que ya conoces. Una sala m\u00E1s grande para todo tu barrio: qu\u00E9 guarder\u00EDa tiene plazas, qu\u00E9 parque vale la pena, qu\u00E9 pediatra atiende a las 9 de la noche. La tribu conoce tus calles. Y est\u00E1 aqu\u00ED desde el primer d\u00EDa.',

    social_stat_1_number: '70%',
    social_stat_1_label: 'de las madres dicen que la maternidad es m\u00E1s solitaria de lo esperado',
    social_stat_2_number: '1 de 5',
    social_stat_2_label: 'siente esa soledad cada d\u00EDa',
    social_stat_3_number: '0',
    social_stat_3_label: 'apps que realmente te ayudan a quedar. Hasta ahora.',
    social_stat_3_label_pre: 'apps que realmente te ayudan a quedar.',
    social_stat_3_label_em: 'Hasta ahora.',

    cta_headline: 'No estabas hecha para hacer esto sola.',
    cta_subhead: 'Ap\u00FAntate a la lista de espera. Te avisamos cuando Af\u00EDn est\u00E9 lista cerca de ti.',
    cta_optional_label: '\u00BFQu\u00E9 es lo m\u00E1s dif\u00EDcil de ser mam\u00E1 sin tu gente cerca?',
    cta_optional_tag: '(opcional)',
    cta_optional_hint: 'Comp\u00E1rtelo al apuntarte. Nos ayuda a crear lo que de verdad necesitas.',
    cta_counter_joining: 'Madres se est\u00E1n uniendo',
    cta_counter_waiting: '{count} madres ya est\u00E1n esperando',
    cta_counter_over: 'M\u00E1s de {count} madres esperan',

    cta_disclaimer: '5 segundos. Solo te escribimos cuando importa.',
    form_trust: 'Tus datos se quedan en la UE. Cumplimos con el RGPD.',

    form_success: 'Listo. Te escribimos cuando Af\u00EDn llegue a tu barrio.',
    form_already: 'Ya est\u00E1s en la lista. Te escribimos cuando lleguemos a tu barrio.',
    form_error_empty: 'Por favor, ingresa tu email',
    form_error_invalid: 'Eso no parece un email',
    form_error_network: 'Algo sali\u00F3 mal. Int\u00E9ntalo de nuevo.',
    form_error_rate_limit: 'Demasiados intentos. Int\u00E9ntalo de nuevo m\u00E1s tarde.',
    form_add_another: 'Invita a una amiga',

    footer_made_in: 'Hecho en Berl\u00EDn',
    footer_privacy: 'Pol\u00EDtica de privacidad',
    footer_impressum: 'Impressum',
    footer_contact: 'Contacto',
    footer_copyright: '\u00A9 2026 Afín. Todos los derechos reservados.',

    // Footer
    footer_tagline: 'Maternidad, acompa\u00F1ada.',

    // Stats & CTA extras
    stats_source: 'Fuente: Motherly State of Motherhood Survey, 2024',
    // cta_trust_signal removed — validation is location-agnostic

    skip_to_content: 'Ir al contenido',
    lang_toggle_label: 'Cambiar idioma a {lang}',
    noscript_message: 'Esta p\u00E1gina funciona mejor con JavaScript. Para unirte a la lista de espera, escr\u00EDbenos a info@afin-app.com',

    // --- Legal Modals ---

    // Impressum
    impressum_title: 'Aviso legal',
    impressum_info_title: 'Informaci\u00F3n conforme al art. 5 de la Ley alemana de Telemedios (TMG)',
    impressum_operator_label: 'Operador:',
    impressum_operator_name: 'Afín',
    impressum_operator_address: '10317 Berlín, Alemania',
    impressum_contact_title: 'Contacto',
    impressum_email_label: 'Email:',
    impressum_responsible_title: 'Responsable del contenido seg\u00FAn el art. 55, p\u00E1rr. 2 RStV',
    impressum_responsible_name: 'Afín',
    impressum_responsible_address: '10317 Berlín, Alemania',
    impressum_liability_content_title: 'Responsabilidad por el contenido',
    impressum_liability_content_p1: 'Como proveedor de servicios, somos responsables de nuestro propio contenido en estas p\u00E1ginas de acuerdo con la legislaci\u00F3n general conforme al art. 7, p\u00E1rr. 1 TMG. Sin embargo, de acuerdo con los art. 8 a 10 TMG, no estamos obligados a supervisar la informaci\u00F3n de terceros transmitida o almacenada ni a investigar circunstancias que indiquen actividad ilegal.',
    impressum_liability_content_p2: 'Las obligaciones de eliminar o bloquear el uso de informaci\u00F3n seg\u00FAn la legislaci\u00F3n general no se ven afectadas. Sin embargo, la responsabilidad en este sentido solo es posible a partir del momento en que se tiene conocimiento de una infracci\u00F3n concreta. Al tener conocimiento de tales infracciones, eliminaremos este contenido de inmediato.',
    impressum_liability_links_title: 'Responsabilidad por enlaces',
    impressum_liability_links_p1: 'Nuestro sitio web contiene enlaces a sitios web externos de terceros sobre cuyo contenido no tenemos influencia. Por lo tanto, no podemos asumir ninguna responsabilidad por dicho contenido de terceros. El respectivo proveedor u operador de las p\u00E1ginas enlazadas es siempre responsable del contenido de esas p\u00E1ginas.',
    impressum_liability_links_p2: 'Las p\u00E1ginas enlazadas fueron verificadas en busca de posibles infracciones legales en el momento del enlace. No se reconocieron contenidos ilegales en el momento del enlace. La supervisi\u00F3n permanente del contenido de las p\u00E1ginas enlazadas no es razonable sin pruebas concretas de una infracci\u00F3n legal. Al tener conocimiento de infracciones, eliminaremos dichos enlaces de inmediato.',
    impressum_copyright_title: 'Derechos de autor',
    impressum_copyright_p1: 'Los contenidos y obras creados por los operadores del sitio en estas p\u00E1ginas est\u00E1n sujetos a la legislaci\u00F3n alemana de derechos de autor. La reproducci\u00F3n, edici\u00F3n, distribuci\u00F3n o cualquier forma de comercializaci\u00F3n de dicho material m\u00E1s all\u00E1 del alcance de la ley de derechos de autor requiere el consentimiento previo por escrito de su respectivo autor o creador.',

    // Privacy Policy
    privacy_title: 'Pol\u00EDtica de privacidad',
    privacy_intro: 'Nos tomamos muy en serio la protecci\u00F3n de tus datos personales. A continuaci\u00F3n explicamos qu\u00E9 datos recopilamos, por qu\u00E9 y c\u00F3mo los tratamos.',
    privacy_responsible_title: 'Responsable',
    privacy_responsible_name: 'Afín',
    privacy_responsible_address: '10317 Berlín, Alemania',
    privacy_responsible_email_label: 'Email:',
    privacy_data_collection_title: 'Qu\u00E9 datos recopilamos',
    privacy_data_collection_p1: 'Cuando te inscribes en nuestra lista de espera, recopilamos tu direcci\u00F3n de correo electr\u00F3nico y, opcionalmente, una breve respuesta de texto libre. No se recopilan otros datos personales a trav\u00E9s de este sitio web.',
    privacy_purpose_title: 'Finalidad',
    privacy_purpose_p1: 'Utilizamos tu direcci\u00F3n de correo electr\u00F3nico exclusivamente para notificarte cuando la app Af\u00EDn est\u00E9 disponible en tu zona. Tu respuesta opcional nos ayuda a comprender las necesidades de las futuras usuarias.',
    privacy_storage_title: 'Almacenamiento de datos',
    privacy_storage_p1: 'Tus datos se almacenan en Supabase, alojado en Fr\u00E1ncfort, Alemania (UE). Los datos no salen de la Uni\u00F3n Europea.',
    privacy_cookies_title: 'Cookies',
    privacy_cookies_p1: 'Este sitio web no utiliza cookies de seguimiento. Almacenamos tu preferencia de idioma en el almacenamiento local de tu navegador. No se establecen cookies de an\u00E1lisis.',
    privacy_third_party_title: 'Compartici\u00F3n con terceros',
    privacy_third_party_p1: 'No compartimos tus datos personales con terceros con fines de marketing ni de ning\u00FAn otro tipo.',
    privacy_hosting_title: 'Alojamiento',
    privacy_hosting_p1: 'Este sitio web est\u00E1 alojado por Netlify, Inc. Cuando visitas nuestras p\u00E1ginas, Netlify puede recopilar datos est\u00E1ndar de registro del servidor (direcci\u00F3n IP, tipo de navegador, hora de acceso). Este tratamiento se basa en nuestro inter\u00E9s leg\u00EDtimo en proporcionar un sitio web estable y seguro.',
    privacy_fonts_title: 'Google Fonts',
    privacy_fonts_p1: 'Este sitio web utiliza fuentes de Google Fonts, cargadas desde servidores de Google. Cuando tu navegador carga estas fuentes, tu direcci\u00F3n IP se transmite a Google. Para m\u00E1s informaci\u00F3n, consulta la pol\u00EDtica de privacidad de Google.',
    privacy_rights_title: 'Tus derechos bajo el RGPD',
    privacy_rights_p1: 'Tienes derecho al acceso, rectificaci\u00F3n, supresi\u00F3n, limitaci\u00F3n del tratamiento y portabilidad de tus datos personales. Tambi\u00E9n tienes derecho a oponerte al tratamiento y a presentar una reclamaci\u00F3n ante una autoridad de control.',
    privacy_rights_p2: 'Para ejercer cualquiera de estos derechos, contacta con nosotros en info@afin-app.com.',
    privacy_deletion_title: 'Eliminaci\u00F3n de datos',
    privacy_deletion_p1: 'Puedes solicitar la eliminaci\u00F3n de tus datos en cualquier momento enviando un correo electr\u00F3nico a info@afin-app.com. Procesaremos tu solicitud de forma oportuna.',

    // Contact
    contact_title: 'Contacto',
    contact_description: '\u00BFTienes una pregunta, una sugerencia o simplemente quieres saludar?',
    contact_copy_btn: 'Copiar email',
    contact_copied: '\u00A1Copiado!',
    contact_copied_feedback: 'Direcci\u00F3n de email copiada al portapapeles.',
  },
};
