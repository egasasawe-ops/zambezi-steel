import { createHmac, timingSafeEqual } from 'node:crypto';
export default async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const { password } = await req.json().catch(() => ({}));
  const secret = process.env.ADMIN_TOKEN;
  const pass = process.env.ADMIN_PASSWORD;
  if (!secret || !pass || typeof password !== 'string') return Response.json({ error: 'Admin login is not configured. Set ADMIN_PASSWORD and ADMIN_TOKEN in Netlify.' }, { status: 503 });
  const a = Buffer.from(password); const b = Buffer.from(pass);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return Response.json({ error: 'Incorrect password' }, { status: 401 });
  const token = createHmac('sha256', secret).update('zambezi-admin-session').digest('hex');
  return Response.json({ token });
};
