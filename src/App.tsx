import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Baby, BadgeCheck, Camera, Check, Clapperboard, Clock3, Film, Heart, Instagram, Layers, MessageCircle, Palette, Play, RefreshCw, Sparkles, Star, Timer, Wand2, Youtube, Zap } from "lucide-react";

const OWNER_EMAIL = "dubey.bombay@gmail.com";
const OWNER_WHATSAPP = "919594200241";

type Service = { id:string; icon:any; name:string; tag:string; price:string; points:string[]; gradient:string };
const services: Service[] = [
  { id:"reels", icon:Instagram, name:"Instagram Reels Editing", tag:"Viral-ready", price:"Starting ₹499", points:["Trending Reels","Cinematic Reels","Viral Shorts","Transitions & Effects"], gradient:"from-fuchsia-500 via-pink-500 to-orange-400" },
  { id:"youtube", icon:Youtube, name:"YouTube Video Editing", tag:"Watch-time focused", price:"Starting ₹999", points:["Long-form Videos","YouTube Shorts","Vlogs","Educational Videos"], gradient:"from-red-500 via-rose-500 to-orange-400" },
  { id:"cinematic", icon:Film, name:"Cinematic Video Editing", tag:"Film-like feel", price:"Starting ₹1,999", points:["Cinematic Storytelling","Color Grading","Wedding Films","Promotional Videos"], gradient:"from-violet-500 via-purple-500 to-blue-500" },
  { id:"ai", icon:Wand2, name:"AI Video Editing", tag:"Next-gen", price:"Starting ₹799", points:["AI-generated Videos","AI Animation","AI Storytelling","Image-to-Video"], gradient:"from-cyan-400 via-blue-500 to-violet-500" },
  { id:"motion", icon:Layers, name:"Motion Graphics & Effects", tag:"Bold & branded", price:"Starting ₹899", points:["Text Animation","Green Screen Editing","Sound Design","Visual Effects"], gradient:"from-amber-400 via-orange-500 to-pink-500" },
  { id:"wedding", icon:Heart, name:"Wedding Shoot", tag:"Full-day coverage", price:"Starting ₹9,999", points:["Full wedding coverage","Cinematic wedding film","Haldi / Sangeet / Reception highlights"], gradient:"from-pink-500 via-rose-500 to-red-400" },
  { id:"prewedding", icon:Camera, name:"Pre Wedding Shoot", tag:"Your love story", price:"Starting ₹7,999", points:["Couple story film","Cinematic pre-wedding teaser","Location shoot concepts"], gradient:"from-emerald-400 via-teal-500 to-blue-500" },
  { id:"baby", icon:Baby, name:"Baby Shower Shoot", tag:"Sweet & joyful", price:"Starting ₹4,999", points:["Cute moments","Family celebration film","Highlight reel for Reels/YouTube"], gradient:"from-sky-400 via-violet-400 to-pink-400" },
];
const offers = [
  { title:"First Reel FREE", desc:"First Instagram Reel editing free for new customers.", badge:"NEW CUSTOMERS", service:"Instagram Reels Editing" },
  { title:"50% OFF on First YouTube Video", desc:"Long-form editing at half price. Start your channel strong.", badge:"50% OFF", service:"YouTube Video Editing" },
  { title:"Wedding + Pre-Wedding Combo", desc:"Flat 30% OFF + Free Teaser Reel with the combo package.", badge:"30% OFF + FREE TEASER", service:"Wedding Shoot" },
  { title:"Buy 10 Reels, Get 3 FREE", desc:"Bulk deal for creators and brands. Stock up your content calendar.", badge:"BULK DEAL", service:"Instagram Reels Editing" },
];
const why = [
  { icon:Zap, title:"Fast Delivery", text:"Reels in 24–48 hours. No long waits, no missed trends." },
  { icon:Palette, title:"Premium Color Grading", text:"Clean skin tones, rich contrast and a true cinematic finish." },
  { icon:Sparkles, title:"Trending Transitions", text:"Edits built around what is working right now on Reels & Shorts." },
  { icon:RefreshCw, title:"Unlimited Revisions", text:"On premium packs, we refine it until you love every frame." },
  { icon:BadgeCheck, title:"Affordable Pricing", text:"Transparent packs for creators, couples and growing brands." },
];
const steps = [
  { n:"01", title:"Send Raw Footage", text:"Share your clips on WhatsApp or Drive — phone footage is fine." },
  { n:"02", title:"Share Your Style / Reference", text:"Send a reel you love, your song choice, or your brand colours." },
  { n:"03", title:"We Edit & Preview", text:"You get a watermark preview to review, with time to suggest changes." },
  { n:"04", title:"Final Delivery", text:"Approve it and receive the final file, ready to post in the right format." },
];
const packs = [
  { name:"Starter Reels Pack", price:"₹1,999", per:"4 Reels", features:["4 trending reels","Captions + music","1 revision per reel","48-hour delivery"], popular:false, service:"Instagram Reels Editing" },
  { name:"Creator Pack", price:"₹4,999", per:"10 Reels + 2 Shorts", features:["10 Reels + 2 YouTube Shorts","Hook + caption ideas","Trending transitions","Priority 24-hour delivery"], popular:true, service:"YouTube Video Editing" },
  { name:"Wedding Premium Pack", price:"₹24,999", per:"Wedding + Pre-Wedding", features:["Cinematic wedding film","Pre-wedding teaser","Free teaser reel","Highlight reel for Reels"], popular:false, service:"Wedding Shoot" },
];
const testimonials = [
  { name:"Priya Sharma", role:"Lifestyle Creator • Mumbai", text:"My reels finally look like the big creators. One reel crossed 1M views and my followers grew every single week.", stars:5 },
  { name:"Arjun Mehta", role:"YouTube Educator • Delhi", text:"Clean cuts, perfect pacing and thumbnails-ready edits. My watch time went up after just two videos.", stars:5 },
  { name:"Sneha & Rohan", role:"Wedding Clients • Jaipur", text:"They turned our wedding into a film. Our families watched the teaser five times on the same night.", stars:5 },
];

