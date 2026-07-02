import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { users, students } from '@/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'edupredict-secret-key-2024';

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, role, registerNumber, department, year } = await request.json();

    // Check if user already exists
    const existingUser = await db.select().from(users).where(eq(users.email, email)).limit(1);

    if (existingUser && existingUser.length > 0) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await db.insert(users).values({
      name,
      email,
      password: hashedPassword,
      role: role || 'student',
    }).returning();

    let studentInfo = null;

    // If student, create student record
    if (role === 'student' && registerNumber) {
      const newStudent = await db.insert(students).values({
        userId: newUser[0].id,
        registerNumber,
        department: department || 'Computer Science',
        year: parseInt(year) || 1,
        targetScore: 85,
      }).returning();

      studentInfo = newStudent[0];
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: newUser[0].id, 
        email: newUser[0].email, 
        role: newUser[0].role,
        studentId: studentInfo?.id 
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return NextResponse.json({
      token,
      user: {
        id: newUser[0].id,
        name: newUser[0].name,
        email: newUser[0].email,
        role: newUser[0].role,
        studentId: studentInfo?.id,
        registerNumber: studentInfo?.registerNumber,
        department: studentInfo?.department,
        year: studentInfo?.year,
      },
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
