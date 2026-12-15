/* The arrival config of the Taylor'd Wraps AstroLog, read by arrival.js (kit v1.7.1). Served by this
   AstroLog itself (https://taylordwraps.github.io/changelog-astro-public/arrival/): the shop's front
   door on GitHub Pages has no /arrival/ folder to share.

   A gift, kept ready: Christopher W and the drasticstatic lab keep this home ready for the shop, and the
   shop decides what stays. Every fact and link here is one the organisation's own public pages already
   show (its profile, taylordwraps.github.io), and nothing is said in the shop's name.
   Turned off on purpose: "what's new" (it would keep the time of each visit in the browser), giving, the pledge
   and any wallet (no address is ever supplied by a helper), a donate page, a contact window (how anyone
   reaches the shop is the shop's to say, at taylordwraps.com), Gravatar, any analytics and the pointer
   trail. English only: no language list, so the kit never asks for a language pack.
   The first-visit welcome is on (Christopher, Dec 14, 2026: every home he keeps gets the welcome on a first
   visit, no different from anyone else). Its words say only what this record is, and nothing in the shop's name.
   Strings shown in the guide and the windows may hold simple HTML. */
(function () {
  var ROOT = "https://taylordwraps.github.io";
  // This AstroLog's own pages, root-relative: the kit is served from the same origin, so these work
  // the same in local preview and on GitHub Pages.
  var LOG = "/changelog-astro-public";
  var GH = "https://github.com/taylordwraps";
  var STORE = "https://taylordwraps.com";
  var READING = ROOT + "/reading-room-public/";
  var PROCEDURES = GH + "/ops-standard-operating-procedures-public";
  var GIFT = GH + "/.github/blob/main/OPENING-YOUR-GIFT.md";
  var DECK = GH + "/.github/blob/main/decks/welcome.marp.pdf";
  var CARPORT = "https://drasticstatic.github.io/taylordwraps-nextjs-preview/";
  var CARSHOW = "https://drasticstatic.github.io/taylordwraps-public-preview/";
  // The shop's magenta, grape and teal, and the print shop's cyan, each at a strength that reads on
  // both schemes: the guide's progress mark, one per step.
  var INKS = ["#db2777", "#9333ea", "#0d9488", "#0891b2", "#c026d3", "#be185d", "#7c3aed", "#0f766e"];

  // Anyone without a picture gets this record's own small mark: a van on the front door's magenta tile,
  // over the four inks. No initials are guessed from a name, and no picture is fetched from another site.
  function vanAvatar() {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
      '<rect width="32" height="32" fill="#be185d"/>' +
      '<rect y="26" width="8" height="6" fill="#06b6d4"/><rect x="8" y="26" width="8" height="6" fill="#ec4899"/>' +
      '<rect x="16" y="26" width="8" height="6" fill="#facc15"/><rect x="24" y="26" width="8" height="6" fill="#111827"/>' +
      '<path d="M5 20V10.5Q5 9 6.5 9H19l5 4q3 .8 3 3V20Z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<circle cx="10" cy="20.5" r="2.4" fill="#be185d" stroke="#fff" stroke-width="1.6"/>' +
      '<circle cx="22" cy="20.5" r="2.4" fill="#be185d" stroke="#fff" stroke-width="1.6"/></svg>'
    );
  }

  window.ARRIVAL = {
    org: {
      short: "Taylor'd Wraps",
      name: "AstroLog",
      motto: "Everything done to the shop's home, in plain words.",
      about:
        "Taylor'd Wraps does vinyl wraps, fleet graphics, colour changes and brand identity out of Warminster, PA. Christopher W and the drasticstatic lab keep a home ready for the shop on GitHub, as a gift: a front door on GitHub Pages and a few quiet rooms around it. This record says what was done to it, and when. Nothing here speaks for the shop, and the shop decides what stays.",
      mark: { src: LOG + "/assets/favicon.svg" },
      home: {
        label: "taylordwraps.github.io",
        href: ROOT + "/",
        text: "The shop's front door on GitHub Pages: who the shop is, a check-in for the crew, and a van to paint for fun.",
      },
      welcomeNote: null,
      welcomePlaceholder: "Kept for the shop: a few words of welcome, in the shop's own words, if the shop would like them.",
    },

    // Choices are kept under this one key in this browser only. The front door itself keeps nothing,
    // so there is no older key to read.
    storage: { key: "taylordwraps-astrolog" },

    // The front door's two schemes, and, first, the front door's own habit: follow the device.
    modes: [
      {
        id: "device",
        name: "Follow your device",
        note: "Light or dark, as your device is set, the way the front door does it.",
        shows: ["light", "dark"],
        follows: function () {
          return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        },
      },
      { id: "light", name: "Light", note: "Berry ink on blush, the front door by day.", swatch: ["#fff7fb", "#be185d"], calm: true },
      { id: "dark", name: "Dark", note: "Soft white on night, the shop's magenta lit.", swatch: ["#0a0a0e", "#f472b6"], dark: true },
    ],
    defaultMode: "device",

    // The first-visit welcome, "Choose how you arrive" (on since Dec 14, 2026): once for each visitor, once more
    // after a change to how it is remembered, and again from Welcome at the foot of every page.

    // Reading mode: one tap for Light, nothing moving, more contrast and a comfortable line length.
    reading: { light: "light" },

    // No "what's new" count: it would keep the time of each visit in the browser.
    news: false,

    // Nothing drifts behind these pages. Steady only lets menus and windows open with a short movement.
    motions: [
      { id: "still", name: "Still", icon: "pause", note: "Nothing moves unless you touch it." },
      { id: "steady", name: "Steady", icon: "wind", note: "Menus and windows open with a short movement." },
    ],
    defaultMotion: "steady",
    stillMotion: "still",

    // No trail behind the pointer.
    cursor: false,

    wedges: INKS,

    // No Gravatar for anyone (no domain listed), and no personal email is ever hashed into a page.
    avatar: { shape: "circle", roleDomains: [], svg: vanAvatar },

    // No donate page and no pledge: nothing here takes payment, and no helper supplies an address.
    essentials: { donate: false },
    give: { enabled: false },

    nav: {
      label: "Taylor'd Wraps",
      fold: 1100,
      items: [
        { id: "portal", label: "The front door", icon: "van", href: ROOT + "/", priority: 1, note: "taylordwraps.github.io" },
        { id: "porch", label: "Porch", icon: "door-open", href: LOG + "/", exact: true, priority: 1, note: "This record's front door" },
        { id: "changelog", label: "Changelog", icon: "clock-counter-clockwise", href: LOG + "/changelog", priority: 3, note: "What changed, newest first" },
        { id: "library", label: "Library", icon: "books", href: LOG + "/library", priority: 2, note: "How it works" },
        { id: "ledger", label: "Ledger", icon: "scroll", href: LOG + "/ledger", priority: 2, note: "Every public change, in plain words" },
        { id: "map", label: "Map", icon: "map-trifold", href: LOG + "/map", priority: 2, note: "Every place, with a picture of each" },
        {
          id: "shop",
          label: "The shop",
          icon: "storefront",
          priority: 3,
          items: [
            { id: "store", label: "taylordwraps.com", icon: "storefront", href: STORE, note: "The shop's own site: quotes, the store, getting in touch" },
            { id: "github", label: "Taylor'd Wraps on GitHub", icon: "github-logo", href: GH, note: "The organisation's page, and every room" },
            { id: "reading", label: "Reading room", icon: "stack", href: READING, note: "For visitors: what the shop has chosen to share" },
            { id: "procedures", label: "Procedures", icon: "list-checks", href: PROCEDURES, note: "The procedures listed for visitors" },
          ],
        },
        {
          id: "about",
          label: "About",
          icon: "info",
          priority: 1,
          items: [
            { id: "roadmap", label: "Roadmap", icon: "path", href: LOG + "/roadmap", note: "What is kept for the shop. The shop's call" },
            { id: "sustainability", label: "Sustainability", icon: "plant", href: LOG + "/sustainability", note: "What keeps these pages running" },
            { id: "gift", label: "Opening your gift", icon: "gift", href: GIFT, note: "What the shop was given, in wrap-shop words" },
          ],
        },
      ],
    },
    footer: {
      label: "Taylor'd Wraps, all the ways around",
      groups: [
        { label: "Explore", icon: "compass", items: ["portal", "porch", "changelog", "library", "ledger", "map"] },
        { label: "The shop", icon: "storefront", items: ["store", "github", "reading", "procedures"] },
        { label: "About this record", icon: "wrench", items: ["roadmap", "sustainability", "gift", { id: "guide", label: "Welcome guide", icon: "signpost", href: "#welcome", open: "guide" }] },
      ],
      note: "Kept ready as a gift by Christopher W and the drasticstatic lab. Nothing here speaks for the shop, and the shop decides what stays. Code MIT, words CC BY-SA 4.0. The Taylor'd Wraps name, logo and taglines are the shop's own.",
    },

    dock: { scroll: true },

    record: {
      intro: "This AstroLog has two halves.",
      share:
        "Sharing one change? Every entry and every write-up has its own preview card. Paste its link into a message and it arrives with its title and summary. The <strong>Copy a link</strong> button under each one does the copying.",
      changelog: {
        name: "The changelog",
        text: "Every change to the shop's front door and to the shop's home on GitHub, newest first. Each entry opens with a one-line summary, with the full story folded underneath.",
        href: LOG + "/changelog",
        label: "Read the changelog",
      },
      library: {
        name: "The library",
        text: "Longer write-ups on how these pages are built and why. The changelog says what changed; the library explains how it works.",
        href: LOG + "/library",
        label: "Open the library",
      },
      ledger: {
        name: "The ledger",
        text: "Every public change to the code of the shop's home on GitHub, in plain words: grouped by day and by kind, and linked to the change itself. For anyone who would rather not open GitHub. It refreshes every day.",
        href: LOG + "/ledger",
        label: "Open the ledger",
      },
    },

    sites: {
      portal: {
        name: "taylordwraps.github.io",
        what: "The shop's front door on GitHub Pages: who the shop is, a check-in for the crew, and a van to paint for fun.",
      },
      astrolog: {
        name: "The Taylor'd Wraps AstroLog",
        what: "This AstroLog is the plain-words record of everything done to the shop's home on GitHub since it was set up: what changed, when, and why.",
      },
    },

    guide: {
      // Six steps and the way back to the front door. No community step: these pages name no community.
      order: ["welcome", "record", "search", "light", "motion", "people", "home"],
      light: {
        text: "These pages wear the front door's two schemes: berry ink on blush by day, soft white on night. Like the front door, they follow your device until you pick one.",
      },
      motion: {
        text: "Choose how much moves, how large the text is, and whether you would like more contrast for reading.",
      },
      people: {
        text: "Every entry says who did the work. So far that is Christopher W, with Alfred (Claude Code), an AI helper. When anyone the shop invites makes a change, they are credited the way they choose.",
        fine: "Nobody's picture or email is used here: anyone without a picture gets this record's small van.",
      },
    },
    guideFinale: "You have seen every part. Come in.",

    words: {
      enter: "Come in",
      intro: "This is the record of what is done to the shop's home on GitHub. Pick a scheme, how much movement you'd like, and how much contrast. Change any of it later from the scheme and motion controls in the header, or from Welcome at the foot of every page.",
      welcomeAgainNote: "The scheme, motion and contrast can be chosen again at any time: Welcome, at the foot of every page and in the cookie's card, opens this choice again.",
      light: "Scheme",
      drawer: "Scheme and motion",
      lightTitle: "Pick a scheme",
      nothing: "Nothing matches yet. Try a month, a name, or the word scheme.",
      readingNote: "One tap for the calmest page: Light, nothing moving, more contrast and shorter lines. Tap again to go back to how you had it.",
      motionFine: "In the header, the pause button switches motion off and on in one click{reading}.",
      searchActionsHtml: "Actions: type <em>scheme</em>, <em>still</em> or <em>contrast</em> to change how the page looks.",
      guideAgain: "You can open this guide again any time from the scheme and motion drawer, or by pressing ?",
      searchTip: "Anywhere on these pages, any time: every change, write-up and page, and the rooms of the shop's home.",
    },

    search: {
      sources: [{ url: LOG + "/search.json" }],
      // The rooms of the shop's home that its own public pages already show.
      items: [
        { t: "The front door: taylordwraps.github.io", k: "the front door", i: "van", h: ROOT + "/", pin: true, x: "home front door site website pages taylor'd wraps" },
        { t: "The crew's check-in", k: "the front door", i: "clipboard-text", h: ROOT + "/employees/", x: "employees crew check-in read first access" },
        { t: "Try a wrap colour", k: "the front door", i: "paint-roller", h: ROOT + "/wrap/", x: "wrap colour color finish gloss satin matte metallic van paint" },
        { t: "taylordwraps.com", k: "the shop", i: "storefront", h: STORE, pin: true, x: "shop store quote quotes contact get in touch" },
        { t: "Taylor'd Wraps on GitHub", k: "GitHub", i: "github-logo", h: GH, x: "organisation organization profile repositories code home" },
        { t: "Opening your gift", k: "GitHub", i: "gift", h: GIFT, x: "gift opening plain words first ten minutes wrap-shop words" },
        { t: "The welcome deck", k: "GitHub", i: "presentation", h: DECK, x: "welcome deck slides something is coming" },
        { t: "The reading room, for visitors", k: "GitHub", i: "stack", h: READING, x: "reading room public pages" },
        { t: "Procedures, for visitors", k: "GitHub", i: "list-checks", h: PROCEDURES, x: "procedures sop how it is done" },
        { t: "Brand assets", k: "GitHub", i: "swatches", h: GH + "/brand-assets", x: "brand logo logos provenance marks" },
        { t: "How the front door is built", k: "GitHub", i: "code", h: GH + "/taylordwraps.github.io", x: "source code website repository front door" },
        { t: "THE CARPORT", k: "a gift", i: "car-profile", h: CARPORT, x: "carport website gift preview" },
        { t: "THE CAR SHOW", k: "a gift", i: "game-controller", h: CARSHOW, x: "car show arcade gift preview toys presets" },
      ],
    },
  };
})();
