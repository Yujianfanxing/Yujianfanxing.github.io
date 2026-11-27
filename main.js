const byId = id => document.getElementById(id);
const photos = new Map(Object.values(albums).flat().map(photo => [photo[0], photo]));
const covers = [["ginkgo.webp","leaf.webp"],["coffee.webp","night.webp"],["moon.webp","tree.webp"]];

const dialog = byId("viewer");
let cover = 0, current = 0, active = [], albumName = "";
function turnCover(step) {
  cover = (cover + step + covers.length) % covers.length;
  covers[cover].forEach((file,i) => {
    const img = byId(i ? "cover-detail" : "cover-img");
    img.src = "assets/" + file;
    img.alt = photos.get(file)[2];
  });
  byId("cover-caption").textContent = "摄影手记 · " + photos.get(covers[cover][0])[1];
}
function showPhoto(index) {
  current = (index + active.length) % active.length;
  const [file,title,alt] = active[current];
  byId("viewer-image").src = "assets/" + file;
  byId("viewer-image").alt = alt;
  byId("viewer-title").textContent = [albumName,title].filter(Boolean).join(" · ");
  byId("viewer-count").textContent = (current + 1) + " / " + active.length;
  if (!dialog.open) dialog.showModal();
}
function openPhotos(list,index=0,name="") {
  active = list; albumName = name; dialog.classList.remove("qr"); showPhoto(index);
}
byId("cover-prev").onclick = () => turnCover(-1);
byId("cover-next").onclick = () => turnCover(1);
document.querySelectorAll(".photo-stack button").forEach((b,i) => b.onclick = () => openPhotos(covers[cover].map(f => photos.get(f)), i));
turnCover(0);
function renderAlbum(category) {
  const grid = byId("photo-grid"), portrait = category === "portrait";
  grid.replaceChildren(); grid.classList.toggle("sessions",portrait);
  const cards = portrait ? sessions.map(s => ({list:s.files.map(f => photos.get(f)), title:s.name, info:s.date+"　·　"+s.files.length+" 幅",index:0})) :
    albums.still.map((p,i) => ({list:albums.still,title:p[1],info:"",index:i}));
  for (const {list,title,info,index} of cards) {
    const button=document.createElement("button"), img=document.createElement("img"), label=document.createElement("strong"), meta=document.createElement("small");
    button.type="button"; button.className="photo-card";
    img.src="assets/"+list[index][0]; img.alt=list[index][2]; img.loading="lazy";
    label.textContent=title; meta.textContent=info;
    const frame = document.createElement("span");
    frame.className = portrait ? "album-pages" : "single-photo";
    if (portrait) {
      for (const photo of list.slice(1,3).reverse()) {
        const page = document.createElement("img");
        page.src = "assets/" + photo[0]; page.alt = ""; page.loading = "lazy";
        frame.append(page);
      }
    }
    frame.append(img); button.append(frame,label,meta); button.onclick=()=>openPhotos(list,index,portrait ? title : ""); grid.append(button);
  }
  byId("gallery-count").textContent = cards.length + (portrait ? " 本相册" : " 幅");
}
document.querySelectorAll("[data-category]").forEach(button => button.onclick = () => {
  document.querySelectorAll("[data-category]").forEach(b => b.setAttribute("aria-pressed",String(b === button)));
  renderAlbum(button.dataset.category);
});
byId("image-prev").onclick = () => showPhoto(current-1);
byId("image-next").onclick = () => showPhoto(current+1);

dialog.onclick = e => {if(e.target === dialog) dialog.close();};
dialog.onkeydown = e => {
  if (dialog.classList.contains("qr")) return;
  if (["ArrowRight","ArrowLeft"].includes(e.key)) { e.preventDefault(); showPhoto(current+(e.key==="ArrowRight"?1:-1)); }
};
let start;
const viewerImage=byId("viewer-image");
viewerImage.ontouchstart=e=>{start=e.touches.length===1 ? e.touches[0] : null;};
viewerImage.ontouchend=e=>{
  if (!start || dialog.classList.contains("qr")) return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)) showPhoto(current+(dx<0?1:-1));
  start=null;
};
document.querySelectorAll("[data-qr]").forEach(a => a.onclick=e=>{
  e.preventDefault(); dialog.classList.add("qr");
  const title=(a.dataset.qr || "微信公众号")+"二维码";
  viewerImage.src=a.href; viewerImage.alt=title; byId("viewer-title").textContent=title; dialog.showModal();
});
renderAlbum("portrait");


