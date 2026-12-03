// Projects carousel for the /kgmartin/ home page.
// To add a project, add one entry to this array. href: null renders the
// preview as non-clickable with the CTA "In progress".
const projects = [
  { title: 'Job Search Hub', tags: 'AGENTS · EVALS · HUMAN IN THE LOOP',
    desc: 'Agents that find roles beyond LinkedIn, rank them, research the company and draft the application. Twelve agents share one config, and nothing is sent without my approval.',
    shot: '[Demo still or 60–90 s video: Job Search Hub]', cta: 'View case study →', href: '/kgmartin/projects/job-search-hub/' },
  { title: 'Project two', tags: 'COMING SOON', desc: '[One-line description]', shot: '[Screenshot]', cta: 'In progress', href: null },
  { title: 'Project three', tags: 'COMING SOON', desc: '[One-line description]', shot: '[Screenshot]', cta: 'In progress', href: null }
];

(function () {
  const $ = (id) => document.getElementById(id);
  const pad = (k) => String(k).padStart(2, '0');
  const tabs = $('tabs');
  if (!tabs) return;
  let i = 0;

  projects.forEach((p, k) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tab';
    b.id = 'tab-' + (k + 1);
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'stage');
    const n = document.createElement('span');
    n.className = 'n';
    n.textContent = pad(k + 1);
    const t = document.createElement('span');
    t.className = 't';
    t.textContent = p.title;
    b.append(n, t);
    b.addEventListener('click', () => show(k));
    tabs.appendChild(b);
  });

  // Arrow keys move between tabs (roving tabindex, WAI-ARIA tabs pattern).
  tabs.addEventListener('keydown', (e) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = null;
    if (e.key in keys) next = i + keys[e.key];
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = projects.length - 1;
    if (next === null) return;
    e.preventDefault();
    show(next);
    tabs.children[i].focus();
  });

  function show(k) {
    i = (k + projects.length) % projects.length;
    const p = projects[i];
    $('ptitle').textContent = p.title;
    $('tags').textContent = p.tags;
    $('pdesc').textContent = p.desc;
    $('shot').textContent = p.shot;
    $('cta').textContent = p.cta;
    const stage = $('stage');
    if (p.href) {
      stage.setAttribute('href', p.href);
      stage.classList.remove('is-placeholder');
      stage.removeAttribute('aria-disabled');
    } else {
      stage.removeAttribute('href');
      stage.classList.add('is-placeholder');
      stage.setAttribute('aria-disabled', 'true');
    }
    $('counter').textContent = pad(i + 1) + ' / ' + pad(projects.length);
    [...tabs.children].forEach((t, n) => {
      t.setAttribute('aria-selected', n === i ? 'true' : 'false');
      t.tabIndex = n === i ? 0 : -1;
    });
  }

  $('prev').addEventListener('click', () => show(i - 1));
  $('next').addEventListener('click', () => show(i + 1));
  show(0);
})();
