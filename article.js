const makeArticle = (title, content) => ({ title, content });

const getIframeDoc = () =>
  Array.from(
    document.querySelectorAll("iframe.se2_input_area_ifr, iframe#mainFrame")
  )
    .map((f) => f.contentDocument || f.contentWindow.document)
    .find(Boolean);

const textFrom = (doc, selector) =>
  Array.from(doc.querySelectorAll(selector))
    .map((el) => el.innerText.trim())
    .filter(Boolean)
    .join("\n");

const getArticle = () =>
  getIframeDoc()
    .map((doc) =>
      makeArticle(
        textFrom(doc, ".se-component.se-documentTitle"),
        textFrom(doc, ".se-component.se-text")
      )
    )
    .orElse(() => [makeArticle("", "")])[0];

const downloadArticle = (article) => {
  const json = JSON.stringify(article, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `naver_blog_${article.title}_backup_${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

setInterval(() => {
  const article = getArticle();
  const { title, content } = article;
  console.log(title || content ? article : "empty article");
  downloadArticle(article);
}, 10 * 60 * 1000);
