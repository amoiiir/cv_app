import { NextRequest, NextResponse } from 'next/server';

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:3001';

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { email?: string; password?: string };

  if (!body.email || !body.password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  const response = await fetch(`${backendUrl}/api/users/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: body.email,
      password: body.password,
    }),
  });

  const payload = (await response.json()) as {
    token?: string;
    user?: { email?: string; fullName?: string };
    message?: string;
  };

  if (!response.ok || !payload.token) {
    return NextResponse.json(
      { error: payload.message ?? 'Login failed.' },
      { status: response.status || 401 },
    );
  }

  const loginResponse = NextResponse.json({ user: payload.user });
  loginResponse.cookies.set('mydigital_id_session', payload.token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return loginResponse;
}
