import '@fontsource-variable/syne';
import '@fontsource-variable/dm-sans';
import '@fontsource/instrument-serif/400-italic.css';
import './style.css';
import './extras.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { profile, projects, skills, journey } from './data.js';
import { createHeroScene } from './scene.js';
import { createSkillsUniverse } from './skills.js';

gsap.registerPlugin(ScrollTrigger);

const padNumber = (value) => String(value).padStart(2, '0');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- Profile details ---------- */
function hydrateProfile() {
  document.querySelectorAll('[data-profile]').forEach((element) => {
    const value = profile[element.dataset.profile];
    if (typeof value === 'string') element.textContent = value;
  });

  document.querySelectorAll('[data-profile-link]').forEach((element) => {
    element.href = `mailto:${profile.email}`;
  });

  document.title = `${profile.name} — ${profile.title}`;

  const yearElement = document.getElementById('current-year');
  if (yearElement) yearElement.textContent = String(new Date().getFullYear());

  const socialsList = document.getElementById('footer-socials');
  if (socialsList) {
    socialsList.innerHTML = profile.socials
      .map(
        (social) => `
          <li>
            <a href="${social.url}" target="_blank" rel="noopener noreferrer">
              ${social.label}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
          </li>`,
      )
      .join('');
  }

  const aboutAvatar = document.querySelector('.about-avatar');
  if (aboutAvatar) {
    const initials = profile.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join('');
    aboutAvatar.textContent = initials;
  }
}

/* ---------- Projects ---------- */
function renderProjects() {
  const grid = document.getElementById('project-grid');
  if (!grid) return;

  grid.innerHTML = projects
    .map((project, index) => {
      const wide = index >= 2 ? ' project-card--wide' : '';
      return `
        <article class="project-card${wide}" data-reveal data-project-card="${project.id}" style="--reveal-delay: ${index === 1 ? 0.1 : 0}s">
          <button
            class="project-hit"
            type="button"
            data-project-index="${index}"
            aria-haspopup="dialog"
            aria-label="Open case study: ${project.title}"
          >
            <span class="project-visual">
              <img
                src="${project.image}"
                alt="${project.imageAlt}"
                width="1392"
                height="752"
                loading="lazy"
                decoding="async"
              />
              <span class="project-glare" aria-hidden="true"></span>
              <span class="project-shade" aria-hidden="true"></span>
              <span class="project-badge" aria-hidden="true">${padNumber(index + 1)} <small>/ ${padNumber(projects.length)}</small></span>
              <span class="project-year" aria-hidden="true">${project.year}</span>
              <span class="project-open-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </span>
            </span>
            <span class="project-info">
              <span class="project-meta">${project.category}</span>
              <span class="project-title">${project.title}<span class="project-arrow" aria-hidden="true">↗</span></span>
              <span class="project-desc">${project.description}</span>
              <span class="project-tags">
                ${project.tags.map((tag) => `<span>${tag}</span>`).join('')}
              </span>
            </span>
          </button>
        </article>`;
    })
    .join('');
}

/* ---------- Card tilt and glare ---------- */
function initCardTilt() {
  if (reducedMotion || !finePointer) return;
  const grid = document.getElementById('project-grid');
  if (!grid) return;

  grid.querySelectorAll('.project-card').forEach((card) => {
    const visual = card.querySelector('.project-visual');

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      if (visual) {
        visual.style.setProperty('--ry', `${((x - 0.5) * 7).toFixed(2)}deg`);
        visual.style.setProperty('--rx', `${((0.5 - y) * 7).toFixed(2)}deg`);
      }
    });

    card.addEventListener('pointerleave', () => {
      if (visual) {
        visual.style.setProperty('--ry', '0deg');
        visual.style.setProperty('--rx', '0deg');
      }
    });
  });
}

