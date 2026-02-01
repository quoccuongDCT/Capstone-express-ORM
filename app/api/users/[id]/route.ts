import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    if (type === 'created') {
      const images = await query(
        'SELECT * FROM images WHERE user_id = ? ORDER BY created_at DESC',
        [id]
      );
      return NextResponse.json(images);
    }

    if (type === 'saved') {
      const images = await query(
        'SELECT i.* FROM images i JOIN image_saves s ON i.id = s.image_id WHERE s.user_id = ? ORDER BY s.created_at DESC',
        [id]
      );
      return NextResponse.json(images);
    }

    const users = await query(
      'SELECT id, name, email, avatar_url, created_at FROM users WHERE id = ?',
      [id]
    );

    if ((users as any).length === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json((users as any)[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
