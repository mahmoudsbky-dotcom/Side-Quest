"use client";

import { useState, useEffect, useRef } from "react";

const FONTS = "https://fonts.googleapis.com/css2?family=Permanent+Marker&family=Caveat:wght@400;600;700&family=Bebas+Neue&family=Nunito:wght@400;600;800&display=swap";
const COLORS = ["#4fc97a","#38b8f0","#f5a623","#e8605a","#c589e8","#f0c040"];

// ─── Quests ───────────────────────────────────────────────────────────────────
const BASE_QUESTS = [
  {id:1, tier:1,xp:50, emoji:"🌅",title:"Catch a Sunrise",region:"all",desc:"Wake up before the sun. Roof, parking lot, park bench. Watch the whole thing. No scrolling. One photo."},
  {id:2, tier:1,xp:55, emoji:"🛒",title:"Dollar Store Olympics",region:"all",desc:"$5 each at the dollar store. Invent 3 games with what you bought. Crown a champion."},
  {id:3, tier:1,xp:60, emoji:"🚴",title:"Bike Somewhere New",region:"all",desc:"Ride until you hit something you've never seen. Document it. Come back."},
  {id:4, tier:1,xp:50, emoji:"☁️",title:"Cloud Watch (30 mins)",region:"all",desc:"Lay outside. Watch clouds for 30 solid minutes. No phone. Describe 5 shapes. Sounds dumb. Try it."},
  {id:5, tier:1,xp:65, emoji:"🌧️",title:"Get Soaked on Purpose",region:"all",desc:"Real rain. Go outside, walk around, get completely soaked. Don't run. Just exist in it."},
  {id:6, tier:1,xp:55, emoji:"🌌",title:"Real Stargazing",region:"all",desc:"Drive 20 min from city lights. Find constellations with zero apps. Bring snacks."},
  {id:7, tier:1,xp:70, emoji:"📷",title:"One-Hour Photo Walk",region:"all",desc:"One street or park. Walk for exactly one hour taking photos. No posing. Capture what's there."},
  {id:8, tier:1,xp:60, emoji:"🪨",title:"Skip Rocks Until 5",region:"all",desc:"Find calm water. Nobody leaves until someone gets 5 skips in one throw. Teach each other."},
  {id:9, tier:1,xp:75, emoji:"🔪",title:"Learn to Actually Cook One Thing",region:"all",desc:"One real recipe — not ramen. Cook it from scratch. YouTube it. Nail it. Skill unlocked."},
  {id:10,tier:1,xp:70, emoji:"🃏",title:"Learn a Card Trick",region:"all",desc:"One card trick that genuinely fools someone. Clean, 3 times in a row, on different people."},
  {id:11,tier:1,xp:65, emoji:"🎸",title:"Learn One Song on Any Instrument",region:"all",desc:"Guitar, piano, ukulele. One full song. Perform it to at least one person."},
  {id:12,tier:2,xp:110,emoji:"🏔️",title:"Hike Something That Actually Hurts",region:"nj",desc:"Real elevation. 2+ hours. Ramapo Reservation, Harriman, Delaware Water Gap. Suffer together."},
  {id:13,tier:2,xp:120,emoji:"🏖️",title:"Off-Season Jersey Shore",region:"nj",desc:"Shore when it's not beach weather. Boardwalk. Bad food. Football. Hits different empty."},
  {id:14,tier:2,xp:100,emoji:"🌊",title:"Wade Into Cold Water",region:"all",desc:"Any natural body of water. Past your waist. No warm-up. First in wins bragging rights."},
  {id:15,tier:2,xp:130,emoji:"🎣",title:"Go Fishing With No Experience",region:"all",desc:"Local fishing license, cheap rod, find a lake. 3 hours. You probably won't catch anything. That's the point."},
  {id:16,tier:2,xp:115,emoji:"🌲",title:"Sleep Outside at Least Once",region:"all",desc:"Backyard counts. Build a fire if you can. Sleep under the sky. Wake up uncomfortable. Loved it."},
  {id:17,tier:2,xp:140,emoji:"🛶",title:"Get On the Water",region:"all",desc:"Kayak, canoe, paddleboard — anything. Two people in a canoe always ends in chaos. Do it."},
  {id:18,tier:2,xp:105,emoji:"🚗",title:"Spontaneous Day Trip",region:"all",desc:"Pick a direction. Drive 1.5 hours. Stop when something looks cool. No itinerary."},
  {id:19,tier:2,xp:125,emoji:"🌄",title:"Sunset From Somewhere High",region:"all",desc:"Find the highest accessible point near you. Watch the whole sunset. No leaving early."},
  {id:20,tier:2,xp:135,emoji:"🏋️",title:"7-Day Skill Grind",region:"all",desc:"Pick a physical skill. Train it every day for 7 days. Film day 1 vs day 7."},
  {id:21,tier:2,xp:120,emoji:"🔧",title:"Fix Something That's Been Broken",region:"all",desc:"Find something actually broken. Watch YouTube. Fix it yourself. Don't call anyone."},
  {id:22,tier:2,xp:145,emoji:"🎨",title:"Make Something From Nothing",region:"all",desc:"Sketch, paint, sculpt, carve. Make a physical object that didn't exist before. Could be ugly."},
  {id:23,tier:2,xp:130,emoji:"🌆",title:"NYC: No Tourist Trap Day",region:"nj",desc:"Go to NYC. Zero Times Square. Find a neighborhood you've never been — Astoria, Ridgewood, Red Hook. Walk it, eat local."},
  {id:24,tier:2,xp:110,emoji:"🌉",title:"Walk the Brooklyn Bridge at Night",region:"nj",desc:"Train into the city after dark. Walk the full bridge. Food in DUMBO after."},
  {id:25,tier:2,xp:120,emoji:"🎭",title:"NYC: Full Day on Free Art",region:"nj",desc:"Murals, free museum days, pop-up galleries, buskers. No paying for anything cultural."},
  {id:26,tier:3,xp:220,emoji:"🏕️",title:"Two-Night Camping Trip",region:"all",desc:"Two nights minimum. No cell service preferred. Delaware Water Gap, Harriman, Pine Barrens. Cook over fire."},
  {id:27,tier:3,xp:240,emoji:"☀️",title:"Full Beach Day (Dawn to Dusk)",region:"all",desc:"Shore by 9am. Don't leave until after sunset. Swim, eat fried food, watch the water go dark."},
  {id:28,tier:3,xp:260,emoji:"🛣️",title:"The 24-Hour Road Trip",region:"all",desc:"Leave at any hour. No destination. Sleep in the car or cheapest motel. Back in 24 hours."},
  {id:29,tier:3,xp:200,emoji:"🧗",title:"Outdoor Bouldering Day",region:"all",desc:"Find outdoor bouldering near you. Full half day. Fall a lot. Figure it out."},
  {id:30,tier:3,xp:280,emoji:"🏊",title:"Find a Hidden Swimming Hole",region:"all",desc:"River spot, quarry, waterfall — not a public pool. Use common sense. Find one."},
  {id:31,tier:3,xp:300,emoji:"🏆",title:"Head-to-Head Challenge Day",region:"all",desc:"5 physical challenges back to back. Keep score. One winner. No rematches until next season."},
  {id:32,tier:3,xp:250,emoji:"🏄",title:"Learn Something You Always Said You Would",region:"all",desc:"Surfing, skating, skiing, snowboarding — something you've been saying for years. Full day. Do it."},
  {id:33,tier:3,xp:230,emoji:"🔔",title:"Philadelphia Day Trip",region:"nj",desc:"Italian Market, real cheesesteak (Pat's or Geno's), Rocky steps, South Street. Walk everywhere."},
  {id:34,tier:3,xp:260,emoji:"🦞",title:"Boston Day Trip",region:"nj",desc:"Freedom Trail, North End cannolis, walk the Charles. Eat clam chowder. Same-day back."},
  {id:35,tier:3,xp:210,emoji:"🗽",title:"NYC Full Day Under $20",region:"nj",desc:"Full day in NYC on under $20 total. Free museums, parks, High Line. No Ubers — trains only."},
  {id:36,tier:3,xp:220,emoji:"🌃",title:"NYC Midnight to Dawn",region:"nj",desc:"Get to Manhattan at midnight. Don't go home until sunrise. Bridge at 3am, watch the sun come up."},
  // Iowa
  {id:44,tier:2,xp:110,emoji:"🌽",title:"Sunrise in a Cornfield",region:"iowa",desc:"Drive out before dawn. Dirt road surrounded by fields. Watch the sun come up over the flatlands. No music. Just the land."},
  {id:45,tier:2,xp:125,emoji:"🌊",title:"Mississippi River Day",region:"iowa",desc:"Get to the Mississippi. Kayak it, swim in it, skip rocks across it. Engage with the biggest river in the country."},
  {id:46,tier:2,xp:115,emoji:"🏘️",title:"Explore a Tiny Town",region:"iowa",desc:"Find a town under 500 people. Go in. Find the diner. Talk to someone who's lived there their whole life."},
  {id:47,tier:2,xp:100,emoji:"⛈️",title:"Watch a Midwest Storm Roll In",region:"iowa",desc:"Find an open field. Watch a full storm system roll across the horizon. Film it."},
  {id:48,tier:2,xp:130,emoji:"🚜",title:"Find a County Fair",region:"iowa",desc:"Iowa has county fairs constantly. Go to one. Eat something on a stick you've never tried. Watch the livestock judging."},
  {id:54,tier:3,xp:230,emoji:"🏕️",title:"Camp at Effigy Mounds",region:"iowa",desc:"Northeast Iowa — ancient burial mounds, bluffs over the Mississippi. Camp out there. Actually take it in."},
  {id:55,tier:3,xp:210,emoji:"🚲",title:"RAGBRAI Route Section",region:"iowa",desc:"Pick any 20+ mile section of Iowa's legendary bike route. Ride it. Get food at a small-town diner along the way."},
  // West Coast
  {id:49,tier:2,xp:130,emoji:"🌲",title:"Old Growth Forest Walk",region:"west",desc:"Find actual old growth trees — PNW or Northern Cali. 2+ hours walking among things that are 500+ years old."},
  {id:50,tier:2,xp:140,emoji:"🌊",title:"Pacific Ocean at Sunrise",region:"west",desc:"Get to the Pacific before the sun's fully up. Go in — even your feet. Note the difference from the Atlantic."},
  {id:51,tier:2,xp:115,emoji:"🌁",title:"Find a Hidden Beach",region:"west",desc:"The West Coast has hundreds of secret beaches. Find one that isn't on the main tourist map."},
  {id:52,tier:2,xp:125,emoji:"🏔️",title:"Volcano or Crater Hike",region:"west",desc:"Crater Lake, Mt. St. Helens, Lassen. Hike something on or around an actual volcano. East Coast can't do this."},
  {id:53,tier:2,xp:120,emoji:"🌉",title:"Drive the Pacific Coast Highway",region:"west",desc:"Even one stretch. Take PCH instead of the freeway for an hour. Pull off somewhere. Watch the ocean from up high."},
  {id:56,tier:3,xp:250,emoji:"🌲",title:"Hike to a Waterfall",region:"west",desc:"Multnomah Falls, Franklin Falls, Twin Falls — pick one that requires an actual hike. Get wet."},
  {id:57,tier:3,xp:270,emoji:"🏔️",title:"Alpine Lake Day",region:"west",desc:"Hike to an alpine lake above 4,000ft. Swim in it if you can handle the cold."},
  {id:58,tier:3,xp:240,emoji:"🌊",title:"Surf or Die Trying",region:"west",desc:"Rent a board. Spend the whole day in the water. Getting up once counts. Ten times is legendary."},
  // Tier 4
  {id:37,tier:4,xp:450,emoji:"🗓️",title:"The 30-Day Chronicle",region:"all",desc:"Document your entire month. Every outing, every dumb moment. Compile it at the end. Preserve it."},
  {id:38,tier:4,xp:500,emoji:"🌊",title:"Weekend Shore Run",region:"nj",desc:"Plan and execute a real weekend trip — OBX, Wildwood, Cape May. Cheapest option. Sleep 6 in a one-bedroom."},
  {id:39,tier:4,xp:400,emoji:"🧭",title:"The Full Trail",region:"all",desc:"A trail that takes a full day. Starts before sunrise, ends after sunset. Do the whole thing."},
  {id:40,tier:4,xp:480,emoji:"🎬",title:"Film Something Real",region:"all",desc:"Shoot a short video. Actually edit it. Make something worth watching in 5 years."},
  {id:41,tier:4,xp:420,emoji:"🏙️",title:"3 Cities in 3 Days",region:"nj",desc:"NJ → NYC → Philly → one more. Three consecutive days, three cities. No hotels — figure it out."},
  {id:42,tier:4,xp:600,emoji:"🎓",title:"Actually Master Something",region:"all",desc:"Pick a real skill at the start of the month. Daily practice for 30 days. Film day 1 vs day 30."},
  {id:59,tier:4,xp:480,emoji:"🌾",title:"Cross-Iowa Drive",region:"iowa",desc:"Iowa is 322 miles wide. Drive the whole state east to west or west to east. Stop at whatever catches your eye."},
  {id:60,tier:4,xp:520,emoji:"🌲",title:"National Park Weekend",region:"west",desc:"Olympic, Rainier, Crater Lake, Redwood, Yosemite. Full weekend. Hike something significant."},
  {id:43,tier:4,xp:800,emoji:"👑",title:"THE FINAL STAND",region:"all",desc:"Complete any 10 quests before day 30. Then everyone writes their version of what this month was. That's the lore."},
];

