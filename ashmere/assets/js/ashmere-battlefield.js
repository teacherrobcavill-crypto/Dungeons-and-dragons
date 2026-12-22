var AshmereBattlefieldBundle=(function(H){"use strict";var Y0=Object.defineProperty;var j0=(H,mn,En)=>mn in H?Y0(H,mn,{enumerable:!0,configurable:!0,writable:!0,value:En}):H[mn]=En;var L=(H,mn,En)=>j0(H,typeof mn!="symbol"?mn+"":mn,En);const mn=["humanoid","mechanical","undead","magic","aquatic","elemental","beast","critter","flying","dragonkin","brass_automaton","harvest_born","hollowed_year","court_clockwork","glass_frozen","unnamed_echo","drag_wrought","wind_born","sky_beast","assessor_clerk","ledger_construct","chalk_echo"],En={humanoid:"Humanoid",mechanical:"Mechanical",undead:"Undead",magic:"Magic",aquatic:"Aquatic",elemental:"Elemental",beast:"Beast",critter:"Critter",flying:"Flying",dragonkin:"Dragonkin",brass_automaton:"Brass Automaton",harvest_born:"Harvest-Born",hollowed_year:"Hollowed Year",court_clockwork:"Court-Clockwork",glass_frozen:"Glass-Frozen",unnamed_echo:"Unnamed Echo",drag_wrought:"Drag-Wrought",wind_born:"Wind-Born",sky_beast:"Sky-Beast",assessor_clerk:"Assessor-Clerk",ledger_construct:"Ledger-Construct",chalk_echo:"Chalk-Echo"};class Yt extends Error{constructor(t,n,r){super(t);L(this,"url");L(this,"status");this.name="DataLoadError",this.url=n,this.status=r}}const Vo=/^[a-z0-9][a-z0-9-]*$/i;function Vn(i){return i!==null&&typeof i=="object"&&!Array.isArray(i)}function ou(i,e){if(!Vn(i))throw new Yt("core.json root must be a JSON object.",e);if(i.schemaVersion!==1)throw new Yt(`core.json unsupported schemaVersion: ${String(i.schemaVersion)} (expected 1).`,e);if(!Vn(i.weathers)||!Vn(i.statuses)||!Vn(i.abilities))throw new Yt("core.json is missing required weathers, statuses, or abilities tables.",e);return i}function lu(i,e,t){if(!Vn(i))throw new Yt(`${e}.json root must be a JSON object.`,t);if(i.schemaVersion!==1)throw new Yt(`${e}.json unsupported schemaVersion: ${String(i.schemaVersion)} (expected 1).`,t);if(i.bookId!==e)throw new Yt(`${e}.json bookId "${String(i.bookId)}" does not match requested "${e}".`,t);if(!Vn(i.arenas)||!Vn(i.units)||!Vn(i.encounters))throw new Yt(`${e}.json is missing required arenas, units, or encounters tables.`,t);return i}function cu(i){const e=i.indexOf(":");if(e<=0)return null;const t=i.slice(0,e).trim();return Vo.test(t)?t:null}function Wo(i,e){return{core:i,book:e,getUnit(t){const n=e.units[t];if(!n)throw new Error(`Unit "${t}" not found in book "${e.bookId}".`);return n},getAbility(t){const n=i.abilities[t];if(!n)throw new Error(`Ability "${t}" not found in core.json.`);return n},getStatus(t){const n=i.statuses[t];if(!n)throw new Error(`Status "${t}" not found in core.json.`);return n},getWeather(t){const n=i.weathers[t];if(!n)throw new Error(`Weather "${t}" not found in core.json.`);return n},getArena(t){const n=e.arenas[t];if(!n)throw new Error(`Arena "${t}" not found in book "${e.bookId}".`);return n},getEncounter(t){const n=e.encounters[t];if(!n)throw new Error(`Encounter "${t}" not found in book "${e.bookId}".`);return n},getTrinket(t){var n;return(n=e.trinkets)==null?void 0:n[t]},getLevelCap(){return typeof e.levelCap=="number"&&e.levelCap>=1?Math.floor(e.levelCap):25},getWeatherDisplayName(t){var n,r;return((n=e.weatherDisplayNames)==null?void 0:n[t])??((r=i.weathers[t])==null?void 0:r.name)??t},getFamilyDisplayName(t){var n;return((n=e.familyDisplayNames)==null?void 0:n[t])??En[t]}}}function Rs(i={}){const e=(i.baseUrl??"assets/data").replace(/\/+$/,"");let t=null;const n=new Map,r=new Map;function s(){const d=i.fetchImpl??globalThis.fetch;if(typeof d!="function")throw new Error("No fetch implementation available for AshmereBattlefield data loader.");return d}async function a(d){const h=s();let u;try{u=await h(d)}catch(p){const g=p instanceof Error?p.message:String(p);throw new Yt(`Network error fetching "${d}": ${g}`,d)}if(!u.ok)throw new Yt(`Failed to fetch "${d}": HTTP ${u.status} ${u.statusText}`.trim(),d,u.status);try{return await u.json()}catch(p){const g=p instanceof Error?p.message:String(p);throw new Yt(`Invalid JSON in "${d}": ${g}`,d)}}async function o(){if(!t){const d=`${e}/core.json`;t=a(d).then(h=>ou(h,d)).catch(h=>{throw t=null,h})}return t}async function l(d){const h=d.trim();if(!Vo.test(h))throw new Yt(`Invalid bookId "${d}".`,`${e}/${d}.json`);let u=n.get(h);if(!u){const p=`${e}/${h}.json`;u=a(p).then(g=>lu(g,h,p)).catch(g=>{throw n.delete(h),r.delete(h),g}),n.set(h,u)}return u}function c(d){const h=d.trim();let u=r.get(h);return u||(u=Promise.all([o(),l(h)]).then(([p,g])=>Wo(p,g)).catch(p=>{throw r.delete(h),p}),r.set(h,u)),u}return{loadCore:o,loadBook:l,loadContentPack:c,preload(d="ashmere"){return c(d)},clearCache(){t=null,n.clear(),r.clear()},getCachedBookIds(){return Array.from(n.keys())}}}const sr=Rs();function du(){return sr.loadCore()}function uu(i){return sr.loadBook(i)}function hu(i){return sr.loadContentPack(i)}function fu(i="ashmere"){return sr.preload(i)}function pu(){sr.clearCache()}const Mi=1,si=1,jt=30;function gn(i,e=jt){const t=Math.max(si,Math.min(jt,Math.floor(e)));return Math.max(si,Math.min(t,Math.floor(i)))}function ar(i){return i>=14?8:i>=13?7:i>=12?6:i>=11?5:i>=10?4:i>=9?3:i>=8?2:i>=7?1:0}function Cs(i){return 1+ar(i)*.1}function ai(i,e,t=1,n=1){const r=gn(e),s=t>0?t:1,a=n>0?n:1;return{maxHp:Math.round((100+i.hp*5*r*s)*a),power:Math.round(i.power*r*s),speed:Math.round(i.speed*r*s)}}function or(i,e=jt){const t=Math.max(si,Math.min(jt,Math.floor(e))),n=gn(i,t);return n>=t?0:100*n}function mu(i){const e=gn(i);let t=0;for(let n=1;n<e;n++)t+=or(n);return t}function Xo(i,e,t=jt){const n=Math.max(si,Math.min(jt,Math.floor(t))),r=gn(i.level,n),s=i.rank??1,a=i.hpMultiplier??1,o=ai(i.baseStats,r,s,a),l=Math.max(0,Math.floor(i.xp)),c=Math.max(0,Math.floor(e));let d=r,h=l+c;for(;d<n;){const p=or(d,n);if(h<p)break;h-=p,d+=1}d>=n&&(h=0);const u=ai(i.baseStats,d,s,a);return{unitId:i.unitId,xpGained:c,oldLevel:r,newLevel:d,oldXp:l,newXp:h,leveledUp:d>r,levelsGained:d-r,oldStats:o,newStats:u}}function $o(i,e,t=jt){if(i.length===0)return[];const n=Math.floor(Math.max(0,e)/i.length);return i.map(r=>Xo(r,n,t))}const lr="ASHMERE1:",Ft="ashmere:surveyor",qo=["ashmere:surveyor","ashmere:lantern-jack","ashmere:ash-wisp","ashmere:brine-hound","ashmere:sluice-crow"],gu={"ashmere:surveyor":{name:"The Surveyor",family:"humanoid",baseStats:{hp:8,power:8,speed:8},hpMultiplier:2},"ashmere:lantern-jack":{name:"Lantern-Jack",family:"mechanical",baseStats:{hp:9,power:9,speed:6},hpMultiplier:1},"ashmere:ash-wisp":{name:"Ash-Wisp",family:"magic",baseStats:{hp:7,power:9,speed:8},hpMultiplier:1},"ashmere:brine-hound":{name:"Brine-Hound",family:"aquatic",baseStats:{hp:9,power:8,speed:7},hpMultiplier:1},"ashmere:sluice-crow":{name:"Sluice-Crow",family:"flying",baseStats:{hp:6,power:8,speed:10},hpMultiplier:1}};function Yo(i,e){if(e&&e.book.units[i]){const t=e.getUnit(i);return{name:t.name,family:t.family,baseStats:t.baseStats,hpMultiplier:t.hpMultiplier??1}}return gu[i]??{name:i,family:"humanoid",baseStats:{hp:8,power:8,speed:8},hpMultiplier:1}}function Ei(i,e,t="ashmere"){const n=i.map(r=>{const s={unitId:r,level:1,xp:0,hp:0,rank:1};return s.hp=_n(s,e),s});return{schemaVersion:Mi,bookId:t,hardMode:!1,cameraMode:"gentle_pan",lastSquadIds:i.slice(0,3),unlockedTrinkets:[],compendium:n}}function Dr(i,e="ashmere"){return Ei(qo,i,e)}function jo(i,e="ashmere"){return Ei([Ft],i,e)}const Ko=7,Zo=[Ft,"ashmere:wyrmling"],Tn="tallymans-chalk-mark";function Jo(i){const e=Ei(Zo,i,"book2");for(const t of e.compendium)t.level=Ko,t.hp=_n(t,i);return tn(e,Tn),bn(e,Ft,Tn),e}const cr=13,Qo=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling","book2:wren-ashby","book2:gilt-hare"],dr="solstice-bell-charm";function Is(i){const e=Ei(Qo,i,"book3");for(const t of e.compendium)t.level=cr,t.hp=_n(t,i);return e.lastSquadIds=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling"],tn(e,Tn),tn(e,dr),bn(e,Ft,Tn),bn(e,"ashmere:nessa-kestrel",dr),e}const el=19,tl=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling","book2:wren-ashby","book3:seren-frostbell","book2:gilt-hare","book3:clockwork-songbird"],Ps="wardens-sounding-line";function nl(i){const e=Ei(tl,i,"book4");for(const t of e.compendium)t.level=el,t.hp=_n(t,i);return e.lastSquadIds=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling"],tn(e,Tn),tn(e,dr),tn(e,Ps),bn(e,Ft,Ps),bn(e,"ashmere:nessa-kestrel",Tn),e}const il=25,rl=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling","book2:wren-ashby","book3:seren-frostbell","book4:pell-halyard","book2:gilt-hare","book3:clockwork-songbird","book4:brass-gull"],Ls="collectors-ink-seal";function sl(i){const e=Ei(rl,i,"book5");for(const t of e.compendium)t.level=il,t.hp=_n(t,i);return e.lastSquadIds=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling"],tn(e,Tn),tn(e,Ls),bn(e,Ft,Ls),bn(e,"ashmere:nessa-kestrel",Tn),e}function al(i,e){i.bookId="book3",Array.isArray(i.compendium)||(i.compendium=[]);const t=[Ft,"ashmere:nessa-kestrel","book2:wren-ashby"];for(const n of t)i.compendium.some(r=>r.unitId===n)||Ds(i,n,e,{minLevel:cr});for(const n of i.compendium)n.level<cr&&(n.level=cr),n.hp=_n(n,e);return tn(i,dr),i}function ur(i,e,t="ashmere"){if(!i||typeof i!="object")return Dr(e,t);const n=i;if(!Array.isArray(n.compendium)||n.compendium.length===0){const r=Dr(e,typeof n.bookId=="string"?n.bookId:t);return typeof n.hardMode=="boolean"&&(r.hardMode=n.hardMode),(n.cameraMode==="gentle_pan"||n.cameraMode==="static")&&(r.cameraMode=n.cameraMode),r}return n.schemaVersion=Mi,n.bookId=typeof n.bookId=="string"&&n.bookId.length>0?n.bookId:t,n.hardMode=!!n.hardMode,n.cameraMode=n.cameraMode==="static"?"static":"gentle_pan",n.lastSquadIds=Array.isArray(n.lastSquadIds)?n.lastSquadIds.filter(r=>typeof r=="string"):n.compendium.slice(0,3).map(r=>r.unitId),n.unlockedTrinkets=Array.isArray(n.unlockedTrinkets)?n.unlockedTrinkets.filter(r=>typeof r=="string"):[],n}function _n(i,e){const t=Yo(i.unitId,e),n=gn(i.level),r=Math.max(i.rank??1,Cs(n));return ai(t.baseStats,n,r,t.hpMultiplier).maxHp}function ol(i,e){if(!(!i||!Array.isArray(i.compendium)))for(const t of i.compendium)t.hp=_n(t,e)}function ll(i){if(!i||!Array.isArray(i.compendium)||i.compendium.length===0)return 1;const e=i.compendium.map(n=>Math.max(1,Math.floor(n.level||1))).sort((n,r)=>n-r),t=Math.floor(e.length/2);return e.length%2===1?e[t]:Math.floor((e[t-1]+e[t])/2)}function Ds(i,e,t,n){if(!i||!e||(Array.isArray(i.compendium)||(i.compendium=[]),i.compendium.some(c=>c.unitId===e)))return!1;const r=(t==null?void 0:t.getLevelCap())??jt,s=(n==null?void 0:n.minLevel)??1,a=n!=null&&n.scaleToMedian?Math.max(s,ll(i)-1):s,o=gn(a,r),l={unitId:e,level:o,xp:0,hp:0,rank:1};return l.hp=_n(l,t),i.compendium.push(l),Array.isArray(i.lastSquadIds)||(i.lastSquadIds=[]),i.lastSquadIds.length<3&&!i.lastSquadIds.includes(e)&&i.lastSquadIds.push(e),!0}function Ur(i,e,t){const n=t.book.units[i];return n?!n.abilityPool||n.abilityPool.length===0?[...n.abilities]:n.abilityPool.filter(r=>r.unlockLevel<=e).map(r=>r.id):[]}function Us(i,e){const t=e.getUnit(i.unitId),n=new Set(Ur(i.unitId,i.level,e));return i.loadout&&i.loadout.length===3&&i.loadout.every(r=>n.has(r))&&new Set(i.loadout).size===3?[i.loadout[0],i.loadout[1],i.loadout[2]]:[...t.abilities]}function Ns(i,e){return i.includes(e)?null:[i[1],i[2],e]}function Nr(i,e,t,n){const r=i.compendium.find(a=>a.unitId===e);if(!r)return!1;const s=new Set(Ur(e,r.level,n));return t.length!==3||new Set(t).size!==3||!t.every(a=>s.has(a))?!1:(r.loadout=[t[0],t[1],t[2]],!0)}function cl(i,e,t,n){const r=i.compendium.find(a=>a.unitId===e);if(!r)return!1;const s=Ns(Us(r,n),t);return s?Nr(i,e,s,n):!1}function tn(i,e){return!i||!e||(Array.isArray(i.unlockedTrinkets)||(i.unlockedTrinkets=[]),i.unlockedTrinkets.includes(e))?!1:(i.unlockedTrinkets.push(e),!0)}function bn(i,e,t){const n=i.compendium.find(s=>s.unitId===e);if(!n)return{};if(!t)return n.trinketId=null,{};let r;for(const s of i.compendium)s.unitId!==e&&s.trinketId===t&&(s.trinketId=null,r=s.unitId);return n.trinketId=t,{movedFromUnitId:r}}function dl(i){if(!i||!i.hardMode||!Array.isArray(i.compendium))return 0;let e=0;for(const t of i.compendium)Math.floor(t.hp||0)<=0&&(e+=1);return e}function ks(i,e,t){const n=!!(t&&t.book.units[i.unitId]),r=n&&t?t.getUnit(i.unitId):null,s=r??Yo(i.unitId,t),a=(t==null?void 0:t.getLevelCap())??jt,o=gn(i.level,a),l=Math.max(i.rank??1,Cs(o)),c=ai(s.baseStats,o,l,s.hpMultiplier??1),d=e?Math.max(0,Math.min(c.maxHp,Math.floor(i.hp))):c.maxHp;return{unitId:r?r.id:i.unitId,name:s.name,family:s.family,familyDisplayName:t?t.getFamilyDisplayName(s.family):En[s.family],level:o,xp:Math.max(0,Math.floor(i.xp||0)),xpNext:or(o,a),maxHp:c.maxHp,hp:d,power:c.power,speed:c.speed,rank:l,masteryRank:ar(o),downed:!!(e&&d<=0),sprite:r==null?void 0:r.sprite,loadout:n&&t?Us(i,t):i.loadout,unlockedAbilities:n&&t?Ur(i.unitId,o,t):void 0,trinketId:i.trinketId??null}}function ul(i,e){return!i||!Array.isArray(i.compendium)?[]:i.compendium.map(t=>{const n=ks(t,!!i.hardMode,e);return{unitId:n.unitId,name:n.name,family:n.familyDisplayName,level:n.level,xp:n.xp,xpNext:n.xpNext,hp:n.hp,maxHp:n.maxHp,downed:n.downed,loadout:n.loadout,unlockedAbilities:n.unlockedAbilities,trinketId:n.trinketId}})}function hl(i,e){if(!i.hardMode||i.compendium.filter(r=>e.book.units[r.unitId]?r.hp>0:!1).length>0)return!1;const n=[];for(const r of i.lastSquadIds)n.length<3&&i.compendium.some(s=>s.unitId===r)&&!n.includes(r)&&n.push(r);for(const r of i.compendium){if(n.length>=3)break;n.includes(r.unitId)||n.push(r.unitId)}for(const r of i.compendium)n.includes(r.unitId)&&(r.hp=1);return n.length>0&&(i.lastSquadIds=[...n]),n.length>0}function fl(i,e){const t=[];for(const n of i.compendium){if(!e.book.units[n.unitId])continue;const r=ks(n,!!i.hardMode,e);t.push({unitId:r.unitId,name:r.name,family:r.family,level:r.level,xp:r.xp,maxHp:r.maxHp,hp:r.hp,power:r.power,speed:r.speed,rank:r.rank,sprite:r.sprite,loadout:r.loadout,unlockedAbilities:r.unlockedAbilities,trinketId:r.trinketId})}return t}function pl(i,e,t){const n=new Map(i.compendium.map(s=>[s.unitId,s])),r=[];for(const s of e.slice(0,3)){const a=n.get(s);if(!a||!t.book.units[s])continue;const o=ks(a,!!i.hardMode,t);r.push({unitId:o.unitId,level:o.level,xp:o.xp,hp:o.hp,rank:o.rank,loadout:o.loadout,trinketId:o.trinketId})}return r}function Fs(i,e,t,n){const r=new Map(i.compendium.map(a=>[a.unitId,a])),s=new Map(t.map(a=>[a.unitId,a]));i.lastSquadIds=e.player.units.map(a=>a.unitId);for(const a of e.player.units){const o=r.get(a.unitId);if(!o)continue;if(e.winner==="player"){const c=s.get(a.unitId);c&&(o.level=c.newLevel,o.xp=c.newXp)}const l=_n(o,n);i.hardMode?o.hp=Math.max(0,Math.min(l,Math.floor(a.hp))):o.hp=l}}function _u(i){if(typeof Buffer<"u")return Buffer.from(i,"utf8").toString("base64").replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");const e=new TextEncoder().encode(i);let t="";for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function bu(i){const e=i.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-i.length%4)%4);if(typeof Buffer<"u")return Buffer.from(e,"base64").toString("utf8");const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return new TextDecoder().decode(n)}function ml(i){const e=Bs(i),t=JSON.stringify(e);return`${lr}${_u(t)}`}function gl(i){if(typeof i!="string")throw new Error("Campaign code must be a string.");const e=i.trim();if(!e.startsWith(lr))throw new Error(`Invalid campaign code: expected "${lr}" prefix.`);const t=e.slice(lr.length);if(!t)throw new Error("Invalid campaign code: empty payload.");let n;try{const r=bu(t);n=JSON.parse(r)}catch{throw new Error("Invalid campaign code: could not decode JSON payload.")}return Bs(n)}function Bs(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Invalid campaign data: expected an object.");const e=i;if(e.schemaVersion!==Mi)throw new Error(`Unsupported campaign schemaVersion: expected ${Mi}, got ${String(e.schemaVersion)}.`);if(typeof e.bookId!="string"||e.bookId.trim().length===0)throw new Error("Invalid campaign data: bookId must be a non-empty string.");if(typeof e.hardMode!="boolean")throw new Error("Invalid campaign data: hardMode must be a boolean.");const t=e.cameraMode==="static"||e.cameraMode==="gentle_pan"?e.cameraMode:(()=>{throw new Error('Invalid campaign data: cameraMode must be "gentle_pan" or "static".')})();if(!Array.isArray(e.lastSquadIds)||!e.lastSquadIds.every(a=>typeof a=="string"))throw new Error("Invalid campaign data: lastSquadIds must be an array of strings.");if(!Array.isArray(e.compendium)||e.compendium.length===0)throw new Error("Invalid campaign data: compendium must be a non-empty array.");const n=new Set,r=e.compendium.map((a,o)=>{if(!a||typeof a!="object"||Array.isArray(a))throw new Error(`Invalid campaign data: compendium[${o}] must be an object.`);const l=a;if(typeof l.unitId!="string"||l.unitId.trim().length===0)throw new Error(`Invalid campaign data: compendium[${o}].unitId must be a non-empty string.`);if(n.has(l.unitId))throw new Error(`Invalid campaign data: duplicate unitId "${l.unitId}".`);if(n.add(l.unitId),typeof l.level!="number"||!Number.isInteger(l.level)||l.level<si||l.level>jt)throw new Error(`Invalid campaign data: compendium[${o}].level must be an integer between ${si} and ${jt}.`);if(typeof l.xp!="number"||!Number.isFinite(l.xp)||l.xp<0)throw new Error(`Invalid campaign data: compendium[${o}].xp must be a non-negative number.`);if(typeof l.hp!="number"||!Number.isFinite(l.hp)||l.hp<0)throw new Error(`Invalid campaign data: compendium[${o}].hp must be a non-negative number.`);if(l.rank!==void 0&&(typeof l.rank!="number"||!Number.isFinite(l.rank)||l.rank<=0))throw new Error(`Invalid campaign data: compendium[${o}].rank must be a positive number.`);const c={unitId:l.unitId,level:l.level,xp:Math.floor(l.xp),hp:Math.floor(l.hp),rank:l.rank??1};return Array.isArray(l.loadout)&&l.loadout.length===3&&l.loadout.every(d=>typeof d=="string")&&(c.loadout=[l.loadout[0],l.loadout[1],l.loadout[2]]),typeof l.trinketId=="string"&&l.trinketId.trim().length>0?c.trinketId=l.trinketId.trim():l.trinketId===null&&(c.trinketId=null),c}),s=Array.isArray(e.unlockedTrinkets)&&e.unlockedTrinkets.every(a=>typeof a=="string")?[...e.unlockedTrinkets]:[];return{schemaVersion:Mi,bookId:e.bookId.trim(),hardMode:e.hardMode,cameraMode:t,lastSquadIds:[...e.lastSquadIds],unlockedTrinkets:s,compendium:r}}function _l(i){let e=i>>>0;function t(){e=e+1831565813>>>0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}function n(o,l){if(l<=o)return o;const c=l-o+1;return o+Math.floor(t()*c)}function r(o){return o<=0?!1:o>=100?!0:t()*100<o}function s(o){if(o.length===0)throw new Error("Cannot pick from an empty array.");return o[Math.floor(t()*o.length)]}function a(){return e}return{next:t,int:n,chance:r,pick:s,getState:a}}const bl=1.5,xl=2/3,vl=1,Os={humanoid:{strongAgainst:"dragonkin",weakAgainst:"beast"},dragonkin:{strongAgainst:"magic",weakAgainst:"undead"},flying:{strongAgainst:"aquatic",weakAgainst:"dragonkin"},undead:{strongAgainst:"humanoid",weakAgainst:"aquatic"},critter:{strongAgainst:"undead",weakAgainst:"humanoid"},magic:{strongAgainst:"flying",weakAgainst:"mechanical"},elemental:{strongAgainst:"mechanical",weakAgainst:"critter"},beast:{strongAgainst:"critter",weakAgainst:"flying"},aquatic:{strongAgainst:"elemental",weakAgainst:"magic"},mechanical:{strongAgainst:"beast",weakAgainst:"elemental"},brass_automaton:{strongAgainst:"beast",weakAgainst:"elemental"},harvest_born:{strongAgainst:"mechanical",weakAgainst:"critter"},hollowed_year:{strongAgainst:"magic",weakAgainst:"dragonkin"},court_clockwork:{strongAgainst:"beast",weakAgainst:"elemental"},glass_frozen:{strongAgainst:"mechanical",weakAgainst:"dragonkin"},unnamed_echo:{strongAgainst:"humanoid",weakAgainst:"magic"},drag_wrought:{strongAgainst:"flying",weakAgainst:"mechanical"},wind_born:{strongAgainst:"humanoid",weakAgainst:"dragonkin"},sky_beast:{strongAgainst:"wind_born",weakAgainst:"brass_automaton"},assessor_clerk:{strongAgainst:"humanoid",weakAgainst:"critter"},ledger_construct:{strongAgainst:"beast",weakAgainst:"elemental"},chalk_echo:{strongAgainst:"magic",weakAgainst:"aquatic"}};function Ct(i,e){const t=Os[i];return t.strongAgainst===e?"strong":t.weakAgainst===e?"weak":"neutral"}function hr(i,e){const t=Ct(i,e);return t==="strong"?bl:t==="weak"?xl:vl}const fr={humanoid:"#d4a65a",mechanical:"#c7853a",undead:"#7eb89a",magic:"#a478e8",aquatic:"#4ca8c9",elemental:"#e86a3a",beast:"#c45a4a",critter:"#96a868",flying:"#88c2d8",dragonkin:"#d95b7a",brass_automaton:"#b8860b",harvest_born:"#cbb26a",hollowed_year:"#9aa3b5",court_clockwork:"#c8b27c",glass_frozen:"#8fd4ec",unnamed_echo:"#b8c4d4",drag_wrought:"#3f5f6e",wind_born:"#bfe3f0",sky_beast:"#e8d9b0",assessor_clerk:"#8a8f96",ledger_construct:"#5b5148",chalk_echo:"#d8d6cf"},yl={humanoid_recovery:"Recovery",dragonkin_execution:"Execution",flying_swiftness:"Swiftness",undead_damned:"Damned!",critter_elusive:"Elusive",magic_spellshield:"Spellshield",elemental_weatherproof:"Weatherproof",beast_enrage:"Enrage",aquatic_purity:"Purity",mechanical_failsafe:"Fail-Safe!",brass_automaton_wound_spring:"Wound-Spring",harvest_born_reseeding:"Reseeding",hollowed_year_borrowed_time:"Borrowed Time",court_clockwork_chime_wound:"Chime-Wound",glass_frozen_brittle_shell:"Brittle-Shell",unnamed_echo_borrowed_name:"Borrowed Name",drag_wrought_undertow:"Undertow",wind_born_gust_shell:"Gust-Shell",sky_beast_thermal_pack:"Thermal-Pack",assessor_clerk_lead_stamped:"Lead-Stamped",ledger_construct_iron_bound:"Iron-Bound",chalk_echo_smudge:"Smudge",rears_back:"Rears Back"};function Hs(i){return yl[i]?yl[i]:i.split("_").map(e=>e?e[0].toUpperCase()+e.slice(1):"").join(" ")}function Wn(i,e){return i.statuses.some(t=>t.id===e)}function zs(i){return Math.round(5+2.5*i)}function Sl(i){return i.effects.some(e=>e.kind==="damage"||e.kind==="multiHit"||e.kind==="ramp"||e.kind==="conditionalBonus"||e.kind==="dot"||e.kind==="delayedHit"||e.kind==="applyStatus"&&e.target==="enemy")}function kr(i){return i.effects.some(e=>e.kind==="damage"||e.kind==="multiHit"||e.kind==="ramp"||e.kind==="conditionalBonus"||e.kind==="delayedHit"||e.kind==="dot")}function Gs(i,e){const t=e.core.abilities.field_draught,n=t==null?void 0:t.effects.find(s=>s.kind==="heal"),r=(n==null?void 0:n.healPct)??.35;return Math.max(1,Math.round(i.maxHp*r))}function Vs(i){var U,z,q;const{state:e,attacker:t,defender:n,family:r,base:s,pack:a}=i,o=Ct(r,n.family),l=hr(r,n.family);let c=s*(1+t.power/20)*l;const d=t.family==="beast"&&t.hp<t.maxHp*.5;d&&(c*=1.25);const h=t.family==="dragonkin"&&t.dragonkinBuffActive;h&&(c*=1.5);const u=t.family==="brass_automaton"&&t.hp<t.maxHp*.5;u&&(c*=1.25);const p=t.family==="court_clockwork"&&t.hp<t.maxHp*.5;p&&(c*=1.2);const g=t.family==="glass_frozen"&&t.hp<t.maxHp*.5;g&&(c*=1.15);const _=Wn(n,"marked");_&&(c*=1.15);for(const j of t.statuses){const X=(U=a.core.statuses[j.id])==null?void 0:U.damageDealtMult;X&&(c*=X)}const m=Wn(t,"dragons_sign");m&&(c*=1.2),t.family==="sky_beast"&&e.weather&&e.weather.id!=="becalm"&&(c*=1.2);const f=n.statuses.some(j=>{var X;return(X=a.core.statuses[j.id])==null?void 0:X.ignoresWeather});if(e.weather&&!f){const j=a.core.weathers[e.weather.id],X=(z=j==null?void 0:j.familyDamageBonus)==null?void 0:z[r];X&&(c*=1+X)}const S=n.statuses.some(j=>{var V;const X=(V=a.core.statuses[j.id])==null?void 0:V.kind;return X==="debuff"||X==="dot"})||!!(e.weather&&n.family!=="elemental"&&((q=a.core.weathers[e.weather.id])!=null&&q.countsAsStatus)),v=t.trinketId==="archive-reading-lens"&&S;v&&(c*=1.2);const x=t.trinketId==="sluice-bell-clapper"&&!!e.weather;x&&(c*=1.15);const w=t.trinketId==="silt-wyrm-scale"&&(n.isBoss||n.family==="dragonkin"||n.family==="undead");w&&(c*=1.15);const A=t.trinketId==="tallymans-chalk-mark"&&S;A&&(c*=1.1);const R=t.trinketId==="tithe-scale-coin"&&(Wn(n,"marked")||Wn(n,"snared"));R&&(c*=1.2);const k=t.family==="unnamed_echo"&&S;k&&(c*=1.2);const E=t.trinketId==="poachers-twine"&&n.hp<=n.maxHp*.5;E&&(c*=1.2),t.family==="chalk_echo"&&S&&(c*=1.15);const M=t.statuses.some(j=>{var V;const X=(V=a.core.statuses[j.id])==null?void 0:V.kind;return X==="debuff"||X==="dot"});n.family==="assessor_clerk"&&M&&(c*=.85),n.family==="ledger_construct"&&(c*=.85),t.trinketId==="collectors-ink-seal"&&(n.family==="assessor_clerk"||n.family==="ledger_construct"||n.family==="chalk_echo")&&(c*=1.15);const P=t.trinketId==="solstice-bell-charm"&&(n.family==="glass_frozen"||n.family==="court_clockwork"||n.family==="unnamed_echo");return P&&(c*=1.15),t.trinketId==="wardens-sounding-line"&&(Wn(n,"rooted")||Wn(n,"stunned"))&&(c*=1.15),t.trinketId==="assayers-plumb"&&n.statuses.some(j=>{var X;return((X=a.core.statuses[j.id])==null?void 0:X.kind)==="buff"})&&(c*=1.2),t.trinketId==="admiralty-pass-token"&&n.isBoss&&(c*=1.15),{rawAmount:c,effectiveness:o,typeMult:l,beastEnrageTriggered:d,dragonkinExecTriggered:h,woundSpringTriggered:u,chimeWoundTriggered:p,brittleShellAttackTriggered:g,borrowedNameTriggered:k,markedBonusTriggered:_,dragonsSignTriggered:m,archiveLensTriggered:v,sluiceClapperTriggered:x,wyrmScaleTriggered:w,chalkMarkTriggered:A,titheScaleCoinTriggered:R,poachersTwineTriggered:E,solsticeBellCharmTriggered:P}}function Ws(i){var f;const{state:e,defender:t,effectiveness:n,sourceKind:r}=i;let s=i.rawAmount;const a=r==="dot"&&t.family==="aquatic";a&&(s*=.5);const o=Wn(t,"howl_amp");o&&(s*=2);const l=Wn(t,"braced");l&&(s*=.5);const c=r==="ability"&&t.family==="glass_frozen"&&t.hp>=t.maxHp*.5;c&&(s*=.85);const d=r==="ability"&&t.trinketId==="urn-keepers-band"&&t.hp*2<=t.maxHp;d&&(s*=.8);const h=t.isBoss&&t.bossDamageReduction>0;h&&(s*=1-t.bossDamageReduction);const u=((f=e.weather)==null?void 0:f.id)==="sandstorm";if(u){const S=zs(t.level);s=Math.max(0,s-S)}let p=Math.round(s),g=s,_=!1;const m=Math.floor(t.maxHp*.35);return t.family==="magic"&&p>0&&p>m&&(p=m,g=m,_=!0),{amount:p,unroundedAmount:g,effectiveness:n,amplifiedByHowl:o,reducedByBraced:l,reducedByBoss:h,reducedBySandstorm:u,cappedByMagic:_,magicCapAmount:m,aquaticPurityTriggered:a,urnBandTriggered:d,brittleShellDefenseTriggered:c}}function Ml(i){const e=Vs(i),t=Ws({state:i.state,defender:i.defender,rawAmount:e.rawAmount,effectiveness:e.effectiveness,sourceKind:"ability"});return{...e,...t}}function oi(i){return i==="player"?"enemy":"player"}function Gt(i,e){return e==="player"?i.player:i.enemy}function lt(i,e){const t=Gt(i,e);return t.units[t.activeIndex]}function Ue(i){return i.hp>0}function Xn(i,e){return i.statuses.some(t=>t.id===e)}function Xs(i,e){return i.statuses.some(t=>{const n=e.core.statuses[t.id];return!!(n!=null&&n.preventsAbilities)})}function $s(i,e,t,n){if(Xn(e,t))return!0;if(!i.weather||e.family==="elemental")return!1;const r=n.core.weathers[i.weather.id];return(r==null?void 0:r.countsAsStatus)===t}function Ti(i,e,t){var r;let n=i.family==="flying"&&i.hp>i.maxHp*.5?Math.round(i.speed*1.5):i.speed;if(i.trinketId==="tarnished-tally-pin"&&(e===1||e!==void 0&&e===i.tallyPinBoostRound)&&(n+=2),t)for(const s of i.statuses){const a=(r=t.core.statuses[s.id])==null?void 0:r.speedMult;a&&(n=Math.round(n*a))}return n}function xu(i){return zs(i)}function qs(i,e,t,n,r){var l,c,d;if(t.ignoresAccuracyMods)return Math.max(0,Math.min(100,t.accuracy));for(const h of t.effects)if(h.kind==="conditionalBonus"&&h.requires.weather&&((l=i.weather)==null?void 0:l.id)===h.requires.weather)return 100;let s=t.accuracy;const a=e.statuses.some(h=>{var u;return(u=n.core.statuses[h.id])==null?void 0:u.ignoresWeather});if(i.weather&&e.family!=="elemental"&&!a){const h=n.core.weathers[i.weather.id];h!=null&&h.accuracyMod&&(s+=Math.round(h.accuracyMod*100))}for(const h of e.statuses){const u=(c=n.core.statuses[h.id])==null?void 0:c.accuracyMod;u&&(s+=Math.round(u*100))}const o=!!(r&&r.statuses.some(h=>{var u;return(u=n.core.statuses[h.id])==null?void 0:u.roots}));if(r&&!o)for(const h of r.statuses){const u=(d=n.core.statuses[h.id])==null?void 0:d.evasionMod;u&&(s-=Math.round(u*100))}return Math.max(0,Math.min(100,s))}function Ys(i,e){return e===void 0||i.hp<i.maxHp*(e/100)}function pr(i,e){const t=Gt(i,e),n=[],r=t.units[t.activeIndex];if(r&&Ue(r)&&r.statuses.some(s=>s.id==="rooted"))return n;for(let s=0;s<t.units.length;s++)s!==t.activeIndex&&Ue(t.units[s])&&n.push(s);return n}function Kt(i,e,t){const n=lt(i,e),r=pr(i,e),s=Ue(n)&&Xs(n,t),a=[!1,!1,!1];if(Ue(n)&&!s)for(let h=0;h<3;h++)a[h]=n.cooldowns[h]<=0;const o=Ue(n)&&!s&&n.healCooldown<=0,l=a[0]||a[1]||a[2]||o,c=s&&r.length===0,d=s&&r.length>0||!s&&!l||!!n.holdsStill||(n.restTurns??0)>0;return{canUseAbility:a,canHeal:o,legalSwapIndices:r,canPass:d,isStunned:s,autoSkip:c}}function js(i,e,t,n,r){var h;const s=Ct(n.family,t.family),a=qs(i,e,n,r,t);let o=0,l=1,c=!1;for(const u of n.effects)if(u.kind==="damage")o+=u.base;else if(u.kind==="multiHit")o+=u.base,l=(u.minHits+u.maxHits)/2;else if(u.kind==="ramp"){const p=e.lastRampAbilityId===n.id?Math.min(u.maxStacks-1,e.rampStacks):0;o+=u.base+p*u.stepBase}else if(u.kind==="conditionalBonus"){const p=!u.requires.weather||((h=i.weather)==null?void 0:h.id)===u.requires.weather,g=!u.requires.targetStatus||$s(i,t,u.requires.targetStatus,r),_=Ys(e,u.requires.selfHpBelowPct);c=p&&g&&_,o+=c?u.base+u.bonusBase:u.base}if(o<=0)return{estimatedDamage:0,effectiveness:s,accuracy:a,conditionMet:c};const d=Ml({state:i,attacker:e,defender:t,family:n.family,base:o,pack:r});return{estimatedDamage:Math.round(d.unroundedAmount*l),effectiveness:d.effectiveness,accuracy:a,conditionMet:c}}function El(i,e){for(let t=0;t<3;t++)if(i.abilities[t]===e)return t;return null}function Tl(i,e,t){const n=lt(i,e);if(n.pendingTelegraph)return{type:"SCRIPT_ABILITY",abilityId:n.pendingTelegraph.abilityId};const r=n.aiProfile??i.aiProfile;if(n.holdsStill||(n.restTurns??0)>0)return{type:"PASS"};if(r==="scripted"){const s=vu(i,e,n,t);return s||Ks(i,e,t)}return r==="tactical"?Ks(i,e,t):wl(i,e,t)}function wl(i,e,t){const n=Kt(i,e,t),r=[];for(let s=0;s<3;s++)n.canUseAbility[s]&&r.push(s);return r.length>0?{type:"ABILITY",abilityIndex:i.rng.pick(r)}:{type:"PASS"}}function Ks(i,e,t){var d,h;const n=lt(i,e),r=lt(i,oi(e)),s=Kt(i,e,t),a=[];for(let u=0;u<3;u++){if(!s.canUseAbility[u])continue;const p=u,g=t.getAbility(n.abilities[p]),_=js(i,n,r,g,t);let m=_.estimatedDamage*(_.accuracy/100);const f=_.estimatedDamage>=r.hp&&_.accuracy>=80;f&&(m+=120+(g.cooldown===0?15:0));for(const S of g.effects)if(S.kind==="setWeather")if(((d=i.weather)==null?void 0:d.id)===S.weatherId)m-=30;else{const v=n.abilities.some(x=>{const w=t.getAbility(x);return w.effects.some(A=>A.kind==="conditionalBonus"&&(A.requires.weather===S.weatherId||S.weatherId==="scorched_earth"&&A.requires.targetStatus==="burning")||S.weatherId==="cleansing_rain"&&w.family==="aquatic")});m+=v?45:22}else if(S.kind==="heal"||S.kind==="hot"){const v=n.hp/n.maxHp;S.kind==="hot"&&Xn(n,S.statusId)?m-=20:v<.45?m+=85:v<.7?m+=25:m-=15}else if(S.kind==="dot")!f&&!Xn(r,S.statusId)&&(m+=28);else if(S.kind==="delayedHit")m+=32;else if(S.kind==="deflect")i.delayedStrikes.some(x=>x.targetSide===e&&x.roundsRemaining===1)?m+=70:n.hp/n.maxHp<.35?m+=30:m+=8;else if(S.kind==="applyStatus")if(!f&&S.statusId==="stunned"){const v=r.isBoss||r.family==="critter"||((h=i.weather)==null?void 0:h.id)==="arcane_winds"||Xn(r,"stun_immune");m+=v?-10:40}else!f&&S.statusId==="howl_amp"&&(m+=Xn(r,"howl_amp")?-25:42);a.push({action:{type:"ABILITY",abilityIndex:p},score:m})}if(s.legalSwapIndices.length>0&&(e!=="enemy"||i.round-i.lastEnemySwapRound>=2)){const u=Gt(i,e),p=Ct(r.family,n.family);for(const g of s.legalSwapIndices){const _=u.units[g];let m=0;s.isStunned&&(m+=50),p==="strong"&&(m+=25);const f=_.abilities.some(v=>{const x=t.getAbility(v);return Ct(x.family,r.family)==="strong"}),S=Ct(r.family,_.family)==="strong";f&&!S&&(m+=35),m+=_.hp/_.maxHp*10,m>55&&a.push({action:{type:"SWAP",targetIndex:g},score:m})}}if(a.length===0)return{type:"PASS"};let l=-1/0;for(const u of a)u.score>l&&(l=u.score);const c=a.filter(u=>Math.abs(u.score-l)<.001);return i.rng.pick(c).action}function vu(i,e,t,n){const r=t.script;if(!r||r.length===0)return null;const s=Kt(i,e,n),a=Gt(i,e);for(let o=0;o<r.length;o++){const l=r[o];if(!yu(i,t,l,o))continue;const c=Su(l,t,s,a.units,n);if(c)return l.when.once&&t.firedScriptRules.push(o),c}return null}function yu(i,e,t,n){var s,a;const{when:r}=t;if(r.once&&e.firedScriptRules.includes(n)||r.turn!==void 0&&i.round!==r.turn)return!1;if(r.turnMod!==void 0){const o=r.remainder??0;if(i.round%r.turnMod!==o)return!1}return!(r.hpBelowPct!==void 0&&e.hp/e.maxHp*100>=r.hpBelowPct||r.weather!==void 0&&((s=i.weather)==null?void 0:s.id)!==r.weather||r.weatherNot!==void 0&&((a=i.weather)==null?void 0:a.id)===r.weatherNot||r.roundsActiveAtLeast!==void 0&&i.round-(e.enteredRound??0)<r.roundsActiveAtLeast)}function Su(i,e,t,n,r){if(i.action.type==="PASS")return{type:"PASS"};if(i.action.type==="TELEGRAPH"){if(t.isStunned)return null;const s=r.core.abilities[i.action.abilityId];return s?{type:"TELEGRAPH",abilityId:i.action.abilityId,label:i.action.label??s.name}:null}if(i.action.type==="SWAP"){const s=i.action.targetIndex;return s!==void 0?t.legalSwapIndices.includes(s)&&Ue(n[s])?{type:"SWAP",targetIndex:s}:null:t.legalSwapIndices.length>0?{type:"SWAP",targetIndex:t.legalSwapIndices[0]}:null}if(i.action.type==="ABILITY"){const s=El(e,i.action.abilityId);return s!==null?t.canUseAbility[s]?{type:"ABILITY",abilityIndex:s}:null:!t.isStunned&&r.core.abilities[i.action.abilityId]?{type:"SCRIPT_ABILITY",abilityId:i.action.abilityId}:null}return null}function Al(i,e,t){const n=pr(i,e);if(n.length===0)throw new Error(`No living reserves available for ${e} forced swap.`);if(n.length===1)return n[0];const r=Gt(i,e),s=lt(i,oi(e));let a=n[0],o=-1/0;for(const l of n){const c=r.units[l];let d=c.hp/c.maxHp*10;c.abilities.some(h=>{const u=t.getAbility(h);return Ct(u.family,s.family)==="strong"})&&(d+=30),Ct(s.family,c.family)==="strong"&&(d-=20),d>o&&(o=d,a=l)}return a}let Rl=0;const Cl=.1;function Il(i,e){const t=i.getEncounter(e.encounterId);if(e.playerSquad.length===0)throw new Error("Cannot start a battle with an empty player squad.");const n=(e.seed??2654435769)>>>0,r=_l(n),s=i.getLevelCap(),a=e.playerSquad.slice(0,3).map((w,A)=>{const R=i.getUnit(w.unitId),k=gn(w.level,s),E=w.rank??1,M=ai(R.baseStats,k,E,R.hpMultiplier??1),P=w.hp!==void 0?Math.max(0,Math.min(M.maxHp,Math.floor(w.hp))):M.maxHp,U=w.loadout&&w.loadout.length===3?[w.loadout[0],w.loadout[1],w.loadout[2]]:[...R.abilities];return{slotId:`player:${A}`,side:"player",teamIndex:A,unitId:R.id,name:R.name,family:R.family,level:k,xp:Math.max(0,Math.floor(w.xp??0)),rank:E,hpMultiplier:R.hpMultiplier??1,baseStats:{...R.baseStats},maxHp:M.maxHp,hp:P,power:M.power,speed:M.speed,abilities:U,cooldowns:[0,0,0],healCooldown:0,statuses:[],isBoss:!1,bossDamageReduction:0,invulnerable:!1,isObjectiveTarget:!1,phases:void 0,triggeredPhaseIds:[],pendingTelegraph:null,firedScriptRules:[],trinketId:w.trinketId??null,usedTrinketEndure:!1,tallyPinBoostRound:0,usedMechanicalRevive:!1,usedUndeadPassive:!1,usedHarvestBornReseeding:!1,gustShellRound:-1,dealtDamageThisRound:!1,actedThisRound:!1,dragonkinBuffPending:!1,dragonkinBuffActive:!1,lastRampAbilityId:null,rampStacks:0,sprite:R.sprite,scale:R.scale}}),o=!!e.weathered;if(o)for(const w of a)w.hp>0&&(w.hp=Math.max(1,w.hp-Math.round(w.maxHp*Cl)));if(a.findIndex(w=>w.hp>0)===-1)for(const w of a)w.hp=1;const c=Math.max(0,a.findIndex(w=>w.hp>0)),d=!!t.isBoss,h=d?t.bossDamageReduction??.5:0,u=Math.max(1,Math.round(a.reduce((w,A)=>w+A.level,0)/a.length)),g=a.length<3?d?.85:.75:1,_=typeof e.startHpPct=="number"&&Number.isFinite(e.startHpPct)?Math.max(.05,Math.min(1,e.startHpPct)):1,m=t.enemies.map((w,A)=>{const R=i.getUnit(w.unitId),k=gn(w.level,s),E=d?Math.max(1,u<k?Math.max(u,k-1):k):Math.min(k,u),M=w.rank,P=ai(R.baseStats,E,M,R.hpMultiplier??1),U=Math.max(1,Math.round(P.maxHp*g)),z=Math.max(1,Math.round(U*_)),q=Math.max(1,Math.round(P.power*g));return{slotId:`enemy:${A}`,side:"enemy",teamIndex:A,unitId:R.id,name:R.name,family:R.family,level:E,xp:0,rank:M,hpMultiplier:R.hpMultiplier??1,baseStats:{...R.baseStats},maxHp:U,hp:z,power:q,speed:P.speed,abilities:[...R.abilities],cooldowns:[0,0,0],healCooldown:0,statuses:[],isBoss:d,bossDamageReduction:h,invulnerable:!!(w.invulnerable??R.invulnerable),isObjectiveTarget:!!(w.isObjectiveTarget??R.isObjectiveTarget),holdsStill:!!w.holdsStill,restTurns:w.restTurns??0,enteredRound:0,aiProfile:w.aiProfile,script:w.script,phases:w.phases,triggeredPhaseIds:[],pendingTelegraph:null,firedScriptRules:[],trinketId:null,usedTrinketEndure:!1,tallyPinBoostRound:0,usedMechanicalRevive:!1,usedUndeadPassive:!1,usedHarvestBornReseeding:!1,gustShellRound:-1,dealtDamageThisRound:!1,actedThisRound:!1,dragonkinBuffPending:!1,dragonkinBuffActive:!1,lastRampAbilityId:null,rampStacks:0,sprite:R.sprite,scale:R.scale}}),f=e.startWeather&&i.core.weathers[e.startWeather]?{id:e.startWeather,name:i.getWeatherDisplayName(e.startWeather),roundsRemaining:i.core.weathers[e.startWeather].duration}:null,S=typeof t.objectiveCount=="number"&&t.objectiveCount>0?Math.floor(t.objectiveCount):0,v=S>0&&typeof e.startObjectivesBroken=="number"&&Number.isFinite(e.startObjectivesBroken)?Math.max(0,Math.min(S-1,Math.floor(e.startObjectivesBroken))):0,x={encounterId:t.id,encounterTitle:t.title,arenaId:t.arenaId,aiProfile:t.aiProfile,xpReward:t.xpReward,isBoss:d,bossDamageReduction:h,bearingDuel:!!t.bearingDuel,noRetry:!!t.noRetry,enemyYielded:!1,weathered:o,objectiveCount:S,objectivesBroken:v,objectiveLabel:t.objectiveLabel??"Lines broken",seed:n,rng:r,round:1,phase:"AWAITING_ACTION",winner:null,weather:f,delayedStrikes:[],player:{side:"player",units:a,activeIndex:c},enemy:{side:"enemy",units:m,activeIndex:0},lastEnemySwapRound:-99};for(const w of m)for(const A of w.phases??[])A.objectivesBrokenAtLeast!==void 0&&A.objectivesBrokenAtLeast<=v&&w.triggeredPhaseIds.push(A.id);return x}function Pl(i,e,t,n){if(i.phase!=="AWAITING_ACTION")throw new Error(`Cannot resolve round in phase "${i.phase}".`);const r=[];for(const v of i.player.units)v.dealtDamageThisRound=!1,v.actedThisRound=!1;for(const v of i.enemy.units)v.dealtDamageThisRound=!1,v.actedThisRound=!1;const s=Kt(i,"player",e);let a,o=!1;if(s.autoSkip)a={type:"PASS"},o=!0;else{if(!t)throw new Error("Player action is required when not auto-skipping.");Dl(i,"player",t,e),a=t}const l=Kt(i,"enemy",e);let c,d=!1;l.autoSkip?(c={type:"PASS"},d=!0):n?(Dl(i,"enemy",n,e),c=n):c=Tl(i,"enemy",e);const{firstSide:h,speedTie:u}=Mu(i,a,c,e),p=oi(h);r.push({type:"ROUND_START",round:i.round,firstSide:h,speedTie:u});for(const v of[h,p]){const x=lt(i,v);if(Ue(x)&&x.trinketId==="tarnished-tally-pin"&&(i.round===1||i.round===x.tallyPinBoostRound)){const w=e.getTrinket("tarnished-tally-pin");r.push({type:"TRINKET_TRIGGERED",side:v,unitId:x.unitId,unitName:x.name,trinketId:"tarnished-tally-pin",trinketName:(w==null?void 0:w.name)??"Tarnished Tally-Pin",detail:"+2 Speed"})}}const g={player:a,enemy:c},_={player:o,enemy:d},m={player:!1,enemy:!1};for(const v of[h,p]){const x=g[v];x.type==="SWAP"&&(Fr(i,v,x.targetIndex,!1,r,e),m[v]=!0,v==="enemy"&&(i.lastEnemySwapRound=i.round))}for(const v of[h,p]){if(m[v])continue;const x=lt(i,v);if(!Ue(x))continue;if(x.actedThisRound=!0,(x.restTurns??0)>0){x.restTurns=(x.restTurns??0)-1,r.push({type:"PASSIVE_TRIGGERED",side:v,unitId:x.unitId,unitName:x.name,passive:"rears_back",detail:"Rears back — loses its turn"});continue}const w=g[v];if(Xs(x,e)){if(x.pendingTelegraph){const A=x.pendingTelegraph;x.pendingTelegraph=null,r.push({type:"TELEGRAPH_CANCELLED",side:v,unitId:x.unitId,unitName:x.name,abilityId:A.abilityId,label:A.label,reason:"stunned"})}w.type==="PASS"&&!_[v]?r.push({type:"TURN_PASSED",side:v,unitId:x.unitId,unitName:x.name}):r.push({type:"TURN_SKIPPED",side:v,unitId:x.unitId,unitName:x.name,reason:"stunned"});continue}if(w.type==="PASS"){r.push({type:"TURN_PASSED",side:v,unitId:x.unitId,unitName:x.name});continue}if(w.type==="TELEGRAPH"){x.pendingTelegraph={abilityId:w.abilityId,label:w.label},r.push({type:"TELEGRAPH_STARTED",side:v,unitId:x.unitId,unitName:x.name,abilityId:w.abilityId,label:w.label});continue}if(w.type==="HEAL"){Eu(i,v,e,r);continue}if(w.type==="SCRIPT_ABILITY"){x.pendingTelegraph=null;const A=e.getAbility(w.abilityId);if(Nl(i,v,A,e,r),wi(i,e,r))return{events:r,phase:i.phase,winner:i.winner};continue}if(w.type==="ABILITY"&&(Tu(i,v,w.abilityIndex,e,r,w.allyTargetIndex),wi(i,e,r)))return{events:r,phase:i.phase,winner:i.winner}}if(Cu(i,e,r),wi(i,e,r))return{events:r,phase:i.phase,winner:i.winner};if(Iu(i,h,p,e,r),wi(i,e,r))return{events:r,phase:i.phase,winner:i.winner};if(Pu(i,h,p,e,r),wi(i,e,r))return{events:r,phase:i.phase,winner:i.winner};if(Lu(i,h,p,e,r),Du(i,e,r),wi(i,e,r))return{events:r,phase:i.phase,winner:i.winner};const f=lt(i,"enemy");if(!Ue(f)){const v=Al(i,"enemy",e);Fr(i,"enemy",v,!0,r)}const S=lt(i,"player");if(!Ue(S)){const v=pr(i,"player");if(v.length===1)Fr(i,"player",v[0],!0,r);else if(v.length>1)return i.phase="AWAITING_FORCED_SWAP",r.push({type:"FORCED_SWAP_REQUIRED",side:"player",legalSwapIndices:v}),{events:r,phase:i.phase,winner:i.winner}}return i.round+=1,{events:r,phase:i.phase,winner:i.winner}}function Ll(i,e){if(i.phase!=="AWAITING_FORCED_SWAP")throw new Error(`Cannot submit forced swap in phase "${i.phase}".`);if(!pr(i,"player").includes(e))throw new Error(`Invalid forced swap target index ${e}.`);const n=[];return Fr(i,"player",e,!0,n),i.phase="AWAITING_ACTION",i.round+=1,{events:n,phase:i.phase,winner:i.winner}}function Dl(i,e,t,n){const r=Kt(i,e,n);if(t.type==="ABILITY"){if(!r.canUseAbility[t.abilityIndex])throw new Error(`Illegal ABILITY action: slot ${t.abilityIndex} is not usable for ${e}.`);return}if(t.type==="SWAP"){if(!r.legalSwapIndices.includes(t.targetIndex))throw new Error(`Illegal SWAP action: target index ${t.targetIndex} is not a living reserve for ${e}.`);return}if(t.type==="HEAL"){if(!r.canHeal)throw new Error(`Illegal HEAL action: Field Draught is on cooldown or unit is stunned for ${e}.`);return}if(t.type==="TELEGRAPH"||t.type==="SCRIPT_ABILITY"){if(!n.core.abilities[t.abilityId])throw new Error(`Illegal ${t.type}: ability "${t.abilityId}" not found.`);return}if(t.type==="PASS"&&!r.canPass&&!r.autoSkip)throw new Error(`Illegal PASS action for ${e} when abilities are available.`)}function Ul(i,e,t,n){if(t.type==="SWAP")return 100;if(t.type==="HEAL"||t.type==="TELEGRAPH")return 0;if(t.type==="PASS")return-1;if(t.type==="SCRIPT_ABILITY")return n.getAbility(t.abilityId).priority;const r=lt(i,e);return n.getAbility(r.abilities[t.abilityIndex]).priority}function Mu(i,e,t,n){const r=Ul(i,"player",e,n),s=Ul(i,"enemy",t,n);if(r>s)return{firstSide:"player",speedTie:!1};if(s>r)return{firstSide:"enemy",speedTie:!1};const a=Ti(lt(i,"player"),i.round,n),o=Ti(lt(i,"enemy"),i.round,n);return a>o?{firstSide:"player",speedTie:!1}:o>a?{firstSide:"enemy",speedTie:!1}:{firstSide:i.rng.chance(50)?"player":"enemy",speedTie:!0}}function Fr(i,e,t,n,r,s){const a=Gt(i,e),o=a.activeIndex,l=a.units[o];l.lastRampAbilityId=null,l.rampStacks=0,a.activeIndex=t;const c=a.units[t];c.enteredRound=i.round,c.tallyPinBoostRound=i.round+1,n||(c.actedThisRound=!0),r.push({type:"UNIT_SWAPPED",side:e,fromIndex:o,toIndex:t,unitId:c.unitId,unitName:c.name,forced:n}),!n&&s&&nn(c,s,r,{id:"braced",duration:1})}function Eu(i,e,t,n){const r=lt(i,e),s=t.core.abilities.field_draught,a=(s==null?void 0:s.cooldown)??3;r.healCooldown=a+1,r.lastRampAbilityId=null,r.rampStacks=0,n.push({type:"ABILITY_USED",side:e,unitId:r.unitId,unitName:r.name,abilityId:(s==null?void 0:s.id)??"field_draught",abilityName:(s==null?void 0:s.name)??"Field Draught",family:(s==null?void 0:s.family)??r.family,style:(s==null?void 0:s.style)??"buff"});const o=Gs(r,t);if(mr(i,r,o,"ability",t,n,{abilityId:(s==null?void 0:s.id)??"field_draught",healer:r}),r.trinketId==="cloister-ash-beads"){const l=Zs(r,1,t,n),c=t.getTrinket("cloister-ash-beads");n.push({type:"TRINKET_TRIGGERED",side:e,unitId:r.unitId,unitName:r.name,trinketId:"cloister-ash-beads",trinketName:(c==null?void 0:c.name)??"Cloister Ash-Beads",detail:l>0?"+25% heal & cleansed 1 debuff":"+25% heal"})}}function Zs(i,e,t,n){let r=0;const s=[];for(const a of i.statuses){const o=t.core.statuses[a.id];((o==null?void 0:o.kind)==="debuff"||(o==null?void 0:o.kind)==="dot")&&r<e?(r+=1,n.push({type:"STATUS_EXPIRED",side:i.side,unitId:i.unitId,unitName:i.name,statusId:a.id,statusName:(o==null?void 0:o.name)??a.id})):s.push(a)}return i.statuses=s,r}function Tu(i,e,t,n,r,s){const a=lt(i,e),o=n.getAbility(a.abilities[t]);o.cooldown>0&&(a.cooldowns[t]=o.cooldown+1),Nl(i,e,o,n,r,s)}function Nl(i,e,t,n,r,s){var h;const a=lt(i,e),o=oi(e),l=lt(i,o),c=t.effects.some(u=>u.kind==="ramp");if((!c||a.lastRampAbilityId!==t.id)&&(a.lastRampAbilityId=c?t.id:null,a.rampStacks=0),r.push({type:"ABILITY_USED",side:e,unitId:a.unitId,unitName:a.name,abilityId:t.id,abilityName:t.name,family:t.family,style:t.style}),Sl(t)&&Ue(l)){if(kl(l,n)){r.push({type:"ATTACK_MISSED",attackerSide:e,attackerId:a.unitId,targetSide:o,targetId:l.unitId,abilityId:t.id,reason:"deflected"});return}const u=qs(i,a,t,n,l);if(!i.rng.chance(u)){r.push({type:"ATTACK_MISSED",attackerSide:e,attackerId:a.unitId,targetSide:o,targetId:l.unitId,abilityId:t.id,reason:"accuracy"});return}}for(const u of t.effects)if(u.kind==="damage"){if(!Ue(l))continue;Br(i,a,l,t,u.base,n,r)}else if(u.kind==="multiHit"){if(!Ue(l))continue;const p=i.rng.int(u.minHits,u.maxHits);for(let g=1;g<=p&&Ue(l);g++)Br(i,a,l,t,u.base,n,r,{hitIndex:g,totalHits:p})}else if(u.kind==="ramp"){if(!Ue(l))continue;const p=Math.min(u.maxStacks-1,a.rampStacks),g=u.base+p*u.stepBase;a.rampStacks=Math.min(u.maxStacks,a.rampStacks+1),Br(i,a,l,t,g,n,r)}else if(u.kind==="conditionalBonus"){if(!Ue(l))continue;const p=!u.requires.weather||((h=i.weather)==null?void 0:h.id)===u.requires.weather,g=!u.requires.targetStatus||$s(i,l,u.requires.targetStatus,n),_=Ys(a,u.requires.selfHpBelowPct),m=!u.requires.targetHasBuff||l.statuses.some(v=>{var x;return((x=n.core.statuses[v.id])==null?void 0:x.kind)==="buff"}),f=!u.requires.targetSlower||Ti(l,i.round,n)<Ti(a,i.round,n),S=p&&g&&_&&m&&f?u.base+u.bonusBase:u.base;Br(i,a,l,t,S,n,r)}else if(u.kind==="heal"){const p=Gt(i,e),g=t.targetAlly&&s!==void 0?p.units[s]:void 0,_=g&&Ue(g)?g:a,m=u.healPct!==void 0?Math.max(1,Math.round(_.maxHp*u.healPct)):u.base*(1+a.power/20);mr(i,_,m,"ability",n,r,{abilityId:t.id,healer:a})}else if(u.kind==="cleanse"){const p=Gt(i,e),g=t.targetAlly&&s!==void 0?p.units[s]:void 0,_=g&&Ue(g)?g:a;Zs(_,u.count,n,r)}else if(u.kind==="dot"){if(!Ue(l))continue;let p=u.duration;if(i.weather){const g=n.core.weathers[i.weather.id];g!=null&&g.shortenHostileDotsBy&&(p=Math.max(1,p-g.shortenHostileDotsBy))}nn(l,n,r,{id:u.statusId,duration:p,base:u.base,family:t.family,sourcePower:a.power,sourceUnitId:a.unitId})}else if(u.kind==="hot"){const p=Gt(i,e),g=t.targetAlly&&s!==void 0?p.units[s]:void 0,_=g&&Ue(g)?g:a;if(u.hitsAllAllies){for(const m of p.units)Ue(m)&&nn(m,n,r,{id:u.statusId,duration:u.duration,base:u.base,healPct:u.healPct,sourcePower:a.power,sourceUnitId:a.unitId});continue}nn(_,n,r,{id:u.statusId,duration:u.duration,base:u.base,healPct:u.healPct,sourcePower:a.power,sourceUnitId:a.unitId})}else if(u.kind==="deflect")nn(a,n,r,{id:"deflecting",duration:1});else if(u.kind==="setWeather"){const p=n.getWeatherDisplayName(u.weatherId);i.weather={id:u.weatherId,name:p,roundsRemaining:u.duration},r.push({type:"WEATHER_CHANGED",weatherId:u.weatherId,weatherName:p,duration:u.duration,sourceSide:e})}else if(u.kind==="delayedHit")Rl+=1,i.delayedStrikes.push({id:`delayed:${i.round}:${Rl}`,abilityId:t.id,abilityName:t.name,family:t.family,base:u.base,sourcePower:a.power,sourceSide:e,sourceUnitId:a.unitId,targetSide:o,roundsRemaining:u.delayRounds}),r.push({type:"DELAYED_STRIKE_QUEUED",sourceSide:e,targetSide:o,abilityId:t.id,abilityName:t.name,roundsRemaining:u.delayRounds});else if(u.kind==="applyStatus"){if(u.target==="enemy"&&u.hitsAllEnemies){const g=Gt(i,o);for(const _ of g.units)Ue(_)&&Hr(i,_,u.statusId,u.duration,n,r);continue}if(u.target==="self"&&u.hitsAllAllies){for(const g of Gt(i,e).units)Ue(g)&&Hr(i,g,u.statusId,u.duration,n,r);continue}const p=u.target==="self"?a:l;if(!Ue(p))continue;Hr(i,p,u.statusId,u.duration,n,r)}else if(u.kind==="extendStatus"){const p=u.target==="self"?a:l;if(!Ue(p))continue;const g=p.statuses.find(_=>_.id===u.statusId);g&&(g.duration+=u.by)}else if(u.kind==="dispel"){if(!Ue(l))continue;let p=0;const g=[];for(const _ of l.statuses){const m=n.core.statuses[_.id];(m==null?void 0:m.kind)==="buff"&&p<u.count?(p+=1,r.push({type:"STATUS_EXPIRED",side:l.side,unitId:l.unitId,unitName:l.name,statusId:_.id,statusName:(m==null?void 0:m.name)??_.id})):g.push(_)}l.statuses=g}}function Br(i,e,t,n,r,s,a,o){var h;const l=Vs({state:i,attacker:e,defender:t,family:n.family,base:r,pack:s});if(l.beastEnrageTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"beast_enrage",detail:"+25% damage below 50% HP"}),l.dragonkinExecTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"dragonkin_execution",detail:"+50% execution damage"}),l.woundSpringTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"brass_automaton_wound_spring",detail:"+25% damage below 50% HP"}),l.chimeWoundTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"court_clockwork_chime_wound",detail:"+20% damage below 50% HP"}),l.brittleShellAttackTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"glass_frozen_brittle_shell",detail:"+15% damage while cracked below 50% HP"}),l.borrowedNameTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"unnamed_echo_borrowed_name",detail:"+20% damage vs. a debuffed target"}),l.markedBonusTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"marked_prey",detail:"+15% damage vs. a Marked target"}),l.dragonsSignTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"dragons_sign",detail:"+20% damage from the rallying roar"}),l.archiveLensTriggered){const u=s.getTrinket("archive-reading-lens");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"archive-reading-lens",trinketName:(u==null?void 0:u.name)??"Archive Reading-Lens",detail:"+20% vs debuffed target"})}if(l.sluiceClapperTriggered){const u=s.getTrinket("sluice-bell-clapper");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"sluice-bell-clapper",trinketName:(u==null?void 0:u.name)??"Sluice-Bell Clapper",detail:"+15% in active weather"})}if(l.wyrmScaleTriggered){const u=s.getTrinket("silt-wyrm-scale");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"silt-wyrm-scale",trinketName:(u==null?void 0:u.name)??"Silt-Wyrm Scale",detail:"+15% vs Boss/Dragon/Undead"})}if(l.chalkMarkTriggered){const u=s.getTrinket("tallymans-chalk-mark");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"tallymans-chalk-mark",trinketName:(u==null?void 0:u.name)??"Tallyman's Chalk-Mark",detail:"+10% vs debuffed target"})}if(l.titheScaleCoinTriggered){const u=s.getTrinket("tithe-scale-coin");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"tithe-scale-coin",trinketName:(u==null?void 0:u.name)??"Tithe-Scale Coin",detail:"+20% vs Marked/Snared target"})}if(l.poachersTwineTriggered){const u=s.getTrinket("poachers-twine");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"poachers-twine",trinketName:(u==null?void 0:u.name)??"Poacher's Twine",detail:"+20% vs a wounded target"})}if(l.solsticeBellCharmTriggered){const u=s.getTrinket("solstice-bell-charm");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"solstice-bell-charm",trinketName:(u==null?void 0:u.name)??"Solstice Bell-Charm",detail:"+15% vs Court-Clockwork/Glass-Frozen/Unnamed Echo"})}const c=t.hp/t.maxHp;if(Or(i,{sourceSide:e.side,sourceId:e.unitId,target:t,rawAmount:l.rawAmount,effectiveness:l.effectiveness,sourceKind:"ability",abilityId:n.id,hitIndex:o==null?void 0:o.hitIndex,totalHits:o==null?void 0:o.totalHits,pack:s,events:a})>0){if(e.dealtDamageThisRound=!0,e.family==="drag_wrought"&&Ue(t)){const u=((h=i.weather)==null?void 0:h.id)==="drag_tide"?2:1;Hr(i,t,"rooted",u,s,a)&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"drag_wrought_undertow",detail:"Undertow: target rooted"})}e.family==="dragonkin"&&c>=.5&&t.hp/t.maxHp<.5&&(e.dragonkinBuffPending=!0)}}function Or(i,e){const{target:t,pack:n,events:r}=e;if(t.invulnerable)return r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"invulnerable",detail:"Unmoved — cannot be harmed"}),0;let s=e.rawAmount;e.sourceKind==="ability"&&wu(i,t,n)&&t.gustShellRound!==i.round&&(t.gustShellRound=i.round,s*=.5,r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"wind_born_gust_shell",detail:"Gust-Shell: first hit this round halved"}));const a=Ws({state:i,defender:t,rawAmount:s,effectiveness:e.effectiveness,sourceKind:e.sourceKind});if(a.aquaticPurityTriggered&&r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"aquatic_purity",detail:"-50% DoT damage"}),a.cappedByMagic&&r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"magic_spellshield",detail:`Damage capped at ${a.magicCapAmount} (35% Max HP)`}),a.urnBandTriggered){const l=n.getTrinket("urn-keepers-band");r.push({type:"TRINKET_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,trinketId:"urn-keepers-band",trinketName:(l==null?void 0:l.name)??"Urn-Keeper's Band",detail:"-20% dmg below 50% HP"})}const o=a.amount;return Xn(t,"undead_immortal")?t.hp=Math.max(1,t.hp-o):t.hp=Math.max(0,t.hp-o),r.push({type:"DAMAGE",sourceSide:e.sourceSide,sourceId:e.sourceId,targetSide:t.side,targetId:t.unitId,targetName:t.name,amount:o,effectiveness:e.effectiveness,sourceKind:e.sourceKind,abilityId:e.abilityId,statusId:e.statusId,hitIndex:e.hitIndex,totalHits:e.totalHits,cappedByMagic:a.cappedByMagic||void 0,reducedByBoss:a.reducedByBoss||void 0,reducedBySandstorm:a.reducedBySandstorm||void 0,amplifiedByHowl:a.amplifiedByHowl||void 0,targetHpAfter:t.hp,targetMaxHp:t.maxHp}),t.hp<=0?Ru(i,t,n,r):(Au(t,n,r),Ol(i,t,n,r)),o}function wu(i,e,t){var s;const n=e.statuses.map(a=>t.core.statuses[a.id]);return!(!(e.family==="wind_born"||n.some(a=>a==null?void 0:a.gustShell))||n.some(a=>a==null?void 0:a.stripsGustShell)||((s=i.weather)==null?void 0:s.id)==="becalm"&&!n.some(a=>a==null?void 0:a.ignoresWeatherHealing))}function kl(i,e){return i.statuses.some(t=>{var n;return(n=e.core.statuses[t.id])==null?void 0:n.avoidsAllAttacks})}const Fl=2,Bl=4;function Au(i,e,t){i.family!=="hollowed_year"||i.isObjectiveTarget||i.usedBorrowedTime||!Ue(i)||i.hp>=i.maxHp*.5||(i.usedBorrowedTime=!0,t.push({type:"PASSIVE_TRIGGERED",side:i.side,unitId:i.unitId,unitName:i.name,passive:"hollowed_year_borrowed_time",detail:"Slips out of the present, then returns faster"}),nn(i,e,t,{id:"borrowed_time_slip",duration:Fl}),nn(i,e,t,{id:"borrowed_haste",duration:Bl}))}function Ol(i,e,t,n){var s;if(!e.phases||e.phases.length===0||!Ue(e))return;const r=e.hp/e.maxHp*100;for(const a of e.phases)if(!e.triggeredPhaseIds.includes(a.id)){if(a.objectivesBrokenAtLeast!==void 0){if(i.objectivesBroken<a.objectivesBrokenAtLeast)continue}else if(r>a.hpBelowPct)continue;if(e.triggeredPhaseIds.push(a.id),n.push({type:"PHASE_CHANGED",side:e.side,unitId:e.unitId,unitName:e.name,phaseId:a.id,banner:a.banner,phaseBackdrop:a.backdrop,phaseSprite:a.sprite}),a.purgeDebuffs&&Zs(e,99,t,n),a.ensureWeather&&((s=i.weather)==null?void 0:s.id)!==a.ensureWeather){const o=t.core.weathers[a.ensureWeather];if(o){const l=t.getWeatherDisplayName(a.ensureWeather);i.weather={id:a.ensureWeather,name:l,roundsRemaining:o.duration},n.push({type:"WEATHER_CHANGED",weatherId:a.ensureWeather,weatherName:l,duration:o.duration,sourceSide:e.side})}}a.script&&(e.script=a.script,e.firedScriptRules=[]),a.yieldsBattle&&e.side==="enemy"&&(i.enemyYielded=!0)}}function Ru(i,e,t,n){if(e.family==="mechanical"&&!e.usedMechanicalRevive){e.usedMechanicalRevive=!0;const r=Math.max(1,Math.round(e.maxHp*.2));e.hp=r,n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"mechanical_failsafe",detail:`Revived with ${r} HP (20% Max HP)`}),n.push({type:"HEAL",side:e.side,unitId:e.unitId,unitName:e.name,amount:r,sourceKind:"passive",hpAfter:e.hp,maxHp:e.maxHp});return}if(e.family==="undead"&&!e.usedUndeadPassive){e.usedUndeadPassive=!0,e.hp=1;const r=i.round+1;nn(e,t,n,{id:"undead_immortal",duration:2,expiresAfterRound:r}),n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"undead_damned",detail:"Returns to unlife for 1 bonus round"});return}if(e.family==="harvest_born"&&!e.usedHarvestBornReseeding){e.usedHarvestBornReseeding=!0,e.hp=1,n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"harvest_born_reseeding",detail:"Reseeds and endures at 1 HP"});return}if(e.trinketId==="breakwater-rivet"&&!e.usedTrinketEndure){e.usedTrinketEndure=!0,e.hp=1;const r=t.getTrinket("breakwater-rivet");n.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"breakwater-rivet",trinketName:(r==null?void 0:r.name)??"Breakwater Rivet",detail:"Endured lethal hit at 1 HP!"});return}if(e.side==="enemy"&&e.isObjectiveTarget&&i.objectiveCount>0){i.objectivesBroken=Math.min(i.objectiveCount,i.objectivesBroken+1),n.push({type:"OBJECTIVE_PROGRESS",broken:i.objectivesBroken,total:i.objectiveCount,unitId:e.unitId,unitName:e.name,label:i.objectiveLabel});for(const r of i.enemy.units)Ol(i,r,t,n);if(i.objectivesBroken<i.objectiveCount){e.hp=e.maxHp,e.statuses=[],e.cooldowns=[0,0,0],e.pendingTelegraph=null;const r=i.enemy.units.findIndex((a,o)=>o!==e.teamIndex&&Ue(a)&&a.invulnerable),s=r!==-1?r:i.enemy.units.findIndex((a,o)=>o!==e.teamIndex&&Ue(a));if(s!==-1&&i.enemy.activeIndex===e.teamIndex){const a=i.enemy.units[s];i.enemy.activeIndex=s,a.enteredRound=i.round,e.holdsStill&&(a.restTurns=e.actedThisRound?1:2,a.pendingTelegraph=null),n.push({type:"UNIT_SWAPPED",side:"enemy",fromIndex:e.teamIndex,toIndex:s,unitId:a.unitId,unitName:a.name,forced:!0})}return}}e.pendingTelegraph=null,e.statuses=[],n.push({type:"UNIT_KO",side:e.side,unitId:e.unitId,unitName:e.name,reason:"damage"})}function mr(i,e,t,n,r,s,a){if(!Ue(e)||e.statuses.some(p=>{var g;return(g=r.core.statuses[p.id])==null?void 0:g.blocksHealing}))return;let o=t;const l=e.trinketId==="cloister-ash-beads",c=!!(a!=null&&a.healer&&a.healer!==e&&a.healer.trinketId==="cloister-ash-beads");(l||c)&&(o*=1.25);const d=e.statuses.some(p=>{const g=r.core.statuses[p.id];return(g==null?void 0:g.ignoresWeather)||(g==null?void 0:g.ignoresWeatherHealing)});if(i.weather&&e.family!=="elemental"&&!d){const p=r.core.weathers[i.weather.id];p!=null&&p.healingMod&&(o*=1+p.healingMod)}const h=Math.max(0,Math.round(o)),u=Math.min(e.maxHp-e.hp,h);e.hp=Math.min(e.maxHp,e.hp+h),s.push({type:"HEAL",side:e.side,unitId:e.unitId,unitName:e.name,amount:u,sourceKind:n,abilityId:a==null?void 0:a.abilityId,statusId:a==null?void 0:a.statusId,hpAfter:e.hp,maxHp:e.maxHp})}function Hr(i,e,t,n,r,s){var o;if(t==="stunned"){if(e.isBoss&&!e.invulnerable)return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"boss"}),!1;if(e.family==="critter")return s.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"critter_elusive",detail:"Immune to Stun"}),s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"critter"}),!1;if(i.weather){const c=r.core.weathers[i.weather.id];if(c!=null&&c.preventStunAndRoot)return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"weather"}),!1}if(e.trinketId==="rail-knot-charm"&&!e.usedTrinketEndure)return e.usedTrinketEndure=!0,s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"stun_immune"}),!1;if(Xn(e,"stun_immune"))return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"stun_immune"}),!1;const l=e.actedThisRound?n+1:n;return nn(e,r,s,{id:t,duration:l}),!0}const a=r.core.statuses[t];if(a!=null&&a.blocksHealing&&(e.unitId==="ashmere:surveyor"||e.statuses.some(l=>{var c;return(c=r.core.statuses[l.id])==null?void 0:c.wardsSeal})))return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"seal_bearer"}),!1;if(a!=null&&a.roots&&(e.family==="critter"||e.trinketId==="wrights-chalk"||!!(i.weather&&((o=r.core.weathers[i.weather.id])!=null&&o.preventStunAndRoot))||e.statuses.some(c=>{var d;return(d=r.core.statuses[c.id])==null?void 0:d.immuneToRoot})))return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"root_immune"}),!1;if(nn(e,r,s,{id:t,duration:n}),a!=null&&a.immuneToRoot){const l=[];for(const c of e.statuses){const d=r.core.statuses[c.id];d!=null&&d.roots?s.push({type:"STATUS_EXPIRED",side:e.side,unitId:e.unitId,unitName:e.name,statusId:c.id,statusName:d.name??c.id}):l.push(c)}e.statuses=l}return!0}function nn(i,e,t,n){const r=i.statuses.find(a=>a.id===n.id);r?(r.duration=n.duration,n.base!==void 0&&(r.base=n.base),n.healPct!==void 0&&(r.healPct=n.healPct),n.family!==void 0&&(r.family=n.family),n.sourcePower!==void 0&&(r.sourcePower=n.sourcePower),n.sourceUnitId!==void 0&&(r.sourceUnitId=n.sourceUnitId),n.expiresAfterRound!==void 0&&(r.expiresAfterRound=n.expiresAfterRound)):i.statuses.push({...n});const s=e.core.statuses[n.id];t.push({type:"STATUS_APPLIED",side:i.side,unitId:i.unitId,unitName:i.name,statusId:n.id,statusName:(s==null?void 0:s.name)??n.id,duration:n.duration})}function Cu(i,e,t){var r;const n=[];for(const s of i.delayedStrikes){if(s.roundsRemaining-=1,s.roundsRemaining>0){n.push(s);continue}const a=lt(i,s.targetSide);if(!Ue(a))continue;if(kl(a,e)){t.push({type:"ATTACK_MISSED",attackerSide:s.sourceSide,attackerId:s.sourceUnitId,targetSide:s.targetSide,targetId:a.unitId,abilityId:s.abilityId,reason:"deflected"});continue}const o=Ct(s.family,a.family),l=hr(s.family,a.family);let c=s.base*(1+s.sourcePower/20)*l;if(i.weather){const d=e.core.weathers[i.weather.id],h=(r=d==null?void 0:d.familyDamageBonus)==null?void 0:r[s.family];h&&(c*=1+h)}Or(i,{sourceSide:s.sourceSide,sourceId:s.sourceUnitId,target:a,rawAmount:c,effectiveness:o,sourceKind:"delayed",abilityId:s.abilityId,pack:e,events:t})}i.delayedStrikes=n}function Iu(i,e,t,n,r){for(const s of[e,t]){const a=lt(i,s);if(!Ue(a))continue;const o=[...a.statuses];for(const c of o){if(!Ue(a))break;const d=n.core.statuses[c.id];if(d){if(d.kind==="dot"&&c.base!==void 0){const h=c.family??"elemental",u=Ct(h,a.family),p=hr(h,a.family),g=c.base*(1+(c.sourcePower??0)/20)*p;Or(i,{sourceSide:oi(s),sourceId:c.sourceUnitId??"dot",target:a,rawAmount:g,effectiveness:u,sourceKind:"dot",statusId:c.id,pack:n,events:r})}else if(d.kind==="hot"&&(c.healPct!==void 0||c.base!==void 0)){const h=c.healPct!==void 0?Math.max(1,Math.round(a.maxHp*c.healPct)):(c.base??0)*(1+(c.sourcePower??0)/20);mr(i,a,h,"hot",n,r,{statusId:c.id})}}}const l=Gt(i,s);for(let c=0;c<l.units.length;c++){if(c===l.activeIndex)continue;const d=l.units[c];if(Ue(d))for(const h of[...d.statuses]){const u=n.core.statuses[h.id];if(!u||u.kind!=="hot"||h.healPct===void 0&&h.base===void 0)continue;const p=h.healPct!==void 0?Math.max(1,Math.round(d.maxHp*h.healPct)):(h.base??0)*(1+(h.sourcePower??0)/20);mr(i,d,p,"hot",n,r,{statusId:h.id})}}}}function Pu(i,e,t,n,r){if(!i.weather)return;const s=n.core.weathers[i.weather.id];if(s!=null&&s.endOfRoundDamage)for(const a of[e,t]){const o=lt(i,a);if(!Ue(o))continue;if(o.family==="elemental"){r.push({type:"PASSIVE_TRIGGERED",side:o.side,unitId:o.unitId,unitName:o.name,passive:"elemental_weatherproof",detail:`Ignored ${i.weather.name} damage`});continue}const l=s.endOfRoundDamage.family,c=Ct(l,o.family),d=hr(l,o.family),h=s.endOfRoundDamage.base*(1+o.level*.25)*d;Or(i,{sourceSide:oi(a),sourceId:`weather:${i.weather.id}`,target:o,rawAmount:h,effectiveness:c,sourceKind:"weather",pack:n,events:r})}i.weather.roundsRemaining-=1,i.weather.roundsRemaining<=0&&(r.push({type:"WEATHER_EXPIRED",weatherId:i.weather.id,weatherName:i.weather.name}),i.weather=null)}function Lu(i,e,t,n,r){for(const s of[e,t]){const a=lt(i,s);if(Ue(a)&&a.family==="humanoid"&&a.dealtDamageThisRound){const o=Math.max(1,Math.round(a.maxHp*.04));r.push({type:"PASSIVE_TRIGGERED",side:a.side,unitId:a.unitId,unitName:a.name,passive:"humanoid_recovery",detail:"Recovered 4% Max HP after attacking"}),mr(i,a,o,"passive",n,r)}}}function Du(i,e,t){const n=[...i.player.units,...i.enemy.units];for(const r of n){for(let l=0;l<3;l++)r.cooldowns[l]>0&&(r.cooldowns[l]=Math.max(0,r.cooldowns[l]-1));if(r.healCooldown>0&&(r.healCooldown=Math.max(0,r.healCooldown-1)),r.dragonkinBuffActive=r.dragonkinBuffPending,r.dragonkinBuffPending=!1,!Ue(r))continue;let s=!1,a=!1;const o=[];for(const l of r.statuses){if(l.id==="undead_immortal"){if(l.expiresAfterRound!==void 0&&i.round>=l.expiresAfterRound){a=!0;const c=e.core.statuses[l.id];t.push({type:"STATUS_EXPIRED",side:r.side,unitId:r.unitId,unitName:r.name,statusId:l.id,statusName:(c==null?void 0:c.name)??l.id});continue}o.push(l);continue}if(l.duration-=1,l.duration<=0){const c=e.core.statuses[l.id];t.push({type:"STATUS_EXPIRED",side:r.side,unitId:r.unitId,unitName:r.name,statusId:l.id,statusName:(c==null?void 0:c.name)??l.id}),l.id==="stunned"&&(s=!0)}else o.push(l)}r.statuses=o,s&&!a&&nn(r,e,t,{id:"stun_immune",duration:2}),a&&(r.hp=0,r.statuses=[],t.push({type:"UNIT_KO",side:r.side,unitId:r.unitId,unitName:r.name,reason:"undead_expired"}))}}function wi(i,e,t){const n=i.player.units.some(Ue),s=!(i.objectiveCount>0&&i.objectivesBroken>=i.objectiveCount)&&!i.enemyYielded&&i.enemy.units.some(Ue);if(n&&s)return!1;const a=n?"player":"enemy";i.phase="FINISHED",i.winner=a;const o=e.getLevelCap(),l=a==="player"?$o(i.player.units.map(c=>({unitId:c.unitId,baseStats:c.baseStats,level:c.level,xp:c.xp,rank:c.rank,hpMultiplier:c.hpMultiplier})),i.xpReward,o).map(c=>{const d=e.book.units[c.unitId];if(d!=null&&d.abilityPool&&c.newLevel>c.oldLevel){const h=d.abilityPool.filter(u=>u.unlockLevel>c.oldLevel&&u.unlockLevel<=c.newLevel).map(u=>u.id);if(h.length>0)return{...c,unlockedAbilityIds:h}}return c}):[];return t.push({type:"BATTLE_END",winner:a,round:i.round,xpResults:l}),!0}const Js="ab-hud-styles",Hl=`
.ab-root {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 600px;
  background: #0d1016;
  color: #eae0d0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 14px;
  line-height: 1.35;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  box-sizing: border-box;
  border-radius: 12px;
  border: 1px solid rgba(154, 124, 78, 0.28);
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.6);
}

/* ── Full-Bleed Enveloping Arena Backdrop ─────────────────────────────────── */
.ab-arena-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.ab-arena-bg-img,
.ab-arena-bg-fade {
  position: absolute;
  top: -4%;
  left: -5%;
  width: 110%;
  height: 108%;
  max-width: none;
  max-height: none;
  object-fit: cover;
  object-position: center 42%;
  display: block;
  transform: translate3d(0, 0, 0);
  will-change: transform, opacity;
}

.ab-arena-fx {
  position: absolute;
  top: -4%;
  left: -5%;
  width: 110%;
  height: 108%;
  pointer-events: none;
}

.ab-arena-bg-img {
  opacity: 0;
  transition: opacity 280ms ease;
}

.ab-arena-bg-img.is-loaded {
  opacity: 1;
}

.ab-arena-bg-fade {
  opacity: 0;
  transition: opacity 450ms ease;
}

.ab-arena-bg-fade.is-visible {
  opacity: 1;
}

.ab-arena-bg-vignette {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      180deg,
      rgba(10, 12, 16, 0.34) 0%,
      rgba(10, 12, 16, 0.04) 22%,
      rgba(10, 12, 16, 0.02) 74%,
      rgba(10, 12, 16, 0.44) 100%
    ),
    radial-gradient(ellipse at 50% 50%, rgba(0, 0, 0, 0) 56%, rgba(8, 10, 14, 0.36) 100%);
}

.ab-root *,
.ab-root *::before,
.ab-root *::after {
  box-sizing: border-box;
}

/* ── Unified Top HUD Bar (Nameplates + Wedged Center Crest + Action Ribbons) ── */
.ab-top-bar {
  position: relative;
  z-index: 20;
  display: flex;
  flex-direction: column;
  padding: calc(8px + env(safe-area-inset-top, 0px)) 10px 4px;
  background: transparent;
  border-bottom: none;
}

.ab-header-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: start;
  gap: 8px;
}

.ab-unit-col {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.ab-center-crest {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding-top: 1px;
  min-width: 72px;
  max-width: 152px;
}

.ab-round-badge {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #c9bca7;
  background: rgba(16, 18, 24, 0.72);
  border: 1px solid rgba(182, 150, 98, 0.36);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 999px;
  padding: 2px 9px;
  white-space: nowrap;
}

.ab-weather-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(24, 34, 42, 0.84);
  border: 1px solid rgba(136, 194, 216, 0.5);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #dcebf2;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.01em;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ab-weather-pill.ab-hidden {
  display: none;
}

.ab-objective-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(54, 42, 20, 0.9);
  border: 1px solid rgba(212, 168, 72, 0.65);
  color: #f3d88b;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.ab-objective-pill.ab-hidden {
  display: none;
}

.ab-weather-turns {
  font-size: 10.5px;
  color: #9ec4d4;
  font-variant-numeric: tabular-nums;
}

.ab-crest-tools {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin-top: 1px;
}

.ab-crest-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 22px;
  padding: 0 7px;
  border-radius: 999px;
  border: 1px solid rgba(182, 150, 98, 0.34);
  background: rgba(16, 18, 24, 0.68);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #d7ccb9;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  touch-action: manipulation;
  transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
}

.ab-crest-btn:hover {
  background: rgba(42, 36, 28, 0.92);
  border-color: #d8a24c;
  color: #fff2d6;
}

.ab-crest-btn.ab-active {
  background: rgba(216, 162, 76, 0.26);
  border-color: #d8a24c;
  color: #f6d598;
}

.ab-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  height: 30px;
  padding: 0 8px;
  border-radius: 7px;
  border: 1px solid rgba(122, 92, 50, 0.45);
  background: rgba(30, 27, 23, 0.92);
  color: #eae0d0;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  touch-action: manipulation;
  transition: background 120ms ease, border-color 120ms ease;
}

.ab-icon-btn:hover {
  background: rgba(48, 41, 33, 0.96);
  border-color: #d8a24c;
}

.ab-icon-btn.ab-active {
  background: rgba(216, 162, 76, 0.22);
  border-color: #d8a24c;
  color: #f6d598;
}

/* ── Symmetrical Unit Frames & Hanging Live Action Ribbons ───────────────── */
.ab-unit-frame {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 7px 9px;
  border-radius: 9px;
  background: rgba(14, 16, 22, 0.66);
  border: 1px solid rgba(182, 150, 98, 0.36);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.38);
  min-width: 0;
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease, box-shadow 140ms ease;
}

.ab-unit-frame:hover,
.ab-unit-frame.ab-log-open {
  border-color: rgba(216, 162, 76, 0.72);
  background: rgba(18, 21, 29, 0.78);
}

.ab-unit-frame.ab-enemy {
  text-align: right;
}

.ab-action-ribbon {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 5px 9px;
  border-radius: 8px;
  background: rgba(12, 15, 22, 0.74);
  border: 1px solid rgba(182, 150, 98, 0.3);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.34);
  cursor: pointer;
  min-width: 0;
  transition: opacity 420ms ease, background 280ms ease, border-color 280ms ease, box-shadow 280ms ease;
}

.ab-action-ribbon.ab-ribbon-player {
  border-left: 3px solid var(--ab-ribbon-accent, #d8a24c);
  text-align: left;
}

.ab-action-ribbon.ab-ribbon-enemy {
  border-right: 3px solid var(--ab-ribbon-accent, #d96b5c);
  text-align: right;
}

.ab-action-ribbon.is-empty {
  display: none;
}

.ab-action-ribbon.is-fresh {
  opacity: 1;
  background: rgba(20, 24, 34, 0.88);
  border-color: rgba(232, 192, 114, 0.62);
  box-shadow: 0 0 0 1px rgba(232, 192, 114, 0.28), 0 6px 18px rgba(0, 0, 0, 0.5);
  animation: ab-ribbon-pop 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.ab-action-ribbon.is-settled {
  opacity: 0.84;
}

.ab-action-ribbon:hover {
  opacity: 1;
  border-color: rgba(216, 162, 76, 0.72);
}

.ab-ribbon-main {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 3px 6px;
  font-size: 11.5px;
  line-height: 1.25;
}

.ab-action-ribbon.ab-ribbon-enemy .ab-ribbon-main {
  justify-content: flex-end;
}

.ab-ribbon-title {
  font-weight: 700;
  color: #f4ead9;
  letter-spacing: 0.01em;
}

.ab-ribbon-outcome {
  font-weight: 600;
  color: #d9cbb6;
  font-variant-numeric: tabular-nums;
}

.ab-ribbon-outcome.ab-tone-strong { color: #86e6a6; }
.ab-ribbon-outcome.ab-tone-weak { color: #e8a092; }
.ab-ribbon-outcome.ab-tone-damage { color: #f6dcb8; }
.ab-ribbon-outcome.ab-tone-heal { color: #7ee29f; }
.ab-ribbon-outcome.ab-tone-status { color: #e8c374; }
.ab-ribbon-outcome.ab-tone-weather { color: #9fd8ef; }
.ab-ribbon-outcome.ab-tone-ko { color: #ff8e7e; }
.ab-ribbon-outcome.ab-tone-telegraph { color: #ffb4a6; }

.ab-ribbon-detail {
  font-size: 10.5px;
  line-height: 1.25;
  color: #b7ab98;
}

@keyframes ab-ribbon-pop {
  0% {
    opacity: 0.35;
    transform: translateY(-4px) scale(0.985);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (max-width: 540px) {
  .ab-top-bar {
    padding: calc(6px + env(safe-area-inset-top, 0px)) 6px 4px;
  }
  .ab-header-grid {
    gap: 5px;
  }
  .ab-center-crest {
    min-width: 58px;
    max-width: 96px;
    gap: 3px;
  }
  .ab-unit-frame {
    padding: 5px 7px;
  }
  .ab-unit-name {
    font-size: 12px;
    min-width: 54px;
  }
  .ab-weather-pill {
    font-size: 9.5px;
    padding: 2px 6px;
  }
  .ab-action-ribbon {
    padding: 4px 6px;
  }
  .ab-ribbon-main {
    font-size: 10.5px;
  }
  .ab-ribbon-detail {
    font-size: 9.5px;
  }
}

.ab-unit-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px 6px;
  min-width: 0;
}

.ab-unit-frame.ab-enemy .ab-unit-header {
  flex-direction: row-reverse;
}

.ab-unit-name {
  font-family: "Iowan Old Style", "Palatino Linotype", Georgia, serif;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.2;
  color: #f3eadb;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 auto;
  min-width: 82px;
}

.ab-unit-level {
  font-size: 11px;
  font-weight: 700;
  color: #d8a24c;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.ab-unit-subrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 3px 6px;
  font-size: 11px;
  color: #a99d8b;
}

.ab-unit-frame.ab-enemy .ab-unit-subrow {
  flex-direction: row-reverse;
}

.ab-inline-statuses {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px;
  min-width: 0;
  flex: 1 1 auto;
}

.ab-inline-statuses:empty {
  display: none;
}

.ab-unit-frame.ab-enemy .ab-inline-statuses {
  justify-content: flex-end;
}

.ab-family-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
  white-space: nowrap;
}

.ab-family-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.ab-first-tag {
  font-size: 10px;
  font-weight: 700;
  color: #f5d488;
  white-space: nowrap;
}

.ab-boss-tag {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(199, 107, 92, 0.25);
  border: 1px solid rgba(217, 107, 92, 0.65);
  color: #f5a69b;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.ab-mastery-badge {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(216, 162, 76, 0.2);
  border: 1px solid rgba(216, 162, 76, 0.65);
  color: #f7dca8;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  flex-shrink: 0;
}

.ab-reserve-pips {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.ab-pip {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid rgba(234, 224, 208, 0.45);
  background: rgba(109, 168, 130, 0.85);
}

.ab-pip.ab-pip-active {
  background: #d8a24c;
  border-color: #f7dca8;
  box-shadow: 0 0 6px rgba(216, 162, 76, 0.65);
}

.ab-pip.ab-pip-ko {
  background: rgba(60, 52, 46, 0.7);
  border-color: rgba(130, 118, 106, 0.4);
}

.ab-hp-track {
  position: relative;
  height: 14px;
  border-radius: 7px;
  background: rgba(14, 12, 10, 0.9);
  border: 1px solid rgba(122, 92, 50, 0.35);
  overflow: hidden;
}

.ab-hp-fill {
  height: 100%;
  background: linear-gradient(90deg, #4f8e66 0%, #6da882 100%);
  transition: width 240ms ease;
}

.ab-hp-fill.ab-hp-mid {
  background: linear-gradient(90deg, #b88234 0%, #d8a24c 100%);
}

.ab-hp-fill.ab-hp-low {
  background: linear-gradient(90deg, #9d4237 0%, #d96b5c 100%);
}

.ab-hp-track.ab-bearing-track {
  border-color: rgba(201, 168, 92, 0.6);
}

.ab-hp-fill.ab-bearing-fill {
  background: linear-gradient(90deg, #7d8288 0%, #a9adb1 55%, #c9a85c 100%);
}

.ab-hp-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  color: #f8f2e8;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.9);
  font-variant-numeric: tabular-nums;
}

.ab-status-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.ab-status-row:empty {
  display: none;
}

.ab-unit-frame.ab-enemy .ab-status-row {
  justify-content: flex-end;
}

.ab-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 0 5px;
  border-radius: 4px;
  font-size: 9.5px;
  font-weight: 700;
  line-height: 1.45;
  background: rgba(45, 39, 33, 0.92);
  border: 1px solid rgba(169, 157, 139, 0.38);
  color: #e2d8c7;
  white-space: nowrap;
}

.ab-status-pill.ab-status-buff,
.ab-status-pill.ab-status-hot {
  border-color: rgba(109, 168, 130, 0.65);
  color: #bce4ca;
}

.ab-status-pill.ab-status-debuff,
.ab-status-pill.ab-status-dot {
  border-color: rgba(217, 107, 92, 0.65);
  color: #f3b8ae;
}

/* ── Stage Viewport (full-card WebGL canvas behind floating HUD) ─────────── */
.ab-stage-wrap {
  position: relative;
  z-index: 10;
  flex: 1 1 auto;
  min-height: 290px;
  overflow: hidden;
  background: transparent;
  pointer-events: none;
}

.ab-stage-wrap > .ab-popover,
.ab-stage-wrap > .ab-drawer-backdrop {
  pointer-events: auto;
}

.ab-stage-slot {
  position: absolute;
  top: 28px;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 5;
  width: 100%;
  pointer-events: none;
}

/* ── Floating Combat Callouts ────────────────────────────────────────────── */
.ab-callouts-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 15;
  overflow: hidden;
}

.ab-callout {
  position: absolute;
  top: 52%;
  transform: translate(-50%, 0);
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: 0.02em;
  white-space: nowrap;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.95), 0 0 2px rgba(0, 0, 0, 1);
  animation: ab-callout-rise 950ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.ab-callout.ab-side-player { left: 26%; }
.ab-callout.ab-side-enemy { left: 74%; }
.ab-callout.ab-side-center { left: 50%; top: 26%; }

.ab-callout-damage { color: #f6e7cf; }
.ab-callout-strong { color: #7ee29f; font-size: 22px; }
.ab-callout-weak { color: #e89c8f; font-size: 17px; }
.ab-callout-heal { color: #7ee29f; }
.ab-callout-miss { color: #b7c2c8; font-style: italic; }
.ab-callout-status { color: #e8c374; font-size: 16px; }
.ab-callout-passive { color: #d8b5ff; font-size: 16px; }
.ab-callout-weather { color: #9fd8ef; font-size: 17px; }

@keyframes ab-callout-rise {
  0% {
    opacity: 0;
    transform: translate(-50%, 10px) scale(0.92);
  }
  18% {
    opacity: 1;
    transform: translate(-50%, -4px) scale(1.04);
  }
  80% {
    opacity: 1;
    transform: translate(-50%, -32px) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -46px) scale(0.96);
  }
}

/* ── Collapsible Tactical Combat Log & Settings Popover ──────────────────── */
.ab-popover {
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 35;
  width: min(360px, calc(100% - 20px));
  border-radius: 10px;
  background: rgba(20, 18, 16, 0.95);
  border: 1px solid rgba(166, 128, 72, 0.55);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  overflow: hidden;
}

.ab-popover.ab-hidden {
  display: none;
}

.ab-popover-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 11px;
  border-bottom: 1px solid rgba(122, 92, 50, 0.35);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #d8a24c;
}

.ab-log-body {
  max-height: 220px;
  overflow-y: auto;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.ab-log-row {
  padding: 3px 6px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.03);
  color: #dfd5c4;
}

.ab-log-row.ab-tone-system {
  text-align: center;
  background: transparent;
  color: #a99d8b;
  font-weight: 600;
  padding-top: 6px;
}

.ab-log-row.ab-tone-strong { color: #8be0a7; }
.ab-log-row.ab-tone-weak { color: #e2a498; }
.ab-log-row.ab-tone-heal { color: #8be0a7; }
.ab-log-row.ab-tone-weather { color: #9fd8ef; }
.ab-log-row.ab-tone-status { color: #e9c983; }
.ab-log-row.ab-tone-ko { color: #f28a7c; font-weight: 700; }

.ab-settings-body {
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
}

.ab-segmented {
  display: inline-flex;
  border-radius: 7px;
  border: 1px solid rgba(122, 92, 50, 0.5);
  overflow: hidden;
  background: rgba(16, 14, 12, 0.85);
}

.ab-segmented button {
  border: 0;
  background: transparent;
  color: #a99d8b;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ab-segmented button.ab-active {
  background: rgba(216, 162, 76, 0.25);
  color: #f6d598;
}

/* ── Ability Tooltip Popover ─────────────────────────────────────────────── */
.ab-tooltip {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 10px;
  z-index: 30;
  max-width: 440px;
  margin: 0 auto;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(21, 18, 15, 0.96);
  border: 1px solid rgba(216, 162, 76, 0.55);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.7);
  pointer-events: none;
}

.ab-tooltip.ab-hidden {
  display: none;
}

.ab-tooltip-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 15px;
  font-weight: 700;
  color: #f5ecdc;
  margin-bottom: 4px;
}

.ab-tooltip-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 11px;
  color: #b8ac98;
  margin-bottom: 6px;
}

.ab-tooltip-desc {
  font-size: 12.5px;
  color: #e4dac9;
  line-height: 1.4;
}

/* ── Bottom Action Dock (floating translucent cards over full-bleed scene) ─ */
.ab-dock {
  position: relative;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 6px 12px calc(12px + env(safe-area-inset-bottom, 0px));
  background: transparent;
  border-top: none;
}

.ab-dock-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  background: rgba(216, 162, 76, 0.14);
  border: 1px solid rgba(216, 162, 76, 0.45);
  color: #f5dca6;
  font-size: 12px;
  font-weight: 600;
}

.ab-dock-banner.ab-hidden {
  display: none;
}

.ab-pass-btn {
  min-height: 44px;
  padding: 6px 14px;
  border-radius: 7px;
  border: 1px solid #d8a24c;
  background: rgba(216, 162, 76, 0.24);
  color: #fbf0d8;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  touch-action: manipulation;
  white-space: nowrap;
}

.ab-pass-btn:hover:not(:disabled) {
  background: rgba(216, 162, 76, 0.38);
}

.ab-dock-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

@media (min-width: 680px) {
  .ab-dock-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.ab-action-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4px;
  min-height: 56px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid rgba(182, 150, 98, 0.44);
  border-left-width: 4px;
  background: linear-gradient(180deg, rgba(16, 18, 24, 0.72) 0%, rgba(12, 14, 20, 0.82) 100%);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.42);
  color: #f2e8d8;
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
  transition: transform 90ms ease, border-color 120ms ease, background 120ms ease;
}

.ab-action-btn:hover:not(:disabled) {
  border-color: #d8a24c;
  background: linear-gradient(180deg, rgba(32, 30, 32, 0.84) 0%, rgba(20, 19, 22, 0.9) 100%);
}

.ab-action-btn:active:not(:disabled) {
  transform: translateY(1px);
}

.ab-action-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.ab-action-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
}

.ab-action-name {
  font-size: 12px;
  font-weight: 700;
  line-height: 1.2;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ab-hotkey {
  font-size: 10px;
  font-weight: 700;
  color: #a99d8b;
  background: rgba(14, 12, 10, 0.7);
  border: 1px solid rgba(122, 92, 50, 0.35);
  border-radius: 4px;
  padding: 1px 5px;
  flex-shrink: 0;
}

.ab-action-badges {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  font-size: 11px;
  color: #a99d8b;
}

.ab-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.25;
}

.ab-badge-strong {
  background: rgba(109, 168, 130, 0.22);
  border: 1px solid rgba(109, 168, 130, 0.65);
  color: #8ee5ac;
}

.ab-badge-weak {
  background: rgba(217, 107, 92, 0.2);
  border: 1px solid rgba(217, 107, 92, 0.6);
  color: #f3a498;
}

.ab-badge-cd {
  background: rgba(130, 118, 106, 0.25);
  border: 1px solid rgba(169, 157, 139, 0.45);
  color: #d4c8b6;
}

.ab-badge-acc {
  background: rgba(136, 194, 216, 0.16);
  border: 1px solid rgba(136, 194, 216, 0.45);
  color: #a9d9ec;
}

.ab-badge-stunned {
  background: rgba(217, 107, 92, 0.28);
  border: 1px solid rgba(217, 107, 92, 0.7);
  color: #ffb8ad;
}

.ab-badge-bonus {
  background: rgba(216, 162, 76, 0.24);
  border: 1px solid rgba(216, 162, 76, 0.7);
  color: #f7d795;
}

.ab-swap-btn {
  border-left-color: #d8a24c;
}

.ab-heal-btn {
  border-left-color: #6da882;
  min-height: 44px;
  grid-column: 1 / -1;
}

@media (min-width: 680px) {
  .ab-heal-btn {
    grid-column: auto;
    min-height: 56px;
  }
}

/* ── Slide-Up Swap Drawer ────────────────────────────────────────────────── */
.ab-drawer-backdrop {
  position: absolute;
  inset: 0;
  z-index: 40;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: rgba(10, 9, 8, 0.62);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
}

.ab-drawer-backdrop.ab-hidden {
  display: none;
}

.ab-drawer {
  background: #1b1814;
  border-top: 1px solid rgba(216, 162, 76, 0.55);
  border-radius: 14px 14px 0 0;
  padding: 12px 12px calc(14px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 75%;
  overflow-y: auto;
  box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.7);
}

.ab-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ab-drawer-title {
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 16px;
  font-weight: 700;
  color: #f3eadb;
}

.ab-swap-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ab-swap-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 52px;
  padding: 9px 11px;
  border-radius: 9px;
  border: 1px solid rgba(122, 92, 50, 0.45);
  background: rgba(34, 29, 24, 0.95);
  color: #f2e8d8;
  cursor: pointer;
  text-align: left;
  width: 100%;
  touch-action: manipulation;
}

.ab-swap-card:hover:not(:disabled) {
  border-color: #d8a24c;
  background: rgba(46, 39, 31, 0.98);
}

.ab-swap-card:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ── Full In-Stage Modal Overlays (Team Select, Victory, Defeat) ─────────── */
.ab-overlay {
  position: absolute;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(14px + env(safe-area-inset-top, 0px)) 12px calc(14px + env(safe-area-inset-bottom, 0px));
  background: rgba(12, 10, 9, 0.84);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.ab-overlay.ab-hidden {
  display: none;
}

.ab-modal {
  width: min(680px, 100%);
  max-height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: #181512;
  border: 1px solid rgba(186, 142, 74, 0.55);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.78);
  overflow: hidden;
}

.ab-modal-header {
  padding: 12px 14px;
  border-bottom: 1px solid rgba(122, 92, 50, 0.35);
  background: rgba(30, 26, 21, 0.95);
}

.ab-modal-kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #d8a24c;
}

.ab-modal-title {
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 20px;
  font-weight: 700;
  color: #f6eedf;
  margin-top: 2px;
}

.ab-modal-body {
  padding: 12px 14px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-modal-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid rgba(122, 92, 50, 0.35);
  background: rgba(24, 20, 17, 0.95);
}

.ab-footer-lead {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1 1 200px;
}

.ab-footer-lead-main {
  font-size: 12px;
  font-weight: 700;
  color: #f4dfb0;
}

.ab-footer-lead-sub {
  font-size: 10.5px;
  color: #a99d8b;
}

.ab-footer-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.ab-color-key {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  padding: 5px 9px;
  border-radius: 7px;
  background: rgba(14, 16, 22, 0.72);
  border: 1px solid rgba(154, 130, 90, 0.24);
  font-size: 10.5px;
  color: #cfc4b2;
}

.ab-key-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}

.ab-key-swatch {
  width: 4px;
  height: 12px;
  border-radius: 2px;
  display: inline-block;
}

.ab-lead-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(216, 162, 76, 0.28);
  border: 1px solid rgba(236, 192, 108, 0.85);
  color: #ffebb8;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
}

.ab-reserve-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(120, 114, 106, 0.2);
  border: 1px solid rgba(169, 157, 139, 0.35);
  color: #beb29f;
  font-size: 9.5px;
  font-weight: 700;
  white-space: nowrap;
}

.ab-make-lead-btn {
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid rgba(216, 162, 76, 0.55);
  background: rgba(216, 162, 76, 0.14);
  color: #f4d69a;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}

.ab-make-lead-btn:hover {
  background: rgba(216, 162, 76, 0.3);
}

.ab-roster-toolbar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}

.ab-btn-primary {
  min-height: 44px;
  padding: 9px 18px;
  border-radius: 8px;
  border: 1px solid #d8a24c;
  background: linear-gradient(180deg, #c68e3b 0%, #9b6b24 100%);
  color: #16120e;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  touch-action: manipulation;
}

.ab-btn-primary:hover:not(:disabled) {
  filter: brightness(1.08);
}

.ab-btn-primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.ab-btn-secondary {
  min-height: 44px;
  padding: 9px 16px;
  border-radius: 8px;
  border: 1px solid rgba(169, 157, 139, 0.45);
  background: rgba(36, 31, 26, 0.95);
  color: #eae0d0;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  touch-action: manipulation;
}

.ab-btn-secondary:hover {
  border-color: #d8a24c;
}

.ab-enemy-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(14, 12, 10, 0.65);
  border: 1px solid rgba(122, 92, 50, 0.25);
}

.ab-enemy-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(39, 34, 28, 0.9);
  font-size: 12px;
  color: #e4dac9;
}

.ab-intel-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ab-section-label {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #c9a76a;
}

.ab-intel-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 11px;
  border-radius: 9px;
  background: rgba(14, 17, 24, 0.85);
  border: 1px solid rgba(136, 166, 198, 0.3);
  border-left: 3px solid var(--ab-intel-accent, #d96b5c);
}

.ab-intel-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.ab-intel-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 14px;
  font-weight: 700;
  color: #f5ecdc;
}

.ab-intel-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.ab-intel-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.25;
}

.ab-intel-pill-good {
  background: rgba(109, 168, 130, 0.2);
  border: 1px solid rgba(109, 168, 130, 0.58);
  color: #93e8b1;
}

.ab-intel-pill-warn {
  background: rgba(217, 107, 92, 0.2);
  border: 1px solid rgba(217, 107, 92, 0.58);
  color: #f8b3a8;
}

.ab-intel-pill-info {
  background: rgba(136, 194, 216, 0.16);
  border: 1px solid rgba(136, 194, 216, 0.45);
  color: #b4e0f2;
}

.ab-intel-pill-trait {
  background: rgba(216, 162, 76, 0.14);
  border: 1px solid rgba(216, 162, 76, 0.42);
  color: #ebd4a4;
}

.ab-intel-moves {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 5px;
  margin-top: 2px;
}

.ab-intel-move {
  padding: 5px 7px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(160, 146, 124, 0.2);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ab-intel-move-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 700;
  color: #f1e6d4;
}

.ab-intel-move-desc {
  font-size: 10px;
  line-height: 1.3;
  color: #b7ab98;
}

.ab-roster-moves-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
  width: 100%;
  margin-top: 5px;
  padding-top: 6px;
  border-top: 1px solid rgba(154, 130, 90, 0.2);
}

@media (max-width: 520px) {
  .ab-roster-moves-strip {
    grid-template-columns: 1fr;
  }
}

.ab-roster-move-mini {
  padding: 4px 6px;
  border-radius: 6px;
  background: rgba(16, 14, 12, 0.65);
  border: 1px solid rgba(130, 110, 82, 0.25);
  border-left: 3px solid var(--ab-move-accent, #8f8578);
  display: flex;
  flex-direction: column;
  gap: 1px;
  text-align: left;
}

.ab-roster-move-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  font-size: 11px;
  font-weight: 700;
  color: #efe4d2;
}

.ab-roster-move-desc {
  font-size: 9.5px;
  line-height: 1.25;
  color: #a99d8b;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ab-roster-card {
  flex-direction: column;
  align-items: stretch;
}

.ab-roster-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
}

.ab-roster-matchups {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 3px;
}

.ab-pick-move-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
  gap: 6px;
}

.ab-pick-move-card {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 6px 8px;
  border-radius: 7px;
  border: 1px solid rgba(122, 92, 50, 0.42);
  border-left: 3px solid var(--ab-move-accent, #d8a24c);
  background: rgba(34, 29, 23, 0.95);
  color: #e6dccb;
  text-align: left;
  cursor: pointer;
}

.ab-pick-move-card.ab-active {
  border-color: #d8a24c;
  border-left-color: var(--ab-move-accent, #8f8578);
  background: rgba(216, 162, 76, 0.18);
  color: #fff2d6;
}

.ab-pick-move-card:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.ab-roster-grid {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ab-roster-card {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 5px;
  min-height: 52px;
  padding: 9px 11px;
  border-radius: 9px;
  border: 1px solid rgba(122, 92, 50, 0.35);
  background: rgba(31, 27, 22, 0.92);
  color: #eae0d0;
  cursor: pointer;
  text-align: left;
  width: 100%;
  touch-action: manipulation;
}

.ab-roster-card.ab-selected {
  border-color: #d8a24c;
  background: rgba(216, 162, 76, 0.14);
}

.ab-roster-card:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.ab-roster-slot-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid rgba(169, 157, 139, 0.45);
  font-size: 12px;
  font-weight: 800;
  color: #a99d8b;
  flex-shrink: 0;
}

.ab-roster-card.ab-selected .ab-roster-slot-num {
  background: #d8a24c;
  border-color: #f4d69e;
  color: #16120e;
}

.ab-notice-banner {
  padding: 7px 10px;
  border-radius: 7px;
  background: rgba(216, 162, 76, 0.14);
  border: 1px solid rgba(216, 162, 76, 0.45);
  color: #f5dba5;
  font-size: 12px;
}

.ab-xp-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ab-xp-row {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 9px 11px;
  border-radius: 8px;
  background: rgba(31, 27, 22, 0.92);
  border: 1px solid rgba(122, 92, 50, 0.35);
}

.ab-xp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ab-levelup-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(109, 168, 130, 0.24);
  border: 1px solid rgba(109, 168, 130, 0.7);
  color: #98ebb5;
  font-size: 11px;
  font-weight: 700;
}

.ab-xp-bar {
  height: 7px;
  border-radius: 999px;
  background: rgba(14, 12, 10, 0.85);
  overflow: hidden;
}

.ab-xp-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #b88234 0%, #e5b762 100%);
}

.ab-stat-deltas {
  font-size: 11.5px;
  color: #a8dfb9;
}

.ab-move-unlock {
  font-size: 11.5px;
  padding: 5px 8px;
  border-radius: 6px;
  background: rgba(216, 162, 76, 0.16);
  border: 1px solid rgba(216, 162, 76, 0.45);
  color: #f6ddb0;
}

.ab-roster-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ab-loadout-toggle {
  align-self: flex-end;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid rgba(186, 142, 74, 0.45);
  background: rgba(31, 27, 22, 0.92);
  color: #e6c68a;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.ab-loadout-panel {
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(22, 19, 15, 0.96);
  border: 1px solid rgba(122, 92, 50, 0.4);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ab-loadout-section-title {
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #b7a893;
}

.ab-pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.ab-pick-pill {
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid rgba(122, 92, 50, 0.45);
  background: rgba(36, 31, 25, 0.95);
  color: #e6dccb;
  font-size: 11.5px;
  cursor: pointer;
}

.ab-pick-pill.ab-active {
  border-color: #d8a24c;
  background: rgba(216, 162, 76, 0.24);
  color: #fff2d6;
  font-weight: 700;
}

.ab-pick-pill:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.ab-status-telegraph {
  background: rgba(210, 74, 58, 0.28);
  border: 1px solid rgba(235, 108, 92, 0.85);
  color: #ffd5ce;
  font-weight: 800;
}

.ab-status-trinket {
  background: rgba(216, 162, 76, 0.2);
  border: 1px solid rgba(216, 162, 76, 0.65);
  color: #f7dfa9;
}
`;function zl(){if(typeof document>"u"||document.getElementById(Js))return;const i=document.createElement("style");i.id=Js,i.textContent=Hl,document.head.appendChild(i)}const wn=fr;function Gl(i,e,t=!1){const n=lt(i,"player"),r=lt(i,"enemy"),s=Kt(i,"player",e);return[0,1,2].map(o=>{const l=n.abilities[o],c=e.getAbility(l),d=js(i,n,r,c,e),h=n.cooldowns[o]??0,p=kr(c)?d.effectiveness:"neutral",g=t||i.phase!=="AWAITING_ACTION"||!s.canUseAbility[o];return{slot:o,hotkey:String(o+1),ability:c,familyName:e.getFamilyDisplayName(c.family),effectiveness:p,accuracy:d.accuracy,cooldown:h,estimatedDamage:d.estimatedDamage,conditionMet:d.conditionMet,disabled:g,stunned:s.isStunned}})}function Uu(i,e,t=!1){const n=lt(i,"player"),r=Kt(i,"player",e),s=e.core.abilities.field_draught,a=s==null?void 0:s.effects.find(l=>l.kind==="heal"),o=Math.round(((a==null?void 0:a.healPct)??.35)*100);return{healAmount:Gs(n,e),healPctLabel:o,cooldown:n.healCooldown,stunned:r.isStunned,disabled:t||i.phase!=="AWAITING_ACTION"||!r.canHeal}}function Vl(i,e){return e.targetAlly?i.player.units.filter(Ue).length>1:!1}function Wl(i,e,t,n=3){const r=Math.max(1,Math.min(n,i.length)),s=c=>!t||c.hp>0,a=new Map;for(const c of i)a.set(c.unitId,c);const o=[],l=new Set;for(const c of e){if(o.length>=r)break;if(l.has(c))continue;const d=a.get(c);d&&s(d)&&(o.push(c),l.add(c))}if(o.length===0)for(const c of i){if(o.length>=r)break;!l.has(c.unitId)&&s(c)&&(o.push(c.unitId),l.add(c.unitId))}return o}function Xl(i,e,t,n={}){const r=`Rd ${e} · `;switch(i.type){case"ROUND_START":return{round:i.round,text:`— Round ${i.round} (${i.firstSide==="player"?"Your":"Enemy"} initiative${i.speedTie?", tie-break":""}) —`,tone:"system"};case"ABILITY_USED":return{round:e,text:`${r}${i.unitName} uses ${i.abilityName}`,tone:"neutral"};case"DAMAGE":{const s=i.effectiveness==="strong"?" (Strong ▲)":i.effectiveness==="weak"?" (Weak ▼)":"",a=i.totalHits&&i.totalHits>1?` [${i.hitIndex??1}/${i.totalHits}]`:"",o=[];i.amplifiedByHowl&&o.push("2× Amp"),i.cappedByMagic&&o.push("Magic Cap"),i.reducedByBoss&&o.push("Boss DR"),i.reducedBySandstorm&&o.push("Squall DR");const l=o.length>0?` · ${o.join(", ")}`:"",c=i.sourceKind==="dot"?"DoT":i.sourceKind==="weather"?"Weather":i.sourceKind==="delayed"?"Delayed strike":"",d=c?`${c} → `:"→ ",h=n.bearingDuel&&i.targetSide==="enemy"?`loses ${i.amount} Bearing`:`takes ${i.amount} dmg`;return{round:e,text:`${r}${d}${i.targetName} ${h}${a}${s}${l}`,tone:i.effectiveness==="strong"?"strong":i.effectiveness==="weak"?"weak":"damage"}}case"HEAL":return{round:e,text:`${r}${i.unitName} restores +${i.amount} HP`,tone:"heal"};case"ATTACK_MISSED":return{round:e,text:i.reason==="deflected"?`${r}Attack deflected!`:`${r}Attack missed!`,tone:"neutral"};case"STATUS_APPLIED":return{round:e,text:`${r}${i.unitName} afflicted with ${i.statusName} (${i.duration} rd${i.duration===1?"":"s"})`,tone:"status"};case"STATUS_EXPIRED":return{round:e,text:`${r}${i.statusName} fades from ${i.unitName}`,tone:"neutral"};case"STATUS_IMMUNE":return{round:e,text:`${r}${i.unitName} resists ${i.statusId} (${i.reason})`,tone:"status"};case"WEATHER_CHANGED":{const s=t.getWeatherDisplayName(i.weatherId)||i.weatherName;return{round:e,text:`${r}Weather shifts to ${s} (${i.duration} rds)`,tone:"weather"}}case"WEATHER_EXPIRED":{const s=t.getWeatherDisplayName(i.weatherId)||i.weatherName;return{round:e,text:`${r}${s} clears`,tone:"weather"}}case"DELAYED_STRIKE_QUEUED":return{round:e,text:`${r}${i.abilityName} looms (${i.roundsRemaining} rd${i.roundsRemaining===1?"":"s"})`,tone:"status"};case"PASSIVE_TRIGGERED":return{round:e,text:`${r}${i.unitName} triggers ${Hs(i.passive)}${i.detail?` (${i.detail})`:""}`,tone:"status"};case"TRINKET_TRIGGERED":return{round:e,text:`${r}${i.trinketName} (${i.unitName}) — ${i.detail}`,tone:"status"};case"PHASE_CHANGED":return{round:e,text:`— ${i.banner} —`,tone:"ko"};case"TELEGRAPH_STARTED":return{round:e,text:`${r}⚠ ${i.unitName} charges ${i.label}!`,tone:"ko"};case"TELEGRAPH_CANCELLED":return{round:e,text:`${r}${i.unitName}'s ${i.label} interrupted (${i.reason})!`,tone:"status"};case"UNIT_SWAPPED":return{round:e,text:`${r}${i.side==="player"?"You send":"Foe sends"} in ${i.unitName}${i.forced?" (forced)":""}`,tone:"neutral"};case"TURN_PASSED":return{round:e,text:`${r}${i.unitName} passes the turn`,tone:"neutral"};case"TURN_SKIPPED":return{round:e,text:`${r}${i.unitName} is stunned and skips turn`,tone:"status"};case"UNIT_KO":return n.bearingDuel&&i.side==="enemy"?{round:e,text:`${r}${i.unitName} lowers their blade and yields.`,tone:"system"}:{round:e,text:`${r}${i.unitName} falls!`,tone:"ko"};case"OBJECTIVE_PROGRESS":return{round:e,text:`${r}${i.unitName} shattered! (${i.label}: ${i.broken} / ${i.total})`,tone:"system"};case"BATTLE_END":return{round:i.round,text:i.winner==="player"?"— Victory! —":"— Defeat —",tone:"system"};case"FORCED_SWAP_REQUIRED":return null}}function $l(i,e,t,n={}){const r=[];let s=e;for(let a=0;a<i.length;a++){const o=i[a];o.type==="ROUND_START"&&(s=o.round);const l=i[a+1];if(o.type==="ABILITY_USED"&&l&&l.type==="DAMAGE"&&l.sourceKind==="ability"&&(!l.totalHits||l.totalHits<=1)){const d=l.effectiveness==="strong"?" (Strong ▲)":l.effectiveness==="weak"?" (Weak ▼)":"",h=n.bearingDuel&&l.targetSide==="enemy"?"Bearing":"dmg";r.push({round:s,text:`Rd ${s} · ${o.unitName} uses ${o.abilityName} → ${l.amount} ${h}${d}`,tone:l.effectiveness==="strong"?"strong":l.effectiveness==="weak"?"weak":"damage"}),a+=1;continue}const c=Xl(o,s,t,n);c&&r.push(c)}return r}const ql=["","I","II","III","IV","V","VI","VII","VIII"];function Yl(i,e=!1){return e?null:ql[ar(i)]||null}function jl(i){const e=ql[i];if(!e)return null;const t=i>=7?"master's":i>=5?"seasoned":i>=3?"steady":"small";return`Mastery Rank ${e} — a ${t} boost to Power and Speed`}const Nu={humanoid:"Recovery: heals 4% HP when dealing damage",dragonkin:"Execution: +50% damage next round below 50% HP",flying:"Swiftness: +50% Speed above 50% HP",undead:"Damned: fights 1 extra round at 0 HP",critter:"Elusive: Immune to Stun & Root",magic:"Spellshield: single hits capped at 35% max HP",elemental:"Weatherproof: Immune to weather effects",beast:"Enrage: +25% damage below 50% HP",aquatic:"Purity: takes half damage from DoTs",mechanical:"Fail-Safe: revives once at 20% HP",brass_automaton:"Wound-Spring: revives once at 20% HP",harvest_born:"Reseeding: survives one lethal blow at 1 HP",hollowed_year:"Borrowed Time: slips time once below 50% HP",court_clockwork:"Chime-Wound: resists burst while wound",glass_frozen:"Brittle-Shell: fractures for bonus impact once cracked",unnamed_echo:"Borrowed Name: hits Mortal / Fae-Court foes hard",drag_wrought:"Undertow: its hits root the target for a round",wind_born:"Gust-Shell: halves the first hit it takes each round",sky_beast:"Thermal-Pack: +20% damage in any weather but the Becalm",assessor_clerk:"Lead-Stamped: -15% damage from debuffed attackers",ledger_construct:"Iron-Bound: -15% damage from direct hits (DoTs bypass)",chalk_echo:"Smudge: +15% damage vs debuffed targets"};function Qs(i,e){const t=[];i.priority>0&&t.push("Priority"),i.cooldown>0&&t.push(`CD ${i.cooldown}r`);for(const n of i.effects)if(n.kind==="setWeather"){const r=e.getWeatherDisplayName(n.weatherId)||n.weatherId;t.push(`Weather: ${r}`)}else if(n.kind==="heal")t.push("Heal");else if(n.kind==="deflect")t.push("Deflect");else if(n.kind==="dot")t.push("DoT");else if(n.kind==="hot")t.push("Regen");else if(n.kind==="cleanse")t.push("Cleanse");else if(n.kind==="dispel")t.push("Dispel");else if(n.kind==="multiHit")t.push(n.minHits===n.maxHits?`${n.maxHits}× Hits`:`${n.minHits}–${n.maxHits}× Hits`);else if(n.kind==="applyStatus"){const r=e.core.statuses[n.statusId];r!=null&&r.avoidsAllAttacks?t.push("Deflect"):r!=null&&r.preventsAbilities?t.push("Stun"):(r==null?void 0:r.kind)==="dot"?t.push("DoT"):(r==null?void 0:r.kind)==="hot"?t.push("Regen"):r&&t.push(r.name)}else n.kind==="delayedHit"&&t.push("Delayed Strike");return Array.from(new Set(t))}function Kl(i,e){return i.enemies.map(t=>{const n=e.getUnit(t.unitId),r=!!(n.isBoss||i.isBoss),s=new Set,a=new Set;for(const m of mn){const f=Ct(m,n.family),S=e.getFamilyDisplayName(m);f==="strong"&&s.add(S),f==="weak"&&a.add(S)}const o=Os[n.family],l=e.getFamilyDisplayName(o.strongAgainst),c=e.getFamilyDisplayName(o.weakAgainst),d=[];if(r){const m=Math.round((i.bossDamageReduction??0)*100);d.push(m>0?`Boss: -${m}% dmg taken · Resistant to Stun`:"Boss · Resistant to Stun")}t.invulnerable&&d.push("Unmoved: break objectives first"),t.isObjectiveTarget&&d.push("Objective Target: focus to progress victory");const h=Nu[n.family];h&&d.push(h);const u=new Set,p=new Set;if(t.script)for(const m of t.script)m.action.type==="TELEGRAPH"&&m.action.abilityId?(u.add(m.action.abilityId),p.add(m.action.abilityId)):m.action.type==="ABILITY"&&m.action.abilityId&&p.add(m.action.abilityId);u.size>0&&d.push("Telegraphs heavy strike (bring Deflect or Swap-Brace)");for(const m of t.phases??[]){const f=m.purgeDebuffs?" (purges debuffs)":"",S=m.objectivesBrokenAtLeast;if(typeof S=="number"&&S>0){const v=i.objectiveLabel??"Objectives broken";d.push(`Phase Shift at ${v}: ${S}${f}`)}else d.push(`Phase Shift below ${m.hpBelowPct}% HP${f}`)}const _=Array.from(new Set([...n.abilities,...p])).map(m=>{const f=e.getAbility(m),S=Qs(f,e);return u.has(m)&&!S.includes("Telegraphed")&&S.unshift("Telegraphed"),{id:f.id,name:f.name,family:f.family,familyName:e.getFamilyDisplayName(f.family),tags:S,description:f.description}});return{unitId:n.id,name:n.name,level:t.level,family:n.family,familyName:e.getFamilyDisplayName(n.family),isBoss:r,weakToAttackFamilies:Array.from(s),resistsAttackFamilies:Array.from(a),dealsStrongTo:l,dealsWeakTo:c,traits:d,abilities:_}})}function ea(i,e,t,n){const r=t.enemies.map(_=>n.getUnit(_.unitId)),s=t.enemies.some(_=>{var m;return!!((m=_.script)!=null&&m.some(f=>f.action.type==="TELEGRAPH"))}),a=r.some(_=>_.abilities.some(m=>n.getAbility(m).effects.some(f=>f.kind==="setWeather")));let o=0,l=!1,c=!1,d=!1;const h=e.map(_=>{const m=n.getAbility(_),f=kr(m);let S="neutral";if(f&&r.length>0){const v=r.map(x=>Ct(m.family,x.family));v.includes("strong")?(S="strong",o++):v.every(x=>x==="weak")&&(S="weak")}for(const v of m.effects)if((v.kind==="heal"||v.kind==="hot")&&(c=!0),v.kind==="setWeather"&&(d=!0),v.kind==="deflect"&&(l=!0),v.kind==="applyStatus"){const x=n.core.statuses[v.statusId];x!=null&&x.avoidsAllAttacks&&(l=!0),(x==null?void 0:x.kind)==="hot"&&(c=!0)}return{id:m.id,name:m.name,family:m.family,familyName:n.getFamilyDisplayName(m.family),tags:Qs(m,n),description:m.description,effectiveness:f?S:void 0}}),u=[],p=r.some(_=>Ct(_.family,i)==="strong");return r.some(_=>Ct(_.family,i)==="weak")&&!p?u.push({label:"🛡 Resists Foe (-33%)",tone:"good"}):p&&u.push({label:"⚠ Vulnerable (+50%)",tone:"warn"}),o>0&&u.push({label:o>1?`▲ ${o} Strong Moves`:"▲ Strong Move",tone:"good"}),s&&l&&u.push({label:"✦ Counters Charge",tone:"good"}),a&&d&&u.push({label:"✦ Weather Counter",tone:"info"}),c&&u.push({label:"✚ Team Heal",tone:"info"}),{badges:u,moveSummaries:h}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ta="174",ku=0,Zl=1,Fu=2,Jl=1,Ql=2,An=3,$n=0,Bt=1,Vt=2,qn=0,Ai=1,zr=2,ec=3,tc=4,Bu=5,li=100,Ou=101,Hu=102,zu=103,Gu=104,Vu=200,Wu=201,Xu=202,$u=203,na=204,ia=205,qu=206,Yu=207,ju=208,Ku=209,Zu=210,Ju=211,Qu=212,eh=213,th=214,ra=0,sa=1,aa=2,Ri=3,oa=4,la=5,ca=6,da=7,nc=0,nh=1,ih=2,Yn=0,rh=1,sh=2,ah=3,ic=4,oh=5,lh=6,ch=7,rc=300,Ci=301,Ii=302,ua=303,ha=304,Gr=306,fa=1e3,Rn=1001,pa=1002,rn=1003,dh=1004,Vr=1005,sn=1006,ma=1007,jn=1008,Cn=1009,sc=1010,ac=1011,gr=1012,ga=1013,ci=1014,In=1015,_r=1016,_a=1017,ba=1018,Pi=1020,oc=35902,lc=1021,cc=1022,an=1023,dc=1024,uc=1025,Li=1026,Di=1027,hc=1028,xa=1029,fc=1030,va=1031,ya=1033,Wr=33776,Xr=33777,$r=33778,qr=33779,Sa=35840,Ma=35841,Ea=35842,Ta=35843,wa=36196,Aa=37492,Ra=37496,Ca=37808,Ia=37809,Pa=37810,La=37811,Da=37812,Ua=37813,Na=37814,ka=37815,Fa=37816,Ba=37817,Oa=37818,Ha=37819,za=37820,Ga=37821,Yr=36492,Va=36494,Wa=36495,pc=36283,Xa=36284,$a=36285,qa=36286,uh=3200,hh=3201,fh=0,ph=1,Kn="",Tt="srgb",Ui="srgb-linear",jr="linear",ot="srgb",Ni=7680,mc=519,mh=512,gh=513,_h=514,gc=515,bh=516,xh=517,vh=518,yh=519,_c=35044,bc="300 es",Pn=2e3,Kr=2001;class ki{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ya=Math.PI/180,ja=180/Math.PI;function br(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Sh(i,e){return(i%e+e)%e}function Ka(i,e,t){return(1-t)*i+t*e}function xr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ke{constructor(e,t,n,r,s,a,o,l,c){ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],g=n[8],_=r[0],m=r[3],f=r[6],S=r[1],v=r[4],x=r[7],w=r[2],A=r[5],R=r[8];return s[0]=a*_+o*S+l*w,s[3]=a*m+o*v+l*A,s[6]=a*f+o*x+l*R,s[1]=c*_+d*S+h*w,s[4]=c*m+d*v+h*A,s[7]=c*f+d*x+h*R,s[2]=u*_+p*S+g*w,s[5]=u*m+p*v+g*A,s[8]=u*f+p*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*s*d+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,u=o*l-d*s,p=c*s-a*l,g=t*h+n*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*c-d*n)*_,e[2]=(o*n-r*a)*_,e[3]=u*_,e[4]=(d*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Za.makeScale(e,t)),this}rotate(e){return this.premultiply(Za.makeRotation(-e)),this}translate(e,t){return this.premultiply(Za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Za=new ke;function xc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mh(){const i=vr("canvas");return i.style.display="block",i}const vc={};function di(i){i in vc||(vc[i]=!0,console.warn(i))}function Eh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Th(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wh(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const yc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ah(){const i={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(r.r=Ln(r.r),r.g=Ln(r.g),r.b=Ln(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(r.r=Fi(r.r),r.g=Fi(r.g),r.b=Fi(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Kn?jr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ui]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:yc,fromXYZ:Sc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:yc,fromXYZ:Sc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}const Qe=Ah();function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class Rh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bi===void 0&&(Bi=vr("canvas")),Bi.width=e.width,Bi.height=e.height;const n=Bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ln(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ln(t[n]/255)*255):t[n]=Ln(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ch=0;class Ja{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Qa(r[a].image)):s.push(Qa(r[a]))}else s=Qa(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ih=0;class Pt extends ki{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=Rn,r=Rn,s=sn,a=jn,o=an,l=Cn,c=Pt.DEFAULT_ANISOTROPY,d=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=br(),this.name="",this.source=new Ja(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fa:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fa:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null,Pt.DEFAULT_MAPPING=rc,Pt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,r=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,x=(p+1)/2,w=(f+1)/2,A=(d+u)/4,R=(h+_)/4,k=(g+m)/4;return v>x&&v>w?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=A/n,s=R/n):x>w?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=A/r,s=k/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=R/s,r=k/s),this.set(n,r,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-_)/S,this.z=(u-d)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ph extends ki{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Pt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ja(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends Ph{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Mc extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lh extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yr{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],d=n[r+2],h=n[r+3];const u=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==u||c!==p||d!==g){let m=1-o;const f=l*u+c*p+d*g+h*_,S=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const w=Math.sqrt(v),A=Math.atan2(w,f*S);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}const x=o*S;if(l=l*m+u*x,c=c*m+p*x,d=d*m+g*x,h=h*m+_*x,m===1-o){const w=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=w,c*=w,d*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],d=n[r+3],h=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+d*h+l*p-c*u,e[t+1]=l*g+d*u+c*h-o*p,e[t+2]=c*g+d*p+o*u-l*h,e[t+3]=d*g-o*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(r/2),h=o(s/2),u=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"YZX":this._x=u*d*h+c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h-u*p*g;break;case"XZY":this._x=u*d*h-c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-n*c,this._z=s*d+a*c+n*l-r*o,this._w=a*d-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,n=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ec.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),d=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*d,this.y=n+l*d+o*c-s*h,this.z=r+l*h+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eo.copy(this).projectOnVector(e),this.sub(eo)}reflect(e){return this.sub(eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new G,Ec=new yr;class Sr{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(s,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),Jr.subVectors(this.max,Mr),Oi.subVectors(e.a,Mr),Hi.subVectors(e.b,Mr),zi.subVectors(e.c,Mr),Zn.subVectors(Hi,Oi),Jn.subVectors(zi,Hi),hi.subVectors(Oi,zi);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-hi.z,hi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,hi.z,0,-hi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-hi.y,hi.x,0];return!to(t,Oi,Hi,zi,Jr)||(t=[1,0,0,0,1,0,0,0,1],!to(t,Oi,Hi,zi,Jr))?!1:(Qr.crossVectors(Zn,Jn),t=[Qr.x,Qr.y,Qr.z],to(t,Oi,Hi,zi,Jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Dn=[new G,new G,new G,new G,new G,new G,new G,new G],on=new G,Zr=new Sr,Oi=new G,Hi=new G,zi=new G,Zn=new G,Jn=new G,hi=new G,Mr=new G,Jr=new G,Qr=new G,fi=new G;function to(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){fi.fromArray(i,s);const o=r.x*Math.abs(fi.x)+r.y*Math.abs(fi.y)+r.z*Math.abs(fi.z),l=e.dot(fi),c=t.dot(fi),d=n.dot(fi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Dh=new Sr,Er=new G,no=new G;class io{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dh.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);const t=Er.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Er,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(no)),this.expandByPoint(Er.copy(e.center).sub(no))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new G,ro=new G,es=new G,Qn=new G,so=new G,ts=new G,ao=new G;class Uh{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ro.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(ro);const s=e.distanceTo(t)*.5,a=-this.direction.dot(es),o=Qn.dot(this.direction),l=-Qn.dot(es),c=Qn.lengthSq(),d=Math.abs(1-a*a);let h,u,p,g;if(d>0)if(h=a*l-o,u=a*o-l,g=s*d,h>=0)if(u>=-g)if(u<=g){const _=1/d;h*=_,u*=_,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*s+o)),u=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(h=Math.max(0,-(a*s+o)),u=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c);else u=a>0?-s:s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ro).addScaledVector(es,u),p}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const n=Un.dot(this.direction),r=Un.dot(Un)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),d>=0?(s=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,r,s){so.subVectors(t,e),ts.subVectors(n,e),ao.crossVectors(so,ts);let a=this.direction.dot(ao),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,e);const l=o*this.direction.dot(ts.crossVectors(Qn,ts));if(l<0)return null;const c=o*this.direction.dot(so.cross(Qn));if(c<0||l+c>a)return null;const d=-o*Qn.dot(ao);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,n,r,s,a,o,l,c,d,h,u,p,g,_,m){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,d,h,u,p,g,_,m)}set(e,t,n,r,s,a,o,l,c,d,h,u,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Gi.setFromMatrixColumn(e,0).length(),s=1/Gi.setFromMatrixColumn(e,1).length(),a=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=a*d,p=a*h,g=o*d,_=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*d,p=l*h,g=c*d,_=c*h;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*d,p=l*h,g=c*d,_=c*h;t[0]=u-_*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*d,p=a*h,g=o*d,_=o*h;t[0]=l*d,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-u*h,t[8]=g*h+p,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*h+g,t[10]=u-_*h}else if(e.order==="XZY"){const u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+_,t[5]=a*d,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*d,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nh,e,kh)}lookAt(e,t,n){const r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),ei.crossVectors(n,Wt),ei.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),ei.crossVectors(n,Wt)),ei.normalize(),ns.crossVectors(Wt,ei),r[0]=ei.x,r[4]=ns.x,r[8]=Wt.x,r[1]=ei.y,r[5]=ns.y,r[9]=Wt.y,r[2]=ei.z,r[6]=ns.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],S=n[3],v=n[7],x=n[11],w=n[15],A=r[0],R=r[4],k=r[8],E=r[12],M=r[1],P=r[5],U=r[9],z=r[13],q=r[2],j=r[6],X=r[10],V=r[14],B=r[3],te=r[7],se=r[11],me=r[15];return s[0]=a*A+o*M+l*q+c*B,s[4]=a*R+o*P+l*j+c*te,s[8]=a*k+o*U+l*X+c*se,s[12]=a*E+o*z+l*V+c*me,s[1]=d*A+h*M+u*q+p*B,s[5]=d*R+h*P+u*j+p*te,s[9]=d*k+h*U+u*X+p*se,s[13]=d*E+h*z+u*V+p*me,s[2]=g*A+_*M+m*q+f*B,s[6]=g*R+_*P+m*j+f*te,s[10]=g*k+_*U+m*X+f*se,s[14]=g*E+_*z+m*V+f*me,s[3]=S*A+v*M+x*q+w*B,s[7]=S*R+v*P+x*j+w*te,s[11]=S*k+v*U+x*X+w*se,s[15]=S*E+v*z+x*V+w*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+s*l*h-r*c*h-s*o*u+n*c*u+r*o*p-n*l*p)+_*(+t*l*p-t*c*u+s*a*u-r*a*p+r*c*d-s*l*d)+m*(+t*c*h-t*o*p-s*a*h+n*a*p+s*o*d-n*c*d)+f*(-r*o*d-t*l*h+t*o*u+r*a*h-n*a*u+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],S=h*m*c-_*u*c+_*l*p-o*m*p-h*l*f+o*u*f,v=g*u*c-d*m*c-g*l*p+a*m*p+d*l*f-a*u*f,x=d*_*c-g*h*c+g*o*p-a*_*p-d*o*f+a*h*f,w=g*h*l-d*_*l-g*o*u+a*_*u+d*o*m-a*h*m,A=t*S+n*v+r*x+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=S*R,e[1]=(_*u*s-h*m*s-_*r*p+n*m*p+h*r*f-n*u*f)*R,e[2]=(o*m*s-_*l*s+_*r*c-n*m*c-o*r*f+n*l*f)*R,e[3]=(h*l*s-o*u*s-h*r*c+n*u*c+o*r*p-n*l*p)*R,e[4]=v*R,e[5]=(d*m*s-g*u*s+g*r*p-t*m*p-d*r*f+t*u*f)*R,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*f-t*l*f)*R,e[7]=(a*u*s-d*l*s+d*r*c-t*u*c-a*r*p+t*l*p)*R,e[8]=x*R,e[9]=(g*h*s-d*_*s-g*n*p+t*_*p+d*n*f-t*h*f)*R,e[10]=(a*_*s-g*o*s+g*n*c-t*_*c-a*n*f+t*o*f)*R,e[11]=(d*o*s-a*h*s-d*n*c+t*h*c+a*n*p-t*o*p)*R,e[12]=w*R,e[13]=(d*_*r-g*h*r+g*n*u-t*_*u-d*n*m+t*h*m)*R,e[14]=(g*o*r-a*_*r-g*n*l+t*_*l+a*n*m-t*o*m)*R,e[15]=(a*h*r-d*o*r+d*n*l-t*h*l-a*n*u+t*o*u)*R,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+n,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,h=o+o,u=s*c,p=s*d,g=s*h,_=a*d,m=a*h,f=o*h,S=l*c,v=l*d,x=l*h,w=n.x,A=n.y,R=n.z;return r[0]=(1-(_+f))*w,r[1]=(p+x)*w,r[2]=(g-v)*w,r[3]=0,r[4]=(p-x)*A,r[5]=(1-(u+f))*A,r[6]=(m+S)*A,r[7]=0,r[8]=(g+v)*R,r[9]=(m-S)*R,r[10]=(1-(u+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Gi.set(r[0],r[1],r[2]).length();const a=Gi.set(r[4],r[5],r[6]).length(),o=Gi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ln.copy(this);const c=1/s,d=1/a,h=1/o;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=d,ln.elements[5]*=d,ln.elements[6]*=d,ln.elements[8]*=h,ln.elements[9]*=h,ln.elements[10]*=h,t.setFromRotationMatrix(ln),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Pn){const l=this.elements,c=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),u=(n+r)/(n-r);let p,g;if(o===Pn)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Kr)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Pn){const l=this.elements,c=1/(t-e),d=1/(n-r),h=1/(a-s),u=(t+e)*c,p=(n+r)*d;let g,_;if(o===Pn)g=(a+s)*h,_=-2*h;else if(o===Kr)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gi=new G,ln=new mt,Nh=new G(0,0,0),kh=new G(1,1,1),ei=new G,ns=new G,Wt=new G,Tc=new mt,wc=new yr;class Nn{constructor(e=0,t=0,n=0,r=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],h=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wc.setFromEuler(this),this.setFromQuaternion(wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class Ac{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fh=0;const Rc=new G,Vi=new yr,kn=new mt,is=new G,Tr=new G,Bh=new G,Oh=new yr,Cc=new G(1,0,0),Ic=new G(0,1,0),Pc=new G(0,0,1),Lc={type:"added"},Hh={type:"removed"},Wi={type:"childadded",child:null},oo={type:"childremoved",child:null};class At extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new G,t=new Nn,n=new yr,r=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new ke}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(Cc,e)}rotateY(e){return this.rotateOnAxis(Ic,e)}rotateZ(e){return this.rotateOnAxis(Pc,e)}translateOnAxis(e,t){return Rc.copy(e).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cc,e)}translateY(e){return this.translateOnAxis(Ic,e)}translateZ(e){return this.translateOnAxis(Pc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?is.copy(e):is.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Tr,is,this.up):kn.lookAt(is,Tr,this.up),this.quaternion.setFromRotationMatrix(kn),r&&(kn.extractRotation(r.matrixWorld),Vi.setFromRotationMatrix(kn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hh),oo.child=e,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Bh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Oh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}At.DEFAULT_UP=new G(0,1,0),At.DEFAULT_MATRIX_AUTO_UPDATE=!0,At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new G,Fn=new G,lo=new G,Bn=new G,Xi=new G,$i=new G,Dc=new G,co=new G,uo=new G,ho=new G,fo=new pt,po=new pt,mo=new pt;class dn{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),cn.subVectors(e,t),r.cross(cn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){cn.subVectors(r,t),Fn.subVectors(n,t),lo.subVectors(e,t);const a=cn.dot(cn),o=cn.dot(Fn),l=cn.dot(lo),c=Fn.dot(Fn),d=Fn.dot(lo),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const u=1/h,p=(c*l-o*d)*u,g=(a*d-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),mo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fo,s.x),a.addScaledVector(po,s.y),a.addScaledVector(mo,s.z),a}static isFrontFacing(e,t,n,r){return cn.subVectors(n,t),Fn.subVectors(e,t),cn.cross(Fn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),cn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Xi.subVectors(r,n),$i.subVectors(s,n),co.subVectors(e,n);const l=Xi.dot(co),c=$i.dot(co);if(l<=0&&c<=0)return t.copy(n);uo.subVectors(e,r);const d=Xi.dot(uo),h=$i.dot(uo);if(d>=0&&h<=d)return t.copy(r);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Xi,a);ho.subVectors(e,s);const p=Xi.dot(ho),g=$i.dot(ho);if(g>=0&&p<=g)return t.copy(s);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector($i,o);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return Dc.subVectors(s,r),o=(h-d)/(h-d+(p-g)),t.copy(r).addScaledVector(Dc,o);const f=1/(m+_+u);return a=_*f,o=u*f,t.copy(n).addScaledVector(Xi,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},rs={h:0,s:0,l:0};function go(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<.16666666666666666?i+(e-i)*6*t:t<.5?e:t<.6666666666666666?i+(e-i)*6*(.6666666666666666-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Qe.workingColorSpace){if(e=Sh(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=go(a,s,e+.3333333333333333),this.g=go(a,s,e),this.b=go(a,s,e-.3333333333333333)}return Qe.toWorkingColorSpace(this,r),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const n=Uc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Qe.fromWorkingColorSpace(Lt.copy(this),e),Math.round(qe(Lt.r*255,0,255))*65536+Math.round(qe(Lt.g*255,0,255))*256+Math.round(qe(Lt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Lt.copy(this),t);const n=Lt.r,r=Lt.g,s=Lt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Tt){Qe.fromWorkingColorSpace(Lt.copy(this),e);const t=Lt.r,n=Lt.g,r=Lt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(rs);const n=Ka(ti.h,rs.h,t),r=Ka(ti.s,rs.s,t),s=Ka(ti.l,rs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new Ge;Ge.NAMES=Uc;let zh=0;class wr extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=br(),this.name="",this.type="Material",this.blending=Ai,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ri&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xn extends wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new G,ss=new tt;let Gh=0;class vn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ss.fromBufferAttribute(this,t),ss.applyMatrix3(e),this.setXY(t,ss.x,ss.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_c&&(e.usage=this.usage),e}}class Nc extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class kc extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Dt extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Vh=0;const Zt=new mt,_o=new At,qi=new G,Xt=new Sr,Ar=new Sr,wt=new G;class yn extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xc(e)?kc:Nc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Xt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Xt.min,Ar.min),Xt.expandByPoint(wt),wt.addVectors(Xt.max,Ar.max),Xt.expandByPoint(wt)):(Xt.expandByPoint(Ar.min),Xt.expandByPoint(Ar.max))}Xt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)wt.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(e,c),wt.add(qi)),r=Math.max(r,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new G,l[k]=new G;const c=new G,d=new G,h=new G,u=new tt,p=new tt,g=new tt,_=new G,m=new G;function f(k,E,M){c.fromBufferAttribute(n,k),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(s,k),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,M),d.sub(c),h.sub(c),p.sub(u),g.sub(u);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(P),o[k].add(_),o[E].add(_),o[M].add(_),l[k].add(m),l[E].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let k=0,E=S.length;k<E;++k){const M=S[k],P=M.start,U=M.count;for(let z=P,q=P+U;z<q;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const v=new G,x=new G,w=new G,A=new G;function R(k){w.fromBufferAttribute(r,k),A.copy(w);const E=o[k];v.copy(E),v.sub(w.multiplyScalar(w.dot(E))).normalize(),x.crossVectors(A,E);const P=x.dot(l[k])<0?-1:1;a.setXYZW(k,v.x,v.y,v.z,P)}for(let k=0,E=S.length;k<E;++k){const M=S[k],P=M.start,U=M.count;for(let z=P,q=P+U;z<q;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const r=new G,s=new G,a=new G,o=new G,l=new G,c=new G,d=new G,h=new G;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let f=0;f<d;f++)u[g++]=c[p++]}return new vn(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yn,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],h=s[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fc=new mt,pi=new Uh,as=new io,Bc=new G,os=new G,ls=new G,cs=new G,bo=new G,ds=new G,Oc=new G,us=new G;class yt extends At{constructor(e=new yn,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ds.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],h=s[l];d!==0&&(bo.fromBufferAttribute(h,e),a?ds.addScaledVector(bo,d):ds.addScaledVector(bo.sub(t),d))}t.add(ds)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(s),pi.copy(e.ray).recast(e.near),!(as.containsPoint(pi.origin)===!1&&(pi.intersectSphere(as,Bc)===null||pi.origin.distanceToSquared(Bc)>(e.far-e.near)**2))&&(Fc.copy(s).invert(),pi.copy(e.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,w=v;x<w;x+=3){const A=o.getX(x),R=o.getX(x+1),k=o.getX(x+2);r=hs(this,f,e,n,c,d,h,A,R,k),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const S=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);r=hs(this,a,e,n,c,d,h,S,v,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,w=v;x<w;x+=3){const A=x,R=x+1,k=x+2;r=hs(this,f,e,n,c,d,h,A,R,k),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const S=m,v=m+1,x=m+2;r=hs(this,a,e,n,c,d,h,S,v,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Wh(i,e,t,n,r,s,a,o){let l;if(e.side===Bt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===$n,o),l===null)return null;us.copy(o),us.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(us);return c<t.near||c>t.far?null:{distance:c,point:us.clone(),object:i}}function hs(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,os),i.getVertexPosition(l,ls),i.getVertexPosition(c,cs);const d=Wh(i,e,t,n,os,ls,cs,Oc);if(d){const h=new G;dn.getBarycoord(Oc,os,ls,cs,h),r&&(d.uv=dn.getInterpolatedAttribute(r,o,l,c,h,new tt)),s&&(d.uv1=dn.getInterpolatedAttribute(s,o,l,c,h,new tt)),a&&(d.normal=dn.getInterpolatedAttribute(a,o,l,c,h,new G),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new G,materialIndex:0};dn.getNormal(os,ls,cs,u.normal),d.face=u,d.barycoord=h}return d}class Rr extends yn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(h,2));function g(_,m,f,S,v,x,w,A,R,k,E){const M=x/R,P=w/k,U=x/2,z=w/2,q=A/2,j=R+1,X=k+1;let V=0,B=0;const te=new G;for(let se=0;se<X;se++){const me=se*P-z;for(let Re=0;Re<j;Re++){const Ve=Re*M-U;te[_]=Ve*S,te[m]=me*v,te[f]=q,c.push(te.x,te.y,te.z),te[_]=0,te[m]=0,te[f]=A>0?1:-1,d.push(te.x,te.y,te.z),h.push(Re/R),h.push(1-se/k),V+=1}}for(let se=0;se<k;se++)for(let me=0;me<R;me++){const Re=u+me+j*se,Ve=u+me+j*(se+1),Z=u+(me+1)+j*(se+1),re=u+(me+1)+j*se;l.push(Re,Ve,re),l.push(Ve,Z,re),B+=6}o.addGroup(p,B,E),p+=B,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Yi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Nt(i){const e={};for(let t=0;t<i.length;t++){const n=Yi(i[t]);for(const r in n)e[r]=n[r]}return e}function Xh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const $h={clone:Yi,merge:Nt};var qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qh,this.fragmentShader=Yh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=Xh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class zc extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new G,Gc=new tt,Vc=new tt;class Jt extends zc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,Gc,Vc),t.subVectors(Vc,Gc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ya*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ji=-90,Ki=1;class jh extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jt(ji,Ki,e,t);r.layers=this.layers,this.add(r);const s=new Jt(ji,Ki,e,t);s.layers=this.layers,this.add(s);const a=new Jt(ji,Ki,e,t);a.layers=this.layers,this.add(a);const o=new Jt(ji,Ki,e,t);o.layers=this.layers,this.add(o);const l=new Jt(ji,Ki,e,t);l.layers=this.layers,this.add(l);const c=new Jt(ji,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wc extends Pt{constructor(e,t,n,r,s,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Ci,super(e,t,n,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kh extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Wc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Rr(5,5,5),s=new ni({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:qn});s.uniforms.tEquirect.value=t;const a=new yt(r,s),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=sn),new jh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class ri extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zh={type:"move"};class xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zh)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class vo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new vo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jh extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yo=new G,Qh=new G,ef=new ke;class mi{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=yo.subVectors(n,t).cross(Qh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(yo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ef.getNormalMatrix(e),r=this.coplanarPoint(yo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new io,fs=new G;class So{constructor(e=new mi,t=new mi,n=new mi,r=new mi,s=new mi,a=new mi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],d=r[5],h=r[6],u=r[7],p=r[8],g=r[9],_=r[10],m=r[11],f=r[12],S=r[13],v=r[14],x=r[15];if(n[0].setComponents(l-s,u-c,m-p,x-f).normalize(),n[1].setComponents(l+s,u+c,m+p,x+f).normalize(),n[2].setComponents(l+a,u+d,m+g,x+S).normalize(),n[3].setComponents(l-a,u-d,m-g,x-S).normalize(),n[4].setComponents(l-o,u-h,m-_,x-v).normalize(),t===Pn)n[5].setComponents(l+o,u+h,m+_,x+v).normalize();else if(t===Kr)n[5].setComponents(o,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(fs.x=r.normal.x>0?e.max.x:e.min.x,fs.y=r.normal.y>0?e.max.y:e.min.y,fs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cr extends Pt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xc extends Pt{constructor(e,t,n,r,s,a,o,l,c,d=Li){if(d!==Li&&d!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Li&&(n=ci),n===void 0&&d===Di&&(n=Pi),super(null,r,s,a,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ja(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mo extends yn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new G,d=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const p=n+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(o,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class On extends yn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,d=l+1,h=e/o,u=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<d;f++){const S=f*u-a;for(let v=0;v<c;v++){const x=v*h-s;g.push(x,-S,0),_.push(0,0,1),m.push(v/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){const v=S+c*f,x=S+c*(f+1),w=S+1+c*(f+1),A=S+1+c*f;p.push(v,x,A),p.push(x,w,A)}this.setIndex(p),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.width,e.height,e.widthSegments,e.heightSegments)}}class Eo extends yn{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],d=[];let h=e;const u=(t-e)/r,p=new G,g=new tt;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const f=s+m/n*a;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}h+=u}for(let _=0;_<r;_++){const m=_*(n+1);for(let f=0;f<n;f++){const S=f+m,v=S,x=S+n+1,w=S+n+2,A=S+1;o.push(v,x,A),o.push(x,w,A)}}this.setIndex(o),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ps extends yn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],h=new G,u=new G,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const S=[],v=f/n;let x=0;f===0&&a===0?x=.5/t:f===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const A=w/t;h.x=-e*Math.cos(r+A*s)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(r+A*s)*Math.sin(a+v*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(A+x,1-v),S.push(c++)}d.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){const v=d[f][S+1],x=d[f][S],w=d[f+1][S],A=d[f+1][S+1];(f!==0||a>0)&&p.push(v,x,A),(f!==n-1||l<Math.PI)&&p.push(x,w,A)}this.setIndex(p),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class tf extends wr{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class nf extends wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rf extends wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const $c={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class sf{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}}const af=new sf;class To{constructor(e){this.manager=e!==void 0?e:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}To.DEFAULT_MATERIAL_NAME="__DEFAULT";class of extends To{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=$c.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=vr("img");function l(){d(),$c.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){d(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class lf extends To{constructor(e){super(e)}load(e,t,n,r){const s=new Pt,a=new of(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class qc extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class cf extends qc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const wo=new mt,Yc=new G,jc=new G;class df{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new So,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Yc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yc),jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jc),t.updateMatrixWorld(),wo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kc extends zc{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class uf extends df{constructor(){super(new Kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zc extends qc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new uf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class hf extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}function Jc(i,e,t,n){const r=ff(n);switch(t){case lc:return i*e;case dc:return i*e;case uc:return i*e*2;case hc:return i*e/r.components*r.byteLength;case xa:return i*e/r.components*r.byteLength;case fc:return i*e*2/r.components*r.byteLength;case va:return i*e*2/r.components*r.byteLength;case cc:return i*e*3/r.components*r.byteLength;case an:return i*e*4/r.components*r.byteLength;case ya:return i*e*4/r.components*r.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $r:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ma:case Ta:return Math.max(i,16)*Math.max(e,8)/4;case Sa:case Ea:return Math.max(i,8)*Math.max(e,8)/2;case wa:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yr:case Va:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pc:case Xa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $a:case qa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ff(i){switch(i){case Cn:case sc:return{byteLength:1,components:1};case gr:case ac:case _r:return{byteLength:2,components:1};case _a:case ba:return{byteLength:2,components:4};case ci:case ga:case In:return{byteLength:4,components:1};case oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ta}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ta);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qc(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function pf(i){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,np=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ap=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,op=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_p=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ep=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Oe={alphahash_fragment:mf,alphahash_pars_fragment:gf,alphamap_fragment:_f,alphamap_pars_fragment:bf,alphatest_fragment:xf,alphatest_pars_fragment:vf,aomap_fragment:yf,aomap_pars_fragment:Sf,batching_pars_vertex:Mf,batching_vertex:Ef,begin_vertex:Tf,beginnormal_vertex:wf,bsdfs:Af,iridescence_fragment:Rf,bumpmap_pars_fragment:Cf,clipping_planes_fragment:If,clipping_planes_pars_fragment:Pf,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Df,color_fragment:Uf,color_pars_fragment:Nf,color_pars_vertex:kf,color_vertex:Ff,common:Bf,cube_uv_reflection_fragment:Of,defaultnormal_vertex:Hf,displacementmap_pars_vertex:zf,displacementmap_vertex:Gf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Wf,colorspace_fragment:Xf,colorspace_pars_fragment:$f,envmap_fragment:qf,envmap_common_pars_fragment:Yf,envmap_pars_fragment:jf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:op,envmap_vertex:Zf,fog_vertex:Jf,fog_pars_vertex:Qf,fog_fragment:ep,fog_pars_fragment:tp,gradientmap_pars_fragment:np,lightmap_pars_fragment:ip,lights_lambert_fragment:rp,lights_lambert_pars_fragment:sp,lights_pars_begin:ap,lights_toon_fragment:lp,lights_toon_pars_fragment:cp,lights_phong_fragment:dp,lights_phong_pars_fragment:up,lights_physical_fragment:hp,lights_physical_pars_fragment:fp,lights_fragment_begin:pp,lights_fragment_maps:mp,lights_fragment_end:gp,logdepthbuf_fragment:_p,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:vp,map_fragment:yp,map_pars_fragment:Sp,map_particle_fragment:Mp,map_particle_pars_fragment:Ep,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Ap,morphcolor_vertex:Rp,morphnormal_vertex:Cp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Pp,normal_fragment_begin:Lp,normal_fragment_maps:Dp,normal_pars_fragment:Up,normal_pars_vertex:Np,normal_vertex:kp,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Bp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:zp,opaque_fragment:Gp,packing:Vp,premultiplied_alpha_fragment:Wp,project_vertex:Xp,dithering_fragment:$p,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:Qp,skinbase_vertex:em,skinning_pars_vertex:tm,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:rm,specularmap_pars_fragment:sm,tonemapping_fragment:am,tonemapping_pars_fragment:om,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:dm,uv_pars_vertex:um,uv_vertex:hm,worldpos_vertex:fm,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},oe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Sn={basic:{uniforms:Nt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Nt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Nt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Nt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Nt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Nt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Nt([oe.points,oe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Nt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Nt([oe.common,oe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Nt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Nt([oe.sprite,oe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Nt([oe.common,oe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Nt([oe.lights,oe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Sn.physical={uniforms:Nt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const ms={r:0,b:0,g:0},_i=new Nn,pm=new mt;function mm(i,e,t,n,r,s,a){const o=new Ge(0);let l=s===!0?0:1,c,d,h=null,u=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1;const w=g(v);w===null?f(o,l):w&&w.isColor&&(f(w,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){const w=g(x);w&&(w.isCubeTexture||w.mapping===Gr)?(d===void 0&&(d=new yt(new Rr(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Yi(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,R,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),_i.copy(x.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(_i)),d.material.toneMapped=Qe.getTransfer(w.colorSpace)!==ot,(h!==w||u!==w.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,h=w,u=w.version,p=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new yt(new On(2,2),new ni({name:"BackgroundMaterial",uniforms:Yi(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(w.colorSpace)!==ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,u=w.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,x){v.getRGB(ms,Hc(i)),n.buffers.color.setClear(ms.r,ms.g,ms.b,x,a)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(o,l)},render:_,addToRenderList:m,dispose:S}}function gm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(M,P,U,z,q){let j=!1;const X=h(z,U,P);s!==X&&(s=X,c(s.object)),j=p(M,z,U,q),j&&g(M,z,U,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,x(M,P,U,z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function h(M,P,U){const z=U.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let j=q[P.id];j===void 0&&(j={},q[P.id]=j);let X=j[z];return X===void 0&&(X=u(l()),j[z]=X),X}function u(M){const P=[],U=[],z=[];for(let q=0;q<t;q++)P[q]=0,U[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,P,U,z){const q=s.attributes,j=P.attributes;let X=0;const V=U.getAttributes();for(const B in V)if(V[B].location>=0){const se=q[B];let me=j[B];if(me===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),se===void 0||se.attribute!==me||me&&se.data!==me.data)return!0;X++}return s.attributesNum!==X||s.index!==z}function g(M,P,U,z){const q={},j=P.attributes;let X=0;const V=U.getAttributes();for(const B in V)if(V[B].location>=0){let se=j[B];se===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(se=M.instanceColor));const me={};me.attribute=se,se&&se.data&&(me.data=se.data),q[B]=me,X++}s.attributes=q,s.attributesNum=X,s.index=z}function _(){const M=s.newAttributes;for(let P=0,U=M.length;P<U;P++)M[P]=0}function m(M){f(M,0)}function f(M,P){const U=s.newAttributes,z=s.enabledAttributes,q=s.attributeDivisors;U[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),q[M]!==P&&(i.vertexAttribDivisor(M,P),q[M]=P)}function S(){const M=s.newAttributes,P=s.enabledAttributes;for(let U=0,z=P.length;U<z;U++)P[U]!==M[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function v(M,P,U,z,q,j,X){X===!0?i.vertexAttribIPointer(M,P,U,q,j):i.vertexAttribPointer(M,P,U,z,q,j)}function x(M,P,U,z){_();const q=z.attributes,j=U.getAttributes(),X=P.defaultAttributeValues;for(const V in j){const B=j[V];if(B.location>=0){let te=q[V];if(te===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),te!==void 0){const se=te.normalized,me=te.itemSize,Re=e.get(te);if(Re===void 0)continue;const Ve=Re.buffer,Z=Re.type,re=Re.bytesPerElement,ge=Z===i.INT||Z===i.UNSIGNED_INT||te.gpuType===ga;if(te.isInterleavedBufferAttribute){const le=te.data,Ee=le.stride,Xe=te.offset;if(le.isInstancedInterleavedBuffer){for(let Ae=0;Ae<B.locationSize;Ae++)f(B.location+Ae,le.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ae=0;Ae<B.locationSize;Ae++)m(B.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let Ae=0;Ae<B.locationSize;Ae++)v(B.location+Ae,me/B.locationSize,Z,se,Ee*re,(Xe+me/B.locationSize*Ae)*re,ge)}else{if(te.isInstancedBufferAttribute){for(let le=0;le<B.locationSize;le++)f(B.location+le,te.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let le=0;le<B.locationSize;le++)m(B.location+le);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let le=0;le<B.locationSize;le++)v(B.location+le,me/B.locationSize,Z,se,me*re,me/B.locationSize*le*re,ge)}}else if(X!==void 0){const se=X[V];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(B.location,se);break;case 3:i.vertexAttrib3fv(B.location,se);break;case 4:i.vertexAttrib4fv(B.location,se);break;default:i.vertexAttrib1fv(B.location,se)}}}}S()}function w(){k();for(const M in n){const P=n[M];for(const U in P){const z=P[U];for(const q in z)d(z[q].object),delete z[q];delete P[U]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const U in P){const z=P[U];for(const q in z)d(z[q].object),delete z[q];delete P[U]}delete n[M.id]}function R(M){for(const P in n){const U=n[P];if(U[M.id]===void 0)continue;const z=U[M.id];for(const q in z)d(z[q].object),delete z[q];delete U[M.id]}}function k(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:k,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function _m(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,h){h!==0&&(i.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function o(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];t.update(p,n,1)}function l(c,d,h,u){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*u[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function bm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==an&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const k=R===_r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==In&&!k)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:w,maxSamples:A}}function xm(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new mi,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{const S=s?0:n,v=S*4;let x=f.clippingState||null;l.value=x,x=d(g,u,v,p);for(let w=0;w!==v;++w)x[w]=t[w];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,x=p;v!==_;++v,x+=4)a.copy(h[v]).applyMatrix4(S,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function vm(i){let e=new WeakMap;function t(a,o){return o===ua?a.mapping=Ci:o===ha&&(a.mapping=Ii),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ua||o===ha)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Kh(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Zi=4,ed=[.125,.215,.35,.446,.526,.582],bi=20,Ao=new Kc,td=new Ge;let Ro=null,Co=0,Io=0,Po=!1;const xi=(1+Math.sqrt(5))/2,Ji=1/xi,nd=[new G(-xi,Ji,0),new G(xi,Ji,0),new G(-Ji,0,xi),new G(Ji,0,xi),new G(0,xi,-Ji),new G(0,xi,Ji),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],ym=new G;class id{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=ym}=s;Ro=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ro,Co,Io),this._renderer.xr.enabled=Po,e.scissorTest=!1,gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ci||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ro=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:_r,format:an,colorSpace:Ui,depthBuffer:!1},r=rd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sm(s)),this._blurMaterial=Mm(s,e,t)}return r}_compileMaterial(e){const t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,Ao)}_sceneToCubeUV(e,t,n,r,s){const l=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(td),h.toneMapping=Yn,h.autoClear=!1;const g=new xn({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),_=new yt(new Rr,g);let m=!1;const f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,m=!0):(g.color.copy(td),m=!0);for(let S=0;S<6;S++){const v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[S],s.y,s.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[S]));const x=this._cubeSize;gs(r,v*x,S>2?x:0,x,x),h.setRenderTarget(r),m&&h.render(_,l),h.render(e,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Ci||e.mapping===Ii;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;gs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ao)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=nd[(r-s-1)%nd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new yt(this._lodPlanes[r],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*bi-1),_=s/g,m=isFinite(s)?1+Math.floor(d*_):bi;m>bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const f=[];let S=0;for(let R=0;R<bi;++R){const k=R/_,E=Math.exp(-k*k/2);f.push(E),R===0?S+=E:R<m&&(S+=2*E)}for(let R=0;R<f.length;R++)f[R]=f[R]/S;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;const x=this._sizeLods[r],w=3*x*(r>v-Zi?r-v+Zi:0),A=4*(this._cubeSize-x);gs(t,w,A,3*x,2*x),l.setRenderTarget(t),l.render(h,Ao)}}function Sm(i){const e=[],t=[],n=[];let r=i;const s=i-Zi+1+ed.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Zi?l=ed[a-i+Zi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,_=3,m=2,f=1,S=new Float32Array(_*g*p),v=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,k=A>2?0:-1,E=[R,k,0,R+2/3,k,0,R+2/3,k+1,0,R,k,0,R+2/3,k+1,0,R,k+1,0];S.set(E,_*g*A),v.set(u,m*g*A);const M=[A,A,A,A,A,A];x.set(M,f*g*A)}const w=new yn;w.setAttribute("position",new vn(S,_)),w.setAttribute("uv",new vn(v,m)),w.setAttribute("faceIndex",new vn(x,f)),e.push(w),r>Zi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function rd(i,e,t){const n=new ui(i,e,t);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Mm(i,e,t){const n=new Float32Array(bi),r=new G(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function sd(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function ad(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Lo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Em(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ua||l===ha,d=l===Ci||l===Ii;if(c||d){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new id(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||d&&p&&r(p)?(t===null&&(t=new id(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Tm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&di("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function wm(i,e,t,n){const r={},s=new WeakMap;function a(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];const p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(h){const u=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const S=p.array;_=p.version;for(let v=0,x=S.length;v<x;v+=3){const w=S[v+0],A=S[v+1],R=S[v+2];u.push(w,A,A,R,R,w)}}else if(g!==void 0){const S=g.array;_=g.version;for(let v=0,x=S.length/3-1;v<x;v+=3){const w=v+0,A=v+1,R=v+2;u.push(w,A,A,R,R,w)}}else return;const m=new(xc(u)?kc:Nc)(u,1);m.version=_;const f=s.get(h);f&&e.remove(f),s.set(h,m)}function d(h){const u=s.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Am(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,s,u*a),t.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,u*a,g),t.update(p,n,g))}function d(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function h(u,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,_,0,g);let f=0;for(let S=0;S<g;S++)f+=p[S]*_[S];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Rm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Cm(i,e,t){const n=new WeakMap,r=new pt;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let E=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let v=0;p===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=o.attributes.position.count*v,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const A=new Float32Array(x*w*4*h),R=new Mc(A,x,w,h);R.type=In,R.needsUpdate=!0;const k=v*4;for(let M=0;M<h;M++){const P=m[M],U=f[M],z=S[M],q=x*w*4*M;for(let j=0;j<P.count;j++){const X=j*k;p===!0&&(r.fromBufferAttribute(P,j),A[q+X+0]=r.x,A[q+X+1]=r.y,A[q+X+2]=r.z,A[q+X+3]=0),g===!0&&(r.fromBufferAttribute(U,j),A[q+X+4]=r.x,A[q+X+5]=r.y,A[q+X+6]=r.z,A[q+X+7]=0),_===!0&&(r.fromBufferAttribute(z,j),A[q+X+8]=r.x,A[q+X+9]=r.y,A[q+X+10]=r.z,A[q+X+11]=z.itemSize===4?r.w:1)}}u={count:h,texture:R,size:new tt(x,w)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Im(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const od=new Pt,ld=new Xc(1,1),cd=new Mc,dd=new Lh,ud=new Wc,hd=[],fd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function Qi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=hd[r];if(s===void 0&&(s=new Float32Array(r),hd[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _s(i,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function Dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function Um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function Nm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;gd.set(n),i.uniformMatrix2fv(this.addr,!1,gd),Mt(t,n)}}function km(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),Mt(t,n)}}function Fm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;pd.set(n),i.uniformMatrix4fv(this.addr,!1,pd),Mt(t,n)}}function Bm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function Gm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function Wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function Xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function $m(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ld.compareFunction=gc,s=ld):s=od,t.setTexture2D(e||s,r)}function qm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||dd,r)}function Ym(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ud,r)}function jm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||cd,r)}function Km(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return Um;case 35674:return Nm;case 35675:return km;case 35676:return Fm;case 5124:case 35670:return Bm;case 35667:case 35671:return Om;case 35668:case 35672:return Hm;case 35669:case 35673:return zm;case 5125:return Gm;case 36294:return Vm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return jm}}function Zm(i,e){i.uniform1fv(this.addr,e)}function Jm(i,e){const t=Qi(e,this.size,2);i.uniform2fv(this.addr,t)}function Qm(i,e){const t=Qi(e,this.size,3);i.uniform3fv(this.addr,t)}function eg(i,e){const t=Qi(e,this.size,4);i.uniform4fv(this.addr,t)}function tg(i,e){const t=Qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ng(i,e){const t=Qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ig(i,e){const t=Qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rg(i,e){i.uniform1iv(this.addr,e)}function sg(i,e){i.uniform2iv(this.addr,e)}function ag(i,e){i.uniform3iv(this.addr,e)}function og(i,e){i.uniform4iv(this.addr,e)}function lg(i,e){i.uniform1uiv(this.addr,e)}function cg(i,e){i.uniform2uiv(this.addr,e)}function dg(i,e){i.uniform3uiv(this.addr,e)}function ug(i,e){i.uniform4uiv(this.addr,e)}function hg(i,e,t){const n=this.cache,r=e.length,s=_s(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||od,s[a])}function fg(i,e,t){const n=this.cache,r=e.length,s=_s(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||dd,s[a])}function pg(i,e,t){const n=this.cache,r=e.length,s=_s(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ud,s[a])}function mg(i,e,t){const n=this.cache,r=e.length,s=_s(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||cd,s[a])}function gg(i){switch(i){case 5126:return Zm;case 35664:return Jm;case 35665:return Qm;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return rg;case 35667:case 35671:return sg;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return dg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}class _g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Km(t.type)}}class bg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gg(t.type)}}class xg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function _d(i,e){i.seq.push(e),i.map[e.id]=e}function vg(i,e,t){const n=i.name,r=n.length;for(Do.lastIndex=0;;){const s=Do.exec(n),a=Do.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){_d(t,c===void 0?new _g(o,i,e):new bg(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new xg(o),_d(t,h)),t=h}}}class bs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);vg(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function bd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const yg=37297;let Sg=0;function Mg(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const xd=new ke;function Eg(i){Qe._getMatrix(xd,Qe.workingColorSpace,i);const e=`mat3( ${xd.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Mg(i.getShaderSource(e),a)}else return r}function Tg(i,e){const t=Eg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wg(i,e){let t;switch(e){case rh:t="Linear";break;case sh:t="Reinhard";break;case ah:t="Cineon";break;case ic:t="ACESFilmic";break;case lh:t="AgX";break;case ch:t="Neutral";break;case oh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xs=new G;function Ag(){Qe.getLuminanceCoefficients(xs);const i=xs.x.toFixed(4),e=xs.y.toFixed(4),t=xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function Cg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ig(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ir(i){return i!==""}function yd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(i){return i.replace(Pg,Dg)}const Lg=new Map;function Dg(i,e){let t=Oe[e];if(t===void 0){const n=Lg.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uo(t)}const Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(i){return i.replace(Ug,Ng)}function Ng(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ed(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function kg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ql?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(e="SHADOWMAP_TYPE_VSM"),e}function Fg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ci:case Ii:e="ENVMAP_TYPE_CUBE";break;case Gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ii:e="ENVMAP_MODE_REFRACTION";break}return e}function Og(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nc:e="ENVMAP_BLENDING_MULTIPLY";break;case nh:e="ENVMAP_BLENDING_MIX";break;case ih:e="ENVMAP_BLENDING_ADD";break}return e}function Hg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zg(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=kg(t),c=Fg(t),d=Bg(t),h=Og(t),u=Hg(t),p=Rg(t),g=Cg(s),_=r.createProgram();let m,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ir).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ir).join(`
`),f.length>0&&(f+=`
`)):(m=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),f=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Yn?wg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Tg("linearToOutputTexel",t.outputColorSpace),Ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ir).join(`
`)),a=Uo(a),a=yd(a,t),a=Sd(a,t),o=Uo(o),o=yd(o,t),o=Sd(o,t),a=Md(a),o=Md(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=S+m+a,x=S+f+o,w=bd(r,r.VERTEX_SHADER,v),A=bd(r,r.FRAGMENT_SHADER,x);r.attachShader(_,w),r.attachShader(_,A),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(P){if(i.debug.checkShaderErrors){const U=r.getProgramInfoLog(_).trim(),z=r.getShaderInfoLog(w).trim(),q=r.getShaderInfoLog(A).trim();let j=!0,X=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,w,A);else{const V=vd(r,w,"vertex"),B=vd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+V+`
`+B)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||q==="")&&(X=!1);X&&(P.diagnostics={runnable:j,programLog:U,vertexShader:{log:z,prefix:m},fragmentShader:{log:q,prefix:f}})}r.deleteShader(w),r.deleteShader(A),k=new bs(r,_),E=Ig(r,_)}let k;this.getUniforms=function(){return k===void 0&&R(this),k};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,yg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let Gg=0;class Vg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Wg(e),t.set(e,n)),n}}class Wg{constructor(e){this.id=Gg++,this.code=e,this.usedTimes=0}}function Xg(i,e,t,n,r,s,a){const o=new Ac,l=new Vg,c=new Set,d=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,M,P,U,z){const q=U.fog,j=z.geometry,X=E.isMeshStandardMaterial?U.environment:null,V=(E.isMeshStandardMaterial?t:e).get(E.envMap||X),B=V&&V.mapping===Gr?V.image.height:null,te=g[E.type];E.precision!==null&&(p=r.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const se=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,me=se!==void 0?se.length:0;let Re=0;j.morphAttributes.position!==void 0&&(Re=1),j.morphAttributes.normal!==void 0&&(Re=2),j.morphAttributes.color!==void 0&&(Re=3);let Ve,Z,re,ge;if(te){const at=Sn[te];Ve=at.vertexShader,Z=at.fragmentShader}else Ve=E.vertexShader,Z=E.fragmentShader,l.update(E),re=l.getVertexShaderID(E),ge=l.getFragmentShaderID(E);const le=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Xe=z.isInstancedMesh===!0,Ae=z.isBatchedMesh===!0,ht=!!E.map,dt=!!E.matcap,He=!!V,I=!!E.aoMap,Ne=!!E.lightMap,Se=!!E.bumpMap,Ce=!!E.normalMap,Me=!!E.displacementMap,We=!!E.emissiveMap,ye=!!E.metalnessMap,T=!!E.roughnessMap,b=E.anisotropy>0,O=E.clearcoat>0,J=E.dispersion>0,Q=E.iridescence>0,K=E.sheen>0,ce=E.transmission>0,ae=b&&!!E.anisotropyMap,de=O&&!!E.clearcoatMap,$e=O&&!!E.clearcoatNormalMap,ne=O&&!!E.clearcoatRoughnessMap,_e=Q&&!!E.iridescenceMap,Ie=Q&&!!E.iridescenceThicknessMap,Pe=K&&!!E.sheenColorMap,xe=K&&!!E.sheenRoughnessMap,Ze=!!E.specularMap,ze=!!E.specularColorMap,ut=!!E.specularIntensityMap,D=ce&&!!E.transmissionMap,ue=ce&&!!E.thicknessMap,Y=!!E.gradientMap,ee=!!E.alphaMap,pe=E.alphaTest>0,fe=!!E.alphaHash,Be=!!E.extensions;let _t=Yn;E.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(_t=i.toneMapping);const Ut={shaderID:te,shaderType:E.type,shaderName:E.name,vertexShader:Ve,fragmentShader:Z,defines:E.defines,customVertexShaderID:re,customFragmentShaderID:ge,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Ae,batchingColor:Ae&&z._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&z.instanceColor!==null,instancingMorph:Xe&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ui,alphaToCoverage:!!E.alphaToCoverage,map:ht,matcap:dt,envMap:He,envMapMode:He&&V.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:Ne,bumpMap:Se,normalMap:Ce,displacementMap:u&&Me,emissiveMap:We,normalMapObjectSpace:Ce&&E.normalMapType===ph,normalMapTangentSpace:Ce&&E.normalMapType===fh,metalnessMap:ye,roughnessMap:T,anisotropy:b,anisotropyMap:ae,clearcoat:O,clearcoatMap:de,clearcoatNormalMap:$e,clearcoatRoughnessMap:ne,dispersion:J,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:Ie,sheen:K,sheenColorMap:Pe,sheenRoughnessMap:xe,specularMap:Ze,specularColorMap:ze,specularIntensityMap:ut,transmission:ce,transmissionMap:D,thicknessMap:ue,gradientMap:Y,opaque:E.transparent===!1&&E.blending===Ai&&E.alphaToCoverage===!1,alphaMap:ee,alphaTest:pe,alphaHash:fe,combine:E.combine,mapUv:ht&&_(E.map.channel),aoMapUv:I&&_(E.aoMap.channel),lightMapUv:Ne&&_(E.lightMap.channel),bumpMapUv:Se&&_(E.bumpMap.channel),normalMapUv:Ce&&_(E.normalMap.channel),displacementMapUv:Me&&_(E.displacementMap.channel),emissiveMapUv:We&&_(E.emissiveMap.channel),metalnessMapUv:ye&&_(E.metalnessMap.channel),roughnessMapUv:T&&_(E.roughnessMap.channel),anisotropyMapUv:ae&&_(E.anisotropyMap.channel),clearcoatMapUv:de&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(E.sheenRoughnessMap.channel),specularMapUv:Ze&&_(E.specularMap.channel),specularColorMapUv:ze&&_(E.specularColorMap.channel),specularIntensityMapUv:ut&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:ue&&_(E.thicknessMap.channel),alphaMapUv:ee&&_(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ce||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(ht||ee),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ee,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:ht&&E.map.isVideoTexture===!0&&Qe.getTransfer(E.map.colorSpace)===ot,decodeVideoTextureEmissive:We&&E.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(E.emissiveMap.colorSpace)===ot,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Vt,flipSided:E.side===Bt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Be&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&E.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function f(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)M.push(P),M.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(S(M,E),v(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function S(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function v(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const M=g[E.type];let P;if(M){const U=Sn[M];P=$h.clone(U.uniforms)}else P=E.uniforms;return P}function w(E,M){let P;for(let U=0,z=d.length;U<z;U++){const q=d[U];if(q.cacheKey===M){P=q,++P.usedTimes;break}}return P===void 0&&(P=new zg(i,M,E,s),d.push(P)),P}function A(E){if(--E.usedTimes===0){const M=d.indexOf(E);d[M]=d[d.length-1],d.pop(),E.destroy()}}function R(E){l.remove(E)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:w,releaseProgram:A,releaseShaderCache:R,programs:d,dispose:k}}function $g(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function qg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wd(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,u,p,g,_,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function o(h,u,p,g,_,m){const f=a(h,u,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(h,u,p,g,_,m){const f=a(h,u,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(h,u){t.length>1&&t.sort(h||qg),n.length>1&&n.sort(u||Td),r.length>1&&r.sort(u||Td)}function d(){for(let h=e,u=i.length;h<u;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function Yg(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new wd,i.set(n,[a])):r>=s.length?(a=new wd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Ge};break;case"SpotLight":t={position:new G,direction:new G,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Kg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Zg=0;function Jg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qg(i){const e=new jg,t=Kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);const r=new G,s=new mt,a=new mt;function o(c){let d=0,h=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,S=0,v=0,x=0,w=0,A=0,R=0;c.sort(Jg);for(let E=0,M=c.length;E<M;E++){const P=c[E],U=P.color,z=P.intensity,q=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=U.r*z,h+=U.g*z,u+=U.b*z;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],z);R++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,B=t.get(P);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=P.shadow.matrix,S++}n.directional[p]=X,p++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(U).multiplyScalar(z),X.distance=q,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[_]=X;const V=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,V.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=V.matrix,P.castShadow){const B=t.get(P);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=j,x++}_++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(U).multiplyScalar(z),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const V=P.shadow,B=t.get(P);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=X,g++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(z),X.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[f]=X,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const k=n.hash;(k.directionalLength!==p||k.pointLength!==g||k.spotLength!==_||k.rectAreaLength!==m||k.hemiLength!==f||k.numDirectionalShadows!==S||k.numPointShadows!==v||k.numSpotShadows!==x||k.numSpotMaps!==w||k.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,k.directionalLength=p,k.pointLength=g,k.spotLength=_,k.rectAreaLength=m,k.hemiLength=f,k.numDirectionalShadows=S,k.numPointShadows=v,k.numSpotShadows=x,k.numSpotMaps=w,k.numLightProbes=R,n.version=Zg++)}function l(c,d){let h=0,u=0,p=0,g=0,_=0;const m=d.matrixWorldInverse;for(let f=0,S=c.length;f<S;f++){const v=c[f];if(v.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(v.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Ad(i){const e=new Qg(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function e0(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Ad(i),e.set(r,[o])):s>=a.length?(o=new Ad(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const t0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function i0(i,e,t){let n=new So;const r=new tt,s=new tt,a=new pt,o=new nf({depthPacking:hh}),l=new rf,c={},d=t.maxTextureSize,h={[$n]:Bt,[Bt]:$n,[Vt]:Vt},u=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:t0,fragmentShader:n0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new yn;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new yt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let f=this.type;this.render=function(A,R,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(qn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=f!==An&&this.type===An,q=f===An&&this.type!==An;for(let j=0,X=A.length;j<X;j++){const V=A[j],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const te=B.getFrameExtents();if(r.multiply(te),s.copy(B.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/te.x),r.x=s.x*te.x,B.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/te.y),r.y=s.y*te.y,B.mapSize.y=s.y)),B.map===null||z===!0||q===!0){const me=this.type!==An?{minFilter:rn,magFilter:rn}:{};B.map!==null&&B.map.dispose(),B.map=new ui(r.x,r.y,me),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const se=B.getViewportCount();for(let me=0;me<se;me++){const Re=B.getViewport(me);a.set(s.x*Re.x,s.y*Re.y,s.x*Re.z,s.y*Re.w),U.viewport(a),B.updateMatrices(V,me),n=B.getFrustum(),x(R,k,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===An&&S(B,k),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,P)};function S(A,R){const k=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ui(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,k,u,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,k,p,_,null)}function v(A,R,k,E){let M=null;const P=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=k.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const U=M.uuid,z=R.uuid;let q=c[U];q===void 0&&(q={},c[U]=q);let j=q[z];j===void 0&&(j=M.clone(),q[z]=j,R.addEventListener("dispose",w)),M=j}if(M.visible=R.visible,M.wireframe=R.wireframe,E===An?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,k.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=i.properties.get(M);U.light=k}return M}function x(A,R,k,E,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===An)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);const z=e.update(A),q=A.material;if(Array.isArray(q)){const j=z.groups;for(let X=0,V=j.length;X<V;X++){const B=j[X],te=q[B.materialIndex];if(te&&te.visible){const se=v(A,te,E,M);A.onBeforeShadow(i,A,R,k,z,se,B),i.renderBufferDirect(k,null,z,se,A,B),A.onAfterShadow(i,A,R,k,z,se,B)}}}else if(q.visible){const j=v(A,q,E,M);A.onBeforeShadow(i,A,R,k,z,j,null),i.renderBufferDirect(k,null,z,j,A,null),A.onAfterShadow(i,A,R,k,z,j,null)}}const U=A.children;for(let z=0,q=U.length;z<q;z++)x(U[z],R,k,E,M)}function w(A){A.target.removeEventListener("dispose",w);for(const k in c){const E=c[k],M=A.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const r0={[ra]:sa,[aa]:ca,[oa]:da,[Ri]:la,[sa]:ra,[ca]:aa,[da]:oa,[la]:Ri};function s0(i,e){function t(){let D=!1;const ue=new pt;let Y=null;const ee=new pt(0,0,0,0);return{setMask:function(pe){Y!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),Y=pe)},setLocked:function(pe){D=pe},setClear:function(pe,fe,Be,_t,Ut){Ut===!0&&(pe*=_t,fe*=_t,Be*=_t),ue.set(pe,fe,Be,_t),ee.equals(ue)===!1&&(i.clearColor(pe,fe,Be,_t),ee.copy(ue))},reset:function(){D=!1,Y=null,ee.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,Y=null,ee=null,pe=null;return{setReversed:function(fe){if(ue!==fe){const Be=e.get("EXT_clip_control");ue?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);const _t=pe;pe=null,this.setClear(_t)}ue=fe},getReversed:function(){return ue},setTest:function(fe){fe?le(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(fe){Y!==fe&&!D&&(i.depthMask(fe),Y=fe)},setFunc:function(fe){if(ue&&(fe=r0[fe]),ee!==fe){switch(fe){case ra:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Ri:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=fe}},setLocked:function(fe){D=fe},setClear:function(fe){pe!==fe&&(ue&&(fe=1-fe),i.clearDepth(fe),pe=fe)},reset:function(){D=!1,Y=null,ee=null,pe=null,ue=!1}}}function r(){let D=!1,ue=null,Y=null,ee=null,pe=null,fe=null,Be=null,_t=null,Ut=null;return{setTest:function(at){D||(at?le(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(at){ue!==at&&!D&&(i.stencilMask(at),ue=at)},setFunc:function(at,fn,Gn){(Y!==at||ee!==fn||pe!==Gn)&&(i.stencilFunc(at,fn,Gn),Y=at,ee=fn,pe=Gn)},setOp:function(at,fn,Gn){(fe!==at||Be!==fn||_t!==Gn)&&(i.stencilOp(at,fn,Gn),fe=at,Be=fn,_t=Gn)},setLocked:function(at){D=at},setClear:function(at){Ut!==at&&(i.clearStencil(at),Ut=at)},reset:function(){D=!1,ue=null,Y=null,ee=null,pe=null,fe=null,Be=null,_t=null,Ut=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,S=null,v=null,x=null,w=null,A=null,R=new Ge(0,0,0),k=0,E=!1,M=null,P=null,U=null,z=null,q=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,V=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),X=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),X=V>=2);let te=null,se={};const me=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),Ve=new pt().fromArray(me),Z=new pt().fromArray(Re);function re(D,ue,Y,ee){const pe=new Uint8Array(4),fe=i.createTexture();i.bindTexture(D,fe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Y;Be++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ue+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return fe}const ge={};ge[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(Ri),Se(!1),Ce(Zl),le(i.CULL_FACE),I(qn);function le(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function Ee(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function Xe(D,ue){return h[D]!==ue?(i.bindFramebuffer(D,ue),h[D]=ue,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ae(D,ue){let Y=p,ee=!1;if(D){Y=u.get(ue),Y===void 0&&(Y=[],u.set(ue,Y));const pe=D.textures;if(Y.length!==pe.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Be=pe.length;fe<Be;fe++)Y[fe]=i.COLOR_ATTACHMENT0+fe;Y.length=pe.length,ee=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ee=!0);ee&&i.drawBuffers(Y)}function ht(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const dt={[li]:i.FUNC_ADD,[Ou]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};dt[zu]=i.MIN,dt[Gu]=i.MAX;const He={[Vu]:i.ZERO,[Wu]:i.ONE,[Xu]:i.SRC_COLOR,[na]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[qu]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[Qu]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[th]:i.ONE_MINUS_CONSTANT_ALPHA};function I(D,ue,Y,ee,pe,fe,Be,_t,Ut,at){if(D===qn){_===!0&&(Ee(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),D!==Bu){if(D!==m||at!==E){if((f!==li||x!==li)&&(i.blendEquation(i.FUNC_ADD),f=li,x=li),at)switch(D){case Ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,v=null,w=null,A=null,R.set(0,0,0),k=0,m=D,E=at}return}pe=pe||ue,fe=fe||Y,Be=Be||ee,(ue!==f||pe!==x)&&(i.blendEquationSeparate(dt[ue],dt[pe]),f=ue,x=pe),(Y!==S||ee!==v||fe!==w||Be!==A)&&(i.blendFuncSeparate(He[Y],He[ee],He[fe],He[Be]),S=Y,v=ee,w=fe,A=Be),(_t.equals(R)===!1||Ut!==k)&&(i.blendColor(_t.r,_t.g,_t.b,Ut),R.copy(_t),k=Ut),m=D,E=!1}function Ne(D,ue){D.side===Vt?Ee(i.CULL_FACE):le(i.CULL_FACE);let Y=D.side===Bt;ue&&(Y=!Y),Se(Y),D.blending===Ai&&D.transparent===!1?I(qn):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const ee=D.stencilWrite;o.setTest(ee),ee&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),We(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function Ce(D){D!==ku?(le(i.CULL_FACE),D!==P&&(D===Zl?i.cullFace(i.BACK):D===Fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),P=D}function Me(D){D!==U&&(X&&i.lineWidth(D),U=D)}function We(D,ue,Y){D?(le(i.POLYGON_OFFSET_FILL),(z!==ue||q!==Y)&&(i.polygonOffset(ue,Y),z=ue,q=Y)):Ee(i.POLYGON_OFFSET_FILL)}function ye(D){D?le(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function T(D){D===void 0&&(D=i.TEXTURE0+j-1),te!==D&&(i.activeTexture(D),te=D)}function b(D,ue,Y){Y===void 0&&(te===null?Y=i.TEXTURE0+j-1:Y=te);let ee=se[Y];ee===void 0&&(ee={type:void 0,texture:void 0},se[Y]=ee),(ee.type!==D||ee.texture!==ue)&&(te!==Y&&(i.activeTexture(Y),te=Y),i.bindTexture(D,ue||ge[D]),ee.type=D,ee.texture=ue)}function O(){const D=se[te];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $e(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(D){Ve.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ve.copy(D))}function xe(D){Z.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function Ze(D,ue){let Y=c.get(ue);Y===void 0&&(Y=new WeakMap,c.set(ue,Y));let ee=Y.get(D);ee===void 0&&(ee=i.getUniformBlockIndex(ue,D.name),Y.set(D,ee))}function ze(D,ue){const ee=c.get(ue).get(D);l.get(ue)!==ee&&(i.uniformBlockBinding(ue,ee,D.__bindingPointIndex),l.set(ue,ee))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},te=null,se={},h={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,S=null,v=null,x=null,w=null,A=null,R=new Ge(0,0,0),k=0,E=!1,M=null,P=null,U=null,z=null,q=null,Ve.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:Ee,bindFramebuffer:Xe,drawBuffers:Ae,useProgram:ht,setBlending:I,setMaterial:Ne,setFlipSided:Se,setCullFace:Ce,setLineWidth:Me,setPolygonOffset:We,setScissorTest:ye,activeTexture:T,bindTexture:b,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:_e,texImage3D:Ie,updateUBOMapping:Ze,uniformBlockBinding:ze,texStorage2D:$e,texStorage3D:ne,texSubImage2D:K,texSubImage3D:ce,compressedTexSubImage2D:ae,compressedTexSubImage3D:de,scissor:Pe,viewport:xe,reset:ut}}function a0(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,d=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return p?new OffscreenCanvas(T,b):vr("canvas")}function _(T,b,O){let J=1;const Q=ye(T);if((Q.width>O||Q.height>O)&&(J=O/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const K=Math.floor(J*Q.width),ce=Math.floor(J*Q.height);h===void 0&&(h=g(K,ce));const ae=b?g(K,ce):h;return ae.width=K,ae.height=ce,ae.getContext("2d").drawImage(T,0,0,K,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+ce+")."),ae}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(T,b,O,J,Q=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=b;if(b===i.RED&&(O===i.FLOAT&&(K=i.R32F),O===i.HALF_FLOAT&&(K=i.R16F),O===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.R8UI),O===i.UNSIGNED_SHORT&&(K=i.R16UI),O===i.UNSIGNED_INT&&(K=i.R32UI),O===i.BYTE&&(K=i.R8I),O===i.SHORT&&(K=i.R16I),O===i.INT&&(K=i.R32I)),b===i.RG&&(O===i.FLOAT&&(K=i.RG32F),O===i.HALF_FLOAT&&(K=i.RG16F),O===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RG8UI),O===i.UNSIGNED_SHORT&&(K=i.RG16UI),O===i.UNSIGNED_INT&&(K=i.RG32UI),O===i.BYTE&&(K=i.RG8I),O===i.SHORT&&(K=i.RG16I),O===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGB8UI),O===i.UNSIGNED_SHORT&&(K=i.RGB16UI),O===i.UNSIGNED_INT&&(K=i.RGB32UI),O===i.BYTE&&(K=i.RGB8I),O===i.SHORT&&(K=i.RGB16I),O===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),O===i.UNSIGNED_INT&&(K=i.RGBA32UI),O===i.BYTE&&(K=i.RGBA8I),O===i.SHORT&&(K=i.RGBA16I),O===i.INT&&(K=i.RGBA32I)),b===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){const ce=Q?jr:Qe.getTransfer(J);O===i.FLOAT&&(K=i.RGBA32F),O===i.HALF_FLOAT&&(K=i.RGBA16F),O===i.UNSIGNED_BYTE&&(K=ce===ot?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(T,b){let O;return T?b===null||b===ci||b===Pi?O=i.DEPTH24_STENCIL8:b===In?O=i.DEPTH32F_STENCIL8:b===gr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ci||b===Pi?O=i.DEPTH_COMPONENT24:b===In?O=i.DEPTH_COMPONENT32F:b===gr&&(O=i.DEPTH_COMPONENT16),O}function w(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==rn&&T.minFilter!==sn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function A(T){const b=T.target;b.removeEventListener("dispose",A),k(b),b.isVideoTexture&&d.delete(b)}function R(T){const b=T.target;b.removeEventListener("dispose",R),M(b)}function k(T){const b=n.get(T);if(b.__webglInit===void 0)return;const O=T.source,J=u.get(O);if(J){const Q=J[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(T),Object.keys(J).length===0&&u.delete(O)}n.remove(T)}function E(T){const b=n.get(T);i.deleteTexture(b.__webglTexture);const O=T.source,J=u.get(O);delete J[b.__cacheKey],a.memory.textures--}function M(T){const b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let Q=0;Q<b.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=T.textures;for(let J=0,Q=O.length;J<Q;J++){const K=n.get(O[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(O[J])}n.remove(T)}let P=0;function U(){P=0}function z(){const T=P;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),P+=1,T}function q(T){const b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function j(T,b){const O=n.get(T);if(T.isVideoTexture&&Me(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,T,b);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function X(T,b){const O=n.get(T);if(T.version>0&&O.__version!==T.version){Z(O,T,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function V(T,b){const O=n.get(T);if(T.version>0&&O.__version!==T.version){Z(O,T,b);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function B(T,b){const O=n.get(T);if(T.version>0&&O.__version!==T.version){re(O,T,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}const te={[fa]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},se={[rn]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[Vr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},me={[mh]:i.NEVER,[yh]:i.ALWAYS,[gh]:i.LESS,[gc]:i.LEQUAL,[_h]:i.EQUAL,[vh]:i.GEQUAL,[bh]:i.GREATER,[xh]:i.NOTEQUAL};function Re(T,b){if(b.type===In&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===sn||b.magFilter===ma||b.magFilter===Vr||b.magFilter===jn||b.minFilter===sn||b.minFilter===ma||b.minFilter===Vr||b.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,te[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,te[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,te[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,se[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,se[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==Vr&&b.minFilter!==jn||b.type===In&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ve(T,b){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",A));const J=b.source;let Q=u.get(J);Q===void 0&&(Q={},u.set(J,Q));const K=q(b);if(K!==T.__cacheKey){Q[K]===void 0&&(Q[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[K].usedTimes++;const ce=Q[T.__cacheKey];ce!==void 0&&(Q[T.__cacheKey].usedTimes--,ce.usedTimes===0&&E(b)),T.__cacheKey=K,T.__webglTexture=Q[K].texture}return O}function Z(T,b,O){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);const Q=Ve(T,b),K=b.source;t.bindTexture(J,T.__webglTexture,i.TEXTURE0+O);const ce=n.get(K);if(K.version!==ce.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);const ae=Qe.getPrimaries(Qe.workingColorSpace),de=b.colorSpace===Kn?null:Qe.getPrimaries(b.colorSpace),$e=b.colorSpace===Kn||ae===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ne=_(b.image,!1,r.maxTextureSize);ne=We(b,ne);const _e=s.convert(b.format,b.colorSpace),Ie=s.convert(b.type);let Pe=v(b.internalFormat,_e,Ie,b.colorSpace,b.isVideoTexture);Re(J,b);let xe;const Ze=b.mipmaps,ze=b.isVideoTexture!==!0,ut=ce.__version===void 0||Q===!0,D=K.dataReady,ue=w(b,ne);if(b.isDepthTexture)Pe=x(b.format===Di,b.type),ut&&(ze?t.texStorage2D(i.TEXTURE_2D,1,Pe,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ne.width,ne.height,0,_e,Ie,null));else if(b.isDataTexture)if(Ze.length>0){ze&&ut&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Ze[0].width,Ze[0].height);for(let Y=0,ee=Ze.length;Y<ee;Y++)xe=Ze[Y],ze?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,_e,Ie,xe.data):t.texImage2D(i.TEXTURE_2D,Y,Pe,xe.width,xe.height,0,_e,Ie,xe.data);b.generateMipmaps=!1}else ze?(ut&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,ne.width,ne.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,_e,Ie,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,ne.width,ne.height,0,_e,Ie,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ze&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,Ze[0].width,Ze[0].height,ne.depth);for(let Y=0,ee=Ze.length;Y<ee;Y++)if(xe=Ze[Y],b.format!==an)if(_e!==null)if(ze){if(D)if(b.layerUpdates.size>0){const pe=Jc(xe.width,xe.height,b.format,b.type);for(const fe of b.layerUpdates){const Be=xe.data.subarray(fe*pe/xe.data.BYTES_PER_ELEMENT,(fe+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,fe,xe.width,xe.height,1,_e,Be)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,ne.depth,_e,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Pe,xe.width,xe.height,ne.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,ne.depth,_e,Ie,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Pe,xe.width,xe.height,ne.depth,0,_e,Ie,xe.data)}else{ze&&ut&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Ze[0].width,Ze[0].height);for(let Y=0,ee=Ze.length;Y<ee;Y++)xe=Ze[Y],b.format!==an?_e!==null?ze?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,_e,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Pe,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,_e,Ie,xe.data):t.texImage2D(i.TEXTURE_2D,Y,Pe,xe.width,xe.height,0,_e,Ie,xe.data)}else if(b.isDataArrayTexture)if(ze){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,ne.width,ne.height,ne.depth),D)if(b.layerUpdates.size>0){const Y=Jc(ne.width,ne.height,b.format,b.type);for(const ee of b.layerUpdates){const pe=ne.data.subarray(ee*Y/ne.data.BYTES_PER_ELEMENT,(ee+1)*Y/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ne.width,ne.height,1,_e,Ie,pe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,Ie,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ne.width,ne.height,ne.depth,0,_e,Ie,ne.data);else if(b.isData3DTexture)ze?(ut&&t.texStorage3D(i.TEXTURE_3D,ue,Pe,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,Ie,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ne.width,ne.height,ne.depth,0,_e,Ie,ne.data);else if(b.isFramebufferTexture){if(ut)if(ze)t.texStorage2D(i.TEXTURE_2D,ue,Pe,ne.width,ne.height);else{let Y=ne.width,ee=ne.height;for(let pe=0;pe<ue;pe++)t.texImage2D(i.TEXTURE_2D,pe,Pe,Y,ee,0,_e,Ie,null),Y>>=1,ee>>=1}}else if(Ze.length>0){if(ze&&ut){const Y=ye(Ze[0]);t.texStorage2D(i.TEXTURE_2D,ue,Pe,Y.width,Y.height)}for(let Y=0,ee=Ze.length;Y<ee;Y++)xe=Ze[Y],ze?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,_e,Ie,xe):t.texImage2D(i.TEXTURE_2D,Y,Pe,_e,Ie,xe);b.generateMipmaps=!1}else if(ze){if(ut){const Y=ye(ne);t.texStorage2D(i.TEXTURE_2D,ue,Pe,Y.width,Y.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ie,ne)}else t.texImage2D(i.TEXTURE_2D,0,Pe,_e,Ie,ne);m(b)&&f(J),ce.__version=K.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function re(T,b,O){if(b.image.length!==6)return;const J=Ve(T,b),Q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const K=n.get(Q);if(Q.version!==K.__version||J===!0){t.activeTexture(i.TEXTURE0+O);const ce=Qe.getPrimaries(Qe.workingColorSpace),ae=b.colorSpace===Kn?null:Qe.getPrimaries(b.colorSpace),de=b.colorSpace===Kn||ce===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const $e=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let ee=0;ee<6;ee++)!$e&&!ne?_e[ee]=_(b.image[ee],!0,r.maxCubemapSize):_e[ee]=ne?b.image[ee].image:b.image[ee],_e[ee]=We(b,_e[ee]);const Ie=_e[0],Pe=s.convert(b.format,b.colorSpace),xe=s.convert(b.type),Ze=v(b.internalFormat,Pe,xe,b.colorSpace),ze=b.isVideoTexture!==!0,ut=K.__version===void 0||J===!0,D=Q.dataReady;let ue=w(b,Ie);Re(i.TEXTURE_CUBE_MAP,b);let Y;if($e){ze&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ze,Ie.width,Ie.height);for(let ee=0;ee<6;ee++){Y=_e[ee].mipmaps;for(let pe=0;pe<Y.length;pe++){const fe=Y[pe];b.format!==an?Pe!==null?ze?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,0,0,fe.width,fe.height,Pe,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,Ze,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,0,0,fe.width,fe.height,Pe,xe,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,Ze,fe.width,fe.height,0,Pe,xe,fe.data)}}}else{if(Y=b.mipmaps,ze&&ut){Y.length>0&&ue++;const ee=ye(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ze,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ne){ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,_e[ee].width,_e[ee].height,Pe,xe,_e[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ze,_e[ee].width,_e[ee].height,0,Pe,xe,_e[ee].data);for(let pe=0;pe<Y.length;pe++){const Be=Y[pe].image[ee].image;ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,0,0,Be.width,Be.height,Pe,xe,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,Ze,Be.width,Be.height,0,Pe,xe,Be.data)}}else{ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Pe,xe,_e[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ze,Pe,xe,_e[ee]);for(let pe=0;pe<Y.length;pe++){const fe=Y[pe];ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,0,0,Pe,xe,fe.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,Ze,Pe,xe,fe.image[ee])}}}m(b)&&f(i.TEXTURE_CUBE_MAP),K.__version=Q.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ge(T,b,O,J,Q,K){const ce=s.convert(O.format,O.colorSpace),ae=s.convert(O.type),de=v(O.internalFormat,ce,ae,O.colorSpace),$e=n.get(b),ne=n.get(O);if(ne.__renderTarget=b,!$e.__hasExternalTextures){const _e=Math.max(1,b.width>>K),Ie=Math.max(1,b.height>>K);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,de,_e,Ie,b.depth,0,ce,ae,null):t.texImage2D(Q,K,de,_e,Ie,0,ce,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,ne.__webglTexture,0,Se(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,ne.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(T,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){const J=b.depthTexture,Q=J&&J.isDepthTexture?J.type:null,K=x(b.stencilBuffer,Q),ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=Se(b);Ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,K,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,T)}else{const J=b.textures;for(let Q=0;Q<J.length;Q++){const K=J[Q],ce=s.convert(K.format,K.colorSpace),ae=s.convert(K.type),de=v(K.internalFormat,ce,ae,K.colorSpace),$e=Se(b);O&&Ce(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,de,b.width,b.height):Ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,de,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,de,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);const Q=J.__webglTexture,K=Se(b);if(b.depthTexture.format===Li)Ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Di)Ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Xe(T){const b=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){const J=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=J}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ee(b.__webglFramebuffer,T)}else if(O){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),le(b.__webglDepthbuffer[J],T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),le(b.__webglDepthbuffer,T,!1);else{const J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(T,b,O){const J=n.get(T);b!==void 0&&ge(J.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Xe(T)}function ht(T){const b=T.texture,O=n.get(T),J=n.get(b);T.addEventListener("dispose",R);const Q=T.textures,K=T.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),K){O.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ae]=[];for(let de=0;de<b.mipmaps.length;de++)O.__webglFramebuffer[ae][de]=i.createFramebuffer()}else O.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ae=0;ae<b.mipmaps.length;ae++)O.__webglFramebuffer[ae]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ce)for(let ae=0,de=Q.length;ae<de;ae++){const $e=n.get(Q[ae]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Ce(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ae=0;ae<Q.length;ae++){const de=Q[ae];O.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);const $e=s.convert(de.format,de.colorSpace),ne=s.convert(de.type),_e=v(de.internalFormat,$e,ne,de.colorSpace,T.isXRRenderTarget===!0),Ie=Se(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,_e,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,O.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),le(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Re(i.TEXTURE_CUBE_MAP,b);for(let ae=0;ae<6;ae++)if(b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)ge(O.__webglFramebuffer[ae][de],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,de);else ge(O.__webglFramebuffer[ae],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(b)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let ae=0,de=Q.length;ae<de;ae++){const $e=Q[ae],ne=n.get($e);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),Re(i.TEXTURE_2D,$e),ge(O.__webglFramebuffer,T,$e,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,0),m($e)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ae=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,J.__webglTexture),Re(ae,b),b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)ge(O.__webglFramebuffer[de],T,b,i.COLOR_ATTACHMENT0,ae,de);else ge(O.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,ae,0);m(b)&&f(ae),t.unbindTexture()}T.depthBuffer&&Xe(T)}function dt(T){const b=T.textures;for(let O=0,J=b.length;O<J;O++){const Q=b[O];if(m(Q)){const K=S(T),ce=n.get(Q).__webglTexture;t.bindTexture(K,ce),f(K),t.unbindTexture()}}}const He=[],I=[];function Ne(T){if(T.samples>0){if(Ce(T)===!1){const b=T.textures,O=T.width,J=T.height;let Q=i.COLOR_BUFFER_BIT;const K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(T),ae=b.length>1;if(ae)for(let de=0;de<b.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let de=0;de<b.length;de++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[de]);const $e=n.get(b[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,Q,i.NEAREST),l===!0&&(He.length=0,I.length=0,He.push(i.COLOR_ATTACHMENT0+de),T.depthBuffer&&T.resolveDepthBuffer===!1&&(He.push(K),I.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let de=0;de<b.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ce.__webglColorRenderbuffer[de]);const $e=n.get(b[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Se(T){return Math.min(r.maxSamples,T.samples)}function Ce(T){const b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Me(T){const b=a.render.frame;d.get(T)!==b&&(d.set(T,b),T.update())}function We(T,b){const O=T.colorSpace,J=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Ui&&O!==Kn&&(Qe.getTransfer(O)===ot?(J!==an||Q!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function ye(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=Ae,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ce}function o0(i,e){function t(n,r=Kn){let s;const a=Qe.getTransfer(r);if(n===Cn)return i.UNSIGNED_BYTE;if(n===_a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sc)return i.BYTE;if(n===ac)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===ga)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===_r)return i.HALF_FLOAT;if(n===lc)return i.ALPHA;if(n===cc)return i.RGB;if(n===an)return i.RGBA;if(n===dc)return i.LUMINANCE;if(n===uc)return i.LUMINANCE_ALPHA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===xa)return i.RED_INTEGER;if(n===fc)return i.RG;if(n===va)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===Wr||n===Xr||n===$r||n===qr)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Wr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Wr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sa||n===Ma||n===Ea||n===Ta)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Sa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Aa||n===Ra)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wa||n===Aa)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ra)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===ka||n===Fa||n===Ba||n===Oa||n===Ha||n===za||n===Ga)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ca)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pa)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Na)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fa)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ga)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yr||n===Va||n===Wa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Yr)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Va)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===Xa||n===$a||n===qa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const l0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class d0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Pt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ni({vertexShader:l0,fragmentShader:c0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u0 extends ki{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,g=null;const _=new d0,m=t.getContextAttributes();let f=null,S=null;const v=[],x=[],w=new tt;let A=null;const R=new Jt;R.viewport=new pt;const k=new Jt;k.viewport=new pt;const E=[R,k],M=new hf;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=v[Z];return re===void 0&&(re=new xo,v[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=v[Z];return re===void 0&&(re=new xo,v[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=v[Z];return re===void 0&&(re=new xo,v[Z]=re),re.getHandSpace()};function z(Z){const re=x.indexOf(Z.inputSource);if(re===-1)return;const ge=v[re];ge!==void 0&&(ge.update(Z.inputSource,Z.frame,c||a),ge.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",j);for(let Z=0;Z<v.length;Z++){const re=x[Z];re!==null&&(x[Z]=null,v[Z].disconnect(re))}P=null,U=null,_.reset(),e.setRenderTarget(f),p=null,u=null,h=null,r=null,S=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",q),r.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,le=null,Ee=null;m.depth&&(Ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?Di:Li,le=m.stencil?Pi:ci);const Xe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};h=new XRWebGLBinding(r,t),u=h.createProjectionLayer(Xe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new ui(u.textureWidth,u.textureHeight,{format:an,type:Cn,depthTexture:new Xc(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ui(p.framebufferWidth,p.framebufferHeight,{format:an,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ve.setContext(r),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(Z){for(let re=0;re<Z.removed.length;re++){const ge=Z.removed[re],le=x.indexOf(ge);le>=0&&(x[le]=null,v[le].disconnect(ge))}for(let re=0;re<Z.added.length;re++){const ge=Z.added[re];let le=x.indexOf(ge);if(le===-1){for(let Xe=0;Xe<v.length;Xe++)if(Xe>=x.length){x.push(ge),le=Xe;break}else if(x[Xe]===null){x[Xe]=ge,le=Xe;break}if(le===-1)break}const Ee=v[le];Ee&&Ee.connect(ge)}}const X=new G,V=new G;function B(Z,re,ge){X.setFromMatrixPosition(re.matrixWorld),V.setFromMatrixPosition(ge.matrixWorld);const le=X.distanceTo(V),Ee=re.projectionMatrix.elements,Xe=ge.projectionMatrix.elements,Ae=Ee[14]/(Ee[10]-1),ht=Ee[14]/(Ee[10]+1),dt=(Ee[9]+1)/Ee[5],He=(Ee[9]-1)/Ee[5],I=(Ee[8]-1)/Ee[0],Ne=(Xe[8]+1)/Xe[0],Se=Ae*I,Ce=Ae*Ne,Me=le/(-I+Ne),We=Me*-I;if(re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(We),Z.translateZ(Me),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ee[10]===-1)Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const ye=Ae+Me,T=ht+Me,b=Se-We,O=Ce+(le-We),J=dt*ht/T*ye,Q=He*ht/T*ye;Z.projectionMatrix.makePerspective(b,O,J,Q,ye,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function te(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let re=Z.near,ge=Z.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),M.near=k.near=R.near=re,M.far=k.far=R.far=ge,(P!==M.near||U!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,U=M.far),R.layers.mask=Z.layers.mask|2,k.layers.mask=Z.layers.mask|4,M.layers.mask=R.layers.mask|k.layers.mask;const le=Z.parent,Ee=M.cameras;te(M,le);for(let Xe=0;Xe<Ee.length;Xe++)te(Ee[Xe],le);Ee.length===2?B(M,R,k):M.projectionMatrix.copy(R.projectionMatrix),se(Z,M,le)};function se(Z,re,ge){ge===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(ge.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ja*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let me=null;function Re(Z,re){if(d=re.getViewerPose(c||a),g=re,d!==null){const ge=d.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let le=!1;ge.length!==M.cameras.length&&(M.cameras.length=0,le=!0);for(let Ae=0;Ae<ge.length;Ae++){const ht=ge[Ae];let dt=null;if(p!==null)dt=p.getViewport(ht);else{const I=h.getViewSubImage(u,ht);dt=I.viewport,Ae===0&&(e.setRenderTargetTextures(S,I.colorTexture,u.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(S))}let He=E[Ae];He===void 0&&(He=new Jt,He.layers.enable(Ae),He.viewport=new pt,E[Ae]=He),He.matrix.fromArray(ht.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(ht.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(dt.x,dt.y,dt.width,dt.height),Ae===0&&(M.matrix.copy(He.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),le===!0&&M.cameras.push(He)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){const Ae=h.getDepthInformation(ge[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(e,Ae,r.renderState)}}for(let ge=0;ge<v.length;ge++){const le=x[ge],Ee=v[ge];le!==null&&Ee!==void 0&&Ee.update(le,re,c||a)}me&&me(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}const Ve=new Qc;Ve.setAnimationLoop(Re),this.setAnimationLoop=function(Z){me=Z},this.dispose=function(){}}}const vi=new Nn,h0=new mt;function f0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Hc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,S,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,S,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Bt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Bt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const S=e.get(f),v=S.envMap,x=S.envMapRotation;v&&(m.envMap.value=v,vi.copy(x),vi.x*=-1,vi.y*=-1,vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(vi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function p0(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){const x=v.program;n.uniformBlockBinding(S,x)}function c(S,v){let x=r[S.id];x===void 0&&(g(S),x=d(S),r[S.id]=x,S.addEventListener("dispose",m));const w=v.program;n.updateUBOMapping(S,w);const A=e.render.frame;s[S.id]!==A&&(u(S),s[S.id]=A)}function d(S){const v=h();S.__bindingPointIndex=v;const x=i.createBuffer(),w=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const v=r[S.id],x=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,R=x.length;A<R;A++){const k=Array.isArray(x[A])?x[A]:[x[A]];for(let E=0,M=k.length;E<M;E++){const P=k[E];if(p(P,A,E,w)===!0){const U=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let j=0;j<z.length;j++){const X=z[j],V=_(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,U+q,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,q),q+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,v,x,w){const A=S.value,R=v+"_"+x;if(w[R]===void 0)return typeof A=="number"||typeof A=="boolean"?w[R]=A:w[R]=A.clone(),!0;{const k=w[R];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return w[R]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function g(S){const v=S.uniforms;let x=0;const w=16;for(let R=0,k=v.length;R<k;R++){const E=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,P=E.length;M<P;M++){const U=E[M],z=Array.isArray(U.value)?U.value:[U.value];for(let q=0,j=z.length;q<j;q++){const X=z[q],V=_(X),B=x%w,te=B%V.boundary,se=B+te;x+=te,se!==0&&w-se<V.storage&&(x+=w-se),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=V.storage}}}const A=x%w;return A>0&&(x+=w-A),S.__size=x,S.__cache={},this}function _(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){const v=S.target;v.removeEventListener("dispose",m);const x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function f(){for(const S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class m0{constructor(e={}){const{canvas:t=Mh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=Yn,this.toneMappingExposure=1;const x=this;let w=!1,A=0,R=0,k=null,E=-1,M=null;const P=new pt,U=new pt;let z=null;const q=new Ge(0);let j=0,X=t.width,V=t.height,B=1,te=null,se=null;const me=new pt(0,0,X,V),Re=new pt(0,0,X,V);let Ve=!1;const Z=new So;let re=!1,ge=!1;this.transmissionResolutionScale=1;const le=new mt,Ee=new mt,Xe=new G,Ae=new pt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function He(){return k===null?B:1}let I=n;function Ne(y,N){return t.getContext(y,N)}try{const y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ta}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),I===null){const N="webgl2";if(I=Ne(N,y),I===null)throw Ne(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Se,Ce,Me,We,ye,T,b,O,J,Q,K,ce,ae,de,$e,ne,_e,Ie,Pe,xe,Ze,ze,ut,D;function ue(){Se=new Tm(I),Se.init(),ze=new o0(I,Se),Ce=new bm(I,Se,e,ze),Me=new s0(I,Se),Ce.reverseDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),We=new Rm(I),ye=new $g,T=new a0(I,Se,Me,ye,Ce,ze,We),b=new vm(x),O=new Em(x),J=new pf(I),ut=new gm(I,J),Q=new wm(I,J,We,ut),K=new Im(I,Q,J,We),Pe=new Cm(I,Ce,T),ne=new xm(ye),ce=new Xg(x,b,O,Se,Ce,ut,ne),ae=new f0(x,ye),de=new Yg,$e=new e0(Se),Ie=new mm(x,b,O,Me,K,p,l),_e=new i0(x,K,Ce),D=new p0(I,We,Ce,Me),xe=new _m(I,Se,We),Ze=new Am(I,Se,We),We.programs=ce.programs,x.capabilities=Ce,x.extensions=Se,x.properties=ye,x.renderLists=de,x.shadowMap=_e,x.state=Me,x.info=We}ue();const Y=new u0(x,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const y=Se.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Se.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(y){y!==void 0&&(B=y,this.setSize(X,V,!1))},this.getSize=function(y){return y.set(X,V)},this.setSize=function(y,N,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=y,V=N,t.width=Math.floor(y*B),t.height=Math.floor(N*B),W===!0&&(t.style.width=y+"px",t.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(X*B,V*B).floor()},this.setDrawingBufferSize=function(y,N,W){X=y,V=N,B=W,t.width=Math.floor(y*W),t.height=Math.floor(N*W),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(P)},this.getViewport=function(y){return y.copy(me)},this.setViewport=function(y,N,W,$){y.isVector4?me.set(y.x,y.y,y.z,y.w):me.set(y,N,W,$),Me.viewport(P.copy(me).multiplyScalar(B).round())},this.getScissor=function(y){return y.copy(Re)},this.setScissor=function(y,N,W,$){y.isVector4?Re.set(y.x,y.y,y.z,y.w):Re.set(y,N,W,$),Me.scissor(U.copy(Re).multiplyScalar(B).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(y){Me.setScissorTest(Ve=y)},this.setOpaqueSort=function(y){te=y},this.setTransparentSort=function(y){se=y},this.getClearColor=function(y){return y.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,W=!0){let $=0;if(y){let F=!1;if(k!==null){const ie=k.texture.format;F=ie===ya||ie===va||ie===xa}if(F){const ie=k.texture.type,he=ie===Cn||ie===ci||ie===gr||ie===Pi||ie===_a||ie===ba,be=Ie.getClearColor(),ve=Ie.getClearAlpha(),Le=be.r,De=be.g,Te=be.b;he?(g[0]=Le,g[1]=De,g[2]=Te,g[3]=ve,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Le,_[1]=De,_[2]=Te,_[3]=ve,I.clearBufferiv(I.COLOR,0,_))}else $|=I.COLOR_BUFFER_BIT}N&&($|=I.DEPTH_BUFFER_BIT),W&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ie.dispose(),de.dispose(),$e.dispose(),ye.dispose(),b.dispose(),O.dispose(),K.dispose(),ut.dispose(),D.dispose(),ce.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",eu),Y.removeEventListener("sessionend",tu),yi.stop()};function ee(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const y=We.autoReset,N=_e.enabled,W=_e.autoUpdate,$=_e.needsUpdate,F=_e.type;ue(),We.autoReset=y,_e.enabled=N,_e.autoUpdate=W,_e.needsUpdate=$,_e.type=F}function fe(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Be(y){const N=y.target;N.removeEventListener("dispose",Be),_t(N)}function _t(y){Ut(y),ye.remove(y)}function Ut(y){const N=ye.get(y).programs;N!==void 0&&(N.forEach(function(W){ce.releaseProgram(W)}),y.isShaderMaterial&&ce.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,W,$,F,ie){N===null&&(N=ht);const he=F.isMesh&&F.matrixWorld.determinant()<0,be=G0(y,N,W,$,F);Me.setMaterial($,he);let ve=W.index,Le=1;if($.wireframe===!0){if(ve=Q.getWireframeAttribute(W),ve===void 0)return;Le=2}const De=W.drawRange,Te=W.attributes.position;let Je=De.start*Le,rt=(De.start+De.count)*Le;ie!==null&&(Je=Math.max(Je,ie.start*Le),rt=Math.min(rt,(ie.start+ie.count)*Le)),ve!==null?(Je=Math.max(Je,0),rt=Math.min(rt,ve.count)):Te!=null&&(Je=Math.max(Je,0),rt=Math.min(rt,Te.count));const vt=rt-Je;if(vt<0||vt===1/0)return;ut.setup(F,$,be,W,ve);let bt,et=xe;if(ve!==null&&(bt=J.get(ve),et=Ze,et.setIndex(bt)),F.isMesh)$.wireframe===!0?(Me.setLineWidth($.wireframeLinewidth*He()),et.setMode(I.LINES)):et.setMode(I.TRIANGLES);else if(F.isLine){let we=$.linewidth;we===void 0&&(we=1),Me.setLineWidth(we*He()),F.isLineSegments?et.setMode(I.LINES):F.isLineLoop?et.setMode(I.LINE_LOOP):et.setMode(I.LINE_STRIP)}else F.isPoints?et.setMode(I.POINTS):F.isSprite&&et.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)di("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const we=F._multiDrawStarts,Rt=F._multiDrawCounts,st=F._multiDrawCount,pn=ve?J.get(ve).bytesPerElement:1,rr=ye.get($).currentProgram.getUniforms();for(let qt=0;qt<st;qt++)rr.setValue(I,"_gl_DrawID",qt),et.render(we[qt]/pn,Rt[qt])}else if(F.isInstancedMesh)et.renderInstances(Je,vt,F.count);else if(W.isInstancedBufferGeometry){const we=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rt=Math.min(W.instanceCount,we);et.renderInstances(Je,vt,Rt)}else et.render(Je,vt)};function at(y,N,W){y.transparent===!0&&y.side===Vt&&y.forceSinglePass===!1?(y.side=Bt,y.needsUpdate=!0,As(y,N,W),y.side=$n,y.needsUpdate=!0,As(y,N,W),y.side=Vt):As(y,N,W)}this.compile=function(y,N,W=null){W===null&&(W=y),f=$e.get(W),f.init(N),v.push(f),W.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),y!==W&&y.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();const $=new Set;return y.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ie=F.material;if(ie)if(Array.isArray(ie))for(let he=0;he<ie.length;he++){const be=ie[he];at(be,W,F),$.add(be)}else at(ie,W,F),$.add(ie)}),f=v.pop(),$},this.compileAsync=function(y,N,W=null){const $=this.compile(y,N,W);return new Promise(F=>{function ie(){if($.forEach(function(he){ye.get(he).currentProgram.isReady()&&$.delete(he)}),$.size===0){F(y);return}setTimeout(ie,10)}Se.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let fn=null;function Gn(y){fn&&fn(y)}function eu(){yi.stop()}function tu(){yi.start()}const yi=new Qc;yi.setAnimationLoop(Gn),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(y){fn=y,Y.setAnimationLoop(y),y===null?yi.stop():yi.start()},Y.addEventListener("sessionstart",eu),Y.addEventListener("sessionend",tu),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,N,k),f=$e.get(y,v.length),f.init(N),v.push(f),Ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Z.setFromProjectionMatrix(Ee),ge=this.localClippingEnabled,re=ne.init(this.clippingPlanes,ge),m=de.get(y,S.length),m.init(),S.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ie=x.xr.getDepthSensingMesh();ie!==null&&zo(ie,N,-1/0,x.sortObjects)}zo(y,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(te,se),dt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,dt&&Ie.addToRenderList(m,y),this.info.render.frame++,re===!0&&ne.beginShadows();const W=f.state.shadowsArray;_e.render(W,y,N),re===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){const ie=N.cameras;if(F.length>0)for(let he=0,be=ie.length;he<be;he++){const ve=ie[he];iu($,F,y,ve)}dt&&Ie.render(y);for(let he=0,be=ie.length;he<be;he++){const ve=ie[he];nu(m,y,ve,ve.viewport)}}else F.length>0&&iu($,F,y,N),dt&&Ie.render(y),nu(m,y,N);k!==null&&R===0&&(T.updateMultisampleRenderTarget(k),T.updateRenderTargetMipmap(k)),y.isScene===!0&&y.onAfterRender(x,y,N),ut.resetDefaultState(),E=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],re===!0&&ne.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function zo(y,N,W,$){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Z.intersectsSprite(y)){$&&Ae.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ee);const he=K.update(y),be=y.material;be.visible&&m.push(y,he,be,W,Ae.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Z.intersectsObject(y))){const he=K.update(y),be=y.material;if($&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ae.copy(y.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ae.copy(he.boundingSphere.center)),Ae.applyMatrix4(y.matrixWorld).applyMatrix4(Ee)),Array.isArray(be)){const ve=he.groups;for(let Le=0,De=ve.length;Le<De;Le++){const Te=ve[Le],Je=be[Te.materialIndex];Je&&Je.visible&&m.push(y,he,Je,W,Ae.z,Te)}}else be.visible&&m.push(y,he,be,W,Ae.z,null)}}const ie=y.children;for(let he=0,be=ie.length;he<be;he++)zo(ie[he],N,W,$)}function nu(y,N,W,$){const F=y.opaque,ie=y.transmissive,he=y.transparent;f.setupLightsView(W),re===!0&&ne.setGlobalState(x.clippingPlanes,W),$&&Me.viewport(P.copy($)),F.length>0&&ws(F,N,W),ie.length>0&&ws(ie,N,W),he.length>0&&ws(he,N,W),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function iu(y,N,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new ui(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?_r:Cn,minFilter:jn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const ie=f.state.transmissionRenderTarget[$.id],he=$.viewport||P;ie.setSize(he.z*x.transmissionResolutionScale,he.w*x.transmissionResolutionScale);const be=x.getRenderTarget();x.setRenderTarget(ie),x.getClearColor(q),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),dt&&Ie.render(W);const ve=x.toneMapping;x.toneMapping=Yn;const Le=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),re===!0&&ne.setGlobalState(x.clippingPlanes,$),ws(y,W,$),T.updateMultisampleRenderTarget(ie),T.updateRenderTargetMipmap(ie),Se.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Te=0,Je=N.length;Te<Je;Te++){const rt=N[Te],vt=rt.object,bt=rt.geometry,et=rt.material,we=rt.group;if(et.side===Vt&&vt.layers.test($.layers)){const Rt=et.side;et.side=Bt,et.needsUpdate=!0,ru(vt,W,$,bt,et,we),et.side=Rt,et.needsUpdate=!0,De=!0}}De===!0&&(T.updateMultisampleRenderTarget(ie),T.updateRenderTargetMipmap(ie))}x.setRenderTarget(be),x.setClearColor(q,j),Le!==void 0&&($.viewport=Le),x.toneMapping=ve}function ws(y,N,W){const $=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ie=y.length;F<ie;F++){const he=y[F],be=he.object,ve=he.geometry,Le=$===null?he.material:$,De=he.group;be.layers.test(W.layers)&&ru(be,N,W,ve,Le,De)}}function ru(y,N,W,$,F,ie){y.onBeforeRender(x,N,W,$,F,ie),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(x,N,W,$,y,ie),F.transparent===!0&&F.side===Vt&&F.forceSinglePass===!1?(F.side=Bt,F.needsUpdate=!0,x.renderBufferDirect(W,N,$,F,y,ie),F.side=$n,F.needsUpdate=!0,x.renderBufferDirect(W,N,$,F,y,ie),F.side=Vt):x.renderBufferDirect(W,N,$,F,y,ie),y.onAfterRender(x,N,W,$,F,ie)}function As(y,N,W){N.isScene!==!0&&(N=ht);const $=ye.get(y),F=f.state.lights,ie=f.state.shadowsArray,he=F.state.version,be=ce.getParameters(y,F.state,ie,N,W),ve=ce.getProgramCacheKey(be);let Le=$.programs;$.environment=y.isMeshStandardMaterial?N.environment:null,$.fog=N.fog,$.envMap=(y.isMeshStandardMaterial?O:b).get(y.envMap||$.environment),$.envMapRotation=$.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Le===void 0&&(y.addEventListener("dispose",Be),Le=new Map,$.programs=Le);let De=Le.get(ve);if(De!==void 0){if($.currentProgram===De&&$.lightsStateVersion===he)return au(y,be),De}else be.uniforms=ce.getUniforms(y),y.onBeforeCompile(be,x),De=ce.acquireProgram(be,ve),Le.set(ve,De),$.uniforms=be.uniforms;const Te=$.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Te.clippingPlanes=ne.uniform),au(y,be),$.needsLights=W0(y),$.lightsStateVersion=he,$.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),$.currentProgram=De,$.uniformsList=null,De}function su(y){if(y.uniformsList===null){const N=y.currentProgram.getUniforms();y.uniformsList=bs.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function au(y,N){const W=ye.get(y);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function G0(y,N,W,$,F){N.isScene!==!0&&(N=ht),T.resetTextureUnits();const ie=N.fog,he=$.isMeshStandardMaterial?N.environment:null,be=k===null?x.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ui,ve=($.isMeshStandardMaterial?O:b).get($.envMap||he),Le=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,De=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Te=!!W.morphAttributes.position,Je=!!W.morphAttributes.normal,rt=!!W.morphAttributes.color;let vt=Yn;$.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(vt=x.toneMapping);const bt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,et=bt!==void 0?bt.length:0,we=ye.get($),Rt=f.state.lights;if(re===!0&&(ge===!0||y!==M)){const kt=y===M&&$.id===E;ne.setState($,y,kt)}let st=!1;$.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Rt.state.version||we.outputColorSpace!==be||F.isBatchedMesh&&we.batching===!1||!F.isBatchedMesh&&we.batching===!0||F.isBatchedMesh&&we.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&we.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&we.instancing===!1||!F.isInstancedMesh&&we.instancing===!0||F.isSkinnedMesh&&we.skinning===!1||!F.isSkinnedMesh&&we.skinning===!0||F.isInstancedMesh&&we.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&we.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&we.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&we.instancingMorph===!1&&F.morphTexture!==null||we.envMap!==ve||$.fog===!0&&we.fog!==ie||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ne.numPlanes||we.numIntersection!==ne.numIntersection)||we.vertexAlphas!==Le||we.vertexTangents!==De||we.morphTargets!==Te||we.morphNormals!==Je||we.morphColors!==rt||we.toneMapping!==vt||we.morphTargetsCount!==et)&&(st=!0):(st=!0,we.__version=$.version);let pn=we.currentProgram;st===!0&&(pn=As($,N,F));let rr=!1,qt=!1,Lr=!1;const ft=pn.getUniforms(),Qt=we.uniforms;if(Me.useProgram(pn.program)&&(rr=!0,qt=!0,Lr=!0),$.id!==E&&(E=$.id,qt=!0),rr||M!==y){Me.buffers.depth.getReversed()?(le.copy(y.projectionMatrix),Th(le),wh(le),ft.setValue(I,"projectionMatrix",le)):ft.setValue(I,"projectionMatrix",y.projectionMatrix),ft.setValue(I,"viewMatrix",y.matrixWorldInverse);const zt=ft.map.cameraPosition;zt!==void 0&&zt.setValue(I,Xe.setFromMatrixPosition(y.matrixWorld)),Ce.logarithmicDepthBuffer&&ft.setValue(I,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ft.setValue(I,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,qt=!0,Lr=!0)}if(F.isSkinnedMesh){ft.setOptional(I,F,"bindMatrix"),ft.setOptional(I,F,"bindMatrixInverse");const kt=F.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ft.setValue(I,"boneTexture",kt.boneTexture,T))}F.isBatchedMesh&&(ft.setOptional(I,F,"batchingTexture"),ft.setValue(I,"batchingTexture",F._matricesTexture,T),ft.setOptional(I,F,"batchingIdTexture"),ft.setValue(I,"batchingIdTexture",F._indirectTexture,T),ft.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&ft.setValue(I,"batchingColorTexture",F._colorsTexture,T));const en=W.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&Pe.update(F,W,pn),(qt||we.receiveShadow!==F.receiveShadow)&&(we.receiveShadow=F.receiveShadow,ft.setValue(I,"receiveShadow",F.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Qt.envMap.value=ve,Qt.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&N.environment!==null&&(Qt.envMapIntensity.value=N.environmentIntensity),qt&&(ft.setValue(I,"toneMappingExposure",x.toneMappingExposure),we.needsLights&&V0(Qt,Lr),ie&&$.fog===!0&&ae.refreshFogUniforms(Qt,ie),ae.refreshMaterialUniforms(Qt,$,B,V,f.state.transmissionRenderTarget[y.id]),bs.upload(I,su(we),Qt,T)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(bs.upload(I,su(we),Qt,T),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ft.setValue(I,"center",F.center),ft.setValue(I,"modelViewMatrix",F.modelViewMatrix),ft.setValue(I,"normalMatrix",F.normalMatrix),ft.setValue(I,"modelMatrix",F.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const kt=$.uniformsGroups;for(let zt=0,Go=kt.length;zt<Go;zt++){const Si=kt[zt];D.update(Si,pn),D.bind(Si,pn)}}return pn}function V0(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function W0(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(y,N,W){ye.get(y.texture).__webglTexture=N,ye.get(y.depthTexture).__webglTexture=W;const $=ye.get(y);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,N){const W=ye.get(y);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};const X0=I.createFramebuffer();this.setRenderTarget=function(y,N=0,W=0){k=y,A=N,R=W;let $=!0,F=null,ie=!1,he=!1;if(y){const ve=ye.get(y);if(ve.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(ve.__webglFramebuffer===void 0)T.setupRenderTarget(y);else if(ve.__hasExternalTextures)T.rebindTextures(y,ye.get(y.texture).__webglTexture,ye.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Te=y.depthTexture;if(ve.__boundDepthTexture!==Te){if(Te!==null&&ye.has(Te)&&(y.width!==Te.image.width||y.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(y)}}const Le=y.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(he=!0);const De=ye.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(De[N])?F=De[N][W]:F=De[N],ie=!0):y.samples>0&&T.useMultisampledRTT(y)===!1?F=ye.get(y).__webglMultisampledFramebuffer:Array.isArray(De)?F=De[W]:F=De,P.copy(y.viewport),U.copy(y.scissor),z=y.scissorTest}else P.copy(me).multiplyScalar(B).floor(),U.copy(Re).multiplyScalar(B).floor(),z=Ve;if(W!==0&&(F=X0),Me.bindFramebuffer(I.FRAMEBUFFER,F)&&$&&Me.drawBuffers(y,F),Me.viewport(P),Me.scissor(U),Me.setScissorTest(z),ie){const ve=ye.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,W)}else if(he){const ve=ye.get(y.texture),Le=N;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.__webglTexture,W,Le)}else if(y!==null&&W!==0){const ve=ye.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(y,N,W,$,F,ie,he){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&he!==void 0&&(be=be[he]),be){Me.bindFramebuffer(I.FRAMEBUFFER,be);try{const ve=y.texture,Le=ve.format,De=ve.type;if(!Ce.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-$&&W>=0&&W<=y.height-F&&I.readPixels(N,W,$,F,ze.convert(Le),ze.convert(De),ie)}finally{const ve=k!==null?ye.get(k).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(y,N,W,$,F,ie,he){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&he!==void 0&&(be=be[he]),be){const ve=y.texture,Le=ve.format,De=ve.type;if(!Ce.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=y.width-$&&W>=0&&W<=y.height-F){Me.bindFramebuffer(I.FRAMEBUFFER,be);const Te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Te),I.bufferData(I.PIXEL_PACK_BUFFER,ie.byteLength,I.STREAM_READ),I.readPixels(N,W,$,F,ze.convert(Le),ze.convert(De),0);const Je=k!==null?ye.get(k).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,Je);const rt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Eh(I,rt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ie),I.deleteBuffer(Te),I.deleteSync(rt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,N=null,W=0){y.isTexture!==!0&&(di("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,y=arguments[1]);const $=Math.pow(2,-W),F=Math.floor(y.image.width*$),ie=Math.floor(y.image.height*$),he=N!==null?N.x:0,be=N!==null?N.y:0;T.setTexture2D(y,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,he,be,F,ie),Me.unbindTexture()};const $0=I.createFramebuffer(),q0=I.createFramebuffer();this.copyTextureToTexture=function(y,N,W=null,$=null,F=0,ie=null){y.isTexture!==!0&&(di("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,y=arguments[1],N=arguments[2],ie=arguments[3]||0,W=null),ie===null&&(F!==0?(di("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=F,F=0):ie=0);let he,be,ve,Le,De,Te,Je,rt,vt;const bt=y.isCompressedTexture?y.mipmaps[ie]:y.image;if(W!==null)he=W.max.x-W.min.x,be=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,De=W.min.y,Te=W.isBox3?W.min.z:0;else{const en=Math.pow(2,-F);he=Math.floor(bt.width*en),be=Math.floor(bt.height*en),y.isDataArrayTexture?ve=bt.depth:y.isData3DTexture?ve=Math.floor(bt.depth*en):ve=1,Le=0,De=0,Te=0}$!==null?(Je=$.x,rt=$.y,vt=$.z):(Je=0,rt=0,vt=0);const et=ze.convert(N.format),we=ze.convert(N.type);let Rt;N.isData3DTexture?(T.setTexture3D(N,0),Rt=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Rt=I.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Rt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const st=I.getParameter(I.UNPACK_ROW_LENGTH),pn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),rr=I.getParameter(I.UNPACK_SKIP_PIXELS),qt=I.getParameter(I.UNPACK_SKIP_ROWS),Lr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,bt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Le),I.pixelStorei(I.UNPACK_SKIP_ROWS,De),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Te);const ft=y.isDataArrayTexture||y.isData3DTexture,Qt=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){const en=ye.get(y),kt=ye.get(N),zt=ye.get(en.__renderTarget),Go=ye.get(kt.__renderTarget);Me.bindFramebuffer(I.READ_FRAMEBUFFER,zt.__webglFramebuffer),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Go.__webglFramebuffer);for(let Si=0;Si<ve;Si++)ft&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(y).__webglTexture,F,Te+Si),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(N).__webglTexture,ie,vt+Si)),I.blitFramebuffer(Le,De,he,be,Je,rt,he,be,I.DEPTH_BUFFER_BIT,I.NEAREST);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||y.isRenderTargetTexture||ye.has(y)){const en=ye.get(y),kt=ye.get(N);Me.bindFramebuffer(I.READ_FRAMEBUFFER,$0),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,q0);for(let zt=0;zt<ve;zt++)ft?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,en.__webglTexture,F,Te+zt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,en.__webglTexture,F),Qt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kt.__webglTexture,ie,vt+zt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,kt.__webglTexture,ie),F!==0?I.blitFramebuffer(Le,De,he,be,Je,rt,he,be,I.COLOR_BUFFER_BIT,I.NEAREST):Qt?I.copyTexSubImage3D(Rt,ie,Je,rt,vt+zt,Le,De,he,be):I.copyTexSubImage2D(Rt,ie,Je,rt,Le,De,he,be);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Qt?y.isDataTexture||y.isData3DTexture?I.texSubImage3D(Rt,ie,Je,rt,vt,he,be,ve,et,we,bt.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Rt,ie,Je,rt,vt,he,be,ve,et,bt.data):I.texSubImage3D(Rt,ie,Je,rt,vt,he,be,ve,et,we,bt):y.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ie,Je,rt,he,be,et,we,bt.data):y.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ie,Je,rt,bt.width,bt.height,et,bt.data):I.texSubImage2D(I.TEXTURE_2D,ie,Je,rt,he,be,et,we,bt);I.pixelStorei(I.UNPACK_ROW_LENGTH,st),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,rr),I.pixelStorei(I.UNPACK_SKIP_ROWS,qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Lr),ie===0&&N.generateMipmaps&&I.generateMipmap(Rt),Me.unbindTexture()},this.copyTextureToTexture3D=function(y,N,W=null,$=null,F=0){return y.isTexture!==!0&&(di("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,y=arguments[2],N=arguments[3],F=arguments[4]||0),di('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,W,$,F)},this.initRenderTarget=function(y){ye.get(y).__webglFramebuffer===void 0&&T.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),Me.unbindTexture()},this.resetState=function(){A=0,R=0,k=null,Me.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const ct={clear:{id:"clear",fogColor:1448740,fogDensity:.022,skyColor:8295608,groundColor:2761758,hemiIntensity:.85,keyColor:16770238,keyIntensity:1.55,rimColor:7115460,rimIntensity:.55,particleColor:14275264,particleOpacity:.14,particleSize:.08,velocity:{x:.18,y:.08,z:.04},swirl:.15},darkness:{id:"darkness",fogColor:790811,fogDensity:.052,skyColor:3886960,groundColor:1053464,hemiIntensity:.55,keyColor:9349580,keyIntensity:.9,rimColor:6061224,rimIntensity:.65,particleColor:10466508,particleOpacity:.5,particleSize:.28,velocity:{x:.55,y:.05,z:.12},swirl:.35},sandstorm:{id:"sandstorm",fogColor:3879204,fogDensity:.044,skyColor:12757382,groundColor:4010016,hemiIntensity:.8,keyColor:16766883,keyIntensity:1.45,rimColor:13215605,rimIntensity:.5,particleColor:15127475,particleOpacity:.72,particleSize:.14,velocity:{x:-5.4,y:-.65,z:.3},swirl:.4},scorched_earth:{id:"scorched_earth",fogColor:2823184,fogDensity:.036,skyColor:14248760,groundColor:3675404,hemiIntensity:.78,keyColor:16751186,keyIntensity:1.65,rimColor:16734763,rimIntensity:.9,particleColor:16747576,particleOpacity:.88,particleSize:.16,velocity:{x:.35,y:1.65,z:.1},swirl:.55},cleansing_rain:{id:"cleansing_rain",fogColor:1253936,fogDensity:.038,skyColor:7251401,groundColor:1582384,hemiIntensity:.75,keyColor:12115186,keyIntensity:1.25,rimColor:5417172,rimIntensity:.75,particleColor:11197429,particleOpacity:.7,particleSize:.14,velocity:{x:-.9,y:-6.8,z:.1},swirl:.05},arcane_winds:{id:"arcane_winds",fogColor:1512491,fogDensity:.035,skyColor:9335513,groundColor:1841203,hemiIntensity:.8,keyColor:11923698,keyIntensity:1.4,rimColor:10186495,rimIntensity:.95,particleColor:10089215,particleOpacity:.8,particleSize:.18,velocity:{x:1.4,y:.95,z:-.25},swirl:1.15}},g0={star_clear:ct.clear,glass_sleet:{...ct.cleansing_rain,fogColor:1187115,fogDensity:.032,keyColor:13954303,rimColor:8964341,particleColor:14480127,particleOpacity:.82,particleSize:.17,velocity:{x:-2.4,y:-4.2,z:.2},swirl:.25},rime_hush:{...ct.darkness,fogColor:1581100,fogDensity:.042,keyColor:12768488,rimColor:9349580,particleColor:15134970,particleOpacity:.62,particleSize:.26,velocity:{x:.35,y:-.35,z:.08},swirl:.45},thaw_gale:{...ct.scorched_earth,fogColor:2365716,fogDensity:.034,keyColor:16761208,rimColor:16747074,particleColor:16757606,particleOpacity:.82,particleSize:.16,velocity:{x:-3.6,y:.65,z:.2},swirl:.65},bell_fog:{...ct.arcane_winds,fogColor:1515051,fogDensity:.044,keyColor:13163248,rimColor:10076136,particleColor:14412280,particleOpacity:.68,particleSize:.24,velocity:{x:.55,y:.25,z:.1},swirl:.85},wyrms_breath:{...ct.darkness,fogColor:2498580,fogDensity:.036,keyColor:16769190,rimColor:14264398,particleColor:16244636,particleOpacity:.68,particleSize:.22,velocity:{x:.45,y:.4,z:.1},swirl:.6},hearth_ash:ct.scorched_earth,harvest_wind:ct.sandstorm,sun_glare:ct.clear,still_dawn:ct.clear,sky_clear:{...ct.clear,fogColor:1713971,fogDensity:.016,keyColor:16774364,rimColor:12575728,particleColor:16055295,particleOpacity:.28,particleSize:.14,velocity:{x:-1.2,y:.1,z:.1},swirl:.2},becalm:{...ct.darkness,fogColor:9210500,fogDensity:.05,keyColor:15262938,rimColor:12236460,particleColor:15921128,particleOpacity:.4,particleSize:.3,velocity:{x:0,y:-.04,z:0},swirl:.05},squall_line:{...ct.cleansing_rain,fogColor:1317924,fogDensity:.038,keyColor:12110552,rimColor:8365762,particleColor:13622760,particleOpacity:.78,particleSize:.15,velocity:{x:-5.2,y:-3.4,z:.3},swirl:.55},drag_tide:{...ct.darkness,fogColor:1845808,fogDensity:.04,keyColor:11125960,rimColor:4153198,particleColor:14083302,particleOpacity:.55,particleSize:.22,velocity:{x:.2,y:-1.8,z:.05},swirl:.35},cloud_surge:{...ct.darkness,fogColor:12110036,fogDensity:.055,keyColor:15003380,rimColor:9416900,particleColor:15922936,particleOpacity:.5,particleSize:.32,velocity:{x:.35,y:.9,z:.1},swirl:.6},lamp_clear:{...ct.clear},chalk_still:{...ct.darkness,fogColor:10131600,fogDensity:.045,keyColor:14210248,rimColor:9080726,particleColor:13223612,particleOpacity:.45,particleSize:.12,velocity:{x:.05,y:-.25,z:.02},swirl:.08},lead_squall:{...ct.cleansing_rain,fogColor:2763824,fogDensity:.04,keyColor:11843774,rimColor:7107194,particleColor:10396586,particleOpacity:.75,particleSize:.14,velocity:{x:-3.6,y:-4.2,z:.2},swirl:.4},vault_hush:{...ct.darkness,fogColor:1973282,fogDensity:.05,keyColor:15255696,rimColor:5984584,particleColor:15785136,particleOpacity:.3,particleSize:.08,velocity:{x:0,y:.15,z:0},swirl:.05},audit_glare:{...ct.clear,fogColor:15263456,fogDensity:.02,keyColor:16777215,rimColor:14210767,particleColor:16777215,particleOpacity:.2,particleSize:.06,velocity:{x:0,y:.3,z:0},swirl:.1}};function No(i){return i?ct[i]??g0[i]??ct.clear:ct.clear}class Rd{constructor(e,t,n,r){L(this,"scene");L(this,"fog");L(this,"hemiLight");L(this,"keyLight");L(this,"rimLight");L(this,"targetPreset",ct.clear);L(this,"tmpColor",new Ge);L(this,"disposed",!1);this.scene=e,this.hemiLight=t,this.keyLight=n,this.rimLight=r,this.fog=new vo(this.targetPreset.fogColor,this.targetPreset.fogDensity),this.scene.fog=this.fog,this.scene.background=null,this.applyImmediate(this.targetPreset)}setWeather(e){this.targetPreset=No(e)}getWeatherId(){return this.targetPreset.id}applyImmediate(e){this.fog.color.setHex(e.fogColor),this.fog.density=e.fogDensity,this.hemiLight.color.setHex(e.skyColor),this.hemiLight.groundColor.setHex(e.groundColor),this.hemiLight.intensity=e.hemiIntensity,this.keyLight.color.setHex(e.keyColor),this.keyLight.intensity=e.keyIntensity,this.rimLight.color.setHex(e.rimColor),this.rimLight.intensity=e.rimIntensity}update(e){if(this.disposed)return;const t=this.targetPreset,n=Math.min(1,e*3.5);this.tmpColor.setHex(t.fogColor),this.fog.color.lerp(this.tmpColor,n),this.fog.density+=(t.fogDensity-this.fog.density)*n,this.tmpColor.setHex(t.skyColor),this.hemiLight.color.lerp(this.tmpColor,n),this.tmpColor.setHex(t.groundColor),this.hemiLight.groundColor.lerp(this.tmpColor,n),this.hemiLight.intensity+=(t.hemiIntensity-this.hemiLight.intensity)*n,this.tmpColor.setHex(t.keyColor),this.keyLight.color.lerp(this.tmpColor,n),this.keyLight.intensity+=(t.keyIntensity-this.keyLight.intensity)*n,this.tmpColor.setHex(t.rimColor),this.rimLight.color.lerp(this.tmpColor,n),this.rimLight.intensity+=(t.rimIntensity-this.rimLight.intensity)*n}dispose(){this.disposed||(this.disposed=!0,this.scene.fog=null)}}const Ht=(...i)=>i.map(([e,t])=>({kind:"fire",u:e,v:t})),Cd=(...i)=>i.map(([e,t])=>({kind:"fire",u:e,v:t,green:!0})),_0=(...i)=>i.map(([e,t])=>({kind:"fire",u:e,v:t,size:.5})),b0=(...i)=>i.map(([e,t])=>({kind:"smoke",u:e,v:t,dark:!0})),nt=(...i)=>i.map(([e,t])=>({kind:"lamp",u:e,v:t})),ko=(...i)=>i.map(([e,t])=>({kind:"smoke",u:e,v:t})),it=(i,e=.1)=>({kind:"mist",v:i,alpha:e}),Et=(i,e)=>({kind:"fall",what:i,count:e}),Ye=(i,e,t,n,r,s)=>({kind:i,u:e,v:t,w:n,h:r,count:s}),vs=(i,e)=>({kind:"lightning",u:i,v:e}),ys=i=>(e,t,n,r)=>({kind:i,u:e,v:t,ru:n,rv:r}),un=ys("leaves"),je=ys("cloth"),$t=ys("water"),Ke=ys("sky"),Fe=(i,...e)=>({warps:i,effects:e.flat()}),x0={"salt-refinery-battle":Fe([$t(.5,.515,.075,.032),Ke(.5,.38,.03,.065),Ke(.5,.03,.3,.05)],Ht([.2,.47],[.8,.47]),nt([.166,.425],[.833,.425]),ko([.09,.09],[.29,.21],[.91,.08],[.72,.2]),it(.54,.14)),"silt-docks-battle":Fe([$t(.5,.54,.17,.06),Ke(.5,.32,.038,.13)],nt([.142,.125],[.858,.125],[.216,.417],[.784,.417]),it(.5,.13),Ye("glint",.38,.5,.24,.08,10)),"lantern-square-battle":Fe([Ke(.39,.07,.12,.09),Ke(.66,.05,.07,.06)],nt([.242,.344],[.759,.344],[.075,.42],[.923,.42],[.37,.46],[.63,.46]),it(.54,.14),Et("rain",70)),"high-terrace-battle":Fe([$t(.5,.495,.14,.045),Ke(.63,.1,.15,.13)],Ht([.203,.475],[.797,.475]),it(.46,.09)),"sunken-archive-battle":Fe([$t(.5,.52,.15,.03)],Ht([.2,.47],[.8,.47]),nt([.144,.4],[.855,.4],[.167,.333],[.831,.333]),Cd([.447,.345],[.553,.345]),it(.53,.13),Ye("drip",.3,.12,.4,.4,6),Ye("motes",.3,.2,.4,.35,18)),"cloister-of-ash-battle":Fe([Ke(.45,.1,.12,.1)],Ht([.203,.475],[.797,.475]),Et("ash",60),it(.52,.11)),"drowned-vaults-battle":Fe([$t(.5,.54,.12,.06),$t(.5,.08,.05,.1)],Cd([.2,.47],[.8,.47]),Ye("drip",.28,.42,.03,.15,14),Ye("drip",.69,.42,.03,.15,14),Ye("drip",.34,.1,.32,.4,7),it(.53,.14)),"greenwood-battle":Fe([un(.1,.07,.18,.17),un(.9,.07,.18,.17),un(.31,.06,.12,.13),un(.69,.06,.12,.13),un(.5,.04,.14,.08)],nt([.153,.344],[.31,.378],[.695,.39],[.847,.344]),Et("leaves",22),it(.5,.07),Ye("motes",.3,.2,.4,.4,16)),"old-harrow-manor-battle":Fe([un(.09,.06,.13,.13),un(.91,.06,.13,.13),Ke(.44,.05,.14,.06)],Ht([.2,.47],[.8,.47]),nt([.15,.375],[.85,.375]),Et("leaves",16),it(.51,.1)),"granary-mill-battle":Fe([un(.395,.47,.08,.05),Ke(.4,.1,.11,.1),$t(.695,.45,.03,.07)],nt([.158,.34],[.842,.34]),Ye("drip",.685,.4,.02,.1,9),Ye("motes",.25,.3,.5,.4,34)),"tourney-ground-battle":Fe([je(.155,.045,.04,.06),je(.85,.05,.04,.06),je(.32,.25,.035,.035),je(.41,.27,.03,.03),je(.6,.25,.035,.035),je(.11,.2,.11,.06),je(.89,.2,.11,.06),je(.2,.58,.05,.075),je(.8,.58,.05,.075),Ke(.5,.13,.22,.15)],Ht([.063,.49],[.94,.49],[.33,.455],[.67,.455]),Ye("motes",.25,.4,.5,.25,22)),"gaunts-keep-battle":Fe([Ke(.63,.09,.16,.11),Ke(.22,.06,.08,.07)],Ht([.203,.475],[.797,.475]),Et("rain",130),vs(.42,.1),it(.5,.11)),"scorched-ring-battle":Fe([Ke(.5,.1,.33,.12)],Ht([.2,.47],[.8,.47]),_0([.336,.366],[.657,.366],[.968,.385],[.03,.44]),b0([.36,.33],[.675,.33],[.455,.39]),Ye("embers",.05,.3,.9,.4,40),Et("ash",24)),"inside-the-hill-battle":Fe([],Ht([.2,.47],[.8,.47]),nt([.36,.35],[.64,.35]),Ye("motes",.25,.15,.5,.45,30),it(.53,.11)),"living-hoard-battle":Fe([],{kind:"lamp",u:.5,v:.4,size:3.4},Ht([.2,.47],[.8,.47]),Ye("glint",.02,.55,.28,.2,14),Ye("glint",.7,.55,.28,.2,14),Ye("glint",.34,.45,.32,.12,12),Ye("motes",.3,.2,.4,.4,26)),"solstice-concourse":Fe([],Ht([.106,.51],[.216,.69],[.32,.625],[.62,.725],[.81,.625]),Ye("glint",.12,.05,.76,.17,20),Et("snow",70)),"crystal-palace":Fe([],nt([.219,.547],[.78,.547],[.32,.59],[.68,.59],[.5,.355]),Ye("glint",.2,.1,.6,.55,26),Ye("motes",.3,.2,.4,.5,18)),"thaw-border-camp-battle":Fe([je(.2,.075,.06,.055),je(.12,.17,.11,.045),je(.84,.17,.11,.045),je(.16,.26,.03,.1),je(.83,.26,.03,.1),je(.36,.22,.05,.06),je(.66,.2,.05,.06)],Ht([.06,.43],[.198,.375],[.945,.43],[.8,.375],[.356,.33],[.65,.35]),ko([.62,.11],[.42,.12]),Et("snow",40)),alderwick:Fe([],ko([.117,.47],[.28,.4],[.555,.41],[.685,.385]),nt([.36,.56],[.45,.55],[.6,.66],[.3,.7]),Et("snow",80)),"season-gates-battle":Fe([Ke(.5,.45,.06,.08)],Ht([.203,.475],[.797,.475]),Et("snow",70),it(.51,.13)),"season-gates-cracked-battle":Fe([Ke(.5,.45,.06,.08)],Ht([.2,.47],[.8,.47]),nt([.4,.135],[.6,.135],[.42,.33],[.58,.33],[.48,.82],[.56,.88]),Ye("embers",.25,.5,.5,.45,30),Et("snow",60)),"unnamed-hamlet-battle":Fe([un(.06,.07,.08,.1),un(.86,.06,.08,.08),un(.33,.24,.05,.09)],Et("snow",90),it(.49,.14)),"bell-vault":Fe([],nt([.58,.625]),Ye("motes",.3,.2,.45,.55,30),Ye("glint",.08,.36,.25,.45,10),Ye("glint",.62,.45,.2,.25,6)),"solstice-dais-battle":Fe([],nt([.152,.478],[.41,.49],[.59,.49],[.72,.478],[.85,.478]),Ye("glint",.2,.04,.6,.24,18),Et("snow",45),it(.56,.11)),"gannet-reach-battle":Fe([Ke(.33,.14,.11,.13),Ke(.67,.14,.11,.13),Ke(.3,.45,.1,.06),Ke(.7,.45,.1,.06),je(.09,.26,.07,.14),je(.91,.26,.07,.14)],nt([.27,.425],[.73,.425]),it(.47,.16),Ye("motes",.3,.1,.4,.4,12)),"chainhead-pier-battle":Fe([Ke(.33,.09,.12,.1),Ke(.67,.09,.12,.1),je(.094,.28,.1,.07),je(.9,.3,.09,.07)],nt([.216,.33],[.786,.33]),it(.51,.14)),"merrow-lark-battle":Fe([je(.09,.16,.11,.2),je(.91,.16,.11,.2),Ke(.36,.39,.1,.08),Ke(.64,.39,.1,.08)],nt([.25,.43],[.75,.43]),it(.44,.2),it(.2,.12)),"admiralty-yards-battle":Fe([Ke(.5,.18,.2,.17),Ke(.5,.45,.15,.11),je(.33,.18,.08,.1),je(.67,.09,.08,.05)],nt([.18,.31],[.847,.294],[.62,.275],[.69,.41]),Et("rain",140),vs(.52,.2),it(.55,.09)),"ballast-exchange-vaults-battle":Fe([],nt([.225,.48],[.9,.5]),Ye("motes",.45,.2,.22,.4,40),Ye("glint",.18,.5,.08,.24,7),Ye("glint",.85,.5,.11,.24,7)),"chain-wright-gantries-battle":Fe([Ke(.34,.24,.1,.14),Ke(.66,.24,.1,.14),je(.255,.18,.025,.14),je(.745,.24,.025,.12),je(.6,.13,.02,.14)],nt([.196,.44],[.804,.44]),it(.52,.15)),"long-reckoning-battle":Fe([Ke(.5,.2,.22,.17),je(.265,.165,.07,.07),je(.735,.23,.07,.07)],nt([.3,.38],[.7,.38]),Et("rain",150),vs(.34,.18),vs(.66,.2)),"undercloud-chain-battle":Fe([Ke(.33,.2,.11,.17),Ke(.67,.2,.11,.17)],nt([.217,.367],[.78,.367]),Et("rain",120),Ye("drip",.45,.25,.1,.35,18),it(.62,.16)),"salvage-nets-battle":Fe([je(.31,.19,.1,.15),je(.67,.19,.1,.15)],nt([.2,.29],[.8,.29]),Et("rain",90),it(.52,.12)),"master-anchor-battle":Fe([Ke(.62,.14,.13,.11),Ke(.63,.42,.08,.05)],nt([.033,.35],[.23,.46],[.767,.46],[.945,.34]),it(.52,.16),it(.3,.08)),"chalk-pier-battle":Fe([$t(.06,.515,.07,.045),$t(.94,.515,.07,.045),$t(.5,.38,.11,.04),Ke(.5,.05,.2,.06)],nt([.286,.267],[.71,.267]),it(.43,.16),Ye("motes",.25,.5,.5,.35,26)),"lantern-ward-battle":Fe([],nt([.053,.43],[.316,.497],[.8,.48],[.39,.5]),it(.54,.14),Et("rain",60)),"sluice-vault-battle":Fe([$t(.5,.4,.055,.2),$t(.24,.58,.06,.05),$t(.76,.58,.06,.05)],nt([.033,.356],[.21,.37],[.79,.37],[.967,.356]),Ye("drip",.47,.18,.06,.42,28),Ye("drip",.28,.1,.44,.45,6),it(.61,.14)),"chalk-galleries-battle":Fe([],nt([.055,.56],[.216,.556],[.31,.57],[.69,.57],[.78,.56],[.945,.56]),Ye("motes",.3,.1,.4,.55,36),it(.6,.07)),"surety-vaults-battle":Fe([],nt([.25,.2],[.75,.2],[.35,.32],[.65,.32]),Ye("motes",.3,.15,.4,.5,30),it(.56,.11)),"unwritten-margin-battle":Fe([je(.38,.36,.13,.17),je(.6,.32,.13,.17),Ke(.5,.52,.2,.1)],nt([.28,.186],[.74,.186]),Et("pages",16),it(.52,.13)),"seat-of-the-ledger-battle":Fe([je(.13,.24,.045,.22),je(.95,.24,.045,.22)],nt([.6,.03]),Ye("motes",.46,.06,.24,.5,44))},er=12,Id=1e3/30,v0={leaves:0,cloth:1,water:2,sky:3};function y0(i,e,t,n){const r=Math.max(i/t,e/n),s=t*r,a=n*r;return{x:(i-s)*.5,y:(e-a)*.42,w:s,h:a}}function S0(i){var t;const e=((t=i.split("/").pop())==null?void 0:t.replace(/\.\w+$/,""))??"";return x0[e]}const M0=`
attribute vec2 pos;
uniform vec2 size;
uniform vec4 rect;
varying vec2 uv;
void main() {
  uv = (pos * size - rect.xy) / rect.zw;
  gl_Position = vec4(pos.x * 2.0 - 1.0, 1.0 - pos.y * 2.0, 0.0, 1.0);
}`,E0=`
precision highp float;
varying vec2 uv;
uniform sampler2D img;
uniform float t;
uniform vec4 zone[${er}];
uniform float mode[${er}];

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y) - 0.5;
}

void main() {
  vec2 shift = vec2(0.0);
  float cover = 0.0;
  for (int i = 0; i < ${er}; i++) {
    vec4 z = zone[i];
    if (z.z <= 0.0) continue;
    float m = 1.0 - smoothstep(0.55, 1.0, length((uv - z.xy) / z.zw));
    if (m <= 0.0) continue;
    vec2 d;
    if (mode[i] < 0.5) {
      float gust = 0.7 + 0.3 * sin(t * 0.7 + z.x * 9.0);
      d = vec2(noise(uv * 46.0 + vec2(t * 2.1, 0.0)), noise(uv * 46.0 + vec2(7.3, t * 1.7)))
        * 0.0095 * gust + vec2(sin(t * 1.3 + uv.y * 14.0) * 0.0022 * gust, 0.0);
    } else if (mode[i] < 1.5) {
      float wave = sin(uv.x * 70.0 + uv.y * 34.0 - t * 3.2 + z.x * 20.0);
      d = vec2(wave * 0.0026, wave * 0.0034);
    } else if (mode[i] < 2.5) {
      // Mostly vertical, so piers and pillars standing in the water stay straight.
      d = vec2(sin(uv.y * 160.0 - t * 2.2) * 0.0005,
               noise(uv * vec2(40.0, 120.0) + vec2(0.0, t * 1.4)) * 0.0045);
    } else {
      d = vec2(noise(uv * 9.0 + vec2(t * 0.22, 0.0)), noise(uv * 9.0 + vec2(3.1, t * 0.17)))
        * vec2(0.01, 0.006);
    }
    shift += d * m;
    cover = max(cover, m);
  }
  if (cover <= 0.0 || uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
  float a = smoothstep(0.0, 0.25, cover);
  gl_FragColor = vec4(texture2D(img, uv + shift).rgb * a, a);
}`,hn=Math.random;class T0{constructor(e){L(this,"warpCanvas");L(this,"fxCanvas");L(this,"ctx");L(this,"gl",null);L(this,"program",null);L(this,"sprites",new Map);L(this,"image",null);L(this,"scene",null);L(this,"emitters",[]);L(this,"weather",null);L(this,"weatherParticles",[]);L(this,"rafId",null);L(this,"lastFrame",0);L(this,"time",0);L(this,"url","");L(this,"disposed",!1);var t,n,r,s,a,o;this.warpCanvas=document.createElement("canvas"),this.fxCanvas=document.createElement("canvas"),this.warpCanvas.className="ab-arena-fx",this.fxCanvas.className="ab-arena-fx",(n=(t=this.warpCanvas).setAttribute)==null||n.call(t,"aria-hidden","true"),(s=(r=this.fxCanvas).setAttribute)==null||s.call(r,"aria-hidden","true"),e.append(this.warpCanvas,this.fxCanvas),this.ctx=((o=(a=this.fxCanvas).getContext)==null?void 0:o.call(a,"2d"))??null}setBackdrop(e){if(this.disposed||e===this.url||typeof Image>"u")return;this.url=e;const t=new Image;t.onload=()=>{var n;this.disposed||this.url!==e||(this.image=t,this.scene=S0(e)??null,this.emitters=(((n=this.scene)==null?void 0:n.effects)??[]).map(r=>({effect:r,particles:w0(r)})),this.initWarp(),this.start())},t.src=e}setWeather(e){const t=e?No(e):null,n=t&&t!==ct.clear?t:null;n!==this.weather&&(this.weather=n,this.weatherParticles=n?Array.from({length:Math.round(60+n.particleOpacity*90)},()=>({x:hn(),y:hn(),r:hn(),age:hn()})):[])}setTransform(e){this.warpCanvas.style.transform=e,this.fxCanvas.style.transform=e}dispose(){var e,t,n,r,s,a;this.disposed||(this.disposed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,(t=(e=this.gl)==null?void 0:e.getExtension("WEBGL_lose_context"))==null||t.loseContext(),this.gl=null,(r=(n=this.warpCanvas).remove)==null||r.call(n),(a=(s=this.fxCanvas).remove)==null||a.call(s))}initWarp(){var s,a,o;const e=((s=this.scene)==null?void 0:s.warps)??[];if(this.warpCanvas.style.display=e.length?"":"none",!e.length||!this.image)return;this.gl??(this.gl=((o=(a=this.warpCanvas).getContext)==null?void 0:o.call(a,"webgl"))??null);const t=this.gl;if(!t)return;if(!this.program){const l=t.createProgram();for(const[d,h]of[[t.VERTEX_SHADER,M0],[t.FRAGMENT_SHADER,E0]]){const u=t.createShader(d);t.shaderSource(u,h),t.compileShader(u),t.attachShader(l,u)}if(t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS)){console.warn("[AshmereBattlefield] Backdrop shader failed:",t.getProgramInfoLog(l)),this.gl=null;return}t.useProgram(l),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW);const c=t.getAttribLocation(l,"pos");t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,0,0),t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),this.program=l}t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,this.image);const n=new Float32Array(er*4),r=new Float32Array(er);e.slice(0,er).forEach((l,c)=>{n.set([l.u,l.v,l.ru,l.rv],c*4),r[c]=v0[l.kind]}),t.uniform4fv(t.getUniformLocation(this.program,"zone"),n),t.uniform1fv(t.getUniformLocation(this.program,"mode"),r)}start(){if(this.rafId!==null||typeof requestAnimationFrame>"u")return;const e=t=>{if(this.disposed||(this.rafId=requestAnimationFrame(e),t-this.lastFrame<Id-2))return;const n=this.lastFrame?Math.min(.1,(t-this.lastFrame)/1e3):Id/1e3;this.lastFrame=t,this.time+=n,this.render(n)};this.rafId=requestAnimationFrame(e)}render(e){var _;const t=this.image,n=this.fxCanvas.clientWidth,r=this.fxCanvas.clientHeight;if(!t||!n||!r)return;const s=Math.min(window.devicePixelRatio||1,1.5),a=Math.round(n*s),o=Math.round(r*s);for(const m of[this.warpCanvas,this.fxCanvas])(m.width!==a||m.height!==o)&&(m.width=a,m.height=o);const l=y0(a,o,t.naturalWidth||1280,t.naturalHeight||720),c=this.gl;c&&this.program&&((_=this.scene)!=null&&_.warps.length)&&(c.viewport(0,0,a,o),c.uniform2f(c.getUniformLocation(this.program,"size"),a,o),c.uniform4f(c.getUniformLocation(this.program,"rect"),l.x,l.y,l.w,l.h),c.uniform1f(c.getUniformLocation(this.program,"t"),this.time%600),c.drawArrays(c.TRIANGLE_STRIP,0,4));const d=this.ctx;if(!d)return;d.clearRect(0,0,a,o);const h={u:-l.x/l.w,v:-l.y/l.h,w:a/l.w,h:o/l.h},u=m=>l.x+m*l.w,p=m=>l.y+m*l.h,g=l.h/720;this.weather&&this.drawWeather(d,this.weather,e,a,o,g);for(const m of this.emitters)this.drawEffect(d,m,e,h,u,p,g);d.globalAlpha=1,d.globalCompositeOperation="source-over"}blob(e){let t=this.sprites.get(e);if(!t){t=document.createElement("canvas"),t.width=t.height=64;const n=t.getContext("2d"),r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,`rgba(${e},1)`),r.addColorStop(.45,`rgba(${e},0.5)`),r.addColorStop(1,`rgba(${e},0)`),n.fillStyle=r,n.fillRect(0,0,64,64),this.sprites.set(e,t)}return t}dot(e,t,n,r,s,a,o){o<=0||(e.globalAlpha=Math.min(1,o),e.drawImage(this.blob(t),n-s,r-a,s*2,a*2))}drawWeather(e,t,n,r,s,a){e.globalCompositeOperation="source-over",e.globalAlpha=.16,e.fillStyle=Pd(t.fogColor),e.fillRect(0,0,r,s);const o=t.velocity.x/14,l=-t.velocity.y/9,c=A0(t.particleColor),d=t.velocity.y<-3,h=t.particleSize*22*a;e.strokeStyle=Pd(t.particleColor),e.lineWidth=Math.max(1,1.6*a);for(const u of this.weatherParticles){u.x=Mn(u.x+(o+Math.sin(this.time*1.8+u.r*40)*t.swirl*.04)*n*(.7+u.r*.6)),u.y=Mn(u.y+(l||.01)*n*(.7+u.r*.6));const p=u.x*r,g=u.y*s;d?Fo(e,p,g,p-o*r*.035,g-l*s*.035,t.particleOpacity*.6):this.dot(e,c,p,g,h*(.6+u.r),h*(.6+u.r),t.particleOpacity*.75)}}drawEffect(e,{effect:t,particles:n},r,s,a,o,l){const c=this.time;switch(e.globalCompositeOperation="source-over",t.kind){case"fire":case"lamp":{e.globalCompositeOperation="lighter";const d=a(t.u),h=o(t.v),u=t.u*97+t.v*53,p=.72+.16*Math.sin(c*11+u)+.12*Math.sin(c*23+u*2.7),g=t.size??1;if(t.kind==="lamp"){const v=34*g*l*(.92+p*.12);this.dot(e,"255,186,92",d,h,v,v,.34*p);break}const _=t.green?"120,255,170":"255,178,74",m=t.green?"210,255,225":"255,235,160",f=70*g*l*(.9+p*.15);this.dot(e,_,d,h,f,f,.3*p);const S=l*g;for(const v of n){v.age+=r*(1.2+v.r),v.age>=1&&(v.age-=1);const x=v.r>.7,w=Math.sin(c*5+v.r*30)*(x?14:5)*S*v.age,A=d+(v.x-.5)*22*S+w,R=h+6*S-v.age*(x?95:34)*S,k=(x?2.6:11*(1-v.age*.6))*S,E=!x&&v.r>.35?m:_;this.dot(e,E,A,R,k,k*(x?1:1.5),(1-v.age)*(x?.9:.55))}break}case"smoke":{for(const d of n){d.age+=r*.16,d.age>=1&&(d.age-=1);const h=a(t.u)+(d.age*46+Math.sin(c*.9+d.r*20)*7)*l,u=o(t.v)-d.age*96*l,p=(9+d.age*30)*l;this.dot(e,t.dark?"62,52,48":"196,200,208",h,u,p,p,Math.sin(d.age*Math.PI)*(t.dark?.55:.3))}break}case"mist":{for(const d of n){d.x=Mn(d.x+(.012+d.r*.018)*r);const h=s.u-.15+d.x*(s.w+.3),u=t.v+(d.y-.5)*.07+Math.sin(c*.3+d.r*25)*.008;this.dot(e,"206,214,224",a(h),o(u),(110+d.r*90)*l,(24+d.r*22)*l,t.alpha*Math.sin(d.x*Math.PI)*1.4)}break}case"fall":{this.drawFall(e,t.what,n,r,s,a,o,l);break}case"motes":{e.globalCompositeOperation="lighter";for(const d of n){d.x=Mn(d.x+Math.sin(c*.4+d.r*30)*.03*r+.008*r),d.y=Mn(d.y-(.01+d.r*.02)*r);const h=(2+d.r*2.5)*l;this.dot(e,"255,230,170",a(t.u+d.x*t.w),o(t.v+d.y*t.h),h,h,.55*Math.sin(d.y*Math.PI)*(.6+.4*Math.sin(c*2+d.r*50)))}break}case"embers":{e.globalCompositeOperation="lighter";for(const d of n){d.y=Mn(d.y-(.08+d.r*.16)*r),d.x=Mn(d.x+Math.sin(c*1.6+d.r*30)*.02*r);const h=(2+d.r*2.6)*l;this.dot(e,"255,142,54",a(t.u+d.x*t.w),o(t.v+d.y*t.h),h,h,Math.sin(d.y*Math.PI)*.9)}break}case"glint":{e.globalCompositeOperation="lighter";for(const d of n){d.age+=r*(.25+d.r*.35),d.age>=1&&(d.age-=1,d.x=hn(),d.y=hn());const h=Math.max(0,Math.sin(d.age*Math.PI*3-Math.PI*2)),u=a(t.u+d.x*t.w),p=o(t.v+d.y*t.h),g=(5+d.r*6)*l*h;this.dot(e,"255,248,220",u,p,g,1.4*l,h),this.dot(e,"255,248,220",u,p,1.4*l,g,h)}break}case"drip":{e.strokeStyle="rgb(186,224,232)",e.lineWidth=Math.max(1,1.8*l);for(const d of n){d.y=Mn(d.y+(.8+d.r*.6)*r);const h=a(t.u+d.x*t.w),u=o(t.v+d.y*t.h);Fo(e,h,u,h,u-(10+d.r*14)*l,.5*Math.sin(d.y*Math.PI))}break}case"lightning":{const d=n[0];d.age+=r;const h=4+d.r*9;if(d.age>h+.45){d.age=0,d.r=hn();break}const u=d.age-h;if(u<0)break;const p=u<.1?1:u<.18?.25:Math.max(0,1-(u-.18)*3.7);e.globalCompositeOperation="lighter",this.dot(e,"190,205,255",a(t.u),o(t.v),300*l,170*l,p*.6);break}}}drawFall(e,t,n,r,s,a,o,l){const c=this.time,d={snow:.055,rain:1.1,leaves:.07,ash:.035,pages:.045}[t],h={snow:.012,rain:-.14,leaves:.035,ash:.01,pages:.03}[t];e.strokeStyle="rgb(190,208,226)",e.lineWidth=Math.max(1,1.1*l);for(const u of n){u.y=Mn(u.y+d*(.6+u.r*.8)*r),u.x=Mn(u.x+(h+Math.sin(c*1.3+u.r*40)*(t==="rain"?0:.03))*r);const p=a(s.u+u.x*s.w),g=o(u.y*.92),_=Math.min(1,(1-u.y)*5,u.y*8);if(t==="rain")Fo(e,p,g,p+3.4*l,g-(20+u.r*16)*l,.34*_);else if(t==="snow"||t==="ash"){const m=(t==="snow"?2.4+u.r*3:1.8+u.r*2.6)*l;this.dot(e,t==="snow"?"244,249,255":"186,180,172",p,g,m,m,.85*_)}else{const m=(t==="leaves"?6+u.r*4:9+u.r*6)*l,f=Math.abs(Math.sin(c*2+u.r*30));e.save(),e.translate(p,g),e.rotate(Math.sin(c*.9+u.r*20)*1.2+u.r*6),e.globalAlpha=.85*_,e.fillStyle=t==="pages"?"#d9cfb6":u.r>.5?"#c8752a":"#a9501f",e.beginPath(),t==="pages"?e.rect(-m/2,-m*f/3,m,m*.7*f+l):e.ellipse(0,0,m,m*.45*f+l,0,0,Math.PI*2),e.fill(),e.restore()}}}}function w0(i){const e="count"in i?i.count:i.kind==="fire"?16:i.kind==="smoke"||i.kind==="mist"?9:i.kind==="lightning"?1:0;return Array.from({length:e},(t,n)=>({x:hn(),y:hn(),r:hn(),age:i.kind==="lightning"?0:(n+hn())/e}))}function Mn(i){return i-Math.floor(i)}function Fo(i,e,t,n,r,s){i.globalAlpha=Math.max(0,Math.min(1,s)),i.beginPath(),i.moveTo(e,t),i.lineTo(n,r),i.stroke()}function Pd(i){return`#${i.toString(16).padStart(6,"0")}`}function A0(i){return`${i>>16&255},${i>>8&255},${i&255}`}const R0=350,C0=980,I0=1900,Ss=120,Hn={strong:"#62c786",weak:"#d96b5c",utility:"#6fb8d6",neutral:"#8f8578"};function Bo(i,e){return!e||i===void 0?Hn.utility:i==="strong"?Hn.strong:i==="weak"?Hn.weak:Hn.neutral}class Ld{constructor(e){L(this,"container");L(this,"pack");L(this,"callbacks");L(this,"root");L(this,"arenaBgImg");L(this,"arenaBgFade");L(this,"currentBackdropUrl","");L(this,"backdropFx");L(this,"backdropSwapTimer",null);L(this,"roundBadge");L(this,"weatherPill");L(this,"objectivePill");L(this,"inspectToggleBtn");L(this,"settingsToggleBtn");L(this,"playerFrame");L(this,"enemyFrame");L(this,"playerRibbon");L(this,"enemyRibbon");L(this,"ribbonState",{player:null,enemy:null});L(this,"ribbonTimers",{player:null,enemy:null});L(this,"lastActingSide",null);L(this,"stageSlot");L(this,"calloutsLayer");L(this,"logPopover");L(this,"logBody");L(this,"settingsPopover");L(this,"camGentleBtn");L(this,"camStaticBtn");L(this,"tooltipEl");L(this,"dockBanner");L(this,"dockBannerText");L(this,"passBtn");L(this,"abilityBtns");L(this,"swapBtn");L(this,"swapBackdrop");L(this,"swapTitle");L(this,"swapCloseBtn");L(this,"swapList");L(this,"teamOverlay");L(this,"resultOverlay");L(this,"cameraMode");L(this,"inspectMode",!1);L(this,"logOpen",!1);L(this,"settingsOpen",!1);L(this,"swapOpen",!1);L(this,"swapForced",!1);L(this,"allyTargetSlot",null);L(this,"inputLocked",!1);L(this,"disposed",!1);L(this,"currentState",null);L(this,"currentViewModels",[]);L(this,"logEntries",[]);L(this,"holdTimer",null);L(this,"suppressClickSlot",null);L(this,"calloutTimers",new Set);L(this,"onKeyDownBound");this.container=e.container,this.pack=e.pack,this.callbacks=e.callbacks??{},this.cameraMode=e.cameraMode??"gentle_pan",zl(),this.root=C("div","ab-root");const t=C("div","ab-arena-bg");this.arenaBgImg=document.createElement("img"),this.arenaBgImg.className="ab-arena-bg-img",this.arenaBgImg.alt="",this.arenaBgImg.decoding="async",this.arenaBgFade=document.createElement("img"),this.arenaBgFade.className="ab-arena-bg-fade",this.arenaBgFade.alt="",this.arenaBgFade.decoding="async";const n=C("div","ab-arena-bg-vignette");t.append(this.arenaBgImg,this.arenaBgFade),this.backdropFx=new T0(t),t.append(n);const r=C("header","ab-top-bar"),s=C("div","ab-header-grid"),a=C("div","ab-unit-col ab-col-player");this.playerFrame=C("div","ab-unit-frame ab-player"),this.playerFrame.setAttribute("role","button"),this.playerFrame.title="Tap to view full combat log",this.playerFrame.addEventListener("click",()=>this.toggleLog()),this.playerRibbon=C("div","ab-action-ribbon ab-ribbon-player is-empty"),this.playerRibbon.setAttribute("role","button"),this.playerRibbon.title="Tap to view full combat log",this.playerRibbon.addEventListener("click",()=>this.toggleLog()),a.append(this.playerFrame,this.playerRibbon);const o=C("div","ab-center-crest");this.roundBadge=C("span","ab-round-badge","Rd 1"),this.weatherPill=C("div","ab-weather-pill ab-hidden"),this.objectivePill=C("div","ab-objective-pill ab-hidden");const l=C("div","ab-crest-tools");this.inspectToggleBtn=gt("ab-crest-btn","?","Toggle ability tooltip inspect mode"),this.settingsToggleBtn=gt("ab-crest-btn","⚙","Battle settings"),this.inspectToggleBtn.addEventListener("click",()=>this.toggleInspectMode()),this.settingsToggleBtn.addEventListener("click",()=>this.toggleSettings()),l.append(this.inspectToggleBtn,this.settingsToggleBtn),o.append(this.roundBadge,this.weatherPill,this.objectivePill,l);const c=C("div","ab-unit-col ab-col-enemy");this.enemyFrame=C("div","ab-unit-frame ab-enemy"),this.enemyFrame.setAttribute("role","button"),this.enemyFrame.title="Tap to view full combat log",this.enemyFrame.addEventListener("click",()=>this.toggleLog()),this.enemyRibbon=C("div","ab-action-ribbon ab-ribbon-enemy is-empty"),this.enemyRibbon.setAttribute("role","button"),this.enemyRibbon.title="Tap to view full combat log",this.enemyRibbon.addEventListener("click",()=>this.toggleLog()),c.append(this.enemyFrame,this.enemyRibbon),s.append(a,o,c),r.append(s);const d=C("div","ab-stage-wrap");this.stageSlot=C("div","ab-stage-slot"),this.calloutsLayer=C("div","ab-callouts-layer"),this.logPopover=C("aside","ab-popover ab-hidden");const h=C("div","ab-popover-header");h.append(C("span","","Tactical Log"));const u=gt("ab-icon-btn","✕","Close log");u.addEventListener("click",()=>this.setLogOpen(!1)),h.append(u),this.logBody=C("div","ab-log-body"),this.logPopover.append(h,this.logBody),this.settingsPopover=C("aside","ab-popover ab-hidden");const p=C("div","ab-popover-header");p.append(C("span","","Settings"));const g=gt("ab-icon-btn","✕","Close settings");g.addEventListener("click",()=>this.setSettingsOpen(!1)),p.append(g);const _=C("div","ab-settings-body"),m=C("div","ab-setting-row");m.append(C("span","","Camera"));const f=C("div","ab-segmented");this.camGentleBtn=gt("","Gentle Pan"),this.camStaticBtn=gt("","Locked Static"),this.camGentleBtn.addEventListener("click",()=>this.handleCameraSelect("gentle_pan")),this.camStaticBtn.addEventListener("click",()=>this.handleCameraSelect("static")),f.append(this.camGentleBtn,this.camStaticBtn),m.append(f),_.append(m),this.settingsPopover.append(p,_),this.syncCameraButtons(),this.tooltipEl=C("div","ab-tooltip ab-hidden"),this.tooltipEl.setAttribute("role","tooltip"),this.swapBackdrop=C("div","ab-drawer-backdrop ab-hidden"),this.swapBackdrop.addEventListener("click",E=>{E.target===this.swapBackdrop&&!this.swapForced&&this.closeSwapDrawer()});const S=C("div","ab-drawer"),v=C("div","ab-drawer-header");this.swapTitle=C("div","ab-drawer-title","Swap Companion"),this.swapCloseBtn=gt("ab-icon-btn","✕","Close swap drawer"),this.swapCloseBtn.addEventListener("click",()=>this.closeSwapDrawer()),v.append(this.swapTitle,this.swapCloseBtn),this.swapList=C("div","ab-swap-list"),S.append(v,this.swapList),this.swapBackdrop.append(S),d.append(this.calloutsLayer,this.logPopover,this.settingsPopover,this.tooltipEl,this.swapBackdrop);const x=C("footer","ab-dock");this.dockBanner=C("div","ab-dock-banner ab-hidden"),this.dockBannerText=C("span","","Active companion is stunned."),this.passBtn=gt("ab-pass-btn","Pass Turn [P]"),this.passBtn.addEventListener("click",()=>{var E,M;this.inputLocked||(this.hideTooltip(),(M=(E=this.callbacks).onAction)==null||M.call(E,{type:"PASS"}))}),this.dockBanner.append(this.dockBannerText,this.passBtn);const w=C("div","ab-dock-grid"),A=this.createAbilityButton(0),R=this.createAbilityButton(1),k=this.createAbilityButton(2);this.abilityBtns=[A,R,k],this.swapBtn=gt("ab-action-btn ab-swap-btn",""),this.swapBtn.addEventListener("click",()=>{!this.currentState||this.inputLocked||(this.hideTooltip(),this.openSwapDrawer(this.currentState,!1))}),w.append(A,R,k,this.swapBtn),x.append(this.dockBanner,w),this.teamOverlay=C("div","ab-overlay ab-hidden"),this.resultOverlay=C("div","ab-overlay ab-hidden"),this.root.append(t,this.stageSlot,r,d,x,this.teamOverlay,this.resultOverlay),this.container.appendChild(this.root),this.onKeyDownBound=E=>this.handleKeyDown(E),typeof window<"u"&&window.addEventListener("keydown",this.onKeyDownBound)}getStageContainer(){return this.stageSlot}setArenaBackdrop(e){if(!(this.disposed||!e||e===this.currentBackdropUrl)){if(this.backdropFx.setBackdrop(e),!this.currentBackdropUrl){this.currentBackdropUrl=e,this.arenaBgImg.onload=()=>{this.arenaBgImg.classList.add("is-loaded")},this.arenaBgImg.src=e,this.arenaBgImg.complete&&this.arenaBgImg.classList.add("is-loaded");return}this.backdropSwapTimer!==null&&(clearTimeout(this.backdropSwapTimer),this.backdropSwapTimer=null),this.currentBackdropUrl=e,this.arenaBgFade.classList.remove("is-visible"),this.arenaBgFade.onload=()=>{this.disposed||(this.arenaBgFade.classList.add("is-visible"),this.backdropSwapTimer=setTimeout(()=>{this.disposed||(this.arenaBgImg.src=e,this.arenaBgImg.classList.add("is-loaded"),this.arenaBgFade.classList.remove("is-visible"),this.backdropSwapTimer=null)},460))},this.arenaBgFade.src=e}}setBackdropParallax(e){if(this.disposed)return;const n=`translate3d(${Math.max(-18,Math.min(18,-e*14)).toFixed(1)}px, 0, 0)`;this.backdropFx.setTransform(n),this.arenaBgImg.style.transform=n,this.arenaBgFade.style.transform=n}renderBattle(e,t=!1){var n;this.disposed||(this.currentState=e,this.inputLocked=t,t||this.backdropFx.setWeather(((n=e.weather)==null?void 0:n.id)??null),this.roundBadge.textContent=`Rd ${e.round}`,this.renderWeatherPill(e),e.objectiveCount>0?(this.objectivePill.textContent=`${e.objectiveLabel}: ${e.objectivesBroken} / ${e.objectiveCount}`,this.objectivePill.classList.remove("ab-hidden")):this.objectivePill.classList.add("ab-hidden"),this.renderUnitFrame(this.playerFrame,e.player,!1),this.renderUnitFrame(this.enemyFrame,e.enemy,!0,e.bearingDuel),this.markFirstStriker(e),this.renderDock(e,t),e.phase==="AWAITING_FORCED_SWAP"&&!t?this.openSwapDrawer(e,!0):this.swapOpen&&!this.swapForced&&(this.allyTargetSlot!==null?this.populateAllyTargetDrawer(e,this.allyTargetSlot):this.populateSwapDrawer(e)))}appendLogEvents(e,t){var r;if(this.disposed)return;const n=$l(e,t,this.pack,{bearingDuel:(r=this.currentState)==null?void 0:r.bearingDuel});if(n.length!==0){for(const s of n)this.logEntries.push(s);this.logEntries.length>Ss&&(this.logEntries=this.logEntries.slice(-Ss)),this.renderLogBody()}}appendLogEntry(e){this.disposed||(this.logEntries.push(e),this.logEntries.length>Ss&&(this.logEntries=this.logEntries.slice(-Ss)),this.renderLogBody())}clearLog(){this.logEntries=[],this.logBody.textContent="",this.clearActionRibbons()}handleLiveEvent(e){var n,r;if(this.disposed)return;const t=!!((n=this.currentState)!=null&&n.bearingDuel);switch(e.type){case"WEATHER_CHANGED":case"WEATHER_EXPIRED":this.backdropFx.setWeather(e.type==="WEATHER_CHANGED"?e.weatherId:null);break;case"ROUND_START":this.lastActingSide=null,this.settleRibbon("player"),this.settleRibbon("enemy");return;case"ABILITY_USED":{this.lastActingSide=e.side;const a=e.style==="spell"||e.style==="buff"?"✦":"⚔";this.updateRibbon(e.side,{title:`${a} ${e.abilityName}`,outcome:"",details:[],accent:wn[e.family]??"#d8a24c",tone:"neutral",abilityId:e.abilityId,totalDamage:0,hitCount:0});return}case"DAMAGE":{const s=e.effectiveness==="strong"?"Strong ▲":e.effectiveness==="weak"?"Weak ▼":"",a=[];e.amplifiedByHowl&&a.push("2× Amp"),e.cappedByMagic&&a.push("Magic Cap"),e.reducedByBoss&&a.push("Boss DR"),e.reducedBySandstorm&&a.push("Squall DR");const o=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"damage",l=t&&e.targetSide==="enemy"?"Bearing":"dmg";if(e.sourceKind==="ability"&&((r=this.ribbonState[e.sourceSide])==null?void 0:r.abilityId)===e.abilityId){const g=this.ribbonState[e.sourceSide],_=(g.totalDamage??0)+e.amount,m=(g.hitCount??0)+1,f=e.totalHits&&e.totalHits>1?` (${m} hits)`:"",S=[`→ ${_} ${l}${f}`];s&&S.push(s);const v=[...g.details];for(const x of a)v.includes(x)||v.push(x);this.updateRibbon(e.sourceSide,{...g,outcome:S.join(" · "),details:v,tone:o,totalDamage:_,hitCount:m});return}const c=e.sourceKind==="delayed"?e.sourceSide:e.targetSide,d=e.sourceKind==="dot"?`🔥 DoT -${e.amount} ${l}`:e.sourceKind==="weather"?`❄ Weather -${e.amount} ${l}`:`⚔ Delayed -${e.amount} ${l}`,h=this.ribbonState[c];if(h&&h.abilityId&&e.sourceKind!=="delayed"){const g=h.details.includes(d)?h.details:[...h.details,d];this.updateRibbon(c,{...h,details:g});return}const u=e.sourceKind==="dot"?"🔥 DoT":e.sourceKind==="weather"?"❄ Weather":"⚔ Delayed Strike",p=[`→ ${e.amount} ${l}`];s&&p.push(s),this.updateRibbon(c,{title:u,outcome:p.join(" · "),details:a,accent:e.sourceKind==="weather"?"#88c2d8":"#d96b5c",tone:o});return}case"ATTACK_MISSED":{const s=this.ribbonState[e.attackerSide],a=e.reason==="deflected"?"→ Deflected!":"→ Missed!";s&&s.abilityId===e.abilityId?this.updateRibbon(e.attackerSide,{...s,outcome:a,tone:"status"}):this.updateRibbon(e.attackerSide,{title:"⚔ Strike",outcome:a,details:[],accent:"#a99d8b",tone:"status"});return}case"HEAL":{const s=this.ribbonState[e.side];if(e.sourceKind==="ability"&&s&&s.abilityId===e.abilityId){this.updateRibbon(e.side,{...s,outcome:s.outcome?`${s.outcome} · +${e.amount} HP`:`→ +${e.amount} HP`,tone:"heal"});return}if((e.sourceKind==="passive"||e.sourceKind==="hot")&&s&&s.abilityId){const o=e.sourceKind==="passive"?`★ Recovery +${e.amount} HP`:`✦ Regen +${e.amount} HP`,l=s.details.includes(o)?s.details:[...s.details,o];this.updateRibbon(e.side,{...s,details:l});return}const a=e.sourceKind==="passive"?"★ Recovery":e.sourceKind==="hot"?"✦ Regen":"✦ Field Draught";this.updateRibbon(e.side,{title:a,outcome:`→ +${e.amount} HP`,details:[],accent:"#6da882",tone:"heal"});return}case"STATUS_APPLIED":{const s=`${e.statusName} ${e.duration}r`,a=this.lastActingSide;if(a&&this.ribbonState[a]){const o=this.ribbonState[a];if(!o.outcome)this.updateRibbon(a,{...o,outcome:`→ ${s}`,tone:"status"});else{const l=o.details.includes(s)?o.details:[...o.details,s];this.updateRibbon(a,{...o,details:l})}return}this.updateRibbon(e.side,{title:"✦ Status",outcome:`→ ${s}`,details:[],accent:"#d8a24c",tone:"status"});return}case"STATUS_IMMUNE":{const s=this.lastActingSide;if(s&&this.ribbonState[s]){const a=this.ribbonState[s],o=`Immune (${e.reason.replace(/_/g," ")})`,l=a.details.includes(o)?a.details:[...a.details,o];this.updateRibbon(s,{...a,details:l})}return}case"WEATHER_CHANGED":{const s=this.pack.getWeatherDisplayName(e.weatherId)||e.weatherName,a=`${s} (${e.duration}r)`,o=this.ribbonState[e.sourceSide];if(o&&o.abilityId&&this.lastActingSide===e.sourceSide){if(!o.outcome)this.updateRibbon(e.sourceSide,{...o,outcome:`→ ${a}`,tone:"weather"});else{const l=`❄ ${a}`,c=o.details.includes(l)?o.details:[...o.details,l];this.updateRibbon(e.sourceSide,{...o,details:c})}return}this.updateRibbon(e.sourceSide,{title:`❄ ${s}`,outcome:`→ ${e.duration} rounds`,details:[],accent:"#88c2d8",tone:"weather"});return}case"TELEGRAPH_STARTED":this.updateRibbon(e.side,{title:"⚠ Charging",outcome:e.label,details:[],accent:"#e86c5c",tone:"telegraph"});return;case"TELEGRAPH_CANCELLED":this.updateRibbon(e.side,{title:"✕ Interrupted",outcome:"Stun broke charge!",details:[],accent:"#d8a24c",tone:"status"});return;case"PHASE_CHANGED":this.updateRibbon(e.side,{title:"✦ Phase Shift",outcome:e.banner,details:[],accent:"#e5b762",tone:"telegraph"});return;case"UNIT_SWAPPED":this.lastActingSide=e.side,this.updateRibbon(e.side,{title:"⇄ Swap",outcome:`Sent out ${e.unitName}`,details:[],accent:"#c8b07a",tone:"neutral"});return;case"PASSIVE_TRIGGERED":{if(e.passive==="humanoid_recovery")return;const s=`★ ${e.detail||e.passive.replace(/_/g," ")}`,a=this.ribbonState[e.side];if(a&&a.abilityId){const o=a.details.includes(s)?a.details:[...a.details,s];this.updateRibbon(e.side,{...a,details:o})}else this.updateRibbon(e.side,{title:s,outcome:"",details:[],accent:"#c49cf0",tone:"status"});return}case"TRINKET_TRIGGERED":{const s=`◆ ${e.trinketName}`,a=this.ribbonState[e.side];if(a){const o=a.details.includes(s)?a.details:[...a.details,s];this.updateRibbon(e.side,{...a,details:o})}return}case"TURN_PASSED":this.lastActingSide=e.side,this.updateRibbon(e.side,{title:"⏳ Pass",outcome:"Held stance",details:[],accent:"#9a8f80",tone:"neutral"});return;case"TURN_SKIPPED":this.lastActingSide=e.side,this.updateRibbon(e.side,{title:"⚡ Stunned",outcome:"Turn skipped",details:[],accent:"#d8a24c",tone:"status"});return;case"UNIT_KO":this.updateRibbon(e.side,{title:"✕ Fallen",outcome:`${e.unitName} knocked out`,details:[],accent:"#d96b5c",tone:"ko"});return;case"OBJECTIVE_PROGRESS":this.updateRibbon("enemy",{title:"✦ Objective",outcome:`${e.label}: ${e.broken} / ${e.total}`,details:[],accent:"#f3d88b",tone:"status"});return;default:return}}showCallout(e){if(this.disposed)return;const t=C("div",`ab-callout ab-side-${e.side} ab-callout-${e.kind}`,e.text);this.calloutsLayer.appendChild(t);const n=setTimeout(()=>{this.calloutTimers.delete(n),t.remove()},C0);this.calloutTimers.add(n)}showTeamSelect(e){if(this.disposed)return;const t=e.maxSquadSize??3;let n=Wl(e.roster,e.lastSquadIds,e.hardMode,t);const r=e.unlockedTrinkets??[];let s=null,a=null;const o=new Map,l=new Map;for(const d of e.roster){const h=e.pack.getUnit(d.unitId),u=d.loadout??h.abilities;o.set(d.unitId,[u[0],u[1],u[2]]),l.set(d.unitId,d.trinketId??null)}const c=()=>{var M,P;const d=this.teamOverlay.querySelector(".ab-modal-body"),h=d?d.scrollTop:0;this.teamOverlay.textContent="";const u=C("div","ab-modal"),p=C("div","ab-modal-header");p.append(C("div","ab-modal-kicker",e.hardMode?"Team Select · Hard Mode":"Team Select"),C("div","ab-modal-title",e.encounter.title));const g=C("div","ab-modal-body"),_=C("div","ab-intel-section");_.append(C("div","ab-section-label","Encounter Intel · Resistances & Enemy Moves"));const m=Kl(e.encounter,e.pack);for(const U of m){const z=C("div","ab-intel-card");z.style.setProperty("--ab-intel-accent",wn[U.family]??"#d96b5c");const q=C("div","ab-intel-head"),j=C("div","ab-intel-name"),X=C("span","ab-family-dot");X.style.backgroundColor=wn[U.family]??"#d8a24c",j.append(X,document.createTextNode(U.name)),U.isBoss&&j.append(C("span","ab-boss-tag","Boss")),q.append(j,C("span","ab-unit-level",`Lv ${U.level} · ${U.familyName}`)),z.append(q);const V=C("div","ab-intel-pills");U.weakToAttackFamilies.length>0&&V.append(C("span","ab-intel-pill ab-intel-pill-good",`Weak vs: ${U.weakToAttackFamilies.join(", ")} (+50%)`)),U.resistsAttackFamilies.length>0&&V.append(C("span","ab-intel-pill ab-intel-pill-warn",`Resists: ${U.resistsAttackFamilies.join(", ")} (-33%)`)),V.append(C("span","ab-intel-pill ab-intel-pill-info",`Attacks: Strong vs ${U.dealsStrongTo} · Weak vs ${U.dealsWeakTo}`));for(const B of U.traits)V.append(C("span","ab-intel-pill ab-intel-pill-trait",B));if(z.append(V),U.abilities.length>0){const B=C("div","ab-intel-moves");for(const te of U.abilities){const se=C("div","ab-intel-move"),me=C("div","ab-intel-move-head"),Re=C("span","ab-family-dot");Re.style.backgroundColor=wn[te.family]??"#d8a24c",me.append(Re,C("span","",te.name));for(const Ve of te.tags)me.append(C("span",Ve==="Telegraphed"?"ab-badge ab-badge-stunned":"ab-badge ab-badge-acc",Ve));se.append(me,C("div","ab-intel-move-desc",te.description)),B.append(se)}z.append(B)}_.append(z)}g.append(_),e.autoRallied&&g.append(C("div","ab-notice-banner","All companions were Downed — rallied your squad at 1 HP to prevent soft-lock.")),g.append(C("div","ab-section-label",`Your Squad & Loadout (Pick up to ${t} · Slot 1 Leads First)`));const f=C("div","ab-color-key"),S=[[Hn.strong,"Strong (+50%)"],[Hn.utility,"Utility / Ward / Heal"],[Hn.neutral,"Neutral"],[Hn.weak,"Resisted (-33%)"]];for(const[U,z]of S){const q=C("span","ab-key-item"),j=C("span","ab-key-swatch");j.style.backgroundColor=U,q.append(j,document.createTextNode(z)),f.append(q)}g.append(f);const v=C("div","ab-roster-grid");for(const U of e.roster){const z=e.hardMode&&U.hp<=0,q=n.indexOf(U.unitId),j=q>=0,X=e.pack.getUnit(U.unitId),V=X.abilityPool??X.abilities.map(Ne=>({id:Ne,unlockLevel:1})),B=new Set(U.unlockedAbilities??V.filter(Ne=>Ne.unlockLevel<=U.level).map(Ne=>Ne.id)),te=o.get(U.unitId)??[...X.abilities],se=l.get(U.unitId)??null,me=B.size>3||r.length>0,Re=ea(U.family,te,e.encounter,e.pack),Ve=C("div","ab-roster-item"),Z=gt(`ab-roster-card${j?" ab-selected":""}`,"");Z.disabled=z;const re=C("div","ab-roster-card-top"),ge=C("div","");ge.style.display="flex",ge.style.alignItems="center",ge.style.gap="9px",ge.style.minWidth="0";const le=C("span","ab-roster-slot-num",j?String(q+1):""),Ee=C("div","");Ee.style.minWidth="0";const Xe=C("div","ab-intel-move-head");Xe.append(C("span","ab-unit-name",U.name)),q===0?Xe.append(C("span","ab-lead-badge","★ Leads First")):q>0&&Xe.append(C("span","ab-reserve-badge",`Reserve #${q+1}`));const Ae=C("div","ab-unit-subrow"),ht=C("span","ab-family-tag"),dt=C("span","ab-family-dot");if(dt.style.backgroundColor=wn[U.family]??"#d8a24c",ht.append(dt,document.createTextNode(`${e.pack.getFamilyDisplayName(U.family)} · Lv ${U.level}`)),Ae.append(ht),se){const Ne=e.pack.getTrinket(se),Se=C("span","ab-status-pill ab-status-trinket",Ne?`◆ ${Ne.name} (${Ne.shortEffect})`:se);Se.title=(Ne==null?void 0:Ne.description)??se,Ae.append(Se)}if(Ee.append(Xe,Ae),Re.badges.length>0){const Ne=C("div","ab-roster-matchups");for(const Se of Re.badges)Ne.append(C("span",`ab-intel-pill ab-intel-pill-${Se.tone}`,Se.label));Ee.append(Ne)}ge.append(le,Ee);const He=C("div","");if(He.style.textAlign="right",He.style.flexShrink="0",z)He.append(C("span","ab-badge ab-badge-stunned","Downed · 0 HP"));else{const Ne=e.hardMode?U.hp:U.maxHp;He.append(C("div","ab-unit-level",`${Ne} / ${U.maxHp} HP`))}re.append(ge,He);const I=C("div","ab-roster-moves-strip");for(const Ne of Re.moveSummaries){const Se=C("div","ab-roster-move-mini");Se.style.setProperty("--ab-move-accent",Bo(Ne.effectiveness,Ne.effectiveness!==void 0));const Ce=C("div","ab-roster-move-title");Ce.append(C("span","",Ne.name)),Ne.effectiveness==="strong"?Ce.append(C("span","ab-badge ab-badge-strong","Strong ▲")):Ne.effectiveness==="weak"&&Ce.append(C("span","ab-badge ab-badge-weak","Weak ▼")),Se.append(Ce,C("div","ab-roster-move-desc",Ne.description)),I.append(Se)}if(Z.append(re,I),Z.addEventListener("click",()=>{z||(j?n=n.filter(Ne=>Ne!==U.unitId):n.length<t&&(n=[...n,U.unitId]),c())}),Ve.append(Z),me||q>0){const Ne=C("div","ab-roster-toolbar");if(q>0){const Se=gt("ab-make-lead-btn","★ Make Lead");Se.addEventListener("click",()=>{n=[U.unitId,...n.filter(Ce=>Ce!==U.unitId)],a=`${U.name} will lead first.`,c()}),Ne.append(Se)}if(me){const Se=s===U.unitId,Ce=gt("ab-loadout-toggle",Se?"Hide Moves & Trinket ▲":"Customize Moves & Trinket ▼");Ce.addEventListener("click",()=>{s=Se?null:U.unitId,c()}),Ne.append(Ce)}if(Ve.append(Ne),me&&s===U.unitId){const Se=C("div","ab-loadout-panel");Se.append(C("div","ab-loadout-section-title","Active Moves (Tap to equip 3)"));const Ce=C("div","ab-pick-move-list"),Me=ea(U.family,V.map(We=>We.id),e.encounter,e.pack).moveSummaries;if(V.forEach((We,ye)=>{const T=e.pack.getAbility(We.id),b=Me[ye],O=B.has(We.id),J=te.includes(We.id),Q=gt(`ab-pick-move-card${J?" ab-active":""}`,"");Q.style.setProperty("--ab-move-accent",Bo(b.effectiveness,b.effectiveness!==void 0)),Q.disabled=!O;const K=C("div","ab-intel-move-head");K.append(C("span","",O?T.name:`${T.name} (Lv ${We.unlockLevel})`)),b.effectiveness==="strong"?K.append(C("span","ab-badge ab-badge-strong","Strong ▲")):b.effectiveness==="weak"&&K.append(C("span","ab-badge ab-badge-weak","Weak ▼"));for(const ce of b.tags)K.append(C("span","ab-badge ab-badge-acc",ce));Q.append(K,C("div","ab-intel-move-desc",T.description)),Q.addEventListener("click",()=>{var ae,de;if(!O)return;const ce=Ns(te,We.id);ce&&(o.set(U.unitId,ce),(de=(ae=this.callbacks).onLoadoutChange)==null||de.call(ae,U.unitId,ce),a=`${U.name} equipped ${T.name}.`,c())}),Ce.append(Q)}),Se.append(Ce),r.length>0){Se.append(C("div","ab-loadout-section-title","Field Trinket · Passive Bonus (Active automatically while worn — 1 per companion)"));const We=C("div","ab-pick-move-list"),ye=gt(`ab-pick-move-card${se===null?" ab-active":""}`,"");ye.style.setProperty("--ab-move-accent",Hn.neutral),ye.append(C("div","ab-intel-move-head","No Trinket"),C("div","ab-intel-move-desc","Leave this companion's passive trinket slot empty.")),ye.addEventListener("click",()=>{var T,b;l.set(U.unitId,null),(b=(T=this.callbacks).onTrinketEquip)==null||b.call(T,U.unitId,null),a=`${U.name} unequipped trinket.`,c()}),We.append(ye);for(const T of r){const b=e.pack.getTrinket(T),O=se===T;let J=null;for(const[ce,ae]of l.entries())if(ce!==U.unitId&&ae===T){J=((M=e.pack.book.units[ce])==null?void 0:M.name)??((P=e.roster.find(de=>de.unitId===ce))==null?void 0:P.name)??ce;break}const Q=gt(`ab-pick-move-card${O?" ab-active":""}`,"");Q.style.setProperty("--ab-move-accent","#d8a24c"),Q.title=(b==null?void 0:b.description)??T;const K=C("div","ab-intel-move-head");K.append(C("span","",(b==null?void 0:b.name)??T),C("span","ab-badge ab-badge-bonus","Passive")),J&&K.append(C("span","ab-badge ab-badge-cd",`On ${J}`)),Q.append(K,C("div","ab-intel-move-desc",(b==null?void 0:b.description)??(b==null?void 0:b.shortEffect)??"")),Q.addEventListener("click",()=>{var ae,de,$e;const ce=(de=(ae=this.callbacks).onTrinketEquip)==null?void 0:de.call(ae,U.unitId,T);for(const[ne,_e]of l.entries())ne!==U.unitId&&_e===T&&l.set(ne,null);if(l.set(U.unitId,T),ce!=null&&ce.movedFromUnitId){const ne=(($e=e.pack.book.units[ce.movedFromUnitId])==null?void 0:$e.name)??ce.movedFromUnitId;a=`Moved ${(b==null?void 0:b.name)??T} from ${ne}.`}else a=`${U.name} equipped ${(b==null?void 0:b.name)??T}.`;c()}),We.append(Q)}Se.append(We)}Ve.append(Se)}}v.append(Ve)}g.append(v);const x=C("div","ab-modal-footer"),w=C("div","ab-footer-lead"),A=n.map(U=>{var z;return((z=e.roster.find(q=>q.unitId===U))==null?void 0:z.name)??U});A.length>0?w.append(C("div","ab-footer-lead-main",`★ Leads First: ${A[0]}`),C("div","ab-footer-lead-sub",a||(A.length>1?`Reserves: ${A.slice(1).join(", ")}`:"No reserves selected"))):w.append(C("div","ab-footer-lead-main","Select at least 1 companion to lead"));const R=C("div","ab-footer-actions"),k=C("span","ab-round-badge",`${n.length} / ${t}`),E=gt("ab-btn-primary","Start Battle");E.disabled=n.length===0,E.addEventListener("click",()=>{var U,z;n.length!==0&&(this.hideTeamSelect(),(z=(U=this.callbacks).onTeamConfirm)==null||z.call(U,[...n]))}),R.append(k,E),x.append(w,R),u.append(p,g,x),this.teamOverlay.append(u),h>0&&(g.scrollTop=h)};c(),this.teamOverlay.classList.remove("ab-hidden")}hideTeamSelect(){this.teamOverlay.classList.add("ab-hidden"),this.teamOverlay.textContent=""}openSwapDrawer(e,t=!1){this.disposed||(this.currentState=e,this.allyTargetSlot=null,this.swapOpen=!0,this.swapForced=t,this.swapTitle.textContent=t?"Choose Next Companion":"Swap Companion (Braced 50% DR)",this.swapCloseBtn.style.display=t?"none":"",this.populateSwapDrawer(e),this.swapBackdrop.classList.remove("ab-hidden"))}openAllyTargetDrawer(e,t,n){this.disposed||(this.currentState=e,this.allyTargetSlot=t,this.swapOpen=!0,this.swapForced=!1,this.swapTitle.textContent=`${n} — Choose Ally`,this.swapCloseBtn.style.display="",this.populateAllyTargetDrawer(e,t),this.swapBackdrop.classList.remove("ab-hidden"))}closeSwapDrawer(){this.swapForced||(this.swapOpen=!1,this.allyTargetSlot=null,this.swapBackdrop.classList.add("ab-hidden"))}showVictory(e,t){if(this.disposed)return;this.swapForced=!1,this.closeSwapDrawer(),this.hideTooltip(),this.resultOverlay.textContent="";const n=C("div","ab-modal"),r=C("div","ab-modal-header");r.append(C("div","ab-modal-kicker",e.bearingDuel?"Formal Yield":"Victory"),C("div","ab-modal-title",e.encounterTitle));const s=C("div","ab-modal-body"),a=C("div","ab-xp-list");for(const c of t){const d=e.player.units.find(v=>v.unitId===c.unitId),h=(d==null?void 0:d.name)??this.pack.getUnit(c.unitId).name,u=C("div","ab-xp-row"),p=C("div","ab-xp-top");p.append(C("span","ab-unit-name",h));const g=C("div","");g.style.display="flex",g.style.alignItems="center",g.style.gap="6px",g.append(C("span","ab-unit-level",`+${c.xpGained} XP`)),c.leveledUp?g.append(C("span","ab-levelup-chip",`Lv ${c.oldLevel} → Lv ${c.newLevel}`)):g.append(C("span","ab-round-badge",`Lv ${c.newLevel}`)),p.append(g),u.append(p);const _=or(c.newLevel,this.pack.getLevelCap()),m=_>0?Math.min(100,Math.round(c.newXp/_*100)):100,f=C("div","ab-xp-bar"),S=C("div","ab-xp-bar-fill");if(S.style.width=`${m}%`,f.append(S),u.append(f),c.leveledUp){const v=c.newStats.maxHp-c.oldStats.maxHp,x=c.newStats.power-c.oldStats.power,w=c.newStats.speed-c.oldStats.speed;u.append(C("div","ab-stat-deltas",`Level Up! +${v} HP · +${x} Power · +${w} Speed`))}if(c.unlockedAbilityIds&&c.unlockedAbilityIds.length>0)for(const v of c.unlockedAbilityIds){const x=this.pack.core.abilities[v];x&&u.append(C("div","ab-move-unlock",`New Move Unlocked: ${x.name} — ${x.description}`))}a.append(u)}s.append(a);const o=C("div","ab-modal-footer"),l=gt("ab-btn-primary","Continue");l.addEventListener("click",()=>{var c,d;this.hideResultOverlay(),(d=(c=this.callbacks).onVictoryContinue)==null||d.call(c)}),o.append(l),n.append(r,s,o),this.resultOverlay.append(n),this.resultOverlay.classList.remove("ab-hidden")}showDefeat(e){if(this.disposed)return;this.swapForced=!1,this.closeSwapDrawer(),this.hideTooltip(),this.resultOverlay.textContent="";const t=C("div","ab-modal"),n=C("div","ab-modal-header");n.append(C("div","ab-modal-kicker","Defeat"),C("div","ab-modal-title",e.encounterTitle));const r=C("div","ab-modal-body");r.append(C("div","",e.bearingDuel?"Your squad can stand no longer. The Trial is decided; the tale goes on.":e.noRetry?"Your squad can stand no longer. This fight can't be retried; the story goes on.":"Your squad has fallen. Retry this encounter from Turn 1 or continue on."));const s=C("div","ab-modal-footer"),a=gt("ab-btn-secondary","Retry Battle");a.addEventListener("click",()=>{var l,c;this.hideResultOverlay(),(c=(l=this.callbacks).onDefeatRetry)==null||c.call(l)});const o=gt("ab-btn-primary","Continue");o.addEventListener("click",()=>{var l,c;this.hideResultOverlay(),(c=(l=this.callbacks).onDefeatContinue)==null||c.call(l)}),e.bearingDuel||e.noRetry?s.append(o):s.append(a,o),t.append(n,r,s),this.resultOverlay.append(t),this.resultOverlay.classList.remove("ab-hidden")}hideResultOverlay(){this.resultOverlay.classList.add("ab-hidden"),this.resultOverlay.textContent=""}setCameraMode(e){this.cameraMode=e,this.syncCameraButtons()}dispose(){if(!this.disposed){this.disposed=!0,this.backdropFx.dispose(),this.holdTimer&&(clearTimeout(this.holdTimer),this.holdTimer=null),this.backdropSwapTimer!==null&&(clearTimeout(this.backdropSwapTimer),this.backdropSwapTimer=null);for(const e of this.calloutTimers)clearTimeout(e);this.calloutTimers.clear();for(const e of["player","enemy"])this.ribbonTimers[e]&&(clearTimeout(this.ribbonTimers[e]),this.ribbonTimers[e]=null);typeof window<"u"&&window.removeEventListener("keydown",this.onKeyDownBound),this.root.remove()}}renderWeatherPill(e){if(!e.weather){this.weatherPill.classList.add("ab-hidden"),this.weatherPill.textContent="";return}const t=this.pack.core.weathers[e.weather.id],n=this.pack.getWeatherDisplayName(e.weather.id)||e.weather.name;this.weatherPill.textContent="",this.weatherPill.append(C("span","",n),C("span","ab-weather-turns",`${e.weather.roundsRemaining}r`)),this.weatherPill.title=(t==null?void 0:t.description)??n,this.weatherPill.classList.remove("ab-hidden")}markFirstStriker(e){var o;const t=l=>{const c=l.units[l.activeIndex];return c&&c.hp>0?Ti(c,e.round,this.pack):0},n=t(e.player),r=t(e.enemy);if(n<=0||r<=0)return;const s=C("span","ab-first-tag",n===r?"⚡ Speed tie":"⚡ Strikes first");s.title=`Speed ${n} vs ${r}. Quick moves and swaps can still jump the queue.`,(o=(n>=r?this.playerFrame:this.enemyFrame).querySelector(".ab-unit-subrow"))==null||o.append(s)}renderUnitFrame(e,t,n,r=!1){const s=t.units[t.activeIndex];if(e.textContent="",!s)return;const a=C("div","ab-unit-header"),o=C("div","");o.style.display="flex",o.style.alignItems="center",o.style.gap="5px",o.style.minWidth="0",n&&(o.style.flexDirection="row-reverse"),o.append(C("span","ab-unit-name",s.name)),s.isBoss&&o.append(C("span","ab-boss-tag","Boss"));const l=Yl(s.level,n);if(l){const S=C("span","ab-mastery-badge",l);S.title=jl(ar(s.level))??`Mastery Rank ${l}`,o.append(S)}a.append(o,C("span","ab-unit-level",`Lv ${s.level}`));const c=C("div","ab-unit-subrow"),d=C("span","ab-family-tag"),h=C("span","ab-family-dot");h.style.backgroundColor=wn[s.family]??"#d8a24c",d.append(h,document.createTextNode(this.pack.getFamilyDisplayName(s.family)));const u=C("span","ab-inline-statuses");if(s.pendingTelegraph){const S=C("span","ab-status-pill ab-status-telegraph","⚠ Charging");S.title=`${s.pendingTelegraph.label} — Deflect, Swap-Brace, or Stun to counter!`,u.append(S)}if(this.inspectMode&&s.trinketId){const S=this.pack.getTrinket(s.trinketId),v=C("span","ab-status-pill ab-status-trinket",(S==null?void 0:S.name)??s.trinketId);v.title=(S==null?void 0:S.description)??s.trinketId,u.append(v)}for(const S of s.statuses){const v=this.pack.core.statuses[S.id],x=C("span",`ab-status-pill ab-status-${(v==null?void 0:v.kind)??"buff"}`,`${(v==null?void 0:v.name)??S.id} ${S.duration}r`);x.title=(v==null?void 0:v.description)??S.id,u.append(x)}const p=C("span","ab-reserve-pips");t.units.forEach((S,v)=>{const x=C("span",`ab-pip${v===t.activeIndex?" ab-pip-active":S.hp<=0?" ab-pip-ko":""}`);x.title=`${S.name} (${S.hp}/${S.maxHp} HP)`,p.append(x)}),c.append(d,u,p);const g=s.maxHp>0?Math.max(0,Math.min(100,s.hp/s.maxHp*100)):0,_=C("div",`ab-hp-track${r?" ab-bearing-track":""}`),m=C("div",r?"ab-hp-fill ab-bearing-fill":`ab-hp-fill${g<=25?" ab-hp-low":g<=55?" ab-hp-mid":""}`);m.style.width=`${g}%`;const f=C("div","ab-hp-text",s.invulnerable?"UNMOVED":r?`BEARING ${s.hp} / ${s.maxHp}`:`${s.hp} / ${s.maxHp}`);_.append(m,f),e.append(a,c,_)}renderDock(e,t){const n=Kt(e,"player",this.pack),r=Gl(e,this.pack,t);this.currentViewModels=r;for(let c=0;c<3;c++){const d=r[c],h=this.abilityBtns[c];h.disabled=d.disabled&&!this.inspectMode,h.style.borderLeftColor=Bo(d.effectiveness,kr(d.ability)),h.textContent="";const u=C("div","ab-action-top");u.append(C("span","ab-action-name",d.ability.name),C("span","ab-hotkey",`[${d.hotkey}]`));const p=C("div","ab-action-badges");d.stunned?p.append(C("span","ab-badge ab-badge-stunned","Stunned")):(d.effectiveness==="strong"?p.append(C("span","ab-badge ab-badge-strong","Strong ▲")):d.effectiveness==="weak"&&p.append(C("span","ab-badge ab-badge-weak","Weak ▼")),d.cooldown>0&&p.append(C("span","ab-badge ab-badge-cd",`CD ${d.cooldown}`)),d.accuracy<100&&p.append(C("span","ab-badge ab-badge-acc",`${d.accuracy}%`)),d.conditionMet&&p.append(C("span","ab-badge ab-badge-bonus","★ Bonus")),p.childNodes.length===0&&p.append(C("span","",d.familyName))),h.append(u,p)}const s=!t&&(e.phase==="AWAITING_ACTION"||e.phase==="AWAITING_FORCED_SWAP")&&n.legalSwapIndices.length>0;this.swapBtn.disabled=!s,this.swapBtn.textContent="";const a=C("div","ab-action-top");a.append(C("span","ab-action-name","Swap"),C("span","ab-hotkey","[4]"));const o=C("div","ab-action-badges");if(o.append(C("span","",n.legalSwapIndices.length>0?`${n.legalSwapIndices.length} reserve${n.legalSwapIndices.length===1?"":"s"} · 50% Guard`:"No reserves")),this.swapBtn.append(a,o),!t&&e.phase==="AWAITING_ACTION"&&n.canPass){const c=lt(e,"player");this.dockBannerText.textContent=n.isStunned?`${c.name} is stunned — Swap or Pass Turn`:"No abilities ready — Pass Turn",this.passBtn.disabled=!1,this.dockBanner.classList.remove("ab-hidden")}else this.dockBanner.classList.add("ab-hidden")}createAbilityButton(e){const t=gt("ab-action-btn","");t.addEventListener("pointerenter",r=>{if(r.pointerType==="mouse"){const s=this.currentViewModels[e];s&&this.showTooltip(s)}}),t.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&this.hideTooltip()}),t.addEventListener("pointerdown",r=>{r.pointerType!=="mouse"&&(this.clearHoldTimer(),this.suppressClickSlot=null,this.holdTimer=setTimeout(()=>{this.holdTimer=null,this.suppressClickSlot=e;const s=this.currentViewModels[e];s&&this.showTooltip(s)},R0))});const n=()=>{this.clearHoldTimer()};return t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("click",()=>{if(this.suppressClickSlot===e){this.suppressClickSlot=null;return}const r=this.currentViewModels[e];if(r){if(this.inspectMode){this.showTooltip(r);return}r.disabled||this.inputLocked||(this.hideTooltip(),this.triggerAbilitySlot(e))}}),t}triggerAbilitySlot(e){var n,r,s,a;const t=this.currentViewModels[e];if(!(!t||t.disabled||this.inputLocked||!this.currentState)){if(t.ability.targetAlly){if(Vl(this.currentState,t.ability)){this.openAllyTargetDrawer(this.currentState,e,t.ability.name);return}(r=(n=this.callbacks).onAction)==null||r.call(n,{type:"ABILITY",abilityIndex:e,allyTargetIndex:this.currentState.player.activeIndex});return}(a=(s=this.callbacks).onAction)==null||a.call(s,{type:"ABILITY",abilityIndex:e})}}populateAllyTargetDrawer(e,t){this.swapList.textContent="",e.player.units.forEach((n,r)=>{const s=r===e.player.activeIndex,a=n.hp<=0,o=gt("ab-swap-card","");o.disabled=a||this.inputLocked;const l=C("div","");l.append(C("div","ab-unit-name",n.name));const c=C("div","ab-unit-subrow"),d=C("span","ab-family-tag"),h=C("span","ab-family-dot");h.style.backgroundColor=wn[n.family]??"#d8a24c",d.append(h,document.createTextNode(`${this.pack.getFamilyDisplayName(n.family)} · ${s?"Active":"Backline"}`)),c.append(d),l.append(c);const u=C("div","");u.style.textAlign="right",a?u.append(C("span","ab-badge ab-badge-stunned","KO")):u.append(C("div","ab-unit-level",`${n.hp} / ${n.maxHp} HP`)),o.append(l,u),o.addEventListener("click",()=>{var p,g;o.disabled||(this.closeSwapDrawer(),(g=(p=this.callbacks).onAction)==null||g.call(p,{type:"ABILITY",abilityIndex:t,allyTargetIndex:r}))}),this.swapList.append(o)})}populateSwapDrawer(e){this.swapList.textContent="",e.player.units.forEach((t,n)=>{const r=n===e.player.activeIndex,s=t.hp<=0,a=gt("ab-swap-card","");a.disabled=r||s||this.inputLocked;const o=C("div","");o.append(C("div","ab-unit-name",t.name));const l=C("div","ab-unit-subrow"),c=C("span","ab-family-tag"),d=C("span","ab-family-dot");d.style.backgroundColor=wn[t.family]??"#d8a24c",c.append(d,document.createTextNode(`${this.pack.getFamilyDisplayName(t.family)} · Lv ${t.level}`)),l.append(c),o.append(l);const h=C("div","");h.style.textAlign="right",r?h.append(C("span","ab-badge ab-badge-bonus","Active")):s?h.append(C("span","ab-badge ab-badge-stunned","KO")):h.append(C("div","ab-unit-level",`${t.hp} / ${t.maxHp} HP`)),a.append(o,h),a.addEventListener("click",()=>{var u,p;a.disabled||(this.swapForced=!1,this.closeSwapDrawer(),(p=(u=this.callbacks).onAction)==null||p.call(u,{type:"SWAP",targetIndex:n}))}),this.swapList.append(a)})}showTooltip(e){this.tooltipEl.textContent="";const t=C("div","ab-tooltip-title");t.append(C("span","",e.ability.name),C("span","ab-unit-level",e.familyName));const n=C("div","ab-tooltip-meta"),r=[`Hit ${e.accuracy}%`,e.ability.cooldown>0?`CD ${e.ability.cooldown}r`:"No CD"];e.ability.priority>0&&r.push("Priority +1"),e.estimatedDamage>0&&r.push(`Est. ~${e.estimatedDamage} dmg`),e.effectiveness==="strong"&&r.push("Strong ▲ (+50%)"),e.effectiveness==="weak"&&r.push("Weak ▼ (-33%)"),e.conditionMet&&r.push("★ Bonus Active");for(const a of r)n.append(C("span","",a));const s=C("div","ab-tooltip-desc",e.ability.description);this.tooltipEl.append(t,n,s),this.tooltipEl.classList.remove("ab-hidden")}hideTooltip(){this.tooltipEl.classList.add("ab-hidden")}renderLogBody(){this.logBody.textContent="";for(const e of this.logEntries)this.logBody.append(C("div",`ab-log-row ab-tone-${e.tone}`,e.text));this.logBody.scrollTop=this.logBody.scrollHeight}toggleLog(){this.setLogOpen(!this.logOpen)}clearActionRibbons(){this.lastActingSide=null;for(const e of["player","enemy"]){this.ribbonState[e]=null,this.ribbonTimers[e]&&(clearTimeout(this.ribbonTimers[e]),this.ribbonTimers[e]=null);const t=e==="player"?this.playerRibbon:this.enemyRibbon;t.textContent="",t.classList.add("is-empty"),t.classList.remove("is-fresh","is-settled")}}settleRibbon(e){const t=e==="player"?this.playerRibbon:this.enemyRibbon;t.classList.contains("is-empty")||(t.classList.remove("is-fresh"),t.classList.add("is-settled"))}updateRibbon(e,t){this.ribbonState[e]=t;const n=e==="player"?this.playerRibbon:this.enemyRibbon;n.style.setProperty("--ab-ribbon-accent",t.accent),n.textContent="";const r=C("div","ab-ribbon-main");r.append(C("span","ab-ribbon-title",t.title)),t.outcome&&r.append(C("span",`ab-ribbon-outcome ab-tone-${t.tone}`,t.outcome)),n.append(r),t.details.length>0&&n.append(C("div","ab-ribbon-detail",t.details.join(" · "))),n.classList.remove("is-empty","is-settled","is-fresh"),n.offsetWidth,n.classList.add("is-fresh"),this.ribbonTimers[e]&&clearTimeout(this.ribbonTimers[e]),this.ribbonTimers[e]=setTimeout(()=>{this.ribbonTimers[e]=null,this.settleRibbon(e)},I0)}setLogOpen(e){this.logOpen=e,e&&this.setSettingsOpen(!1),this.logPopover.classList.toggle("ab-hidden",!e),this.playerFrame.classList.toggle("ab-log-open",e),this.enemyFrame.classList.toggle("ab-log-open",e),e&&(this.logBody.scrollTop=this.logBody.scrollHeight)}toggleSettings(){this.setSettingsOpen(!this.settingsOpen)}setSettingsOpen(e){this.settingsOpen=e,e&&this.setLogOpen(!1),this.settingsPopover.classList.toggle("ab-hidden",!e),this.settingsToggleBtn.classList.toggle("ab-active",e)}toggleInspectMode(){this.inspectMode=!this.inspectMode,this.inspectToggleBtn.classList.toggle("ab-active",this.inspectMode),this.inspectMode||this.hideTooltip(),this.currentState&&(this.renderUnitFrame(this.playerFrame,this.currentState.player,!1),this.renderUnitFrame(this.enemyFrame,this.currentState.enemy,!0,this.currentState.bearingDuel),this.renderDock(this.currentState,this.inputLocked))}handleCameraSelect(e){var t,n;this.cameraMode!==e&&(this.cameraMode=e,this.syncCameraButtons(),(n=(t=this.callbacks).onCameraModeChange)==null||n.call(t,e))}syncCameraButtons(){this.camGentleBtn.classList.toggle("ab-active",this.cameraMode==="gentle_pan"),this.camStaticBtn.classList.toggle("ab-active",this.cameraMode==="static")}handleKeyDown(e){var n,r,s;if(this.disposed)return;const t=(n=e.target)==null?void 0:n.tagName;if(!(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")){if(e.key==="Escape"){this.hideTooltip(),this.logOpen&&this.setLogOpen(!1),this.settingsOpen&&this.setSettingsOpen(!1),this.swapOpen&&!this.swapForced&&this.closeSwapDrawer();return}if(!(this.inputLocked||!this.currentState||this.swapOpen||!this.teamOverlay.classList.contains("ab-hidden")||!this.resultOverlay.classList.contains("ab-hidden"))){if(e.key==="1"||e.key==="2"||e.key==="3"){const a=Number(e.key)-1,o=this.currentViewModels[a];o&&!o.disabled&&(this.hideTooltip(),this.triggerAbilitySlot(a));return}if(e.key==="4"){this.swapBtn.disabled||(this.hideTooltip(),this.openSwapDrawer(this.currentState,!1));return}if(e.key==="p"||e.key==="P"){const a=Kt(this.currentState,"player",this.pack);this.currentState.phase==="AWAITING_ACTION"&&a.canPass&&(this.hideTooltip(),(s=(r=this.callbacks).onAction)==null||s.call(r,{type:"PASS"}))}}}}clearHoldTimer(){this.holdTimer&&(clearTimeout(this.holdTimer),this.holdTimer=null),this.backdropSwapTimer!==null&&(clearTimeout(this.backdropSwapTimer),this.backdropSwapTimer=null)}}function Dd(i){return new Ld(i)}function C(i,e,t){const n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n}function gt(i,e,t){const n=document.createElement("button");return n.type="button",i&&(n.className=i),e&&(n.textContent=e),t&&n.setAttribute("aria-label",t),n}const tr={x:0,y:4.1,z:11.8},Ms={x:0,y:2.35,z:0};function Oo(i,e){const t=Math.max(1,i),n=Math.max(1,e),r=t/n;if(r>=1.15)return{x:tr.x,y:tr.y,z:tr.z,lookAtX:Ms.x,lookAtY:Ms.y,lookAtZ:Ms.z,fov:38,isPortrait:!1};const s=Ud(r),a=tr.z+s*3.4,o=tr.y+s*1.15,l=38+s*6;return{x:0,y:Number(o.toFixed(3)),z:Number(a.toFixed(3)),lookAtX:0,lookAtY:Number(P0(o,a,l,.775-s*.035).toFixed(3)),lookAtZ:0,fov:Number(l.toFixed(2)),isPortrait:r<1}}function Ud(i){return Math.max(0,Math.min(1,(1.15-i)/.7))}function P0(i,e,t,n){const r=Math.tan(t*Math.PI/360),s=Math.atan(i/e)-Math.atan((2*n-1)*r);return i-e*Math.tan(s)}function Nd(i,e){const t=Ud(Math.max(1,i)/Math.max(1,e)),n=(r,s)=>r+(s-r)*t;return{lead:{x:n(2.15,1.45),z:.15,scale:n(1.12,1)},reserves:[{x:n(4,2.45),z:n(-1.7,-5),scale:n(.6,.66)},{x:n(5.1,.8),z:n(-.6,-6.4),scale:n(.54,.66)}],maxLeadWidth:n(4.6,2.65)}}function kd(i,e,t,n){if(i==="static")return{x:0,y:0,z:0};const r=Math.sin(e*.42)*.34,s=Math.cos(e*.31)*.11,a=n>.001?Math.sin(e*58)*n:0,o=n>.001?Math.cos(e*49)*n*.6:0;return{x:r+t+a,y:s+o,z:0}}const Fd={player:{x:-1.95,z:.35},enemy:{x:1.95,z:-.15}},zn={centerX:.5,bottomPad:.05,width:.9,height:.92};function Bd(i,e,t){let n=e,r=t,s=-1,a=-1;for(let o=0;o<t;o++)for(let l=0;l<e;l++)i[(o*e+l)*4+3]<96||(l<n&&(n=l),l>s&&(s=l),o<r&&(r=o),o>a&&(a=o));return s<0?zn:{centerX:(n+s+1)/2/e,bottomPad:1-(a+1)/t,width:(s-n+1)/e,height:(a-r+1)/t}}function Es(i,e=1,t=1){if(typeof document>"u")return zn;const n=i.image;if(!(n!=null&&n.width))return zn;const r=256,s=document.createElement("canvas");s.width=r,s.height=r;const a=s.getContext("2d",{willReadFrequently:!0});return a?(a.drawImage(n,0,0,n.width/e,n.height/t,0,0,r,r),Bd(a.getImageData(0,0,r,r).data,r,r)):zn}const L0=.06,D0=.45,Od=.015,Ho=.92,nr=3.1;let Hd=8;function zd(i){Hd=Math.max(1,Math.min(16,Math.floor(i||1)))}function ir(i){return i.colorSpace=Tt,i.generateMipmaps=!0,i.minFilter=jn,i.magFilter=sn,i.anisotropy=Hd,i.needsUpdate=!0,i}function U0(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");if(!e)return null;e.clearRect(0,0,128,128);const t=e.createRadialGradient(64,64,4,64,64,60);t.addColorStop(0,"rgba(4, 6, 10, 0.82)"),t.addColorStop(.48,"rgba(4, 6, 10, 0.45)"),t.addColorStop(.78,"rgba(4, 6, 10, 0.14)"),t.addColorStop(1,"rgba(4, 6, 10, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new Cr(i);return n.colorSpace=Tt,n.needsUpdate=!0,n}function Gd(i,e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;const r=fr[e]??"#c8b07a";n.clearRect(0,0,512,512);const s=26,a=96,o=48,l=320,c=512-o-s,d=n.createLinearGradient(0,o,0,o+c);d.addColorStop(0,"#232833"),d.addColorStop(1,"#12151c"),n.save(),n.beginPath(),n.roundRect(a,o,l,c,28),n.fillStyle=d,n.fill(),n.lineWidth=8,n.strokeStyle=r,n.stroke(),n.beginPath(),n.arc(256,200,74,0,Math.PI*2),n.fillStyle="rgba(255,255,255,0.06)",n.fill(),n.lineWidth=4,n.strokeStyle=r,n.stroke();const h=i.split(/\s+/).filter(Boolean).slice(0,2).map(p=>{var g;return((g=p[0])==null?void 0:g.toUpperCase())??""}).join("");n.fillStyle=r,n.font="700 58px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText(h||"?",256,202),n.fillStyle="#f2ead8",n.font="700 30px Georgia, serif",n.fillText(i.slice(0,18),256,336),n.fillStyle=r,n.font="600 22px system-ui, sans-serif",n.fillText(En[e].toUpperCase(),256,382),n.restore();const u=new Cr(t);return ir(u)}class Ts{constructor(e,t){L(this,"side");L(this,"group");L(this,"plinthMesh");L(this,"shadowTexture");L(this,"ringMesh");L(this,"spritePivot");L(this,"spriteMesh");L(this,"spriteMaterial");L(this,"textureLoader");L(this,"currentTexture",null);L(this,"attackTexture",null);L(this,"castTexture",null);L(this,"attackSheetTexture",null);L(this,"attackSheetDef",null);L(this,"activePose","idle");L(this,"poseTimer",0);L(this,"sheetElapsed",0);L(this,"currentUnitId",null);L(this,"loadToken",0);L(this,"basePos");L(this,"isReserve");L(this,"baseTint");L(this,"tmpColor",new Ge);L(this,"baseScale",1);L(this,"layoutScale",1);L(this,"maxArtWidth",Number.POSITIVE_INFINITY);L(this,"hovers",!1);L(this,"idleMetrics",zn);L(this,"attackMetrics",zn);L(this,"castMetrics",zn);L(this,"sheetMetrics",zn);L(this,"isPlaceholder",!0);L(this,"dashTimer",0);L(this,"dashDuration",.52);L(this,"swapSlideOffset",0);L(this,"targetSwapSlide",0);L(this,"recoilOffset",0);L(this,"hopOffset",0);L(this,"flashTimer",0);L(this,"flashColor",new Ge(16777215));L(this,"targetOpacity",1);L(this,"currentOpacity",1);L(this,"targetTiltZ",0);L(this,"currentTiltZ",0);L(this,"stunned",!1);L(this,"deflecting",!1);L(this,"immortal",!1);L(this,"disposed",!1);this.side=e,this.basePos=Fd[e],this.isReserve=!!(t!=null&&t.isReserve),this.baseTint=new Ge(this.isReserve?13157307:16777215),this.textureLoader=new lf,this.group=new ri,this.group.position.set(this.basePos.x,0,this.basePos.z),this.shadowTexture=U0();const n=new Mo(Ho*1.18,32);n.rotateX(-Math.PI/2);const r=new xn({color:16777215,map:this.shadowTexture??void 0,transparent:!0,opacity:this.isReserve?.72:.94,depthWrite:!1,fog:!1});this.plinthMesh=new yt(n,r),this.plinthMesh.position.y=.01,this.plinthMesh.renderOrder=1,this.group.add(this.plinthMesh);const s=new Eo(Ho*.68,Ho*.75,32);s.rotateX(-Math.PI/2);const a=new xn({color:13936218,transparent:!0,opacity:this.isReserve?.22:.38,side:Vt,depthWrite:!1,fog:!1});this.ringMesh=new yt(s,a),this.ringMesh.position.y=.014,this.ringMesh.renderOrder=2,this.group.add(this.ringMesh),this.spritePivot=new ri,this.spritePivot.position.y=Od,this.group.add(this.spritePivot);const o=new On(nr,nr);o.translate(0,nr/2,0),this.spriteMaterial=new xn({color:this.baseTint.clone(),transparent:!0,alphaTest:.01,depthWrite:!1,fog:!1,side:Vt}),this.spriteMesh=new yt(o,this.spriteMaterial),this.spriteMesh.castShadow=!0,this.spriteMesh.receiveShadow=!1,this.spriteMesh.renderOrder=this.isReserve?4:6,this.spritePivot.add(this.spriteMesh)}getCurrentUnitId(){return this.currentUnitId}getPosition(){return this.basePos}setLayout(e,t,n,r=Number.POSITIVE_INFINITY){this.basePos={x:this.side==="player"?-e:e,z:t},this.layoutScale=n,this.maxArtWidth=r,this.group.position.set(this.basePos.x,0,t),this.applyScaleAndMirror()}setVisible(e){this.group.visible=e,e||(this.currentUnitId=null)}clearActionTextures(){var e,t,n;(e=this.attackTexture)==null||e.dispose(),this.attackTexture=null,(t=this.castTexture)==null||t.dispose(),this.castTexture=null,(n=this.attackSheetTexture)==null||n.dispose(),this.attackSheetTexture=null,this.attackSheetDef=null,this.activePose="idle",this.poseTimer=0,this.sheetElapsed=0}setUnit(e){var r;if(this.disposed)return;this.currentUnitId=e.unitId,this.group.visible=!0,this.baseScale=e.scale??(e.isBoss?1.35:1),this.hovers=e.family==="flying",this.stunned=!1,this.deflecting=!1,this.immortal=!1,this.targetOpacity=e.hp>0?1:.25,this.currentOpacity=this.targetOpacity,this.targetTiltZ=e.hp>0?0:this.side==="player"?.55:-.55,this.currentTiltZ=this.targetTiltZ,this.clearActionTextures(),this.ringMesh.material.color.set(fr[e.family]??"#d4a65a"),this.applyPlaceholder(e.name,e.family);const n=++this.loadToken;if(e.sprite&&this.textureLoader.load(e.sprite,s=>{if(this.disposed||n!==this.loadToken){s.dispose();return}ir(s),this.setTexture(s,!1)},void 0,()=>{}),!this.isReserve&&e.attackSprite&&this.textureLoader.load(e.attackSprite,s=>{var a;if(this.disposed||n!==this.loadToken){s.dispose();return}ir(s),(a=this.attackTexture)==null||a.dispose(),this.attackTexture=s,this.attackMetrics=Es(s)},void 0,()=>{}),!this.isReserve&&e.castSprite&&this.textureLoader.load(e.castSprite,s=>{var a;if(this.disposed||n!==this.loadToken){s.dispose();return}ir(s),(a=this.castTexture)==null||a.dispose(),this.castTexture=s,this.castMetrics=Es(s)},void 0,()=>{}),!this.isReserve&&((r=e.attackSheet)!=null&&r.url)){const s=e.attackSheet;this.attackSheetDef=s,this.textureLoader.load(s.url,a=>{var o;if(this.disposed||n!==this.loadToken){a.dispose();return}ir(a),a.wrapS=Rn,a.wrapT=Rn,a.repeat.set(1/s.cols,1/s.rows),a.offset.set(0,1-1/s.rows),(o=this.attackSheetTexture)==null||o.dispose(),this.attackSheetTexture=a,this.sheetMetrics=Es(a,s.cols,s.rows)},void 0,()=>{})}}setSpriteUrl(e){if(this.disposed||!e)return;const t=++this.loadToken;this.textureLoader.load(e,n=>{if(this.disposed||t!==this.loadToken){n.dispose();return}ir(n),this.setTexture(n,!1)},void 0,()=>{})}applyPlaceholder(e,t){const n=Gd(e,t);n&&this.setTexture(n,!0)}setTexture(e,t){this.currentTexture&&this.currentTexture.dispose(),this.currentTexture=e,this.isPlaceholder=t,this.idleMetrics=t?zn:Es(e),this.activePose==="idle"&&(this.spriteMaterial.map=e,this.spriteMaterial.needsUpdate=!0),this.applyScaleAndMirror()}applyScaleAndMirror(){const e=this.side==="enemy"&&!this.isPlaceholder?-1:1,t=this.idleMetrics,n=Math.min(this.baseScale*this.layoutScale,this.maxArtWidth/(t.width*nr)),r=this.activePose==="sheet"?this.sheetMetrics:this.activePose==="attack"?this.attackMetrics:this.activePose==="cast"?this.castMetrics:t,s=n*(t.height/r.height),a=nr*s;this.spriteMesh.scale.set(e*s,s,1),this.spriteMesh.position.set(-e*(r.centerX-.5)*a,-r.bottomPad*a-L0,0);const o=Math.max(.6,Math.min(1.5,t.width*nr*n/2.2));this.plinthMesh.scale.set(o,1,o),this.ringMesh.scale.set(o,1,o)}showIdleTexture(){this.activePose="idle",this.poseTimer=0,this.currentTexture&&(this.spriteMaterial.map=this.currentTexture,this.spriteMaterial.needsUpdate=!0),this.applyScaleAndMirror()}triggerLunge(){if(this.dashTimer=this.dashDuration,this.attackSheetTexture&&this.attackSheetDef){this.activePose="sheet",this.sheetElapsed=0;const e=this.attackSheetDef.fps??18;this.poseTimer=this.attackSheetDef.frames/e,this.spriteMaterial.map=this.attackSheetTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror();return}this.attackTexture&&(this.activePose="attack",this.poseTimer=.56,this.spriteMaterial.map=this.attackTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror())}triggerCastLift(){if(this.castTexture){this.activePose="cast",this.poseTimer=.58,this.spriteMaterial.map=this.castTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror();return}if(this.attackSheetTexture&&this.attackSheetDef){this.activePose="sheet",this.sheetElapsed=0;const e=this.attackSheetDef.fps??18;this.poseTimer=this.attackSheetDef.frames/e,this.spriteMaterial.map=this.attackSheetTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror();return}this.hopOffset=.18}triggerHitFlash(e="normal"){e!=="dot"&&(this.recoilOffset=this.side==="player"?-.42:.42),this.flashTimer=.28,e==="strong"?this.flashColor.set(16769182):e==="dot"?this.flashColor.set(16748152):this.flashColor.set(16777215)}triggerHealPulse(){this.flashTimer=.32,this.flashColor.set(8975022)}triggerDodge(){this.recoilOffset=this.side==="player"?-.65:.65}triggerKO(){this.showIdleTexture(),this.targetOpacity=.18,this.targetTiltZ=this.side==="player"?.65:-.65}setStatusVisual(e,t){e==="stunned"&&(this.stunned=t),e==="deflecting"&&(this.deflecting=t),e==="undead_immortal"&&(this.immortal=t)}setSwapVisibility(e){const t=this.side==="player"?-2:2;e?(this.swapSlideOffset=t,this.targetSwapSlide=0,this.targetOpacity=1):(this.targetSwapSlide=t,this.targetOpacity=0)}update(e,t){if(this.disposed)return;if(this.activePose==="sheet"&&this.attackSheetTexture&&this.attackSheetDef){this.sheetElapsed+=e;const d=this.attackSheetDef.fps??18,h=Math.floor(this.sheetElapsed*d);if(h>=this.attackSheetDef.frames)this.showIdleTexture();else{const u=h%this.attackSheetDef.cols,p=Math.floor(h/this.attackSheetDef.cols);this.attackSheetTexture.offset.set(u/this.attackSheetDef.cols,1-(p+1)/this.attackSheetDef.rows)}}else(this.activePose==="attack"||this.activePose==="cast")&&(this.poseTimer=Math.max(0,this.poseTimer-e),this.poseTimer<=0&&this.showIdleTexture());const n=Math.min(1,e*11);let r=0,s=0;if(this.dashTimer>0){this.dashTimer=Math.max(0,this.dashTimer-e);const d=this.dashDuration-this.dashTimer,h=this.side==="player"?1:-1,u=this.activePose==="sheet"?.55:1.55,p=this.activePose==="sheet"?.04:.14;if(d<.15){const g=d/.15,_=1-(1-g)*(1-g);r=h*u*_,s=-h*p*_}else if(d<.28)r=h*u,s=-h*p;else{const g=Math.min(1,(d-.28)/(this.dashDuration-.28)),_=1-g*g*(3-2*g);r=h*u*_,s=-h*(p*.75)*_}}this.swapSlideOffset+=(this.targetSwapSlide-this.swapSlideOffset)*n,this.recoilOffset*=Math.max(0,1-e*8.5),this.hopOffset*=Math.max(0,1-e*6.5),this.currentOpacity+=(this.targetOpacity-this.currentOpacity)*n,this.currentTiltZ+=(this.targetTiltZ-this.currentTiltZ)*n;const a=this.side==="player"?0:Math.PI*.7,o=this.activePose==="idle"&&this.targetOpacity>.5&&!this.stunned?1+Math.sin(t*2.1+a)*.014:1,l=this.stunned?Math.sin(t*7.5)*.09:0;this.group.position.x=this.basePos.x+r+this.swapSlideOffset+this.recoilOffset;const c=this.hovers&&this.targetOpacity>.5?D0+Math.sin(t*1.7+a)*.09:0;if(this.spritePivot.position.y=Od+c+Math.max(0,this.hopOffset),this.spritePivot.scale.set(1,o,1),this.spritePivot.rotation.z=this.currentTiltZ+s+l,this.spriteMaterial.opacity=this.currentOpacity,this.tmpColor.copy(this.baseTint),this.flashTimer>0){this.flashTimer=Math.max(0,this.flashTimer-e);const d=Math.min(1,this.flashTimer*3.5);this.tmpColor.lerp(this.flashColor,d*.65)}else this.deflecting?this.tmpColor.lerp(new Ge(10213119),.25+Math.sin(t*6)*.08):this.immortal&&this.tmpColor.lerp(new Ge(8118440),.28+Math.sin(t*5)*.1);this.spriteMaterial.color.copy(this.tmpColor)}dispose(){var e;this.disposed||(this.disposed=!0,this.loadToken+=1,this.currentTexture&&(this.currentTexture.dispose(),this.currentTexture=null),this.clearActionTextures(),(e=this.shadowTexture)==null||e.dispose(),this.plinthMesh.geometry.dispose(),this.plinthMesh.material.dispose(),this.ringMesh.geometry.dispose(),this.ringMesh.material.dispose(),this.spriteMesh.geometry.dispose(),this.spriteMaterial.dispose())}}function N0(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=512,i.height=512;const e=i.getContext("2d");if(!e)return null;e.clearRect(0,0,512,512);const t=e.createRadialGradient(256,256,24,256,256,252);t.addColorStop(0,"rgba(6, 8, 12, 0.56)"),t.addColorStop(.55,"rgba(8, 10, 14, 0.34)"),t.addColorStop(.82,"rgba(8, 10, 14, 0.12)"),t.addColorStop(1,"rgba(8, 10, 14, 0)"),e.fillStyle=t,e.fillRect(0,0,512,512);const n=new Cr(i);return n.colorSpace=Tt,n.needsUpdate=!0,n}class Vd{constructor(e,t){L(this,"group");L(this,"shadowPlane");L(this,"contactPlane");L(this,"contactTexture");L(this,"disposed",!1);this.group=new ri,this.contactTexture=N0();const n=new On(24,16);n.rotateX(-Math.PI/2);const r=new tf({opacity:.42});this.shadowPlane=new yt(n,r),this.shadowPlane.position.y=0,this.shadowPlane.receiveShadow=!0,this.group.add(this.shadowPlane);const s=new On(11.2,5.8);s.rotateX(-Math.PI/2);const a=new xn({color:16777215,map:this.contactTexture??void 0,transparent:!0,opacity:.9,depthWrite:!1});this.contactPlane=new yt(s,a),this.contactPlane.position.set(0,.004,.15),this.group.add(this.contactPlane)}setBackdrop(e){}setForegroundLayer(e){}setParallaxOffset(e){}update(e){}dispose(){var e;this.disposed||(this.disposed=!0,(e=this.contactTexture)==null||e.dispose(),this.shadowPlane.geometry.dispose(),this.shadowPlane.material.dispose(),this.contactPlane.geometry.dispose(),this.contactPlane.material.dispose())}}const Wd=550;class Xd{constructor(e){L(this,"driver");L(this,"activeTimer",null);L(this,"activeResolve",null);L(this,"cancelled",!1);L(this,"playing",!1);this.driver=e}isPlaying(){return this.playing}cancel(){if(this.cancelled=!0,this.activeTimer!==null&&(clearTimeout(this.activeTimer),this.activeTimer=null),this.activeResolve){const e=this.activeResolve;this.activeResolve=null,e()}this.playing=!1}async play(e,t={}){var r,s;this.cancel(),this.cancelled=!1,this.playing=!0;const n=t.beatMs??Wd;try{let a=!1;for(const o of e){if(this.cancelled||!a&&o.type==="DAMAGE"&&(o.sourceKind==="dot"||o.sourceKind==="weather")&&(a=!0,await this.sleep(Math.round(n*.8)),this.cancelled))break;(s=(r=this.driver).onEvent)==null||s.call(r,o);const l=await this.dispatchEvent(o,n,t);if(this.cancelled)break;l>0&&await this.sleep(l)}}finally{this.driver.focusSide(null),this.playing=!1}}async dispatchEvent(e,t,n){var r,s,a,o,l,c,d,h,u,p;switch(e.type){case"ROUND_START":return this.driver.focusSide(null),Math.round(t*.25);case"UNIT_SWAPPED":{const g=(r=n.resolveUnit)==null?void 0:r.call(n,e.side,e.unitId);return this.driver.focusSide(e.side),g&&await this.driver.swapUnit(e.side,g),Math.round(t*.45)}case"ABILITY_USED":return this.driver.focusSide(e.side),e.style==="spell"?(this.driver.castLift(e.side),(a=(s=this.driver).launchProjectile)==null||a.call(s,e.side,e.family)):e.style==="buff"?this.driver.castLift(e.side):this.driver.lunge(e.side),Math.round(t*.65);case"TURN_PASSED":return this.driver.emitCallout({side:e.side,text:"PASS",kind:"status"}),Math.round(t*.55);case"TURN_SKIPPED":return this.driver.emitCallout({side:e.side,text:"STUNNED",kind:"status"}),Math.round(t*.65);case"ATTACK_MISSED":return this.driver.dodge(e.targetSide),this.driver.emitCallout({side:e.targetSide,text:e.reason==="deflected"?"DEFLECTED":"MISS",kind:"miss"}),Math.round(t*.75);case"DAMAGE":{if(e.sourceKind==="dot"||e.sourceKind==="weather"){const S=(e.statusId??"weather").replace(/_/g," ").toUpperCase();return this.driver.focusSide(null),this.driver.hitFlash(e.targetSide,"dot"),this.driver.emitCallout({side:e.targetSide,text:`${S} -${e.amount}`,kind:"status"}),Math.round(t*1.1)}const g=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"normal";this.driver.hitFlash(e.targetSide,g),this.driver.shake(g==="strong"?.22:.1);const _=e.effectiveness==="strong"?" ▲":e.effectiveness==="weak"?" ▼":"",m=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"damage";this.driver.emitCallout({side:e.targetSide,text:`-${e.amount}${_}`,kind:m});const f=e.totalHits&&e.totalHits>1?.52:1;return Math.round(t*f)}case"HEAL":return e.amount>0?(this.driver.healPulse(e.side),this.driver.emitCallout({side:e.side,text:`+${e.amount}`,kind:"heal"}),Math.round(t*.75)):0;case"STATUS_APPLIED":return this.driver.setStatusVisual(e.side,e.statusId,!0),e.statusId==="deflecting"&&this.driver.castLift(e.side),this.driver.emitCallout({side:e.side,text:e.statusName,kind:"status"}),Math.round(t*.5);case"STATUS_EXPIRED":return this.driver.setStatusVisual(e.side,e.statusId,!1),Math.round(t*.2);case"STATUS_IMMUNE":return this.driver.emitCallout({side:e.side,text:"IMMUNE",kind:"miss"}),Math.round(t*.55);case"WEATHER_CHANGED":return this.driver.setWeather(e.weatherId),this.driver.emitCallout({side:"center",text:e.weatherName,kind:"weather"}),Math.round(t*.8);case"WEATHER_EXPIRED":return this.driver.setWeather(null),Math.round(t*.35);case"DELAYED_STRIKE_QUEUED":return this.driver.emitCallout({side:e.targetSide,text:`${e.abilityName} (${e.roundsRemaining}r)`,kind:"status"}),Math.round(t*.55);case"PASSIVE_TRIGGERED":return this.driver.emitCallout({side:e.side,text:Hs(e.passive),kind:"passive"}),Math.round(t*.45);case"TRINKET_TRIGGERED":return this.driver.emitCallout({side:e.side,text:`${e.trinketName}!`,kind:"passive"}),Math.round(t*.5);case"PHASE_CHANGED":{this.driver.shake(.28),e.phaseBackdrop&&((l=(o=this.driver).setArenaBackdrop)==null||l.call(o,e.phaseBackdrop)),e.phaseSprite&&((d=(c=this.driver).setUnitSprite)==null||d.call(c,e.side,e.phaseSprite)),this.driver.emitCallout({side:"center",text:e.banner,kind:"strong"});const g=globalThis,_=((h=g.setup)==null?void 0:h.audio)??((p=(u=g.SugarCube)==null?void 0:u.setup)==null?void 0:p.audio);return _&&typeof _.playStinger=="function"&&_.playStinger(e.phaseId==="overpressure"?"stinger-overpressure":"stinger-breakwater-gutter"),Math.round(t*1.15)}case"TELEGRAPH_STARTED":return this.driver.castLift(e.side),this.driver.emitCallout({side:e.side,text:`⚠ ${e.label}`,kind:"strong"}),Math.round(t*.85);case"TELEGRAPH_CANCELLED":return this.driver.emitCallout({side:e.side,text:"INTERRUPTED!",kind:"status"}),Math.round(t*.65);case"OBJECTIVE_PROGRESS":return this.driver.shake(.22),this.driver.emitCallout({side:"enemy",text:`${e.label.toUpperCase()}: ${e.broken} / ${e.total}`,kind:"strong"}),Math.round(t*1);case"UNIT_KO":return n.bearingDuel&&e.side==="enemy"?(this.driver.emitCallout({side:e.side,text:"YIELDS",kind:"status"}),Math.round(t*1.25)):(this.driver.ko(e.side),this.driver.shake(.26),this.driver.emitCallout({side:e.side,text:"KO!",kind:"strong"}),Math.round(t*1.25));case"FORCED_SWAP_REQUIRED":return this.driver.focusSide(null),0;case"BATTLE_END":return this.driver.focusSide(null),Math.round(t*.6)}}sleep(e){return e<=0||this.cancelled?Promise.resolve():new Promise(t=>{this.activeResolve=t,this.activeTimer=setTimeout(()=>{this.activeTimer=null,this.activeResolve=null,t()},e)})}}function $d(i){if(i!==void 0)return i;if(typeof window>"u")return!1;const e=window.innerWidth<=820,t=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches;return e||t}function k0(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");if(!e)return null;e.clearRect(0,0,256,256),e.save(),e.translate(128,128),e.rotate(-.45);const t=e.createLinearGradient(-100,-40,100,40);t.addColorStop(0,"rgba(255, 224, 150, 0)"),t.addColorStop(.35,"rgba(255, 210, 110, 0.92)"),t.addColorStop(.75,"rgba(255, 248, 220, 1)"),t.addColorStop(1,"rgba(255, 224, 150, 0)"),e.beginPath(),e.arc(0,28,96,Math.PI*1.12,Math.PI*1.88,!1),e.arc(0,46,84,Math.PI*1.88,Math.PI*1.12,!0),e.closePath(),e.fillStyle=t,e.fill(),e.beginPath(),e.arc(0,32,92,Math.PI*1.2,Math.PI*1.82,!1),e.strokeStyle="rgba(255, 255, 255, 0.95)",e.lineWidth=4,e.stroke(),e.restore();const n=new Cr(i);return n.colorSpace=Tt,n.needsUpdate=!0,n}function F0(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");if(!e)return null;e.clearRect(0,0,256,256);const t=e.createRadialGradient(128,128,36,128,128,120);t.addColorStop(0,"rgba(255, 255, 255, 0)"),t.addColorStop(.55,"rgba(255, 255, 255, 0.25)"),t.addColorStop(.76,"rgba(255, 255, 255, 0.92)"),t.addColorStop(.88,"rgba(255, 255, 255, 0.3)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const n=new Cr(i);return n.colorSpace=Tt,n.needsUpdate=!0,n}class qd{constructor(e){L(this,"container");L(this,"renderer");L(this,"scene");L(this,"camera");L(this,"arena");L(this,"weather");L(this,"standees");L(this,"backlineStandees");L(this,"projectileGroup");L(this,"projectileCoreMat");L(this,"projectileHaloMat");L(this,"projectileFrom",new G);L(this,"projectileTo",new G);L(this,"projectileTimer",0);L(this,"projectileDuration",.28);L(this,"slashMesh");L(this,"slashMat");L(this,"slashTex");L(this,"slashTimer",0);L(this,"slashDuration",.26);L(this,"auraMesh");L(this,"auraMat");L(this,"auraTex");L(this,"auraTimer",0);L(this,"auraDuration",.42);L(this,"player");L(this,"onCallout");L(this,"onEvent");L(this,"onBackdropChange");L(this,"onParallaxChange");L(this,"phaseBackdrops");L(this,"weatherBackdrops");L(this,"hemiLight");L(this,"keyLight");L(this,"rimLight");L(this,"cameraMode");L(this,"framing");L(this,"focusLeanTarget",0);L(this,"focusLeanCurrent",0);L(this,"shakeIntensity",0);L(this,"rafId",null);L(this,"lastTimestamp",0);L(this,"elapsedSec",0);L(this,"paused",!1);L(this,"contextLost",!1);L(this,"disposed",!1);L(this,"resizeObserver",null);L(this,"handleVisibilityBound");L(this,"handleResizeBound");L(this,"handleContextLostBound");L(this,"handleContextRestoredBound");this.container=e.container,this.cameraMode=e.cameraMode??"gentle_pan",this.onCallout=e.onCallout,this.onEvent=e.onEvent,this.onBackdropChange=e.onBackdropChange,this.onParallaxChange=e.onParallaxChange,this.phaseBackdrops=e.phaseBackdrops??{},this.weatherBackdrops=e.weatherBackdrops??{};const t=$d(e.isMobile),n=Math.max(1,this.container.clientWidth||800),r=Math.max(1,this.container.clientHeight||450);this.renderer=new m0({antialias:!t,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),zd(this.renderer.capabilities.getMaxAnisotropy());const s=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.renderer.setPixelRatio(s),this.renderer.setSize(n,r,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ql,this.renderer.outputColorSpace=Tt,this.renderer.toneMapping=ic,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",this.container.appendChild(this.renderer.domElement),this.scene=new Jh,this.framing=Oo(n,r),this.camera=new Jt(this.framing.fov,n/r,.2,60),this.applyCameraPosition(0),this.hemiLight=new cf(8295608,2761758,.85),this.scene.add(this.hemiLight);const a=t?1024:2048;this.keyLight=new Zc(16770238,1.55),this.keyLight.position.set(4.5,9.5,6),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.width=a,this.keyLight.shadow.mapSize.height=a,this.keyLight.shadow.camera.near=1,this.keyLight.shadow.camera.far=26,this.keyLight.shadow.camera.left=-7,this.keyLight.shadow.camera.right=7,this.keyLight.shadow.camera.top=7,this.keyLight.shadow.camera.bottom=-5,this.keyLight.shadow.bias=-5e-4,this.scene.add(this.keyLight),this.rimLight=new Zc(7115460,.55),this.rimLight.position.set(-5,5.5,-5.5),this.scene.add(this.rimLight),this.arena=new Vd(e.arenaBackdropUrl,e.arenaForegroundUrl),this.scene.add(this.arena.group),this.weather=new Rd(this.scene,this.hemiLight,this.keyLight,this.rimLight),this.standees={player:new Ts("player"),enemy:new Ts("enemy")},this.scene.add(this.standees.player.group),this.scene.add(this.standees.enemy.group);const o=d=>new Ts(d,{isReserve:!0});this.backlineStandees={player:[o("player"),o("player")],enemy:[o("enemy"),o("enemy")]};for(const d of["player","enemy"])for(const h of this.backlineStandees[d])h.setVisible(!1),this.scene.add(h.group);this.applyLayout(n,r),this.projectileGroup=new ri,this.projectileCoreMat=new xn({color:16110728}),this.projectileHaloMat=new xn({color:16110728,transparent:!0,opacity:.35});const l=new yt(new ps(.22,16,12),this.projectileCoreMat),c=new yt(new ps(.44,16,12),this.projectileHaloMat);this.projectileGroup.add(l,c),this.projectileGroup.visible=!1,this.scene.add(this.projectileGroup),this.slashTex=k0(),this.slashMat=new xn({color:16768926,map:this.slashTex??void 0,transparent:!0,opacity:0,depthWrite:!1,blending:zr,side:Vt,fog:!1}),this.slashMesh=new yt(new On(2.8,2.8),this.slashMat),this.slashMesh.visible=!1,this.slashMesh.renderOrder=10,this.scene.add(this.slashMesh),this.auraTex=F0(),this.auraMat=new xn({color:10281727,map:this.auraTex??void 0,transparent:!0,opacity:0,depthWrite:!1,blending:zr,side:Vt,fog:!1}),this.auraMesh=new yt(new On(3.2,3.2),this.auraMat),this.auraMesh.visible=!1,this.auraMesh.renderOrder=9,this.scene.add(this.auraMesh),this.player=new Xd(this.createAnimationDriver()),this.handleVisibilityBound=()=>{typeof document<"u"&&document.hidden?this.pause():this.resume()},this.handleResizeBound=()=>this.resize(),this.handleContextLostBound=d=>{d.preventDefault(),this.contextLost=!0,this.stopLoop()},this.handleContextRestoredBound=()=>{this.contextLost=!1,this.resize(),!this.paused&&!this.disposed&&this.startLoop()},typeof document<"u"&&document.addEventListener("visibilitychange",this.handleVisibilityBound),typeof window<"u"&&window.addEventListener("resize",this.handleResizeBound),this.renderer.domElement.addEventListener("webglcontextlost",this.handleContextLostBound),this.renderer.domElement.addEventListener("webglcontextrestored",this.handleContextRestoredBound),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),this.startLoop()}createAnimationDriver(){return{lunge:e=>this.standees[e].triggerLunge(),castLift:e=>{this.standees[e].triggerCastLift(),this.triggerAuraVfx(e,"ward")},launchProjectile:(e,t)=>this.launchProjectile(e,t),hitFlash:(e,t)=>{this.standees[e].triggerHitFlash(t),this.triggerSlashVfx(e,t)},healPulse:e=>{this.standees[e].triggerHealPulse(),this.triggerAuraVfx(e,"heal")},dodge:e=>this.standees[e].triggerDodge(),ko:e=>this.standees[e].triggerKO(),setStatusVisual:(e,t,n)=>this.standees[e].setStatusVisual(t,n),setWeather:e=>this.setWeather(e),setArenaBackdrop:e=>this.setArenaBackdrop(e),setUnitSprite:(e,t)=>this.setUnitSprite(e,t),swapUnit:(e,t)=>this.swapUnit(e,t),focusSide:e=>{this.focusLeanTarget=e==="player"?-.45:e==="enemy"?.45:0},shake:e=>{this.shakeIntensity=Math.max(this.shakeIntensity,e)},emitCallout:e=>{var t;return(t=this.onCallout)==null?void 0:t.call(this,e)},onEvent:e=>{var t;return(t=this.onEvent)==null?void 0:t.call(this,e)}}}setUnits(e,t){this.disposed||(this.standees.player.setUnit(e),this.standees.enemy.setUnit(t))}applyLayout(e,t){const n=Nd(e,t);for(const r of["player","enemy"]){const s=r==="enemy"?-.3:0,{lead:a}=n;this.standees[r].setLayout(a.x,a.z+s,a.scale,n.maxLeadWidth),this.backlineStandees[r].forEach((o,l)=>{const c=n.reserves[l];o.setLayout(c.x,c.z+s,c.scale)})}}setReserves(e,t){if(this.disposed)return;const n={player:e,enemy:t};for(const r of["player","enemy"]){const s=n[r],a=this.backlineStandees[r];for(let o=0;o<a.length;o++){const l=a[o],c=s[o];!c||c.hp<=0?l.setVisible(!1):(l.getCurrentUnitId()!==c.unitId||!l.group.visible)&&l.setUnit(c)}}}async swapUnit(e,t){if(this.disposed)return;const n=this.standees[e];n.setSwapVisibility(!1),await new Promise(r=>setTimeout(r,160)),!this.disposed&&(n.setUnit(t),n.setSwapVisibility(!0))}triggerAuraVfx(e,t){if(this.disposed)return;const n=this.standees[e].getPosition();this.auraMesh.position.set(n.x,1.55,n.z+.35),this.auraMesh.scale.set(.55,.55,1),this.auraMat.color.setHex(t==="heal"?8319654:10148095),this.auraMat.opacity=.9,this.auraMesh.visible=!0,this.auraTimer=this.auraDuration}triggerSlashVfx(e,t="normal"){if(this.disposed||t==="dot")return;const n=this.standees[e].getPosition();this.slashMesh.position.set(n.x,1.65,n.z+.45);const r=e==="enemy"?1:-1;this.slashMesh.scale.set(r*.85,.85,1),this.slashMesh.rotation.set(0,0,r*.25),this.slashMat.color.setHex(t==="strong"?16770180:t==="weak"?12571878:16768938),this.slashMat.opacity=1,this.slashMesh.visible=!0,this.slashTimer=this.slashDuration}launchProjectile(e,t){if(this.disposed)return;const n=e==="player"?"enemy":"player",r=this.standees[e].getPosition(),s=this.standees[n].getPosition();this.projectileFrom.set(r.x,1.55,r.z),this.projectileTo.set(s.x,1.45,s.z);const a=fr[t]??"#f5d488";this.projectileCoreMat.color.set(a),this.projectileHaloMat.color.set(a),this.projectileGroup.position.copy(this.projectileFrom),this.projectileGroup.visible=!0,this.projectileTimer=this.projectileDuration}setArenaBackdrop(e){var n;if(this.disposed||!e)return;const t=this.phaseBackdrops[e]??e;this.arena.setBackdrop(t),(n=this.onBackdropChange)==null||n.call(this,t)}setUnitSprite(e,t){this.disposed||!t||this.standees[e].setSpriteUrl(t)}setWeather(e){var t;if(!this.disposed&&(this.weather.setWeather(e),e&&this.weatherBackdrops[e])){const n=this.weatherBackdrops[e];this.arena.setBackdrop(n),(t=this.onBackdropChange)==null||t.call(this,n)}}setCameraMode(e){this.cameraMode=e,e==="static"&&(this.focusLeanCurrent=0,this.shakeIntensity=0)}getCameraMode(){return this.cameraMode}playEvents(e,t){return this.disposed?Promise.resolve():this.player.play(e,t)}cancelPlayback(){this.player.cancel()}resize(e,t){if(this.disposed)return;const n=Math.max(1,e??this.container.clientWidth??800),r=Math.max(1,t??this.container.clientHeight??450),s=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.renderer.setPixelRatio(s),this.renderer.setSize(n,r,!1),this.framing=Oo(n,r),this.camera.fov=this.framing.fov,this.camera.aspect=n/r,this.camera.updateProjectionMatrix(),this.applyCameraPosition(0),this.applyLayout(n,r)}pause(){this.paused=!0,this.stopLoop()}resume(){this.disposed||this.contextLost||(this.paused=!1,this.lastTimestamp=0,this.startLoop())}startLoop(){if(this.rafId!==null||this.paused||this.contextLost||this.disposed)return;const e=t=>{if(this.paused||this.contextLost||this.disposed){this.rafId=null;return}const n=this.lastTimestamp>0?Math.min(.05,(t-this.lastTimestamp)/1e3):.016;this.lastTimestamp=t,this.elapsedSec+=n,this.update(n),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}update(e){this.standees.player.update(e,this.elapsedSec),this.standees.enemy.update(e,this.elapsedSec);for(const t of["player","enemy"])for(const n of this.backlineStandees[t])n.group.visible&&n.update(e,this.elapsedSec);if(this.projectileTimer>0){this.projectileTimer=Math.max(0,this.projectileTimer-e);const t=1-this.projectileTimer/this.projectileDuration;this.projectileGroup.position.lerpVectors(this.projectileFrom,this.projectileTo,t),this.projectileGroup.position.y+=Math.sin(t*Math.PI)*.65;const n=.9+Math.sin(t*Math.PI)*.35;this.projectileGroup.scale.setScalar(n),this.projectileTimer<=0&&(this.projectileGroup.visible=!1)}if(this.slashTimer>0){this.slashTimer=Math.max(0,this.slashTimer-e);const t=1-this.slashTimer/this.slashDuration,n=.75+t*.65;this.slashMesh.scale.set(this.slashMesh.scale.x<0?-n:n,n,1),this.slashMesh.rotation.z+=e*(this.slashMesh.scale.x<0?1.8:-1.8),this.slashMat.opacity=Math.sin(t*Math.PI)*.95,this.slashTimer<=0&&(this.slashMesh.visible=!1)}if(this.auraTimer>0){this.auraTimer=Math.max(0,this.auraTimer-e);const t=1-this.auraTimer/this.auraDuration,n=.55+t*.95;this.auraMesh.scale.set(n,n,1),this.auraMat.opacity=Math.sin(t*Math.PI)*.88,this.auraTimer<=0&&(this.auraMesh.visible=!1)}this.arena.update(e),this.weather.update(e),this.applyCameraPosition(e)}applyCameraPosition(e){var s;e>0&&(this.focusLeanCurrent+=(this.focusLeanTarget-this.focusLeanCurrent)*Math.min(1,e*5),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*1.4));const t=kd(this.cameraMode,this.elapsedSec,this.focusLeanCurrent,this.shakeIntensity),n=this.cameraMode==="static"?0:t.x;this.arena&&this.arena.setParallaxOffset(n),(s=this.onParallaxChange)==null||s.call(this,n);const r=this.cameraMode!=="static"&&this.shakeIntensity>.001?Math.cos(this.elapsedSec*49)*this.shakeIntensity*.6:0;this.camera.position.set(this.framing.x+t.x,this.framing.y+r,this.framing.z+t.z),this.camera.lookAt(this.framing.lookAtX,this.framing.lookAtY,this.framing.lookAtZ)}dispose(){var e,t;if(!this.disposed){this.disposed=!0,this.player.cancel(),this.stopLoop(),typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityBound),typeof window<"u"&&window.removeEventListener("resize",this.handleResizeBound),this.renderer.domElement.removeEventListener("webglcontextlost",this.handleContextLostBound),this.renderer.domElement.removeEventListener("webglcontextrestored",this.handleContextRestoredBound),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.standees.player.dispose(),this.standees.enemy.dispose();for(const n of["player","enemy"])for(const r of this.backlineStandees[n])r.dispose();(e=this.slashTex)==null||e.dispose(),this.slashMesh.geometry.dispose(),this.slashMat.dispose(),(t=this.auraTex)==null||t.dispose(),this.auraMesh.geometry.dispose(),this.auraMat.dispose(),this.arena.dispose(),this.weather.dispose(),this.scene.traverse(n=>{var r;if(n instanceof yt){(r=n.geometry)==null||r.dispose();const s=Array.isArray(n.material)?n.material:[n.material];for(const a of s)a==null||a.dispose()}}),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}}}const Yd="The Wyrm's Breath weighs on you — no Gilt-grain carried";function B0(i){if(typeof i!="string")return i;if(typeof document>"u")throw new Error("Cannot resolve container selector without a DOM document.");const e=document.getElementById(i.replace(/^#/,""))??document.querySelector(i);if(!e)throw new Error(`Battle container "${i}" not found in document.`);return e}function O0(){var e;const i=globalThis;return i.State??((e=i.SugarCube)==null?void 0:e.State)}function H0(){var e;const i=globalThis;return i.Engine??((e=i.SugarCube)==null?void 0:e.Engine)}function z0(){const i=globalThis;return typeof i.jQuery=="function"?i.jQuery:typeof i.$=="function"?i.$:void 0}function Pr(i,e){const t=e==null?void 0:e.getUnit(i.unitId);return{side:i.side,unitId:i.unitId,name:i.name,family:i.family,sprite:i.sprite,attackSprite:t==null?void 0:t.attackSprite,castSprite:t==null?void 0:t.castSprite,attackSheet:t==null?void 0:t.attackSheet,scale:i.scale,isBoss:i.isBoss,hp:i.hp,maxHp:i.maxHp}}async function jd(i,e,t){var X;const n=e.bookId??"ashmere",r=await i.loadContentPack(n),s=r.getEncounter(e.encounterId),a=r.getArena(s.arenaId);if(e.container===void 0&&!e.createHud)throw new Error("Battle container is required when createHud is not provided.");const o=e.container!==void 0?B0(e.container):null,l=O0();let c;e.campaign?c=ur(e.campaign,r,n):l!=null&&l.variables?(c=ur(l.variables.campaign,r,n),l.variables.campaign=c):c=ur(void 0,r,n);const d=hl(c,r);let h=!1,u=!1,p=null,g=[],_=[],m=0,f=null,S=null;const v=z0(),x=()=>{j()};let w=null;e.registerTeardown?w=e.registerTeardown(()=>j()):v&&typeof document<"u"&&(v(document).one(":passagestart",x),w=()=>{v(document).off(":passagestart",x)});const A=(V,B)=>{if(j(),!V)return;if(e.onNavigate){e.onNavigate(V,B);return}const te=H0();te&&typeof te.play=="function"&&te.play(V)},R=(V,B)=>{if(!p)return;const se=(V==="player"?p.player:p.enemy).units.find(me=>me.unitId===B);return se?Pr(se,r):void 0},k=()=>{if(!p||!S||!S.setReserves)return;const V=p.player.units.filter((te,se)=>se!==p.player.activeIndex&&te.hp>0).map(te=>Pr(te,r)),B=p.enemy.units.filter((te,se)=>se!==p.enemy.activeIndex&&te.hp>0).map(te=>Pr(te,r));S.setReserves(V,B)},E=V=>{var me,Re,Ve,Z;if(h||!f||!S)return;const B=e.seed!==void 0?e.seed+m:(Date.now()^m*2654435761)>>>0;p=Il(r,{encounterId:e.encounterId,playerSquad:V.map(re=>({...re})),seed:B,startHpPct:e.startHpPct,startWeather:e.startWeather,weathered:e.weathered,startObjectivesBroken:e.startObjectivesBroken}),g=[];const te=lt(p,"player"),se=lt(p,"enemy");if(S.setUnits(Pr(te,r),Pr(se,r)),k(),S.setWeather(((me=p.weather)==null?void 0:me.id)??null),f.hideTeamSelect(),f.hideResultOverlay(),f.clearLog(),p.weathered&&((Re=f.appendLogEntry)==null||Re.call(f,{round:1,text:Yd,tone:"weather"})),p.objectiveCount>0&&p.objectivesBroken>0){const re=e.encounterId.startsWith("book4:")?"Pell drives the first lock home before you've drawn breath":e.encounterId.startsWith("book3:")?"Seren rings the Frost-Bell under their chosen name":"Pip steps away from the rite";(Ve=f.appendLogEntry)==null||Ve.call(f,{round:1,text:`${re} — ${p.objectiveLabel}: ${p.objectivesBroken} / ${p.objectiveCount}.`,tone:"system"})}e.encounterId==="book4:tension-locks-lanterns"&&((Z=f.appendLogEntry)==null||Z.call(f,{round:1,text:"The Lamplighter's lanterns are lit along the chain — they'll pin the Anchor-Wrought once.",tone:"system"})),f.renderBattle(p,!1)},M=async V=>{if(!(h||!p||!f||!S)&&(f.appendLogEvents(V,p.round),await S.playEvents(V,{resolveUnit:R,beatMs:e.beatMs,bearingDuel:p.bearingDuel}),!(h||!p||!f))){if(k(),p.phase==="FINISHED"){const B=V.find(te=>te.type==="BATTLE_END");g=B&&B.type==="BATTLE_END"?[...B.xpResults]:[],f.renderBattle(p,!0),p.winner==="player"?(Fs(c,p,g,r),f.showVictory(p,g)):f.showDefeat(p);return}f.renderBattle(p,!1),p.phase==="AWAITING_ACTION"&&Kt(p,"player",r).autoSkip&&(f.showCallout({side:"player",text:"STUNNED · TURN LOST",kind:"status"}),await new Promise(te=>setTimeout(te,(e.beatMs??550)*2)),await P(void 0))}},P=async V=>{if(!(h||u||!p||!f||!S)&&p.phase!=="FINISHED"){u=!0,f.renderBattle(p,!0);try{let B;if(p.phase==="AWAITING_FORCED_SWAP"){if(!V||V.type!=="SWAP"){u=!1,f.renderBattle(p,!1);return}B=Ll(p,V.targetIndex).events}else B=Pl(p,r,V).events;u=!1,await M(B)}catch(B){u=!1,!h&&p&&f&&f.renderBattle(p,!1),console.error("[AshmereBattlefield] Error resolving battle turn:",B)}}},U=()=>{if(h||!f)return;const V=fl(c,r);f.showTeamSelect({encounter:s,roster:V,lastSquadIds:c.lastSquadIds,unlockedTrinkets:c.unlockedTrinkets??[],hardMode:c.hardMode,autoRallied:d,maxSquadSize:3,pack:r})};f=(e.createHud??Dd)({container:o,pack:r,cameraMode:c.cameraMode,callbacks:{onTeamConfirm:V=>{h||(c.lastSquadIds=[...V],_=pl(c,V,r),E(_))},onLoadoutChange:(V,B)=>{h||Nr(c,V,B,r)},onTrinketEquip:(V,B)=>h?{}:bn(c,V,B),onAction:V=>{P(V)},onCameraModeChange:V=>{h||(c.cameraMode=V,S==null||S.setCameraMode(V),f==null||f.setCameraMode(V))},onVictoryContinue:()=>{h||A(e.onWin,"victory")},onDefeatRetry:()=>{h||u||(m+=1,f==null||f.hideResultOverlay(),U())},onDefeatContinue:()=>{h||(p&&Fs(c,p,[],r),A(e.onLose,"defeat"))}}}),a.backdrop&&((X=f.setArenaBackdrop)==null||X.call(f,a.backdrop)),S=(e.createStage??(V=>new qd(V)))({container:f.getStageContainer(),arenaId:s.arenaId,arenaBackdropUrl:a.backdrop,arenaForegroundUrl:a.foregroundLayer,phaseBackdrops:a.phaseBackdrops,weatherBackdrops:a.weatherBackdrops,cameraMode:c.cameraMode,onCallout:V=>{h||f==null||f.showCallout(V)},onEvent:V=>{var B;h||(B=f==null?void 0:f.handleLiveEvent)==null||B.call(f,V)},onBackdropChange:V=>{var B;h||(B=f==null?void 0:f.setArenaBackdrop)==null||B.call(f,V)},onParallaxChange:V=>{var B;h||(B=f==null?void 0:f.setBackdropParallax)==null||B.call(f,V)}}),U();function j(){if(!h){if(h=!0,w){const V=w;w=null,V()}S&&(S.cancelPlayback(),S.dispose(),S=null),f&&(f.dispose(),f=null),t==null||t()}}return{get state(){return p},campaign:c,dispose:j}}const Kd="0.7.0-v2";function Zd(){var t,n;const i=globalThis,e=i.State??((t=i.SugarCube)==null?void 0:t.State);return(n=e==null?void 0:e.variables)==null?void 0:n.campaign}function Jd(i){const e=Rs(i),t=new Map;let n=null;function r(){if(n){const a=n;n=null,a.dispose()}}const s=a=>{const o=a??Zd();if(!o||typeof o!="object")return null;const l=o,c=typeof l.bookId=="string"?l.bookId:"ashmere",d=t.get(c)??t.get("ashmere");return{state:l,pack:d}};return{version:Kd,async start(a){r();const o=a.bookId??"ashmere",l=await e.loadContentPack(o);t.set(o,l);const c=await jd(e,a,()=>{n===c&&(n=null)});n=c},destroy:r,async preload(a="ashmere"){const o=await e.preload(a);t.set(a,o)},exportCampaignCode(a){const o=a??Zd(),l=t.get("ashmere"),c=ur(o,l,"ashmere");return ml(c)},importCampaignCode(a){return gl(a)},restCompendium(a){const o=s(a);o&&ol(o.state,o.pack)},createDefaultCampaign(a="ashmere"){return Dr(t.get(a),a)},createStoryCampaign(a="ashmere"){return jo(t.get(a),a)},createBook2FreshStartCampaign(){return Jo(t.get("book2"))},createBook3FreshStartCampaign(){return Is(t.get("book3"))},createBook4FreshStartCampaign(){return nl(t.get("book4"))},createBook5FreshStartCampaign(){return sl(t.get("book5"))},prepareBook3CarryOverCampaign(a){const o=s(a);return o?al(o.state,t.get("book3")):Is(t.get("book3"))},recruitCompanion(a,o,l){const c=s(a);return c?Ds(c.state,o,c.pack,l):!1},setUnitLoadout(a,o,l){const c=s(a);return c&&c.pack?Nr(c.state,o,l,c.pack):!1},rotateUnitLoadout(a,o,l){const c=s(a);return c&&c.pack?cl(c.state,o,l,c.pack):!1},unlockTrinket(a,o){const l=s(a);return l?tn(l.state,o):!1},equipTrinket(a,o,l){const c=s(a);return c?bn(c.state,o,l):{}},getPack(a="ashmere"){return t.get(a)},getDownedCount(a){const o=s(a);return o?dl(o.state):0},getRosterRows(a){const o=s(a);return o?ul(o.state,o.pack):[]}}}const Qd=Jd();return typeof window<"u"&&(window.AshmereBattlefield=Qd),H.AB_HUD_CSS=Hl,H.ArenaDiorama=Vd,H.AshmereBattlefield=Qd,H.BOOK2_FRESH_START_LEVEL=Ko,H.BOOK2_STARTER_IDS=Zo,H.BOOK2_STARTER_TRINKET_ID=Tn,H.BOOK3_FRESH_START_LEVEL=cr,H.BOOK3_STARTER_IDS=Qo,H.BOOK3_STARTER_TRINKET_ID=dr,H.BOOK4_FRESH_START_LEVEL=el,H.BOOK4_STARTER_IDS=tl,H.BOOK4_STARTER_TRINKET_ID=Ps,H.BOOK5_FRESH_START_LEVEL=il,H.BOOK5_STARTER_IDS=rl,H.BOOK5_STARTER_TRINKET_ID=Ls,H.BORROWED_TIME_HASTE_ROUNDS=Bl,H.BORROWED_TIME_SLIP_ROUNDS=Fl,H.BattleHud=Ld,H.BattleStage=qd,H.CAMERA_LOOK_AT=Ms,H.CAMPAIGN_CODE_PREFIX=lr,H.CAMPAIGN_SCHEMA_VERSION=Mi,H.CANONICAL_FAMILY_IDS=mn,H.CANONICAL_FAMILY_NAMES=En,H.DEFAULT_BEAT_MS=Wd,H.DESKTOP_CAMERA_POS=tr,H.DataLoadError=Yt,H.FAMILY_COLORS=fr,H.FAMILY_MATRIX=Os,H.HUD_FAMILY_COLORS=wn,H.HUD_STYLE_ELEMENT_ID=Js,H.MAX_LEVEL=jt,H.MIN_LEVEL=si,H.NEUTRAL_MULTIPLIER=vl,H.STANDEE_POSITIONS=Fd,H.STARTER_COMPANION_IDS=qo,H.STORY_STARTER_ID=Ft,H.STRONG_MULTIPLIER=bl,H.StandeeRig=Ts,H.TurnEventPlayer=Xd,H.VERSION=Kd,H.WEAK_MULTIPLIER=xl,H.WEATHERED_HP_LOSS=Cl,H.WEATHERED_NOTICE=Yd,H.WEATHER_PRESETS=ct,H.WeatherController=Rd,H.applyBattleResultToCampaign=Fs,H.applyHardModeAutoRally=hl,H.applyUnitXp=Xo,H.buildAbilityButtonViewModels=Gl,H.buildCompendiumRoster=fl,H.buildEnemyTacticalIntel=Kl,H.buildFieldDraughtViewModel=Uu,H.buildPlayerSquadInputs=pl,H.chooseAiAction=Tl,H.chooseAiForcedSwap=Al,H.chooseTacticalAction=Ks,H.chooseWildAction=wl,H.clampLevel=gn,H.clearDataCache=pu,H.computeCameraFraming=Oo,H.computeCameraOffset=kd,H.computeSandstormFlatReduction=zs,H.computeStageLayout=Nd,H.computeUnitStats=ai,H.createBattle=Il,H.createBattleHud=Dd,H.createBattlefieldAPI=Jd,H.createBook2FreshStartCampaign=Jo,H.createBook3FreshStartCampaign=Is,H.createBook4FreshStartCampaign=nl,H.createBook5FreshStartCampaign=sl,H.createContentLoader=Rs,H.createContentPack=Wo,H.createDefaultCampaign=Dr,H.createPlaceholderTexture=Gd,H.createRng=_l,H.createStoryCampaign=jo,H.cumulativeXpForLevel=mu,H.detectMobileViewport=$d,H.distributeEncounterXp=$o,H.ensureCampaign=ur,H.equipTrinket=bn,H.evaluateAttackHit=Ml,H.evaluateAttackRawDamage=Vs,H.evaluateCompanionMatchup=ea,H.evaluateMitigatedDamage=Ws,H.exportCampaignCode=ml,H.extractBookId=cu,H.findAbilitySlot=El,H.formatMasteryRankBadge=Yl,H.formatMasteryRankSheetLine=jl,H.formatPassiveLabel=Hs,H.formatTurnEventToLog=Xl,H.formatTurnEventsBatch=$l,H.getActiveUnit=lt,H.getCampaignRosterRows=ul,H.getCompendiumMedianLevel=ll,H.getCompendiumUnitMaxHp=_n,H.getDownedCount=dl,H.getEffectiveAccuracy=qs,H.getEffectiveLoadout=Us,H.getEffectiveSpeed=Ti,H.getEffectiveness=Ct,H.getFieldDraughtHealAmount=Gs,H.getLegalActions=Kt,H.getLegalSwapIndices=pr,H.getMasteryRankMultiplier=Cs,H.getMasteryRankTier=ar,H.getOpponentSide=oi,H.getSandstormFlatReduction=xu,H.getTeam=Gt,H.getTypeMultiplier=hr,H.getUnlockedAbilities=Ur,H.hasStatus=Xn,H.importCampaignCode=gl,H.injectHudStyles=zl,H.isDirectDamageAbility=kr,H.isHostileAbility=Sl,H.isUnitAlive=Ue,H.isUnitStunned=Xs,H.loadBook=uu,H.loadContentPack=hu,H.loadCore=du,H.measureAlphaBounds=Bd,H.preloadData=fu,H.prepareBook3CarryOverCampaign=al,H.previewAbilityDamage=js,H.recruitCompanion=Ds,H.resolveInitialTeamSelection=Wl,H.resolveRound=Pl,H.resolveWeatherPreset=No,H.restCompendium=ol,H.rotateLoadoutTuple=Ns,H.rotateUnitLoadout=cl,H.selfHpBelowPctMet=Ys,H.setStandeeMaxAnisotropy=zd,H.setUnitLoadout=Nr,H.shouldOpenAllyPicker=Vl,H.startBattleSession=jd,H.submitForcedSwap=Ll,H.summarizeAbilityTags=Qs,H.unitCountsAsStatus=$s,H.unlockTrinket=tn,H.validateCampaignObject=Bs,H.xpToNextLevel=or,Object.defineProperty(H,Symbol.toStringTag,{value:"Module"}),H})({});
