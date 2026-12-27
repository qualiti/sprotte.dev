import Image from 'next/image';
import { profile } from './content';

/** Round avatar. */
export function Avatar({
  size,
  priority = false,
  className = '',
}: {
  size: number;
  /** For the above-the-fold avatar, which can be the largest paint on short screens. */
  priority?: boolean;
  className?: string;
}) {
  return (
    <span className={`relative block shrink-0 ${className}`} style={{ width: size, height: size }}>
      <Image
        src={profile.avatar}
        alt=""
        width={size}
        height={size}
        priority={priority}
        // One shared size so every avatar on the page reuses the same optimized file.
        sizes="104px"
        className="size-full rounded-full bg-[#e9eef5] object-cover"
      />
    </span>
  );
}
