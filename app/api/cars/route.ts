// import { NextResponse } from 'next/server';
// import { pool } from '@/lib/db';

// export async function GET() {
//   try {
//     const query = `
//       SELECT DISTINCT ON (c.vehicle_id)
//         c.vehicle_id, -- ADD THIS LINE
//         c.make, 
//         c.model, 
//         c.year, 
//         c.city,
//         p.avg_daily_price,
//         p.rating,
//         p.completed_trips,
//         p.scraped_at
//       FROM cars c
//       JOIN price_snapshots p ON c.vehicle_id = p.vehicle_id
//       ORDER BY c.vehicle_id, p.scraped_at DESC;
//     `;
    
//     const result = await pool.query(query);
//     return NextResponse.json(result.rows);
//   } catch (error: any) {
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }