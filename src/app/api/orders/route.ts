import { NextResponse } from 'next/server';
import { db } from '@/db';
import { orders, orderItems } from '@/db/schema';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, customerEmail, customerPhone, deliveryAddress, orderType, items, totalAmount, notes } = body;

    // Validate required fields
    if (!customerName || !customerEmail || !customerPhone || !orderType || !items || !totalAmount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create order
    const [order] = await db.insert(orders).values({
      customerName,
      customerEmail,
      customerPhone,
      deliveryAddress: deliveryAddress || null,
      orderType,
      totalAmount: totalAmount.toString(),
      notes: notes || null,
      status: 'pending',
    }).returning();

    // Create order items
    const orderItemsData = items.map((item: any) => ({
      orderId: order.id,
      productId: item.id,
      quantity: item.quantity.toString(),
      pricePerUnit: item.price.toString(),
      totalPrice: (item.price * item.quantity).toString(),
    }));

    await db.insert(orderItems).values(orderItemsData);

    return NextResponse.json(
      { 
        message: 'Order created successfully',
        orderId: order.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}
