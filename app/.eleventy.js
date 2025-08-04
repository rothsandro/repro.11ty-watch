export default function (eleventyConfig) {
  eleventyConfig.setInputDirectory("./../");

  eleventyConfig.ignores.add("./../app/_site/");
  eleventyConfig.ignores.add("./../app/node_modules/");
  eleventyConfig.watchIgnores.add("./../app/_site/");
  eleventyConfig.watchIgnores.add("./../app/node_modules/");
}
