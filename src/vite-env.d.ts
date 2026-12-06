/// <reference types="vite/client" />

declare module 'virtual:product-images' {
  const productImagesByFolder: Record<'agrivoltaic' | 'rover' | 'agrisense', string[]>;
  export default productImagesByFolder;
}