const TIER_CFG = {
  1:{name:"Rookie",     color:"#4fc97a",bg:"rgba(79,201,122,0.1)", border:"rgba(79,201,122,0.3)", label:"free, no excuses"},
  2:{name:"Out There",  color:"#f5a623",bg:"rgba(245,166,35,0.1)", border:"rgba(245,166,35,0.3)", label:"gas money + effort"},
  3:{name:"Going For It",color:"#e8605a",bg:"rgba(232,96,90,0.1)",border:"rgba(232,96,90,0.3)", label:"full commitment"},
  4:{name:"Legend",     color:"#c589e8",bg:"rgba(197,137,232,0.1)",border:"rgba(197,137,232,0.3)",label:"month-defining"},
};

const LEVELS = [
  {level:1,title:"Just Woke Up",xp:0},{level:2,title:"Getting Outside",xp:100},
  {level:3,title:"Somewhat Feral",xp:280},{level:4,title:"Born to Run",xp:520},
  {level:5,title:"Story Machine",xp:800},{level:6,title:"Local Legend",xp:1150},
  {level:7,title:"Off the Map",xp:1550},{level:8,title:"Untouchable",xp:2050},
  {level:9,title:"Full Send",xp:2700},{level:10,title:"THE POGUES WIN 🏆",xp:3500},
];

const SECRET_CHALLENGE = {
  id:"secret",
  emoji:"🔥",
  title:"THE MIDNIGHT MISSION",
  unlockCost: 200,
  xpReward: 550,
  duration: 24 * 60 * 60 * 1000,
  desc:"From the moment you activate this, you have exactly 24 hours. You must: (1) Get to a body of water and swim in it regardless of weather or temperature. (2) Cook a full meal from scratch over an open fire or camp stove outside. (3) Sleep somewhere other than your own bed — a friend's place, your car, a tent, anything. (4) Watch either sunrise or sunset from a high point. All four. Documented. 24 hours. Go.",
  teaser:"⚠️ A hidden challenge lurks. It can only be unlocked after Day 15 — and costs XP to reveal. The reward is worth it.",
};

function getLevel(xp) {
  let cur=LEVELS[0], nxt=LEVELS[1];
  for (let i=LEVELS.length-1;i>=0;i--) {
    if (xp>=LEVELS[i].xp) { cur=LEVELS[i]; nxt=LEVELS[i+1]||null; break; }
  }
  return {cur,nxt};
}

function hashPin(pin) {
  let h=0;
  for (let i=0;i<pin.length;i++) { h=((h<<5)-h)+pin.charCodeAt(i); h|=0; }
  return h.toString(36);
}

function makeRoomKey(code) { return "sq4_room_"+code; }
function makeRoomCode() { return Math.random().toString(36).slice(2,8).toUpperCase(); }
function loadRoom(code) { try { const d=localStorage.getItem(makeRoomKey(code)); return d?JSON.parse(d):null; } catch(e) { return null; } }
function saveRoom(code,data) { try { localStorage.setItem(makeRoomKey(code),JSON.stringify({...data,_ts:Date.now()})); } catch(e) {} }

function makePlayer(name,colorIdx,pinHash,isAdmin) {
  return {
    id: Date.now()+"_"+Math.random().toString(36).slice(2,5),
    name, colorIdx, pinHash, isAdmin: !!isAdmin,
    xp:0, completed:[], notes:{}, proof:{},
    twoManHistory:{}, // partnerId -> count
    vetoUsed: false,
    // streak: array of completion timestamps in current 24h window
    streakWindow: [], // [{questId, ts}]
  };
}

// Given a player's streakWindow, return how many completions fall within the
// 24h window starting at the first entry. Also returns whether the NEXT
// completion (the one being added NOW) would be the 5th and earn the 1.25x.
function getStreakInfo(streakWindow) {
  const now = Date.now();
  if (!streakWindow || streakWindow.length === 0) return { count: 0, bonusNext: false, windowStart: null };
  const windowStart = streakWindow[0].ts;
  const windowEnd = windowStart + 24 * 60 * 60 * 1000;
  // Filter entries still within the 24h window
  const active = streakWindow.filter(e => e.ts >= windowStart && e.ts < windowEnd);
  const count = active.length;
  // The next completion (5th) earns the bonus
  const bonusNext = count === 4;
  return { count, bonusNext, windowStart, windowEnd, active };
}

function initState() {
  return {
    players:[], startDate:null, roomCode:null, voteKick:{},
    secretChallenge:{ unlocked:false, activatedAt:null, activatedBy:null, completions:{} },
    customQuests:[],
  };
}

// ─── Utilities ─────────────────────────────────────────────────────────────────
function XPBar({xp,color}) {
  const {cur,nxt}=getLevel(xp);
  const pct=nxt?Math.round(((xp-cur.xp)/(nxt.xp-cur.xp))*100):100;
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:3}}>
        <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:11,color,letterSpacing:2}}>LVL {cur.level} — {cur.title}</span>
        <span style={{fontFamily:"'Caveat',cursive",fontSize:12,color:"#666"}}>{xp} xp</span>
      </div>
      <div style={{height:6,background:"rgba(255,255,255,0.07)",borderRadius:99,overflow:"hidden"}}>
        <div style={{height:"100%",width:pct+"%",background:"linear-gradient(90deg,"+color+"77,"+color+")",
          borderRadius:99,transition:"width 0.9s cubic-bezier(0.34,1.56,0.64,1)",boxShadow:"0 0 8px "+color+"55"}}/>
      </div>
      {nxt && <div style={{fontFamily:"'Caveat',cursive",fontSize:10,color:"#333",marginTop:2,textAlign:"right"}}>{nxt.xp-xp} xp → "{nxt.title}"</div>}
    </div>
  );
}

function PinModal({title,subtitle,onSubmit,onCancel,color}) {
  const [pin,setPin]=useState("");
  const [err,setErr]=useState("");
  const ref=useRef(null);
  const c=color||"#4fc97a";
  useEffect(()=>{ ref.current&&ref.current.focus(); },[]);
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.95)",zIndex:9000,display:"flex",alignItems:"center",justifyContent:"center",padding:20,backdropFilter:"blur(12px)"}}>
      <div style={{background:"#111",border:"2px solid "+c+"44",borderRadius:20,padding:"24px 22px",maxWidth:340,width:"100%",textAlign:"center",boxShadow:"0 0 50px "+c+"18"}}>
        <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:20,color:"#f0ece4",marginBottom:8}}>{title}</div>
        <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#555",marginBottom:20,lineHeight:1.5}}>{subtitle}</div>
        <input ref={ref} type="password" inputMode="numeric"
          value={pin} onChange={e=>setPin(e.target.value.replace(/\D/g,"").slice(0,8))}
          onKeyDown={e=>{ if(e.key==="Enter"){ if(pin.length<4){setErr("at least 4 digits");return;} onSubmit(pin); }}}
          placeholder="● ● ● ●"
          style={{width:"100%",background:"rgba(255,255,255,0.06)",border:"1.5px solid "+c+"55",borderRadius:12,
            padding:"14px",color:"#eee",outline:"none",fontFamily:"'Bebas Neue',sans-serif",fontSize:26,
            letterSpacing:8,textAlign:"center",boxSizing:"border-box",marginBottom:8}}/>
        {err && <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#e8605a",marginBottom:8}}>{err}</div>}
        <div style={{display:"flex",gap:8,marginTop:4}}>
          <button onClick={()=>{ if(pin.length<4){setErr("at least 4 digits");return;} onSubmit(pin); }}
            style={{flex:1,background:"linear-gradient(135deg,"+c+","+c+"99)",border:"none",borderRadius:10,
              padding:"12px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#0a0a0a"}}>confirm</button>
          {onCancel && <button onClick={onCancel}
            style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:10,
              padding:"12px 16px",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:15,color:"#555"}}>cancel</button>}
        </div>
      </div>
    </div>
  );
}

// ─── Onboarding ────────────────────────────────────────────────────────────────
function Onboarding({state,onJoin,onJoinRoom,onGoToLogin}) {
  const [step,setStep]=useState("main");
  const [name,setName]=useState("");
  const [colorIdx,setColorIdx]=useState(()=>{ const used=state.players.map(p=>p.colorIdx); return COLORS.findIndex((_,i)=>!used.includes(i))??0; });
  const [roomInput,setRoomInput]=useState("");
  const [err,setErr]=useState("");
  const noPlayers=state.players.length===0;
  const usedColors=state.players.map(p=>p.colorIdx);

  return (
    <div style={{position:"fixed",inset:0,background:"#0c0c0c",zIndex:8000,display:"flex",alignItems:"center",justifyContent:"center",padding:20,
      backgroundImage:"radial-gradient(ellipse at 20% 20%,rgba(79,201,122,0.06) 0%,transparent 50%)"}}>
      <div style={{maxWidth:380,width:"100%"}}>
        <div style={{textAlign:"center",marginBottom:24}}>
          <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:"clamp(28px,8vw,48px)",
            background:"linear-gradient(135deg,#4fc97a,#38b8f0)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            filter:"drop-shadow(0 0 16px rgba(79,201,122,0.2))"}}>SIDE QUEST</div>
          <div style={{fontFamily:"'Caveat',cursive",fontSize:15,color:"#3a3a3a",marginTop:4}}>30 days. unlimited adventures. 🏄</div>
        </div>

        {step==="main" && (
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {state.players.length>0 && (
              <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:14,padding:"12px 16px",marginBottom:4}}>
                <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#3a3a3a",marginBottom:8}}>already in this session:</div>
                {state.players.map(p=>(
                  <div key={p.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                    <div style={{width:22,height:22,borderRadius:"50%",background:COLORS[p.colorIdx%COLORS.length],display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:11,color:"#0a0a0a",flexShrink:0}}>{p.name[0].toUpperCase()}</div>
                    <span style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#ccc"}}>{p.name}</span>
                    {p.isAdmin && <span style={{fontFamily:"'Caveat',cursive",fontSize:11,color:"#f5a623"}}>👑 admin</span>}
                  </div>
                ))}
              </div>
            )}
            <button onClick={()=>setStep("newplayer")} style={{background:"linear-gradient(135deg,#4fc97a,#2ea85a)",border:"none",borderRadius:12,padding:"14px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:17,color:"#0a0a0a",boxShadow:"0 4px 20px rgba(79,201,122,0.3)"}}>
              {noPlayers?"i'm first — let's go 🤙":"i'm new here"}
            </button>
            {state.players.length>0 && (
              <button onClick={onGoToLogin} style={{background:"rgba(255,255,255,0.04)",border:"1.5px solid rgba(255,255,255,0.11)",borderRadius:12,padding:"14px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:17,color:"#777"}}>
                🔑 log in as existing player
              </button>
            )}
            {!state.roomCode && (
              <button onClick={()=>setStep("joinroom")} style={{background:"rgba(255,255,255,0.03)",border:"1px dashed rgba(255,255,255,0.15)",borderRadius:12,padding:"12px",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:15,color:"#555"}}>
                🔗 join a room
              </button>
            )}
          </div>
        )}

        {step==="newplayer" && (
          <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:"20px"}}>
            <button onClick={()=>setStep("main")} style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.09)",borderRadius:8,padding:"5px 12px",cursor:"pointer",marginBottom:14,fontFamily:"'Caveat',cursive",fontSize:14,color:"#666"}}>← back</button>
            <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:18,color:"#f0ece4",marginBottom:14}}>{noPlayers?"you're first — you're the admin 👑":"new pogue"}</div>
            <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#555",marginBottom:6}}>your name:</div>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="what do the boys call you"
              style={{width:"100%",background:"rgba(255,255,255,0.05)",border:"1.5px solid rgba(255,255,255,0.12)",borderRadius:10,padding:"11px 14px",color:"#eee",outline:"none",fontFamily:"'Caveat',cursive",fontSize:18,boxSizing:"border-box",marginBottom:14}}/>
            <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#555",marginBottom:8}}>pick your color:</div>
            <div style={{display:"flex",gap:8,marginBottom:18}}>
              {COLORS.map((col,i)=>{
                const taken=usedColors.includes(i);
                return <div key={i} onClick={()=>!taken&&setColorIdx(i)} style={{width:32,height:32,borderRadius:"50%",background:col,border:colorIdx===i?"3px solid white":"3px solid transparent",cursor:taken?"not-allowed":"pointer",opacity:taken?0.2:1,boxShadow:colorIdx===i?"0 0 14px "+col+"88":"none",transition:"all 0.15s",flexShrink:0}}/>;
              })}
            </div>
            {err && <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#e8605a",marginBottom:8}}>{err}</div>}
            <button onClick={()=>{ if(!name.trim()){setErr("gotta have a name");return;} setErr(""); setStep("pinset"); }}
              style={{width:"100%",background:"linear-gradient(135deg,#4fc97a,#2ea85a)",border:"none",borderRadius:10,padding:"12px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#0a0a0a"}}>set PIN →</button>
          </div>
        )}

        {step==="pinset" && (
          <PinModal title="set your PIN" subtitle={"Remember this — you'll need it to mark quests and take actions. Min 4 digits."} color="#4fc97a"
            onSubmit={pin=>{ onJoin({name:name.trim(),colorIdx,pinHash:hashPin(pin),isAdmin:noPlayers}); setStep("main"); }}
            onCancel={()=>setStep("newplayer")}/>
        )}

        {step==="joinroom" && (
          <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:"20px"}}>
            <button onClick={()=>setStep("main")} style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.09)",borderRadius:8,padding:"5px 12px",cursor:"pointer",marginBottom:14,fontFamily:"'Caveat',cursive",fontSize:14,color:"#666"}}>← back</button>
            <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:18,color:"#f0ece4",marginBottom:14}}>enter room code</div>
            <input value={roomInput} onChange={e=>setRoomInput(e.target.value.toUpperCase().slice(0,6))} placeholder="XXXXXX" maxLength={6}
              style={{width:"100%",background:"rgba(255,255,255,0.05)",border:"1.5px solid rgba(255,255,255,0.14)",borderRadius:10,padding:"12px 16px",color:"#eee",outline:"none",fontFamily:"'Bebas Neue',sans-serif",fontSize:28,letterSpacing:9,textAlign:"center",boxSizing:"border-box",marginBottom:12}}/>
            <button onClick={()=>onJoinRoom(roomInput)} disabled={roomInput.length!==6}
              style={{width:"100%",background:"linear-gradient(135deg,#4fc97a,#2ea85a)",border:"none",borderRadius:10,padding:"12px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#0a0a0a",opacity:roomInput.length!==6?0.35:1}}>join room</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Login Screen ──────────────────────────────────────────────────────────────
