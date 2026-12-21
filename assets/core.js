/* Generated from the app by build_core.py. Do not edit by hand. */
const ST = {
  bind:  ["Becomes binding in your will", "b"],
  pet:   ["Binding only in your will — otherwise guidance", "g"],
  guide: ["Guidance only", "g"],
  online:["Needs your will + platform rules", "g"],
  sep:   ["Needs a living will (separate document)", "s"],
  poa:   ["Needs a health care power of attorney", "s"],
  letter:["Not legal — just for them", "g"],
};

const STEPS = [
  {id:"for", nav:"Who it’s for", q:"Who is this for?",
   h:"Just you, or you and a partner. You can change this any time.",
   w:"If you pick “me and my partner”, we keep one shared list for now. When you make it official, each of you gets your own will, because the law treats each person separately.",
   f:[{t:"choice", p:"for.mode", o:["Just me","Me and my partner"]}]},
  {id:"people", nav:"Your people", q:"Who are your people?",
   h:"Just names for now. We’ll use them in later questions so you never type them twice.",
   w:"Add the people you might want to look after things, receive something, or simply know your wishes. Family by blood, by marriage or by choice all count the same here.",
   f:[{t:"text", p:"people.me", l:"Your name", ph:"First and last name"},
      {t:"text", p:"people.partner", l:"Your partner, if you have one", ph:"Their name"},
      {t:"list", p:"people.kids", l:"Your kids", add:"Add a child", f:[{k:"name",ph:"Name"},{k:"age",ph:"Age"}]},
      {t:"list", p:"people.trusted", l:"People you trust", add:"Add someone", f:[{k:"name",ph:"Name"},{k:"rel",ph:"Who they are to you"}]}]},
  {id:"kids", nav:"Kids", q:"Who would raise your kids?",
   h:"If you couldn’t be there, who would you want? A first choice and a backup.",
   w:"For parents, this is the most important thing a will does. Without one, a court decides, often without knowing what you would have wanted.",
   st:["bind"],
   f:[{t:"choice", p:"kids.has", l:"Do you have kids?", o:["Yes","No kids"]},
      {t:"text", p:"kids.guardian", l:"First choice", ph:"Name", ppl:1, show:()=>!(get("kids.has")==="No kids")},
      {t:"text", p:"kids.backup", l:"Backup", ph:"Name", ppl:1, show:()=>!(get("kids.has")==="No kids")},
      {t:"choice", p:"kids.money", l:"Should money for them be set aside, with someone managing it until they’re older?", show:()=>!(get("kids.has")==="No kids"),
       o:["Yes, someone manages it for them","No, they get it straight away","Not sure yet"]},
      {t:"text", p:"kids.manager", l:"Who manages it?", ph:"Name", ppl:1, show:()=>!(get("kids.has")==="No kids") && get("kids.money")==="Yes, someone manages it for them"},
      {t:"text", p:"kids.age", l:"Until what age?", ph:"e.g. 25", show:()=>!(get("kids.has")==="No kids") && get("kids.money")==="Yes, someone manages it for them"}]},
  {id:"charge", nav:"Person in charge", q:"Who should be in charge?",
   h:"Someone organised and fair, who’d wrap things up: pay the last bills and hand things out the way you asked.",
   w:"It’s a job, not a reward. Pick someone calm under pressure who lives somewhere practical. They can also be someone who receives things from you.",
   st:["bind"],
   f:[{t:"text", p:"charge.first", l:"First choice", ph:"Name", ppl:1},
      {t:"text", p:"charge.backup", l:"Backup", ph:"Name", ppl:1}]},
  {id:"gets", nav:"Who gets what", q:"Who gets what?",
   h:"Your money and things, split the way you want. Shares can be percentages or just “equal”.",
   w:"If you don’t say, the law decides based on family ties. That often leaves out partners you’re not married to, stepchildren, friends and chosen family.",
   st:["bind"],
   f:[{t:"list", p:"gets.rows", l:"People and shares", add:"Add a person", f:[{k:"who",ph:"Name",ppl:1},{k:"share",ph:"Share, e.g. 50% or equal"}]},
      {t:"text", p:"gets.rest", l:"Everything else goes to", ph:"Name, or “the people above, equally”", ppl:1},
      {t:"choice", p:"gets.gone", l:"If someone on your list dies before you, their share…",
       o:["Goes to their children","Is split among the others on my list","Not sure yet"]},
      {t:"text", p:"gets.gifts", l:"Any gift to a cause or charity?", ph:"e.g. 5% to the local animal shelter"}]},
  {id:"items", nav:"Special things", q:"Any special things?",
   h:"The ring, the tools, the photo album. The things that carry a story.",
   w:"Things you name here go to the person you choose. Anything you don’t name goes with “everything else”.",
   st:["bind"],
   f:[{t:"list", p:"items", l:"Things and who gets them", add:"Add a thing", f:[{k:"item",ph:"The thing"},{k:"who",ph:"Who gets it",ppl:1},{k:"why",ph:"Why (optional, just for them)",full:1}]}]},
  {id:"pets", nav:"Pets", q:"Who would take your pets?",
   h:"Someone who knows them, and a backup.",
   w:"Pets are treated as property by law, so your choice only counts if it’s in your will. Until then, it’s guidance your family can follow.",
   st:["pet"],
   f:[{t:"list", p:"pets.list", l:"Your pets", add:"Add a pet", f:[{k:"name",ph:"Pet’s name"},{k:"carer",ph:"Who takes them",ppl:1},{k:"backup",ph:"Backup",ppl:1}]},
      {t:"choice", p:"pets.money", l:"Leave money for their care?", o:["Yes","No","Not sure yet"]},
      {t:"text", p:"pets.amount", l:"About how much?", ph:"e.g. $2,000", show:()=>get("pets.money")==="Yes"}]},
  {id:"funeral", nav:"Body & funeral", q:"Your body, and the goodbye",
   h:"Write as much or as little as you like.",
   w:"These wishes are guidance for your family, not a legal order. Most families are grateful to have them.",
   st:["guide"],
   f:[{t:"choice", p:"funeral.body", l:"What should happen to your body?", o:["Burial","Cremation","Donate my body to science","No preference"]},
      {t:"text", p:"funeral.ashes", l:"Ashes or resting place", ph:"e.g. scattered at the beach in Byron"},
      {t:"area", p:"funeral.service", l:"The service, or no service", ph:"Small, outdoors, people laughing…"},
      {t:"text", p:"funeral.music", l:"Music", ph:"A song or two"},
      {t:"area", p:"funeral.dont", l:"What you don’t want", ph:"No black clothes, no long speeches…"}]},
  {id:"medical", nav:"Medical", q:"If you were very ill and couldn’t speak for yourself",
   h:"Two things: the care you’d want, and who speaks for you.",
   w:"These only count in separate signed documents: a living will, and a health care power of attorney. Writing them here helps you get ready and helps the people close to you understand.",
   st:["sep","poa"],
   f:[{t:"choice", p:"medical.machines", l:"If you won’t recover…", o:["Don’t keep me on machines","Do everything possible","Let my person decide","Not sure yet"]},
      {t:"text", p:"medical.speaker", l:"Who speaks for you", ph:"Name", ppl:1},
      {t:"text", p:"medical.backup", l:"Backup", ph:"Name", ppl:1},
      {t:"area", p:"medical.notes", l:"Anything else they should know", ph:"Faith, comfort, who should be there…"}]},
  {id:"online", nav:"Online accounts", q:"Your online life",
   h:"Email, photos, social accounts, subscriptions.",
   w:"Many platforms have their own tools, like a legacy contact. Your will and those settings work together. Never write passwords here.",
   st:["online"],
   f:[{t:"text", p:"online.who", l:"Who can handle your accounts", ph:"Name", ppl:1},
      {t:"choice", p:"online.what", l:"What should happen to them?", o:["Close them","Keep them up as a memorial","Let them decide"]},
      {t:"area", p:"online.notes", l:"Notes (no passwords)", ph:"Keep the photo library. Cancel the gym."}]},
  {id:"legacy", nav:"Legacy", q:"What do you want people to know?",
   h:"Practical things, letters, your story. This part is just for them.",
   w:"Nothing here is legal. It’s often the part people treasure most.",
   st:["letter"],
   f:[{t:"area", p:"legacy.know", l:"Things to know", ph:"Where the papers are, who to call first…"},
      {t:"list", p:"legacy.letters", l:"Letters", add:"Write a letter", f:[{k:"to",ph:"To",ppl:1},{k:"note",ph:"What you want to say",area:1,full:1}]},
      {t:"area", p:"legacy.story", l:"Your story", ph:"Where you came from, what mattered…"}]},
];


