import heroPhoto from '../assets/images/hero/hero-photo.jpg';

export interface ImageAsset {
  /** Import from src/assets/images/... once a real file exists. Leave undefined to show the TODO_IMAGE placeholder. */
  readonly src?: string;
  readonly srcSet?: string;
  readonly sizes?: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface HeroMediaConfig {
  readonly image: ImageAsset;
  /** Set this ONE value to a video URL to switch the hero from image to video. The image becomes the poster. */
  readonly videoSrc?: string;
}

export const heroMedia: HeroMediaConfig = {
  image: {
    // TODO_IMAGE: this is a crop of the client's mock-up; replace with the original high-resolution photograph.
    src: heroPhoto,
    alt: 'Calculator, stacked gold coins and a pen resting on financial reports',
    width: 1200,
    height: 1600,
    sizes: '(min-width: 1024px) 40vw, 80vw',
  },
  videoSrc: undefined,
};

export const aboutImage: ImageAsset = { alt: 'TODO_IMAGE: about section photograph', width: 1000, height: 1250 };

export const firmImages: Readonly<Record<'tall' | 'wide' | 'square', ImageAsset>> = {
  tall: { alt: 'TODO_IMAGE: firm photograph, portrait', width: 1000, height: 1400 },
  wide: { alt: 'TODO_IMAGE: firm photograph, landscape', width: 1600, height: 1000 },
  square: { alt: 'TODO_IMAGE: firm photograph, square', width: 800, height: 800 },
};
