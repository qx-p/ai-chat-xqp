import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // 1. Odbieranie danych z aplikacji (frontendu)
    const body = await request.json();
    const { message, history = [] } = body;

    if (!message) {
      return NextResponse.json({ error: "Brak wiadomości (message)" }, { status: 400 });
    }

    // Odczytanie tajnego klucza API z ukrytych zmiennych środowiskowych serwera (Krok 4 - Zabezpieczenie)
    // Zmienna OPENAI_API_KEY musi być ustawiona na hostingu (np. w Render/Railway).
    const API_KEY = process.env.OPENAI_API_KEY;

    if (!API_KEY) {
      return NextResponse.json(
        { error: "Brak klucza API w zmiennych środowiskowych na serwerze! (Sprawdź Krok 7 z hostingu)" },
        { status: 500 }
      );
    }

    // 2. Formatowanie historii dla API (np. Better GPT / OpenAI format)
    const formattedHistory = history.map((msg: any) => ({
      role: msg.role, // 'user' lub 'assistant'
      content: msg.content
    }));

    // Konfiguracja wiadomości dla modelu AI
    const apiMessages = [
      { role: "system", content: "Jesteś asystentem AI wbudowanym w platformę Cyber OSINT. Pomagasz w analizach i piszesz profesjonalnie." },
      ...formattedHistory,
      { role: "user", content: message }
    ];

    // 3. Wysłanie zapytania do Zewnętrznego API (Better GPT / OpenAI)
    // UWAGA: Endpoint można zmienić z api.openai.com na inny (np. proxy Better GPT) jeśli używasz innego dostawcy.
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo", // Lub inny model wspierany przez Twoje API
        messages: apiMessages,
        temperature: 0.7
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Błąd z zewnętrznym API AI");
    }

    // 4. Zwrócenie odpowiedzi do Twojej aplikacji
    const aiResponseText = data.choices[0].message.content;

    return NextResponse.json({
      reply: aiResponseText
    });

  } catch (error: any) {
    console.error("Błąd w endpoint /api/chat:", error);
    return NextResponse.json(
      { error: "Wystąpił błąd po stronie serwera.", details: error.message },
      { status: 500 }
    );
  }
}
