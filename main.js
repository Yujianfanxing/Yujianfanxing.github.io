const byId = id => document.getElementById(id);
const covers = [["ginkgo.webp","leaf.webp","银杏的晴天"],["coffee.webp","night.webp","窗边的两杯咖啡"],["moon.webp","tree.webp","白昼的月亮"]];
let cover = 0;
function turnCover(step) {
  cover = (cover + step + covers.length) % covers.length;
  const [main,detail,title] = covers[cover];
  byId("cover-img").src = "assets/" + main;
  byId("cover-img").alt = title;
  byId("cover-detail").src = "assets/" + detail;
  byId("cover-caption").textContent = "摄影手记 · " + title;
}
byId("cover-prev").onclick = () => turnCover(-1);
byId("cover-next").onclick = () => turnCover(1);

let category = "portrait", expanded = false, current = 0;
const dialog = byId("viewer");
function showPhoto(index) {
  const list = albums[category];
  current = (index + list.length) % list.length;
  const [file,title,alt] = list[current];
  byId("viewer-image").src = "assets/" + file;
  byId("viewer-image").alt = alt;
  byId("viewer-title").textContent = title;
  byId("viewer-count").textContent = (current + 1) + " / " + list.length;
  dialog.classList.remove("qr");
  if (!dialog.open) dialog.showModal();
}
function renderAlbum() {
  const list = albums[category], grid = byId("photo-grid");
  grid.replaceChildren();
  list.slice(0,expanded ? list.length : 3).forEach(([file,title,alt],index) => {
    const figure = document.createElement("figure"), button = document.createElement("button");
    const img = document.createElement("img"), caption = document.createElement("figcaption");
    figure.className = "shot"; img.src = "assets/" + file; img.alt = alt; img.loading = "lazy";
    caption.textContent = title; button.type = "button"; button.setAttribute("aria-label","放大查看：" + title);
    button.onclick = () => showPhoto(index); button.append(img); figure.append(button,caption); grid.append(figure);
  });
  byId("gallery-count").textContent = list.length + " 幅";
  byId("gallery-more").hidden = list.length <= 3;
  byId("gallery-more").textContent = expanded ? "收起相册 ↑" : "展开全部 " + list.length + " 幅 ↓";
  byId("gallery-more").setAttribute("aria-expanded", String(expanded));
}
document.querySelectorAll("[data-category]").forEach(button => button.onclick = () => {
  category = button.dataset.category; expanded = false;
  document.querySelectorAll("[data-category]").forEach(b => b.setAttribute("aria-pressed",String(b === button)));
  renderAlbum();
});
byId("gallery-more").onclick = () => { expanded = !expanded; renderAlbum(); };
byId("image-prev").onclick = () => showPhoto(current - 1);
byId("image-next").onclick = () => showPhoto(current + 1);
byId("viewer-close").onclick = () => dialog.close();
dialog.onclick = event => { if(event.target === dialog) dialog.close(); };
dialog.onkeydown = event => {
  if (dialog.classList.contains("qr")) return;
  if(event.key === "ArrowRight") showPhoto(current + 1);
  if(event.key === "ArrowLeft") showPhoto(current - 1);
};
document.querySelector("[data-qr]").onclick = event => {
  event.preventDefault(); dialog.classList.add("qr");
  byId("viewer-image").src = "assets/wechat.jpg"; byId("viewer-image").alt = "微信公众号二维码";
  byId("viewer-title").textContent = "钰见梵星的人间流浪日记"; dialog.showModal();
};
renderAlbum();