async function api(action:string, args:Record<string,unknown>){
  const res = await fetch("actions",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action,args})});
  const json = await res.json().catch(()=>({}));
  if(!res.ok || json.error) throw new Error(json.error || "Could not save. Please try again.");
  return json.data;
}

// ---------- OUR WORKS ----------
type Work = { service:string; title:string; type:string; views:string; duration:string; gradient:string; emoji:string; result:string; videoUrl?:string };
// YOUTUBE: https://www.youtube.com/shorts/XXXX -> https://www.youtube.com/embed/XXXX (iframe chalta hai)
// INSTAGRAM: videoUrl me ORIGINAL link rakho https://www.instagram.com/reel/XXXX/ (iframe BLOCK hota hai, isliye card click par Instagram khulega)
const works: Work[] = [
  { service:"Instagram Reels Editing", title:"Instagram Reel - Work 1", type:"Instagram Reel", views:"Watch on Instagram", duration:"Reel", gradient:"from-fuchsia-500 via-pink-500 to-orange-400", emoji:"📸", result:"Real Work", videoUrl:"https://www.instagram.com/reel/DgHGsI4ofKg/" },
  { service:"YouTube Video Editing", title:"YouTube Short - Work 1", type:"YouTube Shorts", views:"Watch on YouTube", duration:"Short", gradient:"from-red-500 via-rose-500 to-orange-400", emoji:"▶️", result:"Real Work", videoUrl:"https://www.youtube.com/embed/hGb20fxmmnE" },
  { service:"YouTube Video Editing", title:"YouTube Short - Work 2", type:"YouTube Shorts", views:"Watch on YouTube", duration:"Short", gradient:"from-red-500 via-rose-500 to-orange-400", emoji:"▶️", result:"Real Work", videoUrl:"https://www.youtube.com/embed/nJIQXQNqkzg" },
  { service:"Instagram Reels Editing", title:"Cafe Launch Teaser Reel", type:"Trending Reel", views:"2.4M views", duration:"0:32", gradient:"from-fuchsia-500 via-pink-500 to-orange-400", emoji:"☕", result:"+180% Followers" },
  { service:"Instagram Reels Editing", title:"Fashion Brand Transition Reel", type:"Transitions & Effects", views:"1.1M views", duration:"0:28", gradient:"from-pink-500 via-rose-500 to-red-400", emoji:"👗", result:"Viral in 48 hrs" },
  { service:"Instagram Reels Editing", title:"Gym Transformation Reel", type:"Cinematic Reel", views:"890K views", duration:"0:40", gradient:"from-orange-400 via-amber-500 to-yellow-400", emoji:"💪", result:"1200+ Leads" },
  { service:"YouTube Video Editing", title:"Tech Review - Long Form", type:"Long-form Video", views:"540K views", duration:"12:45", gradient:"from-red-500 via-rose-500 to-orange-400", emoji:"📱", result:"Watch-time +65%" },
  { service:"YouTube Video Editing", title:"Travel Vlog - Manali", type:"Vlog", views:"320K views", duration:"14:20", gradient:"from-sky-400 via-blue-500 to-indigo-500", emoji:"🏔️", result:"50K New Subs" },
  { service:"YouTube Video Editing", title:"Study Tips - Educational", type:"Educational Video", views:"210K views", duration:"9:15", gradient:"from-emerald-400 via-teal-500 to-cyan-500", emoji:"📚", result:"Top 10 Trending" },
  { service:"Cinematic Video Editing", title:"Wedding Film - Aarav & Meera", type:"Wedding Film", views:"180K views", duration:"4:30", gradient:"from-violet-500 via-purple-500 to-blue-500", emoji:"💍", result:"Client Cried!" },
  { service:"Cinematic Video Editing", title:"Brand Promo - Jewellery", type:"Promotional Video", views:"950K views", duration:"1:10", gradient:"from-amber-400 via-yellow-500 to-orange-500", emoji:"💎", result:"Sales 3x" },
  { service:"Cinematic Video Editing", title:"Short Story - Rainy Night", type:"Cinematic Storytelling", views:"410K views", duration:"3:20", gradient:"from-slate-600 via-gray-700 to-zinc-800", emoji:"🌧️", result:"Film Fest Selected" },
  { service:"AI Video Editing", title:"AI Story - Sapwa Comedy", type:"AI Animation", views:"1.8M views", duration:"0:45", gradient:"from-cyan-400 via-blue-500 to-violet-500", emoji:"🐍", result:"2M+ Views" },
  { service:"AI Video Editing", title:"Product to Video - Skincare", type:"Image-to-Video", views:"670K views", duration:"0:30", gradient:"from-pink-400 via-fuchsia-500 to-purple-500", emoji:"🧴", result:"ROAS 5.2x" },
  { service:"AI Video Editing", title:"AI Devotional Story", type:"AI Storytelling", views:"920K views", duration:"1:05", gradient:"from-yellow-400 via-orange-500 to-red-500", emoji:"🙏", result:"Shared 40K times" },
  { service:"Motion Graphics & Effects", title:"Podcast Intro Animation", type:"Text Animation", views:"300K views", duration:"0:15", gradient:"from-lime-400 via-green-500 to-emerald-500", emoji:"🎙️", result:"Brand Recall +90%" },
  { service:"Motion Graphics & Effects", title:"Green Screen - News Style", type:"Green Screen Editing", views:"250K views", duration:"2:10", gradient:"from-blue-400 via-indigo-500 to-purple-500", emoji:"🎬", result:"Pro Studio Look" },
  { service:"Motion Graphics & Effects", title:"Music Video VFX", type:"Visual Effects", views:"780K views", duration:"3:05", gradient:"from-purple-500 via-pink-500 to-red-500", emoji:"🎵", result:"Trending #12" },
  { service:"Wedding Shoot", title:"Haldi + Sangeet Highlight", type:"Wedding Highlight", views:"150K views", duration:"2:45", gradient:"from-yellow-400 via-amber-500 to-orange-500", emoji:"💛", result:"Family Loved It" },
  { service:"Wedding Shoot", title:"Full Wedding Film", type:"Full Coverage", views:"95K views", duration:"18:00", gradient:"from-rose-400 via-pink-500 to-red-500", emoji:"👰", result:"Cinematic Memory" },
  { service:"Wedding Shoot", title:"Reception Teaser Reel", type:"Teaser Reel", views:"480K views", duration:"0:35", gradient:"from-fuchsia-400 via-purple-500 to-indigo-500", emoji:"✨", result:"Viral Reel" },
  { service:"Pre Wedding Shoot", title:"Couple Story - Beach", type:"Couple Story Film", views:"620K views", duration:"3:40", gradient:"from-cyan-300 via-sky-400 to-blue-500", emoji:"🏖️", result:"1M+ Impressions" },
  { service:"Pre Wedding Shoot", title:"Pre-Wedding Teaser", type:"Cinematic Teaser", views:"890K views", duration:"0:40", gradient:"from-rose-300 via-pink-400 to-purple-500", emoji:"❤️", result:"Save-the-Date Hit" },
  { service:"Pre Wedding Shoot", title:"Location Shoot - Udaipur", type:"Location Shoot", views:"340K views", duration:"2:20", gradient:"from-teal-400 via-emerald-500 to-green-500", emoji:"🏰", result:"Dreamy Shots" },
  { service:"Baby Shower Shoot", title:"Baby Shower Highlight", type:"Celebration Film", views:"210K views", duration:"2:15", gradient:"from-pink-300 via-rose-400 to-fuchsia-500", emoji:"👶", result:"Cutest Moments" },
  { service:"Baby Shower Shoot", title:"Mom-to-be Cinematic Reel", type:"Highlight Reel", views:"560K views", duration:"0:38", gradient:"from-amber-300 via-orange-400 to-pink-400", emoji:"🎀", result:"Family Favourite" },
  { service:"Baby Shower Shoot", title:"Family Celebration Film", type:"Family Film", views:"130K views", duration:"4:10", gradient:"from-violet-300 via-purple-400 to-pink-400", emoji:"🎉", result:"Lifetime Memory" },
];
function WorksSection(){
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...services.map((x:any)=>x.name)];
  const list = filter==="All" ? works : works.filter(w=>w.service===filter);
  return (
    <section id="works" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h2 className="display text-4xl font-bold sm:text-5xl">Our <span className="gradient-text">Works</span></h2><p className="mt-2 max-w-2xl text-white/70">Har service ka real kaam dekho - Reels se lekar Wedding Films tak. Jo style pasand aaye, wahi style aapke video me bana denge.</p></div>
        <a href="#contact" className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold">Want Same Style? →</a>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {filters.map(f=>(
          <button key={f} onClick={()=>setFilter(f)} className={filter===f ? "rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-4 py-2 text-sm font-bold" : "rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80"}>{f==="All" ? "All Works" : f.replace(" Editing","").replace(" Shoot"," Shoot")}</button>
        ))}
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((w,i)=>(
          <article key={i} className="group overflow-hidden rounded-[24px] border border-white/10 bg-[#120a24] card-glow">
            {w.videoUrl && w.videoUrl.includes("instagram.com") ? (
              <a href={w.videoUrl} target="_blank" rel="noreferrer" className={"relative flex h-64 flex-col items-center justify-center gap-3 bg-gradient-to-br "+w.gradient}>
                <span className="text-6xl">📸</span>
                <span className="rounded-full bg-black/60 px-4 py-2 text-sm font-bold">▶ View Reel on Instagram</span>
                <span className="text-xs text-white/80">Click karke Instagram par dekho</span>
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold backdrop-blur">{w.type} • REAL VIDEO</span>
              </a>
            ) : w.videoUrl ? (
              <div className="relative h-64 overflow-hidden bg-black">
                <iframe src={w.videoUrl} title={w.title} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold backdrop-blur">{w.type} • REAL VIDEO</span>
              </div>
            ) : (
            <div className={"relative flex h-48 items-center justify-center bg-gradient-to-br "+w.gradient}>
              <span className="text-6xl drop-shadow-lg transition group-hover:scale-110">{w.emoji}</span>
              <span className="absolute left-3 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-bold backdrop-blur">{w.type}</span>
              <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2 py-1 text-xs font-bold">▶ {w.duration}</span>
              <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg text-black shadow-lg">▶</span>
            </div>
            )}
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-fuchsia-300">{w.service}</p>
              <h3 className="mt-1 text-lg font-bold leading-snug">{w.title}</h3>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs"><span className="rounded-full bg-white/10 px-2 py-1">👁 {w.views}</span><span className="rounded-full bg-lime-400/20 px-2 py-1 font-bold text-lime-300">🏆 {w.result}</span></div>
              <div className="mt-4 flex gap-2">
                <a href={"https://wa.me/"+OWNER_WHATSAPP+"?text="+encodeURIComponent("Hello! Mujhe '"+w.title+"' jaisa "+w.service+" chahiye.")} target="_blank" rel="noreferrer" className="flex-1 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 py-2.5 text-center text-sm font-bold">Get Same Style</a>
                <a href="#contact" className="rounded-full border border-white/20 px-4 py-2.5 text-sm font-bold">Enquire</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-white/50">⚠️ Note: Upar wale thumbnails sample hain. Apne real videos lagane ke liye App.tsx me <b>works</b> array me apna YouTube / Instagram link daal sakte ho - batana to main video embed bhi kar dunga.</p>
    </section>
  );
}

