export const htmlTerms = [
  {
    label: 'Глобальные атрибуты',
    list: [
      {
        name: 'accesskey',
        description: 'Задаёт клавишу быстрого доступа для активации/фокуса элемента',
        example: '<button accesskey="s">Save</button>'
      },
      {
        name: 'autocapitalize',
        description:
          'Определяет, должна ли автоматически включаться заглавная буква при вводе текста',
        example: '<input type="text" autocapitalize="on">'
      },
      {
        name: 'class',
        description: 'Указывает одно или несколько имён классов для элемента',
        example: '<div class="container main-content"></div>'
      },
      {
        name: 'contenteditable',
        description: 'Определяет, можно ли редактировать содержимое элемента',
        example: '<p contenteditable="true">Этот текст можно редактировать.</p>'
      },
      {
        name: 'data-*',
        description: 'Используется для хранения пользовательских данных',
        example: '<div data-user-id="123" data-role="admin"></div>'
      },
      {
        name: 'dir',
        description: 'Задаёт направление текста в элементе',
        example: '<p dir="rtl">Этот текст будет отображаться справа налево.</p>'
      },
      {
        name: 'draggable',
        description: 'Определяет, можно ли перетаскивать элемент',
        example: '<img src="image.png" draggable="true">'
      },
      {
        name: 'hidden',
        description: 'Указывает, что элемент скрыт',
        example: '<p hidden>Этот текст не будет виден на странице.</p>'
      },
      {
        name: 'id',
        description: 'Задаёт уникальный идентификатор элемента',
        example: '<h1 id="main-title">Заголовок</h1>'
      },
      {
        name: 'inputmode',
        description:
          'Предоставляет подсказку о типе ввода, который лучше всего подходит для элемента',
        example: '<input type="text" inputmode="numeric">'
      },
      {
        name: 'itemid',
        description: 'Уникальный идентификатор элемента в микроразметке',
        example:
          '<div itemid="http://example.com/products/123" itemscope itemtype="http://schema.org/Product"></div>'
      },
      {
        name: 'itemprop',
        description: 'Определяет свойство элемента в микроразметке',
        example: '<span itemprop="name">Google Chrome</span>'
      },
      {
        name: 'itemref',
        description: 'Ссылается на элементы, которые содержат свойства элемента',
        example: '<div itemscope itemref="address"></div>'
      },
      {
        name: 'itemscope',
        description: 'Создает новый элемент микроразметки',
        example: '<div itemscope itemtype="http://schema.org/Person"></div>'
      },
      {
        name: 'itemtype',
        description: 'Определяет тип элемента в микроразметке',
        example: '<div itemscope itemtype="http://schema.org/Book"></div>'
      },
      {
        name: 'lang',
        description: 'Определяет язык содержимого элемента',
        example: '<html lang="ru">...</html>'
      },
      {
        name: 'nonce',
        description: 'Используется для политики безопасности контента (CSP)',
        example: '<script nonce="EDNnf03nceIOfn39fn3e9h3sdfa">console.log("Hello");</script>'
      },
      {
        name: 'part',
        description: 'Позволяет кастомным элементам выбирать части теневого DOM для стилизации',
        example: '<custom-element part="button"></custom-element>'
      },
      {
        name: 'slot',
        description: 'Назначает слот в теневом DOM',
        example: '<div slot="header">Заголовок</div>'
      },
      {
        name: 'spellcheck',
        description: 'Указывает, проверять ли орфографию и грамматику',
        example: '<textarea spellcheck="true"></textarea>'
      },
      {
        name: 'style',
        description: 'Задаёт встроенный CSS-стиль для элемента',
        example: '<p style="color: red; font-size: 20px;">Красный текст</p>'
      },
      {
        name: 'tabindex',
        description: 'Определяет порядок табуляции элемента',
        example: '<input type="text" tabindex="1">'
      },
      {
        name: 'title',
        description: 'Задаёт дополнительную информацию об элементе (всплывающая подсказка)',
        example: '<abbr title="HyperText Markup Language">HTML</abbr>'
      },
      {
        name: 'translate',
        description: 'Указывает, следует ли переводить содержимое элемента',
        example: '<p translate="no">BrandName</p>'
      }
    ]
  },
  {
    label: 'Секционирование контента',
    list: [
      {
        name: 'article',
        description: 'Независимая, самодостаточная композиция.',
        attributes: [],
        example: '<article>\n  <h2>Заголовок статьи</h2>\n  <p>Содержимое статьи...</p>\n</article>'
      },
      {
        name: 'section',
        description: 'Общий раздел документа.',
        attributes: [],
        example:
          '<section>\n  <h2>Раздел документа</h2>\n  <p>Содержимое раздела...</p>\n</section>'
      },
      {
        name: 'nav',
        description: 'Раздел с навигационными ссылками.',
        attributes: [],
        example:
          '<nav>\n  <ul>\n    <li><a href="/">Главная</a></li>\n    <li><a href="/about">О нас</a></li>\n  </ul>\n</nav>'
      },
      {
        name: 'aside',
        description: 'Контент, косвенно связанный с основным содержимым.',
        attributes: [],
        example: '<aside>\n  <p>Боковая панель с дополнительной информацией</p>\n</aside>'
      },
      {
        name: 'h1',
        description: 'Заголовки HTML.',
        attributes: [],
        example: '<h1>Главный заголовок страницы</h1>'
      },
      {
        name: 'h2',
        description: 'Заголовки HTML.',
        attributes: [],
        example: '<h2>Подзаголовок первого уровня</h2>'
      },
      {
        name: 'h3',
        description: 'Заголовки HTML.',
        attributes: [],
        example: '<h3>Подзаголовок второго уровня</h3>'
      },
      {
        name: 'h4',
        description: 'Заголовки HTML.',
        attributes: [],
        example: '<h4>Подзаголовок третьего уровня</h4>'
      },
      {
        name: 'h5',
        description: 'Заголовки HTML.',
        attributes: [],
        example: '<h5>Подзаголовок четвертого уровня</h5>'
      },
      {
        name: 'h6',
        description: 'Заголовки HTML.',
        attributes: [],
        example: '<h6>Подзаголовок пятого уровня</h6>'
      },
      {
        name: 'header',
        description: 'Вводный контент или навигация.',
        attributes: [],
        example: '<header>\n  <h1>Логотип сайта</h1>\n  <nav>...</nav>\n</header>'
      },
      {
        name: 'footer',
        description: 'Нижний колонтитул раздела или документа.',
        attributes: [],
        example: '<footer>\n  <p>&copy; 2023 Все права защищены</p>\n</footer>'
      },
      {
        name: 'main',
        description: 'Основное содержимое документа.',
        attributes: [],
        example: '<main>\n  <p>Основной контент страницы</p>\n</main>'
      }
    ]
  },
  {
    label: 'Встроенные текстовые элементы',
    list: [
      {
        name: 'a',
        description:
          'Гиперссылка. Используется для создания ссылки на другую страницу, файл или раздел текущей страницы.',
        attributes: [
          {
            name: 'href',
            description:
              'URL-адрес страницы, на которую ведёт ссылка. Может быть абсолютным или относительным адресом, а также якорем на элемент внутри страницы.'
          },
          {
            name: 'target',
            description:
              'Определяет, где открыть связанный документ. Наиболее часто используемые значения: _blank (открывает в новой вкладке), _self (открывает в текущей вкладке), _parent (открывает во внешнем фрейме), _top (заменяет всё окно браузера).'
          },
          {
            name: 'download',
            description:
              'Указывает, что целевой ресурс должен быть загружен, а не открыт в браузере. При наличии значения, это значение используется как имя файла для сохранения.'
          },
          {
            name: 'rel',
            description:
              'Определяет отношение между текущим документом и связанным документом. Часто используемые значения: noreferrer, noopener, external, bookmark, help, license, next, prev и другие.'
          },
          {
            name: 'type',
            description:
              'Указывает MIME-тип связанного документа. Полезно для указания типа содержимого, на которое ссылается гиперссылка.'
          }
        ],
        example:
          '<a href="https://example.com" target="_blank" rel="noopener noreferrer">Посетить сайт</a>'
      },
      {
        name: 'em',
        description:
          'Элемент акцента. Используется для выделения слов или фраз, которые требуют особого внимания или ударения. Обычно отображается курсивом.',
        attributes: [],
        example: 'Это <em>важное</em> слово в предложении.'
      },
      {
        name: 'strong',
        description:
          'Элемент сильной важности. Используется для обозначения текста с высоким уровнем важности, серьёзности или срочности. Обычно отображается жирным шрифтом.',
        attributes: [],
        example: 'Внимание! Это <strong>очень важно</strong> знать.'
      },
      {
        name: 'small',
        description:
          'Используется для отображения побочной информации, такой как правовая оговорка, авторские права или комментарии. Отображается меньшим размером шрифта.',
        attributes: [],
        example:
          '<p>Основной текст параграфа <small>и мелкий шрифт для дополнительной информации</small>.</p>'
      },
      {
        name: 's',
        description:
          'Используется для отображения текста, который больше не актуален или неверен. Обычно отображается с зачеркнутой линией.',
        attributes: [],
        example: '<p>Цена: <s>1000 рублей</s> 800 рублей</p>'
      },
      {
        name: 'cite',
        description:
          'Используется для обозначения названия произведения (книги, фильма, стихотворения и т.д.) или ссылки на источник цитаты.',
        attributes: [],
        example: '<p>Цитата из книги <cite>Война и мир</cite> Льва Толстого.</p>'
      },
      {
        name: 'q',
        description:
          'Используется для обозначения краткой цитаты в тексте. Браузеры обычно автоматически добавляют кавычки вокруг текста.',
        attributes: [
          {
            name: 'cite',
            description: 'URL-адрес, указывающий на источник цитаты.'
          }
        ],
        example:
          '<p>Как сказал он, <q cite="https://example.com/source">цитата из документа</q>, что важно помнить.</p>'
      },
      {
        name: 'dfn',
        description:
          'Определяет термин, который объясняется в контексте. Используется для обозначения слова или фразы, которое впервые вводится или определяется.',
        attributes: [],
        example: '<p><dfn>HTML</dfn> - язык гипертекстовой разметки.</p>'
      },
      {
        name: 'abbr',
        description:
          'Используется для обозначения аббревиатур и акронимов. Может содержать атрибут title с расшифровкой аббревиатуры.',
        attributes: [],
        example: '<p>Работаю в <abbr title="Объединенная Компьютерная Система">ОКС</abbr>.</p>'
      },
      {
        name: 'data',
        description:
          'Предоставляет машинно-читаемое представление данных, одновременно отображая человекочитаемую версию. Полезен для включения данных, которые могут быть использованы скриптами.',
        attributes: [
          {
            name: 'value',
            description: 'Определяет машинно-читаемое значение данных.'
          }
        ],
        example: '<data value="RU">Россия</data>'
      },
      {
        name: 'time',
        description:
          'Используется для представления времени или даты. Может использоваться для машинного чтения дат и времени.',
        attributes: [
          {
            name: 'datetime',
            description: 'Определяет машинно-читаемое значение даты или времени в формате ISO 8601.'
          }
        ],
        example: '<p>Событие состоится <time datetime="2023-12-25">25 декабря</time>.</p>'
      },
      {
        name: 'code',
        description:
          'Используется для отображения фрагментов компьютерного кода. Обычно отображается моноширинным шрифтом.',
        attributes: [],
        example:
          '<p>Для вывода текста в JavaScript используйте <code>alert("Привет, мир!");</code></p>'
      },
      {
        name: 'var',
        description:
          'Используется для обозначения переменных в математических выражениях или программном коде.',
        attributes: [],
        example: '<p>Формула площади круга: π × <var>r</var>², где <var>r</var> — радиус.</p>'
      },
      {
        name: 'samp',
        description: 'Используется для отображения образцов вывода программы или системы.',
        attributes: [],
        example: '<p>После запуска команды появится сообщение: <samp>Command not found</samp>.</p>'
      },
      {
        name: 'kbd',
        description:
          'Представляет ввод с клавиатуры или другой формы ввода, которую делает пользователь.',
        attributes: [],
        example: '<p>Для сохранения документа нажмите <kbd>Ctrl</kbd>+<kbd>S</kbd>.</p>'
      },
      {
        name: 'sub',
        description:
          'Индекс (нижний индекс). Используется для размещения текста ниже базовой линии на половину высоты обычного текста.',
        attributes: [],
        example: '<p>Формула воды H<sub>2</sub>O.</p>'
      },
      {
        name: 'sup',
        description:
          'Надстрочный текст (верхний индекс). Используется для размещения текста выше базовой линии на половину высоты обычного текста.',
        attributes: [],
        example: '<p>Площадь рассчитывается по формуле a × b = ab<sup>2</sup>.</p>'
      },
      {
        name: 'i',
        description:
          'Курсивный текст. Используется для выделения слов или фраз в целях выделения, таких как названия книг, иностранные слова или научные термины.',
        attributes: [],
        example: '<p>Недавно прочитал роман <i>1984</i> Джорджа Оруэлла.</p>'
      },
      {
        name: 'b',
        description:
          'Жирный текст. Используется для выделения слов или фраз без добавления важности или акцента, просто для визуального выделения.',
        attributes: [],
        example: '<p>Внимание: <b>продажа заканчивается завтра!</b></p>'
      },
      {
        name: 'u',
        description:
          'Подчеркнутый текст. Используется для выделения слов или фраз, которые в традиционной печати подчеркивались, например, для обозначения собственных имен или иностранных слов.',
        attributes: [],
        example: '<p>Имя человека было <u>Александр</u>, но друзья звали его Сашей.</p>'
      },
      {
        name: 'mark',
        description:
          'Выделенный текст. Используется для выделения части текста, которая имеет некоторую релевантность или важность в данном контексте, как будто выделенная маркером.',
        attributes: [],
        example: '<p>Поезд <mark>Москва-Санкт-Петербург</mark> отправляется в 18:30.</p>'
      },
      {
        name: 'ruby',
        description:
          'Используется для добавления аннотаций рядом с восточноазиатскими символами, которые помогают в чтении. Обычно используется с элементами rt и rp.',
        attributes: [],
        example: '<ruby>漢字<rp>(</rp><rt>канъи</rt><rp>)</rp></ruby>'
      },
      {
        name: 'rt',
        description:
          'Определяет аннотацию (обычно фонетическую транскрипцию) для символов внутри элемента ruby.',
        attributes: [],
        example: '<ruby>猫<rp>(</rp><rt>кошка</rt><rp>)</rp></ruby>'
      },
      {
        name: 'rp',
        description:
          'Определяет скобки или другие символы, которые должны отображаться вокруг аннотаций rt, если браузер не поддерживает элемент ruby.',
        attributes: [],
        example: '<ruby>猫<rp>(</rp><rt>кошка</rt><rp>)</rp></ruby>'
      },
      {
        name: 'bdi',
        description:
          'Изолированный встроенный элемент. Позволяет встроенному содержимому иметь другой направление текста, чем основной текст, особенно полезен для отображения имен пользователей или других данных, которые могут быть на языках с другим направлением письма.',
        attributes: [],
        example: '<p>Пользователь: <bdi>username</bdi> - его комментарий</p>'
      },
      {
        name: 'bdo',
        description:
          'Переопределение направления текста. Позволяет явно установить направление текста (слева направо или справа налево) для встроенного содержимого.',
        attributes: [
          {
            name: 'dir',
            description:
              'Определяет направление текста. Может принимать значения ltr (слева направо) или rtl (справа налево).'
          }
        ],
        example: '<bdo dir="rtl">Текст справа налево</bdo>'
      },
      {
        name: 'span',
        description:
          'Универсальный встроенный элемент. Не оказывает никакого влияния на содержимое по умолчанию, но может использоваться для группировки элементов для применения стилей или скриптов.',
        attributes: [],
        example: '<p>Это <span style="color: red;">красное</span> слово.</p>'
      },
      {
        name: 'br',
        description:
          'Разрыв строки. Создает принудительный перенос текста на новую строку без начала нового абзаца.',
        attributes: [],
        example: '<p>Первая строка<br>Вторая строка</p>'
      },
      {
        name: 'wbr',
        description:
          'Возможное место разрыва строки. Указывает браузеру, где можно сделать разрыв строки, если это необходимо для лучшей компоновки текста.',
        attributes: [],
        example: '<p>Это очень<wbr>длинноеслововкоторомможетбыть<wbr>разрывстроки</p>'
      }
    ]
  },
  {
    label: 'Изображения и мультимедиа',
    list: [
      {
        name: '<img>',
        description:
          'Элемент <img> используется для вставки изображений в HTML-документ. Это пустой элемент, который не имеет закрывающего тега и отображает изображение по указанному адресу.',
        attributes: [
          {
            name: 'src',
            description:
              'Обязательный атрибут, указывающий путь к изображению. Может быть абсолютным или относительным URL.'
          },
          {
            name: 'alt',
            description:
              'Альтернативный текст, который отображается, если изображение не может быть загружено. Также используется для доступности и SEO.'
          },
          {
            name: 'height',
            description:
              'Указывает высоту изображения в пикселях. Важно для правильного отображения до полной загрузки изображения.'
          },
          {
            name: 'width',
            description:
              'Указывает ширину изображения в пикселях. Важно для правильного отображения до полной загрузки изображения.'
          },
          {
            name: 'loading',
            description:
              'Определяет стратегию загрузки изображения. Значения: "eager" (загружать немедленно) или "lazy" (загружать при приближении к области просмотра).'
          },
          {
            name: 'crossorigin',
            description:
              'Указывает, как обрабатывать CORS-запросы для изображения. Значения: "anonymous" или "use-credentials".'
          },
          {
            name: 'usemap',
            description:
              'Связывает изображение с интерактивной картой изображения, определенной с помощью элемента <map>.'
          }
        ],
        example: '<img src="photo.jpg" alt="Описание фотографии" width="300" height="200">'
      },
      {
        name: '<audio>',
        description:
          'Элемент <audio> используется для встраивания звукового контента в HTML-документ. Поддерживает различные форматы аудио файлов.',
        attributes: [
          {
            name: 'src',
            description: 'URL аудио-файла, который нужно воспроизвести.'
          },
          {
            name: 'controls',
            description:
              'Отображает элементы управления проигрыванием (кнопки воспроизведения, паузы, громкости и т.д.).'
          },
          {
            name: 'autoplay',
            description:
              'Автоматически начинает воспроизведение аудио при загрузке страницы (может быть заблокирован браузером).'
          },
          {
            name: 'loop',
            description: 'Циклически повторяет воспроизведение аудио после его окончания.'
          },
          {
            name: 'muted',
            description: 'Отключает звук при воспроизведении. Часто используется вместе с autoplay.'
          },
          {
            name: 'preload',
            description:
              'Указывает, как браузер должен предварительно загружать аудио файл. Значения: "none", "metadata", "auto".'
          }
        ],
        example: '<audio controls src="music.mp3">Ваш браузер не поддерживает аудио.</audio>'
      },
      {
        name: '<video>',
        description:
          'Элемент <video> используется для встраивания видео-контента в HTML-документ. Поддерживает различные форматы видео файлов.',
        attributes: [
          {
            name: 'src',
            description: 'URL видео-файла, который нужно воспроизвести.'
          },
          {
            name: 'controls',
            description:
              'Отображает элементы управления проигрыванием (кнопки воспроизведения, паузы, громкости и т.д.).'
          },
          {
            name: 'autoplay',
            description:
              'Автоматически начинает воспроизведение видео при загрузке страницы (может быть заблокирован браузером).'
          },
          {
            name: 'loop',
            description: 'Циклически повторяет воспроизведение видео после его окончания.'
          },
          {
            name: 'muted',
            description: 'Отключает звук при воспроизведении. Часто используется вместе с autoplay.'
          },
          {
            name: 'preload',
            description:
              'Указывает, как браузер должен предварительно загружать видео файл. Значения: "none", "metadata", "auto".'
          },
          {
            name: 'poster',
            description:
              'URL изображения, которое отображается как превью видео до начала воспроизведения.'
          }
        ],
        example:
          '<video controls width="400" height="300" poster="preview.jpg"><source src="movie.mp4" type="video/mp4">Ваш браузер не поддерживает видео.</video>'
      },
      {
        name: '<track>',
        description:
          'Элемент <track> используется для указания текстовых дорожек (субтитров, описаний и т.д.) для элементов <audio> и <video>.',
        attributes: [
          {
            name: 'default',
            description:
              'Указывает, что эта текстовая дорожка должна быть включена по умолчанию, если пользовательские настройки не переопределяют это.'
          },
          {
            name: 'kind',
            description:
              'Тип текстовой дорожки. Возможные значения: "subtitles", "captions", "descriptions", "chapters", "metadata".'
          },
          {
            name: 'label',
            description:
              'Удобочитаемое имя текстовой дорожки, которое может отображаться пользователю.'
          },
          {
            name: 'src',
            description: 'URL файла текстовой дорожки, обычно в формате WebVTT (.vtt).'
          },
          {
            name: 'srclang',
            description:
              'Язык текстовой дорожки, указывается с использованием кода языка (например, "en", "ru").'
          }
        ],
        example:
          '<video controls><source src="movie.mp4" type="video/mp4"><track src="subtitles.vtt" kind="subtitles" srclang="ru" label="Русские субтитры"></video>'
      },
      {
        name: '<map>',
        description:
          'Элемент <map> определяет именованную карту изображения, содержащую одну или несколько областей (<area>), которые являются кликабельными.',
        attributes: [
          {
            name: 'name',
            description:
              'Уникальное имя карты изображения, которое используется для связи с элементом <img> через атрибут usemap.'
          }
        ],
        example:
          '<img src="image.jpg" usemap="#mymap"><map name="mymap"><area shape="rect" coords="0,0,100,100" href="link.html" alt="Ссылка"></map>'
      },
      {
        name: '<area>',
        description:
          'Элемент <area> определяет активную область внутри карты изображения (<map>). Может использоваться для создания кликабельных областей на изображении.',
        attributes: [
          {
            name: 'coords',
            description:
              'Координаты активной области. Формат зависит от значения атрибута shape (например, "x,y,width,height" для прямоугольника).'
          },
          {
            name: 'href',
            description: 'URL-адрес, на который ведет ссылка при клике на область.'
          },
          {
            name: 'shape',
            description:
              'Форма активной области. Значения: "rect" (прямоугольник), "circle" (круг), "poly" (многоугольник), "default" (вся область).'
          },
          {
            name: 'target',
            description:
              'Указывает, где открывать документ, на который ведет ссылка. Значения: "_blank", "_self", "_parent", "_top".'
          },
          {
            name: 'alt',
            description: 'Альтернативный текст для области, важен для доступности.'
          }
        ],
        example: '<area shape="rect" coords="34,44,270,350" href="page.html" alt="Область ссылки">'
      }
    ]
  },
  {
    label: 'Встраиваемый контент',
    list: [
      {
        name: '<iframe>',
        description:
          'Элемент <iframe> создает встроенный фрейм, который позволяет встраивать другой HTML-документ во внешний документ. Используется для встраивания стороннего контента.',
        attributes: [
          {
            name: 'src',
            description: 'URL документа, который будет встроен в фрейм.'
          },
          {
            name: 'srcdoc',
            description:
              'HTML-содержимое, которое будет отображаться во фрейме вместо документа, указанного в src. Поддерживается не всеми браузерами.'
          },
          {
            name: 'name',
            description:
              'Имя фрейма, которое может использоваться в качестве цели для ссылок и форм.'
          },
          {
            name: 'width',
            description: 'Ширина фрейма в пикселях или процентах.'
          },
          {
            name: 'height',
            description: 'Высота фрейма в пикселях или процентах.'
          },
          {
            name: 'sandbox',
            description:
              'Применяет дополнительные ограничения безопасности к содержимому фрейма. Может содержать значения: allow-forms, allow-pointer-lock, allow-popups, allow-same-origin, allow-scripts, allow-top-navigation.'
          },
          {
            name: 'allow',
            description:
              'Политика функций, указывающая, какие функции могут использоваться в содержимом фрейма (например, camera, microphone, geolocation).'
          }
        ],
        example:
          '<iframe src="https://example.com" width="600" height="400" title="Встроенный контент"></iframe>'
      },
      {
        name: '<embed>',
        description:
          'Элемент <embed> используется для встраивания внешнего интерактивного контента или плагинов, таких как видео, аудио или другие форматы.',
        attributes: [
          {
            name: 'src',
            description: 'URL встраиваемого ресурса.'
          },
          {
            name: 'type',
            description:
              'MIME-тип встраиваемого контента, например "application/pdf" или "video/webm".'
          },
          {
            name: 'width',
            description: 'Ширина встраиваемого контента в пикселях.'
          },
          {
            name: 'height',
            description: 'Высота встраиваемого контента в пикселях.'
          }
        ],
        example: '<embed src="document.pdf" type="application/pdf" width="600" height="400">'
      },
      {
        name: '<object>',
        description:
          'Элемент <object> используется для встраивания внешних ресурсов, таких как Flash, Java-апплеты, ActiveX, PDF и других.',
        attributes: [
          {
            name: 'src',
            description: 'URL встраиваемого ресурса.'
          },
          {
            name: 'type',
            description: 'MIME-тип встраиваемого ресурса.'
          },
          {
            name: 'width',
            description: 'Ширина объекта в пикселях.'
          },
          {
            name: 'height',
            description: 'Высота объекта в пикселях.'
          }
        ],
        example:
          '<object data="animation.swf" type="application/x-shockwave-flash" width="400" height="300">Ваш браузер не поддерживает этот объект.</object>'
      },
      {
        name: '<param>',
        description:
          'Элемент <param> определяет параметры для элемента <object>. Используется для передачи информации во встроенный объект.',
        attributes: [
          {
            name: 'name',
            description: 'Имя параметра.'
          },
          {
            name: 'value',
            description: 'Значение параметра.'
          }
        ],
        example:
          '<object data="animation.swf" type="application/x-shockwave-flash"><param name="quality" value="high"></object>'
      },
      {
        name: '<picture>',
        description:
          'Элемент <picture> представляет собой контейнер для нескольких элементов <source> и одного элемента <img>, позволяя отображать различные изображения в зависимости от характеристик устройства или размера экрана.',
        attributes: [],
        example:
          '<picture><source media="(min-width: 800px)" srcset="large.jpg"><source media="(min-width: 400px)" srcset="medium.jpg"><img src="small.jpg" alt="Описание изображения"></picture>'
      },
      {
        name: '<source>',
        description:
          'Элемент <source> указывает один или несколько источников мультимедийного ресурса для элементов <audio>, <video> или <picture>.',
        attributes: [
          {
            name: 'src',
            description: 'URL мультимедийного ресурса.'
          },
          {
            name: 'type',
            description: 'MIME-тип мультимедийного ресурса.'
          }
        ],
        example:
          '<video controls><source src="movie.mp4" type="video/mp4"><source src="movie.webm" type="video/webm">Ваш браузер не поддерживает видео.</video>'
      },
      {
        name: '<canvas>',
        description:
          'Элемент <canvas> предоставляет область рисования, в которой можно отображать графику с помощью скриптов (обычно JavaScript). Используется для рендеринга графики, анимаций и игр.',
        attributes: [
          {
            name: 'width',
            description: 'Ширина холста в пикселях.'
          },
          {
            name: 'height',
            description: 'Высота холста в пикселях.'
          }
        ],
        example:
          '<canvas id="myCanvas" width="400" height="200">Ваш браузер не поддерживает холст.</canvas>'
      },
      {
        name: '<noscript>',
        description:
          'Элемент <noscript> определяет содержимое, которое должно отображаться только в том случае, если скрипты не поддерживаются или отключены в браузере пользователя.',
        attributes: [],
        example: '<noscript><p>Для работы этого сайта требуется включить JavaScript.</p></noscript>'
      },
      {
        name: '<script>',
        description:
          'Элемент <script> используется для включения или ссылки на скрипты (обычно JavaScript), которые обеспечивают интерактивность и динамическое поведение веб-страницы.',
        attributes: [
          {
            name: 'src',
            description: 'URL внешнего скрипта.'
          },
          {
            name: 'type',
            description: 'MIME-тип скрипта, например "text/javascript".'
          },
          {
            name: 'async',
            description: 'Асинхронно загружает и выполняет скрипт без блокировки разбора HTML.'
          },
          {
            name: 'defer',
            description: 'Откладывает выполнение скрипта до завершения парсинга HTML-документа.'
          }
        ],
        example: '<script src="script.js" async></script>'
      }
    ]
  },
  {
    label: 'Табличный контент',
    list: [
      {
        name: '<table>',
        description:
          'Элемент <table> определяет таблицу, состоящую из строк и столбцов ячеек данных. Используется для представления табличных данных.',
        attributes: [],
        example:
          '<table><tr><th>Заголовок 1</th><th>Заголовок 2</th></tr><tr><td>Данные 1</td><td>Данные 2</td></tr></table>'
      },
      {
        name: '<caption>',
        description:
          'Элемент <caption> определяет заголовок или подпись для таблицы. Должен быть первым дочерним элементом таблицы.',
        attributes: [],
        example:
          '<table><caption>Ежемесячные продажи</caption><tr><th>Месяц</th><th>Продажи</th></tr></table>'
      },
      {
        name: '<colgroup>',
        description:
          'Элемент <colgroup> определяет группу одной или нескольких колонок таблицы для форматирования. Может содержать атрибут span для указания количества колонок.',
        attributes: [
          {
            name: 'span',
            description: 'Количество колонок, которые охватывает группа.'
          }
        ],
        example:
          '<table><colgroup span="2"><col style="background-color: #f0f0f0;"><col style="background-color: #e0e0e0;"></colgroup></table>'
      },
      {
        name: '<col>',
        description:
          'Элемент <col> определяет колонку таблицы и может использоваться для форматирования. Обычно находится внутри элемента <colgroup>.',
        attributes: [
          {
            name: 'span',
            description: 'Количество смежных колонок, которые охватывает данный элемент.'
          }
        ],
        example:
          '<table><colgroup><col span="2" style="background-color: #f0f0f0;"></colgroup></table>'
      },
      {
        name: '<tbody>',
        description:
          'Элемент <tbody> группирует тело таблицы, то есть основные строки данных. Используется для стилизации и организации таблицы.',
        attributes: [],
        example:
          '<table><thead><tr><th>Заголовок</th></tr></thead><tbody><tr><td>Данные</td></tr></tbody></table>'
      },
      {
        name: '<thead>',
        description:
          'Элемент <thead> группирует заголовки таблицы. Улучшает структуру таблицы и помогает при печати или скроллинге.',
        attributes: [],
        example: '<table><thead><tr><th>Имя</th><th>Возраст</th></tr></thead></table>'
      },
      {
        name: '<tfoot>',
        description:
          'Элемент <tfoot> группирует нижний колонтитул таблицы. Обычно содержит сводную информацию по таблице.',
        attributes: [],
        example:
          '<table><thead><tr><th>Продукт</th><th>Цена</th></tr></thead><tbody><tr><td>Яблоко</td><td>100</td></tr></tbody><tfoot><tr><td>Итого</td><td>100</td></tr></tfoot></table>'
      },
      {
        name: '<tr>',
        description:
          'Элемент <tr> определяет строку таблицы, содержащую одну или несколько ячеек (элементов <td> или <th>).',
        attributes: [],
        example: '<table><tr><td>Ячейка 1</td><td>Ячейка 2</td></tr></table>'
      },
      {
        name: '<td>',
        description:
          'Элемент <td> определяет стандартную ячейку данных в строке таблицы. Используется для обычных данных таблицы.',
        attributes: [
          {
            name: 'colspan',
            description: 'Количество колонок, которые должна охватывать ячейка.'
          },
          {
            name: 'rowspan',
            description: 'Количество строк, которые должна охватывать ячейка.'
          },
          {
            name: 'headers',
            description: 'Список идентификаторов заголовков, связанных с этой ячейкой.'
          }
        ],
        example: '<table><tr><td colspan="2">Объединенная ячейка</td></tr></table>'
      },
      {
        name: '<th>',
        description:
          'Элемент <th> определяет ячейку заголовка в строке таблицы. Обычно отображается жирным шрифтом и выравнивается по центру.',
        attributes: [
          {
            name: 'colspan',
            description: 'Количество колонок, которые должна охватывать ячейка.'
          },
          {
            name: 'rowspan',
            description: 'Количество строк, которые должна охватывать ячейка.'
          },
          {
            name: 'headers',
            description: 'Список идентификаторов заголовков, связанных с этой ячейкой.'
          },
          {
            name: 'scope',
            description:
              'Определяет, к каким ячейкам применяется этот заголовок: "row", "col", "rowgroup", "colgroup".'
          }
        ],
        example: '<table><tr><th scope="col">Имя</th><th scope="col">Возраст</th></tr></table>'
      }
    ]
  },
  {
    label: 'Формы',
    list: [
      {
        name: '<form>',
        description:
          'Элемент <form> определяет форму, предназначенную для сбора пользовательского ввода. Формы являются основным способом взаимодействия пользователя с веб-сервером.',
        attributes: [
          {
            name: 'action',
            description: 'URL-адрес, куда отправляются данные формы при её отправке.'
          },
          {
            name: 'method',
            description: 'HTTP-метод, используемый для отправки формы: GET или POST.'
          },
          {
            name: 'enctype',
            description:
              'Определяет способ кодирования данных формы при отправке на сервер. Применимо только при method="post".'
          },
          {
            name: 'target',
            description:
              'Определяет, где отображать ответ после отправки формы. Значения: _blank, _self, _parent, _top.'
          },
          {
            name: 'novalidate',
            description: 'Отключает встроенную проверку формы браузером при отправке.'
          }
        ],
        example:
          '<form action="/submit" method="post" target="_blank"><input type="text" name="username"><button type="submit">Отправить</button></form>'
      },
      {
        name: '<label>',
        description:
          'Элемент <label> определяет метку для элемента управления формы. При клике на метку фокус перемещается на связанный элемент ввода.',
        attributes: [
          {
            name: 'for',
            description: 'ID элемента управления формы, с которым связана эта метка.'
          }
        ],
        example:
          '<label for="username">Имя пользователя:</label><input type="text" id="username" name="username">'
      },
      {
        name: '<input>',
        description:
          'Элемент <input> создает поле ввода, которое позволяет пользователю вводить данные. Тип поля определяется атрибутом type.',
        attributes: [
          {
            name: 'type',
            description:
              'Определяет тип поля ввода: text, password, checkbox, radio, email, date, number и другие.'
          },
          {
            name: 'name',
            description: 'Имя элемента, используемое при отправке данных формы.'
          },
          {
            name: 'value',
            description: 'Значение элемента ввода.'
          },
          {
            name: 'placeholder',
            description: 'Краткая подсказка, описывающая ожидаемое значение в поле ввода.'
          },
          {
            name: 'required',
            description: 'Указывает, что поле обязательно для заполнения перед отправкой формы.'
          },
          {
            name: 'readonly',
            description: 'Делает поле доступным только для чтения.'
          },
          {
            name: 'disabled',
            description: 'Отключает поле ввода, делая его недоступным для изменения.'
          },
          {
            name: 'max',
            description: 'Максимальное допустимое значение для числовых полей и полей даты.'
          },
          {
            name: 'min',
            description: 'Минимальное допустимое значение для числовых полей и полей даты.'
          },
          {
            name: 'maxlength',
            description: 'Максимальное количество символов, которое можно ввести в поле.'
          },
          {
            name: 'minlength',
            description: 'Минимальное количество символов, которое должно быть введено в поле.'
          },
          {
            name: 'pattern',
            description: 'Регулярное выражение, которому должно соответствовать значение поля.'
          },
          {
            name: 'autocomplete',
            description:
              'Указывает, включена ли автоподстановка для поля ввода. Значения: on, off или конкретные значения автозаполнения.'
          },
          {
            name: 'autofocus',
            description: 'Указывает, что поле должно получить фокус при загрузке страницы.'
          },
          {
            name: 'multiple',
            description: 'Разрешает ввод нескольких значений в поле ввода.'
          },
          {
            name: 'step',
            description: 'Определяет шаг приращения для числовых полей.'
          }
        ],
        example: '<input type="email" name="email" placeholder="Введите ваш email" required>'
      },
      {
        name: '<button>',
        description:
          'Элемент <button> создает кнопку, которую можно нажать для выполнения различных действий.',
        attributes: [
          {
            name: 'type',
            description:
              'Тип кнопки: submit (отправка формы), reset (сброс формы), button (обычная кнопка).'
          },
          {
            name: 'disabled',
            description: 'Отключает кнопку, делая её недоступной для нажатия.'
          },
          {
            name: 'form',
            description:
              'ID формы, к которой принадлежит кнопка. Позволяет кнопке находиться вне тега <form>.'
          }
        ],
        example: '<button type="submit" form="myForm">Отправить</button>'
      },
      {
        name: '<select>',
        description:
          'Элемент <select> создает выпадающий список выбора. Содержит один или несколько элементов <option>.',
        attributes: [
          {
            name: 'name',
            description: 'Имя элемента, используемое при отправке данных формы.'
          },
          {
            name: 'multiple',
            description: 'Разрешает выбор нескольких вариантов из списка.'
          }
        ],
        example:
          '<select name="city"><option value="moscow">Москва</option><option value="spb">СПб</option></select>'
      },
      {
        name: '<datalist>',
        description:
          'Элемент <datalist> содержит список предопределенных вариантов для элементов <input>. Предоставляет автодополнение при вводе.',
        attributes: [],
        example:
          '<input list="browsers" name="browser"><datalist id="browsers"><option value="Chrome"><option value="Firefox"><option value="Edge"></datalist>'
      },
      {
        name: '<optgroup>',
        description:
          'Элемент <optgroup> создает группу связанных элементов <option> внутри элемента <select>.',
        attributes: [],
        example:
          '<select><optgroup label="Цветы"><option>Розы</option><option>Тюльпаны</option></optgroup></select>'
      },
      {
        name: '<option>',
        description:
          'Элемент <option> определяет вариант выбора внутри элементов <select>, <optgroup> или <datalist>.',
        attributes: [
          {
            name: 'value',
            description: 'Значение, которое будет отправлено при отправке формы.'
          },
          {
            name: 'selected',
            description: 'Определяет, что этот вариант выбран по умолчанию.'
          }
        ],
        example: '<option value="volvo" selected>Volvo</option>'
      },
      {
        name: '<textarea>',
        description:
          'Элемент <textarea> создает многострочное поле ввода для больших объемов текста.',
        attributes: [
          {
            name: 'name',
            description: 'Имя элемента, используемое при отправке данных формы.'
          },
          {
            name: 'rows',
            description: 'Количество видимых строк в текстовой области.'
          },
          {
            name: 'cols',
            description: 'Количество видимых столбцов в текстовой области.'
          }
        ],
        example:
          '<textarea name="comment" rows="4" cols="50" placeholder="Введите ваш комментарий"></textarea>'
      },
      {
        name: '<output>',
        description:
          'Элемент <output> используется для отображения результата вычислений или действия пользователя.',
        attributes: [
          {
            name: 'name',
            description: 'Имя элемента, используемое при отправке данных формы.'
          }
        ],
        example:
          '<form oninput="result.value=parseInt(a.value)+parseInt(b.value)"><input type="range" id="a" value="50"> + <input type="number" id="b" value="25"> = <output name="result" for="a b">75</output></form>'
      },
      {
        name: '<progress>',
        description:
          'Элемент <progress> отображает прогресс выполнения задачи. Может быть индикатором неопределенного или определенного прогресса.',
        attributes: [
          {
            name: 'value',
            description: 'Текущее значение прогресса.'
          },
          {
            name: 'max',
            description: 'Максимальное значение прогресса.'
          }
        ],
        example: '<progress value="70" max="100">70%</progress>'
      },
      {
        name: '<meter>',
        description:
          'Элемент <meter> представляет скалярное значение в заданном диапазоне. Подходит для отображения уровня заряда, рейтинга и т.п.',
        attributes: [
          {
            name: 'value',
            description: 'Текущее значение измерителя.'
          },
          {
            name: 'max',
            description: 'Максимальное значение диапазона измерителя.'
          }
        ],
        example:
          '<label for="fuel">Уровень топлива: </label><meter id="fuel" min="0" max="100" value="80">80%</meter>'
      },
      {
        name: '<fieldset>',
        description:
          'Элемент <fieldset> группирует связанные элементы формы и может содержать заголовок в элементе <legend>.',
        attributes: [
          {
            name: 'name',
            description: 'Имя группы элементов формы.'
          }
        ],
        example:
          '<fieldset><legend>Персональная информация</legend><label>Имя: <input type="text" name="name"></label></fieldset>'
      },
      {
        name: '<legend>',
        description: 'Элемент <legend> определяет заголовок для содержимого элемента <fieldset>.',
        attributes: [],
        example:
          '<fieldset><legend>Настройки аккаунта</legend><input type="checkbox" id="notifications"><label for="notifications">Включить уведомления</label></fieldset>'
      }
    ]
  }
]
