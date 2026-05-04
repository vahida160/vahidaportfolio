(function () {
  const STORAGE_KEY = "vahidaPortfolioData";
  const SESSION_KEY = "vahidaAdminSession";
  const ADMIN_USER = "admin";
  const ADMIN_PASSWORD = "vahida123";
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
      { title: "B.Tech - Artificial Intelligence & Data Science", place: "Aditya College of Engineering", period: "2023 - 2027" },
      { title: "Intermediate", place: "Sri Chaitanya Junior College", period: "2020 - 2022" }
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

  let data = loadData();

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function loadData() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || saved.schemaVersion !== SCHEMA_VERSION) return clone(defaultData);

      return {
        ...clone(defaultData),
        ...saved,
        profile: { ...defaultData.profile, ...saved.profile },
        internships: Array.isArray(saved.internships) ? saved.internships : saved.internship ? [saved.internship] : clone(defaultData.internships),
        education: Array.isArray(saved.education) ? saved.education : clone(defaultData.education),
        projects: Array.isArray(saved.projects) ? saved.projects : clone(defaultData.projects),
        certifications: Array.isArray(saved.certifications) ? saved.certifications : clone(defaultData.certifications),
        skills: Array.isArray(saved.skills) ? saved.skills : clone(defaultData.skills)
      };
    } catch (error) {
      return clone(defaultData);
    }
  }

  function saveData() {
    data.schemaVersion = SCHEMA_VERSION;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setStatus(`Saved at ${new Date().toLocaleTimeString()}. Open or refresh the main site to see the update.`);
  }

  function setStatus(message) {
    const status = document.getElementById("save-status");
    if (status) status.textContent = message;
  }

  function escapeAttribute(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function showEditor() {
    document.getElementById("login-panel").classList.add("hidden");
    document.getElementById("editor-panel").classList.remove("hidden");
    renderEditor();
  }

  function showLogin() {
    document.getElementById("login-panel").classList.remove("hidden");
    document.getElementById("editor-panel").classList.add("hidden");
  }

  function renderEditor() {
    document.getElementById("profile-name-input").value = data.profile.name;
    document.getElementById("profile-email-input").value = data.profile.email;
    document.getElementById("profile-linkedin-input").value = data.profile.linkedin;
    document.getElementById("profile-github-input").value = data.profile.github;
    document.getElementById("about-input").value = data.about;
    document.getElementById("contact-text-input").value = data.contactText;

    renderEducationEditor();
    renderProjectsEditor();
    renderInternshipsEditor();
    renderCertificationsEditor();
    renderSkillsEditor();
  }

  function renderEducationEditor() {
    document.getElementById("education-editor").innerHTML = data.education.map((item, index) => `
      <div class="repeat-row stacked-row" data-row="${index}">
        <input type="text" value="${escapeAttribute(item.title)}" data-field="title" aria-label="Education title ${index + 1}" placeholder="Title" />
        <input type="text" value="${escapeAttribute(item.place)}" data-field="place" aria-label="Education place ${index + 1}" placeholder="College / School" />
        <input type="text" value="${escapeAttribute(item.period)}" data-field="period" aria-label="Education period ${index + 1}" placeholder="Years" />
        <button class="small-button" type="button" data-remove="${index}">Remove</button>
      </div>
    `).join("");
  }

  function renderProjectsEditor() {
    document.getElementById("projects-editor").innerHTML = data.projects.map((item, index) => `
      <div class="repeat-row stacked-row" data-row="${index}">
        <input type="text" value="${escapeAttribute(item.title)}" data-field="title" aria-label="Project title ${index + 1}" placeholder="Project title" />
        <input type="text" value="${escapeAttribute(item.role)}" data-field="role" aria-label="Project role ${index + 1}" placeholder="Role" />
        <input type="text" value="${escapeAttribute(item.stack)}" data-field="stack" aria-label="Project stack ${index + 1}" placeholder="Stack / tools" />
        <textarea data-field="description" rows="4" aria-label="Project description ${index + 1}" placeholder="Description">${escapeAttribute(item.description)}</textarea>
        <button class="small-button" type="button" data-remove="${index}">Remove</button>
      </div>
    `).join("");
  }

  function renderInternshipsEditor() {
    document.getElementById("internships-editor").innerHTML = data.internships.map((item, index) => `
      <div class="repeat-row stacked-row" data-row="${index}">
        <input type="text" value="${escapeAttribute(item.role)}" data-field="role" aria-label="Internship role ${index + 1}" placeholder="Role" />
        <input type="text" value="${escapeAttribute(item.company)}" data-field="company" aria-label="Internship company ${index + 1}" placeholder="Company" />
        <textarea data-field="description" rows="4" aria-label="Internship description ${index + 1}" placeholder="Description">${escapeAttribute(item.description)}</textarea>
        <button class="small-button" type="button" data-remove="${index}">Remove</button>
      </div>
    `).join("");
  }

  function renderCertificationsEditor() {
    document.getElementById("certifications-editor").innerHTML = data.certifications.map((item, index) => `
      <div class="repeat-row stacked-row" data-row="${index}">
        <input type="text" value="${escapeAttribute(item.title)}" data-field="title" aria-label="Certification title ${index + 1}" placeholder="Certification title" />
        <input type="text" value="${escapeAttribute(item.issuer)}" data-field="issuer" aria-label="Certification issuer ${index + 1}" placeholder="Issuer" />
        <label class="inline-check">
          <input type="checkbox" data-field="important" ${item.important ? "checked" : ""} />
          Highlight
        </label>
        <button class="small-button" type="button" data-remove="${index}">Remove</button>
      </div>
    `).join("");
  }

  function renderSkillsEditor() {
    document.getElementById("skills-editor").innerHTML = data.skills.map((skill, index) => `
      <div class="repeat-row" data-row="${index}">
        <input type="text" value="${escapeAttribute(skill)}" aria-label="Skill ${index + 1}" />
        <button class="small-button" type="button" data-remove="${index}">Remove</button>
      </div>
    `).join("");
  }

  function readEditorValues() {
    data.profile = {
      name: document.getElementById("profile-name-input").value.trim() || defaultData.profile.name,
      email: document.getElementById("profile-email-input").value.trim() || defaultData.profile.email,
      linkedin: document.getElementById("profile-linkedin-input").value.trim() || defaultData.profile.linkedin,
      github: document.getElementById("profile-github-input").value.trim() || defaultData.profile.github
    };
    data.about = document.getElementById("about-input").value.trim();
    data.education = Array.from(document.querySelectorAll("#education-editor .stacked-row")).map((row) => ({
      title: row.querySelector("[data-field='title']").value.trim(),
      place: row.querySelector("[data-field='place']").value.trim(),
      period: row.querySelector("[data-field='period']").value.trim()
    })).filter((item) => item.title || item.place || item.period);
    data.projects = Array.from(document.querySelectorAll("#projects-editor .stacked-row")).map((row) => ({
      title: row.querySelector("[data-field='title']").value.trim(),
      role: row.querySelector("[data-field='role']").value.trim(),
      stack: row.querySelector("[data-field='stack']").value.trim(),
      description: row.querySelector("[data-field='description']").value.trim()
    })).filter((item) => item.title || item.description);
    data.internships = Array.from(document.querySelectorAll("#internships-editor .stacked-row")).map((row) => ({
      role: row.querySelector("[data-field='role']").value.trim(),
      company: row.querySelector("[data-field='company']").value.trim(),
      description: row.querySelector("[data-field='description']").value.trim()
    })).filter((item) => item.role || item.company || item.description);
    data.certifications = Array.from(document.querySelectorAll("#certifications-editor .stacked-row")).map((row) => ({
      title: row.querySelector("[data-field='title']").value.trim(),
      issuer: row.querySelector("[data-field='issuer']").value.trim(),
      important: row.querySelector("[data-field='important']").checked
    })).filter((item) => item.title || item.issuer);
    data.skills = Array.from(document.querySelectorAll("#skills-editor input[type='text']"))
      .map((input) => input.value.trim())
      .filter(Boolean);
    data.contactText = document.getElementById("contact-text-input").value.trim();
  }

  function initLogin() {
    document.getElementById("login-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;
      const error = document.getElementById("login-error");

      if (username === ADMIN_USER && password === ADMIN_PASSWORD) {
        sessionStorage.setItem(SESSION_KEY, "true");
        error.textContent = "";
        showEditor();
      } else {
        error.textContent = "Invalid username or password.";
      }
    });
  }

  function removeItem(section, event) {
    const removeIndex = event.target.dataset.remove;
    if (removeIndex === undefined) return;
    readEditorValues();
    data[section].splice(Number(removeIndex), 1);
    renderEditor();
    setStatus("Item removed. Save changes to keep it.");
  }

  function initEditorActions() {
    const persistChanges = () => {
      readEditorValues();
      saveData();
      renderEditor();
    };

    document.getElementById("content-form").addEventListener("submit", (event) => {
      event.preventDefault();
      persistChanges();
    });

    document.getElementById("save-button").addEventListener("click", (event) => {
      event.preventDefault();
      persistChanges();
    });

    document.getElementById("logout-button").addEventListener("click", () => {
      sessionStorage.removeItem(SESSION_KEY);
      showLogin();
    });

    document.getElementById("reset-all").addEventListener("click", () => {
      data = clone(defaultData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      renderEditor();
      setStatus("All portfolio content has been reset.");
    });

    document.querySelector("[data-reset='about']").addEventListener("click", () => {
      data.about = defaultData.about;
      document.getElementById("about-input").value = data.about;
      setStatus("About text reset. Save changes to keep it.");
    });

    document.querySelector("[data-add='education']").addEventListener("click", () => {
      readEditorValues();
      data.education.push({ title: "New Education", place: "Institution name", period: "Year - Year" });
      renderEditor();
      setStatus("Education item added. Edit and save.");
    });

    document.querySelector("[data-add='projects']").addEventListener("click", () => {
      readEditorValues();
      data.projects.push({ title: "New Project", role: "Role", stack: "Tools / stack", description: "Project description" });
      renderEditor();
      setStatus("Project added. Edit and save.");
    });

    document.querySelector("[data-add='internships']").addEventListener("click", () => {
      readEditorValues();
      data.internships.push({ role: "New Internship", company: "Company name", description: "Internship description" });
      renderEditor();
      setStatus("Internship added. Edit and save.");
    });

    document.querySelector("[data-add='certifications']").addEventListener("click", () => {
      readEditorValues();
      data.certifications.push({ title: "New Certification", issuer: "Issuer", important: false });
      renderEditor();
      setStatus("Certification added. Edit and save.");
    });

    document.querySelector("[data-add='skills']").addEventListener("click", () => {
      readEditorValues();
      data.skills.push("New Skill");
      renderEditor();
      setStatus("Skill added. Edit and save.");
    });

    document.getElementById("education-editor").addEventListener("click", (event) => removeItem("education", event));
    document.getElementById("projects-editor").addEventListener("click", (event) => removeItem("projects", event));
    document.getElementById("internships-editor").addEventListener("click", (event) => removeItem("internships", event));
    document.getElementById("certifications-editor").addEventListener("click", (event) => removeItem("certifications", event));
    document.getElementById("skills-editor").addEventListener("click", (event) => removeItem("skills", event));
  }

  function initCursorGlow() {
    const glow = document.querySelector(".cursor-glow");
    if (!glow) return;

    window.addEventListener("pointermove", (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
      glow.style.opacity = "1";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLogin();
    initEditorActions();
    initCursorGlow();

    if (sessionStorage.getItem(SESSION_KEY) === "true") {
      showEditor();
    } else {
      showLogin();
    }
  });
})();
