import {projects,projectVisuals} from './portfolio.js';

const root=document.querySelector('#case-study-content');
const projectId=new URLSearchParams(location.search).get('project');
const project=projects.find(item=>item.id===projectId);
const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const story={
  'bald-dude':{
    lede:'A photography practice with a broad and varied archive needed a clear way for visitors to find the work that mattered to them, understand the services, and take the next step.',
    challengeTitle:'A deep archive, made easier to enter.',
    approachTitle:'Let the images lead, then add context.',
    outcomeTitle:'A portfolio with room to grow.',
    challenge:'The site needed to serve different interests without turning the portfolio into an undifferentiated wall of photographs. Visitors needed an intuitive way to browse, understand the projects, and reach out.',
    approach:'The work was organized into five category-led galleries, with project stories and service inquiry cards. Editorial page structure gives the photographs space while adding context that helps connect each body of work to the photographer’s point of view.',
    outcome:'The production portfolio brings 720 gallery frames across five categories together with project case studies, service inquiries, and a playlist archive.'
  },
  'after-hours':{
    lede:'An event photo and film studio needed a public home that could show the energy and range of its coverage while making its services and inquiry path easy to understand.',
    challengeTitle:'Make a wide range of event work easy to explore.',
    approachTitle:'Bring services, stories, stills, and films together.',
    outcomeTitle:'A studio presence built around the work.',
    challenge:'The variety and pace of event coverage can be difficult to convey through a list of services alone. Prospective clients needed to see the work, understand what the studio offers, and know how to start a conversation.',
    approach:'The website connects service information with project stories, image galleries, and short films. A direct inquiry route provides a clear next step after visitors have explored the studio’s work.',
    outcome:'A public studio website with service information, visual galleries, project stories, films, and an inquiry route, bringing the team’s services and event work into one coherent presence.'
  },
  'braun-log-homes':{
    lede:'A custom home builder’s website needed to reflect a business whose work spans the seasons and keep the homes themselves at the center of the experience.',
    challengeTitle:'Keep the experience relevant throughout the year.',
    approachTitle:'A seasonal view of the homes and the work.',
    outcomeTitle:'Four seasonal views, one portfolio-led site.',
    challenge:'A seasonal business needs a web presence that still feels current when the season changes, while its completed homes and project imagery remain the focus.',
    approach:'The landing experience pairs a hero film with a featured project image, selected work, and a project carousel. Four seasonal views let the site reflect the time of year, and a direct email action makes it easy to reach the builder.',
    outcome:'A static production site with four seasonal views and a portfolio-led presentation of the homes.'
  },
  'ged-prep':{
    lede:'GED learners needed one browser-based place to practice across subjects, understand their progress, and decide what to study next.',
    challengeTitle:'Turn a broad exam into a usable study path.',
    approachTitle:'Build the study tools into one workspace.',
    outcomeTitle:'Practice, planning, and progress in one place.',
    challenge:'GED preparation covers multiple subjects and types of practice. Learners needed a structured workspace that could make those options easier to navigate and keep their activity together.',
    approach:'The platform brings subject practice, diagnostics, practice exams, essay tools, progress tracking, and study plans into one browser-based experience. Progress is saved in the current browser on the device.',
    outcome:'A hosted static study app with a membership gate and a broad set of learning and progress features.'
  },
  activeshot:{
    lede:'Photographers often need a fast, practical reference while on location, including in places where connectivity is limited.',
    challengeTitle:'Make useful guidance work in the field.',
    approachTitle:'A touch-friendly tool for phones and tablets.',
    outcomeTitle:'A reference that stays close at hand.',
    challenge:'A desktop-oriented site or a tool that depends on a reliable connection is not always useful in the moment a photographer needs a quick answer.',
    approach:'The field guide was designed for touch use on phones and tablets, with offline-capable behavior and local on-device storage.',
    outcome:'A public photography field-guide app that keeps its working data on the user’s device.'
  },
  saybuddo:{
    lede:'A tutoring service concept needed a clear, welcoming way to explain one-to-one English lessons, learner levels, and available packages.',
    challengeTitle:'Make the offer approachable and easy to understand.',
    approachTitle:'A friendly one-page introduction to lessons.',
    outcomeTitle:'A concept in progress.',
    challenge:'Prospective learners needed to understand what lessons involve and which level or package might fit, without facing an intimidating or overly complex presentation.',
    approach:'The responsive one-page site uses a friendly character, lesson explanations, learner levels, and package sections to introduce the service.',
    outcome:'A local website draft. Purchase links and starter copy still need finalization, so the project remains clearly labeled as in progress.'
  }
};

