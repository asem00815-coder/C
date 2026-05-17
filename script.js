const T = {
    ru: {
        pageTitle:  "Язык C и Робототехника",
        label:      "Язык программирования",
        heroTitle:  "Язык C и Робототехника",
        heroSub:    "Фундамент цифрового мира и основа управляющего кода современных роботов — от нуля до понимания за одну страницу.",

        whatTitle:  "Что такое язык C?",
        whatP1:     "<strong>Язык C</strong> — низкоуровневый компилируемый язык программирования, созданный <strong>Деннисом Ритчи</strong> в Bell Labs в <strong>1972</strong> году. Он лежит в основе операционных систем Unix/Linux, ядра Windows и прошивок большинства микроконтроллеров на планете.",
        whatP2:     "C даёт программисту прямой доступ к памяти через <strong>указатели</strong>, максимальную скорость исполнения и полный контроль над железом. Именно поэтому он незаменим в робототехнике, где каждая миллисекунда реакции критична.",
        whatP3:     "На базе C в 1983 году Бьёрн Страуструп создал <strong>C++</strong> — добавив объектно-ориентированное программирование. Сегодня связка C/C++ — стандарт для встраиваемых систем, робототехники и высокопроизводительных приложений.",

        tAuthorC:   "Автор C",
        tYearC:     "Год создания C",
        tAuthorCpp: "Автор C++",
        tYearCpp:   "Год создания C++",
        tTyping:    "Типизация",
        tTypingV:   "Статическая, строгая",
        tCompile:   "Исполнение",
        tCompileV:  "Компилируемый — напрямую в машинный код",
        tUsed:      "Применяется в",
        tUsedV:     "ОС, микроконтроллеры, робототехника, игровые движки",

        ph1Alt:     "Деннис Ритчи — создатель языка C",
        ph1Cap:     "Деннис Ритчи (1941–2011), Bell Labs — создатель языка C и соавтор Unix.",

        syntaxTitle: "Синтаксис: первый взгляд",
        syntaxP1:    "C выглядит строже Python — но именно эта строгость даёт скорость и предсказуемость. Вот базовые конструкции, которые встречаются в любом робототехническом коде.",

        atlasTitle: "Atlas — робот Boston Dynamics",
        atlasP1:    "<strong>Atlas</strong> — двуногий гуманоидный робот компании <strong>Boston Dynamics</strong>. Управляющий код низкого уровня написан на C/C++. Робот способен бегать, прыгать, делать сальто и самостоятельно ориентироваться в пространстве благодаря алгоритмам реального времени.",
        atlasP2:    "Системы управления Atlas работают с частотой обновления порядка 1000 Гц — тысяча решений в секунду для удержания баланса. Это невозможно реализовать на языках со сборщиком мусора. Только C/C++ гарантирует нужный детерминизм.",

        atlasLi1h:  "Скорость:",
        atlasLi1t:  " до 2.5 м/с при беге, устойчивость на неровной поверхности.",
        atlasLi2h:  "Суставы:",
        atlasLi2t:  " 28 гидравлических суставов, управляемых независимыми ПИД-регуляторами в реальном времени.",
        atlasLi3h:  "Навигация:",
        atlasLi3t:  " стереовидение + LIDAR, ориентация без GPS в незнакомой среде.",
        atlasLi4h:  "Батарея:",
        atlasLi4t:  " около 1 часа автономной работы при полной нагрузке.",
        atlasLi5h:  "Новый Atlas (2024):",
        atlasLi5t:  " полностью переработанная электрическая платформа вместо гидравлики. Сильнее, тише, точнее.",

        ph2Alt:     "Робот Atlas Boston Dynamics",
        ph2Cap:     "Atlas в движении.",
        ph3Alt:     "Детали конструкции робота Atlas",
        ph3Cap:     "Детали конструкции Atlas.",

        whyTitle:   "Почему C/C++ выбирают для роботов?",
        whyP1:      "В робототехнике нет места медленным языкам. Пять конкретных причин, по которым C и C++ остаются стандартом индустрии.",

        whyLi1h:    "Скорость.",
        whyLi1t:    " Компилированный код C работает в 10–100 раз быстрее интерпретируемых языков. Задержка даже в 1 мс может нарушить баланс шагающего робота.",
        whyLi2h:    "Прямая работа с железом.",
        whyLi2t:    " C позволяет напрямую обращаться к регистрам процессора, ШИМ-каналам, портам GPIO и прерываниям — без лишних абстракций.",
        whyLi3h:    "Предсказуемость.",
        whyLi3t:    " Нет сборщика мусора, нет скрытых пауз. Время выполнения каждой функции известно заранее — обязательное требование для RTOS.",
        whyLi4h:    "Портируемость.",
        whyLi4t:    " Один и тот же код работает на Arduino Uno, Raspberry Pi, STM32 и промышленных ПЛК. Смена платформы — это смена заголовочных файлов.",
        whyLi5h:    "ROS / ROS 2.",
        whyLi5t:    " Robot Operating System — отраслевой стандарт — написан на C/C++ и поддерживает манипуляторы, дроны и автономные автомобили.",

        ph4Alt:     "Плата Arduino — популярная платформа для обучения робототехнике",
        ph4Cap:     "Arduino — самая популярная платформа для обучения робототехнике. Программируется на C/C++.",

        usageTitle: "Где используется C/C++ в реальных системах?",
        usageP1:    "Если устройство работает без человека и должно реагировать мгновенно — внутри почти наверняка C или C++.",

        fc1Label:   "Операционные системы",
        fc1Text:    "Ядро Linux, Windows NT и macOS написаны на C. Каждый раз, когда вы нажимаете клавишу, срабатывает C-код.",
        fc2Label:   "Промышленные роботы",
        fc2Text:    "KUKA, ABB, FANUC — манипуляторы на заводах управляются C/C++ поверх RTOS. Точность позиционирования — доли миллиметра.",
        fc3Label:   "Автономные автомобили",
        fc3Text:    "Алгоритмы управления Tesla Autopilot и Waymo написаны на C++. Python используется только на этапе прототипирования.",
        fc4Label:   "Космос и авиация",
        fc4Text:    "Марсоходы NASA, бортовые компьютеры самолётов, системы управления ракетами — C с жёсткой сертификацией по стандарту MISRA.",
        fc5Label:   "Игровые движки",
        fc5Text:    "Unreal Engine и Unity написаны на C++. Вся физика, рендеринг и коллизии работают на скорости нативного кода.",
        fc6Label:   "Встраиваемые системы",
        fc6Text:    "Умные часы, принтеры, медицинское оборудование, автомобильная электроника — микроконтроллеры с прошивкой на C.",

        ph5Alt:     "Промышленный робот-манипулятор на заводе",
        ph5Cap:     "Промышленный робот-манипулятор. Управляющий код — C/C++ поверх RTOS.",

        startTitle: "С чего начать?",
        startP1:    "Освоить C реально за несколько недель при регулярной практике. Минимальный путь от нуля до первой работающей схемы.",

        startLi1:   "Установите компилятор <strong>GCC</strong>: на Windows — MinGW или WSL, на macOS — Xcode Command Line Tools, на Linux — уже встроен. Проверьте: <code class=\"inline-code\">gcc --version</code>",
        startLi2:   "Откройте <strong>VS Code</strong> с расширением C/C++ от Microsoft. Напишите первую программу — классический Hello World.",
        startLi3:   "Пройдите учебник W3Schools по C или прочитайте книгу <strong>«Язык программирования C»</strong> Кернигана и Ритчи — классику, которую читают уже 50 лет.",
        startLi4:   "Купите плату <strong>Arduino Uno</strong>. Помигайте светодиодом, покрутите сервопривод — это даст понимание, как код управляет физическим миром.",
        startLi5:   "Освоившись с C — переходите на <strong>C++</strong> и изучайте ROS 2. Это прямой путь в профессиональную робототехнику.",

        ctaTitle:   "Готов начать?",
        ctaP:       "Установи компилятор, открой учебник — и через час напишешь первую программу, которая управляет светодиодом или сервоприводом.",
        btn1:       "Установить GCC",
        btn2:       "Учебник C (W3Schools)",
        btn3:       "Beej's Guide to C",

        src:        "Источник",
        footerText: "Язык C &amp; Робототехника &nbsp;|&nbsp; Учебный проект",
    },

    en: {
        pageTitle:  "C Language and Robotics",
        label:      "Programming Language",
        heroTitle:  "C Language and Robotics",
        heroSub:    "The foundation of the digital world and the backbone of control code in modern robots — from zero to understanding in one page.",

        whatTitle:  "What is the C language?",
        whatP1:     "<strong>C</strong> is a low-level compiled programming language created by <strong>Dennis Ritchie</strong> at Bell Labs in <strong>1972</strong>. It underpins Unix/Linux operating systems, the Windows kernel, and firmware for most microcontrollers on the planet.",
        whatP2:     "C gives programmers direct memory access via <strong>pointers</strong>, maximum execution speed, and full hardware control — which is why it's indispensable in robotics, where millisecond reaction times matter.",
        whatP3:     "Building on C, Bjarne Stroustrup created <strong>C++</strong> in 1983, adding object-oriented programming. Today C/C++ is the standard for embedded systems, robotics, and high-performance applications.",

        tAuthorC:   "Author of C",
        tYearC:     "Year C was created",
        tAuthorCpp: "Author of C++",
        tYearCpp:   "Year C++ was created",
        tTyping:    "Typing",
        tTypingV:   "Static, strong",
        tCompile:   "Execution",
        tCompileV:  "Compiled directly to machine code",
        tUsed:      "Used in",
        tUsedV:     "OS kernels, microcontrollers, robotics, game engines",

        ph1Alt:     "Dennis Ritchie — creator of the C language",
        ph1Cap:     "Dennis Ritchie (1941–2011), Bell Labs — creator of C and co-author of Unix.",

        syntaxTitle: "Syntax: first look",
        syntaxP1:    "C looks stricter than Python — but that strictness is precisely what delivers speed and predictability. Here are the core constructs found in any robotics codebase.",

        atlasTitle: "Atlas — Boston Dynamics robot",
        atlasP1:    "<strong>Atlas</strong> is a bipedal humanoid robot by <strong>Boston Dynamics</strong>. Its low-level control code is written in C/C++. The robot can run, jump, do backflips, and navigate autonomously thanks to real-time algorithms where every millisecond counts.",
        atlasP2:    "Atlas's control systems run at roughly 1000 Hz — a thousand decisions per second to maintain balance. This is impossible with garbage-collected languages. Only C/C++ guarantees the required determinism.",

        atlasLi1h:  "Speed:",
        atlasLi1t:  " up to 2.5 m/s running speed with stability on uneven terrain.",
        atlasLi2h:  "Joints:",
        atlasLi2t:  " 28 hydraulic joints controlled by independent PID controllers in real time.",
        atlasLi3h:  "Navigation:",
        atlasLi3t:  " stereo vision + LIDAR, orientation without GPS in unknown environments.",
        atlasLi4h:  "Battery:",
        atlasLi4t:  " approximately 1 hour of autonomous operation under full load.",
        atlasLi5h:  "New Atlas (2024):",
        atlasLi5t:  " a completely redesigned electric platform replacing hydraulics. Stronger, quieter, more precise.",

        ph2Alt:     "Boston Dynamics Atlas robot",
        ph2Cap:     "Atlas in motion.",
        ph3Alt:     "Atlas robot structural details",
        ph3Cap:     "Atlas structural details.",

        whyTitle:   "Why do roboticists choose C/C++?",
        whyP1:      "There's no room for slow languages in robotics. Five concrete reasons why C and C++ remain the industry standard.",

        whyLi1h:    "Speed.",
        whyLi1t:    " Compiled C code runs 10–100× faster than interpreted languages. Even a 1 ms delay can destabilise a walking robot.",
        whyLi2h:    "Direct hardware access.",
        whyLi2t:    " C allows direct access to CPU registers, PWM channels, GPIO ports, and interrupts — no unnecessary abstraction layers.",
        whyLi3h:    "Predictability.",
        whyLi3t:    " No garbage collector, no hidden pauses. Execution time for every function is known in advance — a mandatory requirement for RTOS.",
        whyLi4h:    "Portability.",
        whyLi4t:    " The same code runs on Arduino Uno, Raspberry Pi, STM32, and industrial PLCs. Changing platforms means swapping header files, not rewriting logic.",
        whyLi5h:    "ROS / ROS 2.",
        whyLi5t:    " The Robot Operating System — the industry standard — is built in C/C++ and supports manipulators, drones, and autonomous vehicles.",

        ph4Alt:     "Arduino board — popular platform for learning robotics",
        ph4Cap:     "Arduino — the most popular platform for learning robotics. Programmed in C/C++.",

        usageTitle: "Where is C/C++ used in real systems?",
        usageP1:    "If a device operates without human supervision and must react instantly, there's almost certainly C or C++ inside.",

        fc1Label:   "Operating systems",
        fc1Text:    "The Linux, Windows NT, and macOS kernels are written in C. Every keypress triggers C code.",
        fc2Label:   "Industrial robots",
        fc2Text:    "KUKA, ABB, FANUC — factory manipulators are controlled by C/C++ running on an RTOS. Positioning accuracy: fractions of a millimetre.",
        fc3Label:   "Autonomous vehicles",
        fc3Text:    "Tesla Autopilot and Waymo control algorithms are written in C++. Python is only used for prototyping.",
        fc4Label:   "Space and aviation",
        fc4Text:    "NASA rovers, aircraft computers, rocket control systems — C with strict MISRA certification.",
        fc5Label:   "Game engines",
        fc5Text:    "Unreal Engine and Unity are written in C++. All physics, rendering, and collision detection run at native code speed.",
        fc6Label:   "Embedded systems",
        fc6Text:    "Smartwatches, printers, medical equipment, automotive electronics — microcontrollers with C firmware.",

        ph5Alt:     "Industrial robotic arm on a factory floor",
        ph5Cap:     "Industrial robotic arm. Control code: C/C++ on top of RTOS.",

        startTitle: "How to get started?",
        startP1:    "Learning C is achievable in a few weeks with regular practice. The minimal path from zero to your first working circuit.",

        startLi1:   "Install the <strong>GCC</strong> compiler: on Windows use MinGW or WSL, on macOS use Xcode Command Line Tools, on Linux it's already built in. Check: <code class=\"inline-code\">gcc --version</code>",
        startLi2:   "Open <strong>VS Code</strong> with the C/C++ extension from Microsoft. Write your first program — the classic Hello World.",
        startLi3:   "Follow the W3Schools C tutorial or read <strong>\"The C Programming Language\"</strong> by Kernighan and Ritchie — a classic read for 50 years.",
        startLi4:   "Buy an <strong>Arduino Uno</strong> board. Blink an LED, spin a servo — this gives you a feel for how code controls the physical world.",
        startLi5:   "Once comfortable with C, move on to <strong>C++</strong> and study ROS 2. That's the direct path into professional robotics.",

        ctaTitle:   "Ready to start?",
        ctaP:       "Install a compiler, open a tutorial — and within an hour you'll write your first program controlling an LED or a servo motor.",
        btn1:       "Install GCC",
        btn2:       "C Tutorial (W3Schools)",
        btn3:       "Beej's Guide to C",

        src:        "Source",
        footerText: "C Language &amp; Robotics &nbsp;|&nbsp; Educational Project",
    }
};

