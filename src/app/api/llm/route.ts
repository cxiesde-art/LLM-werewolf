import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { endpoint, apiKey, model, messages, temperature } = await req.json();

    if (!endpoint || !apiKey || !model || !messages) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const payload: any = {
      model: model.trim(),
      messages,
      temperature: temperature || 0.7,
    };

    if (endpoint.includes('api.deepseek.com') || endpoint.includes('api.groq.com')) {
      payload.response_format = { type: 'json_object' };
    }

    const res = await fetch(endpoint.trim(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey.trim()}`
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json({ error: `API Error ${res.status}: ${text}` }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('LLM proxy error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