function LoginScreen({players,onSelect,onBack}) {
  return (
    <div style={{position:"fixed",inset:0,background:"#0c0c0c",zIndex:8000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{maxWidth:360,width:"100%"}}>
        <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:22,color:"#f0ece4",textAlign:"center",marginBottom:20}}>who are you? 👀</div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {players.map(p=>{
            const col=COLORS[p.colorIdx%COLORS.length];
            return (
              <button key={p.id} onClick={()=>onSelect(p.id)}
                style={{display:"flex",alignItems:"center",gap:12,background:"rgba(255,255,255,0.04)",border:"1.5px solid "+col+"33",borderRadius:12,padding:"12px 16px",cursor:"pointer",transition:"all 0.15s"}}
                onMouseEnter={e=>{ e.currentTarget.style.background=col+"10"; e.currentTarget.style.borderColor=col+"66"; }}
                onMouseLeave={e=>{ e.currentTarget.style.background="rgba(255,255,255,0.04)"; e.currentTarget.style.borderColor=col+"33"; }}>
                <div style={{width:34,height:34,borderRadius:"50%",background:col,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:15,color:"#0a0a0a"}}>{p.name[0].toUpperCase()}</div>
                <div style={{textAlign:"left"}}>
                  <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:15,color:"#f0ece4"}}>{p.name}</div>
                  <div style={{fontFamily:"'Caveat',cursive",fontSize:12,color:"#444"}}>{p.xp} xp{p.isAdmin?" · 👑 admin":""}</div>
                </div>
              </button>
            );
          })}
          {onBack && <button onClick={onBack} style={{background:"transparent",border:"1px dashed rgba(255,255,255,0.1)",borderRadius:12,padding:"12px",cursor:"pointer",marginTop:4,fontFamily:"'Caveat',cursive",fontSize:15,color:"#444"}}>+ i'm a new pogue</button>}
        </div>
      </div>
    </div>
  );
}

// ─── Mode Select (Solo / Two-Man) ─────────────────────────────────────────────
function ModeSelect({quest,players,currentPlayer,onSelect,onClose}) {
  const col=COLORS[currentPlayer.colorIdx%COLORS.length];
  const partners=players.filter(p=>p.id!==currentPlayer.id);
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.93)",zIndex:5000,display:"flex",alignItems:"center",justifyContent:"center",padding:20,backdropFilter:"blur(10px)"}}>
      <div style={{background:"#111",border:"2px solid "+col+"44",borderRadius:20,padding:"22px 20px",maxWidth:420,width:"100%",boxShadow:"0 0 50px "+col+"18"}}>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,padding:"5px 12px",cursor:"pointer",marginBottom:14,fontFamily:"'Caveat',cursive",fontSize:14,color:"#777"}}>← back</button>
        <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:19,color:"#f0ece4",marginBottom:6}}>{quest.emoji} {quest.title}</div>
        <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#555",marginBottom:20}}>how are you doing this?</div>

        {/* Solo */}
        <button onClick={()=>onSelect("solo",null)}
          style={{width:"100%",background:"rgba(79,201,122,0.08)",border:"2px solid rgba(79,201,122,0.3)",borderRadius:14,padding:"16px",cursor:"pointer",marginBottom:10,textAlign:"left",transition:"all 0.15s"}}
          onMouseEnter={e=>{ e.currentTarget.style.background="rgba(79,201,122,0.15)"; }}
          onMouseLeave={e=>{ e.currentTarget.style.background="rgba(79,201,122,0.08)"; }}>
          <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#4fc97a",marginBottom:4}}>SOLO 🎯</div>
          <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#555",lineHeight:1.5}}>Just you. +{quest.xp} xp</div>
        </button>

        {/* Two-Man */}
        <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#3a3a3a",marginBottom:8}}>
          TWO MAN (+{Math.round(quest.xp*1.5)} xp each · 1.5× multiplier 🔥)
        </div>
        {partners.map(partner=>{
          const cnt=(currentPlayer.twoManHistory||{})[partner.id]||0;
          const maxed=cnt>=2;
          const pcol=COLORS[partner.colorIdx%COLORS.length];
          return (
            <button key={partner.id} onClick={()=>!maxed&&onSelect("twoMan",partner.id)} disabled={maxed}
              style={{width:"100%",display:"flex",alignItems:"center",gap:12,background:maxed?"rgba(255,255,255,0.02)":"rgba(245,166,35,0.08)",border:"2px solid "+(maxed?"rgba(255,255,255,0.05)":"rgba(245,166,35,0.3)"),borderRadius:12,padding:"12px 14px",cursor:maxed?"not-allowed":"pointer",marginBottom:8,opacity:maxed?0.4:1,transition:"all 0.15s"}}
              onMouseEnter={e=>{ if(!maxed)e.currentTarget.style.background="rgba(245,166,35,0.15)"; }}
              onMouseLeave={e=>{ if(!maxed)e.currentTarget.style.background="rgba(245,166,35,0.08)"; }}>
              <div style={{width:30,height:30,borderRadius:"50%",background:pcol,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:13,color:"#0a0a0a",flexShrink:0}}>{partner.name[0].toUpperCase()}</div>
              <div style={{textAlign:"left",flex:1}}>
                <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:14,color:maxed?"#444":"#f0ece4"}}>{partner.name}</div>
                <div style={{fontFamily:"'Caveat',cursive",fontSize:12,color:maxed?"#333":"#666"}}>{maxed?"maxed out (2/2 two-mans done)":"run "+cnt+"/2 two-mans together"}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Add Custom Quest (Admin) ──────────────────────────────────────────────────
function AddQuestModal({onSave,onClose}) {
  const [form,setForm]=useState({title:"",desc:"",emoji:"⭐",tier:1,xp:100,region:"all"});
  const [err,setErr]=useState("");
  function upd(k,v){setForm(f=>({...f,[k]:v}));}
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.93)",zIndex:5000,display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"16px 16px 60px",backdropFilter:"blur(10px)",overflowY:"auto"}}>
      <div style={{background:"#111",border:"2px solid rgba(197,137,232,0.3)",borderRadius:20,padding:"20px",maxWidth:480,width:"100%",marginTop:8,boxShadow:"0 0 50px rgba(197,137,232,0.1)"}}>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,padding:"5px 12px",cursor:"pointer",marginBottom:14,fontFamily:"'Caveat',cursive",fontSize:14,color:"#777"}}>← back</button>
        <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:20,color:"#c589e8",marginBottom:18}}>👑 Add Custom Quest</div>

        {[["Title","title","text",18,"what's the quest called"],["Emoji","emoji","text",4,"🎯"],["Description","desc","textarea",null,"describe what they need to do..."]].map(([label,key,type,max,ph])=>(
          <div key={key} style={{marginBottom:14}}>
            <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#555",marginBottom:5}}>{label}:</div>
            {type==="textarea"
              ? <textarea value={form[key]} onChange={e=>upd(key,e.target.value)} placeholder={ph} rows={3}
                  style={{width:"100%",background:"rgba(255,255,255,0.05)",border:"1.5px solid rgba(255,255,255,0.12)",borderRadius:10,padding:"10px 13px",color:"#eee",outline:"none",fontFamily:"'Nunito',sans-serif",fontSize:13,boxSizing:"border-box",resize:"vertical",lineHeight:1.6}}/>
              : <input value={form[key]} onChange={e=>upd(key,e.target.value)} placeholder={ph} maxLength={max||200}
                  style={{width:"100%",background:"rgba(255,255,255,0.05)",border:"1.5px solid rgba(255,255,255,0.12)",borderRadius:10,padding:"10px 13px",color:"#eee",outline:"none",fontFamily:"'Caveat',cursive",fontSize:17,boxSizing:"border-box"}}/>
            }
          </div>
        ))}

        <div style={{display:"flex",gap:12,marginBottom:14}}>
          <div style={{flex:1}}>
            <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#555",marginBottom:5}}>Tier:</div>
            <select value={form.tier} onChange={e=>upd("tier",+e.target.value)}
              style={{width:"100%",background:"rgba(255,255,255,0.05)",border:"1.5px solid rgba(255,255,255,0.12)",borderRadius:10,padding:"10px 12px",color:"#eee",outline:"none",fontFamily:"'Caveat',cursive",fontSize:15}}>
              <option value={1}>1 – Rookie</option><option value={2}>2 – Out There</option>
              <option value={3}>3 – Going For It</option><option value={4}>4 – Legend</option>
            </select>
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#555",marginBottom:5}}>XP:</div>
            <input type="number" value={form.xp} onChange={e=>upd("xp",+e.target.value)} min={10} max={900}
              style={{width:"100%",background:"rgba(255,255,255,0.05)",border:"1.5px solid rgba(255,255,255,0.12)",borderRadius:10,padding:"10px 12px",color:"#eee",outline:"none",fontFamily:"'Bebas Neue',sans-serif",fontSize:18,boxSizing:"border-box"}}/>
          </div>
        </div>

        <div style={{marginBottom:18}}>
          <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#555",marginBottom:5}}>Region:</div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {[["all","🌊 All"],["nj","NJ/NYC"],["iowa","Iowa"],["west","West Coast"]].map(([v,l])=>(
              <button key={v} onClick={()=>upd("region",v)}
                style={{padding:"5px 12px",background:form.region===v?"rgba(197,137,232,0.15)":"rgba(255,255,255,0.04)",border:"1px solid "+(form.region===v?"rgba(197,137,232,0.4)":"rgba(255,255,255,0.1)"),borderRadius:99,cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:13,color:form.region===v?"#c589e8":"#555"}}>{l}</button>
            ))}
          </div>
        </div>

        {err && <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#e8605a",marginBottom:8}}>{err}</div>}
        <button onClick={()=>{
          if(!form.title.trim()){setErr("need a title");return;}
          if(!form.desc.trim()){setErr("need a description");return;}
          onSave({...form,id:"custom_"+Date.now(),title:form.title.trim(),desc:form.desc.trim(),isCustom:true});
        }} style={{width:"100%",background:"linear-gradient(135deg,#c589e8,#8a44c0)",border:"none",borderRadius:12,padding:"13px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#0a0a0a"}}>add quest ✨</button>
      </div>
    </div>
  );
}

// ─── Proof Viewer ──────────────────────────────────────────────────────────────
function ProofViewer({src,onClose}) {
  const isVideo=src&&src.startsWith("data:video");
  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.97)",zIndex:9000,display:"flex",alignItems:"center",justifyContent:"center",padding:20,cursor:"pointer"}}>
      <div onClick={e=>e.stopPropagation()} style={{maxWidth:500,width:"100%",textAlign:"center"}}>
        {isVideo
          ? <video src={src} controls autoPlay style={{width:"100%",borderRadius:12,maxHeight:"70vh"}}/>
          : <img src={src} alt="proof" style={{width:"100%",borderRadius:12,maxHeight:"70vh",objectFit:"contain"}}/>}
        <button onClick={onClose} style={{marginTop:14,background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:8,padding:"8px 20px",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:15,color:"#888"}}>close</button>
      </div>
    </div>
  );
}

