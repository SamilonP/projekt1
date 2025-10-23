import { query } from "@/lib/db"

export async function GET() {
    return new Response("dghuidfgui")
}
export async function POST(rec: Request) {
    const body = await rec.json()
    
    console.log(body)
    const res = await query("INSERT INTO score (score, player) VALUES ($1, $2)", [body.score, body.player])
    return new Response(JSON.stringify(res))
}