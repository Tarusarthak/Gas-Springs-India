import { NextResponse } from 'next/server';
import { PRODUCTS } from '@/lib/products';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { weight, length } = body;

    if (!weight || !length || weight <= 0 || length <= 0) {
      return NextResponse.json({ error: 'Invalid weight or length' }, { status: 400 });
    }

    // Formula: (weight × 9.81 × length) / 2
    const requiredForce = (weight * 9.81 * length) / 2;

    // Sort products by how close their force is to required force
    const recommendations = PRODUCTS
      .map(product => ({
        ...product,
        forceDiff: Math.abs(product.force - requiredForce),
        forceRatio: product.force / requiredForce,
      }))
      .sort((a, b) => a.forceDiff - b.forceDiff)
      .slice(0, 4)
      .map(({ forceDiff, forceRatio, ...product }) => ({
        ...product,
        matchScore: Math.max(0, 100 - (forceDiff / requiredForce) * 100),
      }));

    return NextResponse.json({
      requiredForce: Math.round(requiredForce * 100) / 100,
      weight,
      length,
      recommendations,
    });
  } catch (error) {
    console.error('Calculator API error:', error);
    return NextResponse.json({ error: 'Calculation failed' }, { status: 500 });
  }
}
