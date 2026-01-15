import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    // Fetch car details and price history in parallel for speed
    const carQuery = pool.query('SELECT * FROM cars WHERE vehicle_id = $1', [id]);
    const priceQuery = pool.query(
      'SELECT * FROM price_snapshots WHERE vehicle_id = $1 ORDER BY scraped_at DESC',
      [id]
    );

    const [carRes, priceRes] = await Promise.all([carQuery, priceQuery]);

    if (carRes.rows.length === 0) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 });
    }

    // Return a combined object
    return NextResponse.json({
      details: carRes.rows[0],
      history: priceRes.rows
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}