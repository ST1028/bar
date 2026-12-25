// Keep the portrait stable across name edits, sorting and sign-ins.
export const getAvatarUrl = (patronId: string): string => {
  let hash = 0;
  for (const char of patronId) {
    hash = (31 * hash + char.charCodeAt(0)) | 0;
  }
  return `/bistro/portraits/${Math.abs(hash) % 16}.webp`;
};