/* ---------- Journey timeline ---------- */
function renderJourney() {
  const list = document.getElementById('journey-list');
  if (!list) return;

  list.innerHTML = journey
    .map(
      (item, index) => `
        <li class="timeline-item" data-reveal style="--reveal-delay: ${Math.min(index * 0.05, 0.2)}s">
          <span class="timeline-dot" aria-hidden="true"></span>
          <article class="timeline-card">
            <div class="timeline-meta">
              <span class="timeline-year">${item.year}</span>
              <span class="timeline-kind">${item.kind}</span>
            </div>
            <h3 class="timeline-title">${item.title}</h3>
            <p class="timeline-text">${item.text}</p>
            <ul class="timeline-tags" aria-label="Tools">
              ${item.tags.map((tag) => `<li>${tag}</li>`).join('')}
            </ul>
          </article>
        </li>`,
    )
    .join('');
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');

  if (reducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
  );

  items.forEach((item) => observer.observe(item));
}

/* ---------- Header and scroll progress ---------- */
function initScrollUi() {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');
  if (!header || !progress) return;

  let ticking = false;

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollRange = document.documentElement.scrollHeight - window.innerHeight;

    header.classList.toggle('is-scrolled', scrollTop > 24);
    progress.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / Math.max(1, scrollRange)))})`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  window.addEventListener('resize', update, { passive: true });
  update();
}

/* ---------- GSAP scroll motion ---------- */
function initMotion() {
  if (reducedMotion) return;

  // Hero copy drifts up a little as the page scrolls past the hero.
  const heroCopy = document.querySelector('.hero-copy');
  if (heroCopy) {
    gsap.to(heroCopy, {
      yPercent: -9,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  // The timeline line fills as the list passes through the viewport.
  const timeline = document.getElementById('timeline');
  const timelineProgress = document.getElementById('timeline-progress');
  if (timeline && timelineProgress) {
    gsap.fromTo(
      timelineProgress,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: timeline, start: 'top 72%', end: 'bottom 72%', scrub: 0.4 },
      },
    );
  }

  // Magnetic buttons on fine pointers.
  if (finePointer) {
    document.querySelectorAll('.btn, .contact-button').forEach((button) => {
      button.addEventListener('pointermove', (event) => {
        const rect = button.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        gsap.to(button, { x: dx * 0.16, y: dy * 0.22, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
      });
      button.addEventListener('pointerleave', () => {
        gsap.to(button, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' });
      });
    });
  }

  // Refresh once fonts and images settle, so trigger positions are correct.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---------- Project dialog ---------- */
function initProjectDialog() {
  const dialog = document.getElementById('project-dialog');
  if (!dialog) return;

  const dialogScroll = dialog.querySelector('.dialog-scroll');
  const closeButton = document.getElementById('dialog-close');
  const counter = document.getElementById('dialog-counter');
  const image = document.getElementById('dialog-image');
  const category = document.getElementById('dialog-category');
  const title = document.getElementById('dialog-title');
  const summary = document.getElementById('dialog-summary');
  const challenge = document.getElementById('dialog-challenge');
  const approach = document.getElementById('dialog-approach');
  const outcome = document.getElementById('dialog-outcome');
  const metrics = document.getElementById('dialog-metrics');
  const tags = document.getElementById('dialog-tags');
  const role = document.getElementById('dialog-role');
  const team = document.getElementById('dialog-team');
  const links = document.getElementById('dialog-links');
  const arch = document.getElementById('dialog-arch');
  const contribution = document.getElementById('dialog-contribution');
  const features = document.getElementById('dialog-features');
  const challenges = document.getElementById('dialog-challenges');
  const results = document.getElementById('dialog-results-list');

  const listHtml = (items) => (items || []).map((item) => `<li>${item}</li>`).join('');

  const closeDialog = () => {
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      document.documentElement.classList.remove('dialog-open');
    }
  };

  const openDialog = (index) => {
    const project = projects[index];
    if (!project) return;

    counter.innerHTML = `<strong>${padNumber(index + 1)}</strong> / ${padNumber(projects.length)}`;
    image.src = project.image;
    image.alt = project.imageAlt;
    category.textContent = `${project.category} · ${project.year}`;
    title.textContent = project.title;
    summary.textContent = project.summary;
    challenge.textContent = project.challenge;
    approach.textContent = project.approach;
    outcome.textContent = project.outcome;
    if (role) role.textContent = project.role || 'Full-stack developer';
    if (team) team.textContent = project.team || 'Solo project';

    if (links) {
      const github = project.github
        ? `<a class="dialog-link dialog-link--primary" href="${project.github}" target="_blank" rel="noopener noreferrer">View on GitHub
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
           </a>`
        : '';
      const demo = project.demo
        ? `<a class="dialog-link" href="${project.demo}" target="_blank" rel="noopener noreferrer">Open live demo
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
           </a>`
        : `<span class="dialog-link dialog-link--none">No public live demo yet</span>`;
      links.innerHTML = github + demo;
    }

    if (arch) {
      arch.innerHTML = (project.architecture || [])
        .map(
          (step, i) => `
            <li class="arch-step" style="--i:${i}">
              <span class="arch-index">${padNumber(i + 1)}</span>
              <span class="arch-body">
                <span class="arch-layer">${step.layer}</span>
                <strong class="arch-tech">${step.tech}</strong>
                <span class="arch-detail">${step.detail}</span>
              </span>
            </li>`,
        )
        .join('');
    }

    if (contribution) contribution.innerHTML = listHtml(project.contribution);
    if (features) features.innerHTML = listHtml(project.features);
    if (challenges) challenges.innerHTML = listHtml(project.challenges);
    if (results) results.innerHTML = listHtml(project.results);

    metrics.innerHTML = project.metrics
      .map(
        (metric) => `
          <div class="dialog-result">
            <span class="result-value">${metric.value}</span>
            <span class="result-label">${metric.label}</span>
          </div>`,
      )
      .join('');
    tags.innerHTML = project.tags.map((tag) => `<span class="dialog-tag">${tag}</span>`).join('');

    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }

    document.documentElement.classList.add('dialog-open');
    if (dialogScroll) dialogScroll.scrollTop = 0;

    // Light stagger on the architecture steps.
    if (!reducedMotion && arch && arch.querySelectorAll) {
      gsap.fromTo(
        arch.querySelectorAll('.arch-step'),
        { opacity: 0, x: -14 },
        { opacity: 1, x: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out', delay: 0.1, clearProps: 'transform' },
      );
    }
  };

  // Any element with data-project-id can open a case study (cards, skill links).
  document.addEventListener('click', (event) => {
    const card = event.target.closest('.project-hit');
    if (card) {
      openDialog(Number(card.dataset.projectIndex));
      return;
    }
    const link = event.target.closest('[data-project-id]');
    if (link) {
      const index = projects.findIndex((project) => project.id === link.dataset.projectId);
      if (index >= 0) openDialog(index);
    }
  });

  closeButton?.addEventListener('click', closeDialog);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dialog.open) {
      event.preventDefault();
      closeDialog();
    }
  });

  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('dialog-open');
  });
}

/* ---------- Skills universe ---------- */
function initSkills() {
  const stage = document.getElementById('skills-stage');
  const canvas = document.getElementById('skills-canvas');
  const tabs = document.getElementById('skills-tabs');
  const tooltip = document.getElementById('skills-tooltip');
  const panelEmpty = document.getElementById('skills-panel-empty');
  const panelBody = document.getElementById('skills-panel-body');
  const panelKicker = document.getElementById('skills-panel-kicker');
  const panelTitle = document.getElementById('skills-panel-title');
  const panelDesc = document.getElementById('skills-panel-desc');
  const panelTools = document.getElementById('skills-tools');
  const panelRelated = document.getElementById('skills-related');
  if (!stage || !canvas || !tabs) return;

  tabs.innerHTML = skills
    .map(
      (skill, index) => `
        <button class="skills-tab" type="button" data-skill-index="${index}" aria-pressed="false">
          <span class="skills-tab-dot" style="--accent: ${skill.color}" aria-hidden="true"></span>
          ${skill.name}
        </button>`,
    )
    .join('');

  let universe = null;

  function updateTabs(activeIndex) {
    tabs.querySelectorAll('.skills-tab').forEach((tab) => {
      tab.setAttribute('aria-pressed', String(Number(tab.dataset.skillIndex) === activeIndex));
    });
  }

  function showPanel(index) {
    updateTabs(index);
    if (index === null || index === undefined || !skills[index]) {
      if (panelBody) panelBody.hidden = true;
      if (panelEmpty) panelEmpty.hidden = false;
      return;
    }

    const skill = skills[index];
    if (panelEmpty) panelEmpty.hidden = true;
    if (panelBody) panelBody.hidden = false;
    if (panelKicker) panelKicker.textContent = `${padNumber(index + 1)} / ${skill.short}`;
    if (panelTitle) {
      panelTitle.textContent = skill.name;
      panelTitle.style.setProperty('--accent', skill.color);
    }
    if (panelDesc) panelDesc.textContent = skill.description;
    if (panelTools) {
      panelTools.innerHTML = skill.tools
        .map((tool) => `<li><strong>${tool.name}</strong><span>${tool.note}</span></li>`)
        .join('');
    }
    if (panelRelated) {
      const related = (skill.related || [])
        .map((id) => projects.find((project) => project.id === id))
        .filter(Boolean);
      panelRelated.innerHTML = related.length
        ? `<span class="skills-related-label">Used in</span>${related
            .map(
              (project) =>
                `<button class="skills-project" type="button" data-project-id="${project.id}">${project.title} <span aria-hidden="true">↗</span></button>`,
            )
            .join('')}`
        : '';
    }
  }

  function onSelect(index) {
    showPanel(index);
  }

  tabs.addEventListener('click', (event) => {
    const tab = event.target.closest('.skills-tab');
    if (!tab) return;
    const index = Number(tab.dataset.skillIndex);
    if (universe) universe.selectByIndex(index);
    else showPanel(index);
  });

  try {
    universe = createSkillsUniverse(stage, skills, {
      onHover(index, clientX, clientY) {
        if (!tooltip) return;
        if (index === null || index === undefined || !skills[index]) {
          tooltip.hidden = true;
          return;
        }
        const rect = stage.getBoundingClientRect();
        const x = Math.min(Math.max(clientX - rect.left + 16, 12), rect.width - 170);
        const y = Math.min(Math.max(clientY - rect.top - 44, 12), rect.height - 60);
        tooltip.hidden = false;
        tooltip.style.transform = `translate(${x}px, ${y}px)`;
        tooltip.innerHTML = `<strong>${skills[index].name}</strong><span>${skills[index].short}</span>`;
      },
      onSelect,
    });
  } catch (error) {
    console.warn('Skills universe unavailable, showing the text list.', error);
    stage.closest('.skills-stage-wrap')?.classList.add('no-webgl');
    showPanel(0);
  }
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/g.s.s.chaithanya@gmail.com';
  const submit = document.getElementById('contact-submit');
  const submitLabel = submit?.querySelector('.contact-submit-label');
  const status = document.getElementById('contact-status');

  const fields = {
    name: {
      input: document.getElementById('cf-name'),
      error: document.getElementById('cf-name-error'),
      validate(value) {
        if (!value.trim()) return 'Please enter your name.';
        if (value.trim().length < 2) return 'Your name needs at least 2 letters.';
        return '';
      },
    },
    email: {
      input: document.getElementById('cf-email'),
      error: document.getElementById('cf-email-error'),
      validate(value) {
        if (!value.trim()) return 'Please enter your email.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) return 'Please enter a valid email, like name@example.com.';
        return '';
      },
    },
    message: {
      input: document.getElementById('cf-message'),
      error: document.getElementById('cf-message-error'),
      validate(value) {
        if (!value.trim()) return 'Please write a message.';
        if (value.trim().length < 10) return 'Your message needs at least 10 characters.';
        return '';
      },
    },
  };

  function setFieldError(field, message) {
    if (!field.input) return;
    field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
    field.input.closest('.field')?.classList.toggle('has-error', Boolean(message));
    if (field.error) field.error.textContent = message;
  }

  function validateField(field) {
    if (!field.input) return true;
    const message = field.validate(field.input.value);
    setFieldError(field, message);
    return !message;
  }

  Object.values(fields).forEach((field) => {
    field.input?.addEventListener('blur', () => {
      if (field.input.value.trim()) validateField(field);
    });
    field.input?.addEventListener('input', () => {
      if (field.input.getAttribute('aria-invalid') === 'true') validateField(field);
    });
  });

  function setStatus(message, state) {
    if (!status) return;
    status.className = `form-status${state ? ` is-${state}` : ''}`;
    status.innerHTML = message;
  }

  function setSending(sending) {
    if (submit) submit.disabled = sending;
    if (submitLabel) submitLabel.textContent = sending ? 'Sending…' : 'Send message';
    form.classList.toggle('is-sending', sending);
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (form.classList.contains('is-sending')) return;

    const honey = form.querySelector('[name="_honey"]');
    if (honey && honey.value) return;

    let firstInvalid = null;
    Object.values(fields).forEach((field) => {
      const ok = validateField(field);
      if (!ok && !firstInvalid) firstInvalid = field.input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      setStatus('Please fix the fields marked above.', 'error');
      return;
    }

    const subjectFallback = 'Portfolio message';
    const subjectFromName = fields.name.input.value.trim()
      ? `Portfolio message from ${fields.name.input.value.trim()}`
      : subjectFallback;
    const payload = {
      name: fields.name.input.value.trim(),
      email: fields.email.input.value.trim(),
      message: fields.message.input.value.trim(),
      _subject: subjectFromName,
      _template: 'table',
      _captcha: 'false',
    };

    setSending(true);
    setStatus('Sending your message…', 'sending');

    const mailtoLink = `<a href="mailto:${profile.email}?subject=${encodeURIComponent(subjectFromName)}&body=${encodeURIComponent(payload.message)}">Send it by email instead</a>`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 65000);

    try {


      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      let data = null;
      try {

        data = await response.json();
      } catch {
        data = null;
      }

      const ok = response.ok && data && (data.success === true || data.success === 'true');

      if (!ok) {
        const serviceMessage = String(data?.message || '').trim();

        if (/activat/i.test(serviceMessage)) {
          setStatus(
            `This form is not active yet. FormSubmit sent an activation link to my inbox. For now, ${mailtoLink}.`,
            'error',
          );
          return;
        }
        const detail = serviceMessage
          ? `Service message: ${serviceMessage}. Status: ${response.status}. Body: ${response.statusText || 'OK'}.`
          : `Status: ${response.status}. Body: ${response.statusText || 'OK'}.`;
        console.warn('Contact form service error:', detail, '| endpoint:', FORM_ENDPOINT);
        throw new Error(detail);

      }

      form.reset();
      Object.values(fields).forEach((field) => {
        field.input?.setAttribute('aria-invalid', 'false');
      });
      setStatus('Message sent. Thank you! I will reply to your email soon.', 'success');
    } catch (error) {
      console.warn('Contact form failed:', error);
      const reason = error?.name === 'AbortError' ? 'The form service did not answer in time.' : 'The form service could not be reached.';
      const hint = error?.message ? `${error.message}` : '';
      setStatus(
        `The message did not send. ${reason}${hint ? ' Reason: ' + hint : ''} Please try again. If the form is not active yet, FormSubmit may have sent an activation link to my inbox. ${mailtoLink}.`,
        'error',
      );
    } finally {
      clearTimeout(timeout);
      setSending(false);
    }
  });
}

/* ---------- Copy email ---------- */
function initCopyEmail() {
  const button = document.getElementById('copy-email');
  if (!button) return;
  const label = button.querySelector('span');
  let resetTimer;

  async function copyText(text) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to the legacy method.
      }
    }

    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    area.remove();
    return copied;
  }

  button.addEventListener('click', async () => {
    const copied = await copyText(profile.email);
    button.classList.toggle('is-copied', copied);
    label.textContent = copied ? 'Copied!' : 'Copy failed';
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      button.classList.remove('is-copied');
      label.textContent = 'Copy email';
    }, 2200);
  });
}

/* ---------- 3D hero ---------- */
function initHeroScene() {
  const canvas = document.getElementById('hero-canvas');
  const stage = document.getElementById('stage');
  if (!canvas || !stage) return;

  try {
    createHeroScene(canvas, stage);
  } catch (error) {
    console.warn('3D scene unavailable, showing the fallback artwork.', error);
    stage.classList.add('no-webgl');
  }
}

hydrateProfile();
renderProjects();
renderJourney();
initReveal();
initCardTilt();
initScrollUi();
initMotion();
initProjectDialog();
initSkills();
initContactForm();
initCopyEmail();
initHeroScene();
