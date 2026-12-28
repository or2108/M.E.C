export type Product = {
  id: string;
  brand: string;
  tag: string;
  name: string;
  price: string;
  vol: string;
  description: string;
  /** Real packaging family: dropper bottle, standard jar, wide treatment jar. */
  form: 'bottle' | 'jar' | 'wideJar';
};

export const products: Product[] = [
  {
    id: 'kadir-468',
    brand: 'Dr. Kadir',
    tag: 'Meso Booster',
    name: 'מזו בוסטר היאלורון',
    price: '₪210',
    vol: '30 מ״ל · סרום לחות אינטנסיבי',
    description: 'סרום הזנה והידרציה עם חומצה היאלורונית, לשיפור מרקם העור ולחות עמוקה לאורך היום.',
    form: 'bottle',
  },
  {
    id: 'phd-calma6',
    brand: 'PHD',
    tag: 'Anti-Aging',
    name: 'מסכה טיפולית למיצוק',
    price: '₪317',
    vol: '50 מ״ל · מיצוק והפחתת קמטים',
    description: 'תכשיר טיפולי למיצוק עדין ולהחלקת קמטים, עם מרקם נעים ועור מרגוע.',
    form: 'wideJar',
  },
  {
    id: 'kadir-474',
    brand: 'Dr. Kadir',
    tag: 'Lightening',
    name: 'סרום הבהרה אלפא ארבוטין',
    price: '₪317',
    vol: '30 מ״ל · הבהרה ממוקדת',
    description: 'סרום ממוקד לעבודה עם פיגמנטציה והבהרה בטוחה, בהשגחה קלינית.',
    form: 'bottle',
  },
  {
    id: 'pharm-urea6',
    brand: 'Pharm Foot',
    tag: 'Pharm Foot',
    name: 'אוריאה פורטה',
    price: '₪180',
    vol: 'פדיקור פרא-רפואי',
    description: 'תכשיר אוריאה לריכוך עור סדוק, טיפול בעקבים ושיקום כף הרגל.',
    form: 'jar',
  },
  {
    id: 'phd-acure1',
    brand: 'PHD',
    tag: 'Daily Care',
    name: 'קרם לחות טיפולי משקם',
    price: '₪210',
    vol: 'UVA & UVB · לחות יומית',
    description: 'קרם יומי עם הגנה ולחות, לשימוש קליני בבית בין טיפולים.',
    form: 'jar',
  },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

/** Maps a SKU to its real vessel family for the stage. */
export function productForm(id: string): Product['form'] {
  return getProduct(id)?.form ?? 'jar';
}
