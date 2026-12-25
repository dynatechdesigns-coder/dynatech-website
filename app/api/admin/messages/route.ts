import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb, hasDatabase } from "@/lib/db";

export async function GET() {
  const headers = { "Cache-Control": "private, no-store" };
  if (!hasDatabase()) return NextResponse.json({ messages: [] }, { headers });
  const db = await getDb();
  const docs = await db.collection("messages").find().sort({ createdAt: -1 }).limit(200).toArray();
  return NextResponse.json({
    messages: docs.map((d) => ({ ...d, _id: String(d._id) })),
  }, { headers });
}

export async function PATCH(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    id?: string; read?: boolean; action?: string; category?: string; closedOn?: string;
  } | null;
  if (!hasDatabase() || typeof body?.id !== "string" || !ObjectId.isValid(body.id)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const messages = (await getDb()).collection("messages");
  const filter = { _id: new ObjectId(body.id) };

  switch (body.action) {
    case "close": {
      const { category, closedOn } = body;
      if ((category !== "enquiry" && category !== "project") || typeof closedOn !== "string") {
        return NextResponse.json({ error: "Choose a retention category and closure date." }, { status: 400 });
      }
      const dueAt = deadline(closedOn, category);
      if (!dueAt) return NextResponse.json({ error: "Enter a valid closure date that is today or earlier." }, { status: 400 });
      await messages.createIndex({ purgeAt: 1 }, ttlOptions);
      const result = await messages.updateOne({ ...filter, retention: { $exists: false } }, [{
        $set: {
          retention: { category, closedOn, dueAt },
          retentionHold: { $eq: ["$retentionHold", true] },
          purgeAt: { $cond: [{ $eq: ["$retentionHold", true] }, "$$REMOVE", dueAt] },
        },
      }]);
      if (!result.matchedCount) return NextResponse.json({ error: "This message was already closed or removed. Refresh to continue." }, { status: 409 });
      break;
    }
    case "reopen":
      await messages.updateOne(filter, { $unset: { retention: "", purgeAt: "" } });
      break;
    case "hold":
      await messages.updateOne(filter, { $set: { retentionHold: true }, $unset: { purgeAt: "" } });
      break;
    case "release":
      await messages.createIndex({ purgeAt: 1 }, ttlOptions);
      await messages.updateOne({ ...filter, retentionHold: true }, [{
        $set: { retentionHold: false, purgeAt: { $ifNull: ["$retention.dueAt", "$$REMOVE"] } },
      }]);
      break;
    case undefined:
      if (typeof body.read !== "boolean") return NextResponse.json({ error: "Invalid read status." }, { status: 400 });
      await messages.updateOne(filter, { $set: { read: body.read } });
      break;
    default:
      return NextResponse.json({ error: "Invalid retention action." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  if (!hasDatabase() || !id || !ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const messages = (await getDb()).collection("messages");
  const filter = { _id: new ObjectId(id) };
  const result = await messages.deleteOne({ ...filter, retentionHold: { $ne: true } });
  if (!result.deletedCount && await messages.findOne(filter, { projection: { _id: 1 } })) {
    return NextResponse.json({ error: "Release the retention hold before deleting this message." }, { status: 409 });
  }
  return NextResponse.json({ ok: true });
}

const ttlOptions = {
  name: "messages_retention_expiry",
  expireAfterSeconds: 0,
  partialFilterExpression: { retentionHold: false },
};

function deadline(closedOn: string, category: "enquiry" | "project") {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(closedOn) || closedOn > new Date().toISOString().slice(0, 10)) return null;
  const due = new Date(`${closedOn}T23:59:59.999Z`);
  if (!Number.isFinite(due.getTime()) || due.toISOString().slice(0, 10) !== closedOn) return null;

  if (category === "enquiry") {
    due.setUTCDate(due.getUTCDate() + 90);
  } else {
    const month = due.getUTCMonth();
    due.setUTCFullYear(due.getUTCFullYear() + 1);
    // A February 29 closure expires at the end of February the following year.
    if (due.getUTCMonth() !== month) due.setUTCDate(0);
  }
  return due;
}
