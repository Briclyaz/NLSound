/* NLSound — Smooth Scroll Choreography, Plain-Language Interactive Demo & RU/EN Switch */
(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= 1. BILINGUAL RU / EN COPY ================= */
  const I18N = {
    ru: {
      page_title: 'NLSound — Чистый и глубокий звук на Android',
      page_desc: 'Открытый проект команды NLSound: снимаем заводские ограничения звука на Android. Проверенный модуль v4.5 уже сегодня и новое приложение v2.0 — в закрытой бете, выход совсем скоро.',
      skip_content: 'Перейти к содержимому',
      nav_sound: 'Что меняется',
      nav_evolution: 'Модуль и приложение',
      nav_inside: 'Как устроено',
      nav_team: 'О команде',
      nav_faq: 'Вопросы',
      nav_tg: 'Telegram',
      hero_h1_a: 'Раскройте ',
      hero_h1_b: 'настоящий звук',
      hero_h1_c: ' вашего Android',
      hero_lead: 'По умолчанию телефоны приглушают глубокий бас, сжимают громкую музыку и оставляют всего 15 резких щелчков громкости. NLSound аккуратно убирает эти ограничения — без лишних фильтров и рекламы.',
      cta_mod: 'Скачать модуль v4.5',
      cta_tg: 'Следить за релизом в Telegram',
      cta_github: 'Открыть на GitHub',
      cta_app_gh: 'Код приложения',
      trust_free: 'Бесплатно и с открытым кодом',
      trust_root: 'Нужны права Root (Magisk, KernelSU или APatch)',
      snd_h2: 'Что именно меняется на слух',
      snd_lead: 'Производители настраивают звук слишком осторожно, чтобы не хрипели маленькие встроенные динамики. Из-за этого страдают и хорошие наушники. Потяните ползунок, чтобы увидеть разницу.',
      feel_stock: 'Как с завода',
      feel_nl: 'С NLSound',
      feel_cap_nl: 'Полный бас, живые пики и плавная громкость',
      feel_cap_st: 'Бас обрезан, громкость скачет, пики сжаты',
      ax_sub: 'Глубокий бас',
      ax_mid: 'Голос и инструменты',
      ax_high: 'Верхние детали',
      slider_lbl: 'Сравнить заводскую настройку и NLSound',
      r_bass_nl: 'Глубокий бас открыт',
      r_bass_nl_s: 'Нижние частоты не обрезаются — наушники звучат плотнее и объёмнее.',
      r_bass_st: 'Низкий бас приглушён',
      r_bass_st_s: 'Телефон искусственно отсекает самые глубокие частоты.',
      r_vol_nl: '50 или 100 плавных шагов',
      r_vol_nl_s: 'Легко подобрать комфортную громкость вечером и в дороге.',
      r_vol_st: 'Всего 15 резких щелчков',
      r_vol_st_s: 'Одно нажатие — тихо, следующее — уже слишком громко.',
      r_dyn_nl: 'Живой звук без сжатия',
      r_dyn_nl_s: 'Громкие места не превращаются в кашу, а на низком заряде звук не тухнет.',
      r_dyn_st: 'Сжатие громких моментов',
      r_dyn_st_s: 'Система приглушает пики и снижает громкость при разряде батареи.',
      feel_disclaimer: 'График схематичный и намеренно утрирован для наглядности — реальное звучание зависит от ваших наушников и модели телефона.',
      b1_t: 'Глубокий бас вместо пустого удара',
      b1_d: 'Android по умолчанию отсекает самые низкие частоты, чтобы беречь миниатюрные динамики. Мы снимаем этот срез — в хороших наушниках сразу появляется плотная основа.',
      b2_t: 'Плавная регулировка громкости',
      b2_d: 'Знакомо чувство, когда на одном делении слишком тихо, а на следующем уже громко? Вместо 15 резких щелчков можно выбрать 30, 50 или 100 плавных шагов.',
      b3_t: 'Без сжатия музыки и просадки на разряде',
      b3_d: 'Убираем встроенное выравнивание, которое сглаживает живые инструменты, и запрещаем системе приглушать динамики, когда остаётся меньше 20% заряда.',
      b4_t: 'Больше запаса громкости по Bluetooth',
      b4_d: 'Беспроводные наушники перестают играть слишком тихо из-за ошибок синхронизации громкости, а сам звук передаётся с более высоким качеством.',
      ev_h2: 'От проверенного модуля к новому приложению',
      ev_lead: 'Оба проекта делает одна команда. Классический модуль v4.5 стабильно работает уже сейчас, а новое приложение NLSound v2.0 делает всю настройку наглядной, умной и безопасной — сейчас оно в закрытом бета-тестировании и выйдет в свет совсем скоро.',
      mod_title: 'Модуль NLSound v4.5',
      badge_stable: 'Стабильный · работает сейчас',
      mod_desc: 'Лёгкий системный архив для Magisk, KernelSU и APatch. Ставится один раз с помощью кнопок громкости, не висит в фоне и подходит даже для Android 9–11.',
      mod_p1: 'Настройка шаг за шагом кнопками громкости и сохранение выбора при обновлении',
      mod_p2: 'Ноль фоновых приложений и расхода батареи',
      mod_p3: 'Работает на Android 9–15+ и дружит с другими аудиомодами',
      app_title: 'Приложение NLSound v2.0',
      badge_beta: 'Закрытая бета · скоро релиз',
      app_desc: 'Полное перерождение модуля в обычное удобное приложение для Android 12+. Само проверяет возможности вашего телефона, не предлагает лишнего и позволяет откатить любые правки в одно нажатие. Выйдет в свет совсем скоро.',
      app_p1: 'Наглядный интерфейс: видно, что именно изменится, ещё до сохранения',
      app_p2: 'Удобная встроенная настройка Dolby Atmos (на базе DaxTune) без конфликтов',
      app_p3: 'Заводские копии файлов, возврат к стоку в 1 нажатие и защита после обновлений системы',
      cmp_sub_h: 'В чём разница между модулем и приложением',
      cmp_sub_p: 'Коротко сравнили стабильный модуль v4.5 и новое приложение v2.0 по шести главным пунктам.',
      th_what: 'Что сравниваем',
      th_mod: 'Модуль v4.5',
      th_app: 'Приложение v2.0 (скоро)',
      c1_k: 'Как настраивать',
      c1_m: 'Через меню кнопками громкости при установке',
      c1_a: 'В обычном наглядном приложении в любой момент',
      c2_k: 'Подбор под телефон',
      c2_m: 'По базе популярных моделей + универсальный режим',
      c2_a: 'Само изучает телефон и скрывает то, что железо не поддерживает',
      c3_k: 'Dolby Atmos',
      c3_m: 'Базовая очистка профиля от «эффекта бочки»',
      c3_a: 'Полноценная настройка эквалайзера, баса и объёма в реальном времени',
      c4_k: 'Проверка результата',
      c4_m: 'Текстовый отчёт по запросу',
      c4_a: 'Наглядная проверка звука и подключённых наушников прямо на экране',
      c5_k: 'Возврат назад',
      c5_m: 'Отключить или удалить модуль в root-менеджере',
      c5_a: 'История изменений, откат в одно нажатие и автоматическая страховка при сбое',
      c6_k: 'Версия Android',
      c6_m: 'Android 9 – 15+',
      c6_a: 'Android 12 и новее (64-бит)',
      in_h2: 'Три главные идеи нового приложения',
      in_lead: 'Никаких запутанных экранов с десятками непонятных аббревиатур. Все сложные инженерные параметры прибраны на второй план, а на виду — только понятные и безопасные действия.',
      wt1: 'Рабочие настройки',
      wt2: 'Dolby Atmos',
      wt3: 'Надёжный откат',
      w1_h: 'Без пустых переключателей',
      w1_p1: 'Многие моды для звука добавляют десятки кнопок «на всякий случай», половина из которых вообще ничего не делает на конкретном смартфоне.',
      w1_p2: 'NLSound v2.0 сначала проверяет ваш телефон. Если настройка не поддерживается или уже включена производителем — вы сразу это увидите. Потенциально опасное усиление динамиков закрыто отдельным режимом для опытных пользователей.',
      sw1_t: 'Глубокий бас в наушниках',
      sw1_d: 'Убирает заводской срез самых низких частот',
      sw2_t: 'Плавная громкость (50 шагов)',
      sw2_d: 'Точная регулировка вместо 15 резких щелчков',
      sw3_t: 'Свободная динамика без сжатия',
      sw3_d: 'Музыка не зажимается на громких моментах и при низком заряде',
      sw4_t: 'Микрофон телефона с внешним переходником USB',
      sw4_d: 'Чинит запись голоса, если подключены наушники без микрофона',
      w2_h: 'Dolby Atmos без конфликтов и «звука из бочки»',
      w2_p1: 'Раньше для тонкой настройки Dolby приходилось ставить отдельные сторонние модули, которые часто мешали друг другу и сбивались после обновлений.',
      w2_p2: 'В новом приложении настройка Dolby Atmos (на базе открытого движка DaxTune от pohorg43) работает прямо внутри: можно подкрутить бас, голос или сцену на лету и сохранить любимые профили в файл.',
      tp_flat: 'Ровный звук',
      tp_warm: 'Глубже бас',
      tp_voice: 'Чётче голос',
      w3_h: 'Всё можно посмотреть заранее и вернуть назад',
      w3_p1: 'Перед тем как что-то применить, приложение сохраняет нетронутые заводские копии системных файлов и показывает понятный список изменений.',
      w3_p2: 'Не понравился результат? Одно нажатие возвращает заводской звук. Пришло обновление системы или телефон не запустился после неудачного эксперимента? Встроенная страховка сама откатит правки.',
      tech_sum: 'Технические подробности для опытных пользователей',
      td1_t: 'Что меняется в аудио-тракте',
      td1_d: 'Снижение HPF наушников до 4 Гц, отключение DRC/софтклиппинга и батарейного троттлинга, 30/50/100 шагов громкости, флаги DIRECT_PCM и AAudio MMAP, выбор разрядности и частоты дискретизации, настройка Bluetooth (SBC HD Dual Channel, aptX Adaptive, отключение Absolute Volume) и регистров ALSA tinymix.',
      td2_t: 'Поддерживаемое железо и модели',
      td2_d: 'Распознавание усилителей Cirrus Logic CS35L41, TI TAS25xx, NXP/Goodix TFA98xx, Awinic AW88xx, Maxim MAX98373, Qualcomm WSA88xx и ЦАП Qualcomm WCD, ESS Sabre, AKM. Индивидуальные профили для популярных Xiaomi/POCO/Redmi, OnePlus, Realme, Google Pixel, Samsung и Sony + адаптивный режим для остальных Qualcomm и MediaTek.',
      td3_t: 'Архитектура NLSound App v2.0',
      td3_d: 'Нативный Kotlin/Compose + единый оверлей /data/adb/modules/nlsound_engine, живое сканирование XML/ACDB/ELF, встроенная студия Dolby Atmos DAX3 (DaxTune: 20-band GEQ, 77-bin Hybrid QMF PEQ, AutoEQ, Stage Radar, MBDRC), диагностика AudioFlinger/ALSA/param.tee, SHA-256 Golden Stock, журнал Room, Bootloop Guard и Integrity Guard.',
      td4_t: 'Совместимость',
      td4_d: 'Модуль v4.5: Android 9–15+, Magisk v24+ / KernelSU / APatch, Magic Mount, OverlayFS, Mountify, AML, ViPER4Android, JamesDSP. Приложение v2.0: Android 12+ (minSdk 31, arm64-v8a), Magisk / KernelSU / APatch, плитки быстрых настроек (Dolby, USB-микрофон).',
      team_h2: 'Кто делает NLSound',
      team_p1: 'NLSound — независимый некоммерческий проект с открытым исходным кодом. Мы начали делать его сами для себя и сообщества, потому что устали от закрытых «волшебных» сборок, где непонятно, что реально происходит с телефоном.',
      team_p2: 'Весь код модуля и нового приложения открыт на GitHub под лицензией GNU GPL-3.0. Мы общаемся с пользователями напрямую в Telegram, читаем отчёты об ошибках и развиваем проект вместе с теми, кому важен чистый звук.',
      cr_nl: 'Разработка модуля NLSound v4.5 и нового приложения NLSound v2.0.',
      cr_dax: 'Соразработчик встроенного движка настройки Dolby Atmos (GNU GPL-3.0).',
      seal_p: 'Бесплатно, без рекламы и скрытых ограничений.',
      seal_hint: 'Нажмите на знак — он крутится, как в приложении',
      faq_h2: 'Частые вопросы',
      faq_lead: 'Коротко и по делу — без лишних терминов.',
      q1: 'Нужен ли Root на телефоне?',
      a1: 'Да. Обычным приложениям Android запрещает менять системные настройки звука и громкости. Подойдёт Magisk (от версии 24), KernelSU или APatch.',
      q2: 'Что поставить прямо сейчас — модуль или приложение?',
      a2: 'Если нужен проверенный стабильный вариант на каждый день — ставьте модуль v4.5 с GitHub. Новое приложение v2.0 сейчас проходит закрытое бета-тестирование и выйдет в свет совсем скоро — анонс релиза и все новости публикуются в нашем Telegram-канале @nlsound_updates.',
      q3: 'Это безопасно? Можно ли вернуть заводской звук?',
      a3: 'Да. Сама система телефона не перезаписывается — все правки накладываются поверх и легко отключаются. В новом приложении дополнительно хранятся нетронутые копии исходных файлов, есть возврат в одно нажатие и автоматическая страховка при сбоях загрузки.',
      q4: 'Есть ли реклама или скрытый сбор данных?',
      a4: 'Рекламы и платных функций нет и не будет. В новом приложении предусмотрена базовая телеметрия для поиска ошибок и улучшения поддержки устройств, но она полностью прозрачна и свободно отключается в настройках. Весь исходный код открыт на GitHub.',
      q5: 'Подойдёт ли для моего телефона?',
      a5: 'Лучше всего NLSound работает на смартфонах с процессорами Qualcomm Snapdragon (Xiaomi, POCO, OnePlus, Realme, Samsung, Sony), а также поддерживает Google Pixel и базово MediaTek. Если сомневаетесь — просто спросите в нашем чате @nlsound_support, там подскажут по вашей модели.',
      close_h2: 'Попробуйте на своих наушниках',
      close_p: 'Поставьте стабильный модуль v4.5 сегодня, а о выходе нового приложения NLSound v2.0 первыми узнаете в нашем Telegram-канале — релиз совсем скоро.',
      footer_about: 'Независимый проект команды NLSound: делаем чистый звук на Android понятным, безопасным и открытым для каждого.',
      ftag_noncom: 'Без рекламы',
      ftag_soon: 'App v2.0 · скоро',
      fcol_products: 'Продукты',
      fcol_comm: 'Сообщество',
      fl_dl: 'Скачать модуль v4.5',
      fl_chan: 'Канал @nlsound_updates',
      fl_chat: 'Чат @nlsound_support',
      footer_note: 'Некоммерческий проект с открытым исходным кодом.',
      foot_mod: 'GitHub модуля',
      foot_app: 'GitHub приложения v2.0',
      back_top: 'Наверх'
    },
    en: {
      page_title: 'NLSound — Clean, Full Sound on Android',
      page_desc: 'Open-source Android audio project by the NLSound Team: stable v4.5 root module today and the upcoming NLSound v2.0 app — in closed beta, releasing very soon.',
      skip_content: 'Skip to content',
      nav_sound: 'What changes',
      nav_evolution: 'Module & App',
      nav_inside: 'How it works',
      nav_team: 'Team',
      nav_faq: 'FAQ',
      nav_tg: 'Telegram',
      hero_h1_a: 'Hear what your ',
      hero_h1_b: 'Android phone',
      hero_h1_c: ' really sounds like',
      hero_lead: 'Out of the box, Android rolls off deep bass, squashes loud music, and gives you only 15 abrupt volume clicks. NLSound gently removes those software caps — free and open source.',
      cta_mod: 'Download Module v4.5',
      cta_tg: 'Follow release on Telegram',
      cta_github: 'View on GitHub',
      cta_app_gh: 'App Source Code',
      trust_free: 'Free & open source',
      trust_root: 'Requires Root (Magisk, KernelSU, or APatch)',
      snd_h2: 'What you actually hear',
      snd_lead: 'Phone makers tune audio conservatively to protect tiny built-in speakers — which holds back good headphones too. Drag the slider below to compare.',
      feel_stock: 'Factory default',
      feel_nl: 'With NLSound',
      feel_cap_nl: 'Full deep bass, open dynamics, smooth volume',
      feel_cap_st: 'Bass cut off, jumpy volume, compressed peaks',
      ax_sub: 'Deep bass',
      ax_mid: 'Vocals & instruments',
      ax_high: 'Fine details',
      slider_lbl: 'Compare factory sound against NLSound',
      r_bass_nl: 'Deep bass unlocked',
      r_bass_nl_s: 'Low frequencies are no longer cut off — headphones sound fuller and warmer.',
      r_bass_st: 'Deep bass rolled off',
      r_bass_st_s: 'Android trims away the lowest sub-bass frequencies by default.',
      r_vol_nl: '50 or 100 smooth steps',
      r_vol_nl_s: 'Dial in the exact loudness you want at night or on the train.',
      r_vol_st: 'Only 15 coarse clicks',
      r_vol_st_s: 'One step feels too quiet, the next already feels too loud.',
      r_dyn_nl: 'Open, uncompressed sound',
      r_dyn_nl_s: 'Loud tracks stay clear and speaker loudness does not drop on low battery.',
      r_dyn_st: 'Compressed loud passages',
      r_dyn_st_s: 'The system squashes peaks and lowers volume below 20% charge.',
      feel_disclaimer: 'This curve is intentionally exaggerated to illustrate the idea — real sound depends on your headphones and phone hardware.',
      b1_t: 'Real bass depth instead of a thin thump',
      b1_d: 'Android cuts off the deepest frequencies to protect tiny phone speakers. Lifting that cutoff lets capable wired headphones breathe naturally.',
      b2_t: 'Smooth volume control, no abrupt jumps',
      b2_d: 'Instead of 15 coarse steps where one click is too soft and the next hurts your ears, pick 30, 50, or 100 smooth volume steps.',
      b3_t: 'No flattened music or low-battery dimming',
      b3_d: 'Turns off automatic dynamic squashing on busy tracks and stops your phone from quietly lowering speaker volume below 20% battery.',
      b4_t: 'Louder, cleaner Bluetooth headphones',
      b4_d: 'Fixes quiet wireless earbuds caused by volume sync bugs and unlocks higher Bluetooth audio quality.',
      ev_h2: 'From proven module to modern app',
      ev_lead: 'Both are built by the same team. The classic v4.5 module works reliably today, while the new NLSound v2.0 app makes everything visual, hardware-aware, and easy to undo — currently in closed beta and releasing very soon.',
      mod_title: 'NLSound Module v4.5',
      badge_stable: 'Stable · ready today',
      mod_desc: 'A lightweight systemless ZIP for Magisk, KernelSU, and APatch. Configured once with your volume keys, runs with zero background apps, and supports Android 9–11 as well.',
      mod_p1: 'Guided setup with volume buttons and automatic settings restore on updates',
      mod_p2: 'Zero background apps or battery overhead',
      mod_p3: 'Runs on Android 9–15+ alongside other popular audio mods',
      app_title: 'NLSound App v2.0',
      badge_beta: 'Closed beta · releasing soon',
      app_desc: 'A ground-up native Android 12+ app. It inspects what your exact phone supports, hides dead options, and lets you undo any change in a single tap. Launching publicly very soon.',
      app_p1: 'Clear visual controls: see exactly what changes before saving',
      app_p2: 'Built-in Dolby Atmos tuning (powered by DaxTune) with zero module conflicts',
      app_p3: 'Saved factory backups, one-tap restore, and automatic recovery after updates',
      cmp_sub_h: 'How the module and app compare',
      cmp_sub_p: 'A quick side-by-side look at the stable v4.5 module and the upcoming v2.0 app across six key areas.',
      th_what: 'Comparison',
      th_mod: 'Module v4.5',
      th_app: 'App v2.0 (soon)',
      c1_k: 'How you tune it',
      c1_m: 'Step-by-step volume-key menu during install',
      c1_a: 'Clean visual app whenever you want',
      c2_k: 'Matching your phone',
      c2_m: 'Curated presets for popular phones + universal mode',
      c2_a: 'Scans your phone and hides controls your hardware lacks',
      c3_k: 'Dolby Atmos',
      c3_m: 'Basic cleanup to remove hollow echo',
      c3_a: 'Live equalizer, bass, and soundstage tuning built right in',
      c4_k: 'Checking results',
      c4_m: 'Text report on demand',
      c4_a: 'Clear live check of your audio path and connected headphones',
      c5_k: 'Going back',
      c5_m: 'Disable or remove the module in your root manager',
      c5_a: 'Change history, one-tap factory restore, and automatic boot protection',
      c6_k: 'Android version',
      c6_m: 'Android 9 – 15+',
      c6_a: 'Android 12 and newer (64-bit)',
      in_h2: 'Three core ideas behind the new app',
      in_lead: 'No cluttered dashboards stuffed with cryptic acronyms. Deep engineering controls stay tucked away while everyday tuning stays clear and safe.',
      wt1: 'Real controls',
      wt2: 'Dolby Atmos',
      wt3: 'One-tap undo',
      w1_h: 'No placebo switches',
      w1_p1: 'Too many sound mods throw dozens of toggles on screen even when half of them do nothing on your particular phone.',
      w1_p2: 'NLSound v2.0 checks your device first. Unsupported or already-active options stay out of the way, and speaker-risk gain controls are locked behind an opt-in expert toggle.',
      sw1_t: 'Deep headphone bass',
      sw1_d: 'Lifts the factory cutoff on the lowest frequencies',
      sw2_t: 'Smooth volume (50 steps)',
      sw2_d: 'Fine loudness control instead of 15 abrupt clicks',
      sw3_t: 'Open, uncompressed dynamics',
      sw3_d: 'Keeps loud tracks clear and stops low-battery volume drops',
      sw4_t: 'Phone mic with external USB audio adapters',
      sw4_d: 'Fixes voice recording when using wired headphones without a mic',
      w2_h: 'Dolby Atmos without conflicts or hollow echo',
      w2_p1: 'Previously, fine-tuning Dolby meant juggling separate root modules that frequently clashed or broke after system updates.',
      w2_p2: 'In the new app, Dolby Atmos tuning (built on the open-source DaxTune engine by pohorg43) lives right inside — adjust bass, voice clarity, or space live and save presets.',
      tp_flat: 'Balanced',
      tp_warm: 'Deeper bass',
      tp_voice: 'Clearer voice',
      w3_h: 'Preview changes first, undo anytime',
      w3_p1: 'Before touching anything, the app saves untouched copies of your original audio files and shows a clear list of changes.',
      w3_p2: 'Want factory sound back? One tap restores everything. If an OS update arrives or something goes wrong at boot, built-in protection rolls back safely.',
      tech_sum: 'Technical details for enthusiasts',
      td1_t: 'Audio signal changes',
      td1_d: '4 Hz headphone HPF, DRC/soft-clipping & battery throttling bypass, 30/50/100 volume steps, DIRECT_PCM & AAudio MMAP flags, custom bit depth & sample rate, Bluetooth SBC HD Dual Channel / aptX Adaptive / Absolute Volume disable, and ALSA tinymix register tuning.',
      td2_t: 'Supported chips & devices',
      td2_d: 'Detects Cirrus Logic CS35L41, TI TAS25xx, NXP/Goodix TFA98xx, Awinic AW88xx, Maxim MAX98373, Qualcomm WSA88xx amps and Qualcomm WCD, ESS Sabre, AKM DACs. Dedicated profiles for popular Xiaomi/POCO/Redmi, OnePlus, Realme, Google Pixel, Samsung & Sony models plus adaptive fallback for other Qualcomm & MediaTek devices.',
      td3_t: 'NLSound App v2.0 architecture',
      td3_d: 'Native Kotlin/Compose + unified /data/adb/modules/nlsound_engine overlay, live XML/ACDB/ELF scanning, integrated Dolby Atmos DAX3 studio (DaxTune: 20-band GEQ, 77-bin Hybrid QMF PEQ, AutoEQ, Stage Radar, MBDRC), live AudioFlinger/ALSA/param.tee diagnostics, SHA-256 Golden Stock, Room undo timeline, Bootloop Guard & Integrity Guard.',
      td4_t: 'Compatibility',
      td4_d: 'Module v4.5: Android 9–15+, Magisk v24+ / KernelSU / APatch, Magic Mount, OverlayFS, Mountify, AML, ViPER4Android, JamesDSP. App v2.0: Android 12+ (minSdk 31, arm64-v8a), Magisk / KernelSU / APatch, Quick Settings tiles (Dolby, USB Mic).',
      team_h2: 'Who builds NLSound',
      team_p1: 'NLSound is an independent, non-commercial open-source project. We started building it for ourselves and the community after getting tired of closed-source "magic sound" ZIPs where nobody could verify what changed.',
      team_p2: 'All code for both the module and the new app is public on GitHub under GNU GPL-3.0. We talk directly with users in Telegram, fix real bug reports, and shape the project together.',
      cr_nl: 'NLSound Module v4.5 and the new NLSound App v2.0.',
      cr_dax: 'Co-developer of the integrated Dolby Atmos tuning engine (GNU GPL-3.0).',
      seal_p: 'Free forever — no ads, no paywalls.',
      seal_hint: 'Tap the seal — it spins just like inside the app',
      faq_h2: 'Frequently asked questions',
      faq_lead: 'Straight answers in plain language.',
      q1: 'Does my phone need Root?',
      a1: 'Yes. Android does not allow regular apps to change system audio and volume limits. Magisk (v24+), KernelSU, or APatch all work.',
      q2: 'Should I install the module or the app right now?',
      a2: 'If you want a proven daily driver today, install Module v4.5 from GitHub. The new v2.0 app is currently in closed beta and releasing very soon — launch news and updates are posted in our Telegram channel @nlsound_updates.',
      q3: 'Is it safe? Can I go back to factory sound?',
      a3: 'Yes. Your core system partition is never overwritten — everything runs as a reversible layer. The new app also keeps untouched factory backups, offers one-tap restore, and includes automatic boot-failure recovery.',
      q4: 'Are there ads or hidden data collection?',
      a4: 'Never any ads or paid features. The new app will include basic telemetry to catch bugs and improve device support, and it is completely transparent and toggleable off in settings. All source code is open on GitHub.',
      q5: 'Will it work on my phone?',
      a5: 'NLSound works best on Qualcomm Snapdragon phones (Xiaomi, POCO, OnePlus, Realme, Samsung, Sony), supports Google Pixel, and offers basic MediaTek support. Not sure? Ask in @nlsound_support and we will check your model.',
      close_h2: 'Hear the difference on your headphones',
      close_p: 'Install the stable v4.5 module today and follow @nlsound_updates on Telegram — NLSound App v2.0 is releasing very soon.',
      footer_about: 'An independent project by the NLSound Team: making clean Android audio clear, safe, and open source for everyone.',
      ftag_noncom: 'No ads',
      ftag_soon: 'App v2.0 · soon',
      fcol_products: 'Products',
      fcol_comm: 'Community',
      fl_dl: 'Download Module v4.5',
      fl_chan: 'Channel @nlsound_updates',
      fl_chat: 'Chat @nlsound_support',
      footer_note: 'Non-commercial open-source project.',
      foot_mod: 'Module GitHub',
      foot_app: 'App v2.0 GitHub',
      back_top: 'Back to top'
    }
  };

  let currentLang = 'ru';
  try {
    const saved = localStorage.getItem('nlsound_lang');
    if (saved === 'en' || saved === 'ru') currentLang = saved;
  } catch (_) {}

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ru[key] || '';
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = t('page_title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('page_desc'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (I18N[lang][k] !== undefined) el.textContent = I18N[lang][k];
    });
    document.querySelectorAll('.lang-switch button').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
    document.querySelectorAll('.compare-mod').forEach((td) => {
      td.setAttribute('data-label', lang === 'en' ? 'Module v4.5' : 'Модуль v4.5');
    });
    document.querySelectorAll('.compare-app').forEach((td) => {
      td.setAttribute('data-label', lang === 'en' ? 'App v2.0' : 'Приложение v2.0');
    });

    updateFeel(Number(feelSlider.value));
    try { localStorage.setItem('nlsound_lang', lang); } catch (_) {}
  }

  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang);
    });
  });

  /* ================= 2. HEADER, SCROLL PROGRESS & PARALLAX ================= */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));

  let scrollTick = false;
  function handleScroll() {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (scrollProgress) scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
      if (siteHeader) siteHeader.classList.toggle('is-scrolled', y > 16);

      const isTouchOrNarrow = window.matchMedia('(hover: none), (max-width: 960px)').matches;
      if (!reducedMotion && !isTouchOrNarrow) {
        const vh = window.innerHeight || 800;
        parallaxEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -60 || rect.top > vh + 60) return;
          const strength = Number(el.dataset.parallax) || 14;
          const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const img = el.querySelector('img');
          if (img) img.style.transform = `translate3d(0, ${(progress * strength).toFixed(1)}px, 0)`;
        });
      }
      scrollTick = false;
    });
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  function closeDrawer() {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('is-open');
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      mobileDrawer.classList.toggle('is-open', !open);
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
    document.addEventListener('click', (e) => {
      if (mobileDrawer.classList.contains('is-open') && siteHeader && !siteHeader.contains(e.target)) {
        closeDrawer();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        closeDrawer();
        menuToggle.focus();
      }
    });
  }

  /* Active nav highlight (desktop nav + mobile drawer) */
  const navLinks = Array.from(document.querySelectorAll('.site-nav a, .mobile-drawer a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px' });
    const observed = new Set();
    navLinks.forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      if (observed.has(id)) return;
      observed.add(id);
      const el = document.getElementById(id);
      if (el) navObs.observe(el);
    });
  }

  /* ================= 3. BIDIRECTIONAL SCROLL-REVEAL APPEARANCE ================= */
  /* Arms elements on first user interaction and smoothly animates them in BOTH scroll directions:
     scrolling down glides elements up from below; scrolling back up glides them gently down from above. */
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  let revealArmed = false;

  function armScrollReveals() {
    if (revealArmed || reducedMotion || !('IntersectionObserver' in window)) return;
    revealArmed = true;

    const obs = new IntersectionObserver((entries) => {
      const vh = window.innerHeight || 800;
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.isIntersecting) {
          el.classList.add('is-shown');
        } else {
          const rect = entry.boundingClientRect;
          if (rect.bottom < -12) {
            el.setAttribute('data-from', 'top');
            el.classList.add('reveal-pending');
            el.classList.remove('is-shown');
          } else if (rect.top > vh + 12) {
            el.setAttribute('data-from', 'bottom');
            el.classList.add('reveal-pending');
            el.classList.remove('is-shown');
          }
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -36px 0px' });

    const vh = window.innerHeight || 800;
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      el.classList.add('reveal-pending');
      if (rect.top < vh * 0.9 && rect.bottom > 0) {
        el.classList.add('is-shown');
      } else if (rect.bottom <= 0) {
        el.setAttribute('data-from', 'top');
      } else {
        el.setAttribute('data-from', 'bottom');
      }
      obs.observe(el);
    });
  }

  ['pointermove', 'wheel', 'touchstart', 'keydown', 'scroll'].forEach((evt) => {
    window.addEventListener(evt, armScrollReveals, { once: true, passive: true });
  });

  /* ================= 4. INTERACTIVE SOUND FEEL STRIP ================= */
  const feelSlider = document.getElementById('feelSlider');
  const feelButtons = Array.from(document.querySelectorAll('[data-feel]'));
  const feelCaptionText = document.getElementById('feelCaptionText');
  const sliderStateLabel = document.getElementById('sliderStateLabel');
  const liveCurve = document.getElementById('liveCurve');
  const liveArea = document.getElementById('liveArea');
  const bassDot = document.getElementById('bassDot');
  const volumeNotches = document.getElementById('volumeNotches');

  const readoutBass = document.getElementById('readoutBass');
  const readoutBassSub = document.getElementById('readoutBassSub');
  const readoutVol = document.getElementById('readoutVol');
  const readoutVolSub = document.getElementById('readoutVolSub');
  const readoutDyn = document.getElementById('readoutDyn');
  const readoutDynSub = document.getElementById('readoutDynSub');

  const NOTCH_COUNT = 36;
  const notchEls = [];
  if (volumeNotches) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < NOTCH_COUNT; i++) {
      const s = document.createElement('span');
      frag.appendChild(s);
      notchEls.push(s);
    }
    volumeNotches.appendChild(frag);
  }

  function lerp(a, b, p) { return a + (b - a) * p; }

  function updateFeel(val) {
    const p = Math.min(1, Math.max(0, val / 100));
    feelSlider.style.setProperty('--axis-pct', `${val}%`);
    document.documentElement.style.setProperty('--specimen-wght', String(Math.round(lerp(560, 800, p))));

    const y0 = lerp(106, 40, p);
    const y1 = lerp(102, 34, p);
    const y2 = lerp(74, 32, p);
    const y3 = lerp(56, 36, p);
    const y4 = lerp(58, 30, p);
    const y5 = lerp(68, 34, p);

    const d = `M 0 ${y0.toFixed(1)} C 36 ${y1.toFixed(1)}, 70 ${lerp(100, 32, p).toFixed(1)}, 108 ${y2.toFixed(1)} C 144 ${y3.toFixed(1)}, 194 ${lerp(56, 38, p).toFixed(1)}, 270 ${y4.toFixed(1)} C 360 ${lerp(60, 28, p).toFixed(1)}, 440 ${lerp(64, 31, p).toFixed(1)}, 540 ${y5.toFixed(1)}`;
    liveCurve.setAttribute('d', d);
    liveArea.setAttribute('d', `${d} L 540 112 L 0 112 Z`);
    bassDot.setAttribute('cx', lerp(108, 34, p).toFixed(1));
    bassDot.setAttribute('cy', lerp(74, 36, p).toFixed(1));

    const isNl = p >= 0.5;
    feelCaptionText.textContent = t(isNl ? 'feel_cap_nl' : 'feel_cap_st');
    sliderStateLabel.textContent = t(isNl ? 'feel_nl' : 'feel_stock');
    readoutBass.textContent = t(isNl ? 'r_bass_nl' : 'r_bass_st');
    readoutBassSub.textContent = t(isNl ? 'r_bass_nl_s' : 'r_bass_st_s');
    readoutVol.textContent = t(isNl ? 'r_vol_nl' : 'r_vol_st');
    readoutVolSub.textContent = t(isNl ? 'r_vol_nl_s' : 'r_vol_st_s');
    readoutDyn.textContent = t(isNl ? 'r_dyn_nl' : 'r_dyn_st');
    readoutDynSub.textContent = t(isNl ? 'r_dyn_nl_s' : 'r_dyn_st_s');

    const activeNotches = Math.max(8, Math.round(lerp(10, NOTCH_COUNT, p)));
    notchEls.forEach((n, idx) => {
      const lit = idx < activeNotches;
      n.classList.toggle('is-lit', lit && idx < activeNotches - 3);
      n.classList.toggle('is-accent', lit && idx >= activeNotches - 3);
    });

    feelButtons.forEach((btn) => {
      const target = Number(btn.dataset.feel);
      btn.setAttribute('aria-pressed', String(Math.abs(target - val) <= 25));
    });
  }

  feelSlider.addEventListener('input', (e) => updateFeel(Number(e.target.value)));
  feelButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.feel);
      feelSlider.value = String(target);
      updateFeel(target);
    });
  });

  /* ================= 5. WALKTHROUGH TABS, SWITCHES & DOLBY TONE ================= */
  const walkTabs = document.querySelectorAll('[data-walk]');
  const walkPanels = document.querySelectorAll('.walk-panel');
  walkTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.walk;
      walkTabs.forEach((b) => {
        const active = b === tab;
        b.setAttribute('aria-selected', String(active));
        b.setAttribute('aria-pressed', String(active));
      });
      walkPanels.forEach((p) => p.classList.toggle('is-active', p.id === `walk-${id}`));
      if (typeof tab.scrollIntoView === 'function') {
        tab.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  });

  document.querySelectorAll('.toggle-btn').forEach((sw) => {
    sw.addEventListener('click', () => {
      const next = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(next));
    });
  });

  const TONES = {
    neutral: { d: 'M 0 56 C 75 56, 145 56, 210 56 C 275 56, 345 56, 420 56', p1: [84, 56], p2: [310, 56] },
    warm: { d: 'M 0 26 C 55 24, 96 34, 155 54 C 225 60, 305 56, 420 48', p1: [74, 28], p2: [310, 55] },
    voice: { d: 'M 0 64 C 65 62, 130 58, 210 30 C 280 28, 340 48, 420 54', p1: [210, 30], p2: [330, 46] }
  };
  const toneCurve = document.getElementById('toneCurve');
  const toneDot1 = document.getElementById('toneDot1');
  const toneDot2 = document.getElementById('toneDot2');
  document.querySelectorAll('[data-tone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cfg = TONES[btn.dataset.tone];
      if (!cfg) return;
      document.querySelectorAll('[data-tone]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      toneCurve.setAttribute('d', cfg.d);
      toneDot1.setAttribute('cx', cfg.p1[0]); toneDot1.setAttribute('cy', cfg.p1[1]);
      toneDot2.setAttribute('cx', cfg.p2[0]); toneDot2.setAttribute('cy', cfg.p2[1]);
    });
  });

  /* ================= 6. COOKIE SEAL SPIN & FAQ ACCORDION ================= */
  let sealAngle = 0;
  const cookieSealBg = document.getElementById('cookieSealBg');
  document.getElementById('cookieSealBtn')?.addEventListener('click', () => {
    sealAngle += 90;
    if (cookieSealBg) cookieSealBg.style.transform = `rotate(${sealAngle}deg)`;
  });

  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.contains('is-open');
      item.classList.toggle('is-open', !open);
      btn.setAttribute('aria-expanded', String(!open));
    });
  });

  applyLanguage(currentLang);
})();
