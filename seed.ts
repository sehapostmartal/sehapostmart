import dotenv from 'dotenv';
import path from 'path';
import postgres from 'postgres';

// Load environment variables first
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

// Verify DATABASE_URL is loaded
const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  console.error('❌ Error: DATABASE_URL is not set in .env.local');
  process.exit(1);
}

// Create a direct database connection with service role for seeding
const sql = postgres(dbUrl, { 
  max: 1,
  // Add connection error handling
  onnotice: (notice) => console.log('DB Notice:', notice.message),
  onparameter: (key, value) => console.log(`DB Parameter: ${key} = ${value}`)
});

// Import schema and drizzle
import { drizzle } from 'drizzle-orm/postgres-js';
import { products, articles } from './src/lib/db/schema';

// Initialize db with direct connection
const db = drizzle(sql);

// Function to check if we have the necessary permissions
async function checkPermissions() {
  try {
    const result = await sql`
      SELECT 
        current_user as "user",
        current_database() as "database",
        current_schema() as "schema",
        has_table_privilege(current_user, 'products', 'SELECT, INSERT, DELETE') as can_manage_products,
        has_table_privilege(current_user, 'articles', 'SELECT, INSERT, DELETE') as can_manage_articles;
    `;
    console.log('🔐 Database connection and permissions:');
    console.table(result);
    return result[0].can_manage_products && result[0].can_manage_articles;
  } catch (error) {
    console.error('❌ Error checking database permissions:');
    console.error(error);
    return false;
  }
}

const initialProducts = [
  {
    name: "قهوة لينجزي السوداء 2 في 1",
    description: "قهوة صحية خالية من السكر وممزوجة بفطر الجانوديرما لتعزيز المناعة والنشاط.",
    price: "75", // Drizzle's numeric type expects a string
    category: "مشروبات",
    imageUrl: "/placeholder.svg"
  },
  {
    name: "سبيرولينا",
    description: "مكمل غذائي غني بالفيتامينات والمعادن والبروتين، يعتبر غذاءً متكاملاً لدعم الصحة العامة.",
    price: "120",
    category: "مكملات غذائية",
    imageUrl: "/placeholder.svg"
  },
  {
    name: "صابون جانوزي",
    description: "صابون لطيف على البشرة غني بخلاصة فطر الجانوديرما وزيت النخيل، ينظف البشرة مع الحفاظ على رطوبتها.",
    price: "55",
    category: "عناية شخصية",
    imageUrl: "/placeholder.svg"
  },
  {
    name: "زيت جوز الهند البكر العضوي",
    description: "زيت نقي متعدد الاستخدامات، مثالي للطبخ الصحي والعناية بالشعر والبشرة.",
    price: "95",
    category: "أغذية صحية",
    imageUrl: "/placeholder.svg"
  },
  {
    name: "فطر عرف الأسد",
    description: "مكمل غذائي معروف بقدرته على دعم صحة الدماغ والجهاز العصبي وتعزيز التركيز والذاكرة.",
    price: "150",
    category: "مكملات غذائية",
    imageUrl: "/placeholder.svg"
  },
  {
    name: "معجون أسنان جانوزي",
    description: "معجون أسنان منعش وخالي من الفلورايد، يحتوي على الجانوديرما للحفاظ على صحة اللثة والأسنان.",
    price: "60",
    category: "عناية شخصية",
    imageUrl: "/placeholder.svg"
  },
  {
    name: "مشروب الكوكوزي",
    description: "مشروب شوكولاتة لذيذ ومغذي معزز بخلاصة الجانوديرما، مثالي للأطفال والكبار.",
    price: "85",
    category: "مشروبات",
    imageUrl: "/placeholder.svg"
  },
  {
    name: "خل التفاح العضوي",
    description: "خل طبيعي غير مصفى، يساعد على دعم عملية الهضم الصحي وتنظيم مستويات السكر في الدم.",
    price: "70",
    category: "أغذية صحية",
    imageUrl: "/placeholder.svg"
  },
  {
    name: "فطر الكورديسيبس",
    description: "مكمل طبيعي لزيادة الطاقة والقدرة على التحمل، يدعم وظائف الرئة والكلى ويحسن الأداء البدني.",
    price: "180",
    category: "مكملات غذائية",
    imageUrl: "/placeholder.svg"
  },
  {
    name: "شاي لاتيه",
    description: "مزيج فريد من الشاي الفاخر مع كريمة نباتية وخلاصة الجانوديرما لتجربة شاي غنية ومريحة.",
    price: "90",
    category: "مشروبات",
    imageUrl: "/placeholder.svg"
  }
];

