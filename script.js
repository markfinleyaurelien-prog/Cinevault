// Démo front-end CineVault. Les liens vidéo/téléchargement doivent pointer vers
// des fichiers dont vous détenez les droits ou une autorisation de diffusion.
const seed = [
 {id:"f1",type:"film",title:"Big Buck Bunny",year:2008,category:"Animation",description:"Un lapin géant se retrouve au cœur d'une aventure animée pleine d'humour.",video:"https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4",download:"https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4",tone:"#76502d"},
 {id:"f2",type:"film",title:"Sintel",year:2010,category:"Aventure",description:"Une jeune aventurière entreprend un long voyage pour retrouver un dragon.",video:"https://download.blender.org/durian/movies/sintel-1024-surround.mp4",download:"https://download.blender.org/durian/movies/sintel-1024-surround.mp4",tone:"#294a61"},
 {id:"f3",type:"film",title:"Tears of Steel",year:2012,category:"Science-fiction",description:"Un court-métrage de science-fiction créé avec des outils libres.",video:"https://download.blender.org/mango/tears_of_steel/ TearsOfSteel_720p.mp4".replace(" ",""),download:"",tone:"#384957"},
 {id:"f4",type:"film",title:"Elephants Dream",year:2006,category:"Fantastique",description:"Deux personnages traversent un monde mécanique mystérieux.",video:"https://download.blender.org/ED/ed_1024.avi",download:"https://download.blender.org/ED/ed_1024.avi",tone:"#5a3e2c"},
 {id:"s1",type:"series",title:"Caminandes",year:2013,category:"Comédie",description:"Les aventures de Koro, un lama curieux et déterminé.",tone:"#70552d",episodes:[
  {title:"Gran Dillama",season:1,number:1,video:"https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4",download:"https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4"},
  {title:"Llamigos",season:1,number:2,video:"https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4",download:"https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4"}
 ]},
 {id:"s2",type:"series",title:"Open Movie Shorts",year:2015,category:"Animation",description:"Une collection de courts-métrages indépendants et ouverts.",tone:"#3d5261",episodes:[
  {title:"Glass Half",season:1,number:1,video:"https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4",download:"https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4"},
  {title:"Cosmos Laundromat — extrait",season:1,number:2,video:"https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4",download:"https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4"}
 ]}
];
let catalog=loadCatalog();let myList=JSON.parse(localStorage.getItem("cv_mylist")||"[]");
const $=id=>document.getElementById(id);
function loadCatalog(){try{return JSON.parse(localStorage.getItem("cv_catalog"))||seed}catch{return seed}}
function saveCatalog(){localStorage.setItem("cv_catalog",JSON.stringify(catalog))}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function card(item){return `<article class="card"><div class="poster" style="--tone:${esc(item.tone||"#4b1b28")}"><b>${esc(item.title)}</b></div><div class="card-body"><h3>${esc(item.title)}</h3><div class="meta">${item.year} · ${esc(item.category)} · ${item.type==="series"?"Série":"Film"}</div><div class="card-actions"><button class="watch" data-open="${esc(item.id)}">${item.type==="series"?"Épisodes":"Détails"}</button><button class="more" data-add="${esc(item.id)}">＋</button></div></div></article>`}
function render(){
 const films=catalog.filter(x=>x.type==="film"),series=catalog.filter(x=>x.type==="series");
 $("filmRail").innerHTML=films.map(card).join("")||'<p class="empty">Aucun film pour le moment.</p>';
 $("seriesRail").innerHTML=series.map(card).join("")||'<p class="empty">Aucune série pour le moment.</p>';
 $("filmCount").textContent=`${films.length} titres`;
 $("myListRail").innerHTML=myList.map(id=>catalog.find(x=>x.id===id)).filter(Boolean).map(card).join("")||'<p class="empty">Ajoutez des titres à votre liste avec le bouton +.</p>';
 const cats=[...new Set(catalog.map(x=>x.category))];$("categoryList").innerHTML=cats.map(c=>`<button class="category" data-category="${esc(c)}">${esc(c)}</button>`).join("");
}
function showModal(id){$(id).classList.add("open");$(id).setAttribute("aria-hidden","false")}
function hideModal(modal){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");if(modal.id==="playerModal"){const v=$("videoPlayer");v.pause();v.removeAttribute("src");v.load()}}
function play(title,url,desc){if(!url){alert("Aucune vidéo n'est configurée pour ce titre.");return}$("playerTitle").textContent=title;$("playerInfo").textContent=desc||"";$("videoPlayer").src=url;showModal("playerModal");$("videoPlayer").play().catch(()=>{})}
function openDetails(id){
 const x=catalog.find(i=>i.id===id);if(!x)return;
 let body=`<div class="detail-hero"><span class="eyebrow">${x.type==="series"?"SÉRIE":"FILM"} · ${x.year}</span><h2>${esc(x.title)}</h2><p>${esc(x.category)}</p></div><p>${esc(x.description)}</p>`;
 if(x.type==="film"){
  body+=`<div class="detail-buttons"><button class="primary" id="detailPlay">▶ Regarder</button>${x.download?`<a class="download" href="${esc(x.download)}" download target="_blank" rel="noopener">↓ Télécharger</a>`:""}</div>`;
 }else{
  body+='<div class="episode-list"><h3>Épisodes</h3>';
  (x.episodes||[]).forEach((e,i)=>{body+=`<div class="episode"><div><b>S${e.season||1} · E${e.number||i+1} — ${esc(e.title)}</b><small>${x.title}</small></div><div><button data-episode-play="${i}">▶</button> ${e.download?`<a class="download" href="${esc(e.download)}" download target="_blank" rel="noopener">↓</a>`:""}</div></div>`});
  body+="</div>";
 }
 $("detailContent").innerHTML=body;showModal("detailModal");
 if(x.type==="film")$("detailPlay").addEventListener("click",()=>{hideModal($("detailModal"));play(x.title,x.video,x.description)});
 $("detailContent").querySelectorAll("[data-episode-play]").forEach(b=>b.addEventListener("click",()=>{const e=x.episodes[Number(b.dataset.episodePlay)];hideModal($("detailModal"));play(`${x.title} — ${e.title}`,e.video,x.description)}));
}
document.addEventListener("click",e=>{
 const open=e.target.closest("[data-open]");if(open)openDetails(open.dataset.open);
 const add=e.target.closest("[data-add]");if(add){const id=add.dataset.add;myList=myList.includes(id)?myList.filter(x=>x!==id):[...myList,id];localStorage.setItem("cv_mylist",JSON.stringify(myList));render()}
 const cat=e.target.closest("[data-category]");if(cat){$("searchBar").classList.remove("hidden");$("searchInput").value=cat.dataset.category;searchCatalog(cat.dataset.category)}
 const close=e.target.closest("[data-close]");if(close)hideModal(close.closest(".modal"));
});
function searchCatalog(term){const q=term.toLowerCase();["filmRail","seriesRail","myListRail"].forEach(id=>{const el=$(id);[...el.querySelectorAll(".card")].forEach(c=>c.style.display=c.textContent.toLowerCase().includes(q)?"":"none")})}
$("searchToggle").onclick=()=>$("searchBar").classList.toggle("hidden");
$("clearSearch").onclick=()=>{$("searchInput").value="";render()};
$("searchInput").addEventListener("input",()=>{const q=$("searchInput").value.toLowerCase();["filmRail","seriesRail","myListRail"].forEach(id=>[...$(id).querySelectorAll(".card")].forEach(c=>c.style.display=c.textContent.toLowerCase().includes(q)?"":"none"))});
$("heroPlay").onclick=()=>document.getElementById("films").scrollIntoView({behavior:"smooth"});
$("subscribeBtn").onclick=()=>alert("Pour activer l'abonnement, le paiement doit être vérifié par l'administrateur via le backend. Aucun paiement n'a été effectué.");
$("profileBtn").onclick=()=>alert("Connexion membre à intégrer avec Supabase Auth.");
$("adminBtn").onclick=()=>showModal("adminModal");
$("contentForm").addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.target);const type=f.get("type");const item={id:"custom-"+Date.now(),type,title:f.get("title"),year:Number(f.get("year")),category:f.get("category"),description:f.get("description"),video:f.get("video"),download:f.get("download"),tone:"#4b1b28"};
 if(type==="series"){item.episodes=String(f.get("episodes")||"").split("\\n").filter(Boolean).map((line,i)=>{const [title,video,download]=line.split("|");return{title:title||`Épisode ${i+1}`,season:1,number:i+1,video:video||"",download:download||""}})}
 catalog.push(item);saveCatalog();render();hideModal($("adminModal"));e.target.reset();alert("Contenu ajouté dans ce navigateur.");
});
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)hideModal(m)}));
render();