// ─── Quest Card ────────────────────────────────────────────────────────────────
function QuestCard({quest,players,onClick}) {
  const tc=TIER_CFG[quest.tier];
  const someDone=players.filter(p=>p.completed.includes(quest.id));
  const allDone=players.length>0&&someDone.length===players.length;
  return (
    <div onClick={onClick} style={{background:"rgba(255,255,255,0.03)",border:"1.5px solid "+(allDone?"rgba(255,255,255,0.05)":tc.border),borderRadius:14,padding:"12px 14px",cursor:"pointer",opacity:allDone?0.38:1,transition:"all 0.15s"}}
      onMouseEnter={e=>{ e.currentTarget.style.background="rgba(255,255,255,0.06)"; e.currentTarget.style.transform="translateY(-1px)"; }}
      onMouseLeave={e=>{ e.currentTarget.style.background="rgba(255,255,255,0.03)"; e.currentTarget.style.transform="translateY(0)"; }}>
      <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
        <div style={{fontSize:22,lineHeight:1,flexShrink:0,marginTop:2}}>{quest.emoji}</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:4,flexWrap:"wrap"}}>
            <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:9,letterSpacing:2,color:tc.color,background:tc.bg,border:"1px solid "+tc.border,padding:"1px 8px",borderRadius:99}}>{tc.name}</span>
            <span style={{fontFamily:"'Caveat',cursive",fontSize:12,color:"#f5a623",fontWeight:700}}>+{quest.xp} xp</span>
            {quest.region&&quest.region!=="all" && <span style={{fontFamily:"'Caveat',cursive",fontSize:10,color:"#3a3a3a",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.07)",padding:"1px 7px",borderRadius:99}}>{quest.region==="nj"?"📍 NJ/NYC":quest.region==="iowa"?"📍 Iowa":"📍 West"}</span>}
            {quest.isCustom && <span style={{fontFamily:"'Caveat',cursive",fontSize:10,color:"#c589e8",background:"rgba(197,137,232,0.1)",border:"1px solid rgba(197,137,232,0.3)",padding:"1px 7px",borderRadius:99}}>👑 custom</span>}
          </div>
          <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:13,color:"#f0ece4",marginBottom:4,lineHeight:1.3}}>{quest.title}</div>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:"#555",lineHeight:1.5}}>{quest.desc.length>90?quest.desc.slice(0,90)+"…":quest.desc}</div>
          {someDone.length>0 && (
            <div style={{display:"flex",gap:4,flexWrap:"wrap",marginTop:6}}>
              {someDone.map(p=>{
                const col=COLORS[p.colorIdx%COLORS.length];
                const entry=p.completionMeta&&p.completionMeta[quest.id];
                const isTwoMan=entry&&entry.mode==="twoMan";
                return <span key={p.id} style={{fontFamily:"'Caveat',cursive",fontSize:10,color:col,background:col+"18",border:"1px solid "+col+"44",borderRadius:99,padding:"1px 8px"}}>✓ {p.name} {isTwoMan?"🤜":"🎯"}{p.proof&&p.proof[quest.id]?" 📸":""}</span>;
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Quest Modal ───────────────────────────────────────────────────────────────
function QuestModal({quest,players,currentPlayer,isAdmin,onClose,onInitComplete,onAdminUndo,onNote,onProof}) {
  const tc=TIER_CFG[quest.tier];
  const [editingNote,setEditingNote]=useState(null);
  const [noteVal,setNoteVal]=useState("");
  const [proofSrc,setProofSrc]=useState(null);
  const [modeSelect,setModeSelect]=useState(false);
  const [pinFor,setPinFor]=useState(null);
  const [pendingAction,setPendingAction]=useState(null);
  const fileRef=useRef(null);
  const [uploadForId,setUploadForId]=useState(null);

  function tryComplete(playerId) {
    setModeSelect(true);
  }

  function handleModeChosen(mode,partnerId) {
    setModeSelect(false);
    setPendingAction({type:"complete",playerId:currentPlayer.id,mode,partnerId});
    setPinFor({label:"confirm: "+quest.title,color:COLORS[currentPlayer.colorIdx%COLORS.length]});
  }

  function handleUndoAttempt(playerId) {
    const isMe=currentPlayer&&currentPlayer.id===playerId;
    const col=isMe?COLORS[currentPlayer.colorIdx%COLORS.length]:"#f5a623";
    setPendingAction({type:isMe?"undo":"adminUndo",playerId});
    setPinFor({label:isMe?"undo: "+quest.title:"admin override",color:col});
  }

  function handlePinSubmit(pin) {
    const a=pendingAction;
    setPinFor(null);
    setPendingAction(null);
    if(!a)return;
    if(a.type==="complete") {
      if(!currentPlayer||hashPin(pin)!==currentPlayer.pinHash){alert("wrong PIN ❌");return;}
      onInitComplete(currentPlayer.id,quest.id,quest.xp,a.mode,a.partnerId);
    } else if(a.type==="undo") {
      const p=players.find(x=>x.id===a.playerId);
      if(!p||hashPin(pin)!==p.pinHash){alert("wrong PIN ❌");return;}
      onAdminUndo(a.playerId,quest.id,quest.xp);
    } else if(a.type==="adminUndo") {
      if(!currentPlayer||hashPin(pin)!==currentPlayer.pinHash){alert("wrong admin PIN ❌");return;}
      onAdminUndo(a.playerId,quest.id,quest.xp);
    }
  }

  function handleFileChange(e) {
    const file=e.target.files[0];
    if(!file)return;
    if(file.size>12*1024*1024){alert("file too big — keep it under 12MB");return;}
    const reader=new FileReader();
    reader.onload=ev=>{ onProof(uploadForId,quest.id,ev.target.result); setUploadForId(null); };
    reader.readAsDataURL(file);
    e.target.value="";
  }

  if(modeSelect) {
    return <ModeSelect quest={quest} players={players} currentPlayer={currentPlayer}
      onSelect={handleModeChosen} onClose={()=>setModeSelect(false)}/>;
  }

  return (
    <div>
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.93)",zIndex:4000,display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"12px 12px 60px",backdropFilter:"blur(10px)",overflowY:"auto"}}>
      <div style={{background:"#111",border:"2px solid "+tc.border,borderRadius:20,padding:"18px 18px 16px",maxWidth:500,width:"100%",marginTop:6,boxShadow:"0 0 50px "+tc.color+"18,0 30px 80px rgba(0,0,0,0.8)"}}>
        <button onClick={onClose} style={{display:"flex",alignItems:"center",gap:5,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,padding:"6px 13px",cursor:"pointer",marginBottom:14,fontFamily:"'Caveat',cursive",fontSize:15,color:"#777"}}
          onMouseEnter={e=>{ e.currentTarget.style.color="#ddd"; e.currentTarget.style.background="rgba(255,255,255,0.09)"; }}
          onMouseLeave={e=>{ e.currentTarget.style.color="#777"; e.currentTarget.style.background="rgba(255,255,255,0.05)"; }}>← back</button>

        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
          <span style={{fontSize:26}}>{quest.emoji}</span>
          <div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:10,letterSpacing:3,color:tc.color}}>{tc.name} · {tc.label}</div>
            <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#f5a623",fontWeight:700}}>+{quest.xp} xp (solo) · +{Math.round(quest.xp*1.5)} xp (two man 🔥)</div>
          </div>
        </div>

        <h2 style={{fontFamily:"'Permanent Marker',cursive",fontSize:20,color:"#f0ece4",marginBottom:10,lineHeight:1.25}}>{quest.title}</h2>
        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13.5,color:"#888",lineHeight:1.7,marginBottom:16,borderLeft:"3px solid "+tc.color+"55",paddingLeft:12}}>{quest.desc}</div>

        {players.map(p=>{
          const col=COLORS[p.colorIdx%COLORS.length];
          const done=p.completed.includes(quest.id);
          const proof=p.proof&&p.proof[quest.id];
          const isMe=currentPlayer&&currentPlayer.id===p.id;
          const meta=p.completionMeta&&p.completionMeta[quest.id];
          const isTwoMan=meta&&meta.mode==="twoMan";
          const partnerName=isTwoMan?players.find(x=>x.id===meta.partnerId)?.name:"";

          return (
            <div key={p.id} style={{background:"rgba(255,255,255,0.025)",border:"1px solid "+(done?col+"33":"rgba(255,255,255,0.06)"),borderRadius:12,padding:"11px",marginBottom:9}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                <div style={{width:26,height:26,borderRadius:"50%",background:col,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:12,color:"#0a0a0a",flexShrink:0}}>{p.name[0].toUpperCase()}</div>
                <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:13,color:"#f0ece4",flex:1}}>{p.name}</div>
                {done && <span style={{fontFamily:"'Caveat',cursive",fontSize:11,color:col}}>{isTwoMan?"🤜 two man w/ "+partnerName:"🎯 solo"}</span>}
                {done && !isMe && !isAdmin && <span style={{fontFamily:"'Caveat',cursive",fontSize:10,color:"#2a2a2a"}}>🔒</span>}
              </div>

              <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:7}}>
                {!done && isMe && (
                  <button onClick={()=>tryComplete(p.id)}
                    style={{flex:1,padding:"8px 10px",minWidth:100,background:col+"14",border:"1.5px solid "+col+"55",borderRadius:9,cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:14,color:col}}>
                    i did it 🤙
                  </button>
                )}
                {done && (isMe||(isAdmin&&!isMe)) && (
                  <button onClick={()=>handleUndoAttempt(p.id)}
                    style={{padding:"8px 12px",background:"rgba(232,96,90,0.08)",border:"1.5px solid rgba(232,96,90,0.3)",borderRadius:9,cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:13,color:"#e8605a"}}>
                    {isAdmin&&!isMe?"🔑 admin undo":"undo"}
                  </button>
                )}
                {done && isMe && (
                  <button onClick={()=>{ setUploadForId(p.id); fileRef.current&&fileRef.current.click(); }}
                    style={{flex:1,padding:"8px 10px",background:"rgba(245,166,35,0.08)",border:"1.5px solid rgba(245,166,35,0.3)",borderRadius:9,cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:13,color:"#f5a623"}}>
                    {proof?"📸 update proof":"📸 add proof"}
                  </button>
                )}
                {proof && (
                  <button onClick={()=>setProofSrc(proof)}
                    style={{padding:"8px 12px",background:"rgba(79,201,122,0.08)",border:"1.5px solid rgba(79,201,122,0.3)",borderRadius:9,cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:13,color:"#4fc97a"}}>
                    👁 view
                  </button>
                )}
              </div>

              {editingNote===p.id ? (
                <div>
                  <textarea autoFocus value={noteVal} onChange={e=>setNoteVal(e.target.value)} placeholder="what actually happened..."
                    style={{width:"100%",minHeight:60,background:"rgba(255,255,255,0.04)",border:"1.5px solid "+col+"55",borderRadius:9,padding:"8px 11px",color:"#ccc",fontFamily:"'Nunito',sans-serif",fontSize:13,resize:"vertical",outline:"none",boxSizing:"border-box",lineHeight:1.6}}/>
                  <div style={{display:"flex",gap:7,marginTop:5}}>
                    <button onClick={()=>{ onNote(p.id,quest.id,noteVal); setEditingNote(null); }} style={{background:col,color:"#0a0a0a",border:"none",borderRadius:7,padding:"5px 14px",cursor:"pointer",fontFamily:"'Bebas Neue',sans-serif",fontSize:12,letterSpacing:2}}>save</button>
                    <button onClick={()=>setEditingNote(null)} style={{background:"transparent",border:"1px solid rgba(255,255,255,0.1)",borderRadius:7,padding:"5px 10px",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:13,color:"#444"}}>nah</button>
                  </div>
                </div>
              ) : (
                <div onClick={()=>isMe&&(setEditingNote(p.id),setNoteVal(p.notes&&p.notes[quest.id]||""))}
                  style={{minHeight:28,padding:"6px 10px",background:"rgba(255,255,255,0.02)",border:"1.5px dashed rgba(255,255,255,0.06)",borderRadius:9,cursor:isMe?"pointer":"default",fontFamily:"'Caveat',cursive",fontStyle:"italic",fontSize:13,color:p.notes&&p.notes[quest.id]?"#999":"#222",lineHeight:1.5,transition:"background 0.13s"}}
                  onMouseEnter={e=>{ if(isMe)e.currentTarget.style.background="rgba(255,255,255,0.05)"; }}
                  onMouseLeave={e=>{ e.currentTarget.style.background="rgba(255,255,255,0.02)"; }}>
                  {(p.notes&&p.notes[quest.id])||(isMe?"tap to write what happened…":"no story yet")}
                </div>
              )}
            </div>
          );
        })}
        <input ref={fileRef} type="file" accept="image/*,video/*" style={{display:"none"}} onChange={handleFileChange}/>
      </div>
    </div>
    {pinFor && <PinModal title={pinFor.label} subtitle="enter your PIN to confirm" color={pinFor.color} onSubmit={handlePinSubmit} onCancel={()=>{setPinFor(null);setPendingAction(null);}}/>}
    {proofSrc && <ProofViewer src={proofSrc} onClose={()=>setProofSrc(null)}/>}
    </div>
  );
}

