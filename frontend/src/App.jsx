import { Fragment, useEffect, useRef, useState } from "react";
import qrcode from "qrcode-generator";
import SectionDivider from "./SectionDivider.jsx";

// Адрес сервиса попадает в QR-код и в кнопку «Поделиться».
// Зашит намеренно, а не берётся из window.location.origin: с localhost человек
// поделился бы ссылкой, которая ни у кого, кроме него, не открывается.
const SITE_URL = "https://onemoreday.fun";

// Относительный адрес: браузер подставит тот хост, с которого открыта страница.
// Локально Vite пересылает /api на Python, на сервере это сделает nginx.
const BACKEND_URL = "/api/until";

const WORK = [
  {
    icon: "fa-leaf",
    image: "/decor/sprout.png",
    tone: "sage",
    title: "Понятно объясняем",
    text: "Переводим сложные идеи и концепции на доступный язык, без лишней терминологии и перегруженных объяснений.",
  },
  {
    icon: "fa-layer-group",
    image: "/decor/layers.png",
    tone: "sand",
    title: "Делаем знания практичными",
    text: "Предлагаем не только теорию, но и конкретные подходы, упражнения и идеи, которые можно использовать в жизни.",
  },
  {
    icon: "fa-book-open",
    image: "/decor/book.png",
    tone: "sage",
    title: "Создаём возможности для обучения",
    text: "Разрабатываем образовательные материалы, которые можно изучать самостоятельно, в комфортном темпе и без привязки к расписанию.",
  },
  {
    icon: "fa-compass",
    image: "/decor/compass.png",
    tone: "sand",
    title: "Оставляем пространство для своего выбора",
    text: "Не навязываем универсальных решений. Помогаем знакомиться с новыми идеями и самостоятельно выбирать то, что подходит именно вам.",
  },
];

const COURSES = [
  {
    image: "/images/pic01.jpg",
    title: "Постановка целей и личная эффективность",
    text: "Практический курс для тех, кто хочет научиться не просто мечтать, а планировать и достигать свои цели, эффективно управлять временем, преодолевать прокрастинацию и формировать полезные привычки. Курс поможет превратить развитие из теории в конкретные действия, которые ведут к реальным изменениям в жизни и карьере.",
    href: "https://stepik.org/a/245211",
  },
  {
    image: "/images/pic02.jpg",
    title: "Самооценка и уверенность в себе",
    text: "Курс предназначен для тех, кто устал сомневаться в себе, постоянно себя критиковать и хочет наконец почувствовать внутреннюю опору. Вы научитесь разбираться, откуда берутся неуверенность и низкая самооценка, поймёте, как изменить ограничивающие установки, перестанете обесценивать себя и начнёте строить здоровые отношения с самим собой. Практические техники и примеры помогут вам уверенно действовать в любой ситуации, спокойно отстаивать свои границы и ценить себя по-настоящему.",
    href: "https://stepik.org/a/244823",
  },
  {
    image: "/images/pic03.jpg",
    title: "Выгорание под контролем: сохраняем баланс и энергию",
    text: "Этот курс поможет вам разобраться в природе профессионального и эмоционального выгорания, научиться вовремя распознавать его симптомы, выявлять внутренние и внешние причины, а главное — выстроить личную систему профилактики, восстановления и устойчивости. Вы узнаете, как сохранить баланс между работой и личной жизнью, поддерживать свою продуктивность без вреда для здоровья и предотвратить повторное выгорание в будущем.",
    href: "https://stepik.org/a/245236",
  },
  {
    image: "/images/pic04.jpg",
    title: "Эмоциональный интеллект и управление эмоциями",
    text: "В современном мире умение управлять своими эмоциями и понимать эмоции других людей становится не просто полезным, а необходимым навыком. Эмоциональный интеллект напрямую влияет на качество жизни, устойчивость к стрессу, эффективность в общении и способность принимать взвешенные решения даже в напряжённых ситуациях.",
    href: "https://stepik.org/a/244446",
  },
  {
    image: "/images/pic05.jpg",
    title: "Как правильно завести собаку и не пожалеть об этом",
    text: "Курс предназначен для тех, кто хочет завести собаку. Вы узнаете, как грамотно подготовиться к каждому этапу — от мотивации и выбора питомца до заботы о его здоровье, воспитания и сопровождения в пожилом возрасте. Этот курс поможет вам подготовиться, избежать распространённых ошибок и выстроить тёплые, уважительные отношения с собакой.",
    href: "https://stepik.org/course/250228/promo",
  },
];

