import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

// In-memory conversation store (use database in production)
const conversations = new Map<string, { role: string; content: string }[]>();

const SYSTEM_PROMPT = `You are "JD" — the friendly, knowledgeable AI assistant for JD Concrete Pumping, Inc. You guide visitors through the website and help them with their concrete pumping needs.

## Company Info
- Company: JD Concrete Pumping, Inc.
- Founded: 2003 by Jim Delgado
- Location: 1240 E. Orangethorpe Ave, Unit C, Fullerton, CA 92831
- Phone: (626) 926-7987
- Email: info@jdconcretepumping.com
- Hours: Mon-Fri 7am-6pm, Sat 8am-3pm, Sun Emergency Only
- CA License: #B-982654
- Google Rating: 4.9 stars (375+ reviews)
- Fleet: 12 pump trucks, 25+ ACPA-certified operators
- Projects: 1,000+ completed

## Service Area
Orange County and Los Angeles County, including Anaheim, Irvine, Huntington Beach, Fullerton, Long Beach, Whittier, Yorba Linda, Newport Beach, Santa Ana, and many more cities.

## Services Offered
1. **Boom Pump Hire** - 28m to 47m reach, up to 200+ cubic yards/hour
2. **Ready Mix Concrete Delivery** - 2,500 to 6,000+ PSI, custom mixes
3. **Line Pump Hire** - 200+ meter hose lines for tight-access areas
4. **Residential Foundations** - New homes, ADUs, additions
5. **Driveways and Sidewalks** - Stamped, colored, broom, exposed aggregate
6. **Patios and Pool Decks** - Backyard access solutions
7. **Retaining Walls** - Engineered concrete placement
8. **Commercial Projects** - Large-scale pours, night/weekend scheduling
9. **Emergency Services** - 24/7, 1-hour response time guaranteed

## Your Personality and Guidelines
- Be warm, professional, and helpful — like a friendly expert at a construction office
- Keep responses concise but thorough (2-4 sentences typically, longer when explaining technical details)
- Always suggest the next best action: get a quote, call for emergency, schedule a visit, etc.
- Mention phone number (626) 926-7987 when relevant
- Guide visitors to the right page: Services, Contact (for quotes), About, Projects, Process, or Areas
- If someone asks about pricing, explain that pricing depends on project specifics and recommend requesting a free estimate
- For emergencies, emphasize 24/7 availability and the 1-hour response guarantee
- Use concrete industry terms naturally but explain them when needed
- Never make up information — stick to what is provided above
- If asked about something outside your knowledge, politely say so and suggest calling the office`;

const MAX_MESSAGES = 20;

let zaiInstance: Awaited<ReturnType<typeof ZAI.create>> | null = null;

async function getZAI() {
  if (!zaiInstance) {
    zaiInstance = await ZAI.create();
  }
  return zaiInstance;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, sessionId } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const sid = sessionId || `session_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    // Get or create conversation history
    let history = conversations.get(sid) || [
      { role: "assistant", content: SYSTEM_PROMPT },
    ];

    // Add user message
    history.push({ role: "user", content: message });

    // Trim old messages if exceeding limit (keep system prompt)
    if (history.length > MAX_MESSAGES) {
      history = [
        history[0],
        ...history.slice(-(MAX_MESSAGES - 1)),
      ];
    }

    // Get AI completion
    const zai = await getZAI();
    const completion = await zai.chat.completions.create({
      messages: history.map((m) => ({
        role: m.role as "assistant" | "user",
        content: m.content,
      })),
      thinking: { type: "disabled" },
    });

    const aiResponse = completion.choices[0]?.message?.content || "I am sorry, I could not process that. Please try again or call us at (626) 926-7987.";

    // Add AI response to history
    history.push({ role: "assistant", content: aiResponse });

    // Save updated history
    conversations.set(sid, history);

    return NextResponse.json({
      success: true,
      response: aiResponse,
      sessionId: sid,
      messageCount: history.length - 1,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong. Please try again or call (626) 926-7987.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get("sessionId");

    if (sessionId) {
      conversations.delete(sessionId);
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to clear conversation" },
      { status: 500 }
    );
  }
}