// ─── Secret Challenge Banner ───────────────────────────────────────────────────
function SecretChallengeBanner({state,currentPlayer,isAdmin,daysElapsed,onUnlock,onComplete}) {
  const sc=state.secretChallenge||{};
  const [showModal,setShowModal]=useState(false);
  const [pinMode,setPinMode]=useState(false);
  const [proofSrc,setProofSrc]=useState(null);
  const [uploadingProof,setUploadingProof]=useState(false);
  const fileRef=useRef(null);

  const canUnlock=daysElapsed>=15&&!sc.unlocked;
  const isActive=sc.unlocked&&sc.activatedAt;
  const timeLeft=isActive?Math.max(0,SECRET_CHALLENGE.duration-(Date.now()-sc.activatedAt)):0;
  const expired=isActive&&timeLeft===0;
  const myCompletion=sc.completions&&sc.completions[currentPlayer&&currentPlayer.id];
  const [tick,setTick]=useState(0);
  useEffect(()=>{ if(isActive&&!expired){ const t=setInterval(()=>setTick(x=>x+1),1000); return()=>clearInterval(t); }}, [isActive,expired]);

  const myXP=currentPlayer?state.players.find(p=>p.id===currentPlayer.id)?.xp||0:0;
  const canAfford=myXP>=SECRET_CHALLENGE.unlockCost;

  function fmt(ms) {
    const s=Math.floor(ms/1000); const m=Math.floor(s/60); const h=Math.floor(m/60);
    return h+"h "+((m%60)+"").padStart(2,"0")+"m "+((s%60)+"").padStart(2,"0")+"s";
  }

  function handleFileChange(e) {
    const file=e.target.files[0]; if(!file)return;
    const reader=new FileReader();
    reader.onload=ev=>{ onComplete(currentPlayer.id,ev.target.result); setUploadingProof(false); };
    reader.readAsDataURL(file); e.target.value="";
  }

  if(expired&&!Object.keys(sc.completions||{}).length) return (
    <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:14,padding:"14px 16px",marginBottom:16,textAlign:"center"}}>
      <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#3a3a3a"}}>💀 The Midnight Mission expired</div>
      <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#2a2a2a",marginTop:4}}>nobody pulled it off. next season.</div>
    </div>
  );

  if(!sc.unlocked && !canUnlock) return (
    <div style={{background:"rgba(0,0,0,0.4)",border:"1px dashed rgba(255,255,255,0.1)",borderRadius:14,padding:"14px 16px",marginBottom:16,textAlign:"center"}}>
      <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#2a2a2a",lineHeight:1.6}}>🔒 {SECRET_CHALLENGE.teaser}<br/><span style={{fontSize:12}}>unlocks after Day 15 — Day {daysElapsed} right now</span></div>
    </div>
  );

  return (
    <div style={{marginBottom:16}}>
      <div onClick={()=>setShowModal(true)}
        style={{background:"linear-gradient(135deg,rgba(232,96,90,0.08),rgba(197,137,232,0.08))",border:"2px solid rgba(232,96,90,0.3)",borderRadius:14,padding:"14px 16px",cursor:"pointer",transition:"all 0.15s"}}
        onMouseEnter={e=>{ e.currentTarget.style.borderColor="rgba(232,96,90,0.55)"; }}
        onMouseLeave={e=>{ e.currentTarget.style.borderColor="rgba(232,96,90,0.3)"; }}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
          <div>
            <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#e8605a",marginBottom:2}}>
              {"🔥 "+(sc.unlocked ? "THE MIDNIGHT MISSION" : "??? SECRET CHALLENGE")}
            </div>
            <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#666",lineHeight:1.4}}>
              {!sc.unlocked&&canUnlock ? ("Costs "+SECRET_CHALLENGE.unlockCost+" xp to unlock · Reward: +"+SECRET_CHALLENGE.xpReward+" xp — tap to reveal") :
               isActive&&!expired ? ("⏳ "+fmt(timeLeft)+" left") :
               isActive&&expired ? "💀 time's up" :
               sc.unlocked&&!isActive ? "ready to activate — 24h clock starts when you activate" : ""}
            </div>
          </div>
          {sc.unlocked&&!expired&&(
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,color:"#e8605a",flexShrink:0}}>
              {"+"+SECRET_CHALLENGE.xpReward}
            </div>
          )}
        </div>
        {isActive&&!expired&&(
          <div style={{marginTop:8,height:4,background:"rgba(255,255,255,0.07)",borderRadius:99,overflow:"hidden"}}>
            <div style={{height:"100%",width:((timeLeft/SECRET_CHALLENGE.duration)*100)+"%",background:"linear-gradient(90deg,#c589e8,#e8605a)",borderRadius:99,transition:"width 1s linear"}}/>
          </div>
        )}
      </div>

      {showModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.93)",zIndex:4000,display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"16px 16px 60px",backdropFilter:"blur(10px)",overflowY:"auto"}}>
          <div style={{background:"#111",border:"2px solid rgba(232,96,90,0.4)",borderRadius:20,padding:"22px 20px",maxWidth:480,width:"100%",marginTop:8,boxShadow:"0 0 60px rgba(232,96,90,0.1)"}}>
            <button onClick={()=>setShowModal(false)} style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,padding:"5px 12px",cursor:"pointer",marginBottom:14,fontFamily:"'Caveat',cursive",fontSize:14,color:"#777"}}>← back</button>
            <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:22,color:"#e8605a",marginBottom:10}}>🔥 THE MIDNIGHT MISSION</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,color:"#888",lineHeight:1.7,marginBottom:16,borderLeft:"3px solid rgba(232,96,90,0.5)",paddingLeft:12}}>{SECRET_CHALLENGE.desc}</div>
            <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#c589e8",marginBottom:16}}>
              {"Reward: "}
              <strong>{"+" + SECRET_CHALLENGE.xpReward + " xp"}</strong>
              {" — enough to pull you back into the race"}
            </div>

            {!sc.unlocked&&(
              <div>
                <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#555",marginBottom:12}}>
                  {"Unlocking costs "+SECRET_CHALLENGE.unlockCost+" xp from your total (you have "+myXP+" xp). The XP is spent whether you complete it or not."}
                </div>
                {canAfford
                  ? <button onClick={()=>setPinMode("unlock")} style={{width:"100%",background:"linear-gradient(135deg,#e8605a,#c0302a)",border:"none",borderRadius:12,padding:"13px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:17,color:"#fff",boxShadow:"0 4px 20px rgba(232,96,90,0.3)"}}>
                      {"🔓 spend "+SECRET_CHALLENGE.unlockCost+" xp — ACTIVATE"}
                    </button>
                  : <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#444",textAlign:"center",padding:"12px",background:"rgba(255,255,255,0.02)",borderRadius:10,border:"1px dashed rgba(255,255,255,0.08)"}}>
                      {"need "+SECRET_CHALLENGE.unlockCost+" xp to unlock — you have "+myXP}
                    </div>
                }
              </div>
            )}

            {sc.unlocked&&!isActive&&(
              <button onClick={()=>setPinMode("activate")} style={{width:"100%",background:"linear-gradient(135deg,#e8605a,#c589e8)",border:"none",borderRadius:12,padding:"13px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:17,color:"#fff",boxShadow:"0 4px 20px rgba(232,96,90,0.3)"}}>
                ⏱ START THE CLOCK — 24 hours begin now
              </button>
            )}

            {isActive&&!expired&&currentPlayer&&!myCompletion&&(
              <div>
                <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#888",marginBottom:10}}>Upload proof of all 4 tasks to claim your XP:</div>
                <button onClick={()=>{ setUploadingProof(true); fileRef.current&&fileRef.current.click(); }}
                  style={{width:"100%",background:"rgba(79,201,122,0.1)",border:"1.5px solid rgba(79,201,122,0.3)",borderRadius:12,padding:"12px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#4fc97a"}}>
                  {"📸 submit proof & claim +" + SECRET_CHALLENGE.xpReward + " xp"}
                </button>
              </div>
            )}

            {isActive&&!expired&&myCompletion&&(
              <div style={{textAlign:"center",padding:"12px",background:"rgba(79,201,122,0.08)",border:"1px solid rgba(79,201,122,0.3)",borderRadius:12}}>
                <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:18,color:"#4fc97a"}}>{"✓ COMPLETED — +" + SECRET_CHALLENGE.xpReward + " xp claimed!"}</div>
                {myCompletion!==true&&(
                  <button onClick={()=>setProofSrc(myCompletion)} style={{marginTop:8,background:"transparent",border:"1px solid rgba(79,201,122,0.3)",borderRadius:8,padding:"5px 14px",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:13,color:"#4fc97a"}}>👁 view proof</button>
                )}
              </div>
            )}

            {Object.entries(sc.completions||{}).filter(([id])=>id!==(currentPlayer&&currentPlayer.id)).map(([id,proof])=>{
              const p=state.players.find(x=>x.id===id);
              if(!p)return null;
              const col=COLORS[p.colorIdx%COLORS.length];
              return (
                <div key={id} style={{display:"flex",alignItems:"center",gap:8,marginTop:10,background:"rgba(79,201,122,0.05)",border:"1px solid rgba(79,201,122,0.2)",borderRadius:10,padding:"9px 12px"}}>
                  <div style={{width:24,height:24,borderRadius:"50%",background:col,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:11,color:"#0a0a0a",flexShrink:0}}>{p.name[0].toUpperCase()}</div>
                  <span style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#4fc97a",flex:1}}>{p.name+" completed it ✓"}</span>
                  {proof!==true&&(
                    <button onClick={()=>setProofSrc(proof)} style={{background:"transparent",border:"1px solid rgba(79,201,122,0.3)",borderRadius:7,padding:"3px 10px",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:12,color:"#4fc97a"}}>👁</button>
                  )}
                </div>
              );
            })}

            <input ref={fileRef} type="file" accept="image/*,video/*" style={{display:"none"}} onChange={handleFileChange}/>
          </div>
        </div>
      )}

      {pinMode==="unlock"&&(
        <PinModal title={"spend "+SECRET_CHALLENGE.unlockCost+" xp"} subtitle="this XP is gone whether you finish it or not. you sure?" color="#e8605a"
          onSubmit={pin=>{ if(!currentPlayer||hashPin(pin)!==currentPlayer.pinHash){alert("wrong PIN");setPinMode(null);return;} onUnlock("unlock"); setPinMode(null); setShowModal(false); }}
          onCancel={()=>setPinMode(null)}/>
      )}
      {pinMode==="activate"&&(
        <PinModal title="start the 24h clock" subtitle="once you hit confirm, the mission begins. 24 hours. go." color="#e8605a"
          onSubmit={pin=>{ if(!currentPlayer||hashPin(pin)!==currentPlayer.pinHash){alert("wrong PIN");setPinMode(null);return;} onUnlock("activate"); setPinMode(null); setShowModal(false); }}
          onCancel={()=>setPinMode(null)}/>
      )}
      {proofSrc&&(
        <ProofViewer src={proofSrc} onClose={()=>setProofSrc(null)}/>
      )}
    </div>
  );
}

