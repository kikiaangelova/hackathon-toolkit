const DATA = {
  "resources": [
    {
      "name": "ChatGPT",
      "category": "ai",
      "level": "b",
      "access": "a",
      "bg": "Обсъдете проблема, формулирайте хипотези и проверете идеи.",
      "en": "Brainstorm, frame hypotheses and review ideas.",
      "taskBg": "Поискайте 3 различни подхода и критерии за избор.",
      "taskEn": "Ask for three approaches and decision criteria.",
      "url": "https://chatgpt.com"
    },
    {
      "name": "Claude",
      "category": "ai",
      "level": "b",
      "access": "a",
      "bg": "Анализирайте текст, документация и логика на решение.",
      "en": "Analyze text, documentation and solution logic.",
      "taskBg": "Дайте пример без лични данни и поискайте критика.",
      "taskEn": "Provide a non-personal example and ask for critique.",
      "url": "https://claude.ai"
    },
    {
      "name": "Gemini",
      "category": "ai",
      "level": "b",
      "access": "a",
      "bg": "Организирайте идеи и проучете възможни решения.",
      "en": "Organize ideas and explore possible solutions.",
      "taskBg": "Сравнете предложенията с първични източници.",
      "taskEn": "Compare suggestions with primary sources.",
      "url": "https://gemini.google.com"
    },
    {
      "name": "GitHub Copilot",
      "category": "code",
      "level": "i",
      "access": "a",
      "bg": "Получете помощ за код, тестове и документация в IDE.",
      "en": "Get help with code, tests and docs in an IDE.",
      "taskBg": "Напишете функция, генерирайте тестове и ги изпълнете.",
      "taskEn": "Write a function, generate tests and run them.",
      "url": "https://github.com/features/copilot"
    },
    {
      "name": "Cursor",
      "category": "code",
      "level": "i",
      "access": "a",
      "bg": "Работете върху цял кодов проект с AI помощник.",
      "en": "Work across a codebase with an AI assistant.",
      "taskBg": "Опишете малка промяна и прегледайте diff-а.",
      "taskEn": "Describe a small change and review the diff.",
      "url": "https://cursor.com"
    },
    {
      "name": "Replit",
      "category": "code",
      "level": "b",
      "access": "a",
      "bg": "Създайте и стартирайте код в браузъра.",
      "en": "Create and run code in your browser.",
      "taskBg": "Стартирайте малка уеб страница или Python програма.",
      "taskEn": "Run a small web page or Python program.",
      "url": "https://replit.com"
    },
    {
      "name": "Lovable",
      "category": "build",
      "level": "b",
      "access": "a",
      "bg": "Превърнете ясно описан потребителски сценарий в уеб прототип.",
      "en": "Turn a defined user scenario into a web prototype.",
      "taskBg": "Започнете с една роля и един ключов поток.",
      "taskEn": "Start with one role and one key flow.",
      "url": "https://lovable.dev"
    },
    {
      "name": "Bolt",
      "category": "build",
      "level": "b",
      "access": "a",
      "bg": "Генерирайте уеб приложение и редактирайте проекта.",
      "en": "Generate a web app and edit the project.",
      "taskBg": "Опишете вход, действие и очакван резултат.",
      "taskEn": "Describe an input, action and expected result.",
      "url": "https://bolt.new"
    },
    {
      "name": "v0",
      "category": "build",
      "level": "b",
      "access": "a",
      "bg": "Изградете интерфейс и компоненти чрез текстова задача.",
      "en": "Build interfaces and components from a text brief.",
      "taskBg": "Направете форма и проверете мобилния изглед.",
      "taskEn": "Create a form and check its mobile layout.",
      "url": "https://v0.app/"
    },
    {
      "name": "Figma",
      "category": "design",
      "level": "b",
      "access": "a",
      "bg": "Проектирайте екрани и кликаем прототип.",
      "en": "Design screens and a clickable prototype.",
      "taskBg": "Начертайте три ключови екрана и ги свържете.",
      "taskEn": "Sketch three key screens and connect them.",
      "url": "https://www.figma.com"
    },
    {
      "name": "Canva",
      "category": "pitch",
      "level": "b",
      "access": "a",
      "bg": "Подгответе презентация, постер или визуална идентичност.",
      "en": "Create a pitch deck, poster or visual identity.",
      "taskBg": "Създайте слайд за проблема с едно доказателство.",
      "taskEn": "Create a problem slide with one piece of evidence.",
      "url": "https://www.canva.com"
    },
    {
      "name": "Excalidraw",
      "category": "design",
      "level": "b",
      "access": "o",
      "bg": "Скицирайте архитектура, процес или потребителско пътуване.",
      "en": "Sketch architecture, processes or a user journey.",
      "taskBg": "Начертайте пътя от проблем до резултат.",
      "taskEn": "Draw the path from problem to outcome.",
      "url": "https://excalidraw.com"
    },
    {
      "name": "Supabase",
      "category": "backend",
      "level": "i",
      "access": "a",
      "bg": "Добавете база Postgres, вход и файлове.",
      "en": "Add a Postgres database, authentication and files.",
      "taskBg": "Създайте таблица с примерни данни и проверете RLS.",
      "taskEn": "Create a sample table and check row-level security.",
      "url": "https://supabase.com"
    },
    {
      "name": "Firebase",
      "category": "backend",
      "level": "i",
      "access": "a",
      "bg": "Използвайте услуги за вход, данни и хостинг.",
      "en": "Use services for auth, data and hosting.",
      "taskBg": "Направете тестова база и ограничете правилата за достъп.",
      "taskEn": "Create a test database and restrict access rules.",
      "url": "https://firebase.google.com"
    },
    {
      "name": "Postman",
      "category": "backend",
      "level": "i",
      "access": "a",
      "bg": "Тествайте API заявки и отговори.",
      "en": "Test API requests and responses.",
      "taskBg": "Проверете един успешен и един неуспешен сценарий.",
      "taskEn": "Check one successful and one failing scenario.",
      "url": "https://www.postman.com"
    },
    {
      "name": "Google Colab",
      "category": "data",
      "level": "i",
      "access": "a",
      "bg": "Изпълнявайте Python анализи в notebook.",
      "en": "Run Python analyses in notebooks.",
      "taskBg": "Заредете публична таблица и създайте графика.",
      "taskEn": "Load a public dataset and make a chart.",
      "url": "https://colab.research.google.com"
    },
    {
      "name": "Kaggle",
      "category": "data",
      "level": "i",
      "access": "a",
      "bg": "Откривайте набори от данни и практически notebooks.",
      "en": "Discover datasets and practical notebooks.",
      "taskBg": "Изберете набор с подходящ лиценз и проверете качеството.",
      "taskEn": "Choose an appropriately licensed dataset and inspect quality.",
      "url": "https://www.kaggle.com"
    },
    {
      "name": "GitHub Pages",
      "category": "deploy",
      "level": "b",
      "access": "a",
      "bg": "Публикувайте статичен сайт от GitHub хранилище.",
      "en": "Publish a static site from a GitHub repository.",
      "taskBg": "Качете index.html и активирайте Pages.",
      "taskEn": "Commit index.html and enable Pages.",
      "url": "https://pages.github.com"
    },
    {
      "name": "Vercel",
      "category": "deploy",
      "level": "i",
      "access": "a",
      "bg": "Публикувайте уеб проект с преглед на промените.",
      "en": "Deploy a web project with preview deployments.",
      "taskBg": "Свържете репозитория и проверете публичния URL.",
      "taskEn": "Connect the repo and verify the public URL.",
      "url": "https://vercel.com"
    },
    {
      "name": "Netlify",
      "category": "deploy",
      "level": "i",
      "access": "a",
      "bg": "Публикувайте фронтенд проект с автоматично изграждане.",
      "en": "Deploy a frontend project with automated builds.",
      "taskBg": "Настройте build и тествайте маршрутизацията.",
      "taskEn": "Configure the build and test routing.",
      "url": "https://www.netlify.com"
    },
    {
      "name": "GitHub",
      "category": "team",
      "level": "i",
      "access": "a",
      "bg": "Поддържайте история, задачи и съвместна работа по код.",
      "en": "Maintain history, issues and collaborative code.",
      "taskBg": "Създайте README, задача и първи commit.",
      "taskEn": "Create a README, an issue and your first commit.",
      "url": "https://github.com"
    },
    {
      "name": "Notion",
      "category": "team",
      "level": "b",
      "access": "a",
      "bg": "Организирайте бриф, бележки, роли и решения.",
      "en": "Organize briefs, notes, roles and decisions.",
      "taskBg": "Създайте страница с цели и отговорници.",
      "taskEn": "Create a page with goals and owners.",
      "url": "https://www.notion.com/"
    },
    {
      "name": "Trello",
      "category": "team",
      "level": "b",
      "access": "a",
      "bg": "Управлявайте работата чрез Kanban табло.",
      "en": "Manage work with a Kanban board.",
      "taskBg": "Разделете задачите на To do, Doing и Done.",
      "taskEn": "Split tasks into To do, Doing and Done.",
      "url": "https://trello.com"
    },
    {
      "name": "Gamma",
      "category": "pitch",
      "level": "b",
      "access": "a",
      "bg": "Структурирайте историята на проекта в презентация.",
      "en": "Structure the project story in a presentation.",
      "taskBg": "Подайте контур от пет слайда и проверете фактите.",
      "taskEn": "Provide a five-slide outline and verify the facts.",
      "url": "https://gamma.app"
    },
    {
      "name": "Business Model Canvas",
      "category": "pitch",
      "level": "b",
      "access": "r",
      "bg": "Разгледайте как идея създава, доставя и задържа стойност.",
      "en": "Explore how an idea creates, delivers and captures value.",
      "taskBg": "Опишете клиент, стойност, разходи и приходи.",
      "taskEn": "Describe customer, value, costs and revenue.",
      "url": "https://www.strategyzer.com/library/the-business-model-canvas"
    },
    {
      "name": "GitHub Student Developer Pack",
      "category": "learn",
      "level": "b",
      "access": "s",
      "bg": "Проучете образователни оферти при изпълнение на условията.",
      "en": "Explore educational offers subject to eligibility.",
      "taskBg": "Проверете изискванията и конкретната оферта.",
      "taskEn": "Check eligibility and the specific offer.",
      "url": "https://education.github.com/pack"
    },
    {
      "name": "MDN Web Docs",
      "category": "learn",
      "level": "b",
      "access": "r",
      "bg": "Изучавайте HTML, CSS, JavaScript и уеб стандарти.",
      "en": "Learn HTML, CSS, JavaScript and web standards.",
      "taskBg": "Намерете пример за семантичен HTML и го адаптирайте.",
      "taskEn": "Find a semantic HTML example and adapt it.",
      "url": "https://developer.mozilla.org"
    },
    {
      "name": "Unsplash",
      "category": "assets",
      "level": "b",
      "access": "r",
      "bg": "Открийте снимки за прототип и презентация.",
      "en": "Find photos for prototypes and presentations.",
      "taskBg": "Проверете лиценза на конкретната снимка.",
      "taskEn": "Check the license of the specific photo.",
      "url": "https://unsplash.com"
    },
    {
      "name": "Google Fonts",
      "category": "assets",
      "level": "b",
      "access": "r",
      "bg": "Изберете четими шрифтове за интерфейс.",
      "en": "Choose readable typefaces for an interface.",
      "taskBg": "Проверете кирилица, контраст и лиценз.",
      "taskEn": "Check Cyrillic support, contrast and license.",
      "url": "https://fonts.google.com"
    },
    {
      "name": "Pexels",
      "category": "assets",
      "level": "b",
      "access": "r",
      "bg": "Намерете снимки и видео за визуална комуникация.",
      "en": "Find photos and video for visual communication.",
      "taskBg": "Проверете правата за конкретния материал.",
      "taskEn": "Check the rights for the specific asset.",
      "url": "https://www.pexels.com"
    }
  ],
  "categories": [
    [
      "ai",
      "AI асистенти",
      "AI assistants",
      "✦"
    ],
    [
      "code",
      "Програмиране",
      "Coding",
      "⌘"
    ],
    [
      "build",
      "Vibe coding",
      "Vibe coding",
      "⚡"
    ],
    [
      "design",
      "Дизайн и UX",
      "Design & UX",
      "◈"
    ],
    [
      "backend",
      "Бази данни и API",
      "Databases & APIs",
      "▤"
    ],
    [
      "data",
      "Данни и анализ",
      "Data & analytics",
      "▥"
    ],
    [
      "deploy",
      "Публикуване",
      "Deployment",
      "↗"
    ],
    [
      "team",
      "Екип и организация",
      "Team & planning",
      "▦"
    ],
    [
      "pitch",
      "Бизнес и презентации",
      "Business & pitch",
      "◎"
    ],
    [
      "learn",
      "Обучение",
      "Learning",
      "◇"
    ],
    [
      "assets",
      "Визуални ресурси",
      "Visual assets",
      "▧"
    ]
  ],
  "journey": [
    [
      "Открий",
      "Discover",
      "Избери конкретен проблем, интервюирай потребители или прегледай публични доказателства.",
      "Select a concrete problem; interview users or inspect public evidence.",
      "ai",
      "Бриф + един източник / Brief + one source"
    ],
    [
      "Определи",
      "Define",
      "Избери един целеви потребител и формулирай измерим резултат.",
      "Choose one target user and define a measurable outcome.",
      "pitch",
      "Хипотеза / Hypothesis"
    ],
    [
      "Проектирайте",
      "Design",
      "Начертай ключовия поток и реши какво е извън обхвата.",
      "Sketch the core flow and decide what is out of scope.",
      "design",
      "Кликаема скица / Clickable sketch"
    ],
    [
      "Изгради",
      "Build",
      "Раздели работата, реализирай сценария и документирай промените.",
      "Divide the work, implement the flow and document changes.",
      "build",
      "Работещ MVP / Working MVP"
    ],
    [
      "Тествай",
      "Test",
      "Провери поне 3 случая, включително грешка и телефон.",
      "Check at least three cases including an error and mobile use.",
      "backend",
      "Тестови резултати / Test results"
    ],
    [
      "Представи",
      "Pitch",
      "Покажи проблема, демонстрацията и какво още не е решено.",
      "Show the problem, demo and what remains unresolved.",
      "pitch",
      "Кратък pitch / Short pitch"
    ]
  ],
  "templates": [
    [
      "Бриф за проблем",
      "Problem brief",
      "## Проблем\nКой е засегнат? Кога и къде? Какво доказателство имаме?\n## Потребител\nЕдна конкретна група и нейното ключово затруднение.\n## Хипотеза\nАко направим ___, очакваме ___, защото ___.\n## Метрика\nКак ще разберем, че помагаме?\n## Ограничения\nВреме, данни, бюджет, етика.",
      "## Problem\nWho is affected? When and where? What evidence do we have?\n## User\nOne specific group and its key difficulty.\n## Hypothesis\nIf we do ___, we expect ___ because ___.\n## Metric\nHow will we know we are helping?\n## Constraints\nTime, data, budget, ethics."
    ],
    [
      "MVP план",
      "MVP plan",
      "## Основен сценарий\nКато [потребител] искам [действие], за да [резултат].\n## Задължително (макс. 3)\n- [ ] \n## Няма да правим сега\n- \n## Тестове\nВход, очакван резултат, действителен резултат.\n## Демонстрация\nЕдин работещ сценарий и резервен запис.",
      "## Core scenario\nAs a [user], I want [action] so that [outcome].\n## Must have (max 3)\n- [ ] \n## Out of scope\n- \n## Tests\nInput, expected result, actual result.\n## Demo\nOne working scenario and a backup recording."
    ],
    [
      "Екипно табло",
      "Team board",
      "## Роли\nПродукт, разработка, дизайн, проверка, представяне.\n## Задачи\n| Задача | Отговорник | Срок | Статус |\n|---|---|---|---|\n| | | | |\n## Проверка на напредъка\nКакво завършихме? Какво ни блокира? Кой помага?",
      "## Roles\nProduct, development, design, testing, pitch.\n## Tasks\n| Task | Owner | Deadline | Status |\n|---|---|---|---|\n| | | | |\n## Progress check\nWhat is done? What blocks us? Who can help?"
    ],
    [
      "AI дневник",
      "AI log",
      "## Инструмент и дата\n## Каква задача зададохме\n## Какво получихме\n## Какво проверихме и променихме\n## Източници и права\n## Какъв е приносът на екипа\nНе включвайте пароли, API ключове или лични данни.",
      "## Tool and date\n## Task requested\n## Output received\n## What we verified and changed\n## Sources and rights\n## Team contribution\nNever include passwords, API keys or personal data."
    ],
    [
      "Бизнес хипотези",
      "Business hypotheses",
      "## Потребител и нужда\n## Стойност на решението\n## Алтернативи\n## Канал за достигане\n## Разходи и възможен приход\n## Какво ще тестваме първо?\nПосочете кое е доказано и кое е предположение.",
      "## User and need\n## Solution value\n## Alternatives\n## Reach channel\n## Costs and potential revenue\n## What will we test first?\nSeparate evidence from assumptions."
    ],
    [
      "Pitch за 3 минути",
      "Three-minute pitch",
      "## 0:00–0:30 Проблем и доказателство\n## 0:30–1:00 Потребител и решение\n## 1:00–2:00 Демонстрация\n## 2:00–2:30 Резултат, тестове и ограничения\n## 2:30–3:00 Следващи стъпки и призив\nПодгответе отговори за данните, сигурността и приноса на екипа.",
      "## 0:00–0:30 Problem and evidence\n## 0:30–1:00 User and solution\n## 1:00–2:00 Demo\n## 2:00–2:30 Results, tests and limitations\n## 2:30–3:00 Next steps and ask\nPrepare answers on data, security and team contribution."
    ]
  ],
  "prompts": [
    [
      "От проблем към идея",
      "From problem to idea",
      "Действай като продуктов ментор. Проблемът е [описание]. Задай ми 5 уточняващи въпроса, преди да предложиш 3 решения. Сравни ги по полезност, сложност и риск. Раздели фактите от предположенията.",
      "Act as a product mentor. The problem is [description]. Ask five clarifying questions before suggesting three solutions. Compare utility, complexity and risk. Separate evidence from assumptions."
    ],
    [
      "Създаване на прототип",
      "Build a prototype",
      "Създай MVP за [потребител] с един основен сценарий [сценарий]. Предложи минимална архитектура, 3 функции, критерии за приемане и тестове. Не използвай реални лични данни или тайни. Обясни компромисите.",
      "Design an MVP for [user] with one core flow [flow]. Propose minimal architecture, three features, acceptance criteria and tests. Do not use real personal data or secrets. Explain trade-offs."
    ],
    [
      "Тестване",
      "Testing",
      "Прегледай описанието или кода [постави несекретен пример]. Намери гранични случаи, проблеми с достъпност и сигурност. Предложи тестове с очакван резултат. Не твърди, че си изпълнил тест, ако не си.",
      "Review [non-sensitive description or code]. Identify edge cases, accessibility and security issues. Propose tests with expected outcomes. Do not claim to have run a test unless you did."
    ],
    [
      "Подготовка за жури",
      "Prepare for judging",
      "Действай като критично, но конструктивно жури. На база [бриф] задай 10 въпроса за проблема, доказателствата, прототипа, въздействието и ограниченията. Помогни ми да отговоря честно и конкретно.",
      "Act as a critical but constructive jury. Based on [brief], ask ten questions about the problem, evidence, prototype, impact and limitations. Help me answer honestly and specifically."
    ]
  ],
  "checklist": [
    [
      "Ясен потребител и проблем",
      "Clear user and problem"
    ],
    [
      "Поне едно доказателство",
      "At least one piece of evidence"
    ],
    [
      "Три приоритетни функции или по-малко",
      "Three or fewer priority features"
    ],
    [
      "Работещ ключов сценарий",
      "Working core scenario"
    ],
    [
      "Проверени линкове и лиценз на данните",
      "Checked links and data licenses"
    ],
    [
      "Без лични данни, ключове и пароли",
      "No personal data, keys or passwords"
    ],
    [
      "Тестове и известни ограничения",
      "Tests and known limitations"
    ],
    [
      "README и инструкции за демонстрация",
      "README and demo instructions"
    ],
    [
      "AI приносът е описан",
      "AI contribution documented"
    ],
    [
      "Резервен план за демонстрация",
      "Backup demo plan"
    ]
  ]
};
