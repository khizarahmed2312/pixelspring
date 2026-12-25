(() => {
  "use strict";

  const WHATSAPP_NUMBER = "923000000000"; // Replace with your PixelSpring WhatsApp Business number (country code + number, no + or spaces)

  /* ------------------------------------------------------------------------
     1. Sticky header subtle border on scroll
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     2. Accessible mobile navigation drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const closeMenu = () => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    mobileDrawer.hidden = true;
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      menuToggle.setAttribute(
        "aria-label",
        isExpanded ? "Open navigation menu" : "Close navigation menu"
      );
      mobileDrawer.hidden = isExpanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileDrawer.hidden) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Hero interactive "Find Your Starting Point" Audit Selector
     ------------------------------------------------------------------------ */
  const goalData = {
    leads: {
      label: "Get Leads",
      heading: "Ads + SEO + Landing Page",
      pill: "Best for service & B2B brands",
      items: [
        "Meta & Google Ads funnel + conversion tracking",
        "Technical SEO audit & high-intent keyword plan",
        "Fast landing page built to capture inquiries"
      ]
    },
    socials: {
      label: "Grow Socials",
      heading: "Social Media + Graphics + AI",
      pill: "Pairs with our Gold Package",
      items: [
        "12 static posts, 4 reels & 4 stories monthly",
        "WhatsApp Business & Meta Tools integration",
        "Consistent brand visuals & monthly reporting"
      ]
    },
    launch: {
      label: "Launch Online",
      heading: "Website / Shopify + Brand Kit",
      pill: "Best for new brands & stores",
      items: [
        "Custom responsive website or Shopify store",
        "Brand graphics, product setup & speed tuning",
        "On-page SEO & analytics ready from day one"
      ]
    }
  };

  let activeGoalKey = "leads";
  const tabs = document.querySelectorAll(".channel-tab");
  const auditPanel = document.getElementById("panel-audit");
  const auditPrimary = document.getElementById("audit-primary");
  const auditHeading = document.getElementById("audit-heading");
  const auditPill = document.getElementById("audit-pill");
  const auditChecklist = document.getElementById("audit-checklist");
  const auditCta = document.getElementById("audit-cta");

  const replayUpdate = (el) => {
    if (!el) return;
    el.classList.remove("is-updating");
    void el.offsetWidth;
    el.classList.add("is-updating");
    el.addEventListener(
      "animationend",
      () => el.classList.remove("is-updating"),
      { once: true }
    );
  };

  if (tabs.length && auditHeading && auditChecklist) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.goal;
        const data = goalData[key];
        if (!data) return;

        activeGoalKey = key;
        tabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });

        if (auditPanel && tab.id) {
          auditPanel.setAttribute("aria-labelledby", tab.id);
        }

        auditHeading.textContent = data.heading;
        auditPill.textContent = data.pill;
        auditChecklist.innerHTML = "";
        data.items.forEach((text) => {
          const li = document.createElement("li");
          li.textContent = text;
          auditChecklist.appendChild(li);
        });

        replayUpdate(auditPrimary);
        replayUpdate(auditChecklist);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3b. Audit CTA pre-fill for Contact form
     ------------------------------------------------------------------------ */
  let lastPrefill = "";
  const messageInput = document.getElementById("message");
  const nameInput = document.getElementById("name");

  if (auditCta) {
    auditCta.addEventListener("click", () => {
      const data = goalData[activeGoalKey];
      if (!data || !messageInput) return;
      const prefill = `Hi PixelSpring, I'd like a free brand audit focused on: ${data.label} (${data.heading}).`;
      if (!messageInput.value.trim() || messageInput.value === lastPrefill) {
        messageInput.value = prefill;
        lastPrefill = prefill;
      }
      if (form && formSuccess) {
        form.hidden = false;
        formSuccess.hidden = true;
      }
      setTimeout(() => {
        if (nameInput && document.activeElement === document.body) {
          nameInput.focus();
        }
      }, 300);
    });
  }

  /* ------------------------------------------------------------------------
     4. Services category filter
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const servicesGrid = document.getElementById("services-grid");
  const serviceCards = document.querySelectorAll(".service-card");
  const filterStatus = document.getElementById("filter-status");
  const totalServices = serviceCards.length;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });

      let visibleCount = 0;
      serviceCards.forEach((card) => {
        const categories = (card.dataset.categories || "").split(/\s+/);
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !match);
        if (match) visibleCount += 1;
      });

      if (servicesGrid) {
        servicesGrid.classList.toggle("is-two-col", visibleCount === 2);
      }

      if (filterStatus) {
        filterStatus.textContent = `Showing ${visibleCount} of ${totalServices} services`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Accessible Service Detail modal (<dialog>)
     ------------------------------------------------------------------------ */
  const servicesData = {
    "digital-marketing": {
      title: "Digital Marketing",
      tags: ["Growth & Ads"],
      summary:
        "Full-funnel paid advertising, campaign strategy, conversion tracking, and performance optimization built to generate qualified leads and sales.",
      metrics: [
        { label: "Turnaround", value: "14 Days" },
        { label: "Best For", value: "Scaling Brands" },
        { label: "Primary Focus", value: "Leads & Revenue" }
      ],
      included: [
        "Meta, Google Search, YouTube & TikTok campaign management",
        "Pixel, GA4 & server-side conversion tracking QA",
        "Audience targeting, retargeting funnels & budget pacing",
        "Weekly ad copywriting, testing & optimization"
      ],
      delivery:
        "We kick off with a tracking and offer audit, launch structured test campaigns inside 14 days, and share a concise Loom performance memo every Friday with clear next actions."
    },
    seo: {
      title: "SEO",
      tags: ["Growth & Ads"],
      summary:
        "Technical audits, Core Web Vitals, on-page optimization, schema markup, and buyer-intent content to grow organic search traffic.",
      metrics: [
        { label: "Turnaround", value: "30–60 Days" },
        { label: "Best For", value: "Inbound Growth" },
        { label: "Primary Focus", value: "Organic Traffic" }
      ],
      included: [
        "Technical crawlability, indexing & Core Web Vitals fixes",
        "On-page titles, meta descriptions & internal linking",
        "Structured JSON-LD schema markup setup",
        "Keyword clustering & high-intent content briefs"
      ],
      delivery:
        "First we fix foundational technical blockers and speed issues, then roll out monthly keyword-mapped pages and ongoing rank tracking focused on revenue-driving searches."
    },
    "social-media": {
      title: "Social Media Management",
      tags: ["Growth & Ads"],
      summary:
        "Content calendars, reels & post publishing, community engagement, and growth tracking across Instagram, TikTok, LinkedIn, and Facebook.",
      metrics: [
        { label: "Turnaround", value: "7 Days" },
        { label: "Best For", value: "Brand Presence" },
        { label: "Primary Focus", value: "Reach & Trust" }
      ],
      included: [
        "Silver: Facebook & Instagram, 8 Static Posts & 2 Reels",
        "Gold (Most Popular): 12 Static Posts, 4 Reels, 4 Stories & Meta Ads",
        "Platinum: 5 platforms, 15 Static Posts, 6 Reels & 8 Stories",
        "WhatsApp Business, community management & monthly reports"
      ],
      delivery:
        "Choose Silver for consistent presence, Gold for content + Meta Ads & WhatsApp Business, or Platinum for full multi-platform growth (Facebook, Instagram, LinkedIn, TikTok & YouTube) with strategy planning and community management."
    },
    "web-design": {
      title: "Website Design & Development",
      tags: ["Web & Ecommerce"],
      summary:
        "Fast, responsive, SEO-ready websites and high-converting landing pages tailored to your brand identity.",
      metrics: [
        { label: "Turnaround", value: "2–4 Weeks" },
        { label: "Best For", value: "Launches & Rebrands" },
        { label: "Primary Focus", value: "Speed & CVR" }
      ],
      included: [
        "Custom mobile-first UI/UX design matching your brand",
        "Clean semantic HTML/CSS/JS or Webflow build",
        "Technical SEO metadata, sitemap & accessibility QA",
        "Contact forms, analytics & conversion event tracking"
      ],
      delivery:
        "From wireframe and visual direction to launch QA, we build responsive sites engineered for sub-second load speeds and tested across desktop and mobile viewports."
    },
    "ai-content": {
      title: "AI Content Creation",
      tags: ["Creative & AI"],
      summary:
        "Human-directed AI workflows for ad copy, blog articles, short-form scripts, and campaign visuals produced at startup speed.",
      metrics: [
        { label: "Turnaround", value: "48–72 Hrs" },
        { label: "Best For", value: "Content Velocity" },
        { label: "Primary Focus", value: "On-Brand Scale" }
      ],
      included: [
        "Brand-voice prompt systems for consistent copy",
        "Ad headline/copy variants & short-form video scripts",
        "SEO-structured blog drafts edited by humans",
        "Concept visuals & campaign creative variations"
      ],
      delivery:
        "Every AI draft is guided by real marketing strategy and carefully edited by our team for accuracy, tone, and clarity—so you get faster output without generic robotic content."
    },
    shopify: {
      title: "Shopify Store Creation & Management",
      tags: ["Web & Ecommerce"],
      summary:
        "End-to-end Shopify store setup, custom theme styling, product uploads, app integrations, speed tuning, and ongoing store operations.",
      metrics: [
        { label: "Turnaround", value: "2–3 Weeks" },
        { label: "Best For", value: "D2C & Retail" },
        { label: "Primary Focus", value: "Store Conversion" }
      ],
      included: [
        "Store setup, navigation, collections & product uploads",
        "Custom theme styling aligned to your brand colors",
        "Payments, shipping, reviews & email app integrations",
        "Ongoing product updates, promo banners & speed checks"
      ],
      delivery:
        "We launch a clean, mobile-optimized storefront ready to accept orders and handle day-to-day updates, seasonal drops, and checkout optimization as your catalog grows."
    },
    graphics: {
      title: "Graphics Designing",
      tags: ["Creative & AI"],
      summary:
        "Brand identities, social media creatives, ad banners, pitch decks, and packaging graphics with cohesive visual craft.",
      metrics: [
        { label: "Turnaround", value: "2–5 Days" },
        { label: "Best For", value: "Visual Identity" },
        { label: "Primary Focus", value: "Brand Consistency" }
      ],
      included: [
        "Logo polish, color palettes & mini brand style guides",
        "Social media templates, carousels & story kits",
        "Paid ad banners sized for Meta, Google & LinkedIn",
        "Pitch decks, flyers & packaging graphic layouts"
      ],
      delivery:
        "All graphics are delivered in clean, ready-to-publish formats alongside organized editable source files so your team can reuse templates easily."
    }
  };

  const dialog = document.getElementById("service-dialog");
  const dialogClose = document.getElementById("dialog-close");
  const dialogCloseBottom = document.getElementById("dialog-close-bottom");
  const dialogCta = document.getElementById("dialog-cta");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogTags = document.getElementById("dialog-tags");
  const dialogSummary = document.getElementById("dialog-summary");
  const dialogMetrics = document.getElementById("dialog-metrics");
  const dialogIncluded = document.getElementById("dialog-included");
  const dialogDelivery = document.getElementById("dialog-delivery");

  let lastTrigger = null;

  const openService = (id, triggerEl) => {
    const item = servicesData[id];
    if (!item || !dialog) return;

    lastTrigger = triggerEl || null;
    dialogTitle.textContent = item.title;
    dialogSummary.textContent = item.summary;
    dialogDelivery.textContent = item.delivery;

    dialogTags.innerHTML = "";
    item.tags.forEach((tagText) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tagText;
      dialogTags.appendChild(span);
    });

    dialogMetrics.innerHTML = "";
    item.metrics.forEach((metric) => {
      const wrap = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = metric.label;
      const dd = document.createElement("dd");
      dd.textContent = metric.value;
      wrap.append(dt, dd);
      dialogMetrics.appendChild(wrap);
    });

    dialogIncluded.innerHTML = "";
    item.included.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      dialogIncluded.appendChild(li);
    });

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    dialogClose.focus();
  };

  const closeService = () => {
    if (!dialog) return;
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  document.querySelectorAll(".service-open").forEach((btn) => {
    btn.addEventListener("click", () => openService(btn.dataset.service, btn));
  });

  if (dialogClose) dialogClose.addEventListener("click", closeService);
  if (dialogCloseBottom) dialogCloseBottom.addEventListener("click", closeService);
  if (dialogCta) dialogCta.addEventListener("click", closeService);

  if (dialog) {
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) closeService();
    });
    dialog.addEventListener("cancel", () => {
      if (lastTrigger) {
        setTimeout(() => {
          if (lastTrigger) lastTrigger.focus();
          lastTrigger = null;
        }, 0);
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Package CTA → WhatsApp Business DM redirect
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".package-select").forEach((link) => {
    const dmText =
      link.dataset.waText ||
      `Hi PixelSpring! I'd like to choose the ${link.dataset.package || "package"}. Please share details and next steps.`;
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dmText)}`;
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  /* ------------------------------------------------------------------------
     7. Contact form client-side validation & confirmation
     ------------------------------------------------------------------------ */
  const form = document.getElementById("contact-form");
  const formSuccess = document.getElementById("form-success");
  const formSuccessText = document.getElementById("form-success-text");
  const resetFormBtn = document.getElementById("reset-form-btn");

  const setFieldError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (!input || !errorEl) return true;
    input.classList.toggle("is-invalid", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
    errorEl.textContent = message;
    return !message;
  };

  if (form && formSuccess) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameVal = form.name.value.trim();
      const emailVal = form.email.value.trim();
      const phoneVal = form.phone.value.trim();
      const messageVal = form.message.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneDigits = phoneVal.replace(/\D/g, "");

      const okName = setFieldError(
        "name",
        "error-name",
        nameVal.length >= 2 ? "" : "Please enter your name."
      );
      const okEmail = setFieldError(
        "email",
        "error-email",
        emailPattern.test(emailVal) ? "" : "Please enter a valid work email address."
      );
      const okPhone = setFieldError(
        "phone",
        "error-phone",
        phoneDigits.length >= 7 ? "" : "Please enter a valid phone number."
      );
      const okMsg = setFieldError(
        "message",
        "error-message",
        messageVal.length >= 10
          ? ""
          : "Share a brief note (at least 10 characters) about your goals."
      );

      if (!okName || !okEmail || !okPhone || !okMsg) {
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      formSuccessText.textContent = `Thanks, ${nameVal}. We received your inquiry and will reach out to ${emailVal} or ${phoneVal} within one business day.`;
      form.hidden = true;
      formSuccess.hidden = false;
      if (resetFormBtn) resetFormBtn.focus();
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener("click", () => {
        form.reset();
        form.hidden = false;
        formSuccess.hidden = true;
        document.getElementById("name")?.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Subtle IntersectionObserver reveal (respects reduced motion)
     ------------------------------------------------------------------------ */
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced && "IntersectionObserver" in window) {
    const groups = [
      document.querySelectorAll(".service-card"),
      document.querySelectorAll(".package-card"),
      document.querySelectorAll(".process-step"),
      document.querySelectorAll(".stat-item")
    ];

    const targets = [];
    groups.forEach((nodeList) => {
      nodeList.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          return;
        }
        el.style.setProperty("--reveal-delay", `${(index % 3) * 65}ms`);
        el.classList.add("reveal");
        targets.push(el);
      });
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -12px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }
})();
