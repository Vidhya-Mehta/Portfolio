/* ===== EDITABLE CONTENT ===== */

// Optional: paste a form service URL (e.g. Formspree) to enable real submissions.
const FORM_ENDPOINT = '';

// Services.
const SERVICES = [
  ['UI/UX Design', 'User research, journeys, wireframes and prototypes that make a digital product easier to understand and use.', {
    forWho: 'For businesses or teams creating a new digital product or improving an existing experience.',
    problem: 'Users may struggle to understand the interface, find information or complete a task.',
    deliverables: 'User journeys, information structure, wireframes, interface designs and interactive prototypes.',
    value: 'A clearer experience can reduce confusion, improve usability and support better customer decisions.'
  }],
  ['Mobile App Development (iOS & Android)', 'Planning and building mobile experiences for smartphones and tablets across iOS and Android platforms.', {
    forWho: 'For businesses that need a focused mobile experience for customers, partners or internal users.',
    problem: 'A business process or customer journey is difficult to complete on a small screen.',
    deliverables: 'Mobile interface structure, app screens, application logic, API connections and testing support.',
    value: 'A well-planned app can make a service available, convenient and easier to use on mobile devices.'
  }],
  ['E-commerce Development', 'Building online shopping experiences that help customers discover products, check out securely and return with ease.', {
    forWho: 'For businesses that want to sell products or services online through a clear, reliable storefront.',
    problem: 'Customers may abandon a store when product discovery, checkout or payment feels confusing or unreliable.',
    deliverables: 'Storefront structure, product pages, cart and checkout flows, payment integration and responsive design.',
    value: 'A well-designed store can make purchasing easier for customers and simpler to manage for the business.'
  }],
  ['Web Application Development', 'Creating interactive browser-based applications for business workflows and customer needs.', {
    forWho: 'For organizations that need a custom browser-based tool, dashboard or customer-facing application.',
    problem: 'Manual processes or generic tools may not match a business workflow.',
    deliverables: 'Responsive interface, application logic, database/API connections, forms and testing.',
    value: 'A tailored web application can streamline work and provide a clearer experience for users.'
  }],
  ['SaaS Application Development', 'Planning subscription-based software with authentication, dashboards, billing and scalable architecture.', {
    forWho: 'For founders or businesses planning a subscription-based software product.',
    problem: 'A software idea needs a secure, scalable structure before it can serve multiple customers.',
    deliverables: 'Product architecture, authentication, dashboards, subscription workflows and scalable data models.',
    value: 'A clear SaaS foundation supports growth, recurring access and easier product evolution.'
  }],
  ['Custom Software Development', 'Designing software around a specific business process, operational requirement or customer journey.', {
    forWho: 'For teams whose needs are not fully addressed by standard tools.',
    problem: 'Existing software may not match a unique workflow or may require repeated manual work.',
    deliverables: 'Requirements structure, custom workflows, interfaces, integrations and testing.',
    value: 'Custom software can reduce repetitive work and align the system more closely with real operations.'
  }],
  ['API Integrations', 'Connecting applications with external services to exchange data, trigger workflows and extend functionality.', {
    forWho: 'For applications that need payment, communication, data, authentication or third-party services.',
    problem: 'Separate systems may require manual data transfer or duplicate work.',
    deliverables: 'API review, integration design, data mapping, error handling, testing and documentation.',
    value: 'Reliable integrations can connect systems, reduce manual effort and improve workflow continuity.'
  }],
  ['Application Support & Maintenance', 'Keeping applications reliable through updates, troubleshooting, bug fixes and ongoing improvements.', {
    forWho: 'For businesses that already have a live application and need dependable ongoing support.',
    problem: 'Bugs, outdated dependencies or unplanned issues can interrupt users and operations.',
    deliverables: 'Issue review, troubleshooting, bug fixes, updates, monitoring guidance and improvement planning.',
    value: 'Regular support helps protect reliability, security and the long-term usefulness of an application.'
  }],
  ['Application Performance Optimization', 'Improving load time, responsiveness, stability and efficiency across frontend and backend layers.', {
    forWho: 'For websites or applications that feel slow, unstable or inefficient.',
    problem: 'Slow loading or unresponsive interactions can frustrate users and interrupt important tasks.',
    deliverables: 'Performance review, bottleneck identification, frontend/backend improvements and verification.',
    value: 'Better performance can improve usability, responsiveness and confidence in the product.'
  }]
];
const INTERESTS = [
  ['UI/UX Design', 'Creating meaningful experiences through thoughtful design.', ['User Research & Requirement Analysis', 'User Journey Mapping', 'Wireframing & Prototyping', 'UI Design & Visual Systems', 'Responsive Interface Design', 'Usability & Interaction Design']],
  ['Mobile App Development (iOS & Android)', 'Exploring mobile applications that connect businesses with their audiences.', ['iOS Application Development', 'Android Application Development', 'Custom Mobile Applications', 'Responsive Mobile Interfaces', 'Third-Party API Integration', 'Application Testing & Deployment']],
  ['E-commerce Development', 'Exploring online storefronts that make product discovery and purchasing clear and convenient.', ['E-commerce Storefronts', 'Product Catalogues', 'Shopping Cart & Checkout', 'Payment Gateway Integration', 'Order Management', 'Responsive Store Design']],
  ['Web Application Development', 'Building interactive digital experiences for modern business requirements.', ['Custom Web Applications', 'Frontend & Backend Development', 'Interactive User Interfaces', 'Database Integration', 'Third-Party Integrations', 'Responsive Web Development']],
  ['SaaS Application Development', 'Exploring scalable software products and cloud-based applications.', ['SaaS Product Development', 'Multi-Tenant Architecture', 'Subscription & Billing Integration', 'User Authentication', 'Dashboard Development', 'Scalable Architecture']],
  ['Custom Software Development', 'Understanding how software can address specific business challenges.', ['Business Process Automation', 'Custom Application Development', 'Enterprise Software Solutions', 'CRM & ERP Development', 'Database Design', 'System Integration']],
  ['API Integrations', 'Connecting applications and platforms through seamless integrations.', ['REST API Integration', 'Third-Party Service Integration', 'Payment Gateway Integration', 'Application Connectivity', 'Data Synchronization', 'API Testing & Documentation']],
  ['Application Support & Maintenance', 'Maintaining reliable digital products beyond their initial launch.', ['Application Monitoring', 'Bug Fixes', 'Software Updates', 'Technical Support', 'Security Updates', 'Application Improvements']],
  ['Application Performance Optimization', 'Exploring ways to make digital products faster and more efficient.', ['Website Speed Optimization', 'Frontend Performance', 'Backend Optimization', 'Database Query Optimization', 'Loading Time Improvements', 'Performance Monitoring']],
  ['ADA / WCAG Accessibility', 'Understanding inclusive design and accessible digital experiences.', ['WCAG Accessibility', 'Semantic HTML', 'Keyboard Navigation', 'Screen Reader Compatibility', 'Color Contrast', 'Accessible Forms']],
  ['Landing Page Optimization', 'Clarifying a page so visitors understand the offer and know the next step.', ['Message Hierarchy', 'Conversion-Focused Structure', 'Clear Calls to Action', 'Responsive Landing Pages', 'Content Readability', 'Landing Page Testing']],
  ['Conversion Rate Optimization (CRO)', 'Reviewing journeys and friction points to improve the percentage of visitors who complete a goal.', ['Conversion Research', 'User Journey Review', 'A/B Test Planning', 'Funnel Analysis', 'Form Optimization', 'CTA Testing']],
  ['Social Media Content Creation', 'Creating clear, consistent visual and written content for social channels and campaigns.', ['Content Planning', 'Visual Content', 'Short-Form Copy', 'Campaign Formats', 'Brand Consistency', 'Content Scheduling']],
  ['Content Marketing', 'Planning useful content that explains a service and supports a customer journey.', ['Content Strategy', 'Audience Research', 'Service Content', 'Educational Articles', 'Content Structure', 'Long-Term Trust']]
];
const INTEREST_SPANS = ['w3 big', 'w3', 'w3', 'w2', 'w2', 'w2', 'w3', 'w3', 'w3', 'w3', 'w3', 'w3', 'w3', 'w3'];
const SURFACES = ['c-lav', 'c-white', 'c-mint', 'c-pink', 'c-blue', 'c-white', 'c-orange', 'c-mint', 'c-pink', 'c-lav', 'c-blue', 'c-pink', 'c-mint', 'c-white'];