if(!project){
  document.title='Project not found | Schmutz Studio';
  root.innerHTML='<section class="case-not-found"><p class="portfolio-eyebrow">PROJECT NOT FOUND</p><h1>Let’s get you<br><em>back to the work.</em></h1><a class="portfolio-button" href="index.html#projects">Browse all projects</a></section>';
}else{
  const content=story[project.id]||{lede:project.purpose,challengeTitle:'The challenge',approachTitle:'The approach',outcomeTitle:'The result',challenge:project.problem,approach:project.approach,outcome:project.output};
  const index=projects.indexOf(project);
  const previous=projects[(index-1+projects.length)%projects.length];
  const next=projects[(index+1)%projects.length];
  document.title=`${project.name} Case Study | Schmutz Studio`;
  const visual=projectVisuals[project.id];
  const shot=visual.src;
  root.innerHTML=`
    <section class="case-study-hero">
      <div class="case-study-breadcrumb"><a href="index.html#projects">Selected work</a><span>${escapeHtml(project.label)}</span></div>
      <p class="portfolio-eyebrow">${escapeHtml(project.kind)} · SCHMUTZ STUDIO</p>
      <h1>${escapeHtml(project.name)}</h1>
      <p class="case-study-deck">${escapeHtml(content.challengeTitle)}</p>
      <div class="case-study-overview"><p>${escapeHtml(content.lede)}</p><p>${escapeHtml(project.purpose)}</p></div>
      <div class="case-study-meta"><div><span>CLIENT</span><p>${escapeHtml(project.client.split(' · ')[0])}</p></div><div><span>PROJECT TYPE</span><p>${escapeHtml(project.kind)}</p></div><div><span>STATUS</span><p>${escapeHtml(project.label)}</p></div></div>
    </section>
    <figure class="case-study-cover"><img src="${shot}" alt="${escapeHtml(visual.alt)}"><figcaption>${escapeHtml(project.client)} · ${escapeHtml(project.kind)}</figcaption></figure>
    <section class="case-study-chapter-row" id="case-story"><div class="case-study-chapter-title"><p class="case-chapter-label">01 · THE CHALLENGE</p><h2>${escapeHtml(content.challengeTitle)}</h2></div><div class="case-study-chapter-copy"><p class="case-chapter-intro">${escapeHtml(project.purpose)}</p><p>${escapeHtml(content.challenge)}</p></div></section>
    <section class="case-study-chapter-row case-study-dark-chapter"><div class="case-study-chapter-title"><p class="case-chapter-label">02 · THE RESPONSE</p><h2>${escapeHtml(content.approachTitle)}</h2></div><div class="case-study-chapter-copy"><p>${escapeHtml(content.approach)}</p><div class="case-study-highlight"><span>THE GUIDING IDEA</span><p>${escapeHtml(project.purpose)}</p></div></div></section>
    <section class="case-study-brand-note"><p class="portfolio-eyebrow">BRAND &amp; WEBSITE, IN THE RIGHT PROPORTION</p><h2>A website should feel<br>like it belongs to <em>you.</em></h2><p>When a business already has an identity, the website should carry it forward with care. When it doesn’t, brand identity and visual direction can be developed alongside the site. The right scope depends on what the business actually needs; a rebrand is never a box to tick.</p></section>
    <section class="case-study-outcome"><div><p class="case-chapter-label">03 · THE OUTCOME</p><h2>${escapeHtml(content.outcomeTitle)}</h2></div><p>${escapeHtml(content.outcome)}</p></section>
    <section class="case-study-credits"><div><span>PROJECT TYPE</span><p>${escapeHtml(project.kind)}</p></div><div><span>STATUS</span><p>${escapeHtml(project.label)}</p></div><div><span>COLLABORATION</span><p>${escapeHtml(project.collaboration)}</p></div><div><span>STUDIO</span><p>Schmutz Studio</p></div></section>
    <section class="case-study-live">${project.url?`<a href="${project.url}" target="_blank" rel="noopener noreferrer">Visit the live project</a>`:'<span>Project in progress</span>'}</section>
    <nav class="case-study-pagination" aria-label="Other case studies"><a href="case-study.html?project=${encodeURIComponent(previous.id)}"><span>PREVIOUS PROJECT</span><strong>${escapeHtml(previous.name)}</strong></a><a href="case-study.html?project=${encodeURIComponent(next.id)}"><span>NEXT PROJECT</span><strong>${escapeHtml(next.name)}</strong></a></nav>
    <section class="case-study-close"><p class="portfolio-eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let’s talk about<br><em>your project.</em></h2><a class="portfolio-button" href="contact.html">Start a conversation</a></section>`;
}
