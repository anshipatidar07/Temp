export function getHeroImageUrl(): string {
  const envUrl = process.env.HERO_IMAGE_URL || process.env.NEXT_PUBLIC_HERO_IMAGE_URL;
  if (envUrl && typeof envUrl === 'string' && envUrl.trim().length > 0) {
    return envUrl;
  }
  // Fallback to a bundled public image
  return '/cover_page_bg.jpg';
}