export default function App(){
  const [service, setService] = useState("Instagram Reels Editing");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("Hi! I want a free quote for video editing.");
  const [budget, setBudget] = useState("");
  const [lastSent, setLastSent] = useState<{name:string;phone:string;service:string;budget:string;message:string;offer:string}|null>(null);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const [saved, setSaved] = useState(false);
  const [enquiryCount, setEnquiryCount] = useState<number | null>(null);
  const [offerNote, setOfferNote] = useState("");
  const [now, setNow] = useState(Date.now());
  const formRef = useRef<HTMLDivElement>(null);
  const deadline = useMemo(()=> Date.now() + (2*24*3600 + 14*3600 + 22*60)*1000,[]);
  useEffect(()=>{ const t=setInterval(()=>setNow(Date.now()),1000); return ()=>clearInterval(t); },[]);
  useEffect(()=>{ api("records.list",{collection:"enquiries"}).then((d:any)=>{ if(Array.isArray(d?.records)) setEnquiryCount(d.records.length); }).catch(()=>{}); },[]);
  const remaining = Math.max(0, deadline-now);
  const dd = Math.floor(remaining/86400000); const hh = Math.floor(remaining%86400000/3600000); const mm = Math.floor(remaining%3600000/60000); const ss = Math.floor(remaining%60000/1000);
  const pad=(n:number)=>String(n).padStart(2,"0");
  function scrollToForm(){ formRef.current?.scrollIntoView({behavior:"smooth",block:"start"}); }
  function claim(o:typeof offers[number]){
    setService(o.service); setOfferNote(`Offer selected: ${o.title}`); setMessage(`Hi! I want to claim this offer: ${o.title}. Please share details.`); setSaved(false); scrollToForm();
  }
  function enquire(s:Service){ setService(s.name); setOfferNote(`Enquiry: ${s.name} — ${s.price}`); setMessage(`Hi! I want a free quote for ${s.name}. My reference / idea is:`); setSaved(false); scrollToForm(); }
  function choosePack(p:typeof packs[number]){ setService(p.service); setOfferNote(`Package selected: ${p.name} — ${p.price}`); setMessage(`Hi! I'm interested in the ${p.name} (${p.price}). Please share availability.`); setSaved(false); scrollToForm(); }
  async function submit(e:React.FormEvent){
    e.preventDefault(); setFormError(""); setSaved(false); setLastSent(null);
    if(!name.trim() || !phone.trim() || !message.trim()){ setFormError("Please fill your name, phone / WhatsApp and message."); return; }
    setBusy(true);
    const key = (crypto as any)?.randomUUID ? crypto.randomUUID() : `enq-${Date.now()}-${Math.random()}`;
    const payload = {name:name.trim(),phone:phone.trim(),service,budget:budget.trim() || null,message:message.trim(),offer:offerNote || null,createdLabel:new Date().toISOString()};
    try{
      await api("records.create",{collection:"enquiries",value:payload,idempotency_key:key});
      setLastSent({name:payload.name,phone:payload.phone,service:payload.service,budget:payload.budget || "—",message:payload.message,offer:payload.offer || "—"});
      setSaved(true); setEnquiryCount(c=> c===null ? 1 : c+1);
    }catch(err){ setFormError(err instanceof Error ? err.message : "Could not save. Please try again."); }
    setBusy(false);
  }
  const waText = `Hi! I want a free quote for ${service}.${budget.trim() ? ` Budget: ${budget.trim()}.` : ""} Name: ${name || "—"}, Phone: ${phone || "—"}. Message: ${message}`;
  const wa = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(waText)}`;
  const waLeadText = `Hello! New Video Editing Enquiry:\nName: ${name.trim()}\nPhone: ${phone.trim()}\nService: ${service}\nBudget: ${budget.trim() || "—"}\nMessage: ${message.trim()}`;
  const waLead = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(waLeadText)}`;
  const floatingWa = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent("Hello! Mujhe Video Editing Service chahiye.")}`;
  function handleWhatsAppLead(){
    if(!name.trim() || !phone.trim() || !service.trim()){
      setFormError("Please fill Name, Phone and Service first");
      setSaved(false);
      return;
    }
    setFormError("");
    window.open(waLead, "_blank", "noopener");
  }
  const mailSubject = `New Video Editing Enquiry - ${service}`;
  const mailBody = `Name: ${name || "—"}\nPhone / WhatsApp: ${phone || "—"}\nService: ${service}\nBudget: ${budget || "—"}\nMessage: ${message}\nOffer: ${offerNote || "—"}`;
  const mailto = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  return (
    <div data-safe-area-inset-root style={{boxSizing:"border-box",paddingTop:"var(--safe-area-inset-top)"}} className="min-h-screen bg-[var(--bg)] text-[var(--text)] overflow-x-clip">
      <header data-safe-area-sticky-top style={{top:"var(--safe-area-inset-top)"}} className="sticky z-40 border-b border-white/10 bg-[#07030f]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-600 via-pink-500 to-orange-400 text-xl shadow-lg shadow-pink-500/30"><Clapperboard size={21}/></span><span className="leading-none"><span className="display block text-[18px] font-bold">CUT &amp; CRAFT</span><span className="text-[11px] font-bold uppercase tracking-[.22em] text-fuchsia-300">Video Editing Studio</span></span></a>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-white/75 md:flex"><a className="hover:text-white" href="#offers">Offers</a><a className="hover:text-white" href="#services">Services</a><a className="hover:text-white" href="#pricing">Packages</a><a className="hover:text-white" href="#testimonials">Reviews</a></nav>
          <div className="flex items-center gap-2"><a href="#contact" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-black">Get Free Quote</a><a href={wa} target="_blank" rel="noopener" className="hidden items-center gap-1.5 rounded-full bg-[#22c55e] px-4 py-2 text-sm font-bold text-black sm:flex"><MessageCircle size={16}/> WhatsApp</a></div>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative overflow-x-clip">
          <div className="hero-glow absolute inset-0" />
          <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pt-16">
            <div className="max-w-4xl">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold"><span className="h-2 w-2 rounded-full bg-lime-400 pulse-dot"/> BOOKINGS OPEN • DELIVERY IN 24–48 HOURS</div>
              <h1 className="display mt-5 text-[clamp(2.7rem,8vw,5.4rem)] font-bold leading-[.92]">Video Editing<br/><span className="gradient-text">Services</span></h1>
              <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-[var(--muted)] sm:text-xl">Reels se lekar Wedding Films tak — <span className="font-bold text-white">Cinematic, Viral &amp; Professional Editing</span> jo aapki story ko scroll-stopping bana de.</p>
              <div className="mt-7 flex flex-wrap gap-3"><a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400 px-6 py-3.5 font-bold shadow-xl shadow-pink-500/30">Get Free Quote <ArrowRight size={18}/></a><a href="#offers" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 font-bold"><Timer size={18}/> View Offers</a></div>
              <div className="mt-9 grid max-w-2xl grid-cols-3 gap-3"><div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4"><div className="display text-2xl font-bold sm:text-4xl">500+</div><div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-white/60 sm:text-xs">Projects</div></div><div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4"><div className="display text-2xl font-bold sm:text-4xl">100+</div><div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-white/60 sm:text-xs">Happy Clients</div></div><div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4"><div className="display text-2xl font-bold sm:text-4xl">24–48<span className="text-base">hr</span></div><div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-white/60 sm:text-xs">Delivery</div></div></div>
            </div>
            <div className="mt-10 max-w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-3 py-3"><div className="flex max-w-full flex-wrap justify-center gap-x-5 gap-y-2 text-center text-[13px] font-bold text-white/75"><span>✦ TRENDING REELS</span><span>✦ CINEMATIC FILMS</span><span>✦ WEDDING STORIES</span><span>✦ AI VIDEOS</span><span>✦ COLOR GRADING</span><span>✦ MOTION GRAPHICS</span></div></div>
          </div>
        </section>

        {/* OFFERS */}
        <section id="offers" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="rounded-[28px] border border-orange-400/30 bg-gradient-to-br from-orange-500/20 via-pink-500/15 to-violet-600/20 p-4 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-extrabold uppercase tracking-[.22em] text-orange-300">Limited Time Only</p><h2 className="display mt-2 text-3xl font-bold sm:text-5xl">Offers jo miss nahi karne.</h2><p className="mt-2 max-w-xl text-white/70">Claim your offer before the countdown ends — new customers, creators &amp; couples sabke liye kuch hai.</p></div>
              <div className="flex items-center gap-2"><div className="text-center"><div className="rounded-xl bg-black/50 px-3 py-2 text-2xl font-bold">{pad(dd)}</div><div className="mt-1 text-[10px] font-bold">DAYS</div></div><div className="text-2xl">:</div><div className="text-center"><div className="rounded-xl bg-black/50 px-3 py-2 text-2xl font-bold">{pad(hh)}</div><div className="mt-1 text-[10px] font-bold">HRS</div></div><div className="text-2xl">:</div><div className="text-center"><div className="rounded-xl bg-black/50 px-3 py-2 text-2xl font-bold">{pad(mm)}</div><div className="mt-1 text-[10px] font-bold">MIN</div></div><div className="text-2xl">:</div><div className="text-center"><div className="rounded-xl bg-black/50 px-3 py-2 text-2xl font-bold">{pad(ss)}</div><div className="mt-1 text-[10px] font-bold">SEC</div></div></div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">{offers.map((o,i)=>(<article key={o.title} className="card-glow flex flex-col rounded-3xl bg-[#120a24] p-5"><span className="w-fit rounded-full bg-gradient-to-r from-amber-400 to-pink-500 px-3 py-1 text-[11px] font-extrabold text-black">{o.badge}</span><div className="display mt-4 text-2xl font-bold leading-tight">{o.title}</div><p className="mt-2 flex-1 text-sm leading-relaxed text-white/70 [overflow-wrap:anywhere]">{o.desc}</p><button onClick={()=>claim(o)} className="mt-5 rounded-full bg-white px-4 py-2.5 text-sm font-extrabold text-black">Claim Offer Now →</button><span className="mt-3 text-[11px] font-bold text-white/45">OFFER {i+1} • LIMITED SLOTS</span></article>))}</div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="mx-auto max-w-7xl px-4 py-10 sm:px-6"><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="display text-4xl font-bold sm:text-5xl">Services</h2><p className="mt-2 max-w-xl text-white/70">Har platform, har occasion — ek hi studio, ek hi premium quality.</p></div><a href="#contact" className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold">Not sure? Ask us →</a></div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map(s=>{const Icon=s.icon; return <article key={s.id} className="card-glow flex flex-col rounded-[26px] border border-white/10 bg-[var(--surface)] p-5"><div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${s.gradient}`}><Icon size={24}/></div><div className="mt-4 flex items-start justify-between gap-2"><h3 className="display text-xl font-bold leading-tight [overflow-wrap:anywhere]">{s.name}</h3><span className="shrink-0 rounded-full bg-white/10 px-2 py-1 text-[10px] font-bold">{s.tag}</span></div><ul className="mt-4 space-y-2">{s.points.map(p=>(<li key={p} className="flex gap-2 text-sm text-white/75"><Check className="mt-0.5 shrink-0 text-lime-400" size={16}/><span className="[overflow-wrap:anywhere]">{p}</span></li>))}</ul><div className="mt-auto pt-5"><div className="text-lg font-extrabold text-amber-300">{s.price}</div><button onClick={()=>enquire(s)} className="mt-3 w-full rounded-full bg-gradient-to-r from-violet-600 to-pink-500 py-3 text-sm font-extrabold">Enquire for {s.name.split(" ")[0]}</button></div></article>})}</div>
        </section>

        {/* WHY + PROCESS */}
        <WorksSection/><section id="why" className="mx-auto max-w-7xl px-4 py-10 sm:px-6"><div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]"><div className="rounded-[28px] border border-white/10 bg-[var(--surface)] p-6 sm:p-8"><h2 className="display text-3xl font-bold sm:text-4xl">Why Choose Us</h2><div className="mt-6 space-y-4">{why.map(w=>{const I=w.icon; return <div key={w.title} className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10"><I size={20}/></span><div><h3 className="font-bold">{w.title}</h3><p className="mt-1 text-sm leading-relaxed text-white/70 [overflow-wrap:anywhere]">{w.text}</p></div></div>})}</div></div>
          <div id="process" className="rounded-[28px] bg-gradient-to-br from-violet-600 via-fuchsia-600 to-orange-500 p-6 sm:p-8"><h2 className="display text-3xl font-bold">How It Works</h2><p className="mt-2 text-sm text-white/85">Simple, fast aur stress-free.</p><div className="mt-6 space-y-5">{steps.map(s=>(<div key={s.n} className="flex gap-4"><span className="display text-2xl font-bold text-white/50">{s.n}</span><div><h3 className="font-bold">{s.title}</h3><p className="mt-1 text-sm leading-relaxed text-white/85 [overflow-wrap:anywhere]">{s.text}</p></div></div>))}</div><a href="#contact" className="mt-7 block rounded-full bg-black/85 py-3 text-center font-bold">Start Your Project →</a></div></div></section>

        {/* PRICING */}
        <section id="pricing" className="mx-auto max-w-7xl px-4 py-10 sm:px-6"><h2 className="display text-4xl font-bold sm:text-5xl">Packages</h2><p className="mt-2 max-w-xl text-white/70">Clear pricing. No hidden charges. Custom requirement? Just ask.</p><div className="mt-7 grid gap-4 md:grid-cols-3">{packs.map(p=>(<article key={p.name} className={`relative rounded-[26px] border p-6 ${p.popular ? "border-pink-400/60 bg-gradient-to-b from-pink-500/25 to-violet-600/15 shadow-2xl shadow-pink-500/20" : "border-white/10 bg-[var(--surface)]"}`}><span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">{p.per}</span>{p.popular && <span className="absolute -top-3 right-5 rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-black">MOST POPULAR</span>}<h3 className="display mt-5 text-2xl font-bold [overflow-wrap:anywhere]">{p.name}</h3><div className="display mt-2 text-4xl font-bold">{p.price}</div><ul className="mt-5 space-y-2.5">{p.features.map(f=>(<li key={f} className="flex gap-2 text-sm text-white/80"><Check size={17} className="mt-0.5 shrink-0 text-lime-400"/><span className="[overflow-wrap:anywhere]">{f}</span></li>))}</ul><button onClick={()=>choosePack(p)} className="mt-6 w-full rounded-full bg-white py-3 text-sm font-extrabold text-black">Choose {p.name}</button></article>))}</div></section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="mx-auto max-w-7xl px-4 py-10 sm:px-6"><h2 className="display text-4xl font-bold">Clients bol rahe hain</h2><div className="mt-7 grid gap-4 md:grid-cols-3">{testimonials.map(t=>(<figure key={t.name} className="rounded-[26px] border border-white/10 bg-[var(--surface)] p-6"><div className="flex gap-1 text-amber-400">{Array.from({length:t.stars}).map((_,i)=>(<Star key={i} size={16} fill="currentColor"/>))}</div><blockquote className="mt-4 leading-relaxed text-white/85 [overflow-wrap:anywhere]">“{t.text}”</blockquote><figcaption className="mt-5 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-pink-500 font-bold">{t.name[0]}</span><span><span className="block font-bold">{t.name}</span><span className="text-xs text-white/55">{t.role}</span></span></figcaption></figure>))}</div></section>

        {/* CONTACT */}
        <section id="contact" ref={formRef} className="mx-auto max-w-7xl px-4 py-10 sm:px-6"><div className="grid gap-6 overflow-hidden rounded-[28px] border border-white/10 bg-[var(--surface)] lg:grid-cols-[.9fr_1.1fr]"><div className="hero-glow relative p-6 sm:p-9"><span className="chip inline-flex rounded-full px-3 py-1 text-xs font-bold">FREE QUOTE • NO COMMITMENT</span><h2 className="display mt-5 text-4xl font-bold leading-[.95] sm:text-5xl">Let’s make your next video <span className="gradient-text">go viral.</span></h2><p className="mt-4 max-w-md leading-relaxed text-white/75">Fill the form — we usually reply within 2 hours on working days. Raw footage ready hai? Bas bhej dijiye.</p><div className="mt-7 space-y-3 text-sm"><a href={wa} target="_blank" rel="noopener" className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 font-bold"><MessageCircle className="text-lime-400"/> WhatsApp: +91 98765 43210</a><div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4"><Clock3 className="text-amber-300"/> Open daily • 9 AM – 10 PM</div><div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4"><Play className="text-pink-400"/> First preview in 24–48 hours</div></div>{enquiryCount !== null && <p className="mt-5 text-xs font-bold text-white/55">{enquiryCount} enquiries received so far — join them.</p>}
            <div className="mt-5 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">Owner Email</p>
              <p className="mt-2 text-sm font-bold [overflow-wrap:anywhere]">Leads will be sent to: dubey.bombay@gmail.com</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">Email button isi email par enquiry bhejega.</p>
            </div>
            <div className="mt-3 rounded-2xl border border-white/15 bg-black/30 p-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-fuchsia-300">Owner Note</p>
              <p className="mt-2 text-xs leading-relaxed text-white/75 [overflow-wrap:anywhere]">Leads will be sent to: dubey.bombay@gmail.com - Pehli baar form bharne ke baad email me aaye activation link par click karein.</p>
            </div></div>
          <form action="https://formsubmit.co/dubey.bombay@gmail.com" method="POST" onSubmit={submit} className="p-6 sm:p-9">
            <input type="hidden" name="_subject" value="New Video Editing Lead - Website Enquiry" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_autoresponse" value="Thank you for contacting us! Hum 24 hours me aapko contact karenge." />
            <div className="grid gap-4 sm:grid-cols-2"><label className="block"><span className="mb-1.5 block text-sm font-bold">Name *</span><input name="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 outline-none focus:border-pink-400"/></label><label className="block"><span className="mb-1.5 block text-sm font-bold">Phone / WhatsApp *</span><input name="phone" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" inputMode="tel" className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 outline-none focus:border-pink-400"/></label></div>
            <label className="mt-4 block"><span className="mb-1.5 block text-sm font-bold">Service *</span><select name="service" value={service} onChange={e=>setService(e.target.value)} className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 outline-none focus:border-pink-400">{services.map(s=>(<option key={s.id}>{s.name}</option>))}</select></label>
            <label className="mt-4 block"><span className="mb-1.5 block text-sm font-bold">Budget (optional)</span><input name="budget" value={budget} onChange={e=>setBudget(e.target.value)} placeholder="e.g. ₹2,000 – ₹5,000" className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 outline-none focus:border-pink-400"/></label>
            <label className="mt-4 block"><span className="mb-1.5 block text-sm font-bold">Message *</span><textarea name="message" value={message} onChange={e=>setMessage(e.target.value)} rows={4} placeholder="Tell us about your video, deadline & reference…" className="w-full resize-y rounded-xl border border-white/15 bg-black/30 px-4 py-3 outline-none focus:border-pink-400 [overflow-wrap:anywhere]"/></label>
            {offerNote && <p className="mt-4 rounded-xl bg-amber-400/15 px-4 py-3 text-sm font-bold text-amber-200 [overflow-wrap:anywhere]">✓ {offerNote}</p>}
            {formError && <p role="alert" className="mt-4 rounded-xl bg-red-500/15 px-4 py-3 text-sm font-bold text-red-200">{formError}</p>}
            {saved && <div role="status" className="mt-4 rounded-xl bg-lime-400/15 px-4 py-3"><p className="text-sm font-bold text-lime-200">Thank you! Aapki enquiry bhej di gayi hai. Hum jald contact karenge.</p>{lastSent && <div className="mt-3 rounded-lg bg-black/30 p-3 text-xs leading-relaxed text-white/80 [overflow-wrap:anywhere]"><p className="font-extrabold uppercase tracking-widest text-lime-300">Jo data bheja gaya:</p><p className="mt-1"><b>Name:</b> {lastSent.name}</p><p><b>Phone / WhatsApp:</b> {lastSent.phone}</p><p><b>Service:</b> {lastSent.service}</p><p><b>Budget:</b> {lastSent.budget}</p><p><b>Message:</b> {lastSent.message}</p><p><b>Offer:</b> {lastSent.offer}</p><p className="mt-1 text-white/55">Subject: New Video Editing Enquiry - {lastSent.service} • To: {OWNER_EMAIL}</p></div>}</div>}
            <button disabled={busy} className="mt-5 w-full rounded-full bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400 py-4 font-extrabold shadow-xl shadow-pink-500/25 disabled:opacity-60">{busy ? "Saving your enquiry…" : "Submit Enquiry →"}</button>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a href={mailto} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#22c55e] bg-transparent px-4 py-3 text-sm font-extrabold text-[#22c55e]">✉️ Send via Email</a>
              <button type="button" onClick={handleWhatsAppLead} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#22c55e] px-4 py-3 text-sm font-extrabold text-black"><MessageCircle size={17}/> Send via WhatsApp</button>
            </div>
            <p className="mt-2 text-center text-[11px] leading-relaxed text-white/50">WhatsApp par lead turant aayega. Email par lead dubey.bombay@gmail.com par aayega.</p>
            <p className="mt-1 text-center text-[11px] leading-relaxed text-white/50">Agar form submit na ho, to upar wale buttons se seedha WhatsApp ya apne email app se bhej sakte ho.</p>
            <p className="mt-3 text-center text-xs text-white/50">Your enquiry is saved in this shared studio inbox.</p>
          </form></div></section>
      </main>

      <footer className="border-t border-white/10 bg-black/30"><div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3"><div><div className="display text-xl font-bold">CUT &amp; CRAFT</div><p className="mt-2 max-w-xs text-sm leading-relaxed text-white/60">Cinematic, viral &amp; professional video editing — Reels se lekar Wedding Films tak.</p></div><nav aria-label="Services"><h3 className="font-bold">Services</h3><ul className="mt-3 grid gap-2 text-sm text-white/65">{services.map(s=>(<li key={s.id}><a className="hover:text-white" href="#services">{s.name}</a></li>))}</ul></nav><div><h3 className="font-bold">Get Started</h3><div className="mt-3 flex flex-col gap-2"><a href="#offers" className="text-sm text-white/65 hover:text-white">Limited Time Offers</a><a href="#pricing" className="text-sm text-white/65 hover:text-white">Packages</a><a href="#contact" className="text-sm text-white/65 hover:text-white">Get Free Quote</a><a href={wa} target="_blank" rel="noopener" className="text-sm text-white/65 hover:text-white">WhatsApp Us</a><a href={mailto} className="text-sm text-white/65 hover:text-white">Email Us</a><p className="text-xs text-white/45 [overflow-wrap:anywhere]">Leads will be sent to: dubey.bombay@gmail.com</p></div></div></div><div className="border-t border-white/10 py-4 text-center text-xs text-white/45">© {new Date().getFullYear()} Cut &amp; Craft Video Editing Studio • 500+ Projects • 24–48hr Delivery</div></footer>
      <a href={floatingWa} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#22c55e] text-white shadow-2xl shadow-[#22c55e]/40 transition hover:scale-105"><MessageCircle size={28} fill="currentColor"/></a>
    </div>
  );
}
