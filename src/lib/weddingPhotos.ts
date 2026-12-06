const photoFiles = import.meta.glob<string>('../assets/couple/*.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
});

export const weddingPhotos = Object.fromEntries(
  Object.entries(photoFiles).map(([path, url]) => [
    path.slice(path.lastIndexOf('/') + 1, -4),
    url,
  ]),
);
