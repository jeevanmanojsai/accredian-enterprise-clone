const leads = [];

export async function POST(request) {
  try {
    const { name, email } = await request.json();

    if (!name || !email) {
      return Response.json(
        { success: false, error: "Name and email are required." },
        { status: 400 },
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return Response.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const lead = {
      id: leads.length + 1,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);

    return Response.json({
      success: true,
      message: "Lead captured successfully.",
      lead,
    });
  } catch {
    return Response.json(
      { success: false, error: "Unable to process this request right now." },
      { status: 500 },
    );
  }
}

export async function GET() {
  return Response.json({
    success: true,
    count: leads.length,
    leads,
  });
}