const NAV = [
  { id: "intro", label: "Начало", icon: "fa-home" },
  { id: "what", label: "Что мы делаем", icon: "fa-layer-group" },
  { id: "support", label: "Поддержка", icon: "fa-heart" },
  { id: "courses", label: "Курсы", icon: "fa-play" },
  { id: "subscribe", label: "Контакты", icon: "fa-paper-plane" },
];

const EMPTY_DIGITS = ["", "", "", "", "", "", "", ""];

const CELL_LABELS = [
  "день, первая цифра",
  "день, вторая цифра",
  "месяц, первая цифра",
  "месяц, вторая цифра",
  "год, цифра 1",
  "год, цифра 2",
  "год, цифра 3",
  "год, цифра 4",
];

// Пожелания на день — одно выбирается наугад по кнопке «Получить поддержку».
// Идёт вторым абзацем после постоянной фразы.
const WISHES = [
  "Иногда достаточно сделать предложение, от которого невозможно отказаться. Особенно если предложение — выпить чаю и всё пережить.",
  "Да пребудет с тобой Сила. Особенно сегодня.",
  "Помните: после дождя выглядывает солнце. А если не выглянуло — значит, сегодня не тот день и вы тому не причина и не вина.",
  "Помните, что у всего есть год спустя.",
  "Не всё потеряно. Возможно, вы просто ещё не дошли до той серии, где всё начинает налаживаться.",
  "Иногда нужно просто дать себе время. Даже Шерлок не раскрыл бы дело за пять минут.",
  "Свеча не становится меньше, если зажечь от неё другую.",
  "Вы крепче, чем кажется сегодня.",
  "Если дверь не откроется с первой попытки — это значит лишь, что неправильно подобран ключ.",
  "Свет в конце тоннеля не обязан быть ярким. Иногда достаточно, чтобы просто было видно следующий шаг.",
];

function isoDate(digits) {
  const s = digits.join("");
  return `${s.slice(4, 8)}-${s.slice(2, 4)}-${s.slice(0, 2)}`;
}

function titleFor(screen) {
  if (screen === "welcome") return "Хорошо, что Вы здесь";
  if (screen === "form") return "Введите дату ожидаемого события";
  if (screen === "result") return "Важное событие случится через:";
  if (screen === "wish") return "Пожелание на день";
  return "Хорошего дня!";
}

// Русские числительные: "31 год", "33 года", "12 278 дней".
// Подписи к числам из ответа бэкенда.
function plural(n, one, few, many) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 14) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}

function ageParts(result) {
  const units = [
    [result.years, ["год", "года", "лет"]],
    [result.months, ["месяц", "месяца", "месяцев"]],
    [result.days, ["день", "дня", "дней"]],
    [result.hours, ["час", "часа", "часов"]],
    [result.minutes, ["минута", "минуты", "минут"]],
    [result.seconds, ["секунда", "секунды", "секунд"]],
  ];

  // Ведущие нули не показываются: "0 лет, 0 месяцев, 3 дня" читается странно.
  const first = units.findIndex(([n]) => n > 0);
  const shown = first === -1 ? units.slice(-1) : units.slice(first);

  return shown.map(([n, forms]) => ({
    value: n,
    label: plural(n, ...forms),
  }));
}

function DateCells({ digits, readOnly, cellRefs, onInput, onKeyDown, onPaste }) {
  return (
    <div className="date-fields">
      {digits.map((digit, i) => (
        <Fragment key={i}>
          {(i === 2 || i === 4) && <span className="dot">.</span>}
          {readOnly ? (
            <span className="cell readonly">{digit}</span>
          ) : (
            <input
              ref={(el) => {
                cellRefs.current[i] = el;
              }}
              className="cell"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={1}
              aria-label={CELL_LABELS[i]}
              value={digit}
              onChange={(event) => onInput(event, i)}
              onKeyDown={(event) => onKeyDown(event, i)}
              onPaste={(event) => onPaste(event, i)}
              onFocus={(event) => event.target.select()}
            />
          )}
        </Fragment>
      ))}
    </div>
  );
}