const pills = st => st ? `<div class="pills">${st.map(k => `<span class="pill ${ST[k][1]}">${ST[k][0]}</span>`).join("")}</div>` : "";
const filled = rows => (rows||[]).filter(r => Object.values(r).some(x => t(x)));
const SUM = {
  for: () => { const m = get("for.mode"); if(!m) return []; return [m === "Just me" ? "This list is just for you." : `This list is for you and ${t(get("people.partner")) || "your partner"}.`] },
  people: () => {
    const o = [], me = t(get("people.me")), pa = t(get("people.partner"));
    if(me) o.push(`You: ${me}.`);
    if(pa) o.push(`Your partner: ${pa}.`);
    const k = filled(get("people.kids")); if(k.length) o.push(`Your kids: ${k.map(x => t(x.name) + (t(x.age) ? ` (${t(x.age)})` : "")).join(", ")}.`);
    const tr = filled(get("people.trusted")); if(tr.length) o.push(`People you trust: ${tr.map(x => t(x.name) + (t(x.rel) ? ` (${t(x.rel)})` : "")).join(", ")}.`);
    return o;
  },
  kids: () => {
    if(get("kids.has")==="No kids") return ["No kids, so there’s nothing to decide here."];
    const o = [], g = t(get("kids.guardian")), b = t(get("kids.backup")), m = get("kids.money");
    if(g) o.push(`If you can’t raise your kids, ${g} will.`);
    if(b) o.push(`If ${g || "your first choice"} can’t, ${b} will.`);
    if(m === "Yes, someone manages it for them") o.push(`Money for them is looked after by ${t(get("kids.manager")) || "someone you trust"}${t(get("kids.age")) ? ` until they’re ${t(get("kids.age"))}` : ""}.`);
    else if(m === "No, they get it straight away") o.push("They receive their money directly.");
    return o;
  },
  charge: () => {
    const o = [], f = t(get("charge.first")), b = t(get("charge.backup"));
    if(f) o.push(`${f} is in charge of wrapping things up.`);
    if(b) o.push(`If they can’t, ${b} steps in.`);
    return o;
  },
  gets: () => {
    const o = [], r = filled(get("gets.rows")), rest = t(get("gets.rest")), g = get("gets.gone"), gi = t(get("gets.gifts"));
    if(r.length) o.push(`Your money and things go to ${r.map(x => t(x.who) + (t(x.share) ? ` (${t(x.share)})` : "")).join(", ")}.`);
    if(rest) o.push(`Anything else goes to ${rest}.`);
    if(g === "Goes to their children") o.push("If someone on your list dies before you, their share goes to their children.");
    if(g === "Is split among the others on my list") o.push("If someone on your list dies before you, their share is split among the others.");
    if(gi) o.push(`A gift to a cause: ${gi}.`);
    return o;
  },
  items: () => filled(get("items")).map(x => `${t(x.item) || "Something"} goes to ${t(x.who) || "someone not chosen yet"}.${t(x.why) ? ` “${t(x.why)}”` : ""}`),
  pets: () => {
    const o = filled(get("pets.list")).map(x => `${t(x.name) || "Your pet"} goes to ${t(x.carer) || "someone not chosen yet"}${t(x.backup) ? ` (backup: ${t(x.backup)})` : ""}.`);
    if(get("pets.money") === "Yes") o.push(`Money for their care${t(get("pets.amount")) ? `: ${t(get("pets.amount"))}` : ""}.`);
    return o;
  },
  funeral: () => {
    const o = [], b = get("funeral.body");
    if(b && b !== "No preference") o.push(`${b}.`);
    [["ashes","Resting place"],["service","The service"],["music","Music"],["dont","You don’t want"]].forEach(([k,l]) => { const v = t(get("funeral."+k)); if(v) o.push(`${l}: ${v}`) });
    return o;
  },
  medical: () => {
    const o = [], m = get("medical.machines"), s = t(get("medical.speaker")), b = t(get("medical.backup")), n = t(get("medical.notes"));
    if(m && m !== "Not sure yet") o.push(`If you won’t recover: ${m.toLowerCase()}.`);
    if(s) o.push(`${s} speaks for you${b ? `, with ${b} as backup` : ""}.`);
    if(n) o.push(n);
    return o;
  },
  online: () => {
    const o = [], w = t(get("online.who")), a = get("online.what"), n = t(get("online.notes"));
    if(w) o.push(`${w} handles your online accounts.`);
    if(a) o.push(`${a}.`);
    if(n) o.push(n);
    return o;
  },
  legacy: () => {
    const o = [], k = t(get("legacy.know")), l = filled(get("legacy.letters")), s = t(get("legacy.story"));
    if(k) o.push(`Things to know: ${k}`);
    if(l.length) o.push(`${l.length === 1 ? "A letter" : l.length + " letters"} for ${l.map(x => t(x.to) || "someone").join(", ")}.`);
    if(s) o.push("You’ve written your story.");
    return o;
  },
};
const done = id => SUM[id]().length > 0;