// ─── Log Tab with History, Leaderboard, and Historical Slider ─────────────────
function LogTab({state,allQuests,daysElapsed,daysLeft}) {
  const [logView,setLogView]=useState("activity"); // activity | leaderboard | history
  const [historyDay,setHistoryDay]=useState(daysElapsed);
  const sorted=[...state.players].sort((a,b)=>b.xp-a.xp);

  // Build activity feed - all completions across all players, sorted by time
  const activityFeed = [];
  state.players.forEach(p => {
    const col = COLORS[p.colorIdx % COLORS.length];
    p.completed.forEach(questId => {
      const quest = allQuests.find(q => q.id === questId);
      if (!quest) return;
      const meta = p.completionMeta && p.completionMeta[questId];
      const completedAt = meta?.completedAt || (state.startDate ? new Date(state.startDate).getTime() : Date.now());
      const isTwoMan = meta?.mode === "twoMan";
      const partnerName = isTwoMan ? state.players.find(x => x.id === meta.partnerId)?.name : "";
      const earned = meta?.earnedXp || (isTwoMan ? Math.round(quest.xp * 1.5) : quest.xp);
      activityFeed.push({
        playerId: p.id,
        playerName: p.name,
        playerColor: col,
        quest,
        completedAt,
        isTwoMan,
        partnerName,
        earned,
        isStreakBonus: meta?.streakBonus,
        hasProof: p.proof && p.proof[questId],
        note: p.notes && p.notes[questId],
      });
    });
  });
  activityFeed.sort((a, b) => b.completedAt - a.completedAt);

  // Calculate historical leaderboard for a specific day
  function getLeaderboardAtDay(dayNum) {
    if (!state.startDate) return sorted;
    const seasonStart = new Date(state.startDate).getTime();
    const dayEndTs = seasonStart + (dayNum + 1) * 86400000; // end of day N
    
    const playersAtDay = state.players.map(p => {
      let xpAtDay = 0;
      p.completed.forEach(questId => {
        const meta = p.completionMeta && p.completionMeta[questId];
        const completedAt = meta?.completedAt || seasonStart;
        if (completedAt <= dayEndTs) {
          const quest = allQuests.find(q => q.id === questId);
          if (quest) {
            xpAtDay += meta?.earnedXp || quest.xp;
          }
        }
      });
      return { ...p, xpAtDay };
    });
    return playersAtDay.sort((a, b) => b.xpAtDay - a.xpAtDay);
  }

  const historicalLeaderboard = getLeaderboardAtDay(historyDay);

  // Format relative time
  function formatTimeAgo(ts) {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (mins < 1) return "just now";
    if (mins < 60) return mins + "m ago";
    if (hours < 24) return hours + "h ago";
    return days + "d ago";
  }

  return (
    <div style={{animation:"fadeUp 0.22s ease"}}>
      {/* Sub-tabs */}
      <div style={{display:"flex",gap:4,marginBottom:14}}>
        {[["activity","Activity"],["leaderboard","Leaderboard"],["history","Time Machine"]].map(([id,label])=>(
          <button key={id} onClick={()=>setLogView(id)} style={{flex:1,padding:"8px 4px",background:logView===id?"rgba(79,201,122,0.1)":"rgba(255,255,255,0.02)",border:"1.5px solid "+(logView===id?"rgba(79,201,122,0.3)":"rgba(255,255,255,0.05)"),borderRadius:8,cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:14,color:logView===id?"#4fc97a":"#3a3a3a",transition:"all 0.15s"}}>{label}</button>
        ))}
      </div>

      {/* ── ACTIVITY FEED ── */}
      {logView==="activity" && (
        <div>
          <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#f0ece4",textAlign:"center",marginBottom:12}}>What Everyone&apos;s Been Up To</div>
          {activityFeed.length === 0 ? (
            <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:13,padding:"30px 14px",textAlign:"center"}}>
              <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:15,color:"#2a2a2a"}}>no activity yet</div>
              <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#1a1a1a",marginTop:4}}>complete a quest to see it here</div>
            </div>
          ) : (
            <div style={{display:"grid",gap:8}}>
              {activityFeed.slice(0, 50).map((item, idx) => (
                <div key={idx} style={{background:"rgba(255,255,255,0.025)",border:"1.5px solid "+item.playerColor+"18",borderRadius:12,padding:"12px 14px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{width:28,height:28,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%,"+item.playerColor+","+item.playerColor+"44)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:12,color:"#0a0a0a",flexShrink:0}}>{item.playerName[0].toUpperCase()}</div>
                      <div>
                        <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:13,color:item.playerColor}}>{item.playerName}</div>
                        <div style={{fontFamily:"'Caveat',cursive",fontSize:11,color:"#3a3a3a"}}>{formatTimeAgo(item.completedAt)}</div>
                      </div>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:4,flexShrink:0}}>
                      {item.isStreakBonus&&<span style={{fontFamily:"'Caveat',cursive",fontSize:9,color:"#f5a623",background:"rgba(245,166,35,0.15)",border:"1px solid rgba(245,166,35,0.4)",borderRadius:99,padding:"1px 6px"}}>streak</span>}
                      {item.hasProof&&<span style={{fontFamily:"'Caveat',cursive",fontSize:9,color:"#4fc97a",background:"rgba(79,201,122,0.1)",border:"1px solid rgba(79,201,122,0.3)",borderRadius:99,padding:"1px 6px"}}>proof</span>}
                      <span style={{fontFamily:"'Caveat',cursive",fontSize:12,color:"#f5a623",fontWeight:700}}>+{item.earned}xp</span>
                    </div>
                  </div>
                  <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:12,color:"#f0ece4",marginBottom:2}}>{item.quest.emoji} {item.quest.title}</div>
                  {item.isTwoMan && <div style={{fontFamily:"'Caveat',cursive",fontSize:11,color:"#38b8f0"}}>with {item.partnerName}</div>}
                  {item.note && <div style={{fontFamily:"'Caveat',cursive",fontStyle:"italic",fontSize:12,color:"#555",lineHeight:1.4,borderLeft:"2px solid "+item.playerColor+"33",paddingLeft:8,marginTop:6}}>&quot;{item.note}&quot;</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── LEADERBOARD ── */}
      {logView==="leaderboard" && (
        <div>
          <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#f0ece4",textAlign:"center",marginBottom:12}}>Current Standings</div>
          <div style={{display:"grid",gap:6}}>
            {sorted.map((p, rank) => {
              const col = COLORS[p.colorIdx % COLORS.length];
              const {cur} = getLevel(p.xp);
              const completedCount = p.completed.length;
              const isFirst = rank === 0 && p.xp > 0;
              return (
                <div key={p.id} style={{background:isFirst?"rgba(255,255,255,0.06)":"rgba(255,255,255,0.025)",border:"2px solid "+(isFirst?col+"55":"rgba(255,255,255,0.06)"),borderRadius:14,padding:"14px 16px",display:"flex",alignItems:"center",gap:12,transition:"all 0.3s"}}>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,color:isFirst?col:"#2a2a2a",width:32,textAlign:"center",flexShrink:0}}>{rank===0&&p.xp>0?"":rank+1}</div>
                  {isFirst && <div style={{fontSize:24,flexShrink:0}}>👑</div>}
                  <div style={{width:40,height:40,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%,"+col+","+col+"44)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:17,color:"#0a0a0a",boxShadow:isFirst?"0 0 15px "+col+"44":"none",flexShrink:0}}>{p.name[0].toUpperCase()}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:15,color:isFirst?col:"#f0ece4"}}>{p.name}</div>
                    <div style={{fontFamily:"'Caveat',cursive",fontSize:12,color:"#3a3a3a"}}>Lvl {cur.level} - {cur.title}</div>
                    <div style={{fontFamily:"'Caveat',cursive",fontSize:11,color:"#2a2a2a"}}>{completedCount} quest{completedCount!==1?"s":""} completed</div>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0}}>
                    <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:26,color:col,lineHeight:1}}>{p.xp}</div>
                    <div style={{fontFamily:"'Caveat',cursive",fontSize:10,color:"#2a2a2a"}}>xp</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:13,padding:"14px",textAlign:"center",marginTop:12}}>
            {state.players.every(p=>p.xp===0)
              ? <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:15,color:"#2a2a2a"}}>nobody&apos;s done anything yet</div>
              : sorted[0].xp===sorted[1]?.xp
              ? <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:17,color:"#f5a623"}}>it&apos;s a tie. war.</div>
              : <div>
                  <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:19,color:COLORS[sorted[0].colorIdx%COLORS.length]}}>{sorted[0].name} is winning</div>
                  <div style={{fontFamily:"'Caveat',cursive",color:"#3a3a3a",fontSize:13,marginTop:4}}>by {sorted[0].xp-(sorted[1]?.xp||0)} xp - {daysLeft} days left</div>
                </div>}
          </div>
        </div>
      )}

      {/* ── HISTORICAL TIME MACHINE ── */}
      {logView==="history" && (
        <div>
          <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#f0ece4",textAlign:"center",marginBottom:6}}>Leaderboard Time Machine</div>
          <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#3a3a3a",textAlign:"center",marginBottom:16}}>see how the standings looked at the end of each day</div>
          
          {!state.startDate ? (
            <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:13,padding:"30px 14px",textAlign:"center"}}>
              <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:15,color:"#2a2a2a"}}>season hasn&apos;t started</div>
              <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#1a1a1a",marginTop:4}}>start the season to use the time machine</div>
            </div>
          ) : (
            <>
              {/* Day Slider */}
              <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:12,padding:"16px",marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                  <span style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#555"}}>Day 0</span>
                  <span style={{fontFamily:"'Permanent Marker',cursive",fontSize:18,color:"#4fc97a"}}>Day {historyDay}</span>
                  <span style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#555"}}>Day {Math.max(daysElapsed, 1)}</span>
                </div>
                <input 
                  type="range" 
                  min={0} 
                  max={Math.max(daysElapsed, 1)} 
                  value={historyDay}
                  onChange={e => setHistoryDay(parseInt(e.target.value))}
                  style={{width:"100%",accentColor:"#4fc97a",cursor:"pointer"}}
                />
                <div style={{fontFamily:"'Caveat',cursive",fontSize:12,color:"#2a2a2a",textAlign:"center",marginTop:6}}>
                  {historyDay === 0 ? "Start of season" : historyDay === daysElapsed ? "Current standings" : `End of day ${historyDay}`}
                </div>
              </div>

              {/* Historical Leaderboard */}
              <div style={{display:"grid",gap:6}}>
                {historicalLeaderboard.map((p, rank) => {
                  const col = COLORS[p.colorIdx % COLORS.length];
                  const xp = p.xpAtDay || 0;
                  const isFirst = rank === 0 && xp > 0;
                  return (
                    <div key={p.id} style={{background:isFirst?"rgba(255,255,255,0.05)":"rgba(255,255,255,0.02)",border:"1.5px solid "+(isFirst?col+"44":"rgba(255,255,255,0.05)"),borderRadius:12,padding:"12px 14px",display:"flex",alignItems:"center",gap:10,opacity:xp===0?0.5:1}}>
                      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,color:isFirst?col:"#2a2a2a",width:28,textAlign:"center",flexShrink:0}}>{rank===0&&xp>0?"":rank+1}</div>
                      {isFirst && <div style={{fontSize:18,flexShrink:0}}>👑</div>}
                      <div style={{width:32,height:32,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%,"+col+","+col+"44)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:14,color:"#0a0a0a",flexShrink:0}}>{p.name[0].toUpperCase()}</div>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:13,color:isFirst?col:"#ccc"}}>{p.name}</div>
                      </div>
                      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:xp>0?col:"#2a2a2a",flexShrink:0}}>{xp} <span style={{fontFamily:"'Caveat',cursive",fontSize:11,color:"#3a3a3a"}}>xp</span></div>
                    </div>
                  );
                })}
              </div>

              {/* Comparison with current */}
              {historyDay < daysElapsed && (
                <div style={{background:"rgba(56,184,240,0.05)",border:"1px solid rgba(56,184,240,0.2)",borderRadius:10,padding:"12px",marginTop:12,textAlign:"center"}}>
                  <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#38b8f0"}}>
                    {historicalLeaderboard[0]?.xpAtDay > 0 
                      ? `${historicalLeaderboard[0].name} was leading on Day ${historyDay}`
                      : `No one had scored yet on Day ${historyDay}`}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Inline room join (used inside room panel) ────────────────────────────────
function JoinRoomInline({onJoin}) {
  const [val,setVal]=useState("");
  return (
    <div style={{display:"flex",gap:8}}>
      <input value={val} onChange={e=>setVal(e.target.value.toUpperCase().slice(0,6))}
        placeholder="XXXXXX" maxLength={6}
        style={{flex:1,background:"rgba(255,255,255,0.05)",border:"1.5px solid rgba(255,255,255,0.14)",
          borderRadius:10,padding:"10px 12px",color:"#eee",outline:"none",
          fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:7,
          textAlign:"center",boxSizing:"border-box"}}/>
      <button onClick={()=>val.length===6&&onJoin(val)} disabled={val.length!==6}
        style={{background:"rgba(79,201,122,0.1)",border:"1px solid rgba(79,201,122,0.3)",
          borderRadius:10,padding:"10px 14px",cursor:"pointer",
          fontFamily:"'Permanent Marker',cursive",fontSize:14,color:"#4fc97a",
          opacity:val.length!==6?0.35:1}}>join</button>
    </div>
  );
}

// ─── Main App ──────────────────────────────────────────────────────────────────
export default function SideQuestApp() {
  const [state,setStateRaw]=useState(()=>{ try { const s=localStorage.getItem("sidequest_v5"); return s?JSON.parse(s):initState(); } catch(e) { return initState(); } });
  const [screen,setScreen]=useState("onboarding"); // onboarding | login | pinEntry | app
  const [currentPlayer,setCurrentPlayer]=useState(null);
  const [loginTarget,setLoginTarget]=useState(null);
  const [tab,setTab]=useState("quests");
  const [filterTier,setFilterTier]=useState(0);
  const [filterRegion,setFilterRegion]=useState("all");
  const [selected,setSelected]=useState(null);
  const [rolled,setRolled]=useState(null);
  const [rolling,setRolling]=useState(false);
const [showRoomPanel,setShowRoomPanel]=useState(false);
  const [showAddQuest,setShowAddQuest]=useState(false);
  const [editingName,setEditingName]=useState(false);
  const [newName,setNewName]=useState("");
  const [lastSyncTs,setLastSyncTs]=useState(null);
  const pollRef=useRef(null);

  const isAdmin=!!(currentPlayer&&state.players.find(p=>p.id===currentPlayer.id)?.isAdmin);
  const daysElapsed=state.startDate?Math.floor((Date.now()-new Date(state.startDate))/86400000):0;
  const daysLeft=Math.max(0,30-daysElapsed);

  function persist(s) { try { localStorage.setItem("sidequest_v5",JSON.stringify(s)); } catch(e) {} }
  function setState(fn) {
    setStateRaw(prev=>{
      const next=typeof fn==="function"?fn(prev):fn;
      persist(next);
      if(next.roomCode) saveRoom(next.roomCode,{players:next.players,startDate:next.startDate,voteKick:next.voteKick,secretChallenge:next.secretChallenge,customQuests:next.customQuests});
      return next;
    });
  }

  // Keep currentPlayer fresh
  useEffect(()=>{ if(currentPlayer){ const f=state.players.find(p=>p.id===currentPlayer.id); if(f)setCurrentPlayer(f); }}, [state.players]);

  // Room poll
  useEffect(()=>{
    if(!state.roomCode)return;
    function poll() {
      const remote=loadRoom(state.roomCode);
      if(!remote||!remote._ts||remote._ts===lastSyncTs)return;
      setLastSyncTs(remote._ts);
      setStateRaw(prev=>{
        if(!remote.players)return prev;
        const merged=prev.players.map(lp=>{
          const rp=remote.players.find(p=>p.id===lp.id);
          if(!rp)return lp;
          const cs=new Set([...lp.completed,...(rp.completed||[])]);
          return {...lp,xp:Math.max(lp.xp,rp.xp||0),completed:[...cs],
            notes:{...(rp.notes||{}),...(lp.notes||{})},
            proof:{...(lp.proof||{}),...(rp.proof||{})},
            completionMeta:{...(rp.completionMeta||{}),...(lp.completionMeta||{})},
            twoManHistory:{...(rp.twoManHistory||{}),...(lp.twoManHistory||{})},
            isAdmin:rp.isAdmin||lp.isAdmin};
        });
        remote.players.forEach(rp=>{ if(!merged.find(p=>p.id===rp.id))merged.push(rp); });
        const next={...prev,players:merged,voteKick:remote.voteKick||prev.voteKick,
          secretChallenge:remote.secretChallenge||prev.secretChallenge,
          customQuests:remote.customQuests||prev.customQuests};
        persist(next); return next;
      });
    }
    pollRef.current=setInterval(poll,4000);
    return()=>clearInterval(pollRef.current);
  },[state.roomCode,lastSyncTs]);

  // Init screen
  useEffect(()=>{
    if(state.players.length===0) setScreen("onboarding");
    else if(!currentPlayer) setScreen(state.players.length>0?"login":"onboarding");
  },[]);

  function handleJoinNew(data) {
    const p=makePlayer(data.name,data.colorIdx,data.pinHash,data.isAdmin);
    setState(s=>({...s,players:[...s.players,p]}));
    setCurrentPlayer(p);
    setScreen("app");
  }

  function handleJoinRoom(code) {
    const remote=loadRoom(code);
    if(remote&&remote.players) {
      setState(s=>{
        const merged=[...remote.players];
        s.players.forEach(lp=>{ if(!merged.find(p=>p.id===lp.id))merged.push(lp); });
        return {...s,roomCode:code,players:merged,startDate:remote.startDate||s.startDate,
          voteKick:remote.voteKick||{},secretChallenge:remote.secretChallenge||s.secretChallenge,
          customQuests:remote.customQuests||s.customQuests};
      });
    } else {
      setState(s=>({...s,roomCode:code}));
    }
    setLastSyncTs(null);
    setScreen("login");
  }

  function handleComplete(playerId,questId,questXp,mode,partnerId) {
    const now = Date.now();
    setState(s=>{
      const updatedPlayers = s.players.map(p => {
        const isSelf = p.id === playerId;
        const isPartner = mode==="twoMan" && p.id === partnerId && !p.completed.includes(questId);
        if (!isSelf && !isPartner) return p;

        // ── Streak calculation for this player ──
        const rawWindow = p.streakWindow || [];
        // Prune entries outside the current window
        const windowStart = rawWindow.length > 0 ? rawWindow[0].ts : now;
        const windowEnd = windowStart + 24 * 60 * 60 * 1000;
        let activeWindow;
        if (now > windowEnd) {
          // Old window expired — start fresh
          activeWindow = [];
        } else {
          activeWindow = rawWindow.filter(e => e.ts >= windowStart && e.ts < windowEnd);
        }
        const streakCount = activeWindow.length; // completions so far in this window
        const isStreakBonus = streakCount === 4; // this completion is the 5th

        // ── XP calculation ──
        let multiplier = mode === "twoMan" ? 1.5 : 1.0;
        if (isStreakBonus) multiplier = multiplier * 1.25;
        const earned = Math.round(questXp * multiplier);

        // Update streak window
        const newWindow = [...activeWindow, {questId, ts: now}];

// Update metadata
        const completionMeta = {
          ...(p.completionMeta||{}),
          [questId]: {
            mode,
            partnerId: isSelf ? (partnerId||null) : playerId,
            earnedXp: earned,
            streakBonus: isStreakBonus,
            completedAt: now,
          }
        };
        const twoManHistory = mode==="twoMan" ? {
          ...(p.twoManHistory||{}),
          [isSelf ? partnerId : playerId]: ((p.twoManHistory||{})[isSelf ? partnerId : playerId]||0)+1
        } : (p.twoManHistory||{});

        return {
          ...p,
          completed: [...p.completed, questId],
          xp: p.xp + earned,
          completionMeta,
          twoManHistory,
          streakWindow: newWindow,
        };
      });
      return {...s, players: updatedPlayers};
    });
  }

  function handleAdminUndo(playerId,questId,questXp) {
    setState(s=>({...s,players:s.players.map(p=>{
      if(p.id!==playerId)return p;
      const meta=p.completionMeta&&p.completionMeta[questId];
      const earned=meta&&meta.mode==="twoMan"?Math.round(questXp*1.5):questXp;
      const completionMeta={...(p.completionMeta||{})};
      delete completionMeta[questId];
      return {...p,completed:p.completed.filter(i=>i!==questId),xp:Math.max(0,p.xp-earned),completionMeta};
    })}));
  }

  function handleNote(playerId,questId,note) {
    setState(s=>({...s,players:s.players.map(p=>p.id!==playerId?p:{...p,notes:{...(p.notes||{}),[questId]:note}})}));
  }

  function handleProof(playerId,questId,dataUrl) {
    setState(s=>({...s,players:s.players.map(p=>p.id!==playerId?p:{...p,proof:{...(p.proof||{}),[questId]:dataUrl}})}));
  }

  function handleSecretAction(action) {
    if(action==="unlock") {
      setState(s=>({...s,
        players:s.players.map(p=>p.id===currentPlayer.id?{...p,xp:Math.max(0,p.xp-SECRET_CHALLENGE.unlockCost)}:p),
        secretChallenge:{...s.secretChallenge,unlocked:true,unlockedBy:currentPlayer.id}}));
    } else if(action==="activate") {
      setState(s=>({...s,secretChallenge:{...s.secretChallenge,activatedAt:Date.now(),activatedBy:currentPlayer.id}}));
    }
  }

  function handleSecretComplete(playerId,proofDataUrl) {
    setState(s=>({...s,
      players:s.players.map(p=>p.id===playerId?{...p,xp:p.xp+SECRET_CHALLENGE.xpReward}:p),
      secretChallenge:{...s.secretChallenge,completions:{...(s.secretChallenge.completions||{}),[playerId]:proofDataUrl||true}}}));
  }

function handleAddCustomQuest(quest) {
    setState(s=>({...s,customQuests:[...(s.customQuests||[]),quest]}));
    setShowAddQuest(false);
  }

  function handleChangeName(newNameVal) {
    if(!newNameVal.trim()||!currentPlayer)return;
    setState(s=>({...s,players:s.players.map(p=>p.id===currentPlayer.id?{...p,name:newNameVal.trim()}:p)}));
    setEditingName(false);
    setNewName("");
  }

  function rollRandom() {
    setRolling(true);
    const allQ=[...BASE_QUESTS,...(state.customQuests||[])];
    const pool=allQ.filter(q=>(filterRegion==="all"||q.region==="all"||q.region===filterRegion)&&!state.players.every(p=>p.completed.includes(q.id)));
    setTimeout(()=>{ setRolled(pool.length?pool[Math.floor(Math.random()*pool.length)]:null); setRolling(false); },500);
  }

  const allQuests=[...BASE_QUESTS,...(state.customQuests||[])];
  const filtered=allQuests.filter(q=>{
    if(filterTier!==0&&q.tier!==filterTier)return false;
    if(filterRegion!=="all"&&q.region!=="all"&&q.region!==filterRegion)return false;
    return true;
  });
  const sorted=[...state.players].sort((a,b)=>b.xp-a.xp);

  // ── Screens ──
  if(screen==="onboarding") return (
    <div>
      <style>{`@import url('${FONTS}');*{box-sizing:border-box;margin:0;padding:0;}html,body{background:#0c0c0c;min-height:100vh;}`}</style>
      <Onboarding state={state} onJoin={handleJoinNew} onJoinRoom={handleJoinRoom} onGoToLogin={()=>setScreen("login")}/>
    </div>
  );

  if(screen==="login") return (
    <div>
      <style>{`@import url('${FONTS}');*{box-sizing:border-box;margin:0;padding:0;}html,body{background:#0c0c0c;min-height:100vh;}`}</style>
      <LoginScreen players={state.players} onBack={()=>setScreen("onboarding")}
        onSelect={id=>{ setLoginTarget(id); setScreen("pinEntry"); }}/>
    </div>
  );

  if(screen==="pinEntry") {
    const target=state.players.find(p=>p.id===loginTarget);
    return (
      <div>
        <style>{`@import url('${FONTS}');*{box-sizing:border-box;margin:0;padding:0;}html,body{background:#0c0c0c;min-height:100vh;}`}</style>
        <PinModal title={"hey "+target?.name+" 👋"} subtitle="enter your PIN to log in"
          color={COLORS[(target?.colorIdx||0)%COLORS.length]}
          onSubmit={pin=>{ if(!target||hashPin(pin)!==target.pinHash){alert("wrong PIN ❌");return;} setCurrentPlayer(target); setScreen("app"); }}
          onCancel={()=>setScreen("login")}/>
      </div>
    );
  }

  // ── Main App ──
  return (
    <div>
      <style>{`
        @import url('${FONTS}');
        *{box-sizing:border-box;margin:0;padding:0;}
        html,body{background:#0c0c0c;min-height:100vh;}
        ::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-track{background:#111;}::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:2px;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes pop{0%{transform:scale(0.85);opacity:0}60%{transform:scale(1.04)}100%{transform:scale(1);opacity:1}}
      `}</style>
      <div style={{minHeight:"100vh",background:"#0c0c0c",backgroundImage:"radial-gradient(ellipse at 10% 0%,rgba(79,201,122,0.05) 0%,transparent 50%)",color:"#eee",maxWidth:680,margin:"0 auto",padding:"0 13px 100px",animation:"fadeUp 0.35s ease"}}>

        {/* Header */}
        <div style={{textAlign:"center",padding:"22px 0 16px",borderBottom:"1px solid rgba(255,255,255,0.06)",marginBottom:14}}>
          <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:"clamp(24px,7vw,46px)",background:"linear-gradient(135deg,#4fc97a,#38b8f0)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",filter:"drop-shadow(0 0 16px rgba(79,201,122,0.2))"}}>SIDE QUEST</div>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:7,marginTop:10,flexWrap:"wrap"}}>
{currentPlayer && (
              <div style={{display:"flex",alignItems:"center",gap:6,background:COLORS[currentPlayer.colorIdx%COLORS.length]+"14",border:"1px solid "+COLORS[currentPlayer.colorIdx%COLORS.length]+"44",borderRadius:99,padding:"4px 12px"}}>
                <div style={{width:17,height:17,borderRadius:"50%",background:COLORS[currentPlayer.colorIdx%COLORS.length],display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:9,color:"#0a0a0a"}}>{currentPlayer.name[0].toUpperCase()}</div>
                <span onClick={()=>{setEditingName(true);setNewName(currentPlayer.name);}} style={{fontFamily:"'Caveat',cursive",fontSize:14,color:COLORS[currentPlayer.colorIdx%COLORS.length],cursor:"pointer"}} title="click to edit name">{currentPlayer.name}{isAdmin?" 👑":""}</span>
                <button onClick={()=>{ setCurrentPlayer(null); setScreen("login"); }} style={{background:"transparent",border:"none",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:11,color:"#3a3a3a",marginLeft:2}}>switch</button>
              </div>
            )}
            {!state.startDate&&currentPlayer
              ? <button onClick={()=>setState(s=>({...s,startDate:new Date().toISOString()}))} style={{background:"linear-gradient(135deg,#4fc97a,#2ea85a)",border:"none",borderRadius:10,padding:"6px 18px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:14,color:"#0a0a0a"}}>start season 🤙</button>
              : state.startDate&&<div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#4a4a4a",background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:99,padding:"4px 12px"}}>{daysLeft>0?"⏳ "+daysLeft+" days left":"🚨 season's over"}</div>}
            <button onClick={()=>setShowRoomPanel(true)} style={{background:state.roomCode?"rgba(79,201,122,0.1)":"rgba(255,255,255,0.04)",border:"1px solid "+(state.roomCode?"rgba(79,201,122,0.3)":"rgba(255,255,255,0.09)"),borderRadius:99,padding:"4px 13px",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:13,color:state.roomCode?"#4fc97a":"#4a4a4a"}}>
              {state.roomCode?"🌐 "+state.roomCode:"🌐 room"}
            </button>
          </div>
        </div>

        {/* Secret Challenge Banner */}
        {state.startDate && currentPlayer && (
          <SecretChallengeBanner state={state} currentPlayer={currentPlayer} isAdmin={isAdmin} daysElapsed={daysElapsed}
            onUnlock={handleSecretAction} onComplete={handleSecretComplete}/>
        )}

        {/* Players */}
        <div style={{marginBottom:14}}>
          <div style={{fontFamily:"'Caveat',cursive",fontSize:12,color:"#2a2a2a",marginBottom:7}}>the crew</div>
          <div style={{display:"grid",gap:6}}>
            {sorted.map((p,rank)=>{
              const col=COLORS[p.colorIdx%COLORS.length];
              const isLeader=rank===0&&p.xp>0;
              const isMe=currentPlayer&&currentPlayer.id===p.id;
              return (
                <div key={p.id} style={{background:isMe?"rgba(255,255,255,0.05)":"rgba(255,255,255,0.025)",border:"1.5px solid "+(isLeader?col+"44":isMe?"rgba(255,255,255,0.1)":"rgba(255,255,255,0.06)"),borderRadius:12,padding:"11px 13px",display:"flex",alignItems:"center",gap:10,transition:"all 0.3s"}}>
                  <div style={{width:34,height:34,borderRadius:"50%",flexShrink:0,background:"radial-gradient(circle at 35% 30%,"+col+","+col+"44)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:15,color:"#0a0a0a",boxShadow:"0 0 10px "+col+"33",position:"relative"}}>
                    {p.name[0].toUpperCase()}
                    {isLeader&&<div style={{position:"absolute",top:-8,left:"50%",transform:"translateX(-50%)",fontSize:10}}>👑</div>}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2,flexWrap:"wrap"}}>
                      <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:13,color:"#f0ece4"}}>{p.name}</div>
                      {p.isAdmin&&<span style={{fontFamily:"'Caveat',cursive",fontSize:10,color:"#f5a623"}}>admin</span>}
                      {isMe&&<span style={{fontFamily:"'Caveat',cursive",fontSize:10,color:"#555"}}>(you)</span>}
                      {(()=>{
                        const sw = p.streakWindow||[];
                        if(sw.length===0) return null;
                        const windowStart = sw[0].ts;
                        const windowEnd = windowStart + 86400000;
                        const now2 = Date.now();
                        if(now2 >= windowEnd) return null;
                        const active = sw.filter(e=>e.ts>=windowStart&&e.ts<windowEnd);
                        const cnt = active.length;
                        const hoursLeft = Math.max(0,Math.floor((windowEnd-now2)/3600000));
                        if(cnt===0) return null;
                        if(cnt===4) return <span style={{fontFamily:"'Caveat',cursive",fontSize:10,color:"#f5a623",background:"rgba(245,166,35,0.15)",border:"1px solid rgba(245,166,35,0.4)",borderRadius:99,padding:"1px 7px"}}>🔥 4/4 — next is 1.25×!</span>;
                        return <span style={{fontFamily:"'Caveat',cursive",fontSize:10,color:"#e8605a",background:"rgba(232,96,90,0.1)",border:"1px solid rgba(232,96,90,0.3)",borderRadius:99,padding:"1px 7px"}}>🔥 {cnt}/4 ({hoursLeft}h)</span>;
                      })()}
                    </div>
                    <XPBar xp={p.xp} color={col}/>
                  </div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:col,lineHeight:1,flexShrink:0}}>{p.xp}</div>
                </div>
              );
            })}
          </div>

          {/* Score bar */}
          <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.05)",borderRadius:10,padding:"10px 13px",marginTop:8}}>
            <div style={{display:"flex",height:5,borderRadius:99,overflow:"hidden",gap:1,marginBottom:6}}>
              {(()=>{ const total=state.players.reduce((s,x)=>s+(x.xp||0),0)||1; return state.players.map(p=>{ const col=COLORS[p.colorIdx%COLORS.length]; return <div key={p.id} style={{flex:Math.max(p.xp,0.5)/total,background:"linear-gradient(90deg,"+col+"66,"+col+")",transition:"flex 0.9s cubic-bezier(0.34,1.56,0.64,1)"}}/>; }); })()}
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {sorted.map(p=><span key={p.id} style={{fontFamily:"'Caveat',cursive",fontSize:11,color:COLORS[p.colorIdx%COLORS.length]}}>{p.name}: {p.xp}xp</span>)}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{display:"flex",gap:5,marginBottom:14}}>
          {[["quests","🗺 Quests"],["log","📓 Log"],["random","🎲 Random"]].map(([id,label])=>(
            <button key={id} onClick={()=>setTab(id)} style={{flex:1,padding:"9px 4px",background:tab===id?"rgba(255,255,255,0.08)":"rgba(255,255,255,0.02)",border:"1.5px solid "+(tab===id?"rgba(255,255,255,0.16)":"rgba(255,255,255,0.05)"),borderRadius:10,cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:15,color:tab===id?"#eee":"#3a3a3a",transition:"all 0.15s"}}>{label}</button>
          ))}
        </div>

        {/* ── QUESTS ── */}
        {tab==="quests" && (
          <div style={{animation:"fadeUp 0.22s ease"}}>
            <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:7}}>
              {[[0,"All"],[1,"Rookie 🟢"],[2,"Out There 🟡"],[3,"Going For It 🔴"],[4,"Legend 🟣"]].map(([t,label])=>(
                <button key={t} onClick={()=>setFilterTier(t)} style={{padding:"4px 11px",background:filterTier===t?(t===0?"rgba(255,255,255,0.09)":TIER_CFG[t]&&TIER_CFG[t].bg||"rgba(255,255,255,0.09)"):"transparent",border:"1px solid "+(filterTier===t?(t===0?"rgba(255,255,255,0.16)":(TIER_CFG[t]&&TIER_CFG[t].border||"rgba(255,255,255,0.16)")):"rgba(255,255,255,0.07)"),borderRadius:99,cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:12,color:filterTier===t?(t===0?"#ddd":(TIER_CFG[t]&&TIER_CFG[t].color||"#ddd")):"#3a3a3a",transition:"all 0.13s"}}>{label}</button>
              ))}
            </div>
            <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:10}}>
              {[["all","🌊 All"],["nj","NJ/NYC"],["iowa","Iowa"],["west","West Coast"]].map(([r,label])=>(
                <button key={r} onClick={()=>setFilterRegion(r)} style={{padding:"4px 11px",background:filterRegion===r?"rgba(56,184,240,0.1)":"transparent",border:"1px solid "+(filterRegion===r?"rgba(56,184,240,0.3)":"rgba(255,255,255,0.07)"),borderRadius:99,cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:12,color:filterRegion===r?"#38b8f0":"#3a3a3a",transition:"all 0.13s"}}>{label}</button>
              ))}
            </div>
            <div style={{display:"grid",gap:7}}>
              {filtered.map(q=><QuestCard key={q.id} quest={q} players={state.players} onClick={()=>setSelected(q)}/>)}
            </div>
            {isAdmin && (
              <button onClick={()=>setShowAddQuest(true)} style={{width:"100%",marginTop:14,background:"rgba(197,137,232,0.08)",border:"2px dashed rgba(197,137,232,0.3)",borderRadius:14,padding:"14px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#c589e8",transition:"all 0.15s"}}
                onMouseEnter={e=>{ e.currentTarget.style.background="rgba(197,137,232,0.14)"; }}
                onMouseLeave={e=>{ e.currentTarget.style.background="rgba(197,137,232,0.08)"; }}>
                👑 + add custom quest
              </button>
            )}
          </div>
        )}

