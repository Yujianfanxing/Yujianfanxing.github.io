function setPreview(image, file) {
  image.onerror = () => {
    image.onerror = null;
    image.src = "assets/" + file;
  };
  image.src = "assets/previews/" + file + ".webp";
}
const byId = id => document.getElementById(id);
const photos = new Map(Object.values(albums).flat().map(photo => [photo[0], photo]));
const coverTracks = [
  albums.still,
  sessions.map(session => photos.get(session.files[0])).filter(Boolean)
];

const dialog = byId("viewer");
let cover = 0, current = 0, active = [], albumName = "";
function coverPhotos() {
  return coverTracks.map(track => track[(cover % track.length + track.length) % track.length]);
}
function turnCover(step) {
  cover += step;
  const slides = coverPhotos();
  slides.forEach((photo, index) => {
    const img = byId(index ? "cover-detail" : "cover-img");
    img.closest("button").hidden = !photo;
    if (!photo) return;
    setPreview(img, photo[0]);
    img.alt = photo[2];
  });
  byId("cover-caption").textContent = ["摄影手记", (slides[0] || slides[1])?.[1]].filter(Boolean).join(" · ");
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
document.querySelectorAll(".photo-stack button").forEach((b,i) => b.onclick = () => {
  const slides = coverPhotos();
  openPhotos(slides.filter(Boolean), slides[0] ? i : 0);
});
turnCover(0);
function renderAlbum(category) {
  const grid = byId("photo-grid"), portrait = category === "portrait";
  grid.replaceChildren(); grid.classList.toggle("sessions",portrait);
  const cards = portrait ? sessions.map(s => ({list:s.files.map(f => photos.get(f)), title:s.name, info:s.date+"　·　"+s.files.length+" 幅",index:0})) :
    albums.still.map((p,i) => ({list:albums.still,title:p[1],info:"",index:i}));
  for (const {list,title,info,index} of cards) {
    const button=document.createElement("button"), img=document.createElement("img"), label=document.createElement("strong"), meta=document.createElement("small");
    button.type="button"; button.className="photo-card";
    img.loading="lazy"; img.decoding="async"; setPreview(img, list[index][0]); img.alt=list[index][2];
    label.textContent=title; meta.textContent=info;
    const frame = document.createElement("span");
    frame.className = portrait ? "album-pages" : "single-photo";
    if (portrait) {
      for (const photo of list.slice(1,3).reverse()) {
        const page = document.createElement("img");
        page.loading = "lazy"; page.decoding = "async"; setPreview(page, photo[0]); page.alt = "";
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



const coverPanel = document.querySelector(".cover");
const stack = document.querySelector(".photo-stack");
const play = byId("cover-play");
let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
let timer;
function scheduleCover() {
  clearTimeout(timer);
  play.textContent = paused ? "▷" : "Ⅱ";
  play.setAttribute("aria-label", paused ? "播放封面轮播" : "暂停封面轮播");
  if (paused || document.hidden || dialog.open) return;
  timer = setTimeout(() => { turnCover(1); scheduleCover(); }, 3000);
}
play.onclick = () => { paused = !paused; scheduleCover(); };
coverPanel.addEventListener("click", scheduleCover);
document.addEventListener("visibilitychange", scheduleCover);
dialog.addEventListener("close", scheduleCover);
new MutationObserver(scheduleCover).observe(dialog,{attributes:true,attributeFilter:["open"]});
let drag, suppressClick = false;
stack.addEventListener("pointerdown", e => {
  if (!e.isPrimary || e.button !== 0) return;
  drag = {id:e.pointerId,x:e.clientX,y:e.clientY}; suppressClick=false;
  e.target.setPointerCapture(e.pointerId);
});
stack.addEventListener("pointercancel", () => {drag=null;});
stack.addEventListener("pointerup", e => {
  if (drag?.id !== e.pointerId) return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;
  if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)) {
    suppressClick=true;turnCover(dx<0?1:-1);scheduleCover();
  }
});
stack.addEventListener("click", e => {
  if(suppressClick){suppressClick=false;e.preventDefault();e.stopImmediatePropagation();}
}, true);
scheduleCover();

const shelf=byId("photo-grid"), controls=document.querySelector(".shelf-controls");
function syncShelf() {
  const capacity=Number(getComputedStyle(shelf).getPropertyValue("--columns")) || 4;
  const count=shelf.childElementCount;
  shelf.style.setProperty("--visible",Math.max(1,Math.min(capacity,count)));
  shelf.classList.toggle("two-rows",count>capacity);
  const end=shelf.scrollWidth-shelf.clientWidth;
  controls.hidden=!shelf.classList.contains("sessions") || end<2;
  byId("shelf-prev").disabled=shelf.scrollLeft<2;
  byId("shelf-next").disabled=shelf.scrollLeft>=end-2;
}
for(const [id,direction] of [["shelf-prev",-1],["shelf-next",1]]) {
  byId(id).onclick=()=>shelf.scrollBy({left:direction*(shelf.clientWidth+16),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
}
shelf.addEventListener("scroll",syncShelf,{passive:true});
new ResizeObserver(syncShelf).observe(shelf);
new MutationObserver(()=>{shelf.scrollLeft=0;syncShelf();}).observe(shelf,{childList:true});
syncShelf();
const backTop=document.querySelector(".back-top");
const musicSection = byId("music");
function syncTop() {
  backTop.hidden = window.scrollY < 80;
  if (backTop.hidden) return;
  const button = backTop.getBoundingClientRect();
  const center = button.top + button.height / 2;
  const music = musicSection.getBoundingClientRect();
  backTop.classList.toggle("over-music", center >= music.top && center < music.bottom);
}
window.addEventListener("resize", syncTop);
new ResizeObserver(syncTop).observe(document.body);
window.addEventListener("scroll",syncTop,{passive:true});
syncTop();


