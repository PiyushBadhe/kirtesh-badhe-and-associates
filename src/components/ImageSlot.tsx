import type { ImageAsset } from '../data/images';

interface ImageSlotProps {
  readonly asset: ImageAsset;
  readonly eager?: boolean;
}

/** Fills its parent (give the parent the aspect ratio, rounding and overflow-hidden). Shows TODO_IMAGE until a src is set. */
export default function ImageSlot({ asset, eager = false }: ImageSlotProps) {
  if (asset.src) {
    return (
      <img
        src={asset.src}
        srcSet={asset.srcSet}
        sizes={asset.sizes}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="size-full object-cover object-center"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={asset.alt}
      className="grid size-full place-items-center bg-brand-green p-4 text-center text-[0.8em] text-brand-mist"
    >
      TODO_IMAGE
    </div>
  );
}