const initialArticles = [
  {
    title: "أهمية فيتامين د: المصادر والفوائد",
    description: "اكتشف لماذا يعتبر فيتامين د ضرورياً لصحة العظام والمناعة، وأفضل الطرق للحصول عليه من الشمس والغذاء.",
    imageUrl: "/placeholder.svg",
    category: "صحة عامة" // The schema requires a category
  },
  {
    title: "سبيرولينا: الكنز الغذائي الأخضر",
    description: "تعرف على الفوائد المذهلة لطحالب السبيرولينا، الغذاء الخارق الذي يدعم صحتك بالطاقة والعناصر الغذائية.",
    imageUrl: "/placeholder.svg",
    category: "تغذية"
  },
  {
    title: "كيف تختار أفضل مكمل غذائي لاحتياجاتك؟",
    description: "دليل شامل يساعدك على فهم أنواع المكملات الغذائية المختلفة وكيفية اختيار ما يناسب أهدافك الصحية.",
    imageUrl: "/placeholder.svg",
    category: "مكملات غذائية"
  },
  {
    title: "الجانوديرما: الفطر المعجزة وتأثيره على الصحة",
    description: "استكشف تاريخ وفوائد فطر الجانوديرما (الريشي)، وكيف يمكن أن يساهم في تعزيز مناعتك وحيويتك.",
    imageUrl: "/placeholder.svg",
    category: "صحة عامة"
  },
  {
    title: "5 نصائح بسيطة لنمط حياة أكثر صحة",
    description: "ابدأ رحلتك نحو العافية مع هذه النصائح العملية التي يمكنك تطبيقها بسهولة في روتينك اليومي.",
    imageUrl: "/placeholder.svg",
    category: "أسلوب حياة"
  },
  {
    title: "فوائد زيت جوز الهند للشعر والبشرة",
    description: "تعرف على الاستخدامات الجمالية لزيت جوز الهند وكيف يمكن أن يصبح جزءاً أساسياً من روتين العناية الطبيعي الخاص بك.",
    imageUrl: "/placeholder.svg",
    category: "عناية شخصية"
  },
  {
    title: "صحة الجهاز الهضمي: مفتاح العافية الشاملة",
    description: "اكتشف العلاقة بين صحة أمعائك وحالتك المزاجية ومناعتك، واحصل على نصائح لتعزيز بكتيريا الأمعاء النافعة.",
    imageUrl: "/placeholder.svg",
    category: "صحة عامة"
  },
  {
    title: "الكورديسيبس: سر الطاقة والتحمل لدى الرياضيين",
    description: "تعرف على هذا الفطر النادر وكيف يساعد على تحسين الأداء الرياضي وزيادة مستويات الطاقة بشكل طبيعي.",
    imageUrl: "/placeholder.svg",
    category: "مكملات غذائية"
  },
  {
    title: "مضادات الأكسدة: كيف تحمي جسمك من الأمراض؟",
    description: "فهم دور مضادات الأكسدة في مكافحة الجذور الحرة وأهم الأطعمة والمكملات الغنية بها.",
    imageUrl: "/placeholder.svg",
    category: "تغذية"
  },
  {
    title: "النوم الجيد: أساس الصحة الجسدية والنفسية",
    description: "اكتشف أهمية النوم وكيف يمكن لتحسين جودته أن يغير حياتك الصحية للأفضل.",
    imageUrl: "/placeholder.svg",
    category: "أسلوب حياة"
  }
];

