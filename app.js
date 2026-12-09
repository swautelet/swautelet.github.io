(function () {
  const site = window.SITE;
  if (!site) return;

  const $ = (id) => document.getElementById(id);

  document.title = site.name + " — " + site.role;

  $("availability").textContent = [site.availability, site.location].filter(Boolean).join("  ·  ");
  $("name").textContent = site.name;
  $("role").textContent = site.role;
  $("summary").textContent = site.summary;
  $("foot-name").textContent = site.name;
  $("contact-line").textContent = site.email || "";

  const focus = $("focus");
  (site.focus || []).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    focus.appendChild(li);
  });

  const about = $("about-copy");
  (site.about || []).forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    about.appendChild(p);
  });

  const skills = $("skills-grid");
  (site.skills || []).forEach((group) => {
    const card = document.createElement("article");
    card.className = "skill";
    const h3 = document.createElement("h3");
    h3.textContent = group.title;
    const ul = document.createElement("ul");
    (group.items || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
    card.append(h3, ul);
    skills.appendChild(card);
  });

  function linkRow(container, links) {
    (links || []).forEach((link) => {
      if (!link.href) return;
      const a = document.createElement("a");
      a.href = link.href;
      a.textContent = link.label;
      if (/^https?:/.test(link.href)) {
        a.target = "_blank";
        a.rel = "noreferrer";
      }
      container.appendChild(a);
    });
  }

  linkRow($("hero-links"), site.links);
  linkRow($("contact-links"), site.links);

  const projects = site.projects || [];
  const tags = ["All"].concat(
    Array.from(new Set(projects.flatMap((project) => project.tags || [])))
  );

  const filters = $("filters");
  let active = "All";

  tags.forEach((tag) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = tag;
    button.className = tag === "All" ? "is-on" : "";
    button.addEventListener("click", () => {
      active = tag;
      filters.querySelectorAll("button").forEach((node) => {
        node.classList.toggle("is-on", node.textContent === tag);
      });
      render();
    });
    filters.appendChild(button);
  });

  const list = $("projects");
  const empty = $("empty");
  const dialog = $("detail");
  const detailBody = $("detail-body");

  function cover(project) {
    const figure = document.createElement("div");
    figure.className = "cover";
    if (project.image) {
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.imageAlt || project.title;
      figure.appendChild(img);
    } else {
      figure.classList.add("cover-empty");
      const span = document.createElement("span");
      span.textContent = project.image ? "" : "Add an image in assets/";
      figure.appendChild(span);
    }
    return figure;
  }

  function openDetail(project) {
    detailBody.replaceChildren();

    const head = document.createElement("header");
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = [project.year, project.role, project.context].filter(Boolean).join("  ·  ");
    const title = document.createElement("h3");
    title.textContent = project.title;
    head.append(meta, title);

    const summary = document.createElement("p");
    summary.className = "detail-summary";
    summary.textContent = project.summary || "";

    detailBody.append(cover(project), head, summary);

    if (project.did && project.did.length) {
      const ul = document.createElement("ul");
      ul.className = "did";
      project.did.forEach((line) => {
        const li = document.createElement("li");
        li.textContent = line;
        ul.appendChild(li);
      });
      detailBody.appendChild(ul);
    }

    const tagList = document.createElement("ul");
    tagList.className = "tags";
    (project.tags || []).forEach((tag) => {
      const li = document.createElement("li");
      li.textContent = tag;
      tagList.appendChild(li);
    });
    detailBody.appendChild(tagList);

    const actions = document.createElement("div");
    actions.className = "hero-actions";
    linkRow(actions, project.links);
    detailBody.appendChild(actions);

    dialog.showModal();
  }

  function render() {
    list.replaceChildren();
    const visible = projects.filter((project) => active === "All" || (project.tags || []).includes(active));
    empty.hidden = visible.length > 0;

    visible.forEach((project) => {
      const article = document.createElement("article");
      article.className = "project";

      const button = document.createElement("button");
      button.type = "button";
      button.className = "project-open";
      button.append(
        cover(project),
        (function () {
          const body = document.createElement("div");
          body.className = "project-body";
          const meta = document.createElement("p");
          meta.className = "meta";
          meta.textContent = [project.year, project.role].filter(Boolean).join("  ·  ");
          const h3 = document.createElement("h3");
          h3.textContent = project.title;
          const p = document.createElement("p");
          p.textContent = project.summary || "";
          const tagList = document.createElement("ul");
          tagList.className = "tags";
          (project.tags || []).forEach((tag) => {
            const li = document.createElement("li");
            li.textContent = tag;
            tagList.appendChild(li);
          });
          body.append(meta, h3, p, tagList);
          if (project.template) {
            const flag = document.createElement("span");
            flag.className = "template";
            flag.textContent = "Template — replace this in site.js";
            body.prepend(flag);
          }
          return body;
        })()
      );
      button.addEventListener("click", () => openDetail(project));
      article.appendChild(button);
      list.appendChild(article);
    });
  }

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  render();
})();
