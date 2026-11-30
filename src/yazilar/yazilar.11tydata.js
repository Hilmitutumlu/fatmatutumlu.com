// src/yazilar/ içindeki her .md dosyası bir yazıdır.
// "taslak: true" olan yazılar sitede yayımlanmaz.
export default {
  layout: "layouts/post.njk",
  eleventyComputed: {
    permalink: (data) => (data.taslak ? false : `/yazilar/${data.page.fileSlug}/`),
  },
};
