(() => {
  'use strict';
  if (document.getElementById('pt-program-news')) return;
  const NEWS = {
  "salesmanager": {
    "ru": [
      "<li data-news=\"sales-manager-2026-12-03\"><span class=\"newsMeta\">03.12.2026 · обновление программы</span><a href=\"https://governorv.github.io/SalesManager/?lang=ru#features\"><b>Продажник: от план–факта до выполнения заказа.</b></a> Добавлены зафиксированный прогноз и план–факт с частичными отгрузками, история закупочных цен, полная стоимость, прибыль и маржа. Подбор совместимых партий, распределение портфеля по мощностям, рейтинги производителей и заказчиков, сохраняемый порог рейтинга (без исключения поставщиков без оценки). Актуальные запросы и предложения отделены от выполненных заказов. Доступны этапы исполнения и напоминания, запросы цен с предпросмотром и журналом, исходы версий КП, аналитика отказов и черновики договора со спецификацией в DOCX. Кабинет производителя требует отдельного развёртывания; ответы менеджер переносит вручную. Подробности распределены по разделам сайта, руководство обновлено.</li>",
      "<li data-news=\"sales-manager-2026-11-30\"><span class=\"newsMeta\">30.11.2026 · новая программа</span><a href=\"https://governorv.github.io/SalesManager/?lang=ru\"><b>Продажник — заказы на упаковку, производители и коммерческие предложения.</b></a> Программа объединяет базу заказчиков и производителей упаковки, заказы с несколькими изделиями и предложения поставщиков. В карточках хранятся конструкции, размеры, тиражи, картон, печать, адреса, сроки и стадии. Двухуровневые списки показывают заказы выбранного заказчика и предложения выбранного производителя. Сравнивайте цены и стоимость оснастки, формируйте КП по шаблону с наценкой и реквизитами компании. Доступны импорт из Excel, создание заказа из письма после проверки и почтовый помощник IMAP; автоматически созданные заказы получают статус «Не проверен». Аналитика показывает число заказов и тиражи по стадиям; прогноз помогает оценить будущий спрос по заказчикам. Есть справочник конструкций и готовых штампов, запуск установленных инструментов PackTuning и передача поддерживаемых параметров в PRO-модули. Интерфейс на 10 языках. На сайте — реальные скриншоты, руководство и контакты. Бессрочная покупка — 16 990 ₽; аренда на 1 год — 9 990 ₽; на 1 месяц — 990 ₽.</li>"
    ],
    "en": [
      "<li data-news=\"sales-manager-2026-12-03\"><span class=\"newsMeta\">3 Dec 2026 · software update</span><a href=\"https://governorv.github.io/SalesManager/?lang=en#features\"><b>Sales Manager: from plan versus actual to order fulfilment.</b></a> Added frozen forecasts and plan-versus-actual reporting with partial shipments, purchase price history, total cost, profit and margin. Compatible production batches, capacity-aware portfolio allocation, manufacturer and customer ratings, and a saved minimum rating that retains unrated suppliers. Active enquiries and offers are separated from completed orders. Includes fulfilment stages and reminders, RFQ previews and sending logs, quotation version outcomes, refusal analytics and draft contracts with specifications in DOCX. The manufacturer portal requires separate deployment; managers transfer replies manually. Details are distributed across the product page and the user guide is updated.</li>",
      "<li data-news=\"sales-manager-2026-11-30\"><span class=\"newsMeta\">30 Nov 2026 · new software</span><a href=\"https://governorv.github.io/SalesManager/?lang=en\"><b>Sales Manager — packaging orders, manufacturers and commercial quotations.</b></a> Manage customers, packaging manufacturers, multi-item orders and supplier offers in one database. Record box types, dimensions, quantities, board, printing, addresses, deadlines and stages. Two-level lists show orders for the selected customer and offers from the selected manufacturer. Compare prices and tooling costs and generate customer quotations from a template with markup and company details. Import Excel data, review orders extracted from email and use the IMAP email assistant; automatically created orders are marked “Unchecked”. Analytics tracks order counts and quantities by stage, with customer demand forecasts, box-type and ready-die catalogs, installed PackTuning tool launch and supported parameter transfer to PRO editions. Ten interface languages. Actual screenshots, a user guide and contacts are available on the website. Perpetual purchase: 16,990 ₽; 1-year rental: 9,990 ₽; 1-month rental: 990 ₽. Prices are in Russian rubles.</li>"
    ]
  },
  "kdmplanner": {
    "ru": [
      "<li data-news=\"kdm-planner-2026-11-23\"><span class=\"newsMeta\">23.11.2026 · новая программа</span><a href=\"https://governorv.github.io/KDMPlanner/?lang=ru\"><b>Создана программа «Планировщик КДМ».</b></a> Планирование выпуска картоноделательной машины и операций ПРС, листорезки и ККМ. Графики с относительным и абсолютным временем, связанные схемы раскроя, материальный баланс, учёт запасов и ППР, PDF-отчёт. Интерфейс и руководство на 10 языках. Демо работает со встроенным примером из 16 заказов. Бессрочная лицензия 149 000 ₽, аренда на год 37 900 ₽ или на месяц 3 790 ₽.</li>"
    ],
    "en": [
      "<li data-news=\"kdm-planner-2026-11-23\"><span class=\"newsMeta\">23 Nov 2026 · new software</span><a href=\"https://governorv.github.io/KDMPlanner/?lang=en\"><b>Introducing Board Machine Planner.</b></a> Schedule board production, slitting, sheet cutting and gluing-machine operations. Relative and absolute time scales, linked cutting layouts, material balance, stock and maintenance, and PDF reports. Interface and guide in 10 languages. A 16-order sample is included in the demo. Perpetual license €1,490; annual rental €379; monthly rental €37.90.</li>"
    ]
  },
  "boxtypes": {
    "ru": [
      "<li data-news=\"shared-box-catalog-2026-11-21\"><span class=\"newsMeta\">21.11.2026 · общая база и новые конструкции</span><a href=\"https://governorv.github.io/BoxTypes/#gallery\"><b>Четыре новых типа ящиков и единая база для четырёх программ.</b></a> Добавлены овощные лотки 8-2 и 8-8, кондитерский лоток и коробка для пиццы: фотографии, параметрические развёртки и размеры. <a href=\"https://governorv.github.io/BoxTypes/\">Конструктор типов ящиков</a>, <a href=\"https://governorv.github.io/BoxPriceCalculator/\">Калькулятор гофроящиков</a>, <a href=\"https://governorv.github.io/Unificator/\">Унификатор</a> и <a href=\"https://governorv.github.io/GofroTechCard/\">Гофротехкарта</a> теперь используют единую базу типов ящиков — общие названия, коэффициенты и команды построения. Изменения конструкции достаточно сохранить в общей базе, чтобы использовать её в этих программах. Карточки новых типов опубликованы в галереях сайтов.</li>",
      "<li><span class=\"newsMeta\">31.08.2026 · новая программа</span><a href=\"https://governorv.github.io/BoxTypes/\"><b>Конструктор типов ящиков.</b></a> Опубликован новый инструмент для выбора, настройки и проектирования конструкций гофроящиков: 64 типа в библиотеке, параметрические формулы, редактор команд и интерактивная галерея развёрток.</li>"
    ],
    "en": [
      "<li data-news=\"shared-box-catalog-2026-11-21\"><span class=\"newsMeta\">21 Nov 2026 · shared catalog and new designs</span><a href=\"https://governorv.github.io/BoxTypes/?lang=en#gallery\"><b>Four new box styles and one shared catalog for four applications.</b></a> Added vegetable trays 8-2 and 8-8, a confectionery tray and a pizza box, with photographs, parametric dielines and dimensions. <a href=\"https://governorv.github.io/BoxTypes/?lang=en\">Box Type Designer</a>, <a href=\"https://governorv.github.io/BoxPriceCalculator/?lang=en\">Box Price Calculator</a>, <a href=\"https://governorv.github.io/Unificator/?lang=en\">Unificator</a> and <a href=\"https://governorv.github.io/GofroTechCard/?lang=en\">Corrugated Box Tech Card</a> now use one shared box-type database containing names, coefficients and drawing commands. Save a design change in the shared catalog to use it across these applications. The new styles are also available in the website galleries.</li>",
      "<li><span class=\"newsMeta\">31 Aug 2026 · new application</span><a href=\"https://governorv.github.io/BoxTypes/?lang=en\"><b>Corrugated Box Type Designer.</b></a> A new tool for selecting, configuring and designing corrugated box structures: 64 library styles, parametric formulas, a command editor and an interactive die-line gallery.</li>"
    ]
  },
  "boxpricecalculator": {
    "ru": [
      "<li data-news=\"shared-box-catalog-2026-11-21\"><span class=\"newsMeta\">21.11.2026 · общая база и новые конструкции</span><a href=\"https://governorv.github.io/BoxTypes/#gallery\"><b>Четыре новых типа ящиков и единая база для четырёх программ.</b></a> Добавлены овощные лотки 8-2 и 8-8, кондитерский лоток и коробка для пиццы: фотографии, параметрические развёртки и размеры. <a href=\"https://governorv.github.io/BoxTypes/\">Конструктор типов ящиков</a>, <a href=\"https://governorv.github.io/BoxPriceCalculator/\">Калькулятор гофроящиков</a>, <a href=\"https://governorv.github.io/Unificator/\">Унификатор</a> и <a href=\"https://governorv.github.io/GofroTechCard/\">Гофротехкарта</a> теперь используют единую базу типов ящиков — общие названия, коэффициенты и команды построения. Изменения конструкции достаточно сохранить в общей базе, чтобы использовать её в этих программах. Карточки новых типов опубликованы в галереях сайтов.</li>",
      "<li><span class=\"newsMeta\">10.06.2026 · PackTalks</span><a href=\"https://governorv.github.io/BoxPriceCalculator/#ru\"><b>Калькулятор гофроящиков.</b></a> Опубликованы обновлённые презентация и демоверсия; в текущей версии работает обратный выбор размеров из ГОСТа.</li>"
    ],
    "en": [
      "<li data-news=\"shared-box-catalog-2026-11-21\"><span class=\"newsMeta\">21 Nov 2026 · shared catalog and new designs</span><a href=\"https://governorv.github.io/BoxTypes/?lang=en#gallery\"><b>Four new box styles and one shared catalog for four applications.</b></a> Added vegetable trays 8-2 and 8-8, a confectionery tray and a pizza box, with photographs, parametric dielines and dimensions. <a href=\"https://governorv.github.io/BoxTypes/?lang=en\">Box Type Designer</a>, <a href=\"https://governorv.github.io/BoxPriceCalculator/?lang=en\">Box Price Calculator</a>, <a href=\"https://governorv.github.io/Unificator/?lang=en\">Unificator</a> and <a href=\"https://governorv.github.io/GofroTechCard/?lang=en\">Corrugated Box Tech Card</a> now use one shared box-type database containing names, coefficients and drawing commands. Save a design change in the shared catalog to use it across these applications. The new styles are also available in the website galleries.</li>",
      "<li><span class=\"newsMeta\">10 Jun 2026 · PackTalks</span><a href=\"https://governorv.github.io/BoxPriceCalculator/#en\"><b>Box Price Calculator.</b></a> An updated presentation and demo were published; the current version also selects GOST dimensions.</li>"
    ]
  },
  "unificator": {
    "ru": [
      "<li data-news=\"shared-box-catalog-2026-11-21\"><span class=\"newsMeta\">21.11.2026 · общая база и новые конструкции</span><a href=\"https://governorv.github.io/BoxTypes/#gallery\"><b>Четыре новых типа ящиков и единая база для четырёх программ.</b></a> Добавлены овощные лотки 8-2 и 8-8, кондитерский лоток и коробка для пиццы: фотографии, параметрические развёртки и размеры. <a href=\"https://governorv.github.io/BoxTypes/\">Конструктор типов ящиков</a>, <a href=\"https://governorv.github.io/BoxPriceCalculator/\">Калькулятор гофроящиков</a>, <a href=\"https://governorv.github.io/Unificator/\">Унификатор</a> и <a href=\"https://governorv.github.io/GofroTechCard/\">Гофротехкарта</a> теперь используют единую базу типов ящиков — общие названия, коэффициенты и команды построения. Изменения конструкции достаточно сохранить в общей базе, чтобы использовать её в этих программах. Карточки новых типов опубликованы в галереях сайтов.</li>",
      "<li><span class=\"newsMeta\">08.09.2026 · новая программа</span><a href=\"https://governorv.github.io/Unificator/\"><b>Унификатор гофроящиков.</b></a> Создана отдельная программа для подбора одного общего ящика для группы изделий. Она учитывает ГОСТы, ограничения, конструкцию FEFCO и стоимость материала, сравнивает стандартный и улучшенный варианты и формирует отчёты.</li>"
    ],
    "en": [
      "<li data-news=\"shared-box-catalog-2026-11-21\"><span class=\"newsMeta\">21 Nov 2026 · shared catalog and new designs</span><a href=\"https://governorv.github.io/BoxTypes/?lang=en#gallery\"><b>Four new box styles and one shared catalog for four applications.</b></a> Added vegetable trays 8-2 and 8-8, a confectionery tray and a pizza box, with photographs, parametric dielines and dimensions. <a href=\"https://governorv.github.io/BoxTypes/?lang=en\">Box Type Designer</a>, <a href=\"https://governorv.github.io/BoxPriceCalculator/?lang=en\">Box Price Calculator</a>, <a href=\"https://governorv.github.io/Unificator/?lang=en\">Unificator</a> and <a href=\"https://governorv.github.io/GofroTechCard/?lang=en\">Corrugated Box Tech Card</a> now use one shared box-type database containing names, coefficients and drawing commands. Save a design change in the shared catalog to use it across these applications. The new styles are also available in the website galleries.</li>",
      "<li><span class=\"newsMeta\">8 Sep 2026 · new application</span><a href=\"https://governorv.github.io/Unificator/?lang=en\"><b>Corrugated Box Unifier.</b></a> A dedicated application now selects one shared box for a product group. It accounts for standards, constraints, FEFCO construction and material cost, compares standard and improved options, and prepares reports.</li>"
    ]
  },
  "gofrotechcard": {
    "ru": [
      "<li data-news=\"shared-box-catalog-2026-11-21\"><span class=\"newsMeta\">21.11.2026 · общая база и новые конструкции</span><a href=\"https://governorv.github.io/BoxTypes/#gallery\"><b>Четыре новых типа ящиков и единая база для четырёх программ.</b></a> Добавлены овощные лотки 8-2 и 8-8, кондитерский лоток и коробка для пиццы: фотографии, параметрические развёртки и размеры. <a href=\"https://governorv.github.io/BoxTypes/\">Конструктор типов ящиков</a>, <a href=\"https://governorv.github.io/BoxPriceCalculator/\">Калькулятор гофроящиков</a>, <a href=\"https://governorv.github.io/Unificator/\">Унификатор</a> и <a href=\"https://governorv.github.io/GofroTechCard/\">Гофротехкарта</a> теперь используют единую базу типов ящиков — общие названия, коэффициенты и команды построения. Изменения конструкции достаточно сохранить в общей базе, чтобы использовать её в этих программах. Карточки новых типов опубликованы в галереях сайтов.</li>",
      "<li><span class=\"newsMeta\">16.08.2026 · PackTalks</span><a href=\"https://governorv.github.io/GofroTechCard/?lang=ru\"><b>ГофроТехКарта PRO.</b></a> Добавлено подключение Паллетировщика и расширен набор параметрических конструкций гофроящиков.</li>"
    ],
    "en": [
      "<li data-news=\"shared-box-catalog-2026-11-21\"><span class=\"newsMeta\">21 Nov 2026 · shared catalog and new designs</span><a href=\"https://governorv.github.io/BoxTypes/?lang=en#gallery\"><b>Four new box styles and one shared catalog for four applications.</b></a> Added vegetable trays 8-2 and 8-8, a confectionery tray and a pizza box, with photographs, parametric dielines and dimensions. <a href=\"https://governorv.github.io/BoxTypes/?lang=en\">Box Type Designer</a>, <a href=\"https://governorv.github.io/BoxPriceCalculator/?lang=en\">Box Price Calculator</a>, <a href=\"https://governorv.github.io/Unificator/?lang=en\">Unificator</a> and <a href=\"https://governorv.github.io/GofroTechCard/?lang=en\">Corrugated Box Tech Card</a> now use one shared box-type database containing names, coefficients and drawing commands. Save a design change in the shared catalog to use it across these applications. The new styles are also available in the website galleries.</li>",
      "<li><span class=\"newsMeta\">16 Aug 2026 · PackTalks</span><a href=\"https://governorv.github.io/GofroTechCard/?lang=en\"><b>GofroTechCard PRO.</b></a> Palletizer connectivity and a larger collection of parametric corrugated-box structures were added.</li>"
    ]
  },
  "limitload": {
    "ru": [
      "<li><span class=\"newsMeta\">18.11.2026 · обновление программы</span><a href=\"https://governorv.github.io/limitload/#updates\"><b>Предельная нагрузка: сравнение расчётов и выбор редакции ГОСТа.</b></a> Добавлены предыдущие значения и цветные разности всех результатов, включая стоимость ящика и доставки. Редакцию ГОСТ 1990/2014 можно выбрать для строки максимальной нагрузки. Обновлена передача массы брутто, типа картона и условий в ГОСТ 9142-2014; тип картона и профиль согласуются автоматически. На странице программы доступен новый установщик демоверсии.</li>",
      "<li><span class=\"newsMeta\">01.10.2026 · новая программа</span><a href=\"https://governorv.github.io/limitload/?lang=ru\"><b>Предельная нагрузка.</b></a> Создана программа для расчёта прочности и несущей способности гофроящиков. Прямая задача рассчитывает нагрузку, ECT и сжатие; обратная — минимальный и максимальный ВСТ, несущую способность и число ящиков в штабеле. Учитываются влажность, условия хранения и поддержка продукции; доступны статистические испытания и отчёты.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">18 Nov 2026 · software update</span><a href=\"https://governorv.github.io/limitload/?lang=en#updates\"><b>Ultimate Load: result comparison and GOST edition selection.</b></a> Previous values and colour-coded differences now cover all results, including box and delivery costs. Select GOST 1990 or 2014 for the maximum-load row. Gross mass, board type and conditions are passed to GOST 9142-2014, and board type and flute update together. A new demo installer is available on the application page.</li>",
      "<li><span class=\"newsMeta\">1 Oct 2026 · new application</span><a href=\"https://governorv.github.io/limitload/?lang=en\"><b>Ultimate Load.</b></a> A new application calculates corrugated box strength and load capacity. The direct calculation provides load, ECT and compression strength; the inverse calculation gives minimum and maximum BCT, load capacity and the number of boxes in a stack. It accounts for humidity, storage conditions and product support, with statistical trials and reports.</li>"
    ]
  },
  "rotarymachine": {
    "ru": [
      "<li><span class=\"newsMeta\">15.11.2026 · новая программа</span><a href=\"https://governorv.github.io/RotaryMachine/?lang=ru\"><b>Создана программа «Ротационный станок».</b></a> Планирование продольной и поперечной высечки и сборки перегородок с учётом станков, экземпляров штампов, переналадок и рабочих календарей. Доступны таблица операций с сортировкой и фильтрами, цветная диаграмма Ганта и контроль сроков. На сайте — описание, интерфейс и цены: бессрочная лицензия на одно рабочее место 79 000 ₽, аренда на год 19 900 ₽ или на месяц 1 990 ₽.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">15 Nov 2026 · new software</span><a href=\"https://governorv.github.io/RotaryMachine/?lang=en\"><b>Introducing Rotary Machine.</b></a> Plans longitudinal and transverse partition cutting and assembly with machines, individual dies, changeovers and work calendars. Includes sortable, filterable operation tables, a colour-coded Gantt chart and due-date tracking. The website provides details, interface examples and pricing: €790 for a perpetual single-workstation licence, €199 for annual rental or €19.90 for monthly rental.</li>"
    ]
  },
  "gratings": {
    "ru": [
      "<li><span class=\"newsMeta\">22.10.2026 · новая программа</span><a href=\"https://governorv.github.io/gratings/\"><b>Самосборные решётки.</b></a> Создана программа расчёта самосборных перегородок: чертежи деталей с размерами и пазами, размеры пачки и схема укладки на поддон. Доступны PDF-отчёт со всеми изображениями, открытие и сохранение JSON, передача исходных данных параметром и интерфейс на 10 языках. На сайте — демоверсия, скриншоты, примеры и цены Standard и аренды.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">22 Oct 2026 · new software</span><a href=\"https://governorv.github.io/gratings/?lang=en\"><b>Self-assembly Dividers.</b></a> New software calculates self-assembly partitions with dimensioned drawings and slots, bundle sizes and pallet layouts. Includes PDF reports with all diagrams, JSON import/export and command-line input, and 10 interface languages. The website provides demos, screenshots, examples and Standard purchase and rental pricing.</li>"
    ]
  },
  "prs": {
    "ru": [
      "<li><span class=\"newsMeta\">20.10.2026 · новая программа</span><a href=\"https://governorv.github.io/prs/\"><b>Раскройщик ПРС.</b></a> Новая программа строит план продольного раскроя полотна на рулоны с учётом заказов, числа и толщины ножей, скорости, переналадок и сроков. Доступны максимальная длина, минимальная обрезь и минимальное опоздание, наглядные схемы полос, импорт XLSX/CSV, экспорт плана и отчёты PDF/HTML. Интерфейс и руководство — на 10 языках. На сайте опубликованы русские и английские скриншоты, примеры отчётов и цены.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">20 Oct 2026 · new software</span><a href=\"https://governorv.github.io/prs/?lang=en\"><b>Roll Slitting Optimizer.</b></a> New software builds web slitting plans based on orders, knife count and thickness, speed, setups and due dates. Includes maximum length, minimum trim and minimum lateness criteria, visual strip layouts, XLSX/CSV import, plan export and PDF/HTML reports. The interface and user guide support 10 languages. The website includes Russian and English screenshots, sample reports and pricing.</li>"
    ]
  },
  "boxpalletizer": {
    "ru": [
      "<li><span class=\"newsMeta\">16.10.2026 · обновление программы</span><a href=\"https://governorv.github.io/BoxPalletizer/#ru-transport-package\"><b>Паллетировщик — транспортный пакет.</b></a> Добавлен расчёт паллет для ящиков/лотков, прокладок и перегородок с учётом комплектности и транзитных норм отгрузки. Подбор числа заготовок в пачке помогает выбрать подходящий вариант укладки. Общая таблица и цветная 3D-схема показывают совместную загрузку паллет разных изделий в контейнер. Технологическая карта объединяет параметры паллет, состав комплекта и схему загрузки. На странице программы — скриншоты расчёта и карты.</li>",
      "<li><span class=\"newsMeta\">05.09.2026 · PackTalks</span><a href=\"https://governorv.github.io/BoxPalletizer/#ru\"><b>Паллетировщик.</b></a> Добавлены расширенные настройки цветов схемы: отдельно для нечетных слоев, четных слоев и поддона. Новый режим просмотра слоев показывает один нечетный и один четный слой отдельно, без поддона и служебного текста, чтобы проще проверять связку и поворот укладки.</li>",
      "<li><span class=\"newsMeta\">01.07.2026 · PackTalks</span><a href=\"https://governorv.github.io/BoxPalletizer/#ru\"><b>Паллетировщик.</b></a> Выпущена PRO-версия с режимом дежурства: JSON-задания рассчитываются автоматически с сохранением отчёта и схемы укладки.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">16 Oct 2026 · product update</span><a href=\"https://governorv.github.io/BoxPalletizer/?lang=en#en-transport-package\"><b>Palletizer — Transport Package.</b></a> Added pallet calculations for boxes/trays, pads and dividers, accounting for set quantities and shipment quantities. Selection of the number of blanks per bundle helps choose a suitable stacking arrangement. A shared table and color-coded 3D view show mixed pallet loads in a container. The process sheet combines pallet parameters, set components and the loading diagram. Calculation and report screenshots are available on the product page.</li>",
      "<li><span class=\"newsMeta\">5 Sep 2026 · PackTalks</span><a href=\"https://governorv.github.io/BoxPalletizer/#en\"><b>Palletizer.</b></a> Extended diagram color settings have been added for odd layers, even layers and the pallet. The new layer view mode shows one odd and one even layer separately, without the pallet or overlay text, making layer linking and rotation easier to inspect.</li>",
      "<li><span class=\"newsMeta\">1 Jul 2026 · PackTalks</span><a href=\"https://governorv.github.io/BoxPalletizer/#en\"><b>Palletizer.</b></a> The PRO edition adds watch mode for automatic JSON jobs with saved reports and stacking diagrams.</li>"
    ]
  },
  "knifemeter": {
    "ru": [
      "<li><span class=\"newsMeta\">12.10.2026 · обновление PRO</span><a href=\"https://governorv.github.io/knifemeter/?lang=ru#watch-mode\"><b>Ножемер.</b></a> Добавлена отдельная PRO-версия с режимом дежурства. Каталог, имя входного JSON, интервал проверки и действие после расчёта настраиваются в программе; режим FEFCO или DWG/DXF и параметры задаются в самом JSON. Автоматически сохраняются PDF с чертежом и JSON результата. Успешные задания удаляются или архивируются; при ошибке исходный файл сохраняется, обработка приостанавливается, причина записывается в журнал. Настройки переведены на 10 языков, добавлена маркировка PRO.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">12 Oct 2026 · PRO update</span><a href=\"https://governorv.github.io/knifemeter/?lang=en#watch-mode\"><b>KnifeMeter.</b></a> A separate PRO edition adds watch mode. Configure the directory, input JSON filename, polling interval and post-processing action in the program; each JSON specifies FEFCO or DWG/DXF mode and calculation parameters. PDF reports with drawings and JSON results are saved automatically. Successful jobs are deleted or archived; on error the source is preserved, watching pauses, and the reason is logged. Settings are available in 10 languages, with PRO branding.</li>"
    ]
  },
  "rollslitter": {
    "ru": [
      "<li><span class=\"newsMeta\">09.10.2026 · новая программа</span><a href=\"https://governorv.github.io/rollslitter/\"><b>Раскройщик рулонов.</b></a> Новая программа подбирает схемы продольного раскроя на бобинорезке с учётом исходных рулонов и требуемых форматов. Рассчитывает отходы, время работы, себестоимость и прибыль; поддерживает импорт Excel, карты раскроя и XLSX-отчёты. На сайте доступны демоверсия, скриншоты и цены.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">9 Oct 2026 · new application</span><a href=\"https://governorv.github.io/rollslitter/?lang=en\"><b>Roll Slitter.</b></a> New software plans longitudinal slitting patterns from source rolls and required widths. Calculates waste, processing time, costs and profit, with Excel import, visual layouts and XLSX reports. The website includes a demo, screenshots and pricing.</li>"
    ]
  },
  "composer": {
    "ru": [
      "<li><span class=\"newsMeta\">04.10.2026 · новая программа</span><a href=\"https://governorv.github.io/composer/\"><b>Оптимальная композиция гофры.</b></a> Создана программа подбора лайнеров и флютинга по стоимости, массе и расчётной прочности трёхслойного картона. Доступны ручной расчёт массы и стоимости для 2, 3, 5 и 7 слоёв, график Парето, сравнение вариантов, PDF и Excel.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">4 Oct 2026 · new application</span><a href=\"https://governorv.github.io/composer/?lang=en\"><b>Optimal Corrugated Board Composition.</b></a> New software selects liners and fluting by cost, weight and calculated strength for three-layer board. Includes manual weight and cost calculations for 2, 3, 5 and 7 layers, a Pareto chart, comparison, PDF and Excel.</li>"
    ]
  },
  "packsizer": {
    "ru": [
      "<li><span class=\"newsMeta\">20.09.2026 · новая программа</span><a href=\"https://governorv.github.io/PackSizer/\"><b>Развесчик.</b></a> Создана программа «Развесчик» для оптимизации упаковки сыпучих продуктов. Она подбирает размеры мягких пачек и общие типоразмеры гофроящиков для ассортимента, рассчитывает укладку пачек в ящик, размещение ящиков на паллете и стоимость упаковки, сравнивает варианты и формирует PDF-отчёты.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">20 Sep 2026 · new application</span><a href=\"https://governorv.github.io/PackSizer/en.html\"><b>PackSizer.</b></a> PackSizer is a new application for optimizing bulk-product packaging. It selects soft-pack dimensions and shared corrugated box sizes for a product range, calculates pack arrangements, pallet loading and packaging costs, compares alternatives and generates PDF reports.</li>"
    ]
  },
  "pojas": {
    "ru": [
      "<li><span class=\"newsMeta\">24.04.2026 · PackTalks</span><a href=\"https://governorv.github.io/Pojas/?lang=ru\"><b>ПОЯС.</b></a> Комплекс и его модули для раскроя, упаковки и паллетизации получили отдельные страницы и демоверсии.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">24 Apr 2026 · PackTalks</span><a href=\"https://governorv.github.io/Pojas/?lang=en\"><b>POJAS.</b></a> The suite and its cutting, packing and palletizing modules received dedicated pages and demos.</li>"
    ]
  },
  "optpacker": {
    "ru": [
      "<li data-news=\"optpacker-size-optimization-2026-12-09\"><span class=\"newsMeta\">09.12.2026 · обновление программы</span><a href=\"https://governorv.github.io/OptPacker/?lang=ru#box-size-optimization\"><b>Фасовщик PRO: подбор размеров ящика по расходу гофрокартона.</b></a> Теперь можно выбрать любой тип ящика из каталога и подобрать его размеры по минимуму площади заготовки на изделие. Задайте диапазоны длины, ширины и высоты с отдельным шагом перебора для каждого размера, вес изделия и допустимый вес нетто. Программа выбирает размеры с минимальной площадью заготовки на одно изделие (м²/шт), учитывая укладку и ограничения выбранного типа ящика; по умолчанию — 0201. Найденные размеры подставляются в расчёт, а кнопка «Исходные размеры» позволяет вернуться к первоначальному варианту. Площадь заготовки выбранного типа и расход на изделие показываются также при обычном расчёте.</li>",
      "<li><span class=\"newsMeta\">30.06.2026 · PackTalks</span><a href=\"https://governorv.github.io/OptPacker/?lang=ru\"><b>Фасовщик.</b></a> Модуль оптимальной укладки изделий выделен из ПОЯС в самостоятельную программу; теперь он также выбирает ящики из ГОСТа.</li>"
    ],
    "en": [
      "<li data-news=\"optpacker-size-optimization-2026-12-09\"><span class=\"newsMeta\">9 Dec 2026 · software update</span><a href=\"https://governorv.github.io/OptPacker/?lang=en#box-size-optimization\"><b>OptPacker PRO: box size optimization by board area per item.</b></a> You can now choose any box style from the catalog and optimize its dimensions by minimum blank area per item. Set length, width and height ranges with an independent search step for each dimension, item weight and net weight limits. The program selects dimensions that minimize blank area per item (m²/item), respecting the packing layout and dimensional restrictions of the selected box style; the default is 0201. The best dimensions are applied and recalculated, while “Original dimensions” restores the starting values. The selected style’s blank area and area per item are also shown in regular calculations.</li>",
      "<li><span class=\"newsMeta\">30 Jun 2026 · PackTalks</span><a href=\"https://governorv.github.io/OptPacker/?lang=en\"><b>OptPacker.</b></a> The optimal in-box arrangement module became a standalone POJAS application and now also selects boxes from GOST.</li>"
    ]
  },
  "bottleoptimizer": {
    "ru": [
      "<li><span class=\"newsMeta\">20.07.2026 · PackTalks</span><a href=\"https://governorv.github.io/BottleOptimizer/?lang=ru&amp;v=2\"><b>Проектировщик бутылок.</b></a> Представлена оптимизация диаметра бутылки с учётом стоимости ящика, решётки и паллетной укладки.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">20 Jul 2026 · PackTalks</span><a href=\"https://governorv.github.io/BottleOptimizer/?lang=en&amp;v=2\"><b>Bottle Optimizer.</b></a> Bottle-diameter optimization now accounts for box, divider and pallet-layout costs.</li>"
    ]
  },
  "optcutting": {
    "ru": [
      "<li><span class=\"newsMeta\">23.06.2026 · PackTalks</span><a href=\"https://governorv.github.io/OptCutting/#ru\"><b>Раскройщик.</b></a> Новая версия учитывает комплектность заказов, время готовности комплекта и просрочки; добавлена передача заказов в PRO-модули.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">23 Jun 2026 · PackTalks</span><a href=\"https://governorv.github.io/OptCutting/#en\"><b>OptCutting.</b></a> The new version tracks order sets, set readiness and delays, and transfers jobs to calculation PRO modules.</li>"
    ]
  },
  "dbsearch": {
    "ru": [
      "<li><span class=\"newsMeta\">Страница программы</span><a href=\"https://governorv.github.io/DBSearch/#ru\"><b>Поисковик по базам данных.</b></a> Поиск охватывает объекты и код MS SQL Server, а также данные связанных серверов MySQL и PostgreSQL.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">Product page</span><a href=\"https://governorv.github.io/DBSearch/#en\"><b>Database Search.</b></a> Search covers MS SQL Server objects and code plus data on linked MySQL and PostgreSQL servers.</li>"
    ]
  },
  "licman": {
    "ru": [
      "<li><span class=\"newsMeta\">Страница программы</span><a href=\"https://governorv.github.io/Licman/#ru\"><b>Менеджер лицензий.</b></a> Централизованный реестр контролирует сроки, ответственных и готовит уведомления о продлении.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">Product page</span><a href=\"https://governorv.github.io/Licman/#en\"><b>License Manager.</b></a> The centralized register tracks expiry dates and owners and prepares renewal reminders.</li>"
    ]
  },
  "truckloader-site": {
    "ru": [
      "<li><span class=\"newsMeta\">10.06.2026 · PackTalks</span><a href=\"https://governorv.github.io/truckloader-site/?lang=ru\"><b>TruckLoader.</b></a> Представлен расчёт загрузки поддонов в автофургон или контейнер с подбором ориентации и наглядными схемами.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">10 Jun 2026 · PackTalks</span><a href=\"https://governorv.github.io/truckloader-site/?lang=en\"><b>TruckLoader.</b></a> Truck and container pallet loading was introduced with orientation selection and clear layouts.</li>"
    ]
  },
  "palletizer-site": {
    "ru": [
      "<li><span class=\"newsMeta\">Страница программы</span><a href=\"https://governorv.github.io/palletizer-site/#ru\"><b>Паллетировщик плит.</b></a> Доступны импорт заявок из Excel, контроль веса и высоты, прогресс расчёта и печатные раскладки.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">Product page</span><a href=\"https://governorv.github.io/palletizer-site/#en\"><b>Sheet Palletizer.</b></a> Excel order import, weight and height checks, calculation progress and printable layouts are available.</li>"
    ]
  },
  "gost": {
    "ru": [
      "<li><span class=\"newsMeta\">02.06.2026 · PackTalks</span><a href=\"https://governorv.github.io/gost/?lang=ru\"><b>Расчёт нагрузки по ГОСТ 9142-2014.</b></a> Выпущена версия по более свежему ГОСТ 9142-2014 с PDF-отчётом; затем добавлена интеграция со Справочником.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">2 Jun 2026 · PackTalks</span><a href=\"https://governorv.github.io/gost/?lang=en\"><b>GOST 9142-2014 Load Calculator.</b></a> A newer GOST 9142-2014 version with PDF reporting was released and later connected to the Standards Guide.</li>"
    ]
  },
  "standards": {
    "ru": [
      "<li><span class=\"newsMeta\">25.08.2026 · PackTalks</span><a href=\"https://governorv.github.io/Standards/?lang=ru\"><b>Справочник ГОСТов.</b></a> Опубликована демоверсия; программа объединяет размерные ряды, PDF-документы и выбор ящиков для PackTuning.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">25 Aug 2026 · PackTalks</span><a href=\"https://governorv.github.io/Standards/?lang=en\"><b>GOST Standards Guide.</b></a> The demo is now available; the application combines dimensional series, PDFs and PackTuning box selection.</li>"
    ]
  },
  "gostbundle": {
    "ru": [
      "<li><span class=\"newsMeta\">Август 2026 · новости проекта</span><a href=\"https://governorv.github.io/GOSTBundle/?lang=ru\"><b>Комплект «ГОСТы».</b></a> Справочник и расчёт предельной нагрузки объединены в комплект стоимостью 15 900 ₽.</li>"
    ],
    "en": [
      "<li><span class=\"newsMeta\">August 2026 · project news</span><a href=\"https://governorv.github.io/GOSTBundle/?lang=en\"><b>GOST Bundle.</b></a> The Standards Guide and maximum load calculation are now offered together for €159.</li>"
    ]
  }
};
  const PRICE_PLANS = {
  "boxpalletizer": {
    "title": {
      "ru": "Паллетировщик",
      "en": "Box Palletizer"
    },
    "path": "BoxPalletizer/",
    "prices": [
      {
        "edition": "Standard",
        "rub": 69900
      },
      {
        "edition": "PRO",
        "rub": 99900
      }
    ]
  },
  "optcutting": {
    "title": {
      "ru": "Раскройщик",
      "en": "OptCutting"
    },
    "path": "OptCutting/",
    "prices": [
      {
        "edition": "",
        "rub": 119000
      }
    ]
  },
  "optpacker": {
    "title": {
      "ru": "Фасовщик",
      "en": "Box Packing Optimizer"
    },
    "path": "OptPacker/",
    "prices": [
      {
        "edition": "Standard",
        "rub": 79900
      },
      {
        "edition": "PRO",
        "rub": 119000
      }
    ]
  },
  "unificator": {
    "title": {
      "ru": "Унификатор гофроящиков",
      "en": "Corrugated Box Unifier"
    },
    "path": "Unificator/",
    "prices": [
      {
        "edition": "",
        "rub": 169000
      }
    ]
  },
  "gofrotechcard": {
    "title": {
      "ru": "ГофроТехКарта",
      "en": "Corrugated Box Tech Card"
    },
    "path": "GofroTechCard/",
    "prices": [
      {
        "edition": "Standard",
        "rub": 119000
      },
      {
        "edition": "PRO",
        "rub": 149000
      }
    ]
  },
  "boxpricecalculator": {
    "title": {
      "ru": "Калькулятор гофроящиков",
      "en": "Box Price Calculator"
    },
    "path": "BoxPriceCalculator/",
    "prices": [
      {
        "edition": "Standard",
        "rub": 69900
      }
    ]
  },
  "bottleoptimizer": {
    "title": {
      "ru": "Проектировщик бутылок",
      "en": "Bottle Optimizer"
    },
    "path": "BottleOptimizer/",
    "prices": [
      {
        "edition": "Standard",
        "rub": 79900
      },
      {
        "edition": "PRO",
        "rub": 119000
      }
    ]
  },
  "truckloader-site": {
    "title": {
      "ru": "TruckLoader",
      "en": "TruckLoader"
    },
    "path": "truckloader-site/",
    "prices": [
      {
        "edition": "",
        "rub": 79900
      }
    ]
  },
  "rollslitter": {
    "title": {
      "ru": "Раскройщик рулонов",
      "en": "Roll Slitter"
    },
    "path": "rollslitter/",
    "prices": [
      {
        "edition": "",
        "rub": 79900
      }
    ]
  },
  "packsizer": {
    "title": {
      "ru": "Развесчик",
      "en": "PackSizer"
    },
    "path": "PackSizer/",
    "prices": [
      {
        "edition": "",
        "rub": 44900
      }
    ]
  },
  "palletizer-site": {
    "title": {
      "ru": "Паллетировщик плит",
      "en": "Sheet Palletizer"
    },
    "path": "palletizer-site/",
    "prices": [
      {
        "edition": "",
        "rub": 39900
      }
    ]
  },
  "boxtypes": {
    "title": {
      "ru": "Конструктор типов ящиков",
      "en": "Box Type Designer"
    },
    "path": "BoxTypes/",
    "prices": [
      {
        "edition": "",
        "rub": 44900
      }
    ]
  },
  "standards": {
    "title": {
      "ru": "Справочник ГОСТов",
      "en": "GOST Standards Guide"
    },
    "path": "Standards/",
    "prices": [
      {
        "edition": "",
        "rub": 11900
      }
    ]
  },
  "gost": {
    "title": {
      "ru": "Расчёт нагрузки по ГОСТ",
      "en": "GOST Load Calculator"
    },
    "path": "gost/",
    "prices": [
      {
        "edition": "",
        "rub": 11900
      }
    ]
  },
  "gostbundle": {
    "title": {
      "ru": "Комплект «ГОСТы»",
      "en": "GOST Bundle"
    },
    "path": "GOSTBundle/",
    "prices": [
      {
        "edition": "",
        "rub": 19900
      }
    ]
  },
  "start": {
    "title": {
      "ru": "Производитель — Старт",
      "en": "Manufacturer — Start"
    },
    "path": "Start/",
    "prices": [
      {
        "edition": "",
        "rub": 239000
      }
    ]
  },
  "business": {
    "title": {
      "ru": "Производитель — Бизнес",
      "en": "Manufacturer — Business"
    },
    "path": "Business/",
    "prices": [
      {
        "edition": "",
        "rub": 389000
      }
    ]
  },
  "pro": {
    "title": {
      "ru": "Производитель — ПРО",
      "en": "Manufacturer — PRO"
    },
    "path": "Pro/",
    "prices": [
      {
        "edition": "",
        "rub": 849000
      }
    ]
  },
  "consumerstart": {
    "title": {
      "ru": "Потребитель — Старт",
      "en": "Consumer — Start"
    },
    "path": "ConsumerStart/",
    "prices": [
      {
        "edition": "",
        "rub": 199000
      }
    ]
  },
  "consumerbusiness": {
    "title": {
      "ru": "Потребитель — Бизнес",
      "en": "Consumer — Business"
    },
    "path": "ConsumerBusiness/",
    "prices": [
      {
        "edition": "",
        "rub": 349000
      }
    ]
  },
  "consumerpro": {
    "title": {
      "ru": "Потребитель — ПРО",
      "en": "Consumer — PRO"
    },
    "path": "ConsumerPro/",
    "prices": [
      {
        "edition": "",
        "rub": 549000
      }
    ]
  }
};
  const bundles = {
    start: ['optcutting','boxpricecalculator','gofrotechcard'],
    business: ['optcutting','boxpricecalculator','gofrotechcard','boxpalletizer','knifemeter','composer'],
    pro: ['optcutting','boxpricecalculator','gofrotechcard','boxpalletizer','knifemeter','composer','prs','rollslitter','boxtypes','unificator','gratings','limitload','truckloader-site','rotarymachine'],
    consumerstart: ['unificator','boxpalletizer','optpacker'],
    consumerbusiness: ['unificator','boxpalletizer','optpacker','truckloader-site','limitload','gratings'],
    consumerpro: ['unificator','boxpalletizer','optpacker','truckloader-site','limitload','gratings','packsizer','bottleoptimizer','boxpricecalculator'],
    gostbundle: ['gostbundle','standards','gost']
  };
  const authorRoutes = {'bottle-optimizer':'bottleoptimizer','box-designer':'boxtypes','box-palletizer':'boxpalletizer','box-price':'boxpricecalculator','db-search':'dbsearch','gost-load':'gost','license-manager':'licman','opt-cutting':'optcutting','opt-packer':'optpacker','portion-packer':'optpacker','sheet-palletizer':'palletizer-site','tech-card':'gofrotechcard','truck-loader':'truckloader-site'};
  const parts = location.pathname.toLowerCase().split('/').filter(Boolean);
  const route = parts[0];
  let keys;
  if (route === 'author') {
    if (parts.some(part => !['author','en','programs','index.html'].includes(part)) && !parts.includes('programs')) return;
    const slug = parts.includes('programs') ? parts[parts.indexOf('programs') + 1] : null;
    keys = slug && slug !== 'index.html' ? [authorRoutes[slug] || slug] : Object.keys(NEWS);
  } else keys = bundles[route] || (route === 'programcatalog' ? Object.keys(NEWS) : [route]);
  keys = keys.filter(key => NEWS[key]);
  if (!keys.length || /\/reports\//.test(location.pathname) || /USER_GUIDE\.html$/i.test(location.pathname)) return;

  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = '/assets/program-news.css?v=20261205-3';
  document.head.appendChild(style);
  const panel = document.createElement('aside');
  panel.id = 'pt-program-news';
  panel.className = 'pt-news';
  for (const lang of ['ru','en']) {
    const entries = [...new Set(keys.flatMap(key => NEWS[key][lang]))];
    // Dated announcements first, newest first; undated feature notes last.
    const stamp = html => {
      const text = html.replace(/<[^>]*>/g, ' ');
      const ru = text.match(/(\d{2})\.(\d{2})\.(\d{4})/);
      if (ru) return +`${ru[3]}${ru[2]}${ru[1]}`;
      const en = text.match(/(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})/);
      if (en) return +`${en[3]}${String(['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].indexOf(en[2])+1).padStart(2,'0')}${en[1].padStart(2,'0')}`;
      return 0;
    };
    entries.sort((a,b) => stamp(b)-stamp(a));
    const text = lang === 'ru'
      ? {title:'Новости',more:'Все новости',label:'Лента новостей программы'}
      : {title:'News',more:'All news',label:'Product news feed'};
    const compact = entries.map(html => {
      const item = document.createElement('div');
      item.innerHTML = html;
      const headline = item.querySelector('a:has(b)') || item.querySelector('a');
      const title = headline?.textContent.trim() || '';
      const href = headline?.getAttribute('href') || '/?lang=' + lang + '#catalogNews';
      item.querySelector('.newsMeta')?.remove();
      headline?.remove();
      const body = item.textContent.replace(/\s+/g, ' ').trim();
      const sentence = body.match(/^.*?[.!?](?:\s|$)/)?.[0].trim() || body;
      const summary = sentence.length > 220 ? sentence.slice(0, 217).replace(/\s+\S*$/, '') + '…' : sentence;
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = href;
      link.textContent = title;
      const description = document.createElement('p');
      description.textContent = summary;
      li.append(link, description);
      return li.outerHTML;
    });
    const plan = PRICE_PLANS[route] || (keys.length === 1 ? PRICE_PLANS[keys[0]] : null);
    const generalNotice = route === 'programcatalog' || (route === 'author' && keys.length > 1);
    if ((plan || generalNotice) && Date.now() < Date.UTC(2026, 11, 31, 22)) {
      const name = plan?.title[lang] || 'PackTuning';
      const prices = plan?.prices.map(p => (p.edition ? p.edition + ' — ' : '') + new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-US').format(p.rub) + ' ₽').join('; ');
      const priceTitle = lang === 'ru' ? name + ': повышение цен с 1 января' : name + ': price increases from 1 January';
      const priceSummary = plan
        ? (lang === 'ru'
          ? 'С 1 января 2027 года планируется новая стоимость бессрочной лицензии на одно рабочее место: ' + prices + '. Купите сейчас, пока действует текущая цена.'
          : 'Planned prices from 1 January 2027 for a perpetual single-workstation licence: ' + prices + ' (RUB). Buy now while the current price applies.')
        : (lang === 'ru'
          ? 'С 1 января 2027 года планируется повышение цен на 14 программ и 7 комплектов. Купите нужную программу сейчас, пока действуют текущие цены.'
          : 'Prices for 14 applications and 7 bundles are scheduled to rise from 1 January 2027. Buy now while current prices apply.');
      const priceBuy = lang === 'ru' ? 'Купить по текущей цене →' : 'Buy at the current price →';
      compact.unshift(`<li class="pt-news-price" data-news="price-increase-2027"><a href="#" data-pt-price-link>${priceTitle}</a><p>${priceSummary}</p><a class="pt-news-buy" href="#" data-pt-price-link>${priceBuy}</a></li>`);
    }
    const block = document.createElement('div');
    block.className = 'pt-news-' + lang;
    block.lang = lang;
    block.innerHTML = `<div class="pt-news-head"><h2>${text.title}</h2></div><div class="pt-news-scroll" tabindex="0" role="region" aria-label="${text.label}"><ul>${compact.join('')}</ul></div><a class="pt-news-more" href="/?lang=${lang}#catalogNews">${text.more} →</a>`;
    panel.appendChild(block);
  }
  // Composer supplies its full current announcement to the shared right-hand panel.
  const composerSource = route === 'composer' ? document.querySelector('.composer-news > article') : null;
  if (composerSource) {
    const sourcePanel = composerSource.closest('aside');
    const headings = [...sourcePanel.querySelectorAll(':scope > h2')];
    const history = document.createElement('article');
    history.id = 'news-2026-10-04';
    history.style.borderTop = '1px solid var(--line)';
    history.style.marginTop = '20px';
    history.style.paddingTop = '16px';
    for (const lang of ['ru','en']) {
      const block = document.createElement('div');
      block.dataset.lang = lang;
      block.innerHTML = '<ul style="list-style:none;margin:0;padding:0">' + NEWS.composer[lang].join('') + '</ul><a class="pt-news-more" href="/?lang=' + lang + '#catalogNews">' + (lang === 'ru' ? 'Все новости' : 'All news') + ' →</a>';
      history.appendChild(block);
    }
    const stream = document.createElement('div');
    stream.className = 'pt-news-scroll';
    stream.style.flex = '1';
    stream.style.minHeight = '0';
    stream.append(...sourcePanel.querySelectorAll(':scope > article'), history);
    panel.replaceChildren(...headings, stream);
    panel.style.display = 'flex';
    panel.style.flexDirection = 'column';
    panel.style.height = '560px';
    panel.classList.add('composer-news');
    sourcePanel.remove();
    const hero = document.querySelector('.hero-grid');
    if (hero) hero.style.display = 'block';
  }
  const layouts = new Map();
  for (const heading of document.querySelectorAll('h1')) {
    let intro = heading.closest('section');
    const main = heading.closest('main');
    if (main) {
      intro = heading;
      while (intro.parentElement !== main) intro = intro.parentElement;
    }
    const introGrid = heading.closest('.hero-grid, .heroGrid, .grid2, .hero-inner, .hero-content');
    if (introGrid) intro = introGrid;
    if (!intro || intro === document.body || intro.closest('.pt-news-layout')) continue;
    const layout = document.createElement('div');
    layout.className = 'pt-news-layout';
    intro.before(layout);
    const lead = document.createElement('div');
    lead.className = 'pt-news-lead';
    layout.appendChild(lead);
    lead.appendChild(intro);
    const language = main?.getAttribute('data-lang');
    layouts.set(language === 'en' || language === 'ru' ? language : 'both', layout);
  }
  if (!layouts.size) {
    const intro = document.querySelector('main > section');
    if (!intro) return;
    const layout = document.createElement('div');
    layout.className = 'pt-news-layout';
    intro.before(layout);
    intro.classList.add('pt-news-lead');
    layout.appendChild(intro);
    layouts.set('both', layout);
  }
  function currentPriceHref(lang) {
    const key = PRICE_PLANS[route] ? route : keys.length === 1 ? keys[0] : null;
    const special = {
      boxpalletizer: {ru:'ru-price',en:'en-pricing'},
      boxpricecalculator: {ru:'ru-pricing',en:'en-pricing'},
      gost: {ru:'ru-price',en:'en-price'},
      'truckloader-site': {ru:'prices',en:'prices'}
    };
    const id = special[key]?.[lang] || (key === 'standards' ? 'pt-current-prices' : 'pricing');
    if (route === 'author' || route === 'programcatalog') {
      const plan = PRICE_PLANS[key];
      return plan ? '/' + plan.path + '?lang=' + lang + '#' + id : '/?lang=' + lang + '#products';
    }
    let target = document.getElementById(id);
    if (!target) {
      const heading = [...document.querySelectorAll('h2')].find(h => !h.closest('#pt-program-news') && /₽|€|стоимость|pricing/i.test(h.textContent));
      target = heading?.closest('section');
      if (target && !target.id) target.id = 'pt-current-prices';
    }
    if (target) target.classList.add('pt-current-prices-target');
    return target ? '#' + target.id : '/?lang=' + lang + '#products';
  }
  function syncLanguage() {
    const lang = (document.documentElement.lang || 'ru').toLowerCase().startsWith('en') ? 'en' : 'ru';
    if (!composerSource) for (const block of panel.children) block.hidden = block.lang !== lang;
    panel.setAttribute('aria-label', lang === 'en' ? 'Product news' : 'Новости программы');
    for (const link of panel.querySelectorAll('[data-pt-price-link]')) link.setAttribute('href', currentPriceHref(link.closest('[lang]').lang));
    const layout = layouts.get(lang) || layouts.get('both') || layouts.values().next().value;
    if (panel.parentElement !== layout) layout.appendChild(panel);
  }
  panel.addEventListener('click', event => {
    const link = event.target.closest('[data-pt-price-link]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const href = link.getAttribute('href');
    if (!href?.startsWith('#')) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    history.pushState(null, '', href);
    target.scrollIntoView({behavior:'instant',block:'start'});
  });
  syncLanguage();
  new MutationObserver(syncLanguage).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
})();
