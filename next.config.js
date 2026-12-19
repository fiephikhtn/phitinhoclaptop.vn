/** Static export: `npm run build` creates an `out/` folder of plain HTML files. */
module.exports = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  generateBuildId: async () => 'dangphi',
};
