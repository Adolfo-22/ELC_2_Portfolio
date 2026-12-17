const sidebar=document.getElementById("sidebar");
const menuButton=document.getElementById("menuButton");
const menuOverlay=document.getElementById("menuOverlay");
const toast=document.getElementById("toast");
function closeMenu(){sidebar.classList.remove("open");menuOverlay.classList.remove("show");document.body.classList.remove("menu-open");menuButton.setAttribute("aria-expanded","false")}
menuButton.addEventListener("click",()=>{const isOpen=sidebar.classList.toggle("open");menuOverlay.classList.toggle("show",isOpen);document.body.classList.toggle("menu-open",isOpen);menuButton.setAttribute("aria-expanded",String(isOpen))});
menuOverlay.addEventListener("click",closeMenu);
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",closeMenu));
document.getElementById("printPortfolio").addEventListener("click",()=>window.print());
document.querySelectorAll(".document-button").forEach(button=>button.addEventListener("click",()=>{toast.textContent=button.dataset.placeholder+" — add your actual file later.";toast.classList.add("show");window.setTimeout(()=>toast.classList.remove("show"),2800)}));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add("visible")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(element=>revealObserver.observe(element));
const sections=[...document.querySelectorAll("main section[id]")];
const navLinks=[...document.querySelectorAll(".nav-link")];
const navObserver=new IntersectionObserver(entries=>{const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(!visible)return;navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+visible.target.id))},{rootMargin:"-20% 0px -55%",threshold:[.1,.35,.6]});
sections.forEach(section=>navObserver.observe(section));
