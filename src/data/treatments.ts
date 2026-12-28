export type TreatmentSubItem = {
  title: string;
  desc: string;
};

export type TreatmentItem = {
  id: string;
  num: string;
  name: string;
  desc: string;
  subItems?: TreatmentSubItem[];
};

export type TreatmentCategory = {
  id: string;
  title: string;
  items: TreatmentItem[];
};

export type Treatment = TreatmentItem & {
  categoryId: string;
  category: string;
};

export const treatmentCategories: TreatmentCategory[] = [
  {
    id: 'nails',
    title: 'ציפורניים',
    items: [
      {
        id: 'gel-polish',
        num: '01',
        name: 'לק ג׳ל',
        desc: 'מריחה מדויקת ועמידה של לק ג׳ל במבחר גוונים עשיר, כולל עיצוב ציפורניים וטיפוח העור שמסביב למראה מטופח ומבריק לאורך שבועות.',
      },
      {
        id: 'gel-extension',
        num: '02',
        name: 'בניית ציפורניים בג׳ל',
        desc: 'הארכה, חיזוק ועיצוב ציפורניים בפורמולת ג׳ל איכותית למראה טבעי, גמיש ועמיד במיוחד, המותאם לאורך ולמבנה כף היד.',
      },
    ],
  },
  {
    id: 'permanent-makeup',
    title: 'איפור קבוע',
    items: [
      {
        id: 'powder-brows',
        num: '01',
        name: 'גבות בשיטת הפודרה',
        desc: 'עיצוב והדגשה של הגבות בטכניקת הצללה עדינה ואוורירית, היוצרת אפקט מאופר ומסודר שמתרכך עם הזמן ונראה טבעי והרמוני לתווי הפנים.',
      },
    ],
  },
  {
    id: 'waxing',
    title: 'הסרת שיער בשעווה',
    items: [
      {
        id: 'waxing-hair-removal',
        num: '01',
        name: 'הסרת שיער בשעווה',
        desc: 'הסרת שיער יעילה ומדויקת לאזורים נבחרים בפנים ובגוף, תוך שמירה על נוחות הלקוחה והרגעת העור בסיום הטיפול.',
      },
    ],
  },
  {
    id: 'facials',
    title: 'טיפולי פנים בהתאמה אישית',
    items: [
      {
        id: 'facial-balance',
        num: '01',
        name: 'טיפולי פנים מאזנים לעור שמן / מעורב / נוטה לפצעונים',
        desc: 'ניקוי עמוק, איזון הפרשת הסבום, צמצום מראה נקבוביות והרגעת דלקתיות לשמירה על מרקם עור אחיד ונקי.',
      },
      {
        id: 'facial-soothing',
        num: '02',
        name: 'טיפולי פנים שיקום והרגעה לעור רגיש / אדמומי',
        desc: 'התמקדות בחיזוק המחסום העורי, הפחתת תחושת עקצוץ ויובש והחזרת לחות עדינה ללא גירוי מיותר.',
      },
      {
        id: 'facial-hydration',
        num: '03',
        name: 'טיפולי פנים לחות, זוהר והזנה',
        desc: 'חידוש החיוניות, הגברת הברק הטבעי ורוויית העור ברכיבי לחות והזנה למראה רענן וגמיש.',
      },
      {
        id: 'facial-antiaging',
        num: '04',
        name: 'טיפולי פנים אנטי-אייג׳ינג ומיצוק',
        desc: 'תמיכה בגמישות העור, שיפור המרקם והפחתת מראה קמטוטים עדינים באמצעות פרוטוקולים מותאמים וטכנולוגיות קוסמטיות (כגון אלקטרופורציה או לייזר, לפי התאמה).',
      },
      {
        id: 'facial-renewal',
        num: '05',
        name: 'טיפולי פנים לחידוש המרקם והבהרה',
        desc: 'עבודה ממוקדת על גוון עור לא אחיד, כתמי שמש ושאריות פיגמנטציה, תוך הקפדה על שיקום והגנה.',
      },
    ],
  },
  {
    id: 'podiatry',
    title: 'פדיקור וטיפוח כף הרגל',
    items: [
      {
        id: 'pedicure-aesthetic',
        num: '01',
        name: 'פדיקור אסתטי',
        desc: 'טיפול מפנק ומחדש לכף הרגל הכולל הסרת עור יבש וגס, סידור ועיצוב הציפורניים, פילינג עדין ועיסוי מרגיע עם קרם הזנה למראה רך, נקי ומטופח.',
      },
      {
        id: 'pedicure-gel',
        num: '02',
        name: 'לק ג׳ל רגליים',
        desc: 'מריחה מדויקת ועמידה של לק ג׳ל על ציפורני הרגליים, השומרת על ברק מושלם ומראה מסודר לאורך זמן ללא קילופים – אידיאלי לחודשי הקיץ ולכל ימות השנה.',
      },
      {
        id: 'medical-nail-reconstruction',
        num: '03',
        name: 'בנייה רפואית ברגליים',
        desc: 'שיקום והשלמה אסתטית לציפורני רגליים פגועות, שבורות, חסרות או שנפגעו מפטרת או טראומה, באמצעות חומרים ייעודיים המאפשרים לציפורן הטבעית לצמוח מתחת בצורה בריאה ומגנים עליה.',
      },
      {
        id: 'medical-pedicure',
        num: '04',
        name: 'פדיקור רפואי וטיפול בבעיות כף הרגל',
        desc: 'טיפול מקצועי, יסודי וסטרילי המותאם אישית לפתרון והקלה במגוון מצבים:',
        subItems: [
          {
            title: 'ציפורן חודרנית',
            desc: 'טיפול עדין ומדויק להסרת הקצה החודרני, הקלה מיידית בכאב ומניעת דלקות וחזרה של הבעיה.',
          },
          {
            title: 'פטרת עור וציפורניים',
            desc: 'ניקוי יסודי של הציפורן או העור הנגוע, הסרת שכבות פגועות והתאמת פרוטוקול טיפולי להמשך בבית לתמיכה בשיקום הציפורן והעור.',
          },
          {
            title: 'סדקים, יובש ועור מעובה',
            desc: 'טיפול ממוקד בעקבים סדוקים, יבלות ועור קשה, הכולל הסרה בטוחה והזנה עמוקה להשבת הגמישות, הרכות והנוחות בהליכה.',
          },
        ],
      },
    ],
  },
];

export const treatments: Treatment[] = treatmentCategories.flatMap((category) =>
  category.items.map((item) => ({
    ...item,
    categoryId: category.id,
    category: category.title,
  })),
);

/** Service keys used by /booking?service=… across CTAs, quick actions and the calendar. */
export const serviceNames: Record<string, string> = {
  ...Object.fromEntries(treatments.map((t) => [t.id, t.name])),
  face: 'טיפולי פנים לחות, זוהר והזנה',
};
