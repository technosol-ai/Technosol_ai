import crypto from "node:crypto";
import {getStore} from "@netlify/blobs";
// Change prices in the price() function below AND the price text in public/app.js.
const D={"G": {"Students": ["Budget and expenses", "Syllabus and revision", "Time table", "Study hours", "Mock tests", "To-do list", "Exam countdown", "Notes", "Book progress", "Scholarship tracker"], "Working people": ["Salary and bills", "Work tasks", "Meetings", "Leave tracker", "Savings and EMI", "Client contacts", "Skill learning"], "Teachers": ["Class attendance", "Marks register", "Lesson planner", "Homework tracker", "Fee records", "Parent contacts", "Behaviour notes"], "Government officials": ["File tracker", "Meetings and visits", "Public grievances", "Deadlines", "Official tour expenses", "Training log", "Leave and duty roster"], "Everyone": ["Home expenses", "Health log", "Shopping list", "Bills and dates", "Goals and habits", "Travel planner", "Gift and event planner"], "Business owners": ["Daily sales", "Stock register", "Customer dues", "Supplier orders", "Business expenses"], "Homemakers": ["Meal planner", "Monthly ration", "Domestic help pay", "Family appointments", "Home maintenance"], "Farmers": ["Crop diary", "Farm expenses", "Produce sales", "Irrigation log", "Livestock record"]}, "K": {"Budget and expenses": ["Budget", "Expenses"], "Syllabus and revision": ["Syllabus"], "Time table": ["Time table"], "Study hours": ["Study hours"], "Mock tests": ["Mock tests"], "To-do list": ["To-do"], "Exam countdown": ["Exams"], "Notes": ["Notes"], "Salary and bills": ["Money"], "Work tasks": ["Work tasks"], "Meetings": ["Meetings"], "Leave tracker": ["Leave"], "Savings and EMI": ["Savings EMI"], "Client contacts": ["Clients"], "Class attendance": ["Attendance"], "Marks register": ["Marks"], "Lesson planner": ["Lessons"], "Homework tracker": ["Homework"], "Fee records": ["Fees"], "Parent contacts": ["Parents"], "File tracker": ["Files"], "Meetings and visits": ["Visits"], "Public grievances": ["Grievances"], "Deadlines": ["Deadlines"], "Official tour expenses": ["Tour expenses"], "Training log": ["Training"], "Home expenses": ["Home expenses"], "Health log": ["Health"], "Shopping list": ["Shopping"], "Bills and dates": ["Bills"], "Goals and habits": ["Goals"], "Travel planner": ["Travel"], "Book progress": ["Books"], "Daily sales": ["Sales"], "Stock register": ["Stock"], "Customer dues": ["Dues"], "Supplier orders": ["Orders"], "Meal planner": ["Meals"], "Monthly ration": ["Ration"], "Domestic help pay": ["Help pay"], "Family appointments": ["Appointments"], "Crop diary": ["Crops"], "Farm expenses": ["Farm expenses"], "Produce sales": ["Produce"], "Irrigation log": ["Irrigation"], "Scholarship tracker": ["Scholarships"], "Skill learning": ["Skills"], "Behaviour notes": ["Behaviour"], "Leave and duty roster": ["Roster"], "Gift and event planner": ["Events"], "Business expenses": ["Biz expenses"], "Home maintenance": ["Maintenance"], "Livestock record": ["Livestock"]}, "F": {"Budget": [["cat", "Category"], ["plan", "Planned ₹", "number"]], "Expenses": [["date", "Date", "date"], ["cat", "Category", ["Coaching", "Books", "Test series", "Rent", "Food", "Travel", "Internet", "Exam forms", "Other"]], ["note", "Details"], ["amt", "Amount ₹", "number"]], "Syllabus": [["sub", "Subject"], ["topic", "Topic"], ["status", "Status", ["Not started", "In progress", "Completed"]], ["due", "Revise on", "date"]], "Time table": [["time", "Time"], ["Mon", "Mon"], ["Tue", "Tue"], ["Wed", "Wed"], ["Thu", "Thu"], ["Fri", "Fri"], ["Sat", "Sat"], ["Sun", "Sun"]], "Study hours": [["date", "Date", "date"], ["sub", "Subject"], ["plan", "Planned", "number"], ["act", "Actual", "number"]], "Mock tests": [["date", "Date", "date"], ["name", "Test"], ["max", "Max marks", "number"], ["score", "Score", "number"]], "To-do": [["date", "Date", "date"], ["task", "Task"], ["done", "Done", ["No", "Yes"]]], "Exams": [["name", "Exam"], ["date", "Exam date", "date"], ["form", "Form last date", "date"]], "Notes": [["sub", "Subject"], ["note", "Formula, fact or mistake"]], "Money": [["date", "Date", "date"], ["Details", "Details"], ["Type", "Type", ["Income", "Expense"]], ["amt", "Amount ₹", "number"]], "Work tasks": [["date", "Date", "date"], ["Task", "Task"], ["Done", "Done", ["No", "Yes"]]], "Meetings": [["date", "Date", "date"], ["Meeting", "Meeting"], ["With", "With"], ["Follow up", "Follow up"]], "Leave": [["date", "Date", "date"], ["Leave type", "Leave type"], ["Days", "Days", "number"], ["Status", "Status", ["Applied", "Approved", "Rejected"]]], "Savings EMI": [["Name", "Name"], ["Target or loan ₹", "Target or loan ₹", "number"], ["Paid or saved ₹", "Paid or saved ₹", "number"], ["Next due", "Next due", "date"]], "Clients": [["Name", "Name"], ["Phone", "Phone"], ["Company", "Company"], ["Follow up", "Follow up", "date"]], "Attendance": [["date", "Date", "date"], ["Class", "Class"], ["Present", "Present", "number"], ["Total", "Total", "number"]], "Marks": [["Student", "Student"], ["Test", "Test"], ["Marks", "Marks", "number"], ["Out of", "Out of", "number"]], "Lessons": [["date", "Date", "date"], ["Class", "Class"], ["Topic", "Topic"], ["Status", "Status", ["Planned", "Taught"]]], "Homework": [["date", "Date", "date"], ["Class", "Class"], ["Homework", "Homework"], ["Checked", "Checked", ["No", "Yes"]]], "Fees": [["date", "Date", "date"], ["Student", "Student"], ["amt", "Amount ₹", "number"], ["Status", "Status", ["Due", "Paid"]]], "Parents": [["Student", "Student"], ["Parent name", "Parent name"], ["Phone", "Phone"], ["Note", "Note"]], "Files": [["date", "Date", "date"], ["File number", "File number"], ["Subject", "Subject"], ["Status", "Status", ["Pending", "Forwarded", "Closed"]]], "Visits": [["date", "Date", "date"], ["Place", "Place"], ["Purpose", "Purpose"], ["Action needed", "Action needed"]], "Grievances": [["date", "Date", "date"], ["Reference", "Reference"], ["Issue", "Issue"], ["Status", "Status", ["Open", "In progress", "Resolved"]]], "Deadlines": [["date", "Date", "date"], ["Work", "Work"], ["Priority", "Priority", ["High", "Medium", "Low"]], ["Done", "Done", ["No", "Yes"]]], "Tour expenses": [["date", "Date", "date"], ["Details", "Details"], ["amt", "Amount ₹", "number"], ["Claimed", "Claimed", ["No", "Yes"]]], "Training": [["date", "Date", "date"], ["Course", "Course"], ["Hours", "Hours", "number"], ["Certificate", "Certificate", ["No", "Yes"]]], "Home expenses": [["date", "Date", "date"], ["Details", "Details"], ["amt", "Amount ₹", "number"]], "Health": [["date", "Date", "date"], ["Sleep hours", "Sleep hours", "number"], ["Water glasses", "Water glasses", "number"], ["Exercise minutes", "Exercise minutes", "number"], ["Note", "Note"]], "Shopping": [["Item", "Item"], ["Quantity", "Quantity"], ["Bought", "Bought", ["No", "Yes"]]], "Bills": [["date", "Date", "date"], ["Bill or event", "Bill or event"], ["amt", "Amount ₹", "number"], ["Done", "Done", ["No", "Yes"]]], "Goals": [["Goal", "Goal"], ["Progress percent", "Progress percent", "number"], ["Target date", "Target date", "date"]], "Travel": [["date", "Date", "date"], ["Place", "Place"], ["Booking", "Booking"], ["amt", "Amount ₹", "number"]], "Books": [["Name", "Name"], ["Subject", "Subject"], ["Total chapters", "Total chapters", "number"], ["Finished", "Finished", "number"]], "Sales": [["date", "Date", "date"], ["Item", "Item"], ["Quantity", "Quantity", "number"], ["amt", "Amount ₹", "number"]], "Stock": [["Item", "Item"], ["In stock", "In stock", "number"], ["Reorder at", "Reorder at", "number"], ["Supplier", "Supplier"]], "Dues": [["date", "Date", "date"], ["Customer", "Customer"], ["amt", "Amount ₹", "number"], ["Status", "Status", ["Due", "Paid"]]], "Orders": [["date", "Date", "date"], ["Supplier", "Supplier"], ["Item", "Item"], ["Status", "Status", ["Ordered", "Received"]]], "Meals": [["Day", "Day"], ["Breakfast", "Breakfast"], ["Lunch", "Lunch"], ["Dinner", "Dinner"]], "Ration": [["Item", "Item"], ["Quantity", "Quantity"], ["amt", "Amount ₹", "number"], ["Bought", "Bought", ["No", "Yes"]]], "Help pay": [["date", "Date", "date"], ["Name", "Name"], ["amt", "Amount ₹", "number"], ["Status", "Status", ["Due", "Paid"]]], "Appointments": [["date", "Date", "date"], ["Person", "Person"], ["Appointment", "Appointment"], ["Done", "Done", ["No", "Yes"]]], "Crops": [["date", "Date", "date"], ["Field", "Field"], ["Crop", "Crop"], ["Work done", "Work done"]], "Farm expenses": [["date", "Date", "date"], ["Details", "Details"], ["amt", "Amount ₹", "number"]], "Produce": [["date", "Date", "date"], ["Crop", "Crop"], ["Quantity", "Quantity", "number"], ["amt", "Amount ₹", "number"]], "Irrigation": [["date", "Date", "date"], ["Field", "Field"], ["Hours", "Hours", "number"], ["Note", "Note"]], "Scholarships": [["Name", "Name"], ["amt", "Amount ₹", "number"], ["Last date", "Last date", "date"], ["Status", "Status", ["To apply", "Applied", "Received"]]], "Skills": [["Skill", "Skill"], ["Hours spent", "Hours spent", "number"], ["Target hours", "Target hours", "number"]], "Behaviour": [["date", "Date", "date"], ["Student", "Student"], ["Type", "Type", ["Praise", "Concern"]], ["Note", "Note"]], "Roster": [["date", "Date", "date"], ["Duty", "Duty"], ["Hours", "Hours", "number"]], "Events": [["Event", "Event"], ["Person", "Person"], ["Budget ₹", "Budget ₹", "number"], ["Done", "Done", ["No", "Yes"]]], "Biz expenses": [["date", "Date", "date"], ["Details", "Details"], ["amt", "Amount ₹", "number"]], "Maintenance": [["Task", "Task"], ["Cost ₹", "Cost ₹", "number"], ["Due", "Due", "date"], ["Done", "Done", ["No", "Yes"]]], "Livestock": [["date", "Date", "date"], ["Animal", "Animal"], ["Milk litres", "Milk litres", "number"], ["Note", "Note"]]}};
const ALL=Object.values(D.G).flat(),env=k=>process.env[k]||"",cut=(v,n)=>String(v??"").trim().slice(0,n);
const out=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
const desk=()=>getStore({name:"tickets",consistency:"strong"}),guard=()=>getStore({name:"guard",consistency:"strong"});

