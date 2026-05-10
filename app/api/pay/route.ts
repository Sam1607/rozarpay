import {
  NextRequest,
  NextResponse,
} from 'next/server';

const reasons = [
  'Insufficient funds',
  'Bank declined transaction',
  'Daily limit exceeded',
];

export async function POST(
  req: NextRequest
) {
  await req.json();

  const random = Math.random() * 100;

  if (random < 60) {
    await delay(2000);

    return NextResponse.json({
      status: 'success',
    });
  }

  if (random < 85) {
    await delay(2000);

    return NextResponse.json({
      status: 'failed',
      reason:
        reasons[
          Math.floor(
            Math.random() * reasons.length
          )
        ],
    });
  }

  await delay(8000);

  return NextResponse.json({
    status: 'success',
  });
}

const delay = (ms: number) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};