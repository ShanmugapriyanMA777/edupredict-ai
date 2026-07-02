import { NextResponse } from 'next/server';
import { db } from '@/db';
import { users, students } from '@/db/schema';
import bcrypt from 'bcryptjs';

export async function POST() {
  try {
    // Hash passwords
    const demoPassword = await bcrypt.hash('demo123', 10);
    const adminPassword = await bcrypt.hash('admin123', 10);

    // Create demo student user
    const demoUser = await db.insert(users).values({
      name: 'Demo Student',
      email: 'demo@edupredict.ai',
      password: demoPassword,
      role: 'student',
    }).returning();

    // Create student record for demo user
    await db.insert(students).values({
      userId: demoUser[0].id,
      registerNumber: 'DEMO2024001',
      department: 'Computer Science',
      year: 3,
      targetScore: 85,
    });

    // Create admin user
    await db.insert(users).values({
      name: 'Admin User',
      email: 'admin@edupredict.ai',
      password: adminPassword,
      role: 'admin',
    }).returning();

    return NextResponse.json({
      message: 'Demo users created successfully',
      credentials: {
        student: { email: 'demo@edupredict.ai', password: 'demo123' },
        admin: { email: 'admin@edupredict.ai', password: 'admin123' },
      },
    });
  } catch (error: any) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to seed database' },
      { status: 500 }
    );
  }
}