// ---- catalogue and prices
const group=i=>i.startsWith("All ")&&Object.hasOwn(D.G,i.slice(4))?D.G[i.slice(4)]:null;
const items=i=>i==="Everything"?ALL:group(i)||(ALL.includes(i)?[i]:null);
const price=i=>i==="Everything"?999:group(i)?(n=>n>=9?249:n>=6?199:149)(group(i).length):49;
const give=(names,token)=>out({n:names,t:Object.fromEntries(names.flatMap(n=>D.K[n]).map(k=>[k,D.F[k]])),token});

// ---- signatures
const hmac=(s,k)=>crypto.createHmac("sha256",k).update(s).digest("hex");
const same=(a,b)=>crypto.timingSafeEqual(crypto.createHash("sha256").update(String(a)).digest(),crypto.createHash("sha256").update(String(b)).digest());
const orderSig=(item,amount)=>hmac("order|"+item+"|"+amount,env("SITE_SECRET"));
// A token names the item AND the payment, so each buyer's is different and a refund can end it.
const sign=(item,pay)=>{const p=Buffer.from(item+"|"+pay).toString("base64url");return p+"."+hmac(p,env("SITE_SECRET"))};

// ---- Razorpay
async function rz(path,body){const r=await fetch("https://api.razorpay.com/v1/"+path,{method:body?"POST":"GET",signal:AbortSignal.timeout(8000),headers:{Authorization:"Basic "+Buffer.from(env("RAZORPAY_KEY_ID")+":"+env("RAZORPAY_KEY_SECRET")).toString("base64"),"Content-Type":"application/json"},body:body&&JSON.stringify(body)});
if(!r.ok){const e=new Error("razorpay "+r.status);e.status=r.status;throw e}return r.json()}
const refunded=p=>p.status==="refunded"||p.amount_refunded>0;
async function paidItem(id){if(!/^pay_\w{1,40}$/.test(id))return null;
let p;try{p=await rz("payments/"+id)}catch(e){if(e.status===400||e.status===404)return null;throw e}
if(!p.order_id||refunded(p))return null;
const o=await rz("orders/"+p.order_id),item=o.notes&&o.notes.item;
if(typeof item!=="string"||!items(item)||p.amount!==o.amount||p.currency!=="INR")return null;
// The signed order keeps old buyers working after you change prices.
if(!(o.notes.sig&&same(o.notes.sig,orderSig(item,o.amount)))&&o.amount!==price(item)*100)return null;
if(p.status==="authorized"){try{p=await rz("payments/"+id+"/capture",{amount:p.amount,currency:"INR"})}catch(e){p=await rz("payments/"+id)}}
return p.status==="captured"&&!refunded(p)?item:null}
const seen=new Map();
async function revoked(id){const c=seen.get(id);if(c&&Date.now()-c.at<6e5)return c.no;
try{const no=refunded(await rz("payments/"+id));if(seen.size>5000)seen.clear();seen.set(id,{at:Date.now(),no});return no}catch(e){return false}} // Razorpay down: do not lock out a buyer
async function pages(path,from){const all=[];for(let skip=0;skip<1000;skip+=100){const l=(await rz(path+"?count=100&skip="+skip+"&from="+from)).items;all.push(...l);if(l.length<100)break}return all}

