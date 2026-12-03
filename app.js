const $ = (s) => document.querySelector(s);
const read = (key, fallback=[]) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
let lectures = read("tg_lectures", []);
let notes = read("tg_notes", []);

function youtubeId(url){
  try { const u = new URL(url); if(u.hostname.includes("youtu.be")) return u.pathname.slice(1);
    if(u.searchParams.get("v")) return u.searchParams.get("v");
    const m=u.pathname.match(/\/(embed|live|shorts)\/([^/?]+)/); return m ? m[2] : "";
  } catch { return ""; }
}
function renderLectures(){
  const list=$("#lectureList"); list.innerHTML="";
  if(!lectures.length){list.innerHTML='<p class="muted">अद्याप लेक्चर जोडलेले नाही.</p>';return;}
  lectures.forEach((l,i)=>{const d=document.createElement("button");d.className="lecture-item";d.textContent="▶  "+l.title;d.style.width="100%";d.style.textAlign="left";d.onclick=()=>playLecture(i);list.appendChild(d);});
}
function playLecture(i){
  const l=lectures[i], id=youtubeId(l.url); if(!id){alert("वैध YouTube URL द्या.");return;}
  $("#videoFrame").innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="${l.title.replaceAll('"','')} " allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
}
function renderNotes(){
  const list=$("#notesList");list.innerHTML="";
  if(!notes.length){list.innerHTML='<p class="muted">अद्याप PDF नोट्स जोडलेल्या नाहीत.</p>';return;}
  notes.forEach(n=>{const d=document.createElement("div");d.className="resource";const name=document.createElement("b");name.textContent=n.title;const a=document.createElement("a");a.href=n.url;a.target="_blank";a.rel="noopener";a.textContent="PDF उघडा ↗";d.append(name,a);list.appendChild(d);});
}
$("#lectureForm").addEventListener("submit",e=>{e.preventDefault();const title=$("#lectureTitle").value.trim(),url=$("#lectureUrl").value.trim();if(!youtubeId(url)){alert("YouTube video/live URL तपासा.");return;}lectures.unshift({title,url});save("tg_lectures",lectures);e.target.reset();renderLectures();alert("लेक्चर या ब्राउझरमध्ये सेव्ह झाले.");});
$("#noteForm").addEventListener("submit",e=>{e.preventDefault();notes.unshift({title:$("#noteTitle").value.trim(),url:$("#noteUrl").value.trim()});save("tg_notes",notes);e.target.reset();renderNotes();alert("PDF link सेव्ह झाली.");});
$("#menuBtn").onclick=()=>$("#nav").classList.toggle("open");
$("#nav").querySelectorAll("a").forEach(a=>a.onclick=()=>$("#nav").classList.remove("open"));
$("#year").textContent=new Date().getFullYear();

const sample={q:"पृथ्वीच्या अंतर्गत रचनेतील सर्वाधिक घनता कोणत्या थरात आढळते?",opts:["भूकवच","मॅन्टल","बाह्य गाभा","अंतर्गत गाभा"],ans:3,why:"अंतर्गत गाभा मुख्यतः लोह व निकेल यांचा बनलेला असून अत्यंत उच्च घनतेचा आहे."};
$("#sampleTest").onclick=()=>{const area=$("#quizArea");area.hidden=false;area.innerHTML=`<h3>${sample.q}</h3>`;sample.opts.forEach((o,i)=>{const b=document.createElement("button");b.className="btn ghost";b.textContent=o;b.onclick=()=>{area.querySelectorAll("button").forEach(x=>x.disabled=true);const result=document.createElement("p");result.innerHTML=(i===sample.ans?"✅ बरोबर!":"❌ योग्य उत्तर: "+sample.opts[sample.ans])+"<br>"+sample.why;area.appendChild(result);};area.appendChild(b);});};
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
renderLectures();renderNotes();
