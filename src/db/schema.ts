import { pgTable, text, serial, integer, timestamp, real, boolean, varchar } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  role: text('role').notNull().default('student'), // 'student', 'admin'
  createdAt: timestamp('created_at').defaultNow(),
});

export const students = pgTable('students', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  registerNumber: varchar('register_number', { length: 50 }).notNull().unique(),
  department: text('department').notNull(),
  year: integer('year').notNull(),
  targetScore: real('target_score'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const predictions = pgTable('predictions', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => students.id),
  studyHours: real('study_hours').notNull(),
  attendance: real('attendance').notNull(),
  previousMarks: real('previous_marks').notNull(),
  internalMarks: real('internal_marks').notNull(),
  assignmentScore: real('assignment_score').notNull(),
  predictedScore: real('predicted_score').notNull(),
  confidence: real('confidence'),
  riskLevel: text('risk_level'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const studyTracker = pgTable('study_tracker', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => students.id),
  date: timestamp('date').notNull(),
  studyHours: real('study_hours').notNull(),
  subject: text('subject'),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const achievements = pgTable('achievements', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => students.id),
  badgeName: text('badge_name').notNull(),
  description: text('description'),
  points: integer('points').default(0),
  earnedAt: timestamp('earned_at').defaultNow(),
});

export const alerts = pgTable('alerts', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => students.id),
  message: text('message').notNull(),
  type: text('type').notNull(), // 'warning', 'danger', 'info', 'success'
  isRead: boolean('is_read').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});