// ---- abuse limits (kept in Netlify Blobs; if storage fails we do not block real users)
const who=(kind,ip)=>kind+"-"+hmac(ip||"unknown",env("SITE_SECRET")).slice(0,32);
async function used(kind,ip,windowMs){try{const r=await guard().get(who(kind,ip),{type:"json"});return r&&Date.now()-r.at<windowMs?r:{n:0,at:Date.now()}}catch(e){return {n:0,at:Date.now()}}}
async function add(kind,ip,r){try{await guard().setJSON(who(kind,ip),{n:r.n+1,at:r.at})}catch(e){}}

const live=()=>env("RAZORPAY_KEY_ID").startsWith("rzp_live_");
const sellerReady=()=>["SELLER_NAME","SELLER_ADDRESS","SUPPORT_CONTACT","GRIEVANCE_OFFICER"].every(env);
const day=t=>new Date(t).toLocaleDateString("en-CA",{timeZone:"Asia/Kolkata"});

async function alertOwner(id){const url=env("ALERT_URL");if(!url.startsWith("https://"))return;
try{await fetch(url,{method:"POST",body:"TechnoSol_AI: new help request "+id,signal:AbortSignal.timeout(3000)})}catch(e){}}

// ---- accounts (Google sign-in). We keep no name or email, only a scrambled ID, payment IDs and entries the user chose to save.
const accounts=()=>getStore({name:"accounts",consistency:"strong"}),links=()=>getStore({name:"links",consistency:"strong"});
let keys=[],keysAt=0;
const decode=s=>JSON.parse(Buffer.from(s,"base64url").toString());
async function google(jwt){try{const [h,p,s]=String(jwt).split("."),head=decode(h),c=decode(p);
if(head.alg!=="RS256")return null;
if(!keys.some(k=>k.kid===head.kid)||Date.now()-keysAt>36e5){keys=(await (await fetch("https://www.googleapis.com/oauth2/v3/certs",{signal:AbortSignal.timeout(5000)})).json()).keys;keysAt=Date.now()}
const jwk=keys.find(k=>k.kid===head.kid);
if(!jwk||!crypto.verify("RSA-SHA256",Buffer.from(h+"."+p),crypto.createPublicKey({key:jwk,format:"jwk"}),Buffer.from(s,"base64url")))return null;
if(!["accounts.google.com","https://accounts.google.com"].includes(c.iss)||c.aud!==env("GOOGLE_CLIENT_ID")||!(c.exp*1000>Date.now())||!c.sub)return null;
return c}catch(e){return null}}
const session=uid=>{const p=Buffer.from(uid+"|"+(Date.now()+30*864e5)).toString("base64url");return p+"."+hmac("session|"+p,env("SITE_SECRET"))};
const signedIn=t=>{const [p,s]=String(t||"").split(".");if(!s||!same(hmac("session|"+p,env("SITE_SECRET")),s))return null;const [uid,exp]=Buffer.from(p,"base64url").toString().split("|");return Number(exp)>Date.now()?uid:null};
const account=uid=>accounts().get(uid,{type:"json"});
// A payment belongs to one account at a time. Restoring by payment ID moves it (for a lost Google login).
async function link(uid,pay,move){const old=await links().get(pay,{type:"json"});if(old&&old.uid!==uid){if(!move)return;const o=await account(old.uid);if(o){o.pays=o.pays.filter(x=>x!==pay);await accounts().setJSON(old.uid,o)}}
const a=await account(uid);if(!a)return;if(!a.pays.includes(pay))a.pays=[...a.pays,pay].slice(-60);await accounts().setJSON(uid,a);await links().setJSON(pay,{uid})}
const payOf=token=>{const [p,s]=String(token).split(".");return s&&same(hmac(p,env("SITE_SECRET")),s)?Buffer.from(p,"base64url").toString().split("|")[1]:null};
async function profile(uid,claim){for(const t of (Array.isArray(claim)?claim.slice(0,20):[])){const pay=payOf(t);if(pay)await link(uid,pay,false)}
const a=await account(uid),grants=[];
await Promise.all(a.pays.map(async pay=>{try{const item=await paidItem(pay);if(item){const names=items(item);grants.push({n:names,t:Object.fromEntries(names.flatMap(n=>D.K[n]).map(k=>[k,D.F[k]])),token:sign(item,pay)})}}catch(e){}}));
return {grants,v:a.v,saved:!!a.data}}