async function seed() {
  try {
    // Check permissions before proceeding
    const hasPermissions = await checkPermissions();
    if (!hasPermissions) {
      console.error('❌ Insufficient database permissions to run seed. Make sure the database user has the necessary privileges.');
      process.exit(1);
    }
    console.log('🌱 Starting to seed the database...');
    console.log(`📊 Database URL: ${process.env.DATABASE_URL ? '✅ Found' : '❌ Not found'}`);

    // Clear existing data with error handling
    console.log('🧹 Clearing existing data...');
    let deletedArticles = [];
    let deletedProducts = [];
    
    try {
      // First try with RETURNING clause (works if permissions allow)
      const result = await db.delete(articles).returning();
      deletedArticles = result;
      console.log(`🗑️  Deleted ${deletedArticles.length} articles.`);
    } catch (error: any) {
      console.log('⚠️  Could not use RETURNING with DELETE, trying without...');
      await db.delete(articles);
      console.log('🗑️  Deleted articles (count not available due to permissions)');
    }
    
    try {
      const result = await db.delete(products).returning();
      deletedProducts = result;
      console.log(`🗑️  Deleted ${deletedProducts.length} products.`);
    } catch (error: any) {
      console.log('⚠️  Could not use RETURNING with DELETE, trying without...');
      await db.delete(products);
      console.log('🗑️  Deleted products (count not available due to permissions)');
    }

    // Insert new products with error handling
    console.log('🔄 Inserting products...');
    let insertedProducts = [];
    try {
      insertedProducts = await db.insert(products).values(initialProducts).returning();
      console.log(`✅ Inserted ${insertedProducts.length} products.`);
    } catch (error) {
      console.error('❌ Error inserting products:');
      console.error(error);
      // Try inserting one by one to identify problematic records
      console.log('Attempting to insert products one by one...');
      for (const product of initialProducts) {
        try {
          const [result] = await db.insert(products).values(product).returning();
          insertedProducts.push(result);
          console.log(`✅ Inserted product: ${product.name}`);
        } catch (productError: any) {
          const errorMessage = productError instanceof Error ? productError.message : String(productError);
          console.error(`❌ Failed to insert product ${product.name}:`, errorMessage);
        }
      }
    }

    // Insert new articles with error handling
    console.log('\n🔄 Inserting articles...');
    let insertedArticles = [];
    try {
      // Add required fields that might be missing
      const articlesWithRequiredFields = initialArticles.map(article => ({
        ...article,
        status: 'active' as const,
        isFeatured: false,
        viewCount: 0,
        createdAt: new Date()
      }));
      
      const result = await db.insert(articles).values(articlesWithRequiredFields).returning();
      insertedArticles = result;
      console.log(`✅ Inserted ${insertedArticles.length} articles.`);
    } catch (error) {
      console.error('❌ Error inserting articles:');
      console.error(error);
      // Try inserting one by one to identify problematic records
      console.log('Attempting to insert articles one by one...');
      for (const article of initialArticles) {
        try {
          const [result] = await db.insert(articles).values({
            ...article,
            status: 'active' as const,
            isFeatured: false,
            viewCount: 0,
            createdAt: new Date()
          }).returning();
          insertedArticles.push(result);
          console.log(`✅ Inserted article: ${article.title}`);
        } catch (articleError: any) {
          const errorMessage = articleError instanceof Error ? articleError.message : String(articleError);
          console.error(`❌ Failed to insert article ${article.title}:`, errorMessage);
        }
      }
    }

    // Verify insertion with error handling
    let productCount: typeof products.$inferSelect[] = [];
    let articleCount: typeof articles.$inferSelect[] = [];
    
    try {
      const result = await db.select().from(products);
      productCount = result;
    } catch (error: any) {
      console.error('❌ Error counting products:', error.message);
      productCount = [];
    }
    
    try {
      const result = await db.select().from(articles);
      articleCount = result;
    } catch (error: any) {
      console.error('❌ Error counting articles:', error.message);
      articleCount = [];
    }
    
    console.log('\n📊 Database Status After Seeding:');
    console.log(`🛍️  Total products in database: ${productCount.length}`);
    console.log(`📝 Total articles in database: ${articleCount.length}`);
    
    if (productCount.length === 0 || articleCount.length === 0) {
      console.warn('⚠️  Warning: Some tables appear to be empty after seeding.');
    }

    console.log('\n✅ Database seeded successfully!');
    console.log(`🛍️  Total products: ${productCount.length}`);
    console.log(`📝 Total articles: ${articleCount.length}`);
    
    // Show sample of inserted data
    if (productCount.length > 0) {
      console.log('\nSample product:', {
        id: productCount[0].id,
        name: productCount[0].name,
        price: productCount[0].price,
        category: productCount[0].category
      });
    }
    
    if (articleCount.length > 0) {
      console.log('\nSample article:', {
        id: articleCount[0].id,
        title: articleCount[0].title,
        category: articleCount[0].category,
        status: articleCount[0].status
      });
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding the database:');
    console.error(error);
    
    // Provide more helpful error information
    if (error && typeof error === 'object' && 'code' in error) {
      console.error(`Error code: ${(error as any).code}`);
    }
    if (error && typeof error === 'object' && 'details' in error) {
      console.error('Error details:', (error as any).details);
    }
    if (error && typeof error === 'object' && 'hint' in error) {
      console.error('Hint:', (error as any).hint);
    }
    
    if (error instanceof Error) {
      console.error('\n🔍 Error Details:');
      console.error(`- Message: ${error.message}`);
      console.error(`- Stack: ${error.stack?.split('\n')[1]?.trim()}`);
    }
    
    process.exit(1);
  }
}

// Run the seed function with proper cleanup
async function runSeed() {
  try {
    await seed();
    console.log('✅ Seed completed successfully');
  } catch (error) {
    console.error('❌ Seed failed');
    console.error(error);
  } finally {
    // Ensure the database connection is closed
    await sql.end();
    process.exit(0);
  }
}

// Handle process termination
process.on('SIGINT', async () => {
  console.log('\n🛑 Received SIGINT. Cleaning up...');
  await sql.end();
  process.exit(0);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

// Start the seed process
runSeed();
