export interface TimelineEvent {
  id: string;
  date: number;
  title: string;
}

export interface Period {
  id: string;
  from: number;
  to: number;
  theme?: string;
  events: TimelineEvent[];
}

export const timelineDB: Period[] = [
  {
    id: "period-1",
    from: 1992,
    to: 1998,
    theme: "Кино",
    events: [
      {
        id: "e-1992-unforgiven",
        date: 1992,
        title: "Фильм «Непрощённый» Клинта Иствуда получил 4 премии «Оскар»",
      },
      {
        id: "e-1993-jurassic-park",
        date: 1993,
        title:
          "Премьера фильма «Парк юрского периода», задавшего новый стандарт спецэффектов",
      },
      {
        id: "e-1994-forrest-gump",
        date: 1994,
        title: "Фильм «Форрест Гамп» стал главным триумфатором «Оскара»",
      },
      {
        id: "e-1997-titanic",
        date: 1997,
        title:
          "Выход фильма «Титаник», ставшего самым кассовым фильмом своего времени",
      },
      {
        id: "e-1998-saving-private-ryan",
        date: 1998,
        title:
          "Премьера фильма «Спасти рядового Райана», оказавшего большое влияние на военное кино",
      },
    ],
  },

  {
    id: "period-2",
    from: 2000,
    to: 2008,
    theme: "Технологии",
    events: [
      {
        id: "e-2005-youtube",
        date: 2005,
        title: " Запуск видеохостинга YouTube",
      },
      {
        id: "e-2006-twitter",
        date: 2006,
        title: "Появление социальной сети Twitter",
      },
      {
        id: "e-2007-iphone",
        date: 2007,
        title: "Компания Apple представила первый iPhone",
      },
      {
        id: "e-2008-lhc",
        date: 2008,
        title: "Запуск Большого адронного коллайдера (LHC)",
      },
    ],
  },

  {
    id: "period-3",
    from: 2009,
    to: 2014,
    theme: "Наука",
    events: [
      {
        id: "e-2009-moon-water",
        date: 2009,
        title: "Обнаружены следы воды на поверхности Луны",
      },
      {
        id: "e-2012-higgs",
        date: 2012,
        title: "Экспериментальное подтверждение существования бозона Хиггса",
      },
      {
        id: "e-2013-crispr",
        date: 2013,
        title:
          "Прорыв в генной инженерии с использованием технологии CRISPR-Cas9",
      },
      {
        id: "e-2014-rosetta",
        date: 2014,
        title: "Миссия Rosetta впервые посадила зонд на комету",
      },
    ],
  },

  {
    id: "period-4",
    from: 2015,
    to: 2019,
    theme: "Космос",
    events: [
      {
        id: "e-2015-gravity-waves",
        date: 2015,
        title: "Первое подтверждение существования гравитационных волн",
      },
      {
        id: "e-2015-spacex-landing",
        date: 2015,
        title: "SpaceX впервые успешно посадила первую ступень ракеты Falcon 9",
      },
      {
        id: "e-2018-falcon-heavy",
        date: 2018,
        title: "Первый запуск сверхтяжёлой ракеты Falcon Heavy",
      },
      {
        id: "e-2019-black-hole",
        date: 2019,
        title: "Получено первое в истории изображение чёрной дыры",
      },
    ],
  },
  {
    id: "period-5",
    from: 2020,
    to: 2025,
    theme: "Медицина",
    events: [
      {
        id: "e-2020-covid-vaccine",
        date: 2020,
        title: "Разработка и начало применения вакцин против COVID-19",
      },
      {
        id: "e-2021-webb-launch",
        date: 2021,
        title: "Запуск космического телескопа James Webb",
      },
      {
        id: "e-2022-mrna",
        date: 2022,
        title: "Активное развитие mRNA-технологий в медицине",
      },
      {
        id: "e-2023-ai-medicine",
        date: 2023,
        title: "Использование ИИ для диагностики заболеваний на ранних стадиях",
      },
    ],
  },
  {
    id: "period-6",
    from: 2040,
    to: 2060,
    theme: "Возможные факты",
    events: [
      {
        id: "e-2042-cinema-ai-classic",
        date: 2042,
        title:
          "Фильм, созданный нейросетью по снам зрителей, вошёл в список киноклассики",
      },
      {
        id: "e-2046-tech-ai-assistant-law",
        date: 2046,
        title:
          "ИИ-ассистенты получили юридический статус цифровых помощников личности",
      },
      {
        id: "e-2050-work-4days",
        date: 2050,
        title: "Четырёхдневная рабочая неделя стала мировым стандартом",
      },
      {
        id: "e-2055-education-skill-upload",
        date: 2055,
        title:
          "Появилась легальная технология загрузки базовых навыков напрямую в мозг",
      },
      {
        id: "e-2059-human-creativity",
        date: 2059,
        title:
          "Ручная работа и творчество человека стали признаком премиального продукта",
      },
    ],
  },
];