/* Projects. Keep unverified roles clearly labeled. */
const PROJECTS = [
  {
    title: 'Gujarat RSS (Shreeji)', category: 'Business Application | Industrial Tools', type: 'Application Showcase', industry: 'Industrial Hardware & Tools', accent: '#ff9b54',
    url: 'https://play.google.com/store/apps/details?id=com.cie.shreeji',
    text: 'Gujarat RSS is a digital platform focused on hardware and industrial tool requirements, bringing product discovery and purchasing convenience into a mobile experience.',
    points: ['Industrial Hardware & Tools', 'Product Discovery', 'Digital Shopping Experience', 'Business-Focused Mobile Application', 'Customer Convenience'],
    problem: 'A mobile product experience is needed to make industrial hardware discovery and shopping more convenient.',
    solution: "A focused portfolio presentation explains the app's purpose, key capabilities and published Google Play presence.",
    tools: 'Portfolio presentation: HTML, CSS and JavaScript. Application development tools are not independently verified.',
    icon: 'g1 logo.png', shots: ['g1.png', 'g2.png']
  },
  {
    title: 'Naitri Associate', category: 'Fintech | Financial Services', type: 'Application Showcase', industry: 'Financial Services', accent: '#2ec4b6',
    url: 'https://play.google.com/store/apps/details?id=com.naitri.naitri_app',
    text: 'Naitri Associate is a financial services application designed for registered associates and financial partners to manage loan referrals, customer applications, and commission-related activities.',
    points: ['Loan Lead Referral & Tracking', 'Customer Application Management', 'Credit & Eligibility Checks', 'Wallet & Commission Management', 'Secure Document Handling', 'Partner Support & Notifications'],
    problem: 'Financial associates need a clearer way to manage referrals, applications and partner activities.',
    solution: "A concise portfolio presentation highlights the app's purpose, workflow areas and published Google Play presence.",
    tools: 'Portfolio presentation: HTML, CSS and JavaScript. Application development tools are not independently verified.',
    icon: 'n1 logo.png', shots: ['n1.png', 'n2.png']
  },
  {
    title: 'Vidhya Mehta Portfolio', category: 'Personal Website | Responsive Portfolio', type: 'Personal / Demo', industry: 'Professional Portfolio', accent: '#5b3df5',
    url: '#home', linkLabel: 'View live website',
    text: 'A responsive single-page portfolio designed to explain UI/UX, web and mobile application services, selected work, process and contact options.',
    points: ['Responsive Layout', 'Accessible Navigation', 'Service & Project Showcase', 'Interactive Process', 'Clear Contact Guidance'],
    problem: 'A professional portfolio needs to explain the offer quickly without overwhelming visitors or making unsupported claims.',
    solution: 'A structured, responsive page combines a direct hero, complete service coverage, honest project framing, FAQs and a validation-ready contact form.',
    tools: 'Semantic HTML, responsive CSS, JavaScript, interactive components and accessibility-minded structure.',
    icon: '', shots: ['portfolio-home.png', 'portfolio-projects.png']
  }
];