const SI = id => STEPS.findIndex(s => s.id === id);
const blank = (txt) => `<span class="blank">${esc(txt)}</span>`;
const nm = (v, txt, id) => t(v) ? `<b>${esc(t(v))}</b>` : blank(txt, id);
const andList = a => a.length < 2 ? a.join("") : a.slice(0,-1).join(", ") + " and " + a[a.length-1];
function willDoc(){
  const me = t(get("people.me")), kids = (get("people.kids")||[]).filter(k => t(k.name));
  const partner = t(get("people.partner"));
  const rows = (get("gets.rows")||[]).filter(r => t(r.who));
  const items = (get("items")||[]).filter(i => t(i.item));
  const pets = (get("pets.list")||[]).filter(x => t(x.name));
  const gone = get("gets.gone"), money = get("kids.money");
  let n = 0; const H = x => `<h4>${++n}. ${x}</h4>`;
  let w = `<h2>Last will and testament</h2><p class="of">of ${nm(me, "your full name", "people")}</p>`;
  w += H("This is my will") + `<p>I, ${nm(me, "your full name", "people")}, of ${blank("your address", "people")}, make this my will. I cancel any earlier wills and codicils I have made.</p>`;
  w += H("My family") + `<p>${partner ? `My partner is <b>${esc(partner)}</b>. ` : ""}${kids.length ? `My ${kids.length === 1 ? "child is" : "children are"} ${andList(kids.map(k => `<b>${esc(t(k.name))}</b>`))}.` : (partner ? "" : "I have no children named in this will.")}</p>`;
  w += H("Person in charge (executor)") + `<p>I appoint ${nm(get("charge.first"), "your first choice", "charge")} as the executor of my will. If they can’t or won’t act, I appoint ${nm(get("charge.backup"), "your backup", "charge")}.</p>`;
  if(!(get("kids.has")==="No kids") && (kids.length || t(get("kids.guardian")))){
    w += H("Guardian for my children") + `<p>If my children are under 18 when I die and no parent is able to care for them, I appoint ${nm(get("kids.guardian"), "your first choice", "kids")} as their guardian. If they can’t, I appoint ${nm(get("kids.backup"), "your backup", "kids")}.</p>`;
    if(money === "Yes, someone manages it for them") w += `<p>Anything a child of mine receives under this will is to be held for them by ${nm(get("kids.manager"), "who manages it", "kids")} until they turn ${nm(get("kids.age"), "an age", "kids")}, and used for their care, education and wellbeing until then.</p>`;
  }
  if(items.length){
    w += H("Special gifts") + `<ol>${items.map(i => `<li>I give my ${esc(t(i.item))} to ${nm(i.who, "who gets it", "items")}.</li>`).join("")}</ol>`;
  }
  if(t(get("gets.gifts"))) w += H("Gift to a cause") + `<p>I give ${esc(t(get("gets.gifts")))}.</p>`;
  if(pets.length){
    w += H("My pets") + `<ol>${pets.map(x => `<li>I give my pet <b>${esc(t(x.name))}</b> to ${nm(x.carer, "who takes them", "pets")}${t(x.backup) ? `, or if they can’t, to <b>${esc(t(x.backup))}</b>` : ""}.</li>`).join("")}</ol>`;
    if(get("pets.money") === "Yes") w += `<p>I give ${nm(get("pets.amount"), "an amount", "pets")} to whoever takes my pets, to help with their care.</p>`;
  }
  w += H("Everything else") + `<p>After my debts, funeral costs and the costs of carrying out this will are paid, I give everything else I own (my “residuary estate”) `;
  w += rows.length ? `to ${andList(rows.map(r => `<b>${esc(t(r.who))}</b>${t(r.share) ? ` (${esc(t(r.share))})` : ""}`))}${t(get("gets.rest")) ? `, and anything not covered by those shares to <b>${esc(t(get("gets.rest")))}</b>` : ""}.</p>`
                    : `to ${nm(get("gets.rest"), "who gets everything else", "gets")}.</p>`;
  w += `<p>If anyone named here dies before me, ${gone === "Goes to their children" ? "their share goes to their children, equally" : gone === "Is split among the others on my list" ? "their share is split among the others named, in the same proportions" : blank("what happens to their share", "gets")}.</p>`;
  if(t(get("online.who"))) w += H("Online accounts") + `<p>I authorise <b>${esc(t(get("online.who")))}</b> to access and manage my online accounts and digital files, as far as the law and each platform’s rules allow${get("online.what") ? `, and I would like ${({"Close them":"my accounts to be closed","Keep them up as a memorial":"my accounts to be kept as a memorial","Let them decide":"them to decide what is best"})[get("online.what")]}` : ""}.</p>`;
  w += H("Signed") + `<p>Signed by ${nm(me, "your name", "people")} as their will, in front of us, both present at the same time, who then signed as witnesses in front of them and each other.</p>
  <div class="sig"><div class="full">Your signature &nbsp;·&nbsp; date</div><div>Witness 1 signature, name, address</div><div>Witness 2 signature, name, address</div></div>`;
  return w;
}
