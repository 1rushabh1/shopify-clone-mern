export function cld(productPublicId, transformations = "") {
  const cloud = import.meta.env.VITE_CLOUD_NAME;

  return `https://res.cloudinary.com/${cloud}/image/upload/${transformations}/${productPublicId}`;
}
