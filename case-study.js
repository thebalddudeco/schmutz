import {projects,projectVisuals} from './portfolio.js?v=brand-stories-20261209-1';

const root=document.querySelector('#case-study-content');
const projectId=new URLSearchParams(location.search).get('project');
const project=projects.find(item=>item.id===projectId);
const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const story={
  'braun-log-homes':{
    lede:'Since 1984, Braun Log Homes has built custom log homes in Livingston, Montana, with a promise grounded in old-world craft: “Built by hand. Made to last.”',
    caseGoal:'The website explains Braun Log Homes’ hand-built approach, custom construction services, and the craft behind its projects.',
    brandLine:'Old-world log craft for homes that feel rooted, considered, and entirely your own.',
    challengeTitle:'Make Braun Log Homes\' craft clear before the first conversation.',
    approachTitle:'Explain the craft, then show it at work.',
    outcomeTitle:'A website that makes Braun Log Homes\' craft legible.',
    challenge:'For a prospective homeowner, the difference between a Braun Log Home and a log kit home lives in construction details that can be hard to explain at a glance. Braun Log Homes’ website needed to show why hand-cut joinery matters, explain the full range of work, and give each home’s setting room to speak.',
    approach:'We shaped the story from materials to method to finished work: how Steve Braun began, how the dovetail notch locks the walls as logs settle, what Steve Braun builds and restores, and where the projects stand. A close view of the joinery sits beside a plain-language explanation; selected homes show work from Montana to remote Alaska; the story of Steve and Karen Braun brings the people behind the craft into view; and a direct inquiry gives prospective homeowners a clear way to discuss a build with Braun Log Homes.',
    guidingIdea:'The difference is in the joinery: each corner is cut to fit the timber on site.',
    brandNoteLabel:'THE BRAUN LOG HOMES DIFFERENCE',
    brandNoteTitle:'Hand-cut to fit the timber.',
    brandNote:'Braun Log Homes\' dovetail notch is more than a detail to admire: it locks adjoining walls together as the logs settle. We gave this method its own explanation and close-up imagery, so “built by hand” is visible in the way Braun Log Homes actually builds.',
    outcome:'Braun Log Homes’ live website brings custom construction, remodeling, restoration, and maintenance together with finished homes and the people behind the practice. The story moves from the company’s promise to the joinery that proves it, then out to work across Montana and Alaska.',
    collaboration:'Website design and development shaped around Braun Log Homes’ hand-cut craft, full service offering, and project archive.',
    closeLabel:'MADE FOR THE LONG VIEW',
    closeTitle:'A home built to follow the timber.',
    closeCopy:'Braun Log Homes builds around the character of each log. A thoughtful website can make the defining quality of another business just as clear.'
  },
  'after-hours':{
    lede:'After Hours Photo is a New York City event photography and video agency working with brands, communities, and hosts. Its promise is to give a gathering a life beyond the occasion.',
    caseGoal:'The website helps brands, communities, and hosts understand how After Hours Photo captures the people and feeling of an occasion.',
    brandLine:'An eye for people. A lasting impression of being there.',
    challengeTitle:'Show what makes each occasion worth remembering.',
    approachTitle:'Make the whole occasion visible.',
    outcomeTitle:'A photo and film presence with a point of view.',
    challenge:'After Hours Photo covers very different rooms: brand experiences, community gatherings, galas, receptions, culture and nightlife, and private occasions. A generic event-vendor site would flatten those settings into one list. Visitors need to see the people, atmosphere, and details that make each gathering distinct, while understanding how photography and video work together.',
    approach:'We opened with After Hours’ own event film, then introduced its personal approach before separating the offer into photography, event video, and photo plus video. Selected project stories let each occasion keep its character; the agency page names the kinds of gatherings the team covers; and the contact path follows the work rather than interrupting it. The copy focuses on candid observations, expressive portraits, and the details that give a room its character.',
    guidingIdea:'The best photographs tell you something about the people in them—and what it felt like to be in the room.',
    brandNoteLabel:'THE AFTER HOURS POINT OF VIEW',
    brandNoteTitle:'People first. Occasion intact.',
    brandNote:'After Hours Photo describes its work as a personal approach to being there. We carried that through the site by letting real gatherings lead, then explaining how the agency’s photography, event video, and combined coverage preserve the character of each occasion.',
    outcome:'After Hours Photo’s live website connects its event films and project stories to a clear service offer. Brands, communities, and hosts can see the range of occasions the agency covers and understand what a photo, video, or combined assignment can include.',
    collaboration:'A collaborative website project built around After Hours Photo’s agency offer, selected occasions, photography, and event films.',
    closeLabel:'FOR THE MOMENTS YOU’LL WANT TO RETURN TO',
    closeTitle:'A lasting impression of being there.',
    closeCopy:'After Hours Photo gives gatherings a life beyond the room through candid photographs and event films. We can help another business make its own value just as clear online.'
  },
  'bald-dude':{
    lede:'The Bald Dude Co. creates photography and short films for brands, products, and live experiences. Its work is built around a point of view, not a stack of interchangeable deliverables.',
    caseGoal:'The website presents The Bald Dude Co.’s photography and short films for products, campaigns, brand events, and live experiences.',
    brandLine:'Brand events & activations. Projects with a point of view.',
    challengeTitle:'Turn a range of brand work into one clear offer.',
    approachTitle:'Start with the project a brand needs to make.',
    outcomeTitle:'A project-led home for brand photography and film.',
    challenge:'A brand looking for content may need fresh product imagery, a connected campaign library, a stronger creative plan, or coverage of a live activation. When those needs are shown as unrelated samples, The Bald Dude Co.’s mix of photography and film can be hard to understand as one service.',
    approach:'We organized The Bald Dude Co.’s website around selected brand projects, with dedicated case pages for the work. A short content-challenge selector helps potential partners recognize whether they need fresh imagery, more consistent visuals, a stronger brief, or coverage of an upcoming activation. Selected clients and a direct inquiry route add context around the product, campaign, and live-experience work.',
    guidingIdea:'Photography and short films for the brands, products, and live experiences people want to remember.',
    brandNoteLabel:'THE BALD DUDE CO. POSITIONING',
    brandNoteTitle:'Brand work, shown as brand work.',
    brandNote:'The Bald Dude Co. is positioned for brand photography, short films, and activations. We made that offer the organizing idea of the site: project stories show the work in context, while the challenge selector gives visitors language for the content problem they are trying to solve.',
    outcome:'The Bald Dude Co.’s live website now presents brand events, activations, product photography, and short films within one project-led experience. Its case studies, content-need prompts, and client roster help a brand understand both the creative range and how to start a project.',
    collaboration:'An owner-led brand and portfolio website focused on photography and short films for products and live experiences.',
    closeLabel:'THE NEXT BRAND STORY',
    closeTitle:'Work with a point of view.',
    closeCopy:'The Bald Dude Co. helps brands make products and live experiences memorable through photography and film. We build websites that make a business’s own point of view just as easy to recognize.'
  },
  'ged-prep':{
    lede:'GED Prep Hub is Schmutz’s browser-based study product for adult learners preparing across Math, Reasoning Through Language Arts, Science, and Social Studies.',
    caseGoal:'GED Prep Hub gives adult learners a focused way to prepare across GED subjects, understand progress, and choose a useful next step.',
    brandLine:'A focused study workspace for steadier confidence and exam readiness.',
    challengeTitle:'Connect four subjects to a useful next step.',
    approachTitle:'Keep practice, readiness, and planning together.',
    outcomeTitle:'One study hub for the whole preparation path.',
    challenge:'GED Prep Hub has to support more than question practice. Learners need to see where to begin, recognize weak areas, rehearse under exam conditions, and decide what to work on next without losing the thread across four subject areas.',
    approach:'We built GED Prep Hub around a dashboard that brings readiness, recent activity, scores, and recommended next steps into view. Diagnostic Center, four subject workspaces, Essay Lab, Practice Exams, Progress Tracker, and Study Plan keep the preparation path in one product. The browser-based app saves study activity on the learner’s device, so the workspace can pick up where that learner left off.',
    guidingIdea:'A study hub should help a learner move from “What should I do?” to a clear next session.',
    brandNoteLabel:'THE GED PREP HUB PROMISE',
    brandNoteTitle:'A steadier route to readiness.',
    brandNote:'GED Prep Hub is designed for adult learners who need structure without losing sight of the exam. Its dashboard connects diagnostics, subject practice, essay work, timed exams, and study planning so the product feels like one guided workspace rather than a pile of separate materials.',
    outcome:'GED Prep Hub is a hosted study app with a purchase gate and a connected set of diagnostic, practice, essay, exam, progress, and planning tools. The product keeps learning activity in the same browser, with the goal of making exam preparation easier to organize from session to session.',
    collaboration:'An independent Schmutz product. The course structure and learner workflow were developed together as one educational experience.',
    closeLabel:'PREPARATION, WITH A PLAN',
    closeTitle:'A clear next step changes the study session.',
    closeCopy:'GED Prep Hub brings subject practice and readiness tools together for adult learners. We can give another useful product the same kind of clear, purpose-built website.'
  },
  activeshot:{
    lede:'ActiveShot is a photography field guide built around a working photographer’s first question: “What are you shooting?”',
    caseGoal:'The field guide helps photographers choose assignment-specific guidance, prepare for a shoot, and keep active work close at hand.',
    brandLine:'Pick a guide and walk into the shoot ready.',
    challengeTitle:'Make the right field guide quick to reach.',
    approachTitle:'Organize the tool around the assignment.',
    outcomeTitle:'A field kit that stays close at hand.',
    challenge:'Street, editorial, wedding, and portrait assignments call for different preparation. On location, a photographer needs a useful prompt quickly, and the guide still has to work where connectivity is unreliable. The product therefore has to feel immediately usable on a phone, without turning the photographer’s attention away from the shoot.',
    approach:'We designed ActiveShot as a touch-first web app for phones and tablets. Its opening question, “What are you shooting?”, turns the first decision into a direct choice among Street, Editorial, Wedding, or Custom / Portrait. Each guide is organized around its assignment, while Active Shoots keeps current work close at hand. The app supports offline-capable use, saves working data on the device, and includes a backup action, making the field kit practical between shoots as well as during them.',
    guidingIdea:'What are you shooting? Choose the guide that fits the assignment in front of you.',
    brandNoteLabel:'THE ACTIVESHOT FIELD KIT',
    brandNoteTitle:'Start with the kind of shoot.',
    brandNote:'The field-kit idea is built into ActiveShot’s first screen: choose a guide by assignment, start an active shoot, and return to the work already underway. Clear guide cards make the choice legible at a glance, while the active-shoot area gives the product a place in the photographer’s ongoing workflow. That makes the product’s name and purpose clear before a photographer has to search through a manual.',
    outcome:'ActiveShot is a public photography field-guide app with four assignment-based guides, active-shoot tracking, install support, offline-capable behavior, on-device storage, and a data-backup action. The experience connects preparation with work already in progress, so its tools stay useful in the field and between assignments.',
    collaboration:'An independent product build shaped around real photography assignments and use on location.',
    closeLabel:'READY WHEN THE SHOOT STARTS',
    closeTitle:'The right tool belongs in the field.',
    closeCopy:'ActiveShot puts assignment-specific guidance within reach on location. We build digital products and websites around the moment their users need them.'
  },
  saybuddo:{
    lede:'SayBuddo offers playful, one-to-one English lessons for learners of every age, shaped around their level, interests, and goals.',
    caseGoal:'SayBuddo’s website introduces its tutor-led English lessons, learner levels, and packages in a welcoming way.',
    brandLine:'Find the words for what you want to say.',
    challengeTitle:'Make personal English lessons feel inviting.',
    approachTitle:'Let learners see how the lessons fit them.',
    outcomeTitle:'A live website for patient, playful practice.',
    challenge:'SayBuddo is built around a real tutor and a personal lesson, not a self-guided course library. The website needed to make that difference clear, help learners recognize the right level, and explain what happens after choosing a package. It also had to make a first conversation feel approachable for learners who may be unsure where their English stands or what they want to improve.',
    approach:'We organized SayBuddo’s page around the learner’s path: the promise to find the words, level-based lesson cards for beginner through advanced speakers, a simple explanation of how lessons work, an introduction to one-to-one tutoring, and clear lesson packages. Buddo’s bright mascot and expressive wordmark bring warmth into the experience; concise descriptions connect each level and package to the personal tutoring behind it. The result lets visitors understand both the feeling of the lessons and the practical next step.',
    guidingIdea:'A patient tutor. A personal lesson. Progress that meets you where you are.',
    brandNoteLabel:'THE SAYBUDDO APPROACH',
    brandNoteTitle:'A real person to practice English with.',
    brandNote:'SayBuddo’s promise depends on trust and room to try. We used Buddo, the expressive wordmark, warm colors, and plain lesson explanations to make the brand playful without making tutoring feel like a game or hiding the real offer: patient, one-to-one English practice shaped to the learner’s level and goals.',
    outcome:'SayBuddo’s live website brings the English tutoring offer, beginner-to-advanced lesson levels, the one-to-one format, and individual and monthly packages into one clear path. The brand’s playful identity supports the learning experience, while the page explains what visitors can expect before they choose a lesson option.',
    collaboration:'A collaborative website build for SayBuddo’s one-to-one English tutoring service and playful learner-facing brand.',
    closeLabel:'REAL CONVERSATION, ONE LESSON AT A TIME',
    closeTitle:'Find your next English conversation.',
    closeCopy:'SayBuddo makes English practice personal, patient, and playful. We can help another business explain its offer with that same kind of clarity and warmth.'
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
  const metaDescription=document.querySelector('meta[name="description"]');
  if(metaDescription)metaDescription.content=`${project.name}: ${content.lede} ${content.brandLine||project.purpose}`;
  const visual=projectVisuals[project.id];
  const shot=visual.src;
  root.innerHTML=`
    <section class="case-study-hero">
      <div class="case-study-breadcrumb"><a href="index.html#projects">Selected work</a><span>${escapeHtml(project.label)}</span></div>
      <p class="portfolio-eyebrow">${escapeHtml(project.kind)} · SCHMUTZ STUDIO</p>
      <h1>${escapeHtml(project.name)}</h1>
      <p class="case-study-deck">${escapeHtml(content.brandLine)}</p>
      <div class="case-study-overview"><p>${escapeHtml(content.lede)}</p><p>${escapeHtml(content.caseGoal||project.purpose)}</p></div>
      <div class="case-study-meta"><div><span>CLIENT</span><p>${escapeHtml(project.client.split(' · ')[0])}</p></div><div><span>PROJECT TYPE</span><p>${escapeHtml(project.kind)}</p></div><div><span>STATUS</span><p>${escapeHtml(project.label)}</p></div></div>
    </section>
    <figure class="case-study-cover"><img src="${shot}" alt="${escapeHtml(visual.alt)}"><figcaption>${escapeHtml(project.client)} · ${escapeHtml(project.kind)}</figcaption></figure>
    <section class="case-study-chapter-row" id="case-story"><div class="case-study-chapter-title"><p class="case-chapter-label">01 · THE CHALLENGE</p><h2>${escapeHtml(content.challengeTitle)}</h2></div><div class="case-study-chapter-copy"><p>${escapeHtml(content.challenge)}</p></div></section>
    <section class="case-study-chapter-row case-study-dark-chapter"><div class="case-study-chapter-title"><p class="case-chapter-label">02 · THE WEBSITE RESPONSE</p><h2>${escapeHtml(content.approachTitle)}</h2></div><div class="case-study-chapter-copy"><p>${escapeHtml(content.approach)}</p><div class="case-study-highlight"><span>THE BRAND IDEA</span><p>${escapeHtml(content.guidingIdea)}</p></div></div></section>
    <section class="case-study-brand-note"><p class="portfolio-eyebrow">${escapeHtml(content.brandNoteLabel)}</p><h2>${escapeHtml(content.brandNoteTitle)}</h2><p>${escapeHtml(content.brandNote)}</p></section>
    <section class="case-study-outcome"><div><p class="case-chapter-label">03 · THE OUTCOME</p><h2>${escapeHtml(content.outcomeTitle)}</h2></div><p>${escapeHtml(content.outcome)}</p></section>
    <section class="case-study-credits"><div><span>PROJECT TYPE</span><p>${escapeHtml(project.kind)}</p></div><div><span>STATUS</span><p>${escapeHtml(project.label)}</p></div><div><span>COLLABORATION</span><p>${escapeHtml(content.collaboration||project.collaboration)}</p></div><div><span>STUDIO</span><p>Schmutz Studio</p></div></section>
    <section class="case-study-live">${project.url?`<a href="${project.url}" target="_blank" rel="noopener noreferrer">Visit ${escapeHtml(project.name)}</a>`:`<span>${escapeHtml(project.name)} website in progress</span>`}</section>
    <nav class="case-study-pagination" aria-label="Other case studies"><a href="case-study.html?project=${encodeURIComponent(previous.id)}"><span>PREVIOUS PROJECT</span><strong>${escapeHtml(previous.name)}</strong></a><a href="case-study.html?project=${encodeURIComponent(next.id)}"><span>NEXT PROJECT</span><strong>${escapeHtml(next.name)}</strong></a></nav>
    <section class="case-study-close"><p class="portfolio-eyebrow">${escapeHtml(content.closeLabel)}</p><h2>${escapeHtml(content.closeTitle)}</h2><p class="case-study-close-copy">${escapeHtml(content.closeCopy)}</p><a class="portfolio-button" href="contact.html">Start a website project</a></section>`;
}
