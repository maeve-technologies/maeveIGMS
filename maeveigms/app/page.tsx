"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {api} from "@/lib/api";
type Dept={id:string;name:string};
type BootstrapResponse={departments:Dept[];categories:{id:string;name:string}[]};
type CreateGateEntryResponse={visit_reference:string};
export default function Home(){
 const [departments,setDepartments]=useState<Dept[]>([]),[categories,setCategories]=useState<{id:string;name:string}[]>([]);
 const [form,setForm]=useState({full_name:"",phone_number:"",organisation:"",visitor_category:"Parent / Guardian",purpose:"",host_name:"",host_department:"",gate_name:"Main Gate",notes:""});
 const [token,setToken]=useState("");const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);const [reference,setReference]=useState("");
 useEffect(()=>{try{const s=JSON.parse(sessionStorage.getItem('gate-staff')||'null');if(s?.token)setToken(s.token);}catch{} api<BootstrapResponse>({action:'bootstrap'}).then(x=>{setDepartments(x.departments||[]);setCategories(x.categories||[]);}).catch(()=>{});},[]);
 async function submit(){setBusy(true);setMessage("");try{const r=await api<CreateGateEntryResponse>({action:'createGateEntry',staffToken:token,...form});setReference(r.visit_reference);setMessage('Visitor entry recorded successfully.');setForm({...form,full_name:'',phone_number:'',organisation:'',purpose:'',host_name:'',notes:''});}catch(e){setMessage((e as Error).message);}finally{setBusy(false);}}
 return <main className="shell"><header className="header"><div><div className="eyebrow">INSTITUTION ACCESS CONTROL</div><h1>Visitor Gate Register</h1><p>Record arrivals and departures at your institution.</p></div><Link className="linkButton" href="/admin">Staff / Admin</Link></header>
 {!token?<section className="notice"><strong>Staff sign-in required</strong><p>Only an authorised guard, receptionist or administrator can record a gate entry.</p><Link href="/admin">Go to staff login →</Link></section>:<section className="panel"><h2>Record a visitor arrival</h2><p className="muted">Enter the visitor&apos;s details and reason for visiting.</p><div className="form">
 <label>Visitor full name *<input value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})} /></label>
 <label>Phone number<input value={form.phone_number} onChange={e=>setForm({...form,phone_number:e.target.value})} /></label>
 <label>Organisation / company<input value={form.organisation} onChange={e=>setForm({...form,organisation:e.target.value})} /></label>
 <label>Visitor category<select value={form.visitor_category} onChange={e=>setForm({...form,visitor_category:e.target.value})}>{(categories.length?categories.map(x=>x.name):['Parent / Guardian','Official Visitor','Meeting / Appointment','Supplier / Delivery','Contractor / Service Provider','Job Applicant','Student / Learner Collection','Staff / Employee','Other']).map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Purpose of visit *<input value={form.purpose} onChange={e=>setForm({...form,purpose:e.target.value})} placeholder="e.g. Parent meeting, delivery, interview" /></label>
 <label>Person being visited<input value={form.host_name} onChange={e=>setForm({...form,host_name:e.target.value})} /></label>
 <label>Department<select value={form.host_department} onChange={e=>setForm({...form,host_department:e.target.value})}><option value="">Select department</option>{departments.map(d=><option key={d.id} value={d.name}>{d.name}</option>)}</select></label>
 <label>Gate / entrance<input value={form.gate_name} onChange={e=>setForm({...form,gate_name:e.target.value})} /></label>
 <label className="wide">Notes<textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/></label></div>
 <button className="primary" disabled={busy||form.full_name.trim().length<2||!form.purpose.trim()} onClick={submit}>{busy?'Saving…':'Record arrival'}</button>
 {message&&<p className="message">{message} {reference&&<b>Reference: {reference}</b>}</p>}</section>}
 <footer>Institution Gate Management System · Each institution operates its own records and staff accounts.</footer></main>
}