// Technology layers drawn from the areas of interest listed on this site. Names are editable.
// Add a name to VERIFIED to mark it with a green dot once you have genuinely worked with it.
const VERIFIED = new Set(['Semantic HTML', 'Responsive CSS', 'JavaScript', 'Interactive interfaces', 'Design systems', 'WCAG-minded UI']);
const TECH_LOGOS = {
  'Semantic HTML': 'https://cdn.simpleicons.org/html5/E34F26',
  'Responsive CSS': 'https://cdn.simpleicons.org/css/663399',
  JavaScript: 'https://cdn.simpleicons.org/javascript/F7DF1E',
  'React Native': 'https://cdn.simpleicons.org/react/61DAFB',
  'Android apps': 'https://cdn.simpleicons.org/android/3DDC84',
  'iOS apps': 'https://cdn.simpleicons.org/apple/000000',
  'Postman (API testing)': 'https://cdn.simpleicons.org/postman/FF6C37'
};
const STACK = [
  ['Frontend Development', 'The part people see and touch: structure, style and behaviour that feels clear on every screen.', ['Semantic HTML', 'Responsive CSS', 'JavaScript', 'Interactive interfaces', 'Design systems', 'WCAG-minded UI'], '#5b3df5', '#e0d6ff', '#fff'],
  ['Backend Development', 'The logic behind the screen: the rules, accounts and services a product runs on.', ['REST APIs', 'User authentication', 'Business logic', 'Third-party integrations', 'Postman (API testing)', 'API testing & documentation'], '#2f7be0', '#d3e5ff', '#fff'],
  ['Mobile Development', 'Apps that live in a pocket, with one design language across Android and iOS.', ['React Native', 'Android apps', 'iOS apps', 'Cross-platform components', 'Native device features', 'Store deployment'], '#e0562f', '#ffd9c4', '#fff'],
  ['Databases', 'Where information lives, modelled with care and fetched quickly.', ['Database design', 'Database integration', 'Query optimization', 'Data synchronization'], '#128a72', '#cbeadb', '#fff'],
  ['CMS Platforms', 'Content that editors can manage and many screens can share.', ['Headless CMS', 'Content modelling', 'Content delivery APIs', 'E-commerce storefronts'], '#b97d00', '#ffe9a8', '#fff'],
  ['Cloud & Deployment', 'Getting a product live and keeping it dependable as it grows.', ['SaaS architecture', 'Multi-tenant design', 'Scalable architecture', 'Application deployment', 'Monitoring'], '#d83a6c', '#ffd3df', '#fff'],
  ['AI & Automation', 'Small intelligent helpers that remove repetitive work.', ['Intelligent workflows', 'Business process automation', 'AI-assisted tools', 'Automation opportunities'], '#5b3df5', '#e0d6ff', '#fff'],
  ['Testing & Performance', 'Making sure it works, feels fast and keeps working.', ['Application testing', 'Usability review', 'Speed optimization', 'Frontend performance', 'Performance monitoring', 'Bug fixing'], '#128a72', '#cbeadb', '#fff']
];

const FINDER = [
  ['An online store', 'E-commerce Development', 'Shoppers should find the right product quickly and buy without friction.', ['E-commerce Development', 'Payment gateway integration', 'Performance & Optimization', 'Accessibility'], 'What does a customer need to decide and buy in the fewest steps?', '#5b3df5'],
  ['A mobile app', 'Mobile & web applications', 'A great app feels obvious: clear screens, quick responses and the same experience on every phone.', ['Mobile App Development', 'iOS & Android', 'UI/UX Design', 'API integrations'], 'Who opens this app, and what are they trying to finish in the first minute?', '#e0562f'],
  ['A business website', 'Website Development', 'A website should explain a business clearly, load fast and be easy for everyone to use.', ['Website Development', 'UI/UX Design', 'Accessibility', 'Performance & Optimization'], 'What should a first-time visitor understand and do within ten seconds?', '#128a72'],
  ['A tool for my team', 'Custom Software Development', 'Internal tools succeed when they match how people actually work, not how a manual says they should.', ['Custom Software Development', 'Business process automation', 'CRM & ERP', 'Database design'], 'Which repeated task costs your team the most time today?', '#2f7be0'],
  ['An AI idea', 'AI Solutions', 'The best AI features are practical: a clear job, clear limits and a human in the loop.', ['AI Solutions', 'Intelligent workflows', 'Automation', 'API integrations'], 'What decision or chore would you most like to hand to a helper?', '#d83a6c'],
  ['Something that needs fixing', 'Application Support & Maintenance', 'Good products are looked after: bugs fixed, updates applied and slow spots made fast.', ['Application Support & Maintenance', 'Bug fixes', 'Performance & Optimization', 'Security updates'], 'When does it break or slow down, and who notices first?', '#b97d00']
];

