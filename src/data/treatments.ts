export type Treatment = {
  num: string;
  name: string;
  tag: string;
  desc: string;
  price: string;
  href: string;
};

export const treatments: Treatment[] = [
  { num: '01', name: 'טיפול פנים קלאסי', tag: 'טיפוח עור הפנים', desc: 'ניקוי עמוק, פילינג אנזימטי או ביולוגי בהתאמה, ניקוז עדין והזנה בוויטמינים ובנוגדי חמצון.', price: '₪350', href: '/booking?service=face' },
  { num: '02', name: 'פדיקור רפואי משולב', tag: 'פדיקור פרא-רפואי', desc: 'טיפול בעור סדוק, יבלות ועומסים, עם תכשירי PHARM FOOT לחיטוי, החלמה ושיקום כף הרגל.', price: '₪250', href: '/booking?service=pedicure' },
  { num: '03', name: 'אנטי אייג׳ינג פרימיום', tag: 'מיצוק וחידוש', desc: 'עידוד קולגן ואלסטין, פפטידים ביו-ממטיים וחומצה היאלורונית לשיפור מרקם והפחתת עומק קמטים.', price: '₪550', href: '/booking?service=antiaging' },
  { num: '04', name: 'אקנה ופיגמנטציה', tag: 'פתרונות דרמטולוגיים', desc: 'אבחון גורמי הפצעים או הכתמים, פרוטוקול AHA/BHA מבוקר והבהרה בטוחה — עם שגרת בית מלווה.', price: '₪400', href: '/booking?service=acne' },
  { num: '05', name: 'שיקום ציפורן חודרנית', tag: 'טכנולוגיית סילבר', desc: 'שחרור לחץ וכאב ללא ניתוח, חיטוי אנטי-בקטריאלי והדרכה לשמירה על התוצאה לאורך זמן.', price: '₪180', href: '/booking?service=nail' },
  { num: '06', name: 'עיניים וצוואר ממוקד', tag: 'טיפוח משלים', desc: 'פרוטוקול לאזור העדין: הפחתת נפיחות ועיגולים כהים, פפטידים ועיסוי לימפטי למיצוק.', price: '₪280', href: '/booking?service=eyes' },
];