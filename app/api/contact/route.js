function sanitizeInput(value) {
  return String(value ?? "").replace(/<[^>]*>/g, "").trim();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = sanitizeInput(body.name);
    const email = sanitizeInput(body.email);
    const message = sanitizeInput(body.message);

    if (!name || name.length < 2) {
      return new Response(JSON.stringify({ error: "Please enter a valid name." }), { status: 400, headers: { "Content-Type": "application/json" } });
    }

    if (!email || !isValidEmail(email)) {
      return new Response(JSON.stringify({ error: "Please enter a valid email address." }), { status: 400, headers: { "Content-Type": "application/json" } });
    }

    if (!message || message.length < 10 || message.length > 1000) {
      return new Response(JSON.stringify({ error: "Please provide a brief message between 10 and 1000 characters." }), { status: 400, headers: { "Content-Type": "application/json" } });
    }

    // TODO: Forward the validated request to your secure backend service or email provider.
    return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "Content-Type": "application/json" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Invalid request payload." }), { status: 400, headers: { "Content-Type": "application/json" } });
  }
}