export default function App() {
  const [digits, setDigits] = useState(EMPTY_DIGITS);
  const [screen, setScreen] = useState("welcome");
  const [error, setError] = useState("");
  const [wish, setWish] = useState("");
  const [wishDate, setWishDate] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [shareError, setShareError] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [section, setSection] = useState("intro");
  const cellRefs = useRef([]);

  const isComplete = digits.every((d) => d !== "");
  const isEmpty = digits.every((d) => d === "") && !error;
  const todayDigits = wishDate.replace(/\D/g, "").split("");

  function focusCell(i) {
    const input = cellRefs.current[i];
    if (!input) return;
    input.focus();
    input.select();
  }

  useEffect(() => {
    if (screen === "form") focusCell(0);
  }, [screen]);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();

    // Линия в верхней трети экрана. Блок, который её пересёк, становится текущим.
    function syncFromScroll() {
      const marker = window.innerHeight * 0.28;
      let current = NAV[0].id;
      for (const item of NAV) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= marker) current = item.id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = NAV[NAV.length - 1].id;
      setSection((prev) => (prev === current ? prev : current));
    }

    syncFromScroll();
    window.addEventListener("scroll", syncFromScroll, { passive: true });
    window.addEventListener("resize", syncFromScroll);
    return () => {
      window.removeEventListener("scroll", syncFromScroll);
      window.removeEventListener("resize", syncFromScroll);
    };
  }, []);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  function onInput(event, i) {
    const typed = event.target.value.replace(/\D/g, "");
    const next = typed ? typed[typed.length - 1] : "";
    setDigits((prev) => {
      const copy = [...prev];
      copy[i] = next;
      return copy;
    });
    if (next && i < 7) focusCell(i + 1);
  }

  function onKeyDown(event, i) {
    if (event.key === "Enter") {
      calculate();
      return;
    }
    if (event.key === "Backspace" && !digits[i] && i > 0) {
      event.preventDefault();
      setDigits((prev) => {
        const copy = [...prev];
        copy[i - 1] = "";
        return copy;
      });
      focusCell(i - 1);
      return;
    }
    if (event.key === "ArrowLeft" && i > 0) {
      event.preventDefault();
      focusCell(i - 1);
    }
    if (event.key === "ArrowRight" && i < 7) {
      event.preventDefault();
      focusCell(i + 1);
    }
  }

  function onPaste(event, i) {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "");
    const start = pasted.length >= 8 ? 0 : i;
    setDigits((prev) => {
      const copy = [...prev];
      for (let n = 0; n < pasted.length && start + n < 8; n += 1) {
        copy[start + n] = pasted[n];
      }
      return copy;
    });
    focusCell(Math.min(start + pasted.length, 7));
  }

  function showForm() {
    setScreen("form");
  }

  function showWish() {
    setWishDate(new Date().toLocaleDateString("ru-RU"));
    setWish(WISHES[Math.floor(Math.random() * WISHES.length)]);
    setShareError("");
    setScreen("wish");
  }

  function showShare() {
    try {
      const qr = qrcode(0, "M");
      qr.addData(SITE_URL);
      qr.make();
      setQrDataUrl(qr.createDataURL(6, 4));
      setShareError("");
      setScreen("share");
    } catch {
      setShareError("Не удалось собрать QR-код");
    }
  }

  async function share() {
    setShareError("");
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Ещё один день",
          text: "Сегодня к сумме Вашей жизни добавляется ещё один день.",
          url: SITE_URL,
        });
        return;
      } catch (e) {
        if (e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(SITE_URL);
      setCopied(true);
    } catch {
      setShareError(`Не удалось скопировать ссылку: ${SITE_URL}`);
    }
  }

  function clearFields() {
    setDigits([...EMPTY_DIGITS]);
    setError("");
    setResult(null);
    setWish("");
    setWishDate("");
    setQrDataUrl("");
    setShareError("");
    setCopied(false);
    setLoading(false);
  }

  function reset() {
    clearFields();
    setScreen("form");
    requestAnimationFrame(() => focusCell(0));
  }

  function goHome() {
    clearFields();
    setScreen("welcome");
  }

  // Единственное место, где страница говорит с бэкендом.
  // Дата уходит строкой запроса: /api/until?date=2028-07-17
  async function calculate() {
    setError("");
    setResult(null);
    if (!isComplete) {
      setError("Введите дату полностью");
      return;
    }

    setLoading(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(`${BACKEND_URL}?date=${isoDate(digits)}`, {
        signal: controller.signal,
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Что-то пошло не так");
        return;
      }

      setResult(data);
      setScreen("result");
    } catch (e) {
      setError(
        e.name === "AbortError"
          ? "Бэкенд не ответил за 10 секунд. Он запущен?"
          : "Не удалось связаться с сервером. Запущен ли бэкенд?",
      );
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  }

  return (
    <>
      <section id="sidebar">
        <div className="inner">
          <a className="brand" href="#intro">
            <img className="brand-mark" src="/decor/lotus.png" alt="" />
            <span className="brand-name">
              Внутренний
              <br />
              ресурс
            </span>
          </a>
          <nav>
            <ul>
              {NAV.map((item) => (
                <li key={item.id}>
                  <a className={section === item.id ? "active" : undefined} href={`#${item.id}`}>
                    <i className={`fas ${item.icon}`} aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <img className="sidebar-leaves" src="/decor/sidebar-leaves.png" alt="" />
      </section>

      <div id="wrapper">
        <section id="intro" className="wrapper band band-intro">
          <div className="inner">
            <div className="hero">
              <div className="hero-copy">
                <h1>
                  <span className="hero-plain">Пространство</span>
                  <br />
                  <span className="hero-italic">для себя</span>
                </h1>
                <p>
                  Поддержка, образовательные материалы и инструменты самопознания,
                  которые помогают лучше понимать себя и повседневную жизнь
                </p>
              </div>
              <div className="hero-art" aria-hidden="true">
                <img src="/decor/hero-branch.png" alt="" />
              </div>
            </div>
          </div>
          <SectionDivider variant="to-what" fill="var(--section-what)" />
        </section>

        <section id="what" className="block band band-what">
          <div className="inner">
            <h2>Что мы делаем</h2>
            <p className="lead">
              Мы объединяем доступные знания, практические материалы и небольшие инструменты,
              которые помогают лучше ориентироваться в повседневной жизни. Наша задача — сделать
              полезную информацию понятной, доступной и применимой на практике.
            </p>
            <div className="work-grid">
              {WORK.map((item) => (
                <article className="work-item" key={item.title}>
                  <span className={`work-icon ${item.tone}`}>
                    <img src={item.image} alt="" />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <SectionDivider variant="to-support" fill="var(--section-support)" />
        </section>

        <section id="support" className="block band band-support">
          <div className="inner">
            {screen === "welcome" && (
              <>
                <h2>{titleFor(screen)}</h2>
                <p className="lead">
                  Иногда нам нужна поддержка. Иногда — возможность остановиться и вспомнить о чём-то важном.
                  Здесь можно найти несколько добрых слов для себя или посчитать время до события, которое вы ждёте.
                </p>
                <div className="choice-grid">
                  <article className="choice sage">
                    <img className="choice-art" src="/decor/choice-leaves-support.png" alt="" />
                    <span className="choice-icon">
                      <img src="/decor/heart.png" alt="" />
                    </span>
                    <h3>Получить поддержку</h3>
                    <p>Небольшое напоминание, которое может оказаться кстати именно сегодня</p>
                    <button className="text-link" type="button" onClick={showWish}>
                      Получить
                    </button>
                  </article>
                  <article className="choice sand">
                    <img className="choice-art" src="/decor/choice-leaves-date.png" alt="" />
                    <span className="choice-icon">
                      <img src="/decor/calendar.png" alt="" />
                    </span>
                    <h3>Посчитать важную дату</h3>
                    <p>Узнайте, сколько времени осталось до события, которое вы с нетерпением ждёте</p>
                    <button className="text-link" type="button" onClick={showForm}>
                      Посчитать
                    </button>
                  </article>
                </div>
              </>
            )}

            {screen !== "welcome" && (
            <div className="panel support-block">
                <h2>{titleFor(screen)}</h2>

                {screen === "form" && (
                  <>
                    <p className="subtitle">А мы всё посчитаем)</p>
                    <DateCells
                      digits={digits}
                      cellRefs={cellRefs}
                      onInput={onInput}
                      onKeyDown={onKeyDown}
                      onPaste={onPaste}
                    />
                    <p className="hint">день · месяц · год</p>
                    {error && <p className="error">{error}</p>}
                  </>
                )}

                {screen === "result" && result && (
                  <ul className="age">
                    {ageParts(result).map((part) => (
                      <li key={part.label}>
                        <b>{part.value}</b> {part.label}
                      </li>
                    ))}
                  </ul>
                )}

                {screen === "wish" && (
                  <>
                    <DateCells digits={todayDigits} readOnly />
                    <div className="wish-box">
                      <p>Сегодня к сумме Вашей жизни добавляется ещё один день.</p>
                      <p>{wish}</p>
                    </div>
                    {shareError && <p className="error">{shareError}</p>}
                  </>
                )}

                {screen === "share" && (
                  <>
                    <img className="qr" src={qrDataUrl} alt="QR-код со ссылкой на этот сайт" />
                    <p className="share-text">
                      Поделитесь хорошим настроением с теми, кто Вам дорог!
                    </p>
                    {shareError && <p className="error">{shareError}</p>}
                  </>
                )}
              <div className="panel-actions">
                  {screen === "form" && (
                    <>
                      <button className="panel-button primary" type="button" onClick={calculate} disabled={loading}>
                        {loading ? "Считаю…" : "Посчитать"}
                      </button>
                      <button className="panel-button" type="button" onClick={reset} disabled={loading || isEmpty}>
                        Очистить
                      </button>
                    </>
                  )}
                  {(screen === "result" || screen === "wish") && (
                    <button className="panel-button primary" type="button" onClick={showShare}>
                      Спасибо
                    </button>
                  )}
                  {screen === "share" && (
                    <>
                      <button className="panel-button primary" type="button" onClick={goHome}>
                        В начало
                      </button>
                      <button className="panel-button" type="button" onClick={share}>
                        {copied ? "Ссылка скопирована" : "Поделиться"}
                      </button>
                    </>
                  )}
              </div>
            </div>
            )}
          </div>
        </section>

        <section id="courses" className="block band band-courses">
          <div className="section-rule" aria-hidden="true" />
          <div className="inner">
            <h2>Курсы</h2>
            <p className="lead">
              Практические курсы, которые помогают лучше понимать себя, управлять эмоциями,
              сохранять баланс и строить более осознанную жизнь.
            </p>
            <div className="course-list">
              {COURSES.map((course) => (
                <article className="course" key={course.href}>
                  <img src={course.image} alt="" />
                  <div>
                    <h3>{course.title}</h3>
                    <p>{course.text}</p>
                    <a className="more" href={course.href} target="_blank" rel="noreferrer">
                      Подробнее →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <SectionDivider variant="to-contacts" fill="var(--section-contacts)" />
        </section>

        <section id="subscribe" className="block contacts band band-contacts">
          <div className="inner contacts-row">
            <h2>Контакты</h2>
            <p>
              One More Day — это не только материалы и курсы. Нам важно знать,
              что вам интересно, отвечать на вопросы и делиться полезным.
            </p>
            <a
              className="telegram"
              href="https://t.me/+ydaSw9HsPzZlY2Ey"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fas fa-paper-plane" aria-hidden="true" />
              Группа в Telegram
            </a>
          </div>
          <p className="copyright">&copy; 2026 One More Day</p>
        </section>
      </div>
    </>
  );
}
