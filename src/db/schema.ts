import { pgTable, text, timestamp, integer, boolean, serial, varchar } from 'drizzle-orm/pg-core';

// Users table
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: text('password').notNull(),
  fullName: varchar('full_name', { length: 255 }).notNull(),
  credits: integer('credits').notNull().default(0),
  role: varchar('role', { length: 50 }).notNull().default('user'), // 'user' or 'admin'
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Transactions table
export const transactions = pgTable('transactions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  type: varchar('type', { length: 50 }).notNull(), // 'purchase', 'usage', 'refund'
  amount: integer('amount').notNull(),
  description: text('description').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// Services table
export const services = pgTable('services', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  deviceModel: varchar('device_model', { length: 255 }).notNull(),
  serviceType: varchar('service_type', { length: 100 }).notNull(), // 'FRP Unlock', 'Account Reset', etc.
  status: varchar('status', { length: 50 }).notNull().default('pending'), // 'pending', 'processing', 'completed', 'failed'
  creditsUsed: integer('credits_used').notNull(),
  imei: varchar('imei', { length: 50}),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  completedAt: timestamp('completed_at'),
});

// Pricing plans table
export const pricingPlans = pgTable('pricing_plans', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  credits: integer('credits').notNull(),
  price: integer('price').notNull(), // in cents
  popular: boolean('popular').notNull().default(false),
  features: text('features').notNull(), // JSON string
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// Server status table
export const serverStatus = pgTable('server_status', {
  id: serial('id').primaryKey(),
  serverName: varchar('server_name', { length: 100 }).notNull(),
  status: varchar('status', { length: 50 }).notNull().default('online'), // 'online', 'offline', 'maintenance'
  uptime: integer('uptime').notNull().default(0), // percentage
  lastChecked: timestamp('last_checked').notNull().defaultNow(),
});
