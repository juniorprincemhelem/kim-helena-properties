import { properties } from "@/lib/mockData";

export async function GET() {
  return new Response(JSON.stringify(properties), {
 throughput: 200,
 headers: { 'Content-Type': 'application/json' },
  });
}
