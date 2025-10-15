// script.js - generator logic
const usernameInput = document.getElementById('username');
const generatorSelect = document.getElementById('generator');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const copyBtn = document.getElementById('copyBtn');
const randomizeBtn = document.getElementById('randomizeBtn');
const jsonOutput = document.getElementById('jsonOutput');
const status = document.getElementById('status');

function rnd(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
function rndInt(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }

function genBase() {
  return {
    id: (usernameInput.value || 'user') + "_" + Date.now().toString(36).slice(-6),
    generated_at: new Date().toISOString()
  };
}

function generateFBI(name){
  const reasons = ["Doomscrolling at 2AM","Repeatedly watching conspiracy videos","Suspicious amount of cat facts","Overuse of duck emojis"];
  const levels = ["Low","Medium","High","Classified"];
  return {
    ...genBase(),
    subject_name: name || rnd(["shadowhunter","midnight_snacker","toast_master","user_"+rndInt(100,999)]),
    watchlist_level: rnd(levels),
    last_seen: rnd(["2:34 AM","3:12 PM","on subway","in a Discord server"]),
    threat_score: (Math.random()*10).toFixed(1) + "/10",
    reasons: [rnd(reasons), rnd(reasons)]
  };
}

function generatePersonality(name){
  const types = ["Creative Rebel","Chill Realist","Anxious Achiever","Eternal Optimist"];
  const elements = ["Fire","Water","Air","Ether"];
  const careers = ["Streetwear Designer","Indie Game Dev","Content Creator","Cafe Critic"];
  return {
    ...genBase(),
    display_name: name || rnd(["breezy", "nova", "echo"]),
    personality_type: rnd(types),
    element: rnd(elements),
    alignment: rnd(["Chaotic Good","Neutral","Lawful Mischief"]),
    ideal_career: rnd(careers),
    quirks: [rnd(["Talks to plants","Collects ticket stubs","Always late"])]
  };
}

function generateLove(name){
  const statuses = ["It’s complicated","Single and thriving","Casual flings","In a dramatic romance"];
  const languages = ["Memes","Quality time","Gifts","Sarcasm"];
  return {
    ...genBase(),
    name: name || rnd(["alex","sam","jordan"]),
    relationship_status: rnd(statuses),
    love_language: rnd(languages),
    next_crush_in_days: rndInt(1,60),
    most_likely_partner: rnd(["Libras with commitment issues","Someone who texts back slowly","A barista with tattoos"])
  };
}

function generateZombie(name){
  return {
    ...genBase(),
    name: name || rnd(["survivor_01","lonewolf"]),
    survival_rating: rndInt(0,100) + "%",
    weapon_of_choice: rnd(["Frying Pan","Baseball Bat","Crossbow","Cursed Selfie Stick"]),
    companions: [rnd(["Your dog","A mysterious old man","That one gamer with snacks"])],
    biggest_weakness: rnd(["Loud TikTok dances","Allergic to sunlight","Trust issues"])
  };
}

function generatePower(name){
  return {
    ...genBase(),
    identity: name || rnd(["mystery_person","stranger"]),
    superpower: rnd(["Invisibility only when no one looks","Speak fluent cat","Teleport... but only to IKEA"]),
    side_effect: rnd(["Smells like cheese","Forgets birthdays","Always small static shocks"]),
    archenemy: rnd(["The Postman","That one bird that follows you"])
  };
}

function generateSelected(){
  const name = usernameInput.value.trim();
  const sel = generatorSelect.value;
  let out;
  if(sel === 'fbi') out = generateFBI(name);
  else if(sel === 'personality') out = generatePersonality(name);
  else if(sel === 'love') out = generateLove(name);
  else if(sel === 'zombie') out = generateZombie(name);
  else if(sel === 'power') out = generatePower(name);
  else out = {error:"unknown generator"};
  return out;
}

function updateUI(obj){
  jsonOutput.textContent = JSON.stringify(obj, null, 2);
  downloadBtn.disabled = false;
  copyBtn.disabled = false;
  status.textContent = "Generated";
}

generateBtn.addEventListener('click', () => {
  const obj = generateSelected();
  updateUI(obj);
});

// download as .json
downloadBtn.addEventListener('click', () => {
  try {
    const blob = new Blob([jsonOutput.textContent], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const namePart = (usernameInput.value || 'result').replace(/\s+/g,'_').toLowerCase();
    a.download = `${namePart}_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    status.textContent = "Downloaded";
  } catch(e){ console.error(e); status.textContent = "Download failed"; }
});

// copy to clipboard
copyBtn.addEventListener('click', async () => {
  try{
    await navigator.clipboard.writeText(jsonOutput.textContent);
    status.textContent = "Copied to clipboard";
  }catch(e){
    console.error(e);
    status.textContent = "Copy failed";
  }
});

randomizeBtn.addEventListener('click', () => {
  // pick a random generator and auto fill a random emoji/name
  const options = ['fbi','personality','love','zombie','power'];
  generatorSelect.value = rnd(options);
  usernameInput.value = rnd(["✨star","🦊fox","mystery","user"+rndInt(1,999)]);
  const obj = generateSelected();
  updateUI(obj);
});

// initialize with a random output
document.addEventListener('DOMContentLoaded', () => {
  randomizeBtn.click();
});
