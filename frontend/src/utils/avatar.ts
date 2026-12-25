const illustrations = import.meta.glob<string>('../assets/guests/*.jpg', { eager: true, import: 'default' });

export const portraits = {
  Monsieur: [0, 2, 4, 6, 8, 10, 13, 15],
  Madame: [1, 3, 5, 7, 9, 11, 12, 14],
};

// Keep existing portraits stable when no choice has been saved.
export function defaultPortrait(id: string) {
  let hash = 0;
  for (const char of id) hash = (31 * hash + char.charCodeAt(0)) | 0;
  return Math.abs(hash) % 16;
}

export function getAvatarUrl(index: number) {
  return illustrations['../assets/guests/guest-' + index + '.jpg'];
}