function applyLang(lang) {
    if (!T[lang]) lang = 'ru';

    document.documentElement.lang = lang;
    document.title = T[lang].pageTitle;

    document.querySelectorAll('[data-key]').forEach(el => {
        const val = T[lang][el.dataset.key];
        if (val !== undefined) el.innerHTML = val;
    });

    document.querySelectorAll('[data-alt-key]').forEach(el => {
        const val = T[lang][el.dataset.altKey];
        if (val !== undefined) el.setAttribute('alt', val);
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    localStorage.setItem('lang', lang);
}

function applyTheme(theme) {
    const iconDark  = document.getElementById('icon-dark');
    const iconLight = document.getElementById('icon-light');

    if (theme === 'dark') {
        document.body.classList.add('dark');
        if (iconDark)  iconDark.style.display  = 'none';
        if (iconLight) iconLight.style.display = '';
    } else {
        document.body.classList.remove('dark');
        if (iconDark)  iconDark.style.display  = '';
        if (iconLight) iconLight.style.display = 'none';
    }

    localStorage.setItem('theme', theme);
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('lang') || 'ru';
    applyLang(savedLang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });

    /* Тема */
    const savedTheme = localStorage.getItem('theme')
        || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(savedTheme);

    document.getElementById('theme-btn').addEventListener('click', () => {
        const current = document.body.classList.contains('dark') ? 'dark' : 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
    });
});