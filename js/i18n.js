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

    // Hero
    hero_headline: 'Motherhood was never meant to be this lonely.',
    hero_subhead: "Let\u2019s fix that \u2014 one coffee at a time.",
    hero_cta: 'Find your people',
    hero_input_placeholder: 'Your email',
    hero_disclaimer: 'Free. No spam. Unsubscribe anytime.',

    // Hero — dictionary entry. Clarifies "Afín" (Spanish for kindred / like-
    // minded) from the first frame. Headword + IPA are identical across all
    // three locales (they live in index.html, not here). The gloss is split
    // into two keys so the emphasis word can be per-locale: `_emph` is the
    // bolded lead word, `_gloss` is the rest (starts with punctuation).
    hero_definition_pos: 'adj.',
    hero_definition_emph: 'Kindred',
    hero_definition_gloss: '; of like mind. Connected by affinity, not proximity.',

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
    promise_title: 'Not another Facebook group.',
    promise_pillar_1_title: 'Kindred, not just close.',
    promise_pillar_1_body: "Language, values, your kid\u2019s stage and temperament, your own rhythm. The quiet things that turn \u201Ca mom nearby\u201D into someone af\u00EDn to you.",
    promise_pillar_2_title: 'A plan, not a maybe.',
    promise_pillar_2_body: "One-to-one if a group feels like too much. A small pod. A bigger table when you\u2019re ready. Every way in comes with a real first meetup \u2014 a caf\u00E9, a day, a yes. No \u201Cwe should totally hang out someday.\u201D",
    promise_pillar_3_title: 'A village, not a feed.',
    promise_pillar_3_body: "A pediatrician rec at 11pm. A \u201Cthat playground is closed\u201D at 8am. A \u201Cme too\u201D on the Tuesdays that break you. The village doesn\u2019t clock out when the coffee ends.",

    // How It Works — the method (three parallel pillars, not a funnel)
    // Key prefix kept as `features_*` to avoid breaking HTML data-i18n refs.
    features_title: 'How Af\u00EDn works for you.',
    features_pillar_1_title: 'We match on more than postcode.',
    features_pillar_1_body: "Two minutes to tell us about your language, values, your kid\u2019s stage, the rhythm of your days. Then we look for moms whose shape of life fits yours \u2014 not just the ones on your street.",
    features_pillar_2_title: 'We make the first move.',
    features_pillar_2_body: "No swiping. No \u201Chi\u201D that leads nowhere. We suggest a small handful of moms on your wavelength and propose a real first meetup \u2014 1:1 or a small group, a caf\u00E9 nearby, a time that works. All you do is say yes.",
    features_pillar_3_title: 'We keep the village warm.',
    features_pillar_3_body: "A pod space for the people you\u2019ve met. A wider room to ask the mom questions nobody else can answer \u2014 a pediatrician, a Kita, a 2am doubt. Help, company, local know-how. Between meetups and beyond them.",

    // Social proof
    social_stat_1_number: '70%',
    social_stat_1_label: 'of mothers say motherhood is lonelier than expected',
    social_stat_2_number: '1 in 5',
    social_stat_2_label: 'feels that loneliness every single day',
    social_stat_3_number: '0',
    social_stat_3_label: 'apps that actually help you meet \u2014 until now',
    social_stat_3_label_pre: 'apps that actually help you meet \u2014',
    social_stat_3_label_em: 'until now',

    // Final CTA
    cta_headline: "You weren\u2019t meant to do this alone.",
    cta_subhead: "Join the waitlist. We'll let you know when we're ready in your neighborhood.",
    cta_optional_label: "What's the hardest part of being a new mom in a new city?",
    cta_optional_tag: '(optional)',
    cta_counter_joining: 'Moms in Berlin are starting to join',
    cta_counter_waiting: '{count} moms in Berlin are already waiting',
    cta_counter_over: 'Over {count} moms in Berlin are waiting',

    // CTA disclaimer
    cta_disclaimer: 'Takes 5 seconds. We only email when it matters.',

    // Trust badge
    form_trust: 'Your data stays in the EU. GDPR compliant.',

    // Form states
    form_success: "You\u2019re in! We\u2019ll be in touch.",
    form_already: "You\u2019re already on the list! We\u2019ll be in touch.",
    form_error_empty: 'Please enter your email address',
    form_error_invalid: "That doesn\u2019t look like an email address",
    form_error_network: 'Something went wrong. Please try again.',

    // Share
    share_prompt: 'Know a mom who needs this? Share with her.',
    share_whatsapp: 'WhatsApp',
    share_copy: 'Copy link',
    share_instagram: 'Instagram',
    share_copied: 'Copied!',
    share_message: "I just signed up for Afín \u2014 an app that helps new moms in Berlin actually meet. Check it out:",

    // Footer
    footer_made_in: 'Made with \u2661 in Berlin',
    footer_privacy: 'Privacy Policy',
    footer_impressum: 'Impressum',
    footer_contact: 'Contact',
    footer_copyright: '\u00A9 2026 Afín. All rights reserved.',

    // Footer
    footer_tagline: 'The app that helps you meet \u2014 not just match.',

    // Stats & CTA extras
    stats_source: 'Source: Motherly State of Motherhood Survey, 2024',
    cta_trust_signal: 'Launching in Berlin \u2014 Prenzlauer Berg, Friedrichshain, Kreuzberg & more',

    // Accessibility
    skip_to_content: 'Skip to content',
    lang_toggle_label: 'Switch language to {lang}',
    noscript_message: 'This page works best with JavaScript enabled. To join the waitlist, email us at hello@mamahood.app',
  },

  de: {
    nav_logo: 'Afín',

    hero_headline: 'Muttersein war nie daf\u00FCr gedacht, so einsam zu sein.',
    hero_subhead: 'Lass uns das \u00E4ndern \u2014 ein Kaffee nach dem anderen.',
    hero_cta: 'Finde deine Leute',
    hero_input_placeholder: 'Deine E-Mail',
    hero_disclaimer: 'Kostenlos. Kein Spam. Jederzeit abmeldbar.',

    // Hero — dictionary entry. Uses "Wahlverwandtschaft" (Goethe's "elective
    // affinity") — a literary German term for deep, chosen kinship that
    // matches the brand's Mediterranean-literary voice.
    hero_definition_pos: 'Adj.',
    hero_definition_emph: 'Verwandt',
    hero_definition_gloss: ', gleichgesinnt. Verbunden durch Wahlverwandtschaft, nicht durch N\u00E4he.',

    recognition_title: 'Kommt dir das bekannt vor?',
    recognition_card_1_title: 'Das leise Scrollen um zwei Uhr nachts',
    recognition_card_1_body: 'Du bist wach. Schon wieder. Du \u00F6ffnest dein Handy, aber Scrollen ist keine Verbindung.',
    recognition_card_2_title: 'Die Pause auf dem Spielplatz',
    recognition_card_2_body: 'Du siehst eine andere Mutter. Du sagst fast etwas. Du sagst es nicht.',
    recognition_card_3_title: 'Der WhatsApp-Friedhof',
    recognition_card_3_body: 'Du bist vier Gruppen beigetreten. Keine davon wurde zu echter Freundschaft.',
    recognition_card_4_title: 'Der Kalender mit nichts drin',
    recognition_card_4_body: 'Freier Vormittag. Niemand zum Anrufen. Du bleibst wieder zuhause.',

    promise_title: 'Keine weitere Facebook-Gruppe.',
    promise_pillar_1_title: 'Verwandt, nicht nur in der N\u00E4he.',
    promise_pillar_1_body: 'Sprache, Werte, das Alter und Temperament deines Kindes, dein eigener Rhythmus. Die leisen Dinge, die aus \u201Eeiner Mutter in der N\u00E4he\u201C jemanden machen, der wirklich af\u00EDn zu dir ist.',
    promise_pillar_2_title: 'Ein Plan, kein Vielleicht.',
    promise_pillar_2_body: 'Eins-zu-eins, wenn dir eine Gruppe zu viel ist. Eine kleine Runde, wenn das dein Tempo ist. Ein gr\u00F6\u00DFerer Tisch, wenn du so weit bist. Jeder Weg hinein kommt mit einem echten ersten Treffen \u2014 ein Caf\u00E9, ein Tag, ein Ja. Kein \u201EWir sollten uns echt mal treffen.\u201C',
    promise_pillar_3_title: 'Ein Dorf, kein Feed.',
    promise_pillar_3_body: 'Eine Kinderarzt-Empfehlung um 23 Uhr. Ein \u201EDer Spielplatz ist heute zu\u201C um 8 Uhr morgens. Ein \u201EMir geht\u2019s genauso\u201C an den Dienstagen, die dich brechen. Das Dorf hat nicht Feierabend, wenn der Kaffee vorbei ist.',

    features_title: 'Wie Af\u00EDn f\u00FCr dich funktioniert.',
    features_pillar_1_title: 'Wir matchen auf mehr als Postleitzahl.',
    features_pillar_1_body: 'Zwei Minuten, um uns von deiner Sprache, deinen Werten, der Phase deines Kindes und dem Rhythmus deiner Tage zu erz\u00E4hlen. Dann suchen wir M\u00FCtter, deren Alltag zu deinem passt \u2014 nicht einfach die, die in deiner Stra\u00DFe wohnen.',
    features_pillar_2_title: 'Wir machen den ersten Schritt.',
    features_pillar_2_body: 'Kein Swipen. Kein \u201EHi\u201C, das ins Leere l\u00E4uft. Wir schlagen dir eine kleine Auswahl an M\u00FCttern auf deiner Wellenl\u00E4nge vor \u2014 und ein echtes erstes Treffen: 1:1 oder kleine Gruppe, ein Caf\u00E9 in der N\u00E4he, eine Uhrzeit, die passt. Du sagst nur Ja.',
    features_pillar_3_title: 'Wir halten das Dorf warm.',
    features_pillar_3_body: 'Ein eigener Raum f\u00FCr die Menschen, die du getroffen hast. Ein gr\u00F6\u00DFerer Raum f\u00FCr die Mama-Fragen, die sonst niemand beantworten kann \u2014 eine Kinder\u00E4rztin, eine Kita, ein Zweifel um 2 Uhr morgens. Hilfe, Gesellschaft, lokales Wissen. Zwischen Treffen und dar\u00FCber hinaus.',

    social_stat_1_number: '70%',
    social_stat_1_label: 'der M\u00FCtter sagen, Mutterschaft ist einsamer als erwartet',
    social_stat_2_number: '1 von 5',
    social_stat_2_label: 'sp\u00FCrt diese Einsamkeit jeden einzelnen Tag',
    social_stat_3_number: '0',
    social_stat_3_label: 'Apps, die dir wirklich beim Treffen helfen \u2014 bis jetzt',
    social_stat_3_label_pre: 'Apps, die dir wirklich beim Treffen helfen \u2014',
    social_stat_3_label_em: 'bis jetzt',

    cta_headline: 'Du warst nie daf\u00FCr gedacht, das allein zu machen.',
    cta_subhead: 'Trag dich auf die Warteliste. Wir melden uns, sobald wir in deinem Kiez soweit sind.',
    cta_optional_label: 'Was ist das Schwierigste daran, eine neue Mama in einer neuen Stadt zu sein?',
    cta_optional_tag: '(optional)',
    cta_counter_joining: 'M\u00FCtter in Berlin melden sich an',
    cta_counter_waiting: '{count} M\u00FCtter in Berlin warten bereits',
    cta_counter_over: '\u00DCber {count} M\u00FCtter in Berlin warten',

    cta_disclaimer: 'Dauert 5 Sekunden. Wir mailen nur, wenn es z\u00E4hlt.',
    form_trust: 'Deine Daten bleiben in der EU. DSGVO-konform.',

    form_success: 'Du bist dabei! Wir melden uns.',
    form_already: 'Du stehst schon auf der Liste! Wir melden uns.',
    form_error_empty: 'Bitte gib deine E-Mail-Adresse ein',
    form_error_invalid: 'Das sieht nicht wie eine E-Mail-Adresse aus',
    form_error_network: 'Etwas ist schiefgelaufen. Bitte versuch es nochmal.',

    share_prompt: 'Kennst du eine Mama, die das braucht? Teil es mit ihr.',
    share_whatsapp: 'WhatsApp',
    share_copy: 'Link kopieren',
    share_instagram: 'Instagram',
    share_copied: 'Kopiert!',
    share_message: 'Ich habe mich gerade bei Afín angemeldet \u2014 eine App, die neuen M\u00FCttern in Berlin hilft, sich wirklich zu treffen. Schau mal:',

    footer_made_in: 'Made with \u2661 in Berlin',
    footer_privacy: 'Datenschutz',
    footer_impressum: 'Impressum',
    footer_contact: 'Kontakt',
    footer_copyright: '\u00A9 2026 Afín. Alle Rechte vorbehalten.',

    // Footer
    footer_tagline: 'Die App, die euch zusammenbringt \u2014 nicht nur matcht.',

    // Stats & CTA extras
    stats_source: 'Quelle: Motherly State of Motherhood Survey, 2024',
    cta_trust_signal: 'Start in Berlin \u2014 Prenzlauer Berg, Friedrichshain, Kreuzberg & mehr',

    skip_to_content: 'Zum Inhalt springen',
    lang_toggle_label: 'Sprache wechseln zu {lang}',
    noscript_message: 'Diese Seite funktioniert am besten mit JavaScript. Um dich f\u00FCr die Warteliste anzumelden, schreib uns an hello@mamahood.app',
  },

  es: {
    nav_logo: 'Afín',

    hero_headline: 'La maternidad nunca deber\u00EDa ser tan solitaria.',
    hero_subhead: 'Arreglemos eso \u2014 un caf\u00E9 a la vez.',
    hero_cta: 'Encuentra a tu gente',
    hero_input_placeholder: 'Tu email',
    hero_disclaimer: 'Gratis. Sin spam. Cancela cuando quieras.',

    // Hero — dictionary entry. "Afines" echoes the Promise P1 title
    // ("Afines, no solo cercanas") — small recursive reference into the
    // body of the page.
    hero_definition_pos: 'adj.',
    hero_definition_emph: 'Afines',
    hero_definition_gloss: ', no solo cercanas. Conectadas por afinidad, no por proximidad.',

    recognition_title: '\u00BFTe suena?',
    recognition_card_1_title: 'El scroll silencioso a las 2 de la madrugada',
    recognition_card_1_body: 'Est\u00E1s despierta. Otra vez. Abres el m\u00F3vil, pero hacer scroll no es conexi\u00F3n.',
    recognition_card_2_title: 'La pausa en el parque',
    recognition_card_2_body: 'Ves a otra madre. Casi le dices algo. No lo haces.',
    recognition_card_3_title: 'El cementerio de WhatsApp',
    recognition_card_3_body: 'Te uniste a cuatro grupos. Ninguno se convirti\u00F3 en amistad de verdad.',
    recognition_card_4_title: 'El calendario sin nada',
    recognition_card_4_body: 'Ma\u00F1ana libre. Nadie a quien llamar. Te quedas en casa otra vez.',

    promise_title: 'No es otro grupo de Facebook.',
    promise_pillar_1_title: 'Afines, no solo cercanas.',
    promise_pillar_1_body: 'Idioma, valores, la etapa y el car\u00E1cter de tu hijo, tu propio ritmo. Las cosas sutiles que convierten \u201Cuna mam\u00E1 cerca\u201D en alguien af\u00EDn a ti.',
    promise_pillar_2_title: 'Un plan, no un quiz\u00E1s.',
    promise_pillar_2_body: 'Un t\u00FA a t\u00FA si un grupo se siente demasiado. Un grupito. Una mesa m\u00E1s grande cuando est\u00E9s lista. Cada forma de entrar trae una primera quedada real \u2014 un caf\u00E9, un d\u00EDa, un s\u00ED. Nada de \u201Ctendr\u00EDamos que quedar alg\u00FAn d\u00EDa\u201D.',
    promise_pillar_3_title: 'Una tribu, no un feed.',
    promise_pillar_3_body: 'Una recomendaci\u00F3n de pediatra a las 11 de la noche. Un \u201Cese parque est\u00E1 cerrado\u201D a las 8 de la ma\u00F1ana. Un \u201Cyo tambi\u00E9n\u201D en los martes que te rompen. La tribu no se va cuando se acaba el caf\u00E9.',

    features_title: 'C\u00F3mo funciona Af\u00EDn para ti.',
    features_pillar_1_title: 'Hacemos match con m\u00E1s que tu c\u00F3digo postal.',
    features_pillar_1_body: 'Dos minutos para contarnos sobre tu idioma, tus valores, la etapa de tu hijo, el ritmo de tus d\u00EDas. Luego buscamos madres cuya vida tenga una forma parecida a la tuya \u2014 no solo las que viven en tu calle.',
    features_pillar_2_title: 'Damos el primer paso.',
    features_pillar_2_body: 'Nada de swiping. Nada de \u201Chola\u201D que no lleva a ning\u00FAn sitio. Te proponemos un pu\u00F1ado peque\u00F1o de madres en tu misma onda y una primera quedada real \u2014 1:1 o un grupito, un caf\u00E9 cerca, una hora que funciona. T\u00FA solo dices que s\u00ED.',
    features_pillar_3_title: 'Mantenemos la tribu cerca.',
    features_pillar_3_body: 'Un espacio de grupo para las personas que ya has conocido. Una sala m\u00E1s grande para hacer esas preguntas de madre que nadie m\u00E1s puede contestar \u2014 un pediatra, una guarder\u00EDa, una duda a las 2 de la madrugada. Ayuda, compa\u00F1\u00EDa, saber local. Entre quedadas y m\u00E1s all\u00E1 de ellas.',

    social_stat_1_number: '70%',
    social_stat_1_label: 'de las madres dicen que la maternidad es m\u00E1s solitaria de lo esperado',
    social_stat_2_number: '1 de 5',
    social_stat_2_label: 'siente esa soledad cada d\u00EDa',
    social_stat_3_number: '0',
    social_stat_3_label: 'apps que realmente te ayudan a quedar \u2014 hasta ahora',
    social_stat_3_label_pre: 'apps que realmente te ayudan a quedar \u2014',
    social_stat_3_label_em: 'hasta ahora',

    cta_headline: 'No estabas hecha para hacer esto sola.',
    cta_subhead: 'Ap\u00FAntate a la lista de espera. Te avisaremos cuando estemos listos en tu barrio.',
    cta_optional_label: '\u00BFQu\u00E9 es lo m\u00E1s dif\u00EDcil de ser mam\u00E1 nueva en una ciudad nueva?',
    cta_optional_tag: '(opcional)',
    cta_counter_joining: 'Madres en Berl\u00EDn se est\u00E1n uniendo',
    cta_counter_waiting: '{count} madres en Berl\u00EDn ya est\u00E1n esperando',
    cta_counter_over: 'M\u00E1s de {count} madres en Berl\u00EDn esperan',

    cta_disclaimer: '5 segundos. Solo te escribimos cuando importa.',
    form_trust: 'Tus datos se quedan en la UE. Cumplimos con el RGPD.',

    form_success: '\u00A1Listo! Estar\u00E1s en contacto pronto.',
    form_already: '\u00A1Ya est\u00E1s en la lista! Te escribiremos pronto.',
    form_error_empty: 'Por favor, ingresa tu email',
    form_error_invalid: 'Eso no parece un email',
    form_error_network: 'Algo sali\u00F3 mal. Int\u00E9ntalo de nuevo.',

    share_prompt: '\u00BFConoces a una mam\u00E1 que necesite esto? Comp\u00E1rtelo con ella.',
    share_whatsapp: 'WhatsApp',
    share_copy: 'Copiar enlace',
    share_instagram: 'Instagram',
    share_copied: '\u00A1Copiado!',
    share_message: 'Me acabo de apuntar a Afín \u2014 una app que ayuda a madres nuevas en Berl\u00EDn a encontrarse de verdad. M\u00EDrala:',

    footer_made_in: 'Hecho en Berl\u00EDn',
    footer_privacy: 'Pol\u00EDtica de privacidad',
    footer_impressum: 'Impressum',
    footer_contact: 'Contacto',
    footer_copyright: '\u00A9 2026 Afín. Todos los derechos reservados.',

    // Footer
    footer_tagline: 'La app que te ayuda a encontrarte \u2014 no solo a hacer match.',

    // Stats & CTA extras
    stats_source: 'Fuente: Motherly State of Motherhood Survey, 2024',
    cta_trust_signal: 'Lanzamiento en Berl\u00EDn \u2014 Prenzlauer Berg, Friedrichshain, Kreuzberg y m\u00E1s',

    skip_to_content: 'Ir al contenido',
    lang_toggle_label: 'Cambiar idioma a {lang}',
    noscript_message: 'Esta p\u00E1gina funciona mejor con JavaScript. Para unirte a la lista de espera, escr\u00EDbenos a hello@mamahood.app',
  },
};