{/* ── LOG ── */}
        {tab==="log" && (
          <LogTab state={state} allQuests={allQuests} daysElapsed={daysElapsed} daysLeft={daysLeft}/>
        )}

        {/* ── RANDOM ── */}
        {tab==="random" && (
          <div style={{animation:"fadeUp 0.22s ease",textAlign:"center"}}>
            <div style={{fontFamily:"'Caveat',cursive",fontSize:15,color:"#3a3a3a",lineHeight:1.7,marginBottom:18}}>can't decide? let fate cook.<br/>roll and commit. no takebacks.</div>
            <div style={{display:"flex",gap:4,justifyContent:"center",flexWrap:"wrap",marginBottom:18}}>
              {[["all","🌊 All"],["nj","NJ/NYC"],["iowa","Iowa"],["west","West Coast"]].map(([r,label])=>(
                <button key={r} onClick={()=>setFilterRegion(r)} style={{padding:"5px 12px",background:filterRegion===r?"rgba(56,184,240,0.1)":"transparent",border:"1px solid "+(filterRegion===r?"rgba(56,184,240,0.3)":"rgba(255,255,255,0.07)"),borderRadius:99,cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:13,color:filterRegion===r?"#38b8f0":"#3a3a3a"}}>{label}</button>
              ))}
            </div>
            <button onClick={rollRandom} disabled={rolling} style={{background:"rgba(255,255,255,0.03)",border:"2px dashed rgba(245,166,35,0.35)",borderRadius:16,padding:"17px 40px",fontFamily:"'Permanent Marker',cursive",fontSize:20,color:rolling?"#3a3a3a":"#f5a623",cursor:rolling?"not-allowed":"pointer",marginBottom:22,transition:"all 0.18s",display:"inline-flex",alignItems:"center",gap:10}}
              onMouseEnter={e=>{ if(!rolling){e.currentTarget.style.background="rgba(245,166,35,0.06)";e.currentTarget.style.transform="scale(1.03)";} }}
              onMouseLeave={e=>{ e.currentTarget.style.background="rgba(255,255,255,0.03)";e.currentTarget.style.transform="scale(1)"; }}>
              <span style={rolling?{animation:"spin 0.4s linear infinite",display:"inline-block"}:{}}>{rolling?"⏳":"🎲"}</span>
              {rolling?"rolling…":"roll it"}
            </button>
            {rolled&&!rolling&&(
              <div style={{animation:"pop 0.32s ease",textAlign:"left"}}>
                <div style={{background:"rgba(255,255,255,0.03)",border:"2px solid "+TIER_CFG[rolled.tier].border,borderRadius:16,padding:"18px",boxShadow:"0 0 34px "+TIER_CFG[rolled.tier].color+"14"}}>
                  <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:10}}>
                    <span style={{fontSize:24}}>{rolled.emoji}</span>
                    <div>
                      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:10,letterSpacing:2,color:TIER_CFG[rolled.tier].color}}>{TIER_CFG[rolled.tier].name}</div>
                      <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#f5a623",fontWeight:700}}>+{rolled.xp} xp solo · +{Math.round(rolled.xp*1.5)} xp two man 🔥</div>
                    </div>
                  </div>
                  <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:17,color:"#f0ece4",marginBottom:8,lineHeight:1.3}}>{rolled.title}</div>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:"#666",lineHeight:1.65,marginBottom:14}}>{rolled.desc}</div>
                  <button onClick={()=>setSelected(rolled)} style={{width:"100%",padding:"10px",background:TIER_CFG[rolled.tier].color+"14",border:"2px solid "+TIER_CFG[rolled.tier].border,borderRadius:10,cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:14,color:TIER_CFG[rolled.tier].color}}>accept the quest 🤝</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Room Panel */}
      {showRoomPanel && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.94)",zIndex:5000,display:"flex",alignItems:"center",justifyContent:"center",padding:20,backdropFilter:"blur(12px)"}}>
          <div style={{background:"#111",border:"2px solid rgba(79,201,122,0.3)",borderRadius:20,padding:"24px 22px",maxWidth:360,width:"100%",boxShadow:"0 0 60px rgba(79,201,122,0.08)",textAlign:"center"}}>
            <button onClick={()=>setShowRoomPanel(false)} style={{float:"left",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,padding:"5px 12px",cursor:"pointer",marginBottom:16,fontFamily:"'Caveat',cursive",fontSize:14,color:"#777"}}>← back</button>
            <div style={{clear:"both"}}/>
            {state.roomCode
              ? <div>
                  <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#444",marginBottom:8}}>your room code</div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:52,letterSpacing:10,color:"#4fc97a",textShadow:"0 0 28px rgba(79,201,122,0.4)",marginBottom:8}}>{state.roomCode}</div>
                  <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#3a3a3a",marginBottom:14}}>share this. each pogue opens the app, hits 🌐 room, and joins with this code.</div>
                  <button onClick={()=>navigator.clipboard&&navigator.clipboard.writeText(state.roomCode)} style={{background:"rgba(79,201,122,0.1)",border:"1px solid rgba(79,201,122,0.3)",borderRadius:10,padding:"8px 22px",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:15,color:"#4fc97a",marginBottom:16,display:"block",width:"100%"}}>📋 copy room code</button>
                  <div style={{borderTop:"1px solid rgba(255,255,255,0.06)",paddingTop:14,marginTop:4}}>
                    <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#333",marginBottom:10}}>want to start fresh?</div>
                    <button onClick={()=>{
                      if(window.confirm("Leave this room? Your player data stays, but you'll be disconnected from the group sync. You can create or join a new room anytime.")) {
                        setState(s=>({...s,roomCode:null,voteKick:{}}));
                        setShowRoomPanel(false);
                      }
                    }} style={{background:"rgba(232,96,90,0.08)",border:"1px solid rgba(232,96,90,0.25)",borderRadius:10,padding:"8px 20px",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:14,color:"#e8605a",width:"100%",marginBottom:8}}>
                      🚪 leave this room
                    </button>
                    <button onClick={()=>{
                      if(window.confirm("Leave this room and start your own? You'll create a new room with a fresh code. Your player progress stays with you.")) {
                        const newCode = makeRoomCode();
                        setState(s=>({...s,roomCode:newCode,voteKick:{}}));
                      }
                    }} style={{background:"rgba(56,184,240,0.08)",border:"1px solid rgba(56,184,240,0.25)",borderRadius:10,padding:"8px 20px",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:14,color:"#38b8f0",width:"100%"}}>
                      🚀 leave & start my own room
                    </button>
                  </div>
                </div>
              : <div>
                  <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:18,color:"#f0ece4",marginBottom:16}}>🌐 Sync With Your Crew</div>
                  <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#555",lineHeight:1.65,marginBottom:20}}>Create a room → share the 6-letter code → everyone joins on their phone and sees the same leaderboard live.</div>
                  <button onClick={()=>{ const code=makeRoomCode(); setState(s=>({...s,roomCode:code})); }} style={{background:"linear-gradient(135deg,#4fc97a,#2ea85a)",border:"none",borderRadius:12,padding:"14px 28px",cursor:"pointer",fontFamily:"'Permanent Marker',cursive",fontSize:16,color:"#0a0a0a",width:"100%",marginBottom:10}}>create a room ✨</button>
                  <div style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"#333",margin:"10px 0 8px"}}>or join an existing one:</div>
                  <JoinRoomInline onJoin={(code)=>{ handleJoinRoom(code); setShowRoomPanel(false); }}/>
                </div>
            }
          </div>
        </div>
      )}

      {selected && <QuestModal quest={selected} players={state.players} currentPlayer={currentPlayer} isAdmin={isAdmin}
        onClose={()=>setSelected(null)} onInitComplete={handleComplete} onAdminUndo={handleAdminUndo}
        onNote={handleNote} onProof={handleProof}/>}

