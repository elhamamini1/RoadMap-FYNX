const links = [...document.querySelectorAll('.phase-nav a')];
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>{const active=link.hash==='#'+entry.target.id;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}});
},{rootMargin:'-15% 0px -60% 0px'});
document.querySelectorAll('.phase').forEach(section=>observer.observe(section));
// Open bookmarked milestones as well as links from the status guide.
function revealMilestone(){
 const target=document.getElementById(location.hash.slice(1));
 if(target?.matches('details.milestone')) target.open=true;
}
window.addEventListener('hashchange',revealMilestone);
revealMilestone();