const PRINCIPLES = [
  ['Understanding Requirements', 'Every digital solution begins with understanding the actual problem.'],
  ['User-Centered Thinking', 'Good digital experiences should be intuitive and accessible.'],
  ['Technology Awareness', 'Explore technologies based on their practical relevance.'],
  ['Attention to Detail', 'Focus on clarity, functionality, and quality.'],
  ['Continuous Learning', 'Stay curious and keep improving through practical exploration.'],
  ['Business Understanding', 'Connect technical possibilities with real business requirements.']
];
const STAGES = [
  ['Understanding the Idea', 'Discover the requirements and objectives.'],
  ['Research & Planning', 'Explore suitable approaches and possible solutions.'],
  ['Experience & Design', 'Consider usability, structure, and visual direction.'],
  ['Development', 'Translate the planned experience into functional solutions.'],
  ['Testing & Refinement', 'Review functionality, usability, and quality.'],
  ['Improvement', 'Identify opportunities for future enhancements.']
];

/* ===== RENDERING ===== */
const $ = (s, r = document) => r.querySelector(s);
const pad = n => String(n + 1).padStart(2, '0');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Ten distinct line icons, built from simple shapes.
const ICONS = [
  '<circle cx="22" cy="22" r="14"/><path d="M8 22h28M22 8c-8 8-8 20 0 28M22 8c8 8 8 20 0 28"/>',
  '<rect x="6" y="9" width="32" height="24" rx="2"/><path d="M6 17h32M16 39h12"/>',
  '<path d="M6 12h14v10H6zM24 12h14v10H24zM15 26h14v10H15z"/>',
  '<path d="M16 12 6 22l10 10M28 12l10 10-10 10"/>',
  '<path d="M8 30 22 8l14 22zM22 38v-8"/>',
  '<path d="M6 34 14 22l8 6 8-14 8 6"/><circle cx="38" cy="20" r="2"/>',
  '<circle cx="22" cy="22" r="6"/><path d="M22 4v8M22 32v8M4 22h8M32 22h8"/>',
  '<circle cx="22" cy="14" r="5"/><path d="M12 36c0-8 5-12 10-12s10 4 10 12"/>',
  '<path d="M22 6 38 14v10c0 8-8 13-16 16C14 37 6 32 6 24V14z"/>',
  '<path d="M10 22h24M22 10v24"/><circle cx="22" cy="22" r="16"/>'
];
const icon = i => `<svg class="ic" viewBox="0 0 44 44" aria-hidden="true">${ICONS[i % ICONS.length]}</svg>`;

const INTEREST_CATS = ['design', 'mobile', 'web', 'web', 'web', 'web', 'web', 'quality', 'quality', 'quality', 'web', 'web', 'design', 'design'];
const FILTERS = [['all', 'All'], ['design', 'Design'], ['mobile', 'Mobile'], ['web', 'Web'], ['quality', 'Quality & care']];

function renderServices() {
  const grid = $('#servicesGrid'), dialog = $('#serviceDialog');
  grid.innerHTML = SERVICES.map(([t, d], i) => {
    const empty = !t;
    return `<article class="card service-card ${empty ? 'c-white' : SURFACES[(i + 3) % 10]}">
      <span class="n">${pad(i)}</span>${icon(i)}
      <h3>${empty ? 'Additional Service' : esc(t)}</h3>
      ${empty ? '<p class="ph">Editable placeholder. Add a title and description in script.js.</p>'
        : `<p>${esc(d)}</p>
          <button class="more" type="button" aria-expanded="false" aria-controls="serviceDialog" aria-haspopup="dialog" data-service="${i}">Explore more</button>`}
    </article>`;
  }).join('');
  grid.addEventListener('click', e => {
    const button = e.target.closest('button[data-service]');
    if (!button) return;
    if (dialog.open && button.getAttribute('aria-expanded') === 'true') {
      dialog.close();
      return;
    }
    const [title, description, details] = SERVICES[Number(button.dataset.service)];
    dialog.innerHTML = `<div class="service-dialog-head">
      <div><span class="service-dialog-label">Service ${pad(Number(button.dataset.service))}</span><h3 id="serviceDialogTitle">${esc(title)}</h3><p>${esc(description)}</p></div>
      <button class="service-close" type="button" aria-label="Close service details" data-close-service>&times;</button>
    </div>
    <div class="service-details">
      <div><strong>Who needs it</strong><p>${esc(details.forWho)}</p></div>
      <div><strong>Problem it addresses</strong><p>${esc(details.problem)}</p></div>
      <div><strong>Deliverables</strong><p>${esc(details.deliverables)}</p></div>
      <div><strong>Business value</strong><p>${esc(details.value)}</p></div>
    </div>`;
    grid.querySelectorAll('button[data-service]').forEach(item => {
      const active = item === button;
      item.setAttribute('aria-expanded', active);
      item.textContent = active ? 'Hide details' : 'Explore more';
    });
    if (!dialog.open) dialog.showModal();
  });
  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target.closest('[data-close-service]')) dialog.close();
  });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'Escape' && dialog.open) {
      e.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    grid.querySelectorAll('button[data-service]').forEach(item => {
      item.setAttribute('aria-expanded', 'false');
      item.textContent = 'Explore more';
    });
  });
}