async function handle(b,ip){
const a=b.action;
if(a==="config")return out({google:env("GOOGLE_CLIENT_ID"),name:env("SELLER_NAME"),address:env("SELLER_ADDRESS"),contact:env("SUPPORT_CONTACT"),officer:env("GRIEVANCE_OFFICER")});
if(env("SITE_SECRET").length<24)return out({error:"The site is not fully set up yet."},503);

if(a==="buy"){const item=String(b.item);if(!items(item))return out({error:"Unknown item"},400);
if(live()&&!sellerReady())return out({error:"Sales are not open yet."},503);
const amount=price(item)*100,o=await rz("orders",{amount,currency:"INR",notes:{item,sig:orderSig(item,amount)}});
return out({key:env("RAZORPAY_KEY_ID"),order:o.id})}

if(a==="verify"||a==="restore"){
if(a==="verify"&&!same(hmac(b.razorpay_order_id+"|"+b.razorpay_payment_id,env("RAZORPAY_KEY_SECRET")),b.razorpay_signature))return out({error:"Payment could not be verified."},403);
const id=cut(a==="verify"?b.razorpay_payment_id:b.paymentId,50),item=await paidItem(id);
if(item&&signedIn(b.session))await link(signedIn(b.session),id,true);
return item?give(items(item),sign(item,id)):out({error:"No completed payment found for this ID."},403)}

if(a==="open"){const [p,s]=String(b.token).split(".");if(!s||!same(hmac(p,env("SITE_SECRET")),s))return out({error:"Please restore your purchase."},403);
const [item,pay]=Buffer.from(p,"base64url").toString().split("|");
if(!items(item))return out({error:"Unknown purchase"},403);
if(pay&&await revoked(pay))return out({error:"This purchase was refunded, so its access has ended.",revoked:true},403);
return give(items(item))}

if(a==="login"){const c=await google(b.credential);if(!c||!env("GOOGLE_CLIENT_ID"))return out({error:"Google sign-in did not work. Please try again."},403);
const uid=hmac("user|"+c.sub,env("SITE_SECRET")).slice(0,40);if(!await account(uid))await accounts().setJSON(uid,{pays:[],data:null,v:0});
return out({session:session(uid),id:uid.slice(0,12),email:c.email||"",...await profile(uid,b.claim)})}

if(["sync","save","load","forget"].includes(a)){const uid=signedIn(b.session),acc=uid&&await account(uid);
if(!acc)return out({error:"Please sign in again."},401);
if(a==="sync")return out(await profile(uid,b.claim));
if(a==="load")return out({data:acc.data,v:acc.v});
if(a==="save"){if(typeof b.data!=="string"||b.data.length>300000)return out({error:"Your entries are too large to save online. Use Download backup file."},413);
if(!b.force&&acc.data&&b.base!==acc.v)return out({error:"The online copy was changed on another device. Get it first, or save again to replace it."},409);
acc.data=b.data;acc.v++;await accounts().setJSON(uid,acc);return out({v:acc.v})}
for(const pay of acc.pays)await links().delete(pay);await accounts().delete(uid);return out({deleted:true})}

if(a==="ticket"){if(b.website)return out({error:"Not accepted"},400);
const t={id:"T-"+crypto.randomBytes(5).toString("hex").toUpperCase(),date:new Date().toISOString(),name:cut(b.name,60),contact:cut(b.contact,80),paymentId:cut(b.paymentId,40),message:cut(b.message,1000),status:"Open",reply:""};
if(!t.name||!t.contact||t.message.length<5)return out({error:"Fill in your name, contact and problem."},400);
if(!/^[^\s@<>?&]+@[^\s@<>?&]+\.[^\s@<>?&]+$/.test(t.contact)&&!/^\+?[\d\s-]{10,16}$/.test(t.contact))return out({error:"Enter a valid email address or 10 digit phone number, so we can reply."},400);
if(b.consent!==true)return out({error:"Tick the box to confirm your age or your parent's consent."},400);
const r=await used("ticket",ip,864e5);if(r.n>=5)return out({error:"You have sent several requests today. We have them and will reply."},429);
await desk().setJSON(t.id,t);await add("ticket",ip,r);await alertOwner(t.id);return out({ticket:t})}

if(a==="status"){const id=cut(b.id,20).toUpperCase(),t=/^T-[0-9A-F]{10}$/.test(id)&&await desk().get(id,{type:"json"});
return t?out({ticket:{id:t.id,status:t.status,message:t.message,reply:t.reply}}):out({error:"No request with this number."},404)}

if(!["owner","reply","desk","health","remove"].includes(a))return out({error:"Unknown request"},400);

// ---- owner only from here
const tries=await used("login",ip,9e5);
if(tries.n>=5)return out({error:"Too many wrong passwords. Wait 15 minutes."},429);
if(!(env("OWNER_PASSWORD").length>=10&&same(b.password,env("OWNER_PASSWORD")))){await add("login",ip,tries);await new Promise(r=>setTimeout(r,1500));return out({error:"Wrong password."},403)}

if(a==="owner")return give(ALL);
if(a==="reply"){const id=cut(b.id,20),t=await desk().get(id,{type:"json"});if(!t)return out({error:"Request not found"},404);t.reply=cut(b.reply,1000);t.status=b.done?"Resolved":"Open";await desk().setJSON(t.id,t);return out({saved:true})}
if(a==="remove"){await desk().delete(cut(b.id,20));return out({saved:true})} // for privacy deletion requests and spam

if(a==="desk"){const s=desk(),{blobs}=await s.list(),tickets=(await Promise.all(blobs.map(x=>s.get(x.key,{type:"json"})))).filter(Boolean).sort((x,y)=>(x.status!=="Open")-(y.status!=="Open")||x.date.localeCompare(y.date));
const today=day(Date.now()),from=Math.floor(Date.parse(today.slice(0,7)+"-01T00:00:00+05:30")/1000)-31*86400;
const [payments,orders]=await Promise.all([pages("payments",from),pages("orders",from-86400)]);
const names=Object.fromEntries(orders.map(o=>[o.id,o.notes&&o.notes.item]));
return out({tickets,sales:payments.filter(p=>p.status==="captured").map(p=>({date:day(p.created_at*1000),today:day(p.created_at*1000)===today,month:day(p.created_at*1000).slice(0,7)===today.slice(0,7),item:names[p.order_id]||p.description||"-",amount:(p.amount-(p.amount_refunded||0))/100,email:p.email||"",phone:p.contact||"",id:p.id}))})}

// health
let list=[],up=false,store=false;
try{list=(await rz("payments?count=10")).items;up=true}catch(e){}
try{await guard().get("ping");store=true}catch(e){}
return out({checks:[["Website and server are running",true],["Help-request storage works",store],["Razorpay keys added",!!(env("RAZORPAY_KEY_ID")&&env("RAZORPAY_KEY_SECRET"))],["Razorpay connection works",up],["SITE_SECRET is 40 or more characters",env("SITE_SECRET").length>=40],["Live mode (real money)",live()],["Seller name, address, contact and grievance officer added",sellerReady()],["Google sign-in set up (GOOGLE_CLIENT_ID)",!!env("GOOGLE_CLIENT_ID")],["Optional: phone alert for new help requests (ALERT_URL)",env("ALERT_URL").startsWith("https://")]],
payments:list.map(p=>({date:new Date(p.created_at*1000).toLocaleDateString("en-IN",{timeZone:"Asia/Kolkata"}),item:p.description||"-",amount:p.amount/100,status:p.status,id:p.id}))})}

export default async (req,context)=>{let b;
try{if(req.method!=="POST")return out({error:"Not allowed"},405);
const text=await req.text();if(text.length>700000)return out({error:"Too large"},413);
try{b=JSON.parse(text)}catch(e){}if(b&&b.action!=="save"&&text.length>20000)return out({error:"Too large"},413);if(!b||typeof b!=="object")return out({error:"Bad request"},400);
return await handle(b,context&&context.ip)}
catch(e){console.error(b&&b.action,e.message);
return out({error:["ticket","status","reply","remove","login","sync","save","load","forget"].includes(b&&b.action)?"Could not save or read the request. Please try again.":"The payment service had a problem. If money was deducted, use Restore purchase."},502)}};
export const config={path:"/api",rateLimit:{windowLimit:60,windowSize:60,aggregateBy:["ip","domain"]}};
