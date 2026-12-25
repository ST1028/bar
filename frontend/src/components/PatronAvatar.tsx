import { useState } from 'react';
import { defaultPortrait, getAvatarUrl } from '../utils/avatar';
import type { Patron } from '../types';

type Props = Pick<Patron, 'portrait'> & { id?: string; size?: number };

export default function PatronAvatar({ id = '', portrait, size = 48 }: Props) {
  const index = portrait ?? defaultPortrait(id);
  const src = getAvatarUrl(index);
  const [loaded, setLoaded] = useState('');
  return (
    <span aria-hidden="true" className="guest-art" data-portrait={index}
      style={{ width: size, height: size }}>
      {loaded !== src && (
        <svg viewBox="0 0 48 48" fill="none" stroke="#123798" strokeWidth="2.4" strokeLinecap="round">
          <circle cx="24" cy="19" r="10" />
          <path d="M6 44Q10 31 24 31T42 44M20 21Q24 25 28 21M20 16v1m8-1v1" />
          <path fill="#de3518" stroke="none" d="M9 16Q15 -2 33 6Q40 12 9 16" />
        </svg>
      )}
      {src && <img key={src} src={src} alt="" onLoad={() => setLoaded(src)} onError={() => setLoaded('')}
        style={{ opacity: loaded === src ? 1 : 0 }} />}
    </span>
  );
}