function renderInterests() {
  $('#interestGrid').innerHTML = INTERESTS.map(([t, d, caps], i) => `
    <article class="card ${INTEREST_SPANS[i]} ${SURFACES[i]}" data-cat="${INTEREST_CATS[i]}">
      <span class="n">${pad(i)}</span>${icon(i + 1)}
      <h3>${esc(t)}</h3><p>${esc(d)}</p>
      <div class="caps" id="caps${i}"><ul>${caps.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
      <button class="more" type="button" aria-expanded="false" aria-controls="caps${i}">Explore capabilities</button>
    </article>`).join('');
  $('#interestGrid').addEventListener('click', e => {
    const b = e.target.closest('button.more'); if (!b) return;
    const box = document.getElementById(b.getAttribute('aria-controls'));
    const open = box.classList.toggle('open');
    b.setAttribute('aria-expanded', open); b.textContent = open ? 'Hide capabilities' : 'Explore capabilities';
  });
  const f = $('#filters');
  f.innerHTML = FILTERS.map(([k, l], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${l}</button>`).join('');
  f.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    f.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('#interestGrid .card').forEach(c => {
      c.classList.toggle('filter-hidden', b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f);
    });
  });
}

function phone(p, i) {
  const src = p.shots[i];
  return `<div class="phone">${src
    ? `<img src="${esc(src)}" alt="${esc(p.title)} project screen ${i + 1}" loading="lazy" width="190" height="400">`
    : `<span>Screenshot placeholder<br>Add the real Google Play screenshot to <code>shots</code></span>`}</div>`;
}
function renderProjects() {
  const list = $('#projectList'), dialog = $('#projectDialog');
  list.innerHTML = PROJECTS.map((p, i) => {
    return `
    <article class="proj" style="--p:${p.accent};--i:${i}">
      <div class="info">
        <div class="project-top">
          <div class="icon">${p.icon ? `<img src="${esc(p.icon)}" alt="${esc(p.title)} app icon" width="48" height="48">` : '<span aria-hidden="true">VM</span>'}</div>
          <span class="project-count">Project 0${i + 1}</span>
        </div>
        <p class="cat">${esc(p.category)}</p>
        <h3>${esc(p.title)}</h3>
      </div>
      <div class="phones" aria-label="${esc(p.title)} project screens"><span class="preview-tag">Project preview <b>0${i + 1}</b></span>${[0, 1].map(n => phone(p, n)).join('')}</div>
      <button class="more project-more" type="button" aria-expanded="false" aria-controls="projectDialog" aria-haspopup="dialog" data-project="${i}">Explore more</button>
    </article>`;
  }).join('');
  list.addEventListener('click', e => {
    const button = e.target.closest('button[data-project]');
    if (!button) return;
    if (dialog.open && button.getAttribute('aria-expanded') === 'true') {
      dialog.close();
      return;
    }
    const p = PROJECTS[Number(button.dataset.project)];
    const external = /^https?:/.test(p.url);
    dialog.style.setProperty('--p', p.accent);
    dialog.innerHTML = `<div class="project-dialog-head">
      <div><p class="cat">${esc(p.category)}</p><h3 id="projectDialogTitle">${esc(p.title)}</h3>
        <div class="project-meta"><span>${esc(p.type)}</span><span>${esc(p.industry)}</span></div>
      </div>
      <button class="project-close" type="button" aria-label="Close project details" data-close-project>&times;</button>
    </div>
    <div class="project-dialog-content">
      <p class="project-summary">${esc(p.text)}</p>
        <ul>${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="project-facts">
          <div><strong>Problem</strong><p>${esc(p.problem)}</p></div>
          <div><strong>Solution</strong><p>${esc(p.solution)}</p></div>
          <div><strong>Tools</strong><p>${esc(p.tools)}</p></div>
        </div>
        <a class="btn primary" href="${esc(p.url)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(p.linkLabel || 'View on Google Play')}<span class="sr" hidden>${external ? ' (opens in a new tab)' : ''}</span></a>
    </div>`;
    list.querySelectorAll('button[data-project]').forEach(item => {
      const active = item === button;
      item.setAttribute('aria-expanded', active);
      item.textContent = active ? 'Hide details' : 'Explore more';
    });
    if (!dialog.open) dialog.showModal();
  });
  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target.closest('[data-close-project]')) dialog.close();
  });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'Escape' && dialog.open) {
      e.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    list.querySelectorAll('button[data-project]').forEach(item => {
      item.setAttribute('aria-expanded', 'false');
      item.textContent = 'Explore more';
    });
  });
}

function renderTech() {
  const L = $('#layers'), P = $('#stackPanel');
  L.innerHTML = STACK.map(([n, , , c, , on], i) => `<button type="button" role="tab" id="tab${i}" aria-selected="false" aria-controls="stackPanel" tabindex="-1" style="--c:${c};--on:${on}"><b>${pad(i)}</b>${esc(n)}</button>`).join('');
  const show = (i, focus) => {
    const [n, d, items, c, tint, on] = STACK[i];
    P.style.setProperty('--c', c); P.style.setProperty('--tint', tint); P.setAttribute('aria-labelledby', 'tab' + i);
    P.innerHTML = `<div class="sp-in"><div><span class="spn">Layer ${pad(i)} of ${pad(STACK.length - 1)}</span><h3>${esc(n)}</h3><p>${esc(d)}</p>
      <div class="chips">${items.map((t, k) => `<span class="chip${VERIFIED.has(t) ? ' real' : ''}" style="--i:${k}">${TECH_LOGOS[t] ? `<img src="${TECH_LOGOS[t]}" alt="" aria-hidden="true" loading="lazy">` : ''}${esc(t)}</span>`).join('')}</div></div>
      <div class="sparch" aria-hidden="true">${icon(i + 2)}</div></div>`;
    [...L.children].forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
    if (focus) L.children[i].focus();
  };
  L.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show([...L.children].indexOf(b)); });
  L.addEventListener('keydown', e => {
    const cur = [...L.children].indexOf(document.activeElement); if (cur < 0) return;
    const n = STACK.length; let k;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') k = (cur + 1) % n; else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') k = (cur + n - 1) % n; else return;
    e.preventDefault(); show(k, true);
  });
  show(0);
}

function renderFinder() {
  const O = $('#finderOpts'), R = $('#finderOut');
  O.innerHTML = FINDER.map(([t], i) => `<button type="button" data-i="${i}" aria-pressed="false">${esc(t)}</button>`).join('');
  const show = i => {
    const [t, topic, text, areas, q, c] = FINDER[i];
    R.style.setProperty('--c', c);
    R.innerHTML = `<div class="o-in"><span class="spn">If you're building</span><h3>${esc(t)}</h3><p>${esc(text)}</p>
      <h4>Areas of mine that connect to it</h4><div class="chips">${areas.map((a, k) => `<span class="chip" style="--i:${k}">${esc(a)}</span>`).join('')}</div>
      <div class="first"><b>The first question I'd ask</b><br>${esc(q)}</div>
      <button class="btn primary" type="button" data-topic="${esc(topic)}">Talk about this</button></div>`;
    [...O.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  };
  O.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
  show(0);
}

function initStats() {
  const box = $('#stats');
  const data = [[SERVICES.length, 'assigned service areas'], [INTERESTS.length, 'technical interest areas'], [PROJECTS.length, 'featured projects'], [STAGES.length, 'stages in my project process']];
  box.innerHTML = data.map(([n, l]) => `<div class="stat"><b data-n="${n}">${reduce ? n : 0}</b><span>${esc(l)}</span></div>`).join('');
  if (reduce || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; io.disconnect();
    box.querySelectorAll('b').forEach(b => { const n = +b.dataset.n, t0 = performance.now(); (function f(t) { const p = Math.min(1, (t - t0) / 1300); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0); });
  }), { threshold: .4 });
  io.observe(box);
}

const STAGE_DETAIL = [
  [['Who is this for?', 'What problem does it solve?', 'What does success look like?'], ['Goals and scope notes', 'User needs', 'Open questions']],
  [['What already exists?', 'What are the constraints?', 'Which approach fits best?'], ['Reference notes', 'User flows', 'A simple plan']],
  [['Is the next step obvious?', 'Is it usable for everyone?', 'Does the look support the goal?'], ['Wireframes', 'Prototypes', 'Visual system']],
  [['What structure stays maintainable?', 'Which parts can be reused?', 'How do the pieces connect?'], ['Components', 'Integrations', 'Working builds']],
  [['Where could someone get stuck?', 'Does it work on every screen?', 'What feels off?'], ['Test notes', 'Fixes', 'Polish']],
  [['What would make it better?', 'What did I learn?', 'What comes next?'], ['Feedback notes', 'Improvement ideas', 'Next iteration']]
];

function renderApproach() {
  $('#principles').innerHTML = PRINCIPLES.map(([t, d], i) =>
    `<div data-tilt><b>${pad(i)}</b><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('');
  const steps = $('#steps'), panel = $('#flowpanel'), line = $('#flowline'), play = $('#play');
  steps.innerHTML = STAGES.map(([t], i) => `<button type="button" data-i="${i}"><b>${pad(i)}</b><span>${esc(t)}</span></button>`).join('');
  let cur = 0, timer = null;
  const select = i => {
    cur = i;
    steps.querySelectorAll('button').forEach((b, k) => {
      b.classList.toggle('done', k < i);
      if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    line.style.width = (i / 5 * 83.33) + '%';
    const [q, o] = STAGE_DETAIL[i];
    panel.innerHTML = `<div><h3>${esc(STAGES[i][0])}</h3><p>${esc(STAGES[i][1])}</p></div>
      <div><h4>Questions I ask</h4><ul>${q.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div><h4>Typical outputs</h4><ul>${o.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  };
  const stop = () => { clearInterval(timer); timer = null; play.textContent = 'Play the workflow'; };
  steps.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { stop(); select(+b.dataset.i); } });
  play.addEventListener('click', () => {
    if (timer) return stop();
    play.textContent = 'Pause'; select(0);
    timer = setInterval(() => { if (cur >= 5) return stop(); select(cur + 1); }, 1800);
  });
  select(0);
}

function renderTopics() {
  const names = ['Choose a topic', ...SERVICES.map(s => s[0]).filter(Boolean), 'Mobile & web applications', 'UI/UX design', 'General conversation'];
  $('#tp').innerHTML = names.map((n, i) => `<option value="${i ? esc(n) : ''}">${esc(n)}</option>`).join('');
}

/* ===== NAV ===== */
function initNav() {
  const burger = $('#burger'), menu = $('#menu');
  const set = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  burger.addEventListener('click', () => set(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });

  const links = [...menu.querySelectorAll('a:not(.cta)')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  // "My Approach" link also covers the process timeline inside #approach.
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(l => l.classList.remove('on'));
      const a = map.get(en.target.id); if (a) { a.classList.add('on'); a.setAttribute('aria-current', 'true'); }
      links.filter(l => l !== a).forEach(l => l.removeAttribute('aria-current'));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });

  // Service "Explore" buttons preselect the contact topic.
  document.addEventListener('click', e => {
    const b = e.target.closest('button[data-topic]'); if (!b) return;
    $('#tp').value = b.dataset.topic;
    $('#contact').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    setTimeout(() => $('#sb').focus({ preventScroll: true }), 500);
  });
}

/* ===== FORM ===== */
function initForm() {
  const form = $('#form'), status = $('#status');
  const rules = {
    fn: v => v.trim().length >= 2 || 'Enter your full name.',
    em: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email address, like name@example.com.',
    sb: v => v.trim().length >= 3 || 'Enter a subject of at least 3 characters.',
    tp: v => v !== '' || 'Choose a topic.',
    ms: v => v.trim().length >= 10 || 'Write a message of at least 10 characters.'
  };
  const check = id => {
    const el = document.getElementById(id), r = rules[id](el.value), ok = r === true;
    el.setAttribute('aria-invalid', !ok); el.setAttribute('aria-describedby', 'e-' + id);
    $('#e-' + id).textContent = ok ? '' : r; return ok;
  };
  Object.keys(rules).forEach(id => document.getElementById(id).addEventListener('blur', () => check(id)));
  form.addEventListener('submit', async e => {
    e.preventDefault(); status.className = 'status'; status.textContent = '';
    const results = Object.keys(rules).map(check);
    if (results.includes(false)) {
      status.className = 'status bad'; status.textContent = 'Please fix the highlighted fields and send again.';
      document.querySelector('[aria-invalid="true"]').focus(); return;
    }
    if (form.website.value) return; // honeypot: bots fill this hidden field
    if (!FORM_ENDPOINT) {
      status.className = 'status bad';
      status.textContent = 'Your details look good. This demo form is not connected to a sending service yet; please use LinkedIn for direct contact.';
      return;
    }
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!res.ok) throw new Error();
      form.reset(); status.className = 'status ok'; status.textContent = 'Message sent. Thank you for reaching out.';
    } catch {
      status.className = 'status bad'; status.textContent = 'The message could not be sent. Check your connection and try again.';
    }
  });
}

/* ===== CREATIVE LAYER ===== */
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine = matchMedia('(pointer:fine)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function splitWords(h) {
  let i = 0;
  const walk = n => [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) {
      const frag = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(t => {
        if (!t.trim()) { frag.append(t); return; }
        const w = document.createElement('span'), s = document.createElement('span');
        w.className = 'w1'; s.style.setProperty('--i', i++); s.textContent = t; w.append(s); frag.append(w);
      });
      c.replaceWith(frag);
    } else if (c.nodeType === 1) walk(c);
  });
  walk(h);
}
function splitHero() { splitWords($('#h1')); }

function initHeadings() {
  if (reduce || !('IntersectionObserver' in window)) return;
  const hs = [...document.querySelectorAll('.sec h2')];
  hs.forEach(h => { splitWords(h); h.classList.add('sp'); });
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('go'); io.unobserve(en.target); } }), { threshold: .3 });
  hs.forEach(h => io.observe(h));
}

function initTyped() {
  const el = $('#typed'); if (!el || reduce) return;
  const words = ['<Idea />', '<Prototype />', '<Experience />']; let w = 0, c = 0, del = false;
  (function tick() {
    const full = words[w];
    el.textContent = full.slice(0, c);
    if (!del && c === full.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; return setTimeout(tick, 300); }
    c += del ? -1 : 1; setTimeout(tick, del ? 40 : 85);
  })();
}

function initMarqueeSpeed() {
  if (reduce || !document.getAnimations) return;
  const anims = [...document.querySelectorAll('.track')].map(t => t.getAnimations()[0]).filter(Boolean);
  let last = scrollY, v = 0;
  (function loop() { const d = scrollY - last; last = scrollY; v = v * .9 + d * .12; const r = 1 + Math.min(Math.abs(v), 10) * .7; anims.forEach(a => a.playbackRate = r); requestAnimationFrame(loop); })();
}

function initRole() {
  const el = $('#role'), roles = ['UI/UX design', 'web applications', 'mobile apps', 'accessible interfaces', 'digital solutions'];
  let k = 0;
  setInterval(() => { el.classList.add('swap'); setTimeout(() => { k = (k + 1) % roles.length; el.textContent = roles[k]; el.classList.remove('swap'); }, 300); }, 2600);
}

function initMarquee() {
  const fill = (id, list) => {
    const one = list.map(t => `<span>${esc(t)}</span>`).join('');
    $(id).innerHTML = one + one;
  };
  fill('#marq1', INTERESTS.map(i => i[0]));
  fill('#marq2', PRINCIPLES.map(p => p[0]));
}

function initDemo() {
  const demo = $('#demo'), range = $('#stage'), code = $('#code');
  const S = [
    ['Wireframe', 'Structure first. Where does everything go, and what is the one main action?',
      '<!-- layout only, no colour yet -->\n<form>\n  [avatar]\n  [title]\n  [email field]\n  [password field]\n  [primary button]\n</form>'],
    ['Visual design', 'Now colour, type and spacing give the same structure a personality.',
      '.card {\n  border-radius: 16px;\n  padding: 1.6rem;\n  box-shadow: 0 30px 60px -34px;\n}\n.button { background: #17152B; color: #fff; }'],
    ['Interactive code', 'States and feedback make it feel alive: hover, focus and a clear action.',
      '<form class="card" aria-labelledby="t">\n  <h2 id="t">Welcome back</h2>\n  <label>Email <input type="email" required></label>\n  <button>Sign in</button>\n</form>\nbutton:hover { background: #5B3DF5; }\ninput:focus  { border-color: #17152B; }']
  ];
  let t;
  const set = v => {
    demo.dataset.stage = v; $('#stageName').textContent = S[v][0]; $('#stageDesc').textContent = S[v][1];
    clearTimeout(t); const lines = S[v][2].split('\n'); code.textContent = '';
    if (reduce) { code.textContent = S[v][2]; return; }
    let n = 0; (function next() { code.textContent = lines.slice(0, ++n).join('\n'); if (n < lines.length) t = setTimeout(next, 70); })();
  };
  range.addEventListener('input', () => set(+range.value)); set(0);
}

function initLab() {
  const P = $('#preview'), sw = $('#sws'), spc = $('#spc');
  const colors = [['Violet', '#5b3df5', '#ffffff'], ['Coral', '#ff6b5b', '#17152b'], ['Amber', '#f4b03e', '#17152b'], ['Teal', '#19b39a', '#17152b'], ['Sky', '#3c8dff', '#17152b']];
  const spaces = [['Compact', '1.1rem'], ['Comfy', '1.6rem'], ['Airy', '2.3rem']];
  const st = { acc: colors[0][1], on: colors[0][2], rad: 12, wt: 600, pad: '1.6rem' };
  sw.innerHTML = colors.map(([n, c, t], i) => `<button type="button" aria-label="${n}" aria-pressed="${i === 0}" data-c="${c}" data-t="${t}" style="background:${c}"></button>`).join('');
  spc.innerHTML = spaces.map(([n, v], i) => `<button type="button" aria-pressed="${i === 1}" data-v="${v}">${n}</button>`).join('');
  const paint = () => {
    P.style.setProperty('--acc', st.acc); P.style.setProperty('--on', st.on); P.style.setProperty('--rad', st.rad + 'px');
    P.style.setProperty('--wt', st.wt); P.style.setProperty('--pad', st.pad);
    $('#radO').textContent = st.rad + 'px'; $('#wtO').textContent = st.wt;
    $('#tokens').textContent = `--accent: ${st.acc};\n--radius: ${st.rad}px;\n--heading-weight: ${st.wt};\n--space: ${st.pad};`;
  };
  sw.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; sw.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); st.acc = b.dataset.c; st.on = b.dataset.t; paint(); });
  spc.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; spc.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); st.pad = b.dataset.v; paint(); });
  $('#rad').addEventListener('input', e => { st.rad = +e.target.value; paint(); });
  $('#wt').addEventListener('input', e => { st.wt = +e.target.value; paint(); });
  paint();
}

function initScrub() {
  const h = $('#scrub'); h.innerHTML = h.textContent.split(' ').map(w => `<span class="sw">${esc(w)}</span> `).join('');
  const words = h.querySelectorAll('.sw');
  return () => { const r = h.getBoundingClientRect(); const p = clamp((innerHeight * .9 - r.top) / (innerHeight * .5), 0, 1); const n = Math.round(p * words.length); words.forEach((w, i) => w.classList.toggle('lit', i < n)); };
}

function initReveal() {
  const sel = '.sec .label, .sec .intro, .highlights li, .demo>*, .card, .proj, .principles div, .sub, .flow, .stackpanel, .layers, .finderbox>*, .stat, .tl li, .faq details, .controls, .preview, .statement p, form, .connect, .socials, .filters';
  const els = document.querySelectorAll(sel);
  if (reduce || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .1 });
  els.forEach(el => { el.classList.add('rv'); el.style.setProperty('--d', Math.min([...el.parentNode.children].indexOf(el), 7) * .07 + 's'); io.observe(el); });
}

function initPointer() {
  if (reduce || !fine) return;
  const art = $('#art');
  document.addEventListener('pointermove', e => {
    const ar = art.getBoundingClientRect();
    if (e.clientY > ar.bottom + 200 || e.clientY < ar.top - 200) return;
    const dx = (e.clientX - (ar.left + ar.width / 2)) / ar.width, dy = (e.clientY - (ar.top + ar.height / 2)) / ar.height;
    art.querySelectorAll('[data-d]').forEach(el => el.style.translate = `${dx * el.dataset.d}px ${dy * el.dataset.d}px`);
  });
}

renderServices(); renderInterests(); renderProjects(); renderTech(); renderFinder(); renderApproach(); renderTopics(); initStats();
splitHero(); initHeadings(); initTyped(); initMarqueeSpeed(); initMarquee(); initDemo(); initLab(); initNav(); initForm(); initReveal(); initPointer();
if (!reduce) initRole();
const scrubFn = initScrub();
const bar = $('#progress'); let ticking = false;
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  const st = $('#statement').getBoundingClientRect(); $('#statement').style.setProperty('--p', clamp((innerHeight - st.top) / (innerHeight * .9), 0, 1));
  if (!reduce) scrubFn(); else document.querySelectorAll('.sw').forEach(w => w.classList.add('lit'));
  ticking = false;
};
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
$('#year').textContent = new Date().getFullYear();

/* ===== SPOTLIGHT HOVER ===== */
document.addEventListener('pointermove', e => {
  const t = e.target.closest && e.target.closest('.card,.proj,.highlights li,.principles div,.tl li'); if (!t) return;
  const r = t.getBoundingClientRect(); t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px');
});
