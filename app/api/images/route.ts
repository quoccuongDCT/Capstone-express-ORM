import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const searchTerm = searchParams.get('search');

    if (searchTerm) {
      const images = await query(
        'SELECT i.*, u.name as creator_name, u.email as creator_email FROM images i JOIN users u ON i.user_id = u.id WHERE i.title LIKE ? ORDER BY i.created_at DESC',
        [`%${searchTerm}%`]
      );
      return NextResponse.json(images);
    }

    const images = await query(
      'SELECT i.*, u.name as creator_name, u.email as creator_email FROM images i JOIN users u ON i.user_id = u.id ORDER BY i.created_at DESC'
    );
    return NextResponse.json(images);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { title, description, image_url, user_id } = await request.json();

    if (!title || !image_url || !user_id) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const result = await query(
      'INSERT INTO images (title, description, image_url, user_id) VALUES (?, ?, ?, ?)',
      [title, description || null, image_url, user_id]
    );

    return NextResponse.json(
      { message: 'Image uploaded successfully', imageId: (result as any).insertId },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
