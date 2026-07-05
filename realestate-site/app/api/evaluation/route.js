function sanitizeInput(value) {
  return String(value ?? "").replace(/<[^>]*>/g, "").trim();
}

function isValidContact(contact) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[0-9()+\-\s]{7,25}$/;
  return emailPattern.test(contact) || phonePattern.test(contact);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = sanitizeInput(body.name);
    const address = sanitizeInput(body.address);
    const contact = sanitizeInput(body.contact);

    if (!name || name.length < 2) {
      return new Response(JSON.stringify({ error: "Please enter a valid name." }), { status: 400, headers: { "Content-Type": "application/json" } });
    }

    if (!address || address.length < 5) {
      return new Response(JSON.stringify({ error: "Please enter a valid property address." }), { status: 400, headers: { "Content-Type": "application/json" } });
    }

    if (!contact || !isValidContact(contact)) {
      return new Response(JSON.stringify({ error: "Please enter a valid email address or phone number." }), { status: 400, headers: { "Content-Type": "application/json" } });
    }

    // TODO: Forward the validated request to your secure backend service.
    return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "Content-Type": "application/json" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Invalid request payload." }), { status: 400, headers: { "Content-Type": "application/json" } });
  }
}
