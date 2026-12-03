import { createHash, createHmac, randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
const ACTIONS = new Set(["health","createTourBooking","guardLookupBooking","checkInTourBooking","bootstrap","adminLogin","createGateEntry","closeGateEntry","activeGateEntries","recentGateEntries","searchPersons","addStaff","addDepartment","recordVehicle","recordItemMovement","approveVisit","listStaff","setStaffStatus","resetStaffPassword","addCategory","saveSettings","listAuditLogs","addHostAccount","listHostAccounts","listHosts","hostLogin","hostPendingVisits","hostDecision","setHostStatus"]);
const fail=(error:string,status:number)=>NextResponse.json({ok:false,error},{status});
export async function POST(request:NextRequest){
 const endpoint=process.env.APPS_SCRIPT_URL,secret=process.env.APPS_SCRIPT_API_SECRET;
 if(!endpoint||!secret)return fail("The institution gate backend has not been configured.",503);
 const raw=await request.text();if(raw.length>16*1024)return fail("Request too large.",413);
 let payload:Record<string,unknown>;try{payload=JSON.parse(raw);}catch{return fail("Invalid request body.",400);}
 if(!payload||typeof payload!=="object"||!ACTIONS.has(String(payload.action)))return fail("Unknown action.",400);
 const ip=(request.headers.get("x-forwarded-for")||"").split(",")[0].trim()||"anon";
 payload._c=createHash("sha256").update(secret+ip).digest("hex").slice(0,24);
 const timestamp=Date.now().toString(),nonce=randomUUID();
 const signature=createHmac("sha256",secret).update(`${timestamp}.${nonce}.${JSON.stringify(payload)}`).digest("base64");
 try{const upstream=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({timestamp,nonce,payload,signature}),cache:"no-store",redirect:"follow"});const body=await upstream.text();try{return NextResponse.json(JSON.parse(body),{status:upstream.ok?200:502});}catch{return fail("The gate service returned an unreadable response.",502);}}catch{return fail("Unable to reach the institution gate service.",502);}
}
