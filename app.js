(function () {
  const STORAGE_KEY = "vahidaPortfolioData";
  const SCHEMA_VERSION = 2;

  const defaultData = {
    schemaVersion: SCHEMA_VERSION,
    profile: {
      name: "VAHIDA K",
      email: "vahidaaaa@gmail.com",
      github: "https://github.com/vahida160",
      linkedin: "https://www.linkedin.com/in/vahida-k-7a30053b2/"
    },
    about: "Motivated and proactive B.Tech student specializing in Artificial Intelligence and Data Science, with strong expertise in Python and full-stack development. Passionate about building AI-driven solutions that solve real-world problems. Experienced in developing scalable applications, implementing machine learning concepts, and working on data-driven systems. Strong analytical thinking, communication skills, and a collaborative mindset.",
    education: [
      {
        title: "B.Tech - Artificial Intelligence & Data Science",
        place: "Aditya College of Engineering",
        period: "2023 - 2027"
      },
      {
        title: "Intermediate",
        place: "Sri Chaitanya Junior College",
        period: "2020 - 2022"
      }
    ],
    projects: [
      {
        title: "Ajrasakha Reviewer System",
        role: "Full Stack Developer",
        stack: "MERN Stack, InversifyJS, TanStack Query, Shadcn UI, Tailwind CSS",
        description: "Engineered a full-stack review platform to validate AI-generated agricultural content and improve data reliability. Designed a multi-phase review workflow with points and reputation features to increase engagement and validation accuracy."
      },
      {
        title: "ViBe LMS",
        role: "Full Stack Developer",
        stack: "React, TypeScript, Node.js, Express.js, MongoDB, AI Proctoring",
        description: "Designed and developed a scalable AI-proctored video-based learning management system with course management, video learning, assessments, progress tracking, facial recognition, and behavior analysis for secure online examinations."
      },
      {
        title: "Student Management System",
        role: "Full Stack Developer",
        stack: "React.js, Node.js, Express.js, PostgreSQL, JWT",
        description: "Built a full-stack academic management system covering students, courses, attendance, grading, documents, protected routes, RESTful APIs, and complete CRUD workflows."
      },
      {
        title: "Smart Hiring System",
        role: "AI Project Developer",
        stack: "Resume Screening, Matching Algorithms, Automation",
        description: "Developed an AI-based platform for resume screening and job matching using scoring algorithms, automated interview invitations for strong matches, and feedback suggestions for other candidates."
      },
      {
        title: "Student Performance Analysis",
        role: "Data Analytics Project",
        stack: "Big Data, Analytics, Prediction",
        description: "Analyzed academic datasets to identify performance patterns and predict student outcomes using data analytics techniques."
      }
    ],
    internships: [
      {
        role: "MERN Stack Intern",
        company: "IIT Ropar",
        description: "Worked on full-stack development using JavaScript, TypeScript, Express.js, MongoDB, React, and Node.js. Gained practical experience building modern web modules, APIs, and production-aware application workflows."
      }
    ],
    certifications: [
      { title: "IIT Ropar Internship", issuer: "IIT Ropar", important: true },
      { title: "Infosys Springboard", issuer: "Infosys Springboard", important: false },
      { title: "Python Programming", issuer: "Edunet Foundation", important: false },
      { title: "Entrepreneurial Awareness Programme", issuer: "EAP", important: false },
      { title: "AWS Cloud Computing", issuer: "AWS", important: false },
      { title: "Foundation Cybersecurity", issuer: "IBM", important: false },
      { title: "Foundation of Machine Learning", issuer: "AWS", important: false }
    ],
    skills: [
      "Python",
      "MERN Stack",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Machine Learning Basics",
      "Problem Solving",
      "Analytical Thinking",
      "Quick Learner",
      "Team Player",
      "Communication"
    ],
    contactText: "Open to AI, data science, full-stack development, internship, and collaborative project opportunities."
  };

  const sanitize = (value) => {
    const div = document.createElement("div");
    div.textContent = value || "";
    return div.innerHTML;
  };

  const normalizeExternalUrl = (value) => {
    const url = String(value || "").trim();
    if (!url) return "#";
    if (/^https?:\/\//i.test(url)) return url;
    return `https://${url}`;
  };

  const normalizeProject = (project, index) => {
    if (typeof project === "string") {
      return defaultData.projects[index] || {
        title: project,
        role: "Project",
        stack: "Editable stack",
        description: "Add project details from the admin panel."
      };
    }
    return {
      title: project?.title || "Untitled Project",
      role: project?.role || "Project",
      stack: project?.stack || "Editable stack",
      description: project?.description || "Add project details from the admin panel."
    };
  };

  const normalizeCertification = (certification) => {
    if (typeof certification === "string") {
      return { title: certification, issuer: "Credential", important: certification.toLowerCase().includes("iit ropar") };
    }
    return {
      title: certification?.title || "Certification",
      issuer: certification?.issuer || "Credential",
      important: Boolean(certification?.important)
    };
  };

  const normalizeInternships = (saved) => {
    if (Array.isArray(saved?.internships)) return saved.internships;
    if (saved?.internship && typeof saved.internship === "object") return [saved.internship];
    return defaultData.internships;
  };

  const getData = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || saved.schemaVersion !== SCHEMA_VERSION) return defaultData;

      return {
        ...defaultData,
        ...saved,
        profile: { ...defaultData.profile, ...saved.profile },
        education: Array.isArray(saved.education) ? saved.education : defaultData.education,
        projects: Array.isArray(saved.projects) ? saved.projects.map(normalizeProject) : defaultData.projects,
        internships: normalizeInternships(saved),
        certifications: Array.isArray(saved.certifications) ? saved.certifications.map(normalizeCertification) : defaultData.certifications,
        skills: Array.isArray(saved.skills) ? saved.skills : defaultData.skills
      };
    } catch (error) {
      return defaultData;
    }
  };

  const renderPortfolio = () => {
    const data = getData();
    const nameEls = document.querySelectorAll("[data-profile='name']");
    const emailLinks = document.querySelectorAll("[data-profile='email']");
    const githubLinks = document.querySelectorAll("[data-profile='github']");
    const linkedinLinks = document.querySelectorAll("[data-profile='linkedin']");
    const aboutText = document.getElementById("about-text");
    const educationList = document.getElementById("education-list");
    const projectsList = document.getElementById("projects-list");
    const internshipList = document.getElementById("internship-list");
    const certificationsList = document.getElementById("certifications-list");
    const skillsList = document.getElementById("skills-list");
    const contactText = document.getElementById("contact-text");

    nameEls.forEach((element) => {
      element.textContent = data.profile.name;
    });

    emailLinks.forEach((link) => {
      link.href = `mailto:${data.profile.email}`;
      link.textContent = "Email";
      link.setAttribute("aria-label", `Email ${data.profile.email}`);
    });

    githubLinks.forEach((link) => {
      link.href = normalizeExternalUrl(data.profile.github);
      link.textContent = "GitHub";
    });

    linkedinLinks.forEach((link) => {
      link.href = normalizeExternalUrl(data.profile.linkedin);
      link.textContent = "LinkedIn";
    });

    if (aboutText) aboutText.textContent = data.about;

    if (educationList) {
      educationList.innerHTML = data.education.map((item) => `
        <article class="mini-card">
          <p class="card-meta">${sanitize(item.period)}</p>
          <h3>${sanitize(item.title)}</h3>
          <p>${sanitize(item.place)}</p>
        </article>
      `).join("");
    }

    if (projectsList) {
      projectsList.innerHTML = data.projects.map((project, index) => `
        <article class="project-card">
          <p class="card-meta">Project ${String(index + 1).padStart(2, "0")} / ${sanitize(project.role)}</p>
          <h3>${sanitize(project.title)}</h3>
          <p class="project-stack">${sanitize(project.stack)}</p>
          <p>${sanitize(project.description)}</p>
        </article>
      `).join("");
    }

    if (internshipList) {
      internshipList.innerHTML = data.internships.map((internship) => `
        <article class="feature-strip">
          <p class="feature-kicker">${sanitize(internship.role)}</p>
          <h3>${sanitize(internship.company)}</h3>
          <p>${sanitize(internship.description)}</p>
        </article>
      `).join("");
    }

    if (certificationsList) {
      certificationsList.innerHTML = data.certifications.map((certification) => `
        <article class="cert-card ${certification.important ? "is-important" : ""}">
          <p class="cert-meta">${sanitize(certification.issuer)}</p>
          <h3>${sanitize(certification.title)}</h3>
        </article>
      `).join("");
    }

    if (skillsList) {
      skillsList.innerHTML = data.skills.map((skill) => `<span class="skill-pill">${sanitize(skill)}</span>`).join("");
    }

    if (contactText) contactText.textContent = data.contactText;
  };

  const initCursorGlow = () => {
    const glow = document.querySelector(".cursor-glow");
    if (!glow) return;

    window.addEventListener("pointermove", (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
      glow.style.opacity = "1";
    });

    window.addEventListener("pointerleave", () => {
      glow.style.opacity = "0";
    });
  };

  const initRevealAnimations = () => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    elements.forEach((element) => observer.observe(element));
  };

  const initThreeBackground = () => {
    const canvas = document.getElementById("three-bg");
    if (!canvas || !window.THREE) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030409, 0.028);

    const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.6, 9);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const mouse = new THREE.Vector2(0, 0);
    const particleGroup = new THREE.Group();
    scene.add(particleGroup);

    const particleCount = 900;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const basePositions = [];
    const colorA = new THREE.Color(0x00f5ff);
    const colorB = new THREE.Color(0xff2bd6);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 18;
      const z = (Math.random() - 0.5) * 14;
      const y = Math.sin(x * 0.55) * 0.45 + Math.cos(z * 0.5) * 0.35 - 1.3;
      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;
      basePositions.push({ x, y, z, phase: Math.random() * Math.PI * 2 });

      const mixed = colorA.clone().lerp(colorB, Math.random());
      colors[i3] = mixed.r;
      colors[i3 + 1] = mixed.g;
      colors[i3 + 2] = mixed.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        size: 0.045,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    particleGroup.add(particles);

    window.addEventListener("pointermove", (event) => {
      mouse.x = (event.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (event.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      const positionAttribute = particleGeometry.getAttribute("position");

      for (let i = 0; i < particleCount; i++) {
        const base = basePositions[i];
        const i3 = i * 3;
        positionAttribute.array[i3 + 1] = base.y + Math.sin(time * 1.15 + base.phase + base.x * 0.4) * 0.18;
        positionAttribute.array[i3] = base.x + mouse.x * 0.18 * Math.sin(base.phase);
        positionAttribute.array[i3 + 2] = base.z + mouse.y * 0.14 * Math.cos(base.phase);
      }
      positionAttribute.needsUpdate = true;

      particleGroup.rotation.y += (mouse.x * 0.18 - particleGroup.rotation.y) * 0.025;
      particleGroup.rotation.x += (-mouse.y * 0.12 - particleGroup.rotation.x) * 0.025;

      camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.028;
      camera.position.y += (0.6 - mouse.y * 0.35 - camera.position.y) * 0.028;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    animate();
  };

  const hideLoader = () => {
    document.querySelector(".loader")?.classList.add("is-hidden");
  };

  window.addEventListener("load", hideLoader);

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) renderPortfolio();
  });

  window.addEventListener("focus", renderPortfolio);

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("year").textContent = new Date().getFullYear();
    renderPortfolio();
    initCursorGlow();
    initRevealAnimations();
    initThreeBackground();
    window.setTimeout(hideLoader, 450);
  });
})();