{showAddQuest && <AddQuestModal onSave={handleAddCustomQuest} onClose={()=>setShowAddQuest(false)}/>}

      {/* Edit Name Modal */}
      {editingName && currentPlayer && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.95)",zIndex:9000,display:"flex",alignItems:"center",justifyContent:"center",padding:20,backdropFilter:"blur(12px)"}}>
          <div style={{background:"#111",border:"2px solid "+COLORS[currentPlayer.colorIdx%COLORS.length]+"44",borderRadius:20,padding:"24px 22px",maxWidth:340,width:"100%",textAlign:"center",boxShadow:"0 0 50px "+COLORS[currentPlayer.colorIdx%COLORS.length]+"18"}}>
            <div style={{fontFamily:"'Permanent Marker',cursive",fontSize:20,color:"#f0ece4",marginBottom:8}}>change your name</div>
            <div style={{fontFamily:"'Caveat',cursive",fontSize:14,color:"#555",marginBottom:20,lineHeight:1.5}}>what should we call you now?</div>
            <input
              autoFocus
              value={newName}
              onChange={e=>setNewName(e.target.value.slice(0,20))}
              onKeyDown={e=>{ if(e.key==="Enter"&&newName.trim()) handleChangeName(newName); }}
              placeholder="new name"
              maxLength={20}
              style={{width:"100%",background:"rgba(255,255,255,0.06)",border:"1.5px solid "+COLORS[currentPlayer.colorIdx%COLORS.length]+"55",borderRadius:12,
                padding:"14px",color:"#eee",outline:"none",fontFamily:"'Caveat',cursive",fontSize:20,
                textAlign:"center",boxSizing:"border-box",marginBottom:8}}/>
            <div style={{fontFamily:"'Caveat',cursive",fontSize:12,color:"#333",marginBottom:12}}>{newName.length}/20 characters</div>
            <div style={{display:"flex",gap:8,marginTop:4}}>
              <button onClick={()=>{ if(newName.trim()) handleChangeName(newName); }}
                disabled={!newName.trim()}
                style={{flex:1,background:newName.trim()?"linear-gradient(135deg,"+COLORS[currentPlayer.colorIdx%COLORS.length]+","+COLORS[currentPlayer.colorIdx%COLORS.length]+"99)":"rgba(255,255,255,0.05)",border:"none",borderRadius:10,
                  padding:"12px",cursor:newName.trim()?"pointer":"not-allowed",fontFamily:"'Permanent Marker',cursive",fontSize:16,color:newName.trim()?"#0a0a0a":"#444",opacity:newName.trim()?1:0.5}}>save</button>
              <button onClick={()=>{setEditingName(false);setNewName("");}}
                style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:10,
                  padding:"12px 16px",cursor:"pointer",fontFamily:"'Caveat',cursive",fontSize:15,color:"#555"}}>cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
