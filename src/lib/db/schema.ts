import { pgTable, text, uuid, numeric, timestamp, boolean, integer } from 'drizzle-orm/pg-core';

export const products = pgTable('products', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  category: text('category').notNull(),
  price: numeric('price').notNull(),
  description: text('description'),
  benefits: text('benefits'),
  usage: text('usage'),
  ingredients: text('ingredients'),
  imageUrl: text('imageurl'),
  status: text('status').notNull().default('active'),
  createdAt: timestamp('created_at').defaultNow()
});

export const articles = pgTable('articles', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  content: text('content'),
  imageUrl: text('imageurl'),
  createdAt: timestamp('created_at').defaultNow(),
  status: text('status').notNull().default('active'),
  isFeatured: boolean('is_featured').default(false).notNull(),
  viewCount: integer('view_count').default(0).notNull()
});
