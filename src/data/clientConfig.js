/**
 * clientConfig.js
 * ------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH for the entire greeting card experience.
 *
 * To spin up a new client site: duplicate this file's VALUES only.
 * Do not rename top-level keys — every component maps over this
 * exact shape. Image paths can point to /src/assets/<client>/...
 * or to any hosted URL.
 * ------------------------------------------------------------------
 */

// --- استدعاء الصور هنا في بداية الملف ---
import img1 from '../assets/placeholder-1.jpg';
import img2 from '../assets/placeholder-2.jpg';
import img15 from '../assets/placeholder-15.jpg';
import img16 from '../assets/placeholder-16.jpg';

const clientConfig = {
  // ---------------------------------------------------------------
  // 1. THEME — colors referenced via CSS custom properties in index.css
  //    (also mirrored in tailwind.config.js for utility classes)
  // ---------------------------------------------------------------
  theme: {
    background: '#fdfbf7', // cream
    primary: '#1b2a4a', // navy — headings, envelope, borders
    accent: '#c98a4b', // wax seal / gold accents
    balloon: '#a9bcd8', // balloon + watercolor flower tint
  },

  // ---------------------------------------------------------------
  // 2. RECIPIENT / META
  // ---------------------------------------------------------------
  meta: {
    recipientName: 'Love',
    senderName: 'Your Person',
    pageTitle: 'Happy Birthday, Love!',
  },

  // ---------------------------------------------------------------
  // 3. SCREEN 1 — COVER (closed envelope)
  // ---------------------------------------------------------------
  cover: {
    eyebrow: 'For you',
    subtext: 'tap on the letter to open',
  },

  // ---------------------------------------------------------------
  // 4. SCREEN 2 — ENVELOPE OPEN (card pop-up + balloons)
  // ---------------------------------------------------------------
  envelopeOpen: {
    heading: 'Happy Birthday,\nLove!',
    subtext: 'tap on the letter for more',
    balloonCount: 6,
  },

  // ---------------------------------------------------------------
  // 5. SCREEN 3 — LETTER PAGE
  // ---------------------------------------------------------------
  letter: {
    heading: 'Happy Birthday, Love!',
    salutation: 'Happy Birthday,',
    paragraphs: [
    `Every year, you remain my love and the most beautiful thing that has ever happened to me.

I don’t know how to describe how much you mean to me, but I know that having you in my life has made such a difference. You’ve become a part of my days, my little moments, and so many beautiful things in my heart.

On your birthday, I wish you endless happiness, peace of mind, success in every step you take, and may God grant you everything your heart wishes for. May He keep every sadness and pain away from you.

I hope to always see you happy, successful, and proud of yourself. I hope I can be someone who brings joy, comfort, and warmth into your life, and that our days ahead are filled with love and beautiful memories.

I don’t know what the future holds for us, but my wish is that we keep choosing each other, standing by each other, and growing together in love.

Happy Birthday, my love. You will always have a place in my heart that belongs to no one else.

I love you, my soul. May God always keep you close to me and let you remain one of the most beautiful blessings in my life. ❤️`,
    ],
    signOff: 'Always here for you.',
    images: [
      { src: img1, alt: 'A warm shared memory, close together and smiling' },
      { src: img2, alt: 'A playful candid selfie' },
    ],
    nextLabel: 'Next',
  },

  // ---------------------------------------------------------------
  // 6. SCREEN 4 — VIDEO PAGE
  // ---------------------------------------------------------------
  video: {
    heading: 'Song For You',
    // Accepts a full YouTube watch/share URL OR a bare 11-char video ID.
    youtubeId: 'https://youtu.be/rXHUxUPROMw?si=kpPZn4o1jEMbYLAT',
    caption: 'our song',
    nextLabel: 'Next',
  },

  // ---------------------------------------------------------------
  // 7. SCREEN 5 — TWO-PHOTO PAGE
  // ---------------------------------------------------------------
  photoPage: {
    images: [
      { src: img15, alt: 'A cozy café memory' },
      { src: img16, alt: 'A close, happy moment' },
    ],
    heading: 'Happy',
    headingScript: 'Birthday',
    backLabel: 'Back',
    nextLabel: 'Next',
  },

  // ---------------------------------------------------------------
  // 8. FINAL PAGE — birthday invitation
  // ---------------------------------------------------------------
  finale: {
    invitationLine: 'YOU ARE INVITED TO YOUR BIRTHDAY',
    title: 'A Date With Me, My Love ❤️',
    location: 'Tropica – El Estad',
    time: '11:00 PM',
    closing: 'See you soon, baby! ❤️',
    restartLabel: 'Read again',
  },
};

export default clientConfig;