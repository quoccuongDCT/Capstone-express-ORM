import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { user_id } = await request.json();

    if (!user_id) {
      return NextResponse.json({ error: 'Missing user_id' }, { status: 400 });
    }

    const result = await query(
      'INSERT INTO image_saves (user_id, image_id) VALUES (?, ?)',
      [user_id, id]
    );

    return NextResponse.json(
      { message: 'Image saved successfully', saveId: (result as any).insertId },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json({ error: 'Image already saved' }, { status: 400 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { user_id } = await request.json();

    if (!user_id) {
      return NextResponse.json({ error: 'Missing user_id' }, { status: 400 });
    }

    const result = await query(
      'DELETE FROM image_saves WHERE user_id = ? AND image_id = ?',
      [user_id, id]
    );

    if ((result as any).affectedRows === 0) {
      return NextResponse.json({ error: 'Save not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Image unsaved successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
