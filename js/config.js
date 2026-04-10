/**
 * Mamahood Landing Page — Configuration
 * Edit these values to connect a form backend, update the waitlist count, etc.
 */

const CONFIG = {
  // Form backend endpoint. Set to a URL (Formspree, Netlify, etc.) to enable real submissions.
  // When null, form submissions are logged to the console only.
  FORM_ENDPOINT: null,

  // Current waitlist signup count. Replace with an API call later if needed.
  WAITLIST_COUNT: 0,

  // Default language if browser detection fails. Options: 'en', 'de', 'es'
  DEFAULT_LANGUAGE: 'en',

  // Supported languages
  SUPPORTED_LANGUAGES: ['en', 'de', 'es'],

  // Page URL for share buttons (update when domain is live)
  SHARE_URL: 'https://mamahood.app',

  // Analytics endpoint. When null, events are logged to console only.
  ANALYTICS_ENDPOINT: null,

  // ---------- Promise section carousel ----------
  // 4:5 editorial carousel in the Promise section (left column on desktop).
  // The carousel accepts BOTH photos and short video clips.
  //
  // Each slide has:
  //   type    — OPTIONAL. 'image' (default) or 'video'.
  //   src     — photo OR video URL.
  //             For photos: Unsplash hotlinks work (free, legal, CDN-hosted).
  //             Crop to 4:5 with ?w=800&h=1000&fit=crop&crop=faces&auto=format&q=80
  //             For videos: short 2–8 second clips, .mp4 (H.264) + optionally
  //             .webm. Keep under ~2MB per clip. Mixkit, Pexels, Coverr all
  //             offer free editorial video. Host locally for reliability.
  //   poster  — VIDEO ONLY, optional. A fallback image URL shown until the
  //             video is decoded. Strongly recommended — without a poster the
  //             slide is briefly empty while the video loads.
  //   alt     — accessible description. Translate only if you localise; single
  //             language is fine for now (most photos are intentionally ambiguous).
  //   kicker  — short Spanish caption overlaid on the slide. Stays SPANISH
  //             across all locales (same editorial-chrome rule as section kickers).
  //             Keep to ≤ 5 words.
  //   credit  — optional { name, url } for attribution. Rendered top-right on
  //             the slide in small caps.
  //
  // Video playback rules (handled automatically in main.js):
  //   • All videos are forced muted + playsinline (iOS/Chrome mobile autoplay
  //     requirement) and looped.
  //   • Only the active slide's video plays — others are paused to save GPU.
  //   • Off-viewport pauses the active video; scrolling back resumes.
  //   • Reduced-motion users see the poster frame only, no autoplay.
  //   • Hover and focus pause the auto-advance timer but keep video playing
  //     (so a user lingering to watch can finish the clip).
  //
  // Example video slide (drop in anywhere in PROMISE_CAROUSEL_SLIDES):
  //   {
  //     type: 'video',
  //     src: 'videos/carousel/walking-park.mp4',
  //     poster: 'videos/carousel/walking-park-poster.jpg',
  //     alt: 'A mother walks through a park with her toddler in the afternoon.',
  //     kicker: 'el paseo compartido',
  //     credit: { name: 'Mixkit', url: 'https://mixkit.co' },
  //   },
  //
  // To swap media: replace `src` with any URL (Unsplash, Mixkit, local
  // /images/carousel/*.jpg, /videos/carousel/*.mp4, whatever). The carousel
  // re-renders from this array on page load.
  PROMISE_CAROUSEL_INTERVAL: 5000, // ms between auto-advances
  PROMISE_CAROUSEL_SLIDES: [
    {
      type: 'video',
      src: 'videos/carousel/01-moms-talking.mp4',
      poster: 'videos/carousel/01-moms-talking-poster.jpg',
      alt: 'Two mothers walking side by side with a stroller, in conversation under tree-lined daylight.',
      kicker: 'la conversaci\u00f3n',
      credit: null,
    },
    {
      type: 'video',
      src: 'videos/carousel/02-mom-park.mp4',
      poster: 'videos/carousel/02-mom-park-poster.jpg',
      alt: 'A mother standing under a tree, holding her baby in one arm and a phone to her ear.',
      kicker: 'la llamada',
      credit: null,
    },
    {
      type: 'video',
      src: 'videos/carousel/03-moms-picnic.mp4',
      poster: 'videos/carousel/03-moms-picnic-poster.jpg',
      alt: 'Three mothers sitting on the grass with their young children, mid-conversation in a wooded clearing.',
      kicker: 'la tribu',
      credit: null,
    },
    {
      type: 'video',
      src: 'videos/carousel/04-mom-reading.mp4',
      poster: 'videos/carousel/04-mom-reading-poster.jpg',
      alt: 'A young mother sitting on a park bench, waving and smiling toward her child on a swing.',
      kicker: 'mientras juegas',
      credit: null,
    },
    {
      type: 'video',
      src: 'videos/carousel/05-friendship-hands.mp4',
      poster: 'videos/carousel/05-friendship-hands-poster.jpg',
      alt: 'Close-up of two people seated together in warm light, hands meeting in a quiet gesture of contact.',
      kicker: 'la cercan\u00eda',
      credit: null,
    },
  ],
};
