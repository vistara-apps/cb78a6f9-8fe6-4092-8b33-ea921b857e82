import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    // Generate Open Graph image for the frame
    // This is a simplified version - you'd typically use @vercel/og or similar
    
    const html = `
      <div style="
        width: 1200px;
        height: 630px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
        font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      ">
        <div style="
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 30px;
        ">
          <div style="
            width: 80px;
            height: 80px;
            background: #22c55e;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 40px;
          ">🌱</div>
          <h1 style="
            font-size: 72px;
            font-weight: bold;
            color: #166534;
            margin: 0;
          ">EcoTrack</h1>
        </div>
        <p style="
          font-size: 32px;
          color: #15803d;
          text-align: center;
          margin: 0;
          max-width: 800px;
        ">Track your carbon footprint, earn rewards, and make sustainability social</p>
      </div>
    `;

    return new NextResponse(html, {
      headers: {
        'Content-Type': 'text/html',
      },
    });
  } catch (error) {
    console.error('OG API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
