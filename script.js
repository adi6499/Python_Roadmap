(() => {
  const LS_PREFIX = 'py-simple-roadmap-';

  // Detailed content (no code snippets). Use ChatGPT to generate code.
  const DATA = {
    stage1: [
      {
        id: "p1-1",
        topic: "Python Basics",
        project: "CLI Calculator",
        why: "Learn syntax, variables, basic input/output and simple operators. This is the first step to writing any script.",
        resources: "Official Python tutorial, W3Schools Python, Real Python (basics)",
        long: "How to practice: create a command-line calculator that reads two numbers and an operation. Add input validation and friendly messages. After this, try adding support for repeated calculations."
      },
      {
        id: "p1-2",
        topic: "Data Types & Variables",
        project: "Student Grade Tracker",
        why: "Understand strings, numbers, lists, tuples, sets and dictionaries — the containers you will use every day.",
        resources: "Python docs (data model), Real Python articles",
        long: "How to practice: store student names and grades, compute averages, add new entries, and save results to a simple CSV file."
      },
      {
        id: "p1-3",
        topic: "Control Flow (if / for / while)",
        project: "Number Guessing Game",
        why: "Learn branching and looping constructs; essential for algorithms and programs with logic.",
        resources: "Beginner tutorials and exercises (HackerRank / Codewars)",
        long: "How to practice: implement a guessing game with a limited number of tries, give hints (higher/lower), and track attempts."
      },
      {
        id: "p1-4",
        topic: "Functions & Modules",
        project: "To-Do List Manager (CLI)",
        why: "Write reusable code, organize logic into functions and split code into modules.",
        resources: "Python functions tutorial, module system docs",
        long: "How to practice: implement add/remove/list functions, save tasks to file, and import your functions from another file."
      },
      {
        id: "p1-5",
        topic: "Error Handling",
        project: "Simple Login Validator",
        why: "Learn to handle invalid input and unexpected situations gracefully using try/except.",
        resources: "Python exception handling docs",
        long: "How to practice: simulate a login where wrong inputs trigger messages; practice with file errors and user input validation."
      }
    ],

    stage2: [
      {
        id: "p2-1",
        topic: "File Handling (CSV/JSON)",
        project: "Expense Tracker",
        why: "Read and write structured files (CSV/JSON) — crucial for datasets and configs.",
        resources: "Python CSV module, json module docs",
        long: "How to practice: build an expense tracker that saves transactions to CSV and summarizes monthly expenses."
      },
      {
        id: "p2-2",
        topic: "Object-Oriented Programming (OOP)",
        project: "Library Management System",
        why: "Structure complex programs with classes, inheritance and encapsulation.",
        resources: "OOP tutorials, Python classes docs",
        long: "How to practice: model books, members and loans with classes. Add methods to borrow/return and to serialize state."
      },
      {
        id: "p2-3",
        topic: "Modules & Packages",
        project: "Small Utility Package",
        why: "Organize code into packages and learn how to reuse and publish code.",
        resources: "Packaging Python Projects, pip docs",
        long: "How to practice: build a small utility package, add setup metadata and install it locally to use in other projects."
      },
      {
        id: "p2-4",
        topic: "Virtual Environments & Dependency Management",
        project: "Reproducible Project Setup",
        why: "Keep project dependencies isolated and reproducible across machines.",
        resources: "venv docs, pip, poetry",
        long: "How to practice: create a virtual environment, export requirements, and reproduce the environment on another machine."
      },
      {
        id: "p2-5",
        topic: "Regular Expressions",
        project: "Email / Phone Validator",
        why: "Powerful text pattern matching — useful in parsing and validation tasks.",
        resources: "re module docs, regex101",
        long: "How to practice: validate phone numbers and emails and extract structured data from free text."
      }
    ],

    stage3: [
      {
        id: "p3-1",
        topic: "NumPy (Numerical Computing)",
        project: "Matrix Operations & Simple Image Filters",
        why: "Efficient array operations; foundation for scientific and ML work.",
        resources: "NumPy docs, tutorials",
        long: "How to practice: implement basic linear algebra tasks and simple convolution-based filters on images represented as arrays."
      },
      {
        id: "p3-2",
        topic: "Pandas (Data Manipulation)",
        project: "COVID-19 Data Analysis / Any CSV Analysis",
        why: "Load, clean, and transform tabular data quickly — a must for data work.",
        resources: "Pandas docs, Kaggle tutorials",
        long: "How to practice: load a dataset, handle missing values, group and aggregate, and produce a short report (CSV → summary)."
      },
      {
        id: "p3-3",
        topic: "Data Visualization (Matplotlib / Seaborn)",
        project: "Stock Price Visualization Dashboard",
        why: "Communicate results with charts, trends and insightful visuals.",
        resources: "Matplotlib docs, Seaborn tutorials",
        long: "How to practice: create line charts, candlestick-like plots, and combine multiple plots to tell a story."
      },
      {
        id: "p3-4",
        topic: "Data Cleaning & EDA",
        project: "Dataset Cleaning Pipeline",
        why: "Most real-world data is messy — cleaning and exploring is the largest chunk of data work.",
        resources: "Pandas, EDA guides",
        long: "How to practice: define cleaning steps (missing data, outliers, type conversions), and produce a reproducible EDA notebook."
      }
    ],

    stage4: [
      {
        id: "p4-1",
        topic: "Decorators & Generators",
        project: "Custom Logger & Lazy Reader",
        why: "Write higher-order utilities and efficient iterators.",
        resources: "Python docs on generators and decorators",
        long: "How to practice: implement a decorator to log function calls and a generator to read large files lazily."
      },
      {
        id: "p4-2",
        topic: "Concurrency (threading / asyncio)",
        project: "Concurrent Web Scraper",
        why: "Speed up IO-bound tasks and learn async design patterns.",
        resources: "asyncio docs, threading tutorials",
        long: "How to practice: build a scraper that fetches many pages concurrently (careful with rate limits)."
      },
      {
        id: "p4-3",
        topic: "Multiprocessing",
        project: "Parallel Data Processing",
        why: "Use multiple CPU cores for CPU-bound tasks (e.g., heavy transforms).",
        resources: "multiprocessing docs",
        long: "How to practice: split a large computation across processes and measure speedup."
      },
      {
        id: "p4-4",
        topic: "Testing (unittest / pytest)",
        project: "Test Suite for a Library",
        why: "Ensure code correctness and avoid regressions with automated tests.",
        resources: "pytest docs, unittest docs",
        long: "How to practice: write unit tests for core functions and run them in CI locally."
      },
      {
        id: "p4-5",
        topic: "Packaging & CLI Tools",
        project: "Create a CLI Tool and Package",
        why: "Distribute code and build command-line tools your team can use.",
        resources: "setuptools, poetry, click library",
        long: "How to practice: add entry points, build a wheel, and install locally."
      }
    ],

    stage5: [
      {
        id: "p5-1",
        topic: "Flask (Web)",
        project: "Simple Blog or Note App",
        why: "Build web applications with routes and templates for full-stack thinking.",
        resources: "Flask docs, Flask tutorial",
        long: "How to practice: build routes for create/read/update/delete and add basic HTML templates."
      },
      {
        id: "p5-2",
        topic: "FastAPI (APIs)",
        project: "REST API for Notes App",
        why: "Modern, fast APIs with automatic docs — great for production-ready services.",
        resources: "FastAPI docs",
        long: "How to practice: implement CRUD API endpoints and test with HTTP clients (curl / Postman)."
      },
      {
        id: "p5-3",
        topic: "Web Scraping (BeautifulSoup / Scrapy)",
        project: "News Aggregator",
        why: "Extract structured data from web pages for analysis or indexing.",
        resources: "BeautifulSoup docs, Scrapy docs",
        long: "How to practice: crawl a few news sites, extract headlines and publish them in a CSV."
      },
      {
        id: "p5-4",
        topic: "Automation (Selenium / PyAutoGUI)",
        project: "Automated Form Filler / Desktop Automation",
        why: "Automate repetitive GUI or browser tasks when no API is available.",
        resources: "Selenium docs, PyAutoGUI tutorials",
        long: "How to practice: automate a small workflow like filling a form and saving results."
      },
      {
        id: "p5-5",
        topic: "Async (aiohttp / asyncio)",
        project: "Async Web Crawler",
        why: "Efficiently handle many concurrent network requests with async code.",
        resources: "aiohttp docs, asyncio guide",
        long: "How to practice: write an async crawler and compare performance with synchronous version."
      }
    ],

    stage6: [
      {
        id: "p6-1",
        topic: "Data Science with Python (scikit-learn)",
        project: "Titanic Survival Prediction",
        why: "End-to-end ML workflow: preprocessing, modeling, evaluation and baseline building.",
        resources: "scikit-learn docs, Kaggle Titanic",
        long: "How to practice: create a baseline model, evaluate with cross-validation and try feature engineering improvements."
      },
      {
        id: "p6-2",
        topic: "Machine Learning Pipelines",
        project: "House Price Regression Pipeline",
        why: "Build reproducible pipelines for feature transforms, scaling and modeling.",
        resources: "scikit-learn Pipelines, ColumnTransformer docs",
        long: "How to practice: combine preprocessing and modeling in a single pipeline and validate results."
      },
      {
        id: "p6-3",
        topic: "Deep Learning (TensorFlow / PyTorch)",
        project: "Image Classifier (Transfer Learning)",
        why: "Train neural networks on images; use pre-trained models to speed up learning.",
        resources: "TensorFlow / PyTorch tutorials",
        long: "How to practice: fine-tune a pretrained model on a small dataset and evaluate."
      },
      {
        id: "p6-4",
        topic: "Time Series & Forecasting",
        project: "Sales Forecasting (ARIMA / Prophet)",
        why: "Work with temporal data: trends, seasonality, metrics and forecasting horizons.",
        resources: "statsmodels, Prophet docs",
        long: "How to practice: decompose series, build baseline seasonal models and compare forecasting accuracy."
      },
      {
        id: "p6-5",
        topic: "Deployment & MLOps",
        project: "Deploy Model as API + Monitoring",
        why: "Make models usable: containerization, APIs, logging, monitoring and retraining plans.",
        resources: "Docker, FastAPI, Prometheus/Grafana",
        long: "How to practice: containerize your app, expose a prediction endpoint and add simple logging/health checks."
      }
    ]
  };

  // Map data -> DOM
  const containers = {
    stage1: document.getElementById('list-stage-1'),
    stage2: document.getElementById('list-stage-2'),
    stage3: document.getElementById('list-stage-3'),
    stage4: document.getElementById('list-stage-4'),
    stage5: document.getElementById('list-stage-5'),
    stage6: document.getElementById('list-stage-6')
  };

  function createItem(item) {
    const el = document.createElement('div');
    el.className = 'item';
    el.dataset.id = item.id;

    el.innerHTML = `
      <div class="item-row">
        <div class="cb"><input type="checkbox" id="cb-${item.id}" /></div>
        <div class="meta">
          <div class="topic">${escapeHtml(item.topic)}</div>
          <div class="project">${escapeHtml(item.project)}</div>
          <div class="why"><strong>Why it matters:</strong> ${escapeHtml(item.why)}</div>
          <div class="resources"><strong>Resources:</strong> ${escapeHtml(item.resources)}</div>
          <div class="long">${escapeHtml(item.long)}</div>
        </div>
      </div>
    `;

    // restore checkbox
    const cb = el.querySelector('input[type="checkbox"]');
    const stored = localStorage.getItem(LS_PREFIX + item.id);
    if (stored === '1') { cb.checked = true; el.classList.add('done'); }

    cb.addEventListener('change', () => {
      if (cb.checked) {
        localStorage.setItem(LS_PREFIX + item.id, '1');
        el.classList.add('done');
      } else {
        localStorage.removeItem(LS_PREFIX + item.id);
        el.classList.remove('done');
      }
      updateProgress();
    });

    return el;
  }

  function escapeHtml(s) {
    if (!s) return '';
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function renderAll() {
    containers.stage1.innerHTML = '';
    containers.stage2.innerHTML = '';
    containers.stage3.innerHTML = '';
    containers.stage4.innerHTML = '';
    containers.stage5.innerHTML = '';
    containers.stage6.innerHTML = '';

    DATA.stage1.forEach(i => containers.stage1.appendChild(createItem(i)));
    DATA.stage2.forEach(i => containers.stage2.appendChild(createItem(i)));
    DATA.stage3.forEach(i => containers.stage3.appendChild(createItem(i)));
    DATA.stage4.forEach(i => containers.stage4.appendChild(createItem(i)));
    DATA.stage5.forEach(i => containers.stage5.appendChild(createItem(i)));
    DATA.stage6.forEach(i => containers.stage6.appendChild(createItem(i)));

    updateProgress();
  }

  function updateProgress() {
    const allBoxes = Array.from(document.querySelectorAll('.item input[type="checkbox"]'));
    const total = allBoxes.length;
    const done = allBoxes.filter(b => b.checked).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById('progressFill').style.width = pct + '%';
    document.getElementById('progressPercent').textContent = pct + '%';
  }

  // Search (simple)
  document.getElementById('search').addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('.item').forEach(item => {
      const text = (item.textContent || '').toLowerCase();
      item.style.display = q ? (text.includes(q) ? '' : 'none') : '';
    });
  });

  // Export / Import / Reset
  document.getElementById('exportBtn').addEventListener('click', () => {
    const progress = {};
    document.querySelectorAll('.item').forEach(item => {
      progress[item.dataset.id] = localStorage.getItem(LS_PREFIX + item.dataset.id) === '1';
    });
    const blob = new Blob([JSON.stringify({progress}, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'python-roadmap-progress.json'; document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  });

  const importFile = document.getElementById('importFile');
  document.getElementById('importBtn').addEventListener('click', () => importFile.click());
  importFile.addEventListener('change', (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || !parsed.progress) { alert('Invalid file'); return; }
        Object.entries(parsed.progress).forEach(([id, val]) => {
          if (val) localStorage.setItem(LS_PREFIX + id, '1'); else localStorage.removeItem(LS_PREFIX + id);
        });
        renderAll();
        alert('Progress imported.');
      } catch {
        alert('Failed to parse file.');
      }
    };
    reader.readAsText(f);
    importFile.value = '';
  });

  document.getElementById('resetBtn').addEventListener('click', () => {
    if (!confirm('Reset all progress?')) return;
    document.querySelectorAll('.item').forEach(it => localStorage.removeItem(LS_PREFIX + it.dataset.id));
    renderAll();
  });

  // Init
  renderAll();

  // Keep in sync across tabs
  window.addEventListener('storage', renderAll);
})();