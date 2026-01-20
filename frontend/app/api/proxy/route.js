import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const query = await request.json();
        const response = await fetch('http://localhost:8000/api/send_message', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            },
            body: JSON.stringify(query)
        });

        const result = await response.json();
        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json({ error: 'Backend error' }, { status: 500 });
    }
}