/** Single source of truth for static image paths. See public/images/IMAGE_ASSET_GUIDE.md */
export const ASSETS = {
  branding: {
    logo: "/images/branding/unmuted-logo.svg",
    logoWhite: "/images/branding/unmuted-logo-white.svg",
    icon: "/images/branding/unmuted-icon.svg",
  },
  hero: {
    main: "/images/hero/hero-main.jpg",
    microphone: "/images/hero/hero-microphone.png",
    background: "/images/hero/hero-background.jpg",
  },
  founder: { portrait: "/images/founder/jeffrey-de-rapper.jpg" },
  artists: { placeholder: "/images/artists/artist-placeholder.jpg" },
  concert: {
    stage: "/images/concert/concert-stage.jpg",
    crowd: "/images/concert/concert-crowd.jpg",
    flyer: "/images/concert/event-flyer.jpg",
  },
  worship: {
    moment: "/images/worship/worship-moment.jpg",
    raisedHands: "/images/worship/raised-hands.jpg",
  },
  gallery: [
    "/images/gallery/gallery-01.jpg",
    "/images/gallery/gallery-02.jpg",
    "/images/gallery/gallery-03.jpg",
  ],
  backgrounds: {
    darkTexture: "/images/backgrounds/dark-texture.jpg",
    stageLights: "/images/backgrounds/stage-lights.jpg",
  },
} as const;
