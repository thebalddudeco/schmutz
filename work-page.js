import {projects,projectVisuals} from './portfolio.js';

const grid=document.querySelector('#work-project-grid');
const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function renderProjects(){
  const visible=projects;
  grid.innerHTML=visible.map((project,index)=>{const visual=projectVisuals[project.id];return `<article class="work-project-card ${index===0?'work-project-card-lead':''}">
    <a class="work-project-image" href="case-study.html?project=${encodeURIComponent(project.id)}" aria-label="Read the ${escapeHtml(project.name)} case study"><img src="${visual.src}" alt="${escapeHtml(visual.alt)}" loading="${index>1?'lazy':'eager'}"></a>
    <div class="work-project-meta"><span>${escapeHtml(project.label)}</span><span>${escapeHtml(project.kind)}</span></div>
    <div class="work-project-copy"><div><h3>${escapeHtml(project.name)}</h3><p>${escapeHtml(project.purpose)}</p></div><a class="work-story-button" href="case-study.html?project=${encodeURIComponent(project.id)}">View case study</a></div>
  </article>`}).join('');
  document.querySelector('.work-empty').hidden=visible.length>0;
}

renderProjects();
