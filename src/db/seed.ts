// This script generates raw SQL for seeding the database.
// It does not connect to the database directly, avoiding network issues.

// Helper function to escape single quotes in SQL strings
const escapeSql = (str: string | null | undefined) => {
  if (str === null || str === undefined) {
    return 'NULL';
  }
  return "'" + str.replace(/'/g, "''") + "'";
};

const productsData = [
  {
    name: 'الفطر الريشي (RG)',
    description: 'يعرف بـ "ملك الأعشاب"، وهو فطر غني بالسكريات المتعددة والأدينوزين والتريتربينويدات والبروتين والألياف، ويساعد على تعزيز المناعة الطبيعية للجسم.',
    benefits: 'دعم المناعة، تحسين الدورة الدموية، إزالة السموم من الجسم.',
    usage: 'كبسولة واحدة يوميًا للأسبوع الأول، ثم 2-3 كبسولات يوميًا.',
    price: '85.00',
    category: 'المكملات الغذائية',
    imageUrl: 'https://i.postimg.cc/P5tWn3M7/reishi-gano-rg.png',
    stock: 100,
    status: 'active' as const,
  },
  {
    name: 'جانوسليوم (GL)',
    description: 'مستخلص من فطر الجانوديرما لوسيدوم بعمر 14 يومًا. غني بالسكريات المتعددة والجرمانيوم العضوي والفيتامينات والمعادن، ويعزز توازن الجسم.',
    benefits: 'تعزيز وظائف المخ، توفير الأكسجين للجسم، دعم نظام المناعة.',
    usage: 'كبسولة واحدة يوميًا للأسبوع الأول، ثم 2-3 كبسولات يوميًا.',
    price: '85.00',
    category: 'المكملات الغذائية',
    imageUrl: 'https://i.postimg.cc/4xYjD0fK/ganocelium-gl.png',
    stock: 100,
    status: 'active' as const,
  },
  {
    name: 'سبيرولينا',
    description: 'طحالب خضراء مزرقة تعتبر "غذاءً خارقًا" لاحتوائها على البروتين الكامل والفيتامينات والمعادن ومضادات الأكسدة. مثالية لدعم النظام الغذائي.',
    benefits: 'مصدر غني بالبروتين، دعم مستويات الطاقة، تعزيز الصحة العامة.',
    usage: '6-10 أقراص يوميًا مع الماء، قبل أو بعد الوجبات.',
    price: '95.00',
    category: 'المكملات الغذائية',
    imageUrl: 'https://i.postimg.cc/L5R7WJbH/spirulina.png',
    stock: 100,
    status: 'active' as const,
  },
  {
    name: 'قهوة لينجزي 3 في 1',
    description: 'مزيج فريد من أجود أنواع حبوب القهوة مع مستخلص فطر الجانوديرما. قهوة صحية بطعم غني وقوام كريمي، قليلة الكافيين.',
    benefits: 'طعم رائع، دعم الحيوية والنشاط، بديل صحي للقهوة العادية.',
    usage: 'أفرغ محتوى الكيس في كوب، أضف الماء الساخن وحرك جيدًا.',
    price: '45.00',
    category: 'المشروبات الصحية',
    imageUrl: 'https://i.postimg.cc/k4zSgJgW/lingzhi-coffee.png',
    stock: 100,
    status: 'active' as const,
  },
  {
    name: 'صابون جانوزي',
    description: 'صابون لطيف غني بمستخلص الجانوديرما وزيت النخيل. ينظف البشرة بلطف مع الحفاظ على زيوتها الطبيعية دون الإضرار ببنيتها.',
    benefits: 'تنظيف فعال، ترطيب البشرة، مناسب لجميع أنواع البشرة.',
    usage: 'يستخدم لغسل الوجه والجسم حسب الحاجة.',
    price: '25.00',
    category: 'العناية الشخصية',
    imageUrl: 'https://i.postimg.cc/HxbV3kCj/ganozhi-soap.png',
    stock: 100,
    status: 'active' as const,
  },
  {
    name: 'معجون أسنان جانوزي',
    description: 'معجون أسنان مبتكر يحتوي على مستخلص الجانوديرما عالي الجودة وهلام غذائي ومنثول. خالٍ من الفلورايد والمواد الملونة.',
    benefits: 'ينظف الأسنان بفعالية، يحافظ على صحة اللثة، يمنح نفسًا منعشًا.',
    usage: 'يستخدم لتنظيف الأسنان مرتين يوميًا.',
    price: '30.00',
    category: 'العناية الشخصية',
    imageUrl: 'https://i.postimg.cc/J4N4Zg2K/ganozhi-toothpaste.png',
    stock: 100,
    status: 'active' as const,
  },
  {
    name: 'فطر عرف الأسد',
    description: 'يعرف بـ "مقوي الأعصاب"، وهو مكمل غذائي معروف بقدرته على دعم صحة الدماغ والجهاز العصبي، وتحسين الذاكرة والتركيز.',
    benefits: 'تعزيز الوظائف الإدراكية، دعم صحة الجهاز العصبي، تحسين التركيز.',
    usage: '2-4 أقراص يوميًا مع الماء.',
    price: '110.00',
    category: 'المكملات الغذائية',
    imageUrl: 'https://i.postimg.cc/Bv4GzY3g/lions-mane.png',
    stock: 100,
    status: 'active' as const,
  },
  {
    name: 'قهوة الكورديسيبس',
    description: 'قهوة فاخرة معززة بمستخلص فطر الكورديسيبس، الذي يشتهر بزيادة القدرة على التحمل والطاقة ومكافحة التعب.',
    benefits: 'زيادة الطاقة والتحمل، تحسين وظائف الجهاز التنفسي، طعم مميز.',
    usage: 'أفرغ محتوى الكيس في كوب، أضف الماء الساخن وحرك.',
    price: '55.00',
    category: 'المشروبات الصحية',
    imageUrl: 'https://i.postimg.cc/W3m4Yy7M/cordyceps-coffee.png',
    stock: 100,
    status: 'active' as const,
  },
];

const articlesData = [
  {
    title: 'فوائد الفطر الريشي لتعزيز المناعة',
    content: 'يعتبر الفطر الريشي، أو "ملك الأعشاب"، من أقوى المكونات الطبيعية لدعم جهاز المناعة. بفضل مركباته الفريدة، يساعد الجسم على مقاومة الأمراض والتكيف مع الضغوطات اليومية بفعالية.',
    category: 'الصحة العامة',
    imageUrl: 'https://i.postimg.cc/L8yPzBqj/reishi-benefits-article.png',
    author: 'خبراء الصحة في DXN',
    status: 'published' as const,
  },
  {
    title: 'سبيرولينا: الكنز الغذائي الذي تحتاجه يوميًا',
    content: 'تعتبر سبيرولينا مصدرًا غذائيًا متكاملًا، حيث تحتوي على نسبة عالية من البروتين والفيتامينات والمعادن الأساسية. إن إضافتها إلى نظامك الغذائي اليومي يعزز طاقتك وحيويتك بشكل ملحوظ.',
    category: 'التغذية',
    imageUrl: 'https://i.postimg.cc/tJ0gN7Yv/spirulina-benefits-article.png',
    author: 'خبراء الصحة في DXN',
    status: 'published' as const,
  },
  {
    title: 'كيف تحافظ على بشرة نضرة مع منتجات DXN؟',
    content: 'العناية بالبشرة تبدأ من الداخل والخارج. منتجات العناية الشخصية من DXN، مثل صابون جانوزي، تعمل على تنظيف بشرتك بلطف مع الحفاظ على توازنها الطبيعي، لتمنحك إشراقة وصحة.',
    category: 'العناية بالبشرة',
    imageUrl: 'https://i.postimg.cc/prkC6g2g/skin-care-article.png',
    author: 'خبراء الصحة في DXN',
    status: 'published' as const,
  },
  {
    title: 'قهوة صحية؟ نعم، مع قهوة لينجزي من DXN',
    content: 'استمتع بفنجان قهوتك اليومي دون الشعور بالذنب. قهوة لينجزي من DXN تجمع بين المذاق الرائع والفوائد الصحية لفطر الجانوديرما، مما يجعلها الخيار الأمثل لبدء يومك بنشاط وحيوية.',
    category: 'المشروبات الصحية',
    imageUrl: 'https://i.postimg.cc/3wQxGf3G/healthy-coffee-article.png',
    author: 'خبراء الصحة في DXN',
    status: 'published' as const,
  },
  {
    title: 'أسرار فطر عرف الأسد لصحة الدماغ والتركيز',
    content: 'في عالم مليء بالمشتتات، أصبح الحفاظ على التركيز تحديًا. فطر عرف الأسد هو حليفك الطبيعي لدعم صحة الدماغ، وتحسين الذاكرة، وتعزيز قدرتك على التركيز الذهني لإنجاز مهامك بكفاءة.',
    category: 'الصحة العامة',
    imageUrl: 'https://i.postimg.cc/G3xXyZ2p/lions-mane-article.png',
    author: 'خبراء الصحة في DXN',
    status: 'published' as const,
  },
  {
    title: 'لماذا يعتبر معجون جانوزي خيارًا أفضل لصحة فمك؟',
    content: 'صحة الفم هي جزء لا يتجزأ من الصحة العامة. معجون جانوزي بتركيبته الطبيعية الخالية من الفلورايد، ينظف أسنانك ولثتك بعمق، ويمنحك ابتسامة واثقة ونفسًا منعشًا يدوم طويلًا.',
    category: 'العناية الشخصية',
    imageUrl: 'https://i.postimg.cc/6p7qN7yL/toothpaste-article.png',
    author: 'خبراء الصحة في DXN',
    status: 'published' as const,
  },
];

function generateSql() {
  console.log('-- Deleting existing data --');
  console.log('DELETE FROM articles;');
  console.log('DELETE FROM products;\n');

  console.log('-- Inserting products --');
  for (const product of productsData) {
    const sql = `INSERT INTO products (name, description, benefits, usage, price, category, imageUrl, status) VALUES (${escapeSql(product.name)}, ${escapeSql(product.description)}, ${escapeSql(product.benefits)}, ${escapeSql(product.usage)}, ${escapeSql(product.price)}, ${escapeSql(product.category)}, ${escapeSql(product.imageUrl)}, ${escapeSql(product.status)});`;
    console.log(sql);
  }

  console.log('\n-- Inserting articles --');
  for (const article of articlesData) {
    const sql = `INSERT INTO articles (title, content, category, imageUrl, status) VALUES (${escapeSql(article.title)}, ${escapeSql(article.content)}, ${escapeSql(article.category)}, ${escapeSql(article.imageUrl)}, ${escapeSql(article.status)});`;
    console.log(sql);
  }
  
  console.log('\n-- Seeding SQL generated successfully! --');
}

generateSql();
