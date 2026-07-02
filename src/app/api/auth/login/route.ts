import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { users, students } from '@/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'edupredict-secret-key-2024';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // Find user
    const user = await db.select().from(users).where(eq(users.email, email)).limit(1);

    if (!user || user.length === 0) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Verify password
    const isValid = await bcrypt.compare(password, user[0].password);

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Get student info if user is a student
    let studentInfo = null;
    if (user[0].role === 'student') {
      const student = await db.select().from(students).where(eq(students.userId, user[0].id)).limit(1);
      if (student && student.length > 0) {
        studentInfo = student[0];
      }
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user[0].id, 
        email: user[0].email, 
        role: user[0].role,
        studentId: studentInfo?.id 
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return NextResponse.json({
      token,
      user: {
        id: user[0].id,
        name: user[0].name,
        email: user[0].email,
        role: user[0].role,
        studentId: studentInfo?.id,
        registerNumber: studentInfo?.registerNumber,
        department: studentInfo?.department,
        year: studentInfo?.year,
      },
    });
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
