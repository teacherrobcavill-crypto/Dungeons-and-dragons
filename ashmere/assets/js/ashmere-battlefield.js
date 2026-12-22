var AshmereBattlefieldBundle=(function(H){"use strict";var M_=Object.defineProperty;var E_=(H,pn,Mn)=>pn in H?M_(H,pn,{enumerable:!0,configurable:!0,writable:!0,value:Mn}):H[pn]=Mn;var L=(H,pn,Mn)=>E_(H,typeof pn!="symbol"?pn+"":pn,Mn);const pn=["humanoid","mechanical","undead","magic","aquatic","elemental","beast","critter","flying","dragonkin","brass_automaton","harvest_born","hollowed_year","court_clockwork","glass_frozen","unnamed_echo","drag_wrought","wind_born","sky_beast","assessor_clerk","ledger_construct","chalk_echo"],Mn={humanoid:"Humanoid",mechanical:"Mechanical",undead:"Undead",magic:"Magic",aquatic:"Aquatic",elemental:"Elemental",beast:"Beast",critter:"Critter",flying:"Flying",dragonkin:"Dragonkin",brass_automaton:"Brass Automaton",harvest_born:"Harvest-Born",hollowed_year:"Hollowed Year",court_clockwork:"Court-Clockwork",glass_frozen:"Glass-Frozen",unnamed_echo:"Unnamed Echo",drag_wrought:"Drag-Wrought",wind_born:"Wind-Born",sky_beast:"Sky-Beast",assessor_clerk:"Assessor-Clerk",ledger_construct:"Ledger-Construct",chalk_echo:"Chalk-Echo"};class Yt extends Error{constructor(t,n,r){super(t);L(this,"url");L(this,"status");this.name="DataLoadError",this.url=n,this.status=r}}const el=/^[a-z0-9][a-z0-9-]*$/i;function Gn(i){return i!==null&&typeof i=="object"&&!Array.isArray(i)}function wu(i,e){if(!Gn(i))throw new Yt("core.json root must be a JSON object.",e);if(i.schemaVersion!==1)throw new Yt(`core.json unsupported schemaVersion: ${String(i.schemaVersion)} (expected 1).`,e);if(!Gn(i.weathers)||!Gn(i.statuses)||!Gn(i.abilities))throw new Yt("core.json is missing required weathers, statuses, or abilities tables.",e);return i}function Au(i,e,t){if(!Gn(i))throw new Yt(`${e}.json root must be a JSON object.`,t);if(i.schemaVersion!==1)throw new Yt(`${e}.json unsupported schemaVersion: ${String(i.schemaVersion)} (expected 1).`,t);if(i.bookId!==e)throw new Yt(`${e}.json bookId "${String(i.bookId)}" does not match requested "${e}".`,t);if(!Gn(i.arenas)||!Gn(i.units)||!Gn(i.encounters))throw new Yt(`${e}.json is missing required arenas, units, or encounters tables.`,t);return i}function Ru(i){const e=i.indexOf(":");if(e<=0)return null;const t=i.slice(0,e).trim();return el.test(t)?t:null}function tl(i,e){return{core:i,book:e,getUnit(t){const n=e.units[t];if(!n)throw new Error(`Unit "${t}" not found in book "${e.bookId}".`);return n},getAbility(t){const n=i.abilities[t];if(!n)throw new Error(`Ability "${t}" not found in core.json.`);return n},getStatus(t){const n=i.statuses[t];if(!n)throw new Error(`Status "${t}" not found in core.json.`);return n},getWeather(t){const n=i.weathers[t];if(!n)throw new Error(`Weather "${t}" not found in core.json.`);return n},getArena(t){const n=e.arenas[t];if(!n)throw new Error(`Arena "${t}" not found in book "${e.bookId}".`);return n},getEncounter(t){const n=e.encounters[t];if(!n)throw new Error(`Encounter "${t}" not found in book "${e.bookId}".`);return n},getTrinket(t){var n;return(n=e.trinkets)==null?void 0:n[t]},getLevelCap(){return typeof e.levelCap=="number"&&e.levelCap>=1?Math.floor(e.levelCap):25},getWeatherDisplayName(t){var n,r;return((n=e.weatherDisplayNames)==null?void 0:n[t])??((r=i.weathers[t])==null?void 0:r.name)??t},getFamilyDisplayName(t){var n;return((n=e.familyDisplayNames)==null?void 0:n[t])??Mn[t]}}}function Ns(i={}){const e=(i.baseUrl??"assets/data").replace(/\/+$/,"");let t=null;const n=new Map,r=new Map;function s(){const h=i.fetchImpl??globalThis.fetch;if(typeof h!="function")throw new Error("No fetch implementation available for AshmereBattlefield data loader.");return h}async function a(h){const d=s();let u;try{u=await d(h)}catch(f){const g=f instanceof Error?f.message:String(f);throw new Yt(`Network error fetching "${h}": ${g}`,h)}if(!u.ok)throw new Yt(`Failed to fetch "${h}": HTTP ${u.status} ${u.statusText}`.trim(),h,u.status);try{return await u.json()}catch(f){const g=f instanceof Error?f.message:String(f);throw new Yt(`Invalid JSON in "${h}": ${g}`,h)}}async function o(){if(!t){const h=`${e}/core.json`;t=a(h).then(d=>wu(d,h)).catch(d=>{throw t=null,d})}return t}async function l(h){const d=h.trim();if(!el.test(d))throw new Yt(`Invalid bookId "${h}".`,`${e}/${h}.json`);let u=n.get(d);if(!u){const f=`${e}/${d}.json`;u=a(f).then(g=>Au(g,d,f)).catch(g=>{throw n.delete(d),r.delete(d),g}),n.set(d,u)}return u}function c(h){const d=h.trim();let u=r.get(d);return u||(u=Promise.all([o(),l(d)]).then(([f,g])=>tl(f,g)).catch(f=>{throw r.delete(d),f}),r.set(d,u)),u}return{loadCore:o,loadBook:l,loadContentPack:c,preload(h="ashmere"){return c(h)},clearCache(){t=null,n.clear(),r.clear()},getCachedBookIds(){return Array.from(n.keys())}}}const lr=Ns();function Cu(){return lr.loadCore()}function Iu(i){return lr.loadBook(i)}function Pu(i){return lr.loadContentPack(i)}function Lu(i="ashmere"){return lr.preload(i)}function Du(){lr.clearCache()}const Ei=1,ri=1,jt=30;function mn(i,e=jt){const t=Math.max(ri,Math.min(jt,Math.floor(e)));return Math.max(ri,Math.min(t,Math.floor(i)))}function cr(i){return i>=14?8:i>=13?7:i>=12?6:i>=11?5:i>=10?4:i>=9?3:i>=8?2:i>=7?1:0}function ks(i){return 1+cr(i)*.1}function si(i,e,t=1,n=1){const r=mn(e),s=t>0?t:1,a=n>0?n:1;return{maxHp:Math.round((100+i.hp*5*r*s)*a),power:Math.round(i.power*r*s),speed:Math.round(i.speed*r*s)}}function dr(i,e=jt){const t=Math.max(ri,Math.min(jt,Math.floor(e))),n=mn(i,t);return n>=t?0:100*n}function Uu(i){const e=mn(i);let t=0;for(let n=1;n<e;n++)t+=dr(n);return t}function nl(i,e,t=jt){const n=Math.max(ri,Math.min(jt,Math.floor(t))),r=mn(i.level,n),s=i.rank??1,a=i.hpMultiplier??1,o=si(i.baseStats,r,s,a),l=Math.max(0,Math.floor(i.xp)),c=Math.max(0,Math.floor(e));let h=r,d=l+c;for(;h<n;){const f=dr(h,n);if(d<f)break;d-=f,h+=1}h>=n&&(d=0);const u=si(i.baseStats,h,s,a);return{unitId:i.unitId,xpGained:c,oldLevel:r,newLevel:h,oldXp:l,newXp:d,leveledUp:h>r,levelsGained:h-r,oldStats:o,newStats:u}}function il(i,e,t=jt){if(i.length===0)return[];const n=Math.floor(Math.max(0,e)/i.length);return i.map(r=>nl(r,n,t))}const ur="ASHMERE1:",Ft="ashmere:surveyor",rl=["ashmere:surveyor","ashmere:lantern-jack","ashmere:ash-wisp","ashmere:brine-hound","ashmere:sluice-crow"],Nu={"ashmere:surveyor":{name:"The Surveyor",family:"humanoid",baseStats:{hp:8,power:8,speed:8},hpMultiplier:2},"ashmere:lantern-jack":{name:"Lantern-Jack",family:"mechanical",baseStats:{hp:9,power:9,speed:6},hpMultiplier:1},"ashmere:ash-wisp":{name:"Ash-Wisp",family:"magic",baseStats:{hp:7,power:9,speed:8},hpMultiplier:1},"ashmere:brine-hound":{name:"Brine-Hound",family:"aquatic",baseStats:{hp:9,power:8,speed:7},hpMultiplier:1},"ashmere:sluice-crow":{name:"Sluice-Crow",family:"flying",baseStats:{hp:6,power:8,speed:10},hpMultiplier:1}};function sl(i,e){if(e&&e.book.units[i]){const t=e.getUnit(i);return{name:t.name,family:t.family,baseStats:t.baseStats,hpMultiplier:t.hpMultiplier??1}}return Nu[i]??{name:i,family:"humanoid",baseStats:{hp:8,power:8,speed:8},hpMultiplier:1}}function Ti(i,e,t="ashmere"){const n=i.map(r=>{const s={unitId:r,level:1,xp:0,hp:0,rank:1};return s.hp=gn(s,e),s});return{schemaVersion:Ei,bookId:t,hardMode:!1,cameraMode:"gentle_pan",lastSquadIds:i.slice(0,3),unlockedTrinkets:[],compendium:n}}function Fr(i,e="ashmere"){return Ti(rl,i,e)}function al(i,e="ashmere"){return Ti([Ft],i,e)}const ol=7,ll=[Ft,"ashmere:wyrmling"],En="tallymans-chalk-mark";function cl(i){const e=Ti(ll,i,"book2");for(const t of e.compendium)t.level=ol,t.hp=gn(t,i);return tn(e,En),_n(e,Ft,En),e}const hr=13,dl=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling","book2:wren-ashby","book2:gilt-hare"],fr="solstice-bell-charm";function Fs(i){const e=Ti(dl,i,"book3");for(const t of e.compendium)t.level=hr,t.hp=gn(t,i);return e.lastSquadIds=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling"],tn(e,En),tn(e,fr),_n(e,Ft,En),_n(e,"ashmere:nessa-kestrel",fr),e}const ul=19,hl=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling","book2:wren-ashby","book3:seren-frostbell","book2:gilt-hare","book3:clockwork-songbird"],Bs="wardens-sounding-line";function fl(i){const e=Ti(hl,i,"book4");for(const t of e.compendium)t.level=ul,t.hp=gn(t,i);return e.lastSquadIds=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling"],tn(e,En),tn(e,fr),tn(e,Bs),_n(e,Ft,Bs),_n(e,"ashmere:nessa-kestrel",En),e}const pl=25,ml=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling","book2:wren-ashby","book3:seren-frostbell","book4:pell-halyard","book2:gilt-hare","book3:clockwork-songbird","book4:brass-gull"],Os="collectors-ink-seal";function gl(i){const e=Ti(ml,i,"book5");for(const t of e.compendium)t.level=pl,t.hp=gn(t,i);return e.lastSquadIds=[Ft,"ashmere:nessa-kestrel","ashmere:wyrmling"],tn(e,En),tn(e,Os),_n(e,Ft,Os),_n(e,"ashmere:nessa-kestrel",En),e}function _l(i,e){i.bookId="book3",Array.isArray(i.compendium)||(i.compendium=[]);const t=[Ft,"ashmere:nessa-kestrel","book2:wren-ashby"];for(const n of t)i.compendium.some(r=>r.unitId===n)||Hs(i,n,e,{minLevel:hr});for(const n of i.compendium)n.level<hr&&(n.level=hr),n.hp=gn(n,e);return tn(i,fr),i}function pr(i,e,t="ashmere"){if(!i||typeof i!="object")return Fr(e,t);const n=i;if(!Array.isArray(n.compendium)||n.compendium.length===0){const r=Fr(e,typeof n.bookId=="string"?n.bookId:t);return typeof n.hardMode=="boolean"&&(r.hardMode=n.hardMode),(n.cameraMode==="gentle_pan"||n.cameraMode==="static")&&(r.cameraMode=n.cameraMode),r}return n.schemaVersion=Ei,n.bookId=typeof n.bookId=="string"&&n.bookId.length>0?n.bookId:t,n.hardMode=!!n.hardMode,n.cameraMode=n.cameraMode==="static"?"static":"gentle_pan",n.lastSquadIds=Array.isArray(n.lastSquadIds)?n.lastSquadIds.filter(r=>typeof r=="string"):n.compendium.slice(0,3).map(r=>r.unitId),n.unlockedTrinkets=Array.isArray(n.unlockedTrinkets)?n.unlockedTrinkets.filter(r=>typeof r=="string"):[],n}function gn(i,e){const t=sl(i.unitId,e),n=mn(i.level),r=Math.max(i.rank??1,ks(n));return si(t.baseStats,n,r,t.hpMultiplier).maxHp}function bl(i,e){if(!(!i||!Array.isArray(i.compendium)))for(const t of i.compendium)t.hp=gn(t,e)}function vl(i){if(!i||!Array.isArray(i.compendium)||i.compendium.length===0)return 1;const e=i.compendium.map(n=>Math.max(1,Math.floor(n.level||1))).sort((n,r)=>n-r),t=Math.floor(e.length/2);return e.length%2===1?e[t]:Math.floor((e[t-1]+e[t])/2)}function Hs(i,e,t,n){if(!i||!e||(Array.isArray(i.compendium)||(i.compendium=[]),i.compendium.some(c=>c.unitId===e)))return!1;const r=(t==null?void 0:t.getLevelCap())??jt,s=(n==null?void 0:n.minLevel)??1,a=n!=null&&n.scaleToMedian?Math.max(s,vl(i)-1):s,o=mn(a,r),l={unitId:e,level:o,xp:0,hp:0,rank:1};return l.hp=gn(l,t),i.compendium.push(l),Array.isArray(i.lastSquadIds)||(i.lastSquadIds=[]),i.lastSquadIds.length<3&&!i.lastSquadIds.includes(e)&&i.lastSquadIds.push(e),!0}function Br(i,e,t){const n=t.book.units[i];return n?!n.abilityPool||n.abilityPool.length===0?[...n.abilities]:n.abilityPool.filter(r=>r.unlockLevel<=e).map(r=>r.id):[]}function zs(i,e){const t=e.getUnit(i.unitId),n=new Set(Br(i.unitId,i.level,e));return i.loadout&&i.loadout.length===3&&i.loadout.every(r=>n.has(r))&&new Set(i.loadout).size===3?[i.loadout[0],i.loadout[1],i.loadout[2]]:[...t.abilities]}function Gs(i,e){return i.includes(e)?null:[i[1],i[2],e]}function Or(i,e,t,n){const r=i.compendium.find(a=>a.unitId===e);if(!r)return!1;const s=new Set(Br(e,r.level,n));return t.length!==3||new Set(t).size!==3||!t.every(a=>s.has(a))?!1:(r.loadout=[t[0],t[1],t[2]],!0)}function xl(i,e,t,n){const r=i.compendium.find(a=>a.unitId===e);if(!r)return!1;const s=Gs(zs(r,n),t);return s?Or(i,e,s,n):!1}function tn(i,e){return!i||!e||(Array.isArray(i.unlockedTrinkets)||(i.unlockedTrinkets=[]),i.unlockedTrinkets.includes(e))?!1:(i.unlockedTrinkets.push(e),!0)}function _n(i,e,t){const n=i.compendium.find(s=>s.unitId===e);if(!n)return{};if(!t)return n.trinketId=null,{};let r;for(const s of i.compendium)s.unitId!==e&&s.trinketId===t&&(s.trinketId=null,r=s.unitId);return n.trinketId=t,{movedFromUnitId:r}}function yl(i){if(!i||!i.hardMode||!Array.isArray(i.compendium))return 0;let e=0;for(const t of i.compendium)Math.floor(t.hp||0)<=0&&(e+=1);return e}function Vs(i,e,t){const n=!!(t&&t.book.units[i.unitId]),r=n&&t?t.getUnit(i.unitId):null,s=r??sl(i.unitId,t),a=(t==null?void 0:t.getLevelCap())??jt,o=mn(i.level,a),l=Math.max(i.rank??1,ks(o)),c=si(s.baseStats,o,l,s.hpMultiplier??1),h=e?Math.max(0,Math.min(c.maxHp,Math.floor(i.hp))):c.maxHp;return{unitId:r?r.id:i.unitId,name:s.name,family:s.family,familyDisplayName:t?t.getFamilyDisplayName(s.family):Mn[s.family],level:o,xp:Math.max(0,Math.floor(i.xp||0)),xpNext:dr(o,a),maxHp:c.maxHp,hp:h,power:c.power,speed:c.speed,rank:l,masteryRank:cr(o),downed:!!(e&&h<=0),sprite:r==null?void 0:r.sprite,loadout:n&&t?zs(i,t):i.loadout,unlockedAbilities:n&&t?Br(i.unitId,o,t):void 0,trinketId:i.trinketId??null}}function Sl(i,e){return!i||!Array.isArray(i.compendium)?[]:i.compendium.map(t=>{const n=Vs(t,!!i.hardMode,e);return{unitId:n.unitId,name:n.name,family:n.familyDisplayName,level:n.level,xp:n.xp,xpNext:n.xpNext,hp:n.hp,maxHp:n.maxHp,downed:n.downed,loadout:n.loadout,unlockedAbilities:n.unlockedAbilities,trinketId:n.trinketId}})}function Ml(i,e){if(!i.hardMode||i.compendium.filter(r=>e.book.units[r.unitId]?r.hp>0:!1).length>0)return!1;const n=[];for(const r of i.lastSquadIds)n.length<3&&i.compendium.some(s=>s.unitId===r)&&!n.includes(r)&&n.push(r);for(const r of i.compendium){if(n.length>=3)break;n.includes(r.unitId)||n.push(r.unitId)}for(const r of i.compendium)n.includes(r.unitId)&&(r.hp=1);return n.length>0&&(i.lastSquadIds=[...n]),n.length>0}function El(i,e){const t=[];for(const n of i.compendium){if(!e.book.units[n.unitId])continue;const r=Vs(n,!!i.hardMode,e);t.push({unitId:r.unitId,name:r.name,family:r.family,level:r.level,xp:r.xp,maxHp:r.maxHp,hp:r.hp,power:r.power,speed:r.speed,rank:r.rank,sprite:r.sprite,loadout:r.loadout,unlockedAbilities:r.unlockedAbilities,trinketId:r.trinketId})}return t}function Tl(i,e,t){const n=new Map(i.compendium.map(s=>[s.unitId,s])),r=[];for(const s of e.slice(0,3)){const a=n.get(s);if(!a||!t.book.units[s])continue;const o=Vs(a,!!i.hardMode,t);r.push({unitId:o.unitId,level:o.level,xp:o.xp,hp:o.hp,rank:o.rank,loadout:o.loadout,trinketId:o.trinketId})}return r}function Ws(i,e,t,n){const r=new Map(i.compendium.map(a=>[a.unitId,a])),s=new Map(t.map(a=>[a.unitId,a]));i.lastSquadIds=e.player.units.map(a=>a.unitId);for(const a of e.player.units){const o=r.get(a.unitId);if(!o)continue;if(e.winner==="player"){const c=s.get(a.unitId);c&&(o.level=c.newLevel,o.xp=c.newXp)}const l=gn(o,n);i.hardMode?o.hp=Math.max(0,Math.min(l,Math.floor(a.hp))):o.hp=l}}function ku(i){if(typeof Buffer<"u")return Buffer.from(i,"utf8").toString("base64").replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");const e=new TextEncoder().encode(i);let t="";for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Fu(i){const e=i.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-i.length%4)%4);if(typeof Buffer<"u")return Buffer.from(e,"base64").toString("utf8");const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return new TextDecoder().decode(n)}function wl(i){const e=Xs(i),t=JSON.stringify(e);return`${ur}${ku(t)}`}function Al(i){if(typeof i!="string")throw new Error("Campaign code must be a string.");const e=i.trim();if(!e.startsWith(ur))throw new Error(`Invalid campaign code: expected "${ur}" prefix.`);const t=e.slice(ur.length);if(!t)throw new Error("Invalid campaign code: empty payload.");let n;try{const r=Fu(t);n=JSON.parse(r)}catch{throw new Error("Invalid campaign code: could not decode JSON payload.")}return Xs(n)}function Xs(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Invalid campaign data: expected an object.");const e=i;if(e.schemaVersion!==Ei)throw new Error(`Unsupported campaign schemaVersion: expected ${Ei}, got ${String(e.schemaVersion)}.`);if(typeof e.bookId!="string"||e.bookId.trim().length===0)throw new Error("Invalid campaign data: bookId must be a non-empty string.");if(typeof e.hardMode!="boolean")throw new Error("Invalid campaign data: hardMode must be a boolean.");const t=e.cameraMode==="static"||e.cameraMode==="gentle_pan"?e.cameraMode:(()=>{throw new Error('Invalid campaign data: cameraMode must be "gentle_pan" or "static".')})();if(!Array.isArray(e.lastSquadIds)||!e.lastSquadIds.every(a=>typeof a=="string"))throw new Error("Invalid campaign data: lastSquadIds must be an array of strings.");if(!Array.isArray(e.compendium)||e.compendium.length===0)throw new Error("Invalid campaign data: compendium must be a non-empty array.");const n=new Set,r=e.compendium.map((a,o)=>{if(!a||typeof a!="object"||Array.isArray(a))throw new Error(`Invalid campaign data: compendium[${o}] must be an object.`);const l=a;if(typeof l.unitId!="string"||l.unitId.trim().length===0)throw new Error(`Invalid campaign data: compendium[${o}].unitId must be a non-empty string.`);if(n.has(l.unitId))throw new Error(`Invalid campaign data: duplicate unitId "${l.unitId}".`);if(n.add(l.unitId),typeof l.level!="number"||!Number.isInteger(l.level)||l.level<ri||l.level>jt)throw new Error(`Invalid campaign data: compendium[${o}].level must be an integer between ${ri} and ${jt}.`);if(typeof l.xp!="number"||!Number.isFinite(l.xp)||l.xp<0)throw new Error(`Invalid campaign data: compendium[${o}].xp must be a non-negative number.`);if(typeof l.hp!="number"||!Number.isFinite(l.hp)||l.hp<0)throw new Error(`Invalid campaign data: compendium[${o}].hp must be a non-negative number.`);if(l.rank!==void 0&&(typeof l.rank!="number"||!Number.isFinite(l.rank)||l.rank<=0))throw new Error(`Invalid campaign data: compendium[${o}].rank must be a positive number.`);const c={unitId:l.unitId,level:l.level,xp:Math.floor(l.xp),hp:Math.floor(l.hp),rank:l.rank??1};return Array.isArray(l.loadout)&&l.loadout.length===3&&l.loadout.every(h=>typeof h=="string")&&(c.loadout=[l.loadout[0],l.loadout[1],l.loadout[2]]),typeof l.trinketId=="string"&&l.trinketId.trim().length>0?c.trinketId=l.trinketId.trim():l.trinketId===null&&(c.trinketId=null),c}),s=Array.isArray(e.unlockedTrinkets)&&e.unlockedTrinkets.every(a=>typeof a=="string")?[...e.unlockedTrinkets]:[];return{schemaVersion:Ei,bookId:e.bookId.trim(),hardMode:e.hardMode,cameraMode:t,lastSquadIds:[...e.lastSquadIds],unlockedTrinkets:s,compendium:r}}function Rl(i){let e=i>>>0;function t(){e=e+1831565813>>>0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}function n(o,l){if(l<=o)return o;const c=l-o+1;return o+Math.floor(t()*c)}function r(o){return o<=0?!1:o>=100?!0:t()*100<o}function s(o){if(o.length===0)throw new Error("Cannot pick from an empty array.");return o[Math.floor(t()*o.length)]}function a(){return e}return{next:t,int:n,chance:r,pick:s,getState:a}}const Cl=1.5,Il=2/3,Pl=1,$s={humanoid:{strongAgainst:"dragonkin",weakAgainst:"beast"},dragonkin:{strongAgainst:"magic",weakAgainst:"undead"},flying:{strongAgainst:"aquatic",weakAgainst:"dragonkin"},undead:{strongAgainst:"humanoid",weakAgainst:"aquatic"},critter:{strongAgainst:"undead",weakAgainst:"humanoid"},magic:{strongAgainst:"flying",weakAgainst:"mechanical"},elemental:{strongAgainst:"mechanical",weakAgainst:"critter"},beast:{strongAgainst:"critter",weakAgainst:"flying"},aquatic:{strongAgainst:"elemental",weakAgainst:"magic"},mechanical:{strongAgainst:"beast",weakAgainst:"elemental"},brass_automaton:{strongAgainst:"beast",weakAgainst:"elemental"},harvest_born:{strongAgainst:"mechanical",weakAgainst:"critter"},hollowed_year:{strongAgainst:"magic",weakAgainst:"dragonkin"},court_clockwork:{strongAgainst:"beast",weakAgainst:"elemental"},glass_frozen:{strongAgainst:"mechanical",weakAgainst:"dragonkin"},unnamed_echo:{strongAgainst:"humanoid",weakAgainst:"magic"},drag_wrought:{strongAgainst:"flying",weakAgainst:"mechanical"},wind_born:{strongAgainst:"humanoid",weakAgainst:"dragonkin"},sky_beast:{strongAgainst:"wind_born",weakAgainst:"brass_automaton"},assessor_clerk:{strongAgainst:"humanoid",weakAgainst:"critter"},ledger_construct:{strongAgainst:"beast",weakAgainst:"elemental"},chalk_echo:{strongAgainst:"magic",weakAgainst:"aquatic"}};function Ct(i,e){const t=$s[i];return t.strongAgainst===e?"strong":t.weakAgainst===e?"weak":"neutral"}function mr(i,e){const t=Ct(i,e);return t==="strong"?Cl:t==="weak"?Il:Pl}const gr={humanoid:"#d4a65a",mechanical:"#c7853a",undead:"#7eb89a",magic:"#a478e8",aquatic:"#4ca8c9",elemental:"#e86a3a",beast:"#c45a4a",critter:"#96a868",flying:"#88c2d8",dragonkin:"#d95b7a",brass_automaton:"#b8860b",harvest_born:"#cbb26a",hollowed_year:"#9aa3b5",court_clockwork:"#c8b27c",glass_frozen:"#8fd4ec",unnamed_echo:"#b8c4d4",drag_wrought:"#3f5f6e",wind_born:"#bfe3f0",sky_beast:"#e8d9b0",assessor_clerk:"#8a8f96",ledger_construct:"#5b5148",chalk_echo:"#d8d6cf"},Ll={humanoid_recovery:"Recovery",dragonkin_execution:"Execution",flying_swiftness:"Swiftness",undead_damned:"Damned!",critter_elusive:"Elusive",magic_spellshield:"Spellshield",elemental_weatherproof:"Weatherproof",beast_enrage:"Enrage",aquatic_purity:"Purity",mechanical_failsafe:"Fail-Safe!",brass_automaton_wound_spring:"Wound-Spring",harvest_born_reseeding:"Reseeding",hollowed_year_borrowed_time:"Borrowed Time",court_clockwork_chime_wound:"Chime-Wound",glass_frozen_brittle_shell:"Brittle-Shell",unnamed_echo_borrowed_name:"Borrowed Name",drag_wrought_undertow:"Undertow",wind_born_gust_shell:"Gust-Shell",sky_beast_thermal_pack:"Thermal-Pack",assessor_clerk_lead_stamped:"Lead-Stamped",ledger_construct_iron_bound:"Iron-Bound",chalk_echo_smudge:"Smudge",rears_back:"Rears Back"};function qs(i){return Ll[i]?Ll[i]:i.split("_").map(e=>e?e[0].toUpperCase()+e.slice(1):"").join(" ")}function Vn(i,e){return i.statuses.some(t=>t.id===e)}function Ys(i){return Math.round(5+2.5*i)}function Dl(i){return i.effects.some(e=>e.kind==="damage"||e.kind==="multiHit"||e.kind==="ramp"||e.kind==="conditionalBonus"||e.kind==="dot"||e.kind==="delayedHit"||e.kind==="applyStatus"&&e.target==="enemy")}function Hr(i){return i.effects.some(e=>e.kind==="damage"||e.kind==="multiHit"||e.kind==="ramp"||e.kind==="conditionalBonus"||e.kind==="delayedHit"||e.kind==="dot")}function js(i,e){const t=e.core.abilities.field_draught,n=t==null?void 0:t.effects.find(s=>s.kind==="heal"),r=(n==null?void 0:n.healPct)??.35;return Math.max(1,Math.round(i.maxHp*r))}function Ks(i){var N,z,q;const{state:e,attacker:t,defender:n,family:r,base:s,pack:a}=i,o=Ct(r,n.family),l=mr(r,n.family);let c=s*(1+t.power/20)*l;const h=t.family==="beast"&&t.hp<t.maxHp*.5;h&&(c*=1.25);const d=t.family==="dragonkin"&&t.dragonkinBuffActive;d&&(c*=1.5);const u=t.family==="brass_automaton"&&t.hp<t.maxHp*.5;u&&(c*=1.25);const f=t.family==="court_clockwork"&&t.hp<t.maxHp*.5;f&&(c*=1.2);const g=t.family==="glass_frozen"&&t.hp<t.maxHp*.5;g&&(c*=1.15);const _=Vn(n,"marked");_&&(c*=1.15);for(const j of t.statuses){const X=(N=a.core.statuses[j.id])==null?void 0:N.damageDealtMult;X&&(c*=X)}const m=Vn(t,"dragons_sign");m&&(c*=1.2),t.family==="sky_beast"&&e.weather&&e.weather.id!=="becalm"&&(c*=1.2);const p=n.statuses.some(j=>{var X;return(X=a.core.statuses[j.id])==null?void 0:X.ignoresWeather});if(e.weather&&!p){const j=a.core.weathers[e.weather.id],X=(z=j==null?void 0:j.familyDamageBonus)==null?void 0:z[r];X&&(c*=1+X)}const y=n.statuses.some(j=>{var V;const X=(V=a.core.statuses[j.id])==null?void 0:V.kind;return X==="debuff"||X==="dot"})||!!(e.weather&&n.family!=="elemental"&&((q=a.core.weathers[e.weather.id])!=null&&q.countsAsStatus)),x=t.trinketId==="archive-reading-lens"&&y;x&&(c*=1.2);const v=t.trinketId==="sluice-bell-clapper"&&!!e.weather;v&&(c*=1.15);const w=t.trinketId==="silt-wyrm-scale"&&(n.isBoss||n.family==="dragonkin"||n.family==="undead");w&&(c*=1.15);const A=t.trinketId==="tallymans-chalk-mark"&&y;A&&(c*=1.1);const R=t.trinketId==="tithe-scale-coin"&&(Vn(n,"marked")||Vn(n,"snared"));R&&(c*=1.2);const U=t.family==="unnamed_echo"&&y;U&&(c*=1.2);const E=t.trinketId==="poachers-twine"&&n.hp<=n.maxHp*.5;E&&(c*=1.2),t.family==="chalk_echo"&&y&&(c*=1.15);const M=t.statuses.some(j=>{var V;const X=(V=a.core.statuses[j.id])==null?void 0:V.kind;return X==="debuff"||X==="dot"});n.family==="assessor_clerk"&&M&&(c*=.85),n.family==="ledger_construct"&&(c*=.85),t.trinketId==="collectors-ink-seal"&&(n.family==="assessor_clerk"||n.family==="ledger_construct"||n.family==="chalk_echo")&&(c*=1.15);const P=t.trinketId==="solstice-bell-charm"&&(n.family==="glass_frozen"||n.family==="court_clockwork"||n.family==="unnamed_echo");return P&&(c*=1.15),t.trinketId==="wardens-sounding-line"&&(Vn(n,"rooted")||Vn(n,"stunned"))&&(c*=1.15),t.trinketId==="assayers-plumb"&&n.statuses.some(j=>{var X;return((X=a.core.statuses[j.id])==null?void 0:X.kind)==="buff"})&&(c*=1.2),t.trinketId==="admiralty-pass-token"&&n.isBoss&&(c*=1.15),{rawAmount:c,effectiveness:o,typeMult:l,beastEnrageTriggered:h,dragonkinExecTriggered:d,woundSpringTriggered:u,chimeWoundTriggered:f,brittleShellAttackTriggered:g,borrowedNameTriggered:U,markedBonusTriggered:_,dragonsSignTriggered:m,archiveLensTriggered:x,sluiceClapperTriggered:v,wyrmScaleTriggered:w,chalkMarkTriggered:A,titheScaleCoinTriggered:R,poachersTwineTriggered:E,solsticeBellCharmTriggered:P}}function Zs(i){var p;const{state:e,defender:t,effectiveness:n,sourceKind:r}=i;let s=i.rawAmount;const a=r==="dot"&&t.family==="aquatic";a&&(s*=.5);const o=Vn(t,"howl_amp");o&&(s*=2);const l=Vn(t,"braced");l&&(s*=.5);const c=r==="ability"&&t.family==="glass_frozen"&&t.hp>=t.maxHp*.5;c&&(s*=.85);const h=r==="ability"&&t.trinketId==="urn-keepers-band"&&t.hp*2<=t.maxHp;h&&(s*=.8);const d=t.isBoss&&t.bossDamageReduction>0;d&&(s*=1-t.bossDamageReduction);const u=((p=e.weather)==null?void 0:p.id)==="sandstorm";if(u){const y=Ys(t.level);s=Math.max(0,s-y)}let f=Math.round(s),g=s,_=!1;const m=Math.floor(t.maxHp*.35);return t.family==="magic"&&f>0&&f>m&&(f=m,g=m,_=!0),{amount:f,unroundedAmount:g,effectiveness:n,amplifiedByHowl:o,reducedByBraced:l,reducedByBoss:d,reducedBySandstorm:u,cappedByMagic:_,magicCapAmount:m,aquaticPurityTriggered:a,urnBandTriggered:h,brittleShellDefenseTriggered:c}}function Ul(i){const e=Ks(i),t=Zs({state:i.state,defender:i.defender,rawAmount:e.rawAmount,effectiveness:e.effectiveness,sourceKind:"ability"});return{...e,...t}}function ai(i){return i==="player"?"enemy":"player"}function Gt(i,e){return e==="player"?i.player:i.enemy}function ct(i,e){const t=Gt(i,e);return t.units[t.activeIndex]}function Ue(i){return i.hp>0}function Wn(i,e){return i.statuses.some(t=>t.id===e)}function Js(i,e){return i.statuses.some(t=>{const n=e.core.statuses[t.id];return!!(n!=null&&n.preventsAbilities)})}function Qs(i,e,t,n){if(Wn(e,t))return!0;if(!i.weather||e.family==="elemental")return!1;const r=n.core.weathers[i.weather.id];return(r==null?void 0:r.countsAsStatus)===t}function wi(i,e,t){var r;let n=i.family==="flying"&&i.hp>i.maxHp*.5?Math.round(i.speed*1.5):i.speed;if(i.trinketId==="tarnished-tally-pin"&&(e===1||e!==void 0&&e===i.tallyPinBoostRound)&&(n+=2),t)for(const s of i.statuses){const a=(r=t.core.statuses[s.id])==null?void 0:r.speedMult;a&&(n=Math.round(n*a))}return n}function Bu(i){return Ys(i)}function ea(i,e,t,n,r){var l,c,h;if(t.ignoresAccuracyMods)return Math.max(0,Math.min(100,t.accuracy));for(const d of t.effects)if(d.kind==="conditionalBonus"&&d.requires.weather&&((l=i.weather)==null?void 0:l.id)===d.requires.weather)return 100;let s=t.accuracy;const a=e.statuses.some(d=>{var u;return(u=n.core.statuses[d.id])==null?void 0:u.ignoresWeather});if(i.weather&&e.family!=="elemental"&&!a){const d=n.core.weathers[i.weather.id];d!=null&&d.accuracyMod&&(s+=Math.round(d.accuracyMod*100))}for(const d of e.statuses){const u=(c=n.core.statuses[d.id])==null?void 0:c.accuracyMod;u&&(s+=Math.round(u*100))}const o=!!(r&&r.statuses.some(d=>{var u;return(u=n.core.statuses[d.id])==null?void 0:u.roots}));if(r&&!o)for(const d of r.statuses){const u=(h=n.core.statuses[d.id])==null?void 0:h.evasionMod;u&&(s-=Math.round(u*100))}return Math.max(0,Math.min(100,s))}function ta(i,e){return e===void 0||i.hp<i.maxHp*(e/100)}function _r(i,e){const t=Gt(i,e),n=[],r=t.units[t.activeIndex];if(r&&Ue(r)&&r.statuses.some(s=>s.id==="rooted"))return n;for(let s=0;s<t.units.length;s++)s!==t.activeIndex&&Ue(t.units[s])&&n.push(s);return n}function Kt(i,e,t){const n=ct(i,e),r=_r(i,e),s=Ue(n)&&Js(n,t),a=[!1,!1,!1];if(Ue(n)&&!s)for(let d=0;d<3;d++)a[d]=n.cooldowns[d]<=0;const o=Ue(n)&&!s&&n.healCooldown<=0,l=a[0]||a[1]||a[2]||o,c=s&&r.length===0,h=s&&r.length>0||!s&&!l||!!n.holdsStill||(n.restTurns??0)>0;return{canUseAbility:a,canHeal:o,legalSwapIndices:r,canPass:h,isStunned:s,autoSkip:c}}function na(i,e,t,n,r){var d;const s=Ct(n.family,t.family),a=ea(i,e,n,r,t);let o=0,l=1,c=!1;for(const u of n.effects)if(u.kind==="damage")o+=u.base;else if(u.kind==="multiHit")o+=u.base,l=(u.minHits+u.maxHits)/2;else if(u.kind==="ramp"){const f=e.lastRampAbilityId===n.id?Math.min(u.maxStacks-1,e.rampStacks):0;o+=u.base+f*u.stepBase}else if(u.kind==="conditionalBonus"){const f=!u.requires.weather||((d=i.weather)==null?void 0:d.id)===u.requires.weather,g=!u.requires.targetStatus||Qs(i,t,u.requires.targetStatus,r),_=ta(e,u.requires.selfHpBelowPct);c=f&&g&&_,o+=c?u.base+u.bonusBase:u.base}if(o<=0)return{estimatedDamage:0,effectiveness:s,accuracy:a,conditionMet:c};const h=Ul({state:i,attacker:e,defender:t,family:n.family,base:o,pack:r});return{estimatedDamage:Math.round(h.unroundedAmount*l),effectiveness:h.effectiveness,accuracy:a,conditionMet:c}}function Nl(i,e){for(let t=0;t<3;t++)if(i.abilities[t]===e)return t;return null}function kl(i,e,t){const n=ct(i,e);if(n.pendingTelegraph)return{type:"SCRIPT_ABILITY",abilityId:n.pendingTelegraph.abilityId};const r=n.aiProfile??i.aiProfile;if(n.holdsStill||(n.restTurns??0)>0)return{type:"PASS"};if(r==="scripted"){const s=Ou(i,e,n,t);return s||ia(i,e,t)}return r==="tactical"?ia(i,e,t):Fl(i,e,t)}function Fl(i,e,t){const n=Kt(i,e,t),r=[];for(let s=0;s<3;s++)n.canUseAbility[s]&&r.push(s);return r.length>0?{type:"ABILITY",abilityIndex:i.rng.pick(r)}:{type:"PASS"}}function ia(i,e,t){var h,d;const n=ct(i,e),r=ct(i,ai(e)),s=Kt(i,e,t),a=[];for(let u=0;u<3;u++){if(!s.canUseAbility[u])continue;const f=u,g=t.getAbility(n.abilities[f]),_=na(i,n,r,g,t);let m=_.estimatedDamage*(_.accuracy/100);const p=_.estimatedDamage>=r.hp&&_.accuracy>=80;p&&(m+=120+(g.cooldown===0?15:0));for(const y of g.effects)if(y.kind==="setWeather")if(((h=i.weather)==null?void 0:h.id)===y.weatherId)m-=30;else{const x=n.abilities.some(v=>{const w=t.getAbility(v);return w.effects.some(A=>A.kind==="conditionalBonus"&&(A.requires.weather===y.weatherId||y.weatherId==="scorched_earth"&&A.requires.targetStatus==="burning")||y.weatherId==="cleansing_rain"&&w.family==="aquatic")});m+=x?45:22}else if(y.kind==="heal"||y.kind==="hot"){const x=n.hp/n.maxHp;y.kind==="hot"&&Wn(n,y.statusId)?m-=20:x<.45?m+=85:x<.7?m+=25:m-=15}else if(y.kind==="dot")!p&&!Wn(r,y.statusId)&&(m+=28);else if(y.kind==="delayedHit")m+=32;else if(y.kind==="deflect")i.delayedStrikes.some(v=>v.targetSide===e&&v.roundsRemaining===1)?m+=70:n.hp/n.maxHp<.35?m+=30:m+=8;else if(y.kind==="applyStatus")if(!p&&y.statusId==="stunned"){const x=r.isBoss||r.family==="critter"||((d=i.weather)==null?void 0:d.id)==="arcane_winds"||Wn(r,"stun_immune");m+=x?-10:40}else!p&&y.statusId==="howl_amp"&&(m+=Wn(r,"howl_amp")?-25:42);a.push({action:{type:"ABILITY",abilityIndex:f},score:m})}if(s.legalSwapIndices.length>0&&(e!=="enemy"||i.round-i.lastEnemySwapRound>=2)){const u=Gt(i,e),f=Ct(r.family,n.family);for(const g of s.legalSwapIndices){const _=u.units[g];let m=0;s.isStunned&&(m+=50),f==="strong"&&(m+=25);const p=_.abilities.some(x=>{const v=t.getAbility(x);return Ct(v.family,r.family)==="strong"}),y=Ct(r.family,_.family)==="strong";p&&!y&&(m+=35),m+=_.hp/_.maxHp*10,m>55&&a.push({action:{type:"SWAP",targetIndex:g},score:m})}}if(a.length===0)return{type:"PASS"};let l=-1/0;for(const u of a)u.score>l&&(l=u.score);const c=a.filter(u=>Math.abs(u.score-l)<.001);return i.rng.pick(c).action}function Ou(i,e,t,n){const r=t.script;if(!r||r.length===0)return null;const s=Kt(i,e,n),a=Gt(i,e);for(let o=0;o<r.length;o++){const l=r[o];if(!Hu(i,t,l,o))continue;const c=zu(l,t,s,a.units,n);if(c)return l.when.once&&t.firedScriptRules.push(o),c}return null}function Hu(i,e,t,n){var s,a;const{when:r}=t;if(r.once&&e.firedScriptRules.includes(n)||r.turn!==void 0&&i.round!==r.turn)return!1;if(r.turnMod!==void 0){const o=r.remainder??0;if(i.round%r.turnMod!==o)return!1}return!(r.hpBelowPct!==void 0&&e.hp/e.maxHp*100>=r.hpBelowPct||r.weather!==void 0&&((s=i.weather)==null?void 0:s.id)!==r.weather||r.weatherNot!==void 0&&((a=i.weather)==null?void 0:a.id)===r.weatherNot||r.roundsActiveAtLeast!==void 0&&i.round-(e.enteredRound??0)<r.roundsActiveAtLeast)}function zu(i,e,t,n,r){if(i.action.type==="PASS")return{type:"PASS"};if(i.action.type==="TELEGRAPH"){if(t.isStunned)return null;const s=r.core.abilities[i.action.abilityId];return s?{type:"TELEGRAPH",abilityId:i.action.abilityId,label:i.action.label??s.name}:null}if(i.action.type==="SWAP"){const s=i.action.targetIndex;return s!==void 0?t.legalSwapIndices.includes(s)&&Ue(n[s])?{type:"SWAP",targetIndex:s}:null:t.legalSwapIndices.length>0?{type:"SWAP",targetIndex:t.legalSwapIndices[0]}:null}if(i.action.type==="ABILITY"){const s=Nl(e,i.action.abilityId);return s!==null?t.canUseAbility[s]?{type:"ABILITY",abilityIndex:s}:null:!t.isStunned&&r.core.abilities[i.action.abilityId]?{type:"SCRIPT_ABILITY",abilityId:i.action.abilityId}:null}return null}function Bl(i,e,t){const n=_r(i,e);if(n.length===0)throw new Error(`No living reserves available for ${e} forced swap.`);if(n.length===1)return n[0];const r=Gt(i,e),s=ct(i,ai(e));let a=n[0],o=-1/0;for(const l of n){const c=r.units[l];let h=c.hp/c.maxHp*10;c.abilities.some(d=>{const u=t.getAbility(d);return Ct(u.family,s.family)==="strong"})&&(h+=30),Ct(s.family,c.family)==="strong"&&(h-=20),h>o&&(o=h,a=l)}return a}let Ol=0;const Hl=.1;function zl(i,e){const t=i.getEncounter(e.encounterId);if(e.playerSquad.length===0)throw new Error("Cannot start a battle with an empty player squad.");const n=(e.seed??2654435769)>>>0,r=Rl(n),s=i.getLevelCap(),a=e.playerSquad.slice(0,3).map((w,A)=>{const R=i.getUnit(w.unitId),U=mn(w.level,s),E=w.rank??1,M=si(R.baseStats,U,E,R.hpMultiplier??1),P=w.hp!==void 0?Math.max(0,Math.min(M.maxHp,Math.floor(w.hp))):M.maxHp,N=w.loadout&&w.loadout.length===3?[w.loadout[0],w.loadout[1],w.loadout[2]]:[...R.abilities];return{slotId:`player:${A}`,side:"player",teamIndex:A,unitId:R.id,name:R.name,family:R.family,level:U,xp:Math.max(0,Math.floor(w.xp??0)),rank:E,hpMultiplier:R.hpMultiplier??1,baseStats:{...R.baseStats},maxHp:M.maxHp,hp:P,power:M.power,speed:M.speed,abilities:N,cooldowns:[0,0,0],healCooldown:0,statuses:[],isBoss:!1,bossDamageReduction:0,invulnerable:!1,isObjectiveTarget:!1,phases:void 0,triggeredPhaseIds:[],pendingTelegraph:null,firedScriptRules:[],trinketId:w.trinketId??null,usedTrinketEndure:!1,tallyPinBoostRound:0,usedMechanicalRevive:!1,usedUndeadPassive:!1,usedHarvestBornReseeding:!1,gustShellRound:-1,dealtDamageThisRound:!1,actedThisRound:!1,dragonkinBuffPending:!1,dragonkinBuffActive:!1,lastRampAbilityId:null,rampStacks:0,sprite:R.sprite,scale:R.scale}}),o=!!e.weathered;if(o)for(const w of a)w.hp>0&&(w.hp=Math.max(1,w.hp-Math.round(w.maxHp*Hl)));if(a.findIndex(w=>w.hp>0)===-1)for(const w of a)w.hp=1;const c=Math.max(0,a.findIndex(w=>w.hp>0)),h=!!t.isBoss,d=h?t.bossDamageReduction??.5:0,u=Math.max(1,Math.round(a.reduce((w,A)=>w+A.level,0)/a.length)),g=a.length<3?h?.85:.75:1,_=typeof e.startHpPct=="number"&&Number.isFinite(e.startHpPct)?Math.max(.05,Math.min(1,e.startHpPct)):1,m=t.enemies.map((w,A)=>{const R=i.getUnit(w.unitId),U=mn(w.level,s),E=h?Math.max(1,u<U?Math.max(u,U-1):U):Math.min(U,u),M=w.rank,P=si(R.baseStats,E,M,R.hpMultiplier??1),N=Math.max(1,Math.round(P.maxHp*g)),z=Math.max(1,Math.round(N*_)),q=Math.max(1,Math.round(P.power*g));return{slotId:`enemy:${A}`,side:"enemy",teamIndex:A,unitId:R.id,name:R.name,family:R.family,level:E,xp:0,rank:M,hpMultiplier:R.hpMultiplier??1,baseStats:{...R.baseStats},maxHp:N,hp:z,power:q,speed:P.speed,abilities:[...R.abilities],cooldowns:[0,0,0],healCooldown:0,statuses:[],isBoss:h,bossDamageReduction:d,invulnerable:!!(w.invulnerable??R.invulnerable),isObjectiveTarget:!!(w.isObjectiveTarget??R.isObjectiveTarget),holdsStill:!!w.holdsStill,restTurns:w.restTurns??0,enteredRound:0,aiProfile:w.aiProfile,script:w.script,phases:w.phases,triggeredPhaseIds:[],pendingTelegraph:null,firedScriptRules:[],trinketId:null,usedTrinketEndure:!1,tallyPinBoostRound:0,usedMechanicalRevive:!1,usedUndeadPassive:!1,usedHarvestBornReseeding:!1,gustShellRound:-1,dealtDamageThisRound:!1,actedThisRound:!1,dragonkinBuffPending:!1,dragonkinBuffActive:!1,lastRampAbilityId:null,rampStacks:0,sprite:R.sprite,scale:R.scale}}),p=e.startWeather&&i.core.weathers[e.startWeather]?{id:e.startWeather,name:i.getWeatherDisplayName(e.startWeather),roundsRemaining:i.core.weathers[e.startWeather].duration}:null,y=typeof t.objectiveCount=="number"&&t.objectiveCount>0?Math.floor(t.objectiveCount):0,x=y>0&&typeof e.startObjectivesBroken=="number"&&Number.isFinite(e.startObjectivesBroken)?Math.max(0,Math.min(y-1,Math.floor(e.startObjectivesBroken))):0,v={encounterId:t.id,encounterTitle:t.title,arenaId:t.arenaId,aiProfile:t.aiProfile,xpReward:t.xpReward,isBoss:h,bossDamageReduction:d,bearingDuel:!!t.bearingDuel,noRetry:!!t.noRetry,enemyYielded:!1,weathered:o,objectiveCount:y,objectivesBroken:x,objectiveLabel:t.objectiveLabel??"Lines broken",seed:n,rng:r,round:1,phase:"AWAITING_ACTION",winner:null,weather:p,delayedStrikes:[],player:{side:"player",units:a,activeIndex:c},enemy:{side:"enemy",units:m,activeIndex:0},lastEnemySwapRound:-99};for(const w of m)for(const A of w.phases??[])A.objectivesBrokenAtLeast!==void 0&&A.objectivesBrokenAtLeast<=x&&w.triggeredPhaseIds.push(A.id);return v}function Gl(i,e,t,n){if(i.phase!=="AWAITING_ACTION")throw new Error(`Cannot resolve round in phase "${i.phase}".`);const r=[];for(const x of i.player.units)x.dealtDamageThisRound=!1,x.actedThisRound=!1;for(const x of i.enemy.units)x.dealtDamageThisRound=!1,x.actedThisRound=!1;const s=Kt(i,"player",e);let a,o=!1;if(s.autoSkip)a={type:"PASS"},o=!0;else{if(!t)throw new Error("Player action is required when not auto-skipping.");Wl(i,"player",t,e),a=t}const l=Kt(i,"enemy",e);let c,h=!1;l.autoSkip?(c={type:"PASS"},h=!0):n?(Wl(i,"enemy",n,e),c=n):c=kl(i,"enemy",e);const{firstSide:d,speedTie:u}=Gu(i,a,c,e),f=ai(d);r.push({type:"ROUND_START",round:i.round,firstSide:d,speedTie:u});for(const x of[d,f]){const v=ct(i,x);if(Ue(v)&&v.trinketId==="tarnished-tally-pin"&&(i.round===1||i.round===v.tallyPinBoostRound)){const w=e.getTrinket("tarnished-tally-pin");r.push({type:"TRINKET_TRIGGERED",side:x,unitId:v.unitId,unitName:v.name,trinketId:"tarnished-tally-pin",trinketName:(w==null?void 0:w.name)??"Tarnished Tally-Pin",detail:"+2 Speed"})}}const g={player:a,enemy:c},_={player:o,enemy:h},m={player:!1,enemy:!1};for(const x of[d,f]){const v=g[x];v.type==="SWAP"&&(zr(i,x,v.targetIndex,!1,r,e),m[x]=!0,x==="enemy"&&(i.lastEnemySwapRound=i.round))}for(const x of[d,f]){if(m[x])continue;const v=ct(i,x);if(!Ue(v))continue;if(v.actedThisRound=!0,(v.restTurns??0)>0){v.restTurns=(v.restTurns??0)-1,r.push({type:"PASSIVE_TRIGGERED",side:x,unitId:v.unitId,unitName:v.name,passive:"rears_back",detail:"Rears back — loses its turn"});continue}const w=g[x];if(Js(v,e)){if(v.pendingTelegraph){const A=v.pendingTelegraph;v.pendingTelegraph=null,r.push({type:"TELEGRAPH_CANCELLED",side:x,unitId:v.unitId,unitName:v.name,abilityId:A.abilityId,label:A.label,reason:"stunned"})}w.type==="PASS"&&!_[x]?r.push({type:"TURN_PASSED",side:x,unitId:v.unitId,unitName:v.name}):r.push({type:"TURN_SKIPPED",side:x,unitId:v.unitId,unitName:v.name,reason:"stunned"});continue}if(w.type==="PASS"){r.push({type:"TURN_PASSED",side:x,unitId:v.unitId,unitName:v.name});continue}if(w.type==="TELEGRAPH"){v.pendingTelegraph={abilityId:w.abilityId,label:w.label},r.push({type:"TELEGRAPH_STARTED",side:x,unitId:v.unitId,unitName:v.name,abilityId:w.abilityId,label:w.label});continue}if(w.type==="HEAL"){Vu(i,x,e,r);continue}if(w.type==="SCRIPT_ABILITY"){v.pendingTelegraph=null;const A=e.getAbility(w.abilityId);if($l(i,x,A,e,r),Ai(i,e,r))return{events:r,phase:i.phase,winner:i.winner};continue}if(w.type==="ABILITY"&&(Wu(i,x,w.abilityIndex,e,r,w.allyTargetIndex),Ai(i,e,r)))return{events:r,phase:i.phase,winner:i.winner}}if(Yu(i,e,r),Ai(i,e,r))return{events:r,phase:i.phase,winner:i.winner};if(ju(i,d,f,e,r),Ai(i,e,r))return{events:r,phase:i.phase,winner:i.winner};if(Ku(i,d,f,e,r),Ai(i,e,r))return{events:r,phase:i.phase,winner:i.winner};if(Zu(i,d,f,e,r),Ju(i,e,r),Ai(i,e,r))return{events:r,phase:i.phase,winner:i.winner};const p=ct(i,"enemy");if(!Ue(p)){const x=Bl(i,"enemy",e);zr(i,"enemy",x,!0,r)}const y=ct(i,"player");if(!Ue(y)){const x=_r(i,"player");if(x.length===1)zr(i,"player",x[0],!0,r);else if(x.length>1)return i.phase="AWAITING_FORCED_SWAP",r.push({type:"FORCED_SWAP_REQUIRED",side:"player",legalSwapIndices:x}),{events:r,phase:i.phase,winner:i.winner}}return i.round+=1,{events:r,phase:i.phase,winner:i.winner}}function Vl(i,e){if(i.phase!=="AWAITING_FORCED_SWAP")throw new Error(`Cannot submit forced swap in phase "${i.phase}".`);if(!_r(i,"player").includes(e))throw new Error(`Invalid forced swap target index ${e}.`);const n=[];return zr(i,"player",e,!0,n),i.phase="AWAITING_ACTION",i.round+=1,{events:n,phase:i.phase,winner:i.winner}}function Wl(i,e,t,n){const r=Kt(i,e,n);if(t.type==="ABILITY"){if(!r.canUseAbility[t.abilityIndex])throw new Error(`Illegal ABILITY action: slot ${t.abilityIndex} is not usable for ${e}.`);return}if(t.type==="SWAP"){if(!r.legalSwapIndices.includes(t.targetIndex))throw new Error(`Illegal SWAP action: target index ${t.targetIndex} is not a living reserve for ${e}.`);return}if(t.type==="HEAL"){if(!r.canHeal)throw new Error(`Illegal HEAL action: Field Draught is on cooldown or unit is stunned for ${e}.`);return}if(t.type==="TELEGRAPH"||t.type==="SCRIPT_ABILITY"){if(!n.core.abilities[t.abilityId])throw new Error(`Illegal ${t.type}: ability "${t.abilityId}" not found.`);return}if(t.type==="PASS"&&!r.canPass&&!r.autoSkip)throw new Error(`Illegal PASS action for ${e} when abilities are available.`)}function Xl(i,e,t,n){if(t.type==="SWAP")return 100;if(t.type==="HEAL"||t.type==="TELEGRAPH")return 0;if(t.type==="PASS")return-1;if(t.type==="SCRIPT_ABILITY")return n.getAbility(t.abilityId).priority;const r=ct(i,e);return n.getAbility(r.abilities[t.abilityIndex]).priority}function Gu(i,e,t,n){const r=Xl(i,"player",e,n),s=Xl(i,"enemy",t,n);if(r>s)return{firstSide:"player",speedTie:!1};if(s>r)return{firstSide:"enemy",speedTie:!1};const a=wi(ct(i,"player"),i.round,n),o=wi(ct(i,"enemy"),i.round,n);return a>o?{firstSide:"player",speedTie:!1}:o>a?{firstSide:"enemy",speedTie:!1}:{firstSide:i.rng.chance(50)?"player":"enemy",speedTie:!0}}function zr(i,e,t,n,r,s){const a=Gt(i,e),o=a.activeIndex,l=a.units[o];l.lastRampAbilityId=null,l.rampStacks=0,a.activeIndex=t;const c=a.units[t];c.enteredRound=i.round,c.tallyPinBoostRound=i.round+1,n||(c.actedThisRound=!0),r.push({type:"UNIT_SWAPPED",side:e,fromIndex:o,toIndex:t,unitId:c.unitId,unitName:c.name,forced:n}),!n&&s&&nn(c,s,r,{id:"braced",duration:1})}function Vu(i,e,t,n){const r=ct(i,e),s=t.core.abilities.field_draught,a=(s==null?void 0:s.cooldown)??3;r.healCooldown=a+1,r.lastRampAbilityId=null,r.rampStacks=0,n.push({type:"ABILITY_USED",side:e,unitId:r.unitId,unitName:r.name,abilityId:(s==null?void 0:s.id)??"field_draught",abilityName:(s==null?void 0:s.name)??"Field Draught",family:(s==null?void 0:s.family)??r.family,style:(s==null?void 0:s.style)??"buff"});const o=js(r,t);if(br(i,r,o,"ability",t,n,{abilityId:(s==null?void 0:s.id)??"field_draught",healer:r}),r.trinketId==="cloister-ash-beads"){const l=ra(r,1,t,n),c=t.getTrinket("cloister-ash-beads");n.push({type:"TRINKET_TRIGGERED",side:e,unitId:r.unitId,unitName:r.name,trinketId:"cloister-ash-beads",trinketName:(c==null?void 0:c.name)??"Cloister Ash-Beads",detail:l>0?"+25% heal & cleansed 1 debuff":"+25% heal"})}}function ra(i,e,t,n){let r=0;const s=[];for(const a of i.statuses){const o=t.core.statuses[a.id];((o==null?void 0:o.kind)==="debuff"||(o==null?void 0:o.kind)==="dot")&&r<e?(r+=1,n.push({type:"STATUS_EXPIRED",side:i.side,unitId:i.unitId,unitName:i.name,statusId:a.id,statusName:(o==null?void 0:o.name)??a.id})):s.push(a)}return i.statuses=s,r}function Wu(i,e,t,n,r,s){const a=ct(i,e),o=n.getAbility(a.abilities[t]);o.cooldown>0&&(a.cooldowns[t]=o.cooldown+1),$l(i,e,o,n,r,s)}function $l(i,e,t,n,r,s){var d;const a=ct(i,e),o=ai(e),l=ct(i,o),c=t.effects.some(u=>u.kind==="ramp");if((!c||a.lastRampAbilityId!==t.id)&&(a.lastRampAbilityId=c?t.id:null,a.rampStacks=0),r.push({type:"ABILITY_USED",side:e,unitId:a.unitId,unitName:a.name,abilityId:t.id,abilityName:t.name,family:t.family,style:t.style}),Dl(t)&&Ue(l)){if(ql(l,n)){r.push({type:"ATTACK_MISSED",attackerSide:e,attackerId:a.unitId,targetSide:o,targetId:l.unitId,abilityId:t.id,reason:"deflected"});return}const u=ea(i,a,t,n,l);if(!i.rng.chance(u)){r.push({type:"ATTACK_MISSED",attackerSide:e,attackerId:a.unitId,targetSide:o,targetId:l.unitId,abilityId:t.id,reason:"accuracy"});return}}for(const u of t.effects)if(u.kind==="damage"){if(!Ue(l))continue;Gr(i,a,l,t,u.base,n,r)}else if(u.kind==="multiHit"){if(!Ue(l))continue;const f=i.rng.int(u.minHits,u.maxHits);for(let g=1;g<=f&&Ue(l);g++)Gr(i,a,l,t,u.base,n,r,{hitIndex:g,totalHits:f})}else if(u.kind==="ramp"){if(!Ue(l))continue;const f=Math.min(u.maxStacks-1,a.rampStacks),g=u.base+f*u.stepBase;a.rampStacks=Math.min(u.maxStacks,a.rampStacks+1),Gr(i,a,l,t,g,n,r)}else if(u.kind==="conditionalBonus"){if(!Ue(l))continue;const f=!u.requires.weather||((d=i.weather)==null?void 0:d.id)===u.requires.weather,g=!u.requires.targetStatus||Qs(i,l,u.requires.targetStatus,n),_=ta(a,u.requires.selfHpBelowPct),m=!u.requires.targetHasBuff||l.statuses.some(x=>{var v;return((v=n.core.statuses[x.id])==null?void 0:v.kind)==="buff"}),p=!u.requires.targetSlower||wi(l,i.round,n)<wi(a,i.round,n),y=f&&g&&_&&m&&p?u.base+u.bonusBase:u.base;Gr(i,a,l,t,y,n,r)}else if(u.kind==="heal"){const f=Gt(i,e),g=t.targetAlly&&s!==void 0?f.units[s]:void 0,_=g&&Ue(g)?g:a,m=u.healPct!==void 0?Math.max(1,Math.round(_.maxHp*u.healPct)):u.base*(1+a.power/20);br(i,_,m,"ability",n,r,{abilityId:t.id,healer:a})}else if(u.kind==="cleanse"){const f=Gt(i,e),g=t.targetAlly&&s!==void 0?f.units[s]:void 0,_=g&&Ue(g)?g:a;ra(_,u.count,n,r)}else if(u.kind==="dot"){if(!Ue(l))continue;let f=u.duration;if(i.weather){const g=n.core.weathers[i.weather.id];g!=null&&g.shortenHostileDotsBy&&(f=Math.max(1,f-g.shortenHostileDotsBy))}nn(l,n,r,{id:u.statusId,duration:f,base:u.base,family:t.family,sourcePower:a.power,sourceUnitId:a.unitId})}else if(u.kind==="hot"){const f=Gt(i,e),g=t.targetAlly&&s!==void 0?f.units[s]:void 0,_=g&&Ue(g)?g:a;if(u.hitsAllAllies){for(const m of f.units)Ue(m)&&nn(m,n,r,{id:u.statusId,duration:u.duration,base:u.base,healPct:u.healPct,sourcePower:a.power,sourceUnitId:a.unitId});continue}nn(_,n,r,{id:u.statusId,duration:u.duration,base:u.base,healPct:u.healPct,sourcePower:a.power,sourceUnitId:a.unitId})}else if(u.kind==="deflect")nn(a,n,r,{id:"deflecting",duration:1});else if(u.kind==="setWeather"){const f=n.getWeatherDisplayName(u.weatherId);i.weather={id:u.weatherId,name:f,roundsRemaining:u.duration},r.push({type:"WEATHER_CHANGED",weatherId:u.weatherId,weatherName:f,duration:u.duration,sourceSide:e})}else if(u.kind==="delayedHit")Ol+=1,i.delayedStrikes.push({id:`delayed:${i.round}:${Ol}`,abilityId:t.id,abilityName:t.name,family:t.family,base:u.base,sourcePower:a.power,sourceSide:e,sourceUnitId:a.unitId,targetSide:o,roundsRemaining:u.delayRounds}),r.push({type:"DELAYED_STRIKE_QUEUED",sourceSide:e,targetSide:o,abilityId:t.id,abilityName:t.name,roundsRemaining:u.delayRounds});else if(u.kind==="applyStatus"){if(u.target==="enemy"&&u.hitsAllEnemies){const g=Gt(i,o);for(const _ of g.units)Ue(_)&&Wr(i,_,u.statusId,u.duration,n,r);continue}if(u.target==="self"&&u.hitsAllAllies){for(const g of Gt(i,e).units)Ue(g)&&Wr(i,g,u.statusId,u.duration,n,r);continue}const f=u.target==="self"?a:l;if(!Ue(f))continue;Wr(i,f,u.statusId,u.duration,n,r)}else if(u.kind==="extendStatus"){const f=u.target==="self"?a:l;if(!Ue(f))continue;const g=f.statuses.find(_=>_.id===u.statusId);g&&(g.duration+=u.by)}else if(u.kind==="dispel"){if(!Ue(l))continue;let f=0;const g=[];for(const _ of l.statuses){const m=n.core.statuses[_.id];(m==null?void 0:m.kind)==="buff"&&f<u.count?(f+=1,r.push({type:"STATUS_EXPIRED",side:l.side,unitId:l.unitId,unitName:l.name,statusId:_.id,statusName:(m==null?void 0:m.name)??_.id})):g.push(_)}l.statuses=g}}function Gr(i,e,t,n,r,s,a,o){var d;const l=Ks({state:i,attacker:e,defender:t,family:n.family,base:r,pack:s});if(l.beastEnrageTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"beast_enrage",detail:"+25% damage below 50% HP"}),l.dragonkinExecTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"dragonkin_execution",detail:"+50% execution damage"}),l.woundSpringTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"brass_automaton_wound_spring",detail:"+25% damage below 50% HP"}),l.chimeWoundTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"court_clockwork_chime_wound",detail:"+20% damage below 50% HP"}),l.brittleShellAttackTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"glass_frozen_brittle_shell",detail:"+15% damage while cracked below 50% HP"}),l.borrowedNameTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"unnamed_echo_borrowed_name",detail:"+20% damage vs. a debuffed target"}),l.markedBonusTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"marked_prey",detail:"+15% damage vs. a Marked target"}),l.dragonsSignTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"dragons_sign",detail:"+20% damage from the rallying roar"}),l.archiveLensTriggered){const u=s.getTrinket("archive-reading-lens");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"archive-reading-lens",trinketName:(u==null?void 0:u.name)??"Archive Reading-Lens",detail:"+20% vs debuffed target"})}if(l.sluiceClapperTriggered){const u=s.getTrinket("sluice-bell-clapper");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"sluice-bell-clapper",trinketName:(u==null?void 0:u.name)??"Sluice-Bell Clapper",detail:"+15% in active weather"})}if(l.wyrmScaleTriggered){const u=s.getTrinket("silt-wyrm-scale");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"silt-wyrm-scale",trinketName:(u==null?void 0:u.name)??"Silt-Wyrm Scale",detail:"+15% vs Boss/Dragon/Undead"})}if(l.chalkMarkTriggered){const u=s.getTrinket("tallymans-chalk-mark");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"tallymans-chalk-mark",trinketName:(u==null?void 0:u.name)??"Tallyman's Chalk-Mark",detail:"+10% vs debuffed target"})}if(l.titheScaleCoinTriggered){const u=s.getTrinket("tithe-scale-coin");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"tithe-scale-coin",trinketName:(u==null?void 0:u.name)??"Tithe-Scale Coin",detail:"+20% vs Marked/Snared target"})}if(l.poachersTwineTriggered){const u=s.getTrinket("poachers-twine");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"poachers-twine",trinketName:(u==null?void 0:u.name)??"Poacher's Twine",detail:"+20% vs a wounded target"})}if(l.solsticeBellCharmTriggered){const u=s.getTrinket("solstice-bell-charm");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"solstice-bell-charm",trinketName:(u==null?void 0:u.name)??"Solstice Bell-Charm",detail:"+15% vs Court-Clockwork/Glass-Frozen/Unnamed Echo"})}const c=t.hp/t.maxHp;if(Vr(i,{sourceSide:e.side,sourceId:e.unitId,target:t,rawAmount:l.rawAmount,effectiveness:l.effectiveness,sourceKind:"ability",abilityId:n.id,hitIndex:o==null?void 0:o.hitIndex,totalHits:o==null?void 0:o.totalHits,pack:s,events:a})>0){if(e.dealtDamageThisRound=!0,e.family==="drag_wrought"&&Ue(t)){const u=((d=i.weather)==null?void 0:d.id)==="drag_tide"?2:1;Wr(i,t,"rooted",u,s,a)&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"drag_wrought_undertow",detail:"Undertow: target rooted"})}e.family==="dragonkin"&&c>=.5&&t.hp/t.maxHp<.5&&(e.dragonkinBuffPending=!0)}}function Vr(i,e){const{target:t,pack:n,events:r}=e;if(t.invulnerable)return r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"invulnerable",detail:"Unmoved — cannot be harmed"}),0;let s=e.rawAmount;e.sourceKind==="ability"&&Xu(i,t,n)&&t.gustShellRound!==i.round&&(t.gustShellRound=i.round,s*=.5,r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"wind_born_gust_shell",detail:"Gust-Shell: first hit this round halved"}));const a=Zs({state:i,defender:t,rawAmount:s,effectiveness:e.effectiveness,sourceKind:e.sourceKind});if(a.aquaticPurityTriggered&&r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"aquatic_purity",detail:"-50% DoT damage"}),a.cappedByMagic&&r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"magic_spellshield",detail:`Damage capped at ${a.magicCapAmount} (35% Max HP)`}),a.urnBandTriggered){const l=n.getTrinket("urn-keepers-band");r.push({type:"TRINKET_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,trinketId:"urn-keepers-band",trinketName:(l==null?void 0:l.name)??"Urn-Keeper's Band",detail:"-20% dmg below 50% HP"})}const o=a.amount;return Wn(t,"undead_immortal")?t.hp=Math.max(1,t.hp-o):t.hp=Math.max(0,t.hp-o),r.push({type:"DAMAGE",sourceSide:e.sourceSide,sourceId:e.sourceId,targetSide:t.side,targetId:t.unitId,targetName:t.name,amount:o,effectiveness:e.effectiveness,sourceKind:e.sourceKind,abilityId:e.abilityId,statusId:e.statusId,hitIndex:e.hitIndex,totalHits:e.totalHits,cappedByMagic:a.cappedByMagic||void 0,reducedByBoss:a.reducedByBoss||void 0,reducedBySandstorm:a.reducedBySandstorm||void 0,amplifiedByHowl:a.amplifiedByHowl||void 0,targetHpAfter:t.hp,targetMaxHp:t.maxHp}),t.hp<=0?qu(i,t,n,r):($u(t,n,r),Kl(i,t,n,r)),o}function Xu(i,e,t){var s;const n=e.statuses.map(a=>t.core.statuses[a.id]);return!(!(e.family==="wind_born"||n.some(a=>a==null?void 0:a.gustShell))||n.some(a=>a==null?void 0:a.stripsGustShell)||((s=i.weather)==null?void 0:s.id)==="becalm"&&!n.some(a=>a==null?void 0:a.ignoresWeatherHealing))}function ql(i,e){return i.statuses.some(t=>{var n;return(n=e.core.statuses[t.id])==null?void 0:n.avoidsAllAttacks})}const Yl=2,jl=4;function $u(i,e,t){i.family!=="hollowed_year"||i.isObjectiveTarget||i.usedBorrowedTime||!Ue(i)||i.hp>=i.maxHp*.5||(i.usedBorrowedTime=!0,t.push({type:"PASSIVE_TRIGGERED",side:i.side,unitId:i.unitId,unitName:i.name,passive:"hollowed_year_borrowed_time",detail:"Slips out of the present, then returns faster"}),nn(i,e,t,{id:"borrowed_time_slip",duration:Yl}),nn(i,e,t,{id:"borrowed_haste",duration:jl}))}function Kl(i,e,t,n){var s;if(!e.phases||e.phases.length===0||!Ue(e))return;const r=e.hp/e.maxHp*100;for(const a of e.phases)if(!e.triggeredPhaseIds.includes(a.id)){if(a.objectivesBrokenAtLeast!==void 0){if(i.objectivesBroken<a.objectivesBrokenAtLeast)continue}else if(r>a.hpBelowPct)continue;if(e.triggeredPhaseIds.push(a.id),n.push({type:"PHASE_CHANGED",side:e.side,unitId:e.unitId,unitName:e.name,phaseId:a.id,banner:a.banner,phaseBackdrop:a.backdrop,phaseSprite:a.sprite}),a.purgeDebuffs&&ra(e,99,t,n),a.ensureWeather&&((s=i.weather)==null?void 0:s.id)!==a.ensureWeather){const o=t.core.weathers[a.ensureWeather];if(o){const l=t.getWeatherDisplayName(a.ensureWeather);i.weather={id:a.ensureWeather,name:l,roundsRemaining:o.duration},n.push({type:"WEATHER_CHANGED",weatherId:a.ensureWeather,weatherName:l,duration:o.duration,sourceSide:e.side})}}a.script&&(e.script=a.script,e.firedScriptRules=[]),a.yieldsBattle&&e.side==="enemy"&&(i.enemyYielded=!0)}}function qu(i,e,t,n){if(e.family==="mechanical"&&!e.usedMechanicalRevive){e.usedMechanicalRevive=!0;const r=Math.max(1,Math.round(e.maxHp*.2));e.hp=r,n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"mechanical_failsafe",detail:`Revived with ${r} HP (20% Max HP)`}),n.push({type:"HEAL",side:e.side,unitId:e.unitId,unitName:e.name,amount:r,sourceKind:"passive",hpAfter:e.hp,maxHp:e.maxHp});return}if(e.family==="undead"&&!e.usedUndeadPassive){e.usedUndeadPassive=!0,e.hp=1;const r=i.round+1;nn(e,t,n,{id:"undead_immortal",duration:2,expiresAfterRound:r}),n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"undead_damned",detail:"Returns to unlife for 1 bonus round"});return}if(e.family==="harvest_born"&&!e.usedHarvestBornReseeding){e.usedHarvestBornReseeding=!0,e.hp=1,n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"harvest_born_reseeding",detail:"Reseeds and endures at 1 HP"});return}if(e.trinketId==="breakwater-rivet"&&!e.usedTrinketEndure){e.usedTrinketEndure=!0,e.hp=1;const r=t.getTrinket("breakwater-rivet");n.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"breakwater-rivet",trinketName:(r==null?void 0:r.name)??"Breakwater Rivet",detail:"Endured lethal hit at 1 HP!"});return}if(e.side==="enemy"&&e.isObjectiveTarget&&i.objectiveCount>0){i.objectivesBroken=Math.min(i.objectiveCount,i.objectivesBroken+1),n.push({type:"OBJECTIVE_PROGRESS",broken:i.objectivesBroken,total:i.objectiveCount,unitId:e.unitId,unitName:e.name,label:i.objectiveLabel});for(const r of i.enemy.units)Kl(i,r,t,n);if(i.objectivesBroken<i.objectiveCount){e.hp=e.maxHp,e.statuses=[],e.cooldowns=[0,0,0],e.pendingTelegraph=null;const r=i.enemy.units.findIndex((a,o)=>o!==e.teamIndex&&Ue(a)&&a.invulnerable),s=r!==-1?r:i.enemy.units.findIndex((a,o)=>o!==e.teamIndex&&Ue(a));if(s!==-1&&i.enemy.activeIndex===e.teamIndex){const a=i.enemy.units[s];i.enemy.activeIndex=s,a.enteredRound=i.round,e.holdsStill&&(a.restTurns=e.actedThisRound?1:2,a.pendingTelegraph=null),n.push({type:"UNIT_SWAPPED",side:"enemy",fromIndex:e.teamIndex,toIndex:s,unitId:a.unitId,unitName:a.name,forced:!0})}return}}e.pendingTelegraph=null,e.statuses=[],n.push({type:"UNIT_KO",side:e.side,unitId:e.unitId,unitName:e.name,reason:"damage"})}function br(i,e,t,n,r,s,a){if(!Ue(e)||e.statuses.some(f=>{var g;return(g=r.core.statuses[f.id])==null?void 0:g.blocksHealing}))return;let o=t;const l=e.trinketId==="cloister-ash-beads",c=!!(a!=null&&a.healer&&a.healer!==e&&a.healer.trinketId==="cloister-ash-beads");(l||c)&&(o*=1.25);const h=e.statuses.some(f=>{const g=r.core.statuses[f.id];return(g==null?void 0:g.ignoresWeather)||(g==null?void 0:g.ignoresWeatherHealing)});if(i.weather&&e.family!=="elemental"&&!h){const f=r.core.weathers[i.weather.id];f!=null&&f.healingMod&&(o*=1+f.healingMod)}const d=Math.max(0,Math.round(o)),u=Math.min(e.maxHp-e.hp,d);e.hp=Math.min(e.maxHp,e.hp+d),s.push({type:"HEAL",side:e.side,unitId:e.unitId,unitName:e.name,amount:u,sourceKind:n,abilityId:a==null?void 0:a.abilityId,statusId:a==null?void 0:a.statusId,hpAfter:e.hp,maxHp:e.maxHp})}function Wr(i,e,t,n,r,s){var o;if(t==="stunned"){if(e.isBoss&&!e.invulnerable)return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"boss"}),!1;if(e.family==="critter")return s.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"critter_elusive",detail:"Immune to Stun"}),s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"critter"}),!1;if(i.weather){const c=r.core.weathers[i.weather.id];if(c!=null&&c.preventStunAndRoot)return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"weather"}),!1}if(e.trinketId==="rail-knot-charm"&&!e.usedTrinketEndure)return e.usedTrinketEndure=!0,s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"stun_immune"}),!1;if(Wn(e,"stun_immune"))return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"stun_immune"}),!1;const l=e.actedThisRound?n+1:n;return nn(e,r,s,{id:t,duration:l}),!0}const a=r.core.statuses[t];if(a!=null&&a.blocksHealing&&(e.unitId==="ashmere:surveyor"||e.statuses.some(l=>{var c;return(c=r.core.statuses[l.id])==null?void 0:c.wardsSeal})))return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"seal_bearer"}),!1;if(a!=null&&a.roots&&(e.family==="critter"||e.trinketId==="wrights-chalk"||!!(i.weather&&((o=r.core.weathers[i.weather.id])!=null&&o.preventStunAndRoot))||e.statuses.some(c=>{var h;return(h=r.core.statuses[c.id])==null?void 0:h.immuneToRoot})))return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"root_immune"}),!1;if(nn(e,r,s,{id:t,duration:n}),a!=null&&a.immuneToRoot){const l=[];for(const c of e.statuses){const h=r.core.statuses[c.id];h!=null&&h.roots?s.push({type:"STATUS_EXPIRED",side:e.side,unitId:e.unitId,unitName:e.name,statusId:c.id,statusName:h.name??c.id}):l.push(c)}e.statuses=l}return!0}function nn(i,e,t,n){const r=i.statuses.find(a=>a.id===n.id);r?(r.duration=n.duration,n.base!==void 0&&(r.base=n.base),n.healPct!==void 0&&(r.healPct=n.healPct),n.family!==void 0&&(r.family=n.family),n.sourcePower!==void 0&&(r.sourcePower=n.sourcePower),n.sourceUnitId!==void 0&&(r.sourceUnitId=n.sourceUnitId),n.expiresAfterRound!==void 0&&(r.expiresAfterRound=n.expiresAfterRound)):i.statuses.push({...n});const s=e.core.statuses[n.id];t.push({type:"STATUS_APPLIED",side:i.side,unitId:i.unitId,unitName:i.name,statusId:n.id,statusName:(s==null?void 0:s.name)??n.id,duration:n.duration})}function Yu(i,e,t){var r;const n=[];for(const s of i.delayedStrikes){if(s.roundsRemaining-=1,s.roundsRemaining>0){n.push(s);continue}const a=ct(i,s.targetSide);if(!Ue(a))continue;if(ql(a,e)){t.push({type:"ATTACK_MISSED",attackerSide:s.sourceSide,attackerId:s.sourceUnitId,targetSide:s.targetSide,targetId:a.unitId,abilityId:s.abilityId,reason:"deflected"});continue}const o=Ct(s.family,a.family),l=mr(s.family,a.family);let c=s.base*(1+s.sourcePower/20)*l;if(i.weather){const h=e.core.weathers[i.weather.id],d=(r=h==null?void 0:h.familyDamageBonus)==null?void 0:r[s.family];d&&(c*=1+d)}Vr(i,{sourceSide:s.sourceSide,sourceId:s.sourceUnitId,target:a,rawAmount:c,effectiveness:o,sourceKind:"delayed",abilityId:s.abilityId,pack:e,events:t})}i.delayedStrikes=n}function ju(i,e,t,n,r){for(const s of[e,t]){const a=ct(i,s);if(!Ue(a))continue;const o=[...a.statuses];for(const c of o){if(!Ue(a))break;const h=n.core.statuses[c.id];if(h){if(h.kind==="dot"&&c.base!==void 0){const d=c.family??"elemental",u=Ct(d,a.family),f=mr(d,a.family),g=c.base*(1+(c.sourcePower??0)/20)*f;Vr(i,{sourceSide:ai(s),sourceId:c.sourceUnitId??"dot",target:a,rawAmount:g,effectiveness:u,sourceKind:"dot",statusId:c.id,pack:n,events:r})}else if(h.kind==="hot"&&(c.healPct!==void 0||c.base!==void 0)){const d=c.healPct!==void 0?Math.max(1,Math.round(a.maxHp*c.healPct)):(c.base??0)*(1+(c.sourcePower??0)/20);br(i,a,d,"hot",n,r,{statusId:c.id})}}}const l=Gt(i,s);for(let c=0;c<l.units.length;c++){if(c===l.activeIndex)continue;const h=l.units[c];if(Ue(h))for(const d of[...h.statuses]){const u=n.core.statuses[d.id];if(!u||u.kind!=="hot"||d.healPct===void 0&&d.base===void 0)continue;const f=d.healPct!==void 0?Math.max(1,Math.round(h.maxHp*d.healPct)):(d.base??0)*(1+(d.sourcePower??0)/20);br(i,h,f,"hot",n,r,{statusId:d.id})}}}}function Ku(i,e,t,n,r){if(!i.weather)return;const s=n.core.weathers[i.weather.id];if(s!=null&&s.endOfRoundDamage)for(const a of[e,t]){const o=ct(i,a);if(!Ue(o))continue;if(o.family==="elemental"){r.push({type:"PASSIVE_TRIGGERED",side:o.side,unitId:o.unitId,unitName:o.name,passive:"elemental_weatherproof",detail:`Ignored ${i.weather.name} damage`});continue}const l=s.endOfRoundDamage.family,c=Ct(l,o.family),h=mr(l,o.family),d=s.endOfRoundDamage.base*(1+o.level*.25)*h;Vr(i,{sourceSide:ai(a),sourceId:`weather:${i.weather.id}`,target:o,rawAmount:d,effectiveness:c,sourceKind:"weather",pack:n,events:r})}i.weather.roundsRemaining-=1,i.weather.roundsRemaining<=0&&(r.push({type:"WEATHER_EXPIRED",weatherId:i.weather.id,weatherName:i.weather.name}),i.weather=null)}function Zu(i,e,t,n,r){for(const s of[e,t]){const a=ct(i,s);if(Ue(a)&&a.family==="humanoid"&&a.dealtDamageThisRound){const o=Math.max(1,Math.round(a.maxHp*.04));r.push({type:"PASSIVE_TRIGGERED",side:a.side,unitId:a.unitId,unitName:a.name,passive:"humanoid_recovery",detail:"Recovered 4% Max HP after attacking"}),br(i,a,o,"passive",n,r)}}}function Ju(i,e,t){const n=[...i.player.units,...i.enemy.units];for(const r of n){for(let l=0;l<3;l++)r.cooldowns[l]>0&&(r.cooldowns[l]=Math.max(0,r.cooldowns[l]-1));if(r.healCooldown>0&&(r.healCooldown=Math.max(0,r.healCooldown-1)),r.dragonkinBuffActive=r.dragonkinBuffPending,r.dragonkinBuffPending=!1,!Ue(r))continue;let s=!1,a=!1;const o=[];for(const l of r.statuses){if(l.id==="undead_immortal"){if(l.expiresAfterRound!==void 0&&i.round>=l.expiresAfterRound){a=!0;const c=e.core.statuses[l.id];t.push({type:"STATUS_EXPIRED",side:r.side,unitId:r.unitId,unitName:r.name,statusId:l.id,statusName:(c==null?void 0:c.name)??l.id});continue}o.push(l);continue}if(l.duration-=1,l.duration<=0){const c=e.core.statuses[l.id];t.push({type:"STATUS_EXPIRED",side:r.side,unitId:r.unitId,unitName:r.name,statusId:l.id,statusName:(c==null?void 0:c.name)??l.id}),l.id==="stunned"&&(s=!0)}else o.push(l)}r.statuses=o,s&&!a&&nn(r,e,t,{id:"stun_immune",duration:2}),a&&(r.hp=0,r.statuses=[],t.push({type:"UNIT_KO",side:r.side,unitId:r.unitId,unitName:r.name,reason:"undead_expired"}))}}function Ai(i,e,t){const n=i.player.units.some(Ue),s=!(i.objectiveCount>0&&i.objectivesBroken>=i.objectiveCount)&&!i.enemyYielded&&i.enemy.units.some(Ue);if(n&&s)return!1;const a=n?"player":"enemy";i.phase="FINISHED",i.winner=a;const o=e.getLevelCap(),l=a==="player"?il(i.player.units.map(c=>({unitId:c.unitId,baseStats:c.baseStats,level:c.level,xp:c.xp,rank:c.rank,hpMultiplier:c.hpMultiplier})),i.xpReward,o).map(c=>{const h=e.book.units[c.unitId];if(h!=null&&h.abilityPool&&c.newLevel>c.oldLevel){const d=h.abilityPool.filter(u=>u.unlockLevel>c.oldLevel&&u.unlockLevel<=c.newLevel).map(u=>u.id);if(d.length>0)return{...c,unlockedAbilityIds:d}}return c}):[];return t.push({type:"BATTLE_END",winner:a,round:i.round,xpResults:l}),!0}const sa="ab-hud-styles",Zl=`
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
  /* The page caps canvases at 100%, which would slide this off the painting. */
  max-width: none;
  max-height: none;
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
`;function Jl(){if(typeof document>"u"||document.getElementById(sa))return;const i=document.createElement("style");i.id=sa,i.textContent=Zl,document.head.appendChild(i)}const Tn=gr;function Ql(i,e,t=!1){const n=ct(i,"player"),r=ct(i,"enemy"),s=Kt(i,"player",e);return[0,1,2].map(o=>{const l=n.abilities[o],c=e.getAbility(l),h=na(i,n,r,c,e),d=n.cooldowns[o]??0,f=Hr(c)?h.effectiveness:"neutral",g=t||i.phase!=="AWAITING_ACTION"||!s.canUseAbility[o];return{slot:o,hotkey:String(o+1),ability:c,familyName:e.getFamilyDisplayName(c.family),effectiveness:f,accuracy:h.accuracy,cooldown:d,estimatedDamage:h.estimatedDamage,conditionMet:h.conditionMet,disabled:g,stunned:s.isStunned}})}function Qu(i,e,t=!1){const n=ct(i,"player"),r=Kt(i,"player",e),s=e.core.abilities.field_draught,a=s==null?void 0:s.effects.find(l=>l.kind==="heal"),o=Math.round(((a==null?void 0:a.healPct)??.35)*100);return{healAmount:js(n,e),healPctLabel:o,cooldown:n.healCooldown,stunned:r.isStunned,disabled:t||i.phase!=="AWAITING_ACTION"||!r.canHeal}}function ec(i,e){return e.targetAlly?i.player.units.filter(Ue).length>1:!1}function tc(i,e,t,n=3){const r=Math.max(1,Math.min(n,i.length)),s=c=>!t||c.hp>0,a=new Map;for(const c of i)a.set(c.unitId,c);const o=[],l=new Set;for(const c of e){if(o.length>=r)break;if(l.has(c))continue;const h=a.get(c);h&&s(h)&&(o.push(c),l.add(c))}if(o.length===0)for(const c of i){if(o.length>=r)break;!l.has(c.unitId)&&s(c)&&(o.push(c.unitId),l.add(c.unitId))}return o}function nc(i,e,t,n={}){const r=`Rd ${e} · `;switch(i.type){case"ROUND_START":return{round:i.round,text:`— Round ${i.round} (${i.firstSide==="player"?"Your":"Enemy"} initiative${i.speedTie?", tie-break":""}) —`,tone:"system"};case"ABILITY_USED":return{round:e,text:`${r}${i.unitName} uses ${i.abilityName}`,tone:"neutral"};case"DAMAGE":{const s=i.effectiveness==="strong"?" (Strong ▲)":i.effectiveness==="weak"?" (Weak ▼)":"",a=i.totalHits&&i.totalHits>1?` [${i.hitIndex??1}/${i.totalHits}]`:"",o=[];i.amplifiedByHowl&&o.push("2× Amp"),i.cappedByMagic&&o.push("Magic Cap"),i.reducedByBoss&&o.push("Boss DR"),i.reducedBySandstorm&&o.push("Squall DR");const l=o.length>0?` · ${o.join(", ")}`:"",c=i.sourceKind==="dot"?"DoT":i.sourceKind==="weather"?"Weather":i.sourceKind==="delayed"?"Delayed strike":"",h=c?`${c} → `:"→ ",d=n.bearingDuel&&i.targetSide==="enemy"?`loses ${i.amount} Bearing`:`takes ${i.amount} dmg`;return{round:e,text:`${r}${h}${i.targetName} ${d}${a}${s}${l}`,tone:i.effectiveness==="strong"?"strong":i.effectiveness==="weak"?"weak":"damage"}}case"HEAL":return{round:e,text:`${r}${i.unitName} restores +${i.amount} HP`,tone:"heal"};case"ATTACK_MISSED":return{round:e,text:i.reason==="deflected"?`${r}Attack deflected!`:`${r}Attack missed!`,tone:"neutral"};case"STATUS_APPLIED":return{round:e,text:`${r}${i.unitName} afflicted with ${i.statusName} (${i.duration} rd${i.duration===1?"":"s"})`,tone:"status"};case"STATUS_EXPIRED":return{round:e,text:`${r}${i.statusName} fades from ${i.unitName}`,tone:"neutral"};case"STATUS_IMMUNE":return{round:e,text:`${r}${i.unitName} resists ${i.statusId} (${i.reason})`,tone:"status"};case"WEATHER_CHANGED":{const s=t.getWeatherDisplayName(i.weatherId)||i.weatherName;return{round:e,text:`${r}Weather shifts to ${s} (${i.duration} rds)`,tone:"weather"}}case"WEATHER_EXPIRED":{const s=t.getWeatherDisplayName(i.weatherId)||i.weatherName;return{round:e,text:`${r}${s} clears`,tone:"weather"}}case"DELAYED_STRIKE_QUEUED":return{round:e,text:`${r}${i.abilityName} looms (${i.roundsRemaining} rd${i.roundsRemaining===1?"":"s"})`,tone:"status"};case"PASSIVE_TRIGGERED":return{round:e,text:`${r}${i.unitName} triggers ${qs(i.passive)}${i.detail?` (${i.detail})`:""}`,tone:"status"};case"TRINKET_TRIGGERED":return{round:e,text:`${r}${i.trinketName} (${i.unitName}) — ${i.detail}`,tone:"status"};case"PHASE_CHANGED":return{round:e,text:`— ${i.banner} —`,tone:"ko"};case"TELEGRAPH_STARTED":return{round:e,text:`${r}⚠ ${i.unitName} charges ${i.label}!`,tone:"ko"};case"TELEGRAPH_CANCELLED":return{round:e,text:`${r}${i.unitName}'s ${i.label} interrupted (${i.reason})!`,tone:"status"};case"UNIT_SWAPPED":return{round:e,text:`${r}${i.side==="player"?"You send":"Foe sends"} in ${i.unitName}${i.forced?" (forced)":""}`,tone:"neutral"};case"TURN_PASSED":return{round:e,text:`${r}${i.unitName} passes the turn`,tone:"neutral"};case"TURN_SKIPPED":return{round:e,text:`${r}${i.unitName} is stunned and skips turn`,tone:"status"};case"UNIT_KO":return n.bearingDuel&&i.side==="enemy"?{round:e,text:`${r}${i.unitName} lowers their blade and yields.`,tone:"system"}:{round:e,text:`${r}${i.unitName} falls!`,tone:"ko"};case"OBJECTIVE_PROGRESS":return{round:e,text:`${r}${i.unitName} shattered! (${i.label}: ${i.broken} / ${i.total})`,tone:"system"};case"BATTLE_END":return{round:i.round,text:i.winner==="player"?"— Victory! —":"— Defeat —",tone:"system"};case"FORCED_SWAP_REQUIRED":return null}}function ic(i,e,t,n={}){const r=[];let s=e;for(let a=0;a<i.length;a++){const o=i[a];o.type==="ROUND_START"&&(s=o.round);const l=i[a+1];if(o.type==="ABILITY_USED"&&l&&l.type==="DAMAGE"&&l.sourceKind==="ability"&&(!l.totalHits||l.totalHits<=1)){const h=l.effectiveness==="strong"?" (Strong ▲)":l.effectiveness==="weak"?" (Weak ▼)":"",d=n.bearingDuel&&l.targetSide==="enemy"?"Bearing":"dmg";r.push({round:s,text:`Rd ${s} · ${o.unitName} uses ${o.abilityName} → ${l.amount} ${d}${h}`,tone:l.effectiveness==="strong"?"strong":l.effectiveness==="weak"?"weak":"damage"}),a+=1;continue}const c=nc(o,s,t,n);c&&r.push(c)}return r}const rc=["","I","II","III","IV","V","VI","VII","VIII"];function sc(i,e=!1){return e?null:rc[cr(i)]||null}function ac(i){const e=rc[i];if(!e)return null;const t=i>=7?"master's":i>=5?"seasoned":i>=3?"steady":"small";return`Mastery Rank ${e} — a ${t} boost to Power and Speed`}const eh={humanoid:"Recovery: heals 4% HP when dealing damage",dragonkin:"Execution: +50% damage next round below 50% HP",flying:"Swiftness: +50% Speed above 50% HP",undead:"Damned: fights 1 extra round at 0 HP",critter:"Elusive: Immune to Stun & Root",magic:"Spellshield: single hits capped at 35% max HP",elemental:"Weatherproof: Immune to weather effects",beast:"Enrage: +25% damage below 50% HP",aquatic:"Purity: takes half damage from DoTs",mechanical:"Fail-Safe: revives once at 20% HP",brass_automaton:"Wound-Spring: revives once at 20% HP",harvest_born:"Reseeding: survives one lethal blow at 1 HP",hollowed_year:"Borrowed Time: slips time once below 50% HP",court_clockwork:"Chime-Wound: resists burst while wound",glass_frozen:"Brittle-Shell: fractures for bonus impact once cracked",unnamed_echo:"Borrowed Name: hits Mortal / Fae-Court foes hard",drag_wrought:"Undertow: its hits root the target for a round",wind_born:"Gust-Shell: halves the first hit it takes each round",sky_beast:"Thermal-Pack: +20% damage in any weather but the Becalm",assessor_clerk:"Lead-Stamped: -15% damage from debuffed attackers",ledger_construct:"Iron-Bound: -15% damage from direct hits (DoTs bypass)",chalk_echo:"Smudge: +15% damage vs debuffed targets"};function aa(i,e){const t=[];i.priority>0&&t.push("Priority"),i.cooldown>0&&t.push(`CD ${i.cooldown}r`);for(const n of i.effects)if(n.kind==="setWeather"){const r=e.getWeatherDisplayName(n.weatherId)||n.weatherId;t.push(`Weather: ${r}`)}else if(n.kind==="heal")t.push("Heal");else if(n.kind==="deflect")t.push("Deflect");else if(n.kind==="dot")t.push("DoT");else if(n.kind==="hot")t.push("Regen");else if(n.kind==="cleanse")t.push("Cleanse");else if(n.kind==="dispel")t.push("Dispel");else if(n.kind==="multiHit")t.push(n.minHits===n.maxHits?`${n.maxHits}× Hits`:`${n.minHits}–${n.maxHits}× Hits`);else if(n.kind==="applyStatus"){const r=e.core.statuses[n.statusId];r!=null&&r.avoidsAllAttacks?t.push("Deflect"):r!=null&&r.preventsAbilities?t.push("Stun"):(r==null?void 0:r.kind)==="dot"?t.push("DoT"):(r==null?void 0:r.kind)==="hot"?t.push("Regen"):r&&t.push(r.name)}else n.kind==="delayedHit"&&t.push("Delayed Strike");return Array.from(new Set(t))}function oc(i,e){return i.enemies.map(t=>{const n=e.getUnit(t.unitId),r=!!(n.isBoss||i.isBoss),s=new Set,a=new Set;for(const m of pn){const p=Ct(m,n.family),y=e.getFamilyDisplayName(m);p==="strong"&&s.add(y),p==="weak"&&a.add(y)}const o=$s[n.family],l=e.getFamilyDisplayName(o.strongAgainst),c=e.getFamilyDisplayName(o.weakAgainst),h=[];if(r){const m=Math.round((i.bossDamageReduction??0)*100);h.push(m>0?`Boss: -${m}% dmg taken · Resistant to Stun`:"Boss · Resistant to Stun")}t.invulnerable&&h.push("Unmoved: break objectives first"),t.isObjectiveTarget&&h.push("Objective Target: focus to progress victory");const d=eh[n.family];d&&h.push(d);const u=new Set,f=new Set;if(t.script)for(const m of t.script)m.action.type==="TELEGRAPH"&&m.action.abilityId?(u.add(m.action.abilityId),f.add(m.action.abilityId)):m.action.type==="ABILITY"&&m.action.abilityId&&f.add(m.action.abilityId);u.size>0&&h.push("Telegraphs heavy strike (bring Deflect or Swap-Brace)");for(const m of t.phases??[]){const p=m.purgeDebuffs?" (purges debuffs)":"",y=m.objectivesBrokenAtLeast;if(typeof y=="number"&&y>0){const x=i.objectiveLabel??"Objectives broken";h.push(`Phase Shift at ${x}: ${y}${p}`)}else h.push(`Phase Shift below ${m.hpBelowPct}% HP${p}`)}const _=Array.from(new Set([...n.abilities,...f])).map(m=>{const p=e.getAbility(m),y=aa(p,e);return u.has(m)&&!y.includes("Telegraphed")&&y.unshift("Telegraphed"),{id:p.id,name:p.name,family:p.family,familyName:e.getFamilyDisplayName(p.family),tags:y,description:p.description}});return{unitId:n.id,name:n.name,level:t.level,family:n.family,familyName:e.getFamilyDisplayName(n.family),isBoss:r,weakToAttackFamilies:Array.from(s),resistsAttackFamilies:Array.from(a),dealsStrongTo:l,dealsWeakTo:c,traits:h,abilities:_}})}function oa(i,e,t,n){const r=t.enemies.map(_=>n.getUnit(_.unitId)),s=t.enemies.some(_=>{var m;return!!((m=_.script)!=null&&m.some(p=>p.action.type==="TELEGRAPH"))}),a=r.some(_=>_.abilities.some(m=>n.getAbility(m).effects.some(p=>p.kind==="setWeather")));let o=0,l=!1,c=!1,h=!1;const d=e.map(_=>{const m=n.getAbility(_),p=Hr(m);let y="neutral";if(p&&r.length>0){const x=r.map(v=>Ct(m.family,v.family));x.includes("strong")?(y="strong",o++):x.every(v=>v==="weak")&&(y="weak")}for(const x of m.effects)if((x.kind==="heal"||x.kind==="hot")&&(c=!0),x.kind==="setWeather"&&(h=!0),x.kind==="deflect"&&(l=!0),x.kind==="applyStatus"){const v=n.core.statuses[x.statusId];v!=null&&v.avoidsAllAttacks&&(l=!0),(v==null?void 0:v.kind)==="hot"&&(c=!0)}return{id:m.id,name:m.name,family:m.family,familyName:n.getFamilyDisplayName(m.family),tags:aa(m,n),description:m.description,effectiveness:p?y:void 0}}),u=[],f=r.some(_=>Ct(_.family,i)==="strong");return r.some(_=>Ct(_.family,i)==="weak")&&!f?u.push({label:"🛡 Resists Foe (-33%)",tone:"good"}):f&&u.push({label:"⚠ Vulnerable (+50%)",tone:"warn"}),o>0&&u.push({label:o>1?`▲ ${o} Strong Moves`:"▲ Strong Move",tone:"good"}),s&&l&&u.push({label:"✦ Counters Charge",tone:"good"}),a&&h&&u.push({label:"✦ Weather Counter",tone:"info"}),c&&u.push({label:"✚ Team Heal",tone:"info"}),{badges:u,moveSummaries:d}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const la="174",th=0,lc=1,nh=2,cc=1,dc=2,wn=3,Xn=0,Bt=1,Vt=2,$n=0,Ri=1,Xr=2,uc=3,hc=4,ih=5,oi=100,rh=101,sh=102,ah=103,oh=104,lh=200,ch=201,dh=202,uh=203,ca=204,da=205,hh=206,fh=207,ph=208,mh=209,gh=210,_h=211,bh=212,vh=213,xh=214,ua=0,ha=1,fa=2,Ci=3,pa=4,ma=5,ga=6,_a=7,fc=0,yh=1,Sh=2,qn=0,Mh=1,Eh=2,Th=3,pc=4,wh=5,Ah=6,Rh=7,mc=300,Ii=301,Pi=302,ba=303,va=304,$r=306,xa=1e3,An=1001,ya=1002,rn=1003,Ch=1004,qr=1005,sn=1006,Sa=1007,Yn=1008,Rn=1009,gc=1010,_c=1011,vr=1012,Ma=1013,li=1014,Cn=1015,xr=1016,Ea=1017,Ta=1018,Li=1020,bc=35902,vc=1021,xc=1022,an=1023,yc=1024,Sc=1025,Di=1026,Ui=1027,Mc=1028,wa=1029,Ec=1030,Aa=1031,Ra=1033,Yr=33776,jr=33777,Kr=33778,Zr=33779,Ca=35840,Ia=35841,Pa=35842,La=35843,Da=36196,Ua=37492,Na=37496,ka=37808,Fa=37809,Ba=37810,Oa=37811,Ha=37812,za=37813,Ga=37814,Va=37815,Wa=37816,Xa=37817,$a=37818,qa=37819,Ya=37820,ja=37821,Jr=36492,Ka=36494,Za=36495,Tc=36283,Ja=36284,Qa=36285,eo=36286,Ih=3200,Ph=3201,Lh=0,Dh=1,jn="",Tt="srgb",Ni="srgb-linear",Qr="linear",lt="srgb",ki=7680,wc=519,Uh=512,Nh=513,kh=514,Ac=515,Fh=516,Bh=517,Oh=518,Hh=519,Rc=35044,Cc="300 es",In=2e3,es=2001;class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],to=Math.PI/180,no=180/Math.PI;function yr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function zh(i,e){return(i%e+e)%e}function io(i,e,t){return(1-t)*i+t*e}function Sr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ke{constructor(e,t,n,r,s,a,o,l,c){ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=r[0],m=r[3],p=r[6],y=r[1],x=r[4],v=r[7],w=r[2],A=r[5],R=r[8];return s[0]=a*_+o*y+l*w,s[3]=a*m+o*x+l*A,s[6]=a*p+o*v+l*R,s[1]=c*_+h*y+d*w,s[4]=c*m+h*x+d*A,s[7]=c*p+h*v+d*R,s[2]=u*_+f*y+g*w,s[5]=u*m+f*x+g*A,s[8]=u*p+f*v+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,g=t*d+n*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(r*c-h*n)*_,e[2]=(o*n-r*a)*_,e[3]=u*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ro.makeScale(e,t)),this}rotate(e){return this.premultiply(ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ro=new ke;function Ic(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gh(){const i=Mr("canvas");return i.style.display="block",i}const Pc={};function ci(i){i in Pc||(Pc[i]=!0,console.warn(i))}function Vh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Wh(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xh(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Lc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $h(){const i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===lt&&(r.r=Pn(r.r),r.g=Pn(r.g),r.b=Pn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(r.r=Bi(r.r),r.g=Bi(r.g),r.b=Bi(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jn?Qr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}const Qe=$h();function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Oi;class qh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oi===void 0&&(Oi=Mr("canvas")),Oi.width=e.width,Oi.height=e.height;const n=Oi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Oi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Pn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pn(t[n]/255)*255):t[n]=Pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yh=0;class so{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ao(r[a].image)):s.push(ao(r[a]))}else s=ao(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jh=0;class Pt extends Fi{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=An,r=An,s=sn,a=Yn,o=an,l=Rn,c=Pt.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=yr(),this.name="",this.source=new so(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xa:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xa:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null,Pt.DEFAULT_MAPPING=mc,Pt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,r=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,v=(f+1)/2,w=(p+1)/2,A=(h+u)/4,R=(d+_)/4,U=(g+m)/4;return x>v&&x>w?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=A/n,s=R/n):v>w?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=A/r,s=U/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=R/s,r=U/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kh extends Fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Pt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new so(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Kh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Uc extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zh extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Er{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3];const u=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-o;const p=l*u+c*f+h*g+d*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const w=Math.sqrt(x),A=Math.atan2(w,p*y);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}const v=o*y;if(l=l*m+u*v,c=c*m+f*v,h=h*m+g*v,d=d*m+_*v,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),u=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,n=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oo.copy(this).projectOnVector(e),this.sub(oo)}reflect(e){return this.sub(oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oo=new G,Nc=new Er;class Tr{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(s,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ts.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ts.copy(n.boundingBox)),ts.applyMatrix4(e.matrixWorld),this.union(ts)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),ns.subVectors(this.max,wr),Hi.subVectors(e.a,wr),zi.subVectors(e.b,wr),Gi.subVectors(e.c,wr),Kn.subVectors(zi,Hi),Zn.subVectors(Gi,zi),ui.subVectors(Hi,Gi);let t=[0,-Kn.z,Kn.y,0,-Zn.z,Zn.y,0,-ui.z,ui.y,Kn.z,0,-Kn.x,Zn.z,0,-Zn.x,ui.z,0,-ui.x,-Kn.y,Kn.x,0,-Zn.y,Zn.x,0,-ui.y,ui.x,0];return!lo(t,Hi,zi,Gi,ns)||(t=[1,0,0,0,1,0,0,0,1],!lo(t,Hi,zi,Gi,ns))?!1:(is.crossVectors(Kn,Zn),t=[is.x,is.y,is.z],lo(t,Hi,zi,Gi,ns))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ln=[new G,new G,new G,new G,new G,new G,new G,new G],on=new G,ts=new Tr,Hi=new G,zi=new G,Gi=new G,Kn=new G,Zn=new G,ui=new G,wr=new G,ns=new G,is=new G,hi=new G;function lo(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){hi.fromArray(i,s);const o=r.x*Math.abs(hi.x)+r.y*Math.abs(hi.y)+r.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Jh=new Tr,Ar=new G,co=new G;class uo{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Jh.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);const t=Ar.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ar,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(co)),this.expandByPoint(Ar.copy(e.center).sub(co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new G,ho=new G,rs=new G,Jn=new G,fo=new G,ss=new G,po=new G;class Qh{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ho.copy(e).add(t).multiplyScalar(.5),rs.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(ho);const s=e.distanceTo(t)*.5,a=-this.direction.dot(rs),o=Jn.dot(this.direction),l=-Jn.dot(rs),c=Jn.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ho).addScaledVector(rs,u),f}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);const n=Dn.dot(this.direction),r=Dn.dot(Dn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,r,s){fo.subVectors(t,e),ss.subVectors(n,e),po.crossVectors(fo,ss);let a=this.direction.dot(po),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jn.subVectors(this.origin,e);const l=o*this.direction.dot(ss.crossVectors(Jn,ss));if(l<0)return null;const c=o*this.direction.dot(fo.cross(Jn));if(c<0||l+c>a)return null;const h=-o*Jn.dot(po);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,n,r,s,a,o,l,c,h,d,u,f,g,_,m){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,d,u,f,g,_,m)}set(e,t,n,r,s,a,o,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Vi.setFromMatrixColumn(e,0).length(),s=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ef,e,tf)}lookAt(e,t,n){const r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Qn.crossVectors(n,Wt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Qn.crossVectors(n,Wt)),Qn.normalize(),as.crossVectors(Wt,Qn),r[0]=Qn.x,r[4]=as.x,r[8]=Wt.x,r[1]=Qn.y,r[5]=as.y,r[9]=Wt.y,r[2]=Qn.z,r[6]=as.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],x=n[7],v=n[11],w=n[15],A=r[0],R=r[4],U=r[8],E=r[12],M=r[1],P=r[5],N=r[9],z=r[13],q=r[2],j=r[6],X=r[10],V=r[14],B=r[3],te=r[7],se=r[11],me=r[15];return s[0]=a*A+o*M+l*q+c*B,s[4]=a*R+o*P+l*j+c*te,s[8]=a*U+o*N+l*X+c*se,s[12]=a*E+o*z+l*V+c*me,s[1]=h*A+d*M+u*q+f*B,s[5]=h*R+d*P+u*j+f*te,s[9]=h*U+d*N+u*X+f*se,s[13]=h*E+d*z+u*V+f*me,s[2]=g*A+_*M+m*q+p*B,s[6]=g*R+_*P+m*j+p*te,s[10]=g*U+_*N+m*X+p*se,s[14]=g*E+_*z+m*V+p*me,s[3]=y*A+x*M+v*q+w*B,s[7]=y*R+x*P+v*j+w*te,s[11]=y*U+x*N+v*X+w*se,s[15]=y*E+x*z+v*V+w*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*l*d-r*c*d-s*o*u+n*c*u+r*o*f-n*l*f)+_*(+t*l*f-t*c*u+s*a*u-r*a*f+r*c*h-s*l*h)+m*(+t*c*d-t*o*f-s*a*d+n*a*f+s*o*h-n*c*h)+p*(-r*o*h-t*l*d+t*o*u+r*a*d-n*a*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=d*m*c-_*u*c+_*l*f-o*m*f-d*l*p+o*u*p,x=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,v=h*_*c-g*d*c+g*o*f-a*_*f-h*o*p+a*d*p,w=g*d*l-h*_*l-g*o*u+a*_*u+h*o*m-a*d*m,A=t*y+n*x+r*v+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=y*R,e[1]=(_*u*s-d*m*s-_*r*f+n*m*f+d*r*p-n*u*p)*R,e[2]=(o*m*s-_*l*s+_*r*c-n*m*c-o*r*p+n*l*p)*R,e[3]=(d*l*s-o*u*s-d*r*c+n*u*c+o*r*f-n*l*f)*R,e[4]=x*R,e[5]=(h*m*s-g*u*s+g*r*f-t*m*f-h*r*p+t*u*p)*R,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*R,e[7]=(a*u*s-h*l*s+h*r*c-t*u*c-a*r*f+t*l*f)*R,e[8]=v*R,e[9]=(g*d*s-h*_*s-g*n*f+t*_*f+h*n*p-t*d*p)*R,e[10]=(a*_*s-g*o*s+g*n*c-t*_*c-a*n*p+t*o*p)*R,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*f-t*o*f)*R,e[12]=w*R,e[13]=(h*_*r-g*d*r+g*n*u-t*_*u-h*n*m+t*d*m)*R,e[14]=(g*o*r-a*_*r-g*n*l+t*_*l+a*n*m-t*o*m)*R,e[15]=(a*d*r-h*o*r+h*n*l-t*d*l-a*n*u+t*o*u)*R,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,g=s*d,_=a*h,m=a*d,p=o*d,y=l*c,x=l*h,v=l*d,w=n.x,A=n.y,R=n.z;return r[0]=(1-(_+p))*w,r[1]=(f+v)*w,r[2]=(g-x)*w,r[3]=0,r[4]=(f-v)*A,r[5]=(1-(u+p))*A,r[6]=(m+y)*A,r[7]=0,r[8]=(g+x)*R,r[9]=(m-y)*R,r[10]=(1-(u+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Vi.set(r[0],r[1],r[2]).length();const a=Vi.set(r[4],r[5],r[6]).length(),o=Vi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ln.copy(this);const c=1/s,h=1/a,d=1/o;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=d,ln.elements[9]*=d,ln.elements[10]*=d,t.setFromRotationMatrix(ln),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=In){const l=this.elements,c=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),u=(n+r)/(n-r);let f,g;if(o===In)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===es)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=In){const l=this.elements,c=1/(t-e),h=1/(n-r),d=1/(a-s),u=(t+e)*c,f=(n+r)*h;let g,_;if(o===In)g=(a+s)*d,_=-2*d;else if(o===es)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Vi=new G,ln=new mt,ef=new G(0,0,0),tf=new G(1,1,1),Qn=new G,as=new G,Wt=new G,kc=new mt,Fc=new Er;class Un{constructor(e=0,t=0,n=0,r=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class Bc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nf=0;const Oc=new G,Wi=new Er,Nn=new mt,os=new G,Rr=new G,rf=new G,sf=new Er,Hc=new G(1,0,0),zc=new G(0,1,0),Gc=new G(0,0,1),Vc={type:"added"},af={type:"removed"},Xi={type:"childadded",child:null},mo={type:"childremoved",child:null};class At extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new G,t=new Un,n=new Er,r=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new ke}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(zc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return Oc.copy(e).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(zc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?os.copy(e):os.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Rr,os,this.up):Nn.lookAt(os,Rr,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),Wi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(af),mo.child=e,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,sf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}At.DEFAULT_UP=new G(0,1,0),At.DEFAULT_MATRIX_AUTO_UPDATE=!0,At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new G,kn=new G,go=new G,Fn=new G,$i=new G,qi=new G,Wc=new G,_o=new G,bo=new G,vo=new G,xo=new pt,yo=new pt,So=new pt;class dn{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),cn.subVectors(e,t),r.cross(cn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){cn.subVectors(r,t),kn.subVectors(n,t),go.subVectors(e,t);const a=cn.dot(cn),o=cn.dot(kn),l=cn.dot(go),c=kn.dot(kn),h=kn.dot(go),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return xo.setScalar(0),yo.setScalar(0),So.setScalar(0),xo.fromBufferAttribute(e,t),yo.fromBufferAttribute(e,n),So.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xo,s.x),a.addScaledVector(yo,s.y),a.addScaledVector(So,s.z),a}static isFrontFacing(e,t,n,r){return cn.subVectors(n,t),kn.subVectors(e,t),cn.cross(kn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),cn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;$i.subVectors(r,n),qi.subVectors(s,n),_o.subVectors(e,n);const l=$i.dot(_o),c=qi.dot(_o);if(l<=0&&c<=0)return t.copy(n);bo.subVectors(e,r);const h=$i.dot(bo),d=qi.dot(bo);if(h>=0&&d<=h)return t.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector($i,a);vo.subVectors(e,s);const f=$i.dot(vo),g=qi.dot(vo);if(g>=0&&f<=g)return t.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(qi,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Wc.subVectors(s,r),o=(d-h)/(d-h+(f-g)),t.copy(r).addScaledVector(Wc,o);const p=1/(m+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector($i,a).addScaledVector(qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},ls={h:0,s:0,l:0};function Mo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<.16666666666666666?i+(e-i)*6*t:t<.5?e:t<.6666666666666666?i+(e-i)*6*(.6666666666666666-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Qe.workingColorSpace){if(e=zh(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Mo(a,s,e+.3333333333333333),this.g=Mo(a,s,e),this.b=Mo(a,s,e-.3333333333333333)}return Qe.toWorkingColorSpace(this,r),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const n=Xc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Qe.fromWorkingColorSpace(Lt.copy(this),e),Math.round(qe(Lt.r*255,0,255))*65536+Math.round(qe(Lt.g*255,0,255))*256+Math.round(qe(Lt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Lt.copy(this),t);const n=Lt.r,r=Lt.g,s=Lt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Tt){Qe.fromWorkingColorSpace(Lt.copy(this),e);const t=Lt.r,n=Lt.g,r=Lt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(ls);const n=io(ei.h,ls.h,t),r=io(ei.s,ls.s,t),s=io(ei.l,ls.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new Ge;Ge.NAMES=Xc;let of=0;class Cr extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=Ri,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=da,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ca&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bn extends Cr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new G,cs=new tt;let lf=0;class vn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyMatrix3(e),this.setXY(t,cs.x,cs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Sr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}}class $c extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qc extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Dt extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let cf=0;const Zt=new mt,Eo=new At,Yi=new G,Xt=new Tr,Ir=new Tr,wt=new G;class xn extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ic(e)?qc:$c)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Xt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Xt.min,Ir.min),Xt.expandByPoint(wt),wt.addVectors(Xt.max,Ir.max),Xt.expandByPoint(wt)):(Xt.expandByPoint(Ir.min),Xt.expandByPoint(Ir.max))}Xt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wt.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(e,c),wt.add(Yi)),r=Math.max(r,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new G,l[U]=new G;const c=new G,h=new G,d=new G,u=new tt,f=new tt,g=new tt,_=new G,m=new G;function p(U,E,M){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,M),u.fromBufferAttribute(s,U),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,M),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[U].add(_),o[E].add(_),o[M].add(_),l[U].add(m),l[E].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,E=y.length;U<E;++U){const M=y[U],P=M.start,N=M.count;for(let z=P,q=P+N;z<q;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const x=new G,v=new G,w=new G,A=new G;function R(U){w.fromBufferAttribute(r,U),A.copy(w);const E=o[U];x.copy(E),x.sub(w.multiplyScalar(w.dot(E))).normalize(),v.crossVectors(A,E);const P=v.dot(l[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,P)}for(let U=0,E=y.length;U<E;++U){const M=y[U],P=M.start,N=M.count;for(let z=P,q=P+N;z<q;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const r=new G,s=new G,a=new G,o=new G,l=new G,c=new G,h=new G,d=new G;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new vn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xn,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yc=new mt,fi=new Qh,ds=new uo,jc=new G,us=new G,hs=new G,fs=new G,To=new G,ps=new G,Kc=new G,ms=new G;class yt extends At{constructor(e=new xn,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ps.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(To.fromBufferAttribute(d,e),a?ps.addScaledVector(To,h):ps.addScaledVector(To.sub(t),h))}t.add(ps)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(s),fi.copy(e.ray).recast(e.near),!(ds.containsPoint(fi.origin)===!1&&(fi.intersectSphere(ds,jc)===null||fi.origin.distanceToSquared(jc)>(e.far-e.near)**2))&&(Yc.copy(s).invert(),fi.copy(e.ray).applyMatrix4(Yc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,w=x;v<w;v+=3){const A=o.getX(v),R=o.getX(v+1),U=o.getX(v+2);r=gs(this,p,e,n,c,h,d,A,R,U),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);r=gs(this,a,e,n,c,h,d,y,x,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,w=x;v<w;v+=3){const A=v,R=v+1,U=v+2;r=gs(this,p,e,n,c,h,d,A,R,U),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,x=m+1,v=m+2;r=gs(this,a,e,n,c,h,d,y,x,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function df(i,e,t,n,r,s,a,o){let l;if(e.side===Bt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Xn,o),l===null)return null;ms.copy(o),ms.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ms);return c<t.near||c>t.far?null:{distance:c,point:ms.clone(),object:i}}function gs(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,us),i.getVertexPosition(l,hs),i.getVertexPosition(c,fs);const h=df(i,e,t,n,us,hs,fs,Kc);if(h){const d=new G;dn.getBarycoord(Kc,us,hs,fs,d),r&&(h.uv=dn.getInterpolatedAttribute(r,o,l,c,d,new tt)),s&&(h.uv1=dn.getInterpolatedAttribute(s,o,l,c,d,new tt)),a&&(h.normal=dn.getInterpolatedAttribute(a,o,l,c,d,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new G,materialIndex:0};dn.getNormal(us,hs,fs,u.normal),h.face=u,h.barycoord=d}return h}class Pr extends xn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(d,2));function g(_,m,p,y,x,v,w,A,R,U,E){const M=v/R,P=w/U,N=v/2,z=w/2,q=A/2,j=R+1,X=U+1;let V=0,B=0;const te=new G;for(let se=0;se<X;se++){const me=se*P-z;for(let Re=0;Re<j;Re++){const Ve=Re*M-N;te[_]=Ve*y,te[m]=me*x,te[p]=q,c.push(te.x,te.y,te.z),te[_]=0,te[m]=0,te[p]=A>0?1:-1,h.push(te.x,te.y,te.z),d.push(Re/R),d.push(1-se/U),V+=1}}for(let se=0;se<U;se++)for(let me=0;me<R;me++){const Re=u+me+j*se,Ve=u+me+j*(se+1),Z=u+(me+1)+j*(se+1),re=u+(me+1)+j*se;l.push(Re,Ve,re),l.push(Ve,Z,re),B+=6}o.addGroup(f,B,E),f+=B,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ji(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Nt(i){const e={};for(let t=0;t<i.length;t++){const n=ji(i[t]);for(const r in n)e[r]=n[r]}return e}function uf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const hf={clone:ji,merge:Nt};var ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends Cr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=uf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Jc extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=In}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new G,Qc=new tt,ed=new tt;class Jt extends Jc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Qc,ed),t.subVectors(ed,Qc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(to*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ki=-90,Zi=1;class mf extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jt(Ki,Zi,e,t);r.layers=this.layers,this.add(r);const s=new Jt(Ki,Zi,e,t);s.layers=this.layers,this.add(s);const a=new Jt(Ki,Zi,e,t);a.layers=this.layers,this.add(a);const o=new Jt(Ki,Zi,e,t);o.layers=this.layers,this.add(o);const l=new Jt(Ki,Zi,e,t);l.layers=this.layers,this.add(l);const c=new Jt(Ki,Zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===es)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class td extends Pt{constructor(e,t,n,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ii,super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gf extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new td(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pr(5,5,5),s=new ti({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:$n});s.uniforms.tEquirect.value=t;const a=new yt(r,s),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=sn),new mf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class ii extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _f={type:"move"};class wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ao{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new Ao(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bf extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ro=new G,vf=new G,xf=new ke;class pi{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ro.subVectors(n,t).cross(vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ro),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||xf.getNormalMatrix(e),r=this.coplanarPoint(Ro).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new uo,_s=new G;class Co{constructor(e=new pi,t=new pi,n=new pi,r=new pi,s=new pi,a=new pi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],f=r[8],g=r[9],_=r[10],m=r[11],p=r[12],y=r[13],x=r[14],v=r[15];if(n[0].setComponents(l-s,u-c,m-f,v-p).normalize(),n[1].setComponents(l+s,u+c,m+f,v+p).normalize(),n[2].setComponents(l+a,u+h,m+g,v+y).normalize(),n[3].setComponents(l-a,u-h,m-g,v-y).normalize(),n[4].setComponents(l-o,u-d,m-_,v-x).normalize(),t===In)n[5].setComponents(l+o,u+d,m+_,v+x).normalize();else if(t===es)n[5].setComponents(o,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(_s.x=r.normal.x>0?e.max.x:e.min.x,_s.y=r.normal.y>0?e.max.y:e.min.y,_s.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_s)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lr extends Pt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nd extends Pt{constructor(e,t,n,r,s,a,o,l,c,h=Di){if(h!==Di&&h!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Di&&(n=li),n===void 0&&h===Ui&&(n=Li),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Io extends xn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new G,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(o,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Bn extends xn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const y=p*u-a;for(let x=0;x<c;x++){const v=x*d-s;g.push(v,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const x=y+c*p,v=y+c*(p+1),w=y+1+c*(p+1),A=y+1+c*p;f.push(x,v,A),f.push(v,w,A)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Po extends xn{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/r,f=new G,g=new tt;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const p=s+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<r;_++){const m=_*(n+1);for(let p=0;p<n;p++){const y=p+m,x=y,v=y+n+1,w=y+n+2,A=y+1;o.push(x,v,A),o.push(v,w,A)}}this.setIndex(o),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bs extends xn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new G,u=new G,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const A=w/t;d.x=-e*Math.cos(r+A*s)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(r+A*s)*Math.sin(a+x*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(A+v,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const x=h[p][y+1],v=h[p][y],w=h[p+1][y],A=h[p+1][y+1];(p!==0||a>0)&&f.push(x,v,A),(p!==n-1||l<Math.PI)&&f.push(v,w,A)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yf extends Cr{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class Sf extends Cr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mf extends Cr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const id={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ef{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Tf=new Ef;class Lo{constructor(e){this.manager=e!==void 0?e:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";class wf extends Lo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=id.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=Mr("img");function l(){h(),id.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class Af extends Lo{constructor(e){super(e)}load(e,t,n,r){const s=new Pt,a=new wf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class rd extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Rf extends rd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Do=new mt,sd=new G,ad=new G;class Cf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(sd),ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ad),t.updateMatrixWorld(),Do.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class od extends Jc{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class If extends Cf{constructor(){super(new od(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ld extends rd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new If}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Pf extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}function cd(i,e,t,n){const r=Lf(n);switch(t){case vc:return i*e;case yc:return i*e;case Sc:return i*e*2;case Mc:return i*e/r.components*r.byteLength;case wa:return i*e/r.components*r.byteLength;case Ec:return i*e*2/r.components*r.byteLength;case Aa:return i*e*2/r.components*r.byteLength;case xc:return i*e*3/r.components*r.byteLength;case an:return i*e*4/r.components*r.byteLength;case Ra:return i*e*4/r.components*r.byteLength;case Yr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:case La:return Math.max(i,16)*Math.max(e,8)/4;case Ca:case Pa:return Math.max(i,8)*Math.max(e,8)/2;case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jr:case Ka:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qa:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(i){switch(i){case Rn:case gc:return{byteLength:1,components:1};case vr:case _c:case xr:return{byteLength:2,components:1};case Ea:case Ta:return{byteLength:2,components:4};case li:case Ma:case Cn:return{byteLength:4,components:1};case bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:la}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=la);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Df(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sp=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yp=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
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
#endif`,Lp=`struct PhysicalMaterial {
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
}`,Dp=`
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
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
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Oe={alphahash_fragment:Uf,alphahash_pars_fragment:Nf,alphamap_fragment:kf,alphamap_pars_fragment:Ff,alphatest_fragment:Bf,alphatest_pars_fragment:Of,aomap_fragment:Hf,aomap_pars_fragment:zf,batching_pars_vertex:Gf,batching_vertex:Vf,begin_vertex:Wf,beginnormal_vertex:Xf,bsdfs:$f,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:jf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:Jf,color_fragment:Qf,color_pars_fragment:ep,color_pars_vertex:tp,color_vertex:np,common:ip,cube_uv_reflection_fragment:rp,defaultnormal_vertex:sp,displacementmap_pars_vertex:ap,displacementmap_vertex:op,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:dp,colorspace_pars_fragment:up,envmap_fragment:hp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:wp,envmap_vertex:gp,fog_vertex:_p,fog_pars_vertex:bp,fog_fragment:vp,fog_pars_fragment:xp,gradientmap_pars_fragment:yp,lightmap_pars_fragment:Sp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Ep,lights_pars_begin:Tp,lights_toon_fragment:Ap,lights_toon_pars_fragment:Rp,lights_phong_fragment:Cp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Pp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Dp,lights_fragment_maps:Up,lights_fragment_end:Np,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:Op,map_fragment:Hp,map_pars_fragment:zp,map_particle_fragment:Gp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Wp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:$p,morphcolor_vertex:qp,morphnormal_vertex:Yp,morphtarget_pars_vertex:jp,morphtarget_vertex:Kp,normal_fragment_begin:Zp,normal_fragment_maps:Jp,normal_pars_fragment:Qp,normal_pars_vertex:em,normal_vertex:tm,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:sm,iridescence_pars_fragment:am,opaque_fragment:om,packing:lm,premultiplied_alpha_fragment:cm,project_vertex:dm,dithering_fragment:um,dithering_pars_fragment:hm,roughnessmap_fragment:fm,roughnessmap_pars_fragment:pm,shadowmap_pars_fragment:mm,shadowmap_pars_vertex:gm,shadowmap_vertex:_m,shadowmask_pars_fragment:bm,skinbase_vertex:vm,skinning_pars_vertex:xm,skinning_vertex:ym,skinnormal_vertex:Sm,specularmap_fragment:Mm,specularmap_pars_fragment:Em,tonemapping_fragment:Tm,tonemapping_pars_fragment:wm,transmission_fragment:Am,transmission_pars_fragment:Rm,uv_pars_fragment:Cm,uv_pars_vertex:Im,uv_vertex:Pm,worldpos_vertex:Lm,background_vert:`varying vec2 vUv;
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
}`},oe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},yn={basic:{uniforms:Nt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Nt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Nt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Nt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Nt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Nt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Nt([oe.points,oe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Nt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Nt([oe.common,oe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Nt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Nt([oe.sprite,oe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Nt([oe.common,oe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Nt([oe.lights,oe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};yn.physical={uniforms:Nt([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const vs={r:0,b:0,g:0},gi=new Un,Dm=new mt;function Um(i,e,t,n,r,s,a){const o=new Ge(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const w=g(x);w===null?p(o,l):w&&w.isColor&&(p(w,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const w=g(v);w&&(w.isCubeTexture||w.mapping===$r)?(h===void 0&&(h=new yt(new Pr(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:ji(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),gi.copy(v.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(gi)),h.material.toneMapped=Qe.getTransfer(w.colorSpace)!==lt,(d!==w||u!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=w,u=w.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new yt(new Bn(2,2),new ti({name:"BackgroundMaterial",uniforms:ji(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(w.colorSpace)!==lt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||u!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=w,u=w.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(vs,Zc(i)),n.buffers.color.setClear(vs.r,vs.g,vs.b,v,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:m,dispose:y}}function Nm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(M,P,N,z,q){let j=!1;const X=d(z,N,P);s!==X&&(s=X,c(s.object)),j=f(M,z,N,q),j&&g(M,z,N,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(M,P,N,z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,P,N){const z=N.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let j=q[P.id];j===void 0&&(j={},q[P.id]=j);let X=j[z];return X===void 0&&(X=u(l()),j[z]=X),X}function u(M){const P=[],N=[],z=[];for(let q=0;q<t;q++)P[q]=0,N[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,P,N,z){const q=s.attributes,j=P.attributes;let X=0;const V=N.getAttributes();for(const B in V)if(V[B].location>=0){const se=q[B];let me=j[B];if(me===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),se===void 0||se.attribute!==me||me&&se.data!==me.data)return!0;X++}return s.attributesNum!==X||s.index!==z}function g(M,P,N,z){const q={},j=P.attributes;let X=0;const V=N.getAttributes();for(const B in V)if(V[B].location>=0){let se=j[B];se===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(se=M.instanceColor));const me={};me.attribute=se,se&&se.data&&(me.data=se.data),q[B]=me,X++}s.attributes=q,s.attributesNum=X,s.index=z}function _(){const M=s.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const N=s.newAttributes,z=s.enabledAttributes,q=s.attributeDivisors;N[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),q[M]!==P&&(i.vertexAttribDivisor(M,P),q[M]=P)}function y(){const M=s.newAttributes,P=s.enabledAttributes;for(let N=0,z=P.length;N<z;N++)P[N]!==M[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function x(M,P,N,z,q,j,X){X===!0?i.vertexAttribIPointer(M,P,N,q,j):i.vertexAttribPointer(M,P,N,z,q,j)}function v(M,P,N,z){_();const q=z.attributes,j=N.getAttributes(),X=P.defaultAttributeValues;for(const V in j){const B=j[V];if(B.location>=0){let te=q[V];if(te===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),te!==void 0){const se=te.normalized,me=te.itemSize,Re=e.get(te);if(Re===void 0)continue;const Ve=Re.buffer,Z=Re.type,re=Re.bytesPerElement,ge=Z===i.INT||Z===i.UNSIGNED_INT||te.gpuType===Ma;if(te.isInterleavedBufferAttribute){const le=te.data,Ee=le.stride,Xe=te.offset;if(le.isInstancedInterleavedBuffer){for(let Ae=0;Ae<B.locationSize;Ae++)p(B.location+Ae,le.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ae=0;Ae<B.locationSize;Ae++)m(B.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let Ae=0;Ae<B.locationSize;Ae++)x(B.location+Ae,me/B.locationSize,Z,se,Ee*re,(Xe+me/B.locationSize*Ae)*re,ge)}else{if(te.isInstancedBufferAttribute){for(let le=0;le<B.locationSize;le++)p(B.location+le,te.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let le=0;le<B.locationSize;le++)m(B.location+le);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let le=0;le<B.locationSize;le++)x(B.location+le,me/B.locationSize,Z,se,me*re,me/B.locationSize*le*re,ge)}}else if(X!==void 0){const se=X[V];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(B.location,se);break;case 3:i.vertexAttrib3fv(B.location,se);break;case 4:i.vertexAttrib4fv(B.location,se);break;default:i.vertexAttrib1fv(B.location,se)}}}}y()}function w(){U();for(const M in n){const P=n[M];for(const N in P){const z=P[N];for(const q in z)h(z[q].object),delete z[q];delete P[N]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const N in P){const z=P[N];for(const q in z)h(z[q].object),delete z[q];delete P[N]}delete n[M.id]}function R(M){for(const P in n){const N=n[P];if(N[M.id]===void 0)continue;const z=N[M.id];for(const q in z)h(z[q].object),delete z[q];delete N[M.id]}}function U(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function km(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Fm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==an&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const U=R===xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Rn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Cn&&!U)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function Bm(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new pi,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||r;return r=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:n,x=y*4;let v=p.clippingState||null;l.value=v,v=h(g,u,x,f);for(let w=0;w!==x;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)a.copy(d[x]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Om(i){let e=new WeakMap;function t(a,o){return o===ba?a.mapping=Ii:o===va&&(a.mapping=Pi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ba||o===va)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new gf(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Ji=4,ud=[.125,.215,.35,.446,.526,.582],_i=20,Uo=new od,hd=new Ge;let No=null,ko=0,Fo=0,Bo=!1;const bi=(1+Math.sqrt(5))/2,Qi=1/bi,fd=[new G(-bi,Qi,0),new G(bi,Qi,0),new G(-Qi,0,bi),new G(Qi,0,bi),new G(0,bi,-Qi),new G(0,bi,Qi),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Hm=new G;class pd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=Hm}=s;No=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(No,ko,Fo),this._renderer.xr.enabled=Bo,e.scissorTest=!1,xs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ii||e.mapping===Pi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),No=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:xr,format:an,colorSpace:Ni,depthBuffer:!1},r=md(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=md(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zm(s)),this._blurMaterial=Gm(s,e,t)}return r}_compileMaterial(e){const t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,Uo)}_sceneToCubeUV(e,t,n,r,s){const l=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(hd),d.toneMapping=qn,d.autoClear=!1;const g=new bn({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),_=new yt(new Pr,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(hd),m=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const v=this._cubeSize;xs(r,x*v,y>2?v:0,v,v),d.setRenderTarget(r),m&&d.render(_,l),d.render(e,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Ii||e.mapping===Pi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;xs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Uo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=fd[(r-s-1)%fd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new yt(this._lodPlanes[r],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*_i-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):_i;m>_i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_i}`);const p=[];let y=0;for(let R=0;R<_i;++R){const U=R/_,E=Math.exp(-U*U/2);p.push(E),R===0?y+=E:R<m&&(y+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const v=this._sizeLods[r],w=3*v*(r>x-Ji?r-x+Ji:0),A=4*(this._cubeSize-v);xs(t,w,A,3*v,2*v),l.setRenderTarget(t),l.render(d,Uo)}}function zm(i){const e=[],t=[],n=[];let r=i;const s=i-Ji+1+ud.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Ji?l=ud[a-i+Ji-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,U=A>2?0:-1,E=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];y.set(E,_*g*A),x.set(u,m*g*A);const M=[A,A,A,A,A,A];v.set(M,p*g*A)}const w=new xn;w.setAttribute("position",new vn(y,_)),w.setAttribute("uv",new vn(x,m)),w.setAttribute("faceIndex",new vn(v,p)),e.push(w),r>Ji&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function md(i,e,t){const n=new di(i,e,t);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Gm(i,e,t){const n=new Float32Array(_i),r=new G(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function gd(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function _d(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Oo(){return`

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
	`}function Vm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ba||l===va,h=l===Ii||l===Pi;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new pd(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new pd(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Wm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ci("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Xm(i,e,t,n){const r={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){const w=y[x+0],A=y[x+1],R=y[x+2];u.push(w,A,A,R,R,w)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const w=x+0,A=x+1,R=x+2;u.push(w,A,A,R,R,w)}}else return;const m=new(Ic(u)?qc:$c)(u,1);m.version=_;const p=s.get(d);p&&e.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function $m(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,s,u*a),t.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,u*a,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function qm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ym(i,e,t){const n=new WeakMap,r=new pt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let E=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const A=new Float32Array(v*w*4*d),R=new Uc(A,v,w,d);R.type=Cn,R.needsUpdate=!0;const U=x*4;for(let M=0;M<d;M++){const P=m[M],N=p[M],z=y[M],q=v*w*4*M;for(let j=0;j<P.count;j++){const X=j*U;f===!0&&(r.fromBufferAttribute(P,j),A[q+X+0]=r.x,A[q+X+1]=r.y,A[q+X+2]=r.z,A[q+X+3]=0),g===!0&&(r.fromBufferAttribute(N,j),A[q+X+4]=r.x,A[q+X+5]=r.y,A[q+X+6]=r.z,A[q+X+7]=0),_===!0&&(r.fromBufferAttribute(z,j),A[q+X+8]=r.x,A[q+X+9]=r.y,A[q+X+10]=r.z,A[q+X+11]=z.itemSize===4?r.w:1)}}u={count:d,texture:R,size:new tt(v,w)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function jm(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const bd=new Pt,vd=new nd(1,1),xd=new Uc,yd=new Zh,Sd=new td,Md=[],Ed=[],Td=new Float32Array(16),wd=new Float32Array(9),Ad=new Float32Array(4);function er(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Md[r];if(s===void 0&&(s=new Float32Array(r),Md[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ys(i,e){let t=Ed[e];t===void 0&&(t=new Int32Array(e),Ed[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Km(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function eg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;Ad.set(n),i.uniformMatrix2fv(this.addr,!1,Ad),Mt(t,n)}}function tg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;wd.set(n),i.uniformMatrix3fv(this.addr,!1,wd),Mt(t,n)}}function ng(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;Td.set(n),i.uniformMatrix4fv(this.addr,!1,Td),Mt(t,n)}}function ig(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function og(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function ug(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(vd.compareFunction=Ac,s=vd):s=bd,t.setTexture2D(e||s,r)}function hg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||yd,r)}function fg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Sd,r)}function pg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||xd,r)}function mg(i){switch(i){case 5126:return Km;case 35664:return Zm;case 35665:return Jm;case 35666:return Qm;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return rg;case 35668:case 35672:return sg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,e){i.uniform1fv(this.addr,e)}function _g(i,e){const t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function bg(i,e){const t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function vg(i,e){const t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function xg(i,e){const t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yg(i,e){const t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sg(i,e){const t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mg(i,e){i.uniform1iv(this.addr,e)}function Eg(i,e){i.uniform2iv(this.addr,e)}function Tg(i,e){i.uniform3iv(this.addr,e)}function wg(i,e){i.uniform4iv(this.addr,e)}function Ag(i,e){i.uniform1uiv(this.addr,e)}function Rg(i,e){i.uniform2uiv(this.addr,e)}function Cg(i,e){i.uniform3uiv(this.addr,e)}function Ig(i,e){i.uniform4uiv(this.addr,e)}function Pg(i,e,t){const n=this.cache,r=e.length,s=ys(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||bd,s[a])}function Lg(i,e,t){const n=this.cache,r=e.length,s=ys(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||yd,s[a])}function Dg(i,e,t){const n=this.cache,r=e.length,s=ys(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Sd,s[a])}function Ug(i,e,t){const n=this.cache,r=e.length,s=ys(t,r);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||xd,s[a])}function Ng(i){switch(i){case 5126:return gg;case 35664:return _g;case 35665:return bg;case 35666:return vg;case 35674:return xg;case 35675:return yg;case 35676:return Sg;case 5124:case 35670:return Mg;case 35667:case 35671:return Eg;case 35668:case 35672:return Tg;case 35669:case 35673:return wg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ug}}class kg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mg(t.type)}}class Fg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ng(t.type)}}class Bg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Ho=/(\w+)(\])?(\[|\.)?/g;function Rd(i,e){i.seq.push(e),i.map[e.id]=e}function Og(i,e,t){const n=i.name,r=n.length;for(Ho.lastIndex=0;;){const s=Ho.exec(n),a=Ho.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Rd(t,c===void 0?new kg(o,i,e):new Fg(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Bg(o),Rd(t,d)),t=d}}}class Ss{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Og(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Cd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Hg=37297;let zg=0;function Gg(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Id=new ke;function Vg(i){Qe._getMatrix(Id,Qe.workingColorSpace,i);const e=`mat3( ${Id.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Gg(i.getShaderSource(e),a)}else return r}function Wg(i,e){const t=Vg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xg(i,e){let t;switch(e){case Mh:t="Linear";break;case Eh:t="Reinhard";break;case Th:t="Cineon";break;case pc:t="ACESFilmic";break;case Ah:t="AgX";break;case Rh:t="Neutral";break;case wh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ms=new G;function $g(){Qe.getLuminanceCoefficients(Ms);const i=Ms.x.toFixed(4),e=Ms.y.toFixed(4),t=Ms.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function Yg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Dr(i){return i!==""}function Ld(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function zo(i){return i.replace(Kg,Jg)}const Zg=new Map;function Jg(i,e){let t=Oe[e];if(t===void 0){const n=Zg.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zo(t)}const Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(i){return i.replace(Qg,e0)}function e0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Nd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function t0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===dc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function n0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ii:case Pi:e="ENVMAP_TYPE_CUBE";break;case $r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Pi:e="ENVMAP_MODE_REFRACTION";break}return e}function r0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fc:e="ENVMAP_BLENDING_MULTIPLY";break;case yh:e="ENVMAP_BLENDING_MIX";break;case Sh:e="ENVMAP_BLENDING_ADD";break}return e}function s0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function a0(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=t0(t),c=n0(t),h=i0(t),d=r0(t),u=s0(t),f=qg(t),g=Yg(s),_=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Dr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(m=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==qn?Xg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Wg("linearToOutputTexel",t.outputColorSpace),$g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),a=zo(a),a=Ld(a,t),a=Dd(a,t),o=zo(o),o=Ld(o,t),o=Dd(o,t),a=Ud(a),o=Ud(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+a,v=y+p+o,w=Cd(r,r.VERTEX_SHADER,x),A=Cd(r,r.FRAGMENT_SHADER,v);r.attachShader(_,w),r.attachShader(_,A),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(P){if(i.debug.checkShaderErrors){const N=r.getProgramInfoLog(_).trim(),z=r.getShaderInfoLog(w).trim(),q=r.getShaderInfoLog(A).trim();let j=!0,X=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,w,A);else{const V=Pd(r,w,"vertex"),B=Pd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+V+`
`+B)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||q==="")&&(X=!1);X&&(P.diagnostics={runnable:j,programLog:N,vertexShader:{log:z,prefix:m},fragmentShader:{log:q,prefix:p}})}r.deleteShader(w),r.deleteShader(A),U=new Ss(r,_),E=jg(r,_)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,Hg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let o0=0;class l0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new c0(e),t.set(e,n)),n}}class c0{constructor(e){this.id=o0++,this.code=e,this.usedTimes=0}}function d0(i,e,t,n,r,s,a){const o=new Bc,l=new l0,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,M,P,N,z){const q=N.fog,j=z.geometry,X=E.isMeshStandardMaterial?N.environment:null,V=(E.isMeshStandardMaterial?t:e).get(E.envMap||X),B=V&&V.mapping===$r?V.image.height:null,te=g[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const se=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,me=se!==void 0?se.length:0;let Re=0;j.morphAttributes.position!==void 0&&(Re=1),j.morphAttributes.normal!==void 0&&(Re=2),j.morphAttributes.color!==void 0&&(Re=3);let Ve,Z,re,ge;if(te){const ot=yn[te];Ve=ot.vertexShader,Z=ot.fragmentShader}else Ve=E.vertexShader,Z=E.fragmentShader,l.update(E),re=l.getVertexShaderID(E),ge=l.getFragmentShaderID(E);const le=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Xe=z.isInstancedMesh===!0,Ae=z.isBatchedMesh===!0,ht=!!E.map,dt=!!E.matcap,He=!!V,I=!!E.aoMap,Ne=!!E.lightMap,Se=!!E.bumpMap,Ce=!!E.normalMap,Me=!!E.displacementMap,We=!!E.emissiveMap,ye=!!E.metalnessMap,T=!!E.roughnessMap,b=E.anisotropy>0,O=E.clearcoat>0,J=E.dispersion>0,Q=E.iridescence>0,K=E.sheen>0,ce=E.transmission>0,ae=b&&!!E.anisotropyMap,de=O&&!!E.clearcoatMap,$e=O&&!!E.clearcoatNormalMap,ne=O&&!!E.clearcoatRoughnessMap,_e=Q&&!!E.iridescenceMap,Ie=Q&&!!E.iridescenceThicknessMap,Pe=K&&!!E.sheenColorMap,ve=K&&!!E.sheenRoughnessMap,Ze=!!E.specularMap,ze=!!E.specularColorMap,ut=!!E.specularIntensityMap,D=ce&&!!E.transmissionMap,ue=ce&&!!E.thicknessMap,Y=!!E.gradientMap,ee=!!E.alphaMap,pe=E.alphaTest>0,fe=!!E.alphaHash,Be=!!E.extensions;let _t=qn;E.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(_t=i.toneMapping);const Ut={shaderID:te,shaderType:E.type,shaderName:E.name,vertexShader:Ve,fragmentShader:Z,defines:E.defines,customVertexShaderID:re,customFragmentShaderID:ge,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ae,batchingColor:Ae&&z._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&z.instanceColor!==null,instancingMorph:Xe&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ni,alphaToCoverage:!!E.alphaToCoverage,map:ht,matcap:dt,envMap:He,envMapMode:He&&V.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:Ne,bumpMap:Se,normalMap:Ce,displacementMap:u&&Me,emissiveMap:We,normalMapObjectSpace:Ce&&E.normalMapType===Dh,normalMapTangentSpace:Ce&&E.normalMapType===Lh,metalnessMap:ye,roughnessMap:T,anisotropy:b,anisotropyMap:ae,clearcoat:O,clearcoatMap:de,clearcoatNormalMap:$e,clearcoatRoughnessMap:ne,dispersion:J,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:Ie,sheen:K,sheenColorMap:Pe,sheenRoughnessMap:ve,specularMap:Ze,specularColorMap:ze,specularIntensityMap:ut,transmission:ce,transmissionMap:D,thicknessMap:ue,gradientMap:Y,opaque:E.transparent===!1&&E.blending===Ri&&E.alphaToCoverage===!1,alphaMap:ee,alphaTest:pe,alphaHash:fe,combine:E.combine,mapUv:ht&&_(E.map.channel),aoMapUv:I&&_(E.aoMap.channel),lightMapUv:Ne&&_(E.lightMap.channel),bumpMapUv:Se&&_(E.bumpMap.channel),normalMapUv:Ce&&_(E.normalMap.channel),displacementMapUv:Me&&_(E.displacementMap.channel),emissiveMapUv:We&&_(E.emissiveMap.channel),metalnessMapUv:ye&&_(E.metalnessMap.channel),roughnessMapUv:T&&_(E.roughnessMap.channel),anisotropyMapUv:ae&&_(E.anisotropyMap.channel),clearcoatMapUv:de&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(E.sheenRoughnessMap.channel),specularMapUv:Ze&&_(E.specularMap.channel),specularColorMapUv:ze&&_(E.specularColorMap.channel),specularIntensityMapUv:ut&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:ue&&_(E.thicknessMap.channel),alphaMapUv:ee&&_(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ce||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(ht||ee),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ee,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:ht&&E.map.isVideoTexture===!0&&Qe.getTransfer(E.map.colorSpace)===lt,decodeVideoTextureEmissive:We&&E.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(E.emissiveMap.colorSpace)===lt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Vt,flipSided:E.side===Bt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Be&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&E.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function p(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)M.push(P),M.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(y(M,E),x(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function y(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function x(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){const M=g[E.type];let P;if(M){const N=yn[M];P=hf.clone(N.uniforms)}else P=E.uniforms;return P}function w(E,M){let P;for(let N=0,z=h.length;N<z;N++){const q=h[N];if(q.cacheKey===M){P=q,++P.usedTimes;break}}return P===void 0&&(P=new a0(i,M,E,s),h.push(P)),P}function A(E){if(--E.usedTimes===0){const M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:U}}function u0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function h0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fd(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,u,f,g,_,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),e++,p}function o(d,u,f,g,_,m){const p=a(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(d,u,f,g,_,m){const p=a(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||h0),n.length>1&&n.sort(u||kd),r.length>1&&r.sort(u||kd)}function h(){for(let d=e,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function f0(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Fd,i.set(n,[a])):r>=s.length?(a=new Fd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function p0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Ge};break;case"SpotLight":t={position:new G,direction:new G,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function m0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let g0=0;function _0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function b0(i){const e=new p0,t=m0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);const r=new G,s=new mt,a=new mt;function o(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,x=0,v=0,w=0,A=0,R=0;c.sort(_0);for(let E=0,M=c.length;E<M;E++){const P=c[E],N=P.color,z=P.intensity,q=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*z,d+=N.g*z,u+=N.b*z;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],z);R++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,B=t.get(P);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=X,f++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(N).multiplyScalar(z),X.distance=q,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[_]=X;const V=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,V.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=V.matrix,P.castShadow){const B=t.get(P);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=j,v++}_++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(N).multiplyScalar(z),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const V=P.shadow,B=t.get(P);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=X,g++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(z),X.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==y||U.numPointShadows!==x||U.numSpotShadows!==v||U.numSpotMaps!==w||U.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,U.directionalLength=f,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=y,U.numPointShadows=x,U.numSpotShadows=v,U.numSpotMaps=w,U.numLightProbes=R,n.version=g0++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Bd(i){const e=new b0(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function v0(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Bd(i),e.set(r,[o])):s>=a.length?(o=new Bd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const x0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y0=`uniform sampler2D shadow_pass;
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
}`;function S0(i,e,t){let n=new Co;const r=new tt,s=new tt,a=new pt,o=new Sf({depthPacking:Ph}),l=new Mf,c={},h=t.maxTextureSize,d={[Xn]:Bt,[Bt]:Xn,[Vt]:Vt},u=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:x0,fragmentShader:y0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new xn;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new yt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let p=this.type;this.render=function(A,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending($n),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=p!==wn&&this.type===wn,q=p===wn&&this.type!==wn;for(let j=0,X=A.length;j<X;j++){const V=A[j],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const te=B.getFrameExtents();if(r.multiply(te),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/te.x),r.x=s.x*te.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/te.y),r.y=s.y*te.y,B.mapSize.y=s.y)),B.map===null||z===!0||q===!0){const me=this.type!==wn?{minFilter:rn,magFilter:rn}:{};B.map!==null&&B.map.dispose(),B.map=new di(r.x,r.y,me),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const se=B.getViewportCount();for(let me=0;me<se;me++){const Re=B.getViewport(me);a.set(s.x*Re.x,s.y*Re.y,s.x*Re.z,s.y*Re.w),N.viewport(a),B.updateMatrices(V,me),n=B.getFrustum(),v(R,U,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===wn&&y(B,U),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,P)};function y(A,R){const U=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new di(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,U,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,U,f,_,null)}function x(A,R,U,E){let M=null;const P=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=U.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const N=M.uuid,z=R.uuid;let q=c[N];q===void 0&&(q={},c[N]=q);let j=q[z];j===void 0&&(j=M.clone(),q[z]=j,R.addEventListener("dispose",w)),M=j}if(M.visible=R.visible,M.wireframe=R.wireframe,E===wn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:d[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=i.properties.get(M);N.light=U}return M}function v(A,R,U,E,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===wn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);const z=e.update(A),q=A.material;if(Array.isArray(q)){const j=z.groups;for(let X=0,V=j.length;X<V;X++){const B=j[X],te=q[B.materialIndex];if(te&&te.visible){const se=x(A,te,E,M);A.onBeforeShadow(i,A,R,U,z,se,B),i.renderBufferDirect(U,null,z,se,A,B),A.onAfterShadow(i,A,R,U,z,se,B)}}}else if(q.visible){const j=x(A,q,E,M);A.onBeforeShadow(i,A,R,U,z,j,null),i.renderBufferDirect(U,null,z,j,A,null),A.onAfterShadow(i,A,R,U,z,j,null)}}const N=A.children;for(let z=0,q=N.length;z<q;z++)v(N[z],R,U,E,M)}function w(A){A.target.removeEventListener("dispose",w);for(const U in c){const E=c[U],M=A.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const M0={[ua]:ha,[fa]:ga,[pa]:_a,[Ci]:ma,[ha]:ua,[ga]:fa,[_a]:pa,[ma]:Ci};function E0(i,e){function t(){let D=!1;const ue=new pt;let Y=null;const ee=new pt(0,0,0,0);return{setMask:function(pe){Y!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),Y=pe)},setLocked:function(pe){D=pe},setClear:function(pe,fe,Be,_t,Ut){Ut===!0&&(pe*=_t,fe*=_t,Be*=_t),ue.set(pe,fe,Be,_t),ee.equals(ue)===!1&&(i.clearColor(pe,fe,Be,_t),ee.copy(ue))},reset:function(){D=!1,Y=null,ee.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,Y=null,ee=null,pe=null;return{setReversed:function(fe){if(ue!==fe){const Be=e.get("EXT_clip_control");ue?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);const _t=pe;pe=null,this.setClear(_t)}ue=fe},getReversed:function(){return ue},setTest:function(fe){fe?le(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(fe){Y!==fe&&!D&&(i.depthMask(fe),Y=fe)},setFunc:function(fe){if(ue&&(fe=M0[fe]),ee!==fe){switch(fe){case ua:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case fa:i.depthFunc(i.LESS);break;case Ci:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case ga:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=fe}},setLocked:function(fe){D=fe},setClear:function(fe){pe!==fe&&(ue&&(fe=1-fe),i.clearDepth(fe),pe=fe)},reset:function(){D=!1,Y=null,ee=null,pe=null,ue=!1}}}function r(){let D=!1,ue=null,Y=null,ee=null,pe=null,fe=null,Be=null,_t=null,Ut=null;return{setTest:function(ot){D||(ot?le(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(ot){ue!==ot&&!D&&(i.stencilMask(ot),ue=ot)},setFunc:function(ot,hn,zn){(Y!==ot||ee!==hn||pe!==zn)&&(i.stencilFunc(ot,hn,zn),Y=ot,ee=hn,pe=zn)},setOp:function(ot,hn,zn){(fe!==ot||Be!==hn||_t!==zn)&&(i.stencilOp(ot,hn,zn),fe=ot,Be=hn,_t=zn)},setLocked:function(ot){D=ot},setClear:function(ot){Ut!==ot&&(i.clearStencil(ot),Ut=ot)},reset:function(){D=!1,ue=null,Y=null,ee=null,pe=null,fe=null,Be=null,_t=null,Ut=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,v=null,w=null,A=null,R=new Ge(0,0,0),U=0,E=!1,M=null,P=null,N=null,z=null,q=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,V=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),X=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),X=V>=2);let te=null,se={};const me=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),Ve=new pt().fromArray(me),Z=new pt().fromArray(Re);function re(D,ue,Y,ee){const pe=new Uint8Array(4),fe=i.createTexture();i.bindTexture(D,fe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Y;Be++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ue+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return fe}const ge={};ge[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(Ci),Se(!1),Ce(lc),le(i.CULL_FACE),I($n);function le(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ee(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Xe(D,ue){return d[D]!==ue?(i.bindFramebuffer(D,ue),d[D]=ue,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ue),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ae(D,ue){let Y=f,ee=!1;if(D){Y=u.get(ue),Y===void 0&&(Y=[],u.set(ue,Y));const pe=D.textures;if(Y.length!==pe.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Be=pe.length;fe<Be;fe++)Y[fe]=i.COLOR_ATTACHMENT0+fe;Y.length=pe.length,ee=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ee=!0);ee&&i.drawBuffers(Y)}function ht(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const dt={[oi]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[sh]:i.FUNC_REVERSE_SUBTRACT};dt[ah]=i.MIN,dt[oh]=i.MAX;const He={[lh]:i.ZERO,[ch]:i.ONE,[dh]:i.SRC_COLOR,[ca]:i.SRC_ALPHA,[gh]:i.SRC_ALPHA_SATURATE,[ph]:i.DST_COLOR,[hh]:i.DST_ALPHA,[uh]:i.ONE_MINUS_SRC_COLOR,[da]:i.ONE_MINUS_SRC_ALPHA,[mh]:i.ONE_MINUS_DST_COLOR,[fh]:i.ONE_MINUS_DST_ALPHA,[_h]:i.CONSTANT_COLOR,[bh]:i.ONE_MINUS_CONSTANT_COLOR,[vh]:i.CONSTANT_ALPHA,[xh]:i.ONE_MINUS_CONSTANT_ALPHA};function I(D,ue,Y,ee,pe,fe,Be,_t,Ut,ot){if(D===$n){_===!0&&(Ee(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),D!==ih){if(D!==m||ot!==E){if((p!==oi||v!==oi)&&(i.blendEquation(i.FUNC_ADD),p=oi,v=oi),ot)switch(D){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,x=null,w=null,A=null,R.set(0,0,0),U=0,m=D,E=ot}return}pe=pe||ue,fe=fe||Y,Be=Be||ee,(ue!==p||pe!==v)&&(i.blendEquationSeparate(dt[ue],dt[pe]),p=ue,v=pe),(Y!==y||ee!==x||fe!==w||Be!==A)&&(i.blendFuncSeparate(He[Y],He[ee],He[fe],He[Be]),y=Y,x=ee,w=fe,A=Be),(_t.equals(R)===!1||Ut!==U)&&(i.blendColor(_t.r,_t.g,_t.b,Ut),R.copy(_t),U=Ut),m=D,E=!1}function Ne(D,ue){D.side===Vt?Ee(i.CULL_FACE):le(i.CULL_FACE);let Y=D.side===Bt;ue&&(Y=!Y),Se(Y),D.blending===Ri&&D.transparent===!1?I($n):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const ee=D.stencilWrite;o.setTest(ee),ee&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),We(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function Ce(D){D!==th?(le(i.CULL_FACE),D!==P&&(D===lc?i.cullFace(i.BACK):D===nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),P=D}function Me(D){D!==N&&(X&&i.lineWidth(D),N=D)}function We(D,ue,Y){D?(le(i.POLYGON_OFFSET_FILL),(z!==ue||q!==Y)&&(i.polygonOffset(ue,Y),z=ue,q=Y)):Ee(i.POLYGON_OFFSET_FILL)}function ye(D){D?le(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function T(D){D===void 0&&(D=i.TEXTURE0+j-1),te!==D&&(i.activeTexture(D),te=D)}function b(D,ue,Y){Y===void 0&&(te===null?Y=i.TEXTURE0+j-1:Y=te);let ee=se[Y];ee===void 0&&(ee={type:void 0,texture:void 0},se[Y]=ee),(ee.type!==D||ee.texture!==ue)&&(te!==Y&&(i.activeTexture(Y),te=Y),i.bindTexture(D,ue||ge[D]),ee.type=D,ee.texture=ue)}function O(){const D=se[te];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $e(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(D){Ve.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ve.copy(D))}function ve(D){Z.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function Ze(D,ue){let Y=c.get(ue);Y===void 0&&(Y=new WeakMap,c.set(ue,Y));let ee=Y.get(D);ee===void 0&&(ee=i.getUniformBlockIndex(ue,D.name),Y.set(D,ee))}function ze(D,ue){const ee=c.get(ue).get(D);l.get(ue)!==ee&&(i.uniformBlockBinding(ue,ee,D.__bindingPointIndex),l.set(ue,ee))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,se={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,x=null,v=null,w=null,A=null,R=new Ge(0,0,0),U=0,E=!1,M=null,P=null,N=null,z=null,q=null,Ve.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:Ee,bindFramebuffer:Xe,drawBuffers:Ae,useProgram:ht,setBlending:I,setMaterial:Ne,setFlipSided:Se,setCullFace:Ce,setLineWidth:Me,setPolygonOffset:We,setScissorTest:ye,activeTexture:T,bindTexture:b,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:_e,texImage3D:Ie,updateUBOMapping:Ze,uniformBlockBinding:ze,texStorage2D:$e,texStorage3D:ne,texSubImage2D:K,texSubImage3D:ce,compressedTexSubImage2D:ae,compressedTexSubImage3D:de,scissor:Pe,viewport:ve,reset:ut}}function T0(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return f?new OffscreenCanvas(T,b):Mr("canvas")}function _(T,b,O){let J=1;const Q=ye(T);if((Q.width>O||Q.height>O)&&(J=O/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const K=Math.floor(J*Q.width),ce=Math.floor(J*Q.height);d===void 0&&(d=g(K,ce));const ae=b?g(K,ce):d;return ae.width=K,ae.height=ce,ae.getContext("2d").drawImage(T,0,0,K,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+ce+")."),ae}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(T,b,O,J,Q=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=b;if(b===i.RED&&(O===i.FLOAT&&(K=i.R32F),O===i.HALF_FLOAT&&(K=i.R16F),O===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.R8UI),O===i.UNSIGNED_SHORT&&(K=i.R16UI),O===i.UNSIGNED_INT&&(K=i.R32UI),O===i.BYTE&&(K=i.R8I),O===i.SHORT&&(K=i.R16I),O===i.INT&&(K=i.R32I)),b===i.RG&&(O===i.FLOAT&&(K=i.RG32F),O===i.HALF_FLOAT&&(K=i.RG16F),O===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RG8UI),O===i.UNSIGNED_SHORT&&(K=i.RG16UI),O===i.UNSIGNED_INT&&(K=i.RG32UI),O===i.BYTE&&(K=i.RG8I),O===i.SHORT&&(K=i.RG16I),O===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGB8UI),O===i.UNSIGNED_SHORT&&(K=i.RGB16UI),O===i.UNSIGNED_INT&&(K=i.RGB32UI),O===i.BYTE&&(K=i.RGB8I),O===i.SHORT&&(K=i.RGB16I),O===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),O===i.UNSIGNED_INT&&(K=i.RGBA32UI),O===i.BYTE&&(K=i.RGBA8I),O===i.SHORT&&(K=i.RGBA16I),O===i.INT&&(K=i.RGBA32I)),b===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){const ce=Q?Qr:Qe.getTransfer(J);O===i.FLOAT&&(K=i.RGBA32F),O===i.HALF_FLOAT&&(K=i.RGBA16F),O===i.UNSIGNED_BYTE&&(K=ce===lt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(T,b){let O;return T?b===null||b===li||b===Li?O=i.DEPTH24_STENCIL8:b===Cn?O=i.DEPTH32F_STENCIL8:b===vr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===li||b===Li?O=i.DEPTH_COMPONENT24:b===Cn?O=i.DEPTH_COMPONENT32F:b===vr&&(O=i.DEPTH_COMPONENT16),O}function w(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==rn&&T.minFilter!==sn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function A(T){const b=T.target;b.removeEventListener("dispose",A),U(b),b.isVideoTexture&&h.delete(b)}function R(T){const b=T.target;b.removeEventListener("dispose",R),M(b)}function U(T){const b=n.get(T);if(b.__webglInit===void 0)return;const O=T.source,J=u.get(O);if(J){const Q=J[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(T),Object.keys(J).length===0&&u.delete(O)}n.remove(T)}function E(T){const b=n.get(T);i.deleteTexture(b.__webglTexture);const O=T.source,J=u.get(O);delete J[b.__cacheKey],a.memory.textures--}function M(T){const b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let Q=0;Q<b.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=T.textures;for(let J=0,Q=O.length;J<Q;J++){const K=n.get(O[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(O[J])}n.remove(T)}let P=0;function N(){P=0}function z(){const T=P;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),P+=1,T}function q(T){const b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function j(T,b){const O=n.get(T);if(T.isVideoTexture&&Me(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,T,b);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function X(T,b){const O=n.get(T);if(T.version>0&&O.__version!==T.version){Z(O,T,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function V(T,b){const O=n.get(T);if(T.version>0&&O.__version!==T.version){Z(O,T,b);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function B(T,b){const O=n.get(T);if(T.version>0&&O.__version!==T.version){re(O,T,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}const te={[xa]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},se={[rn]:i.NEAREST,[Ch]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},me={[Uh]:i.NEVER,[Hh]:i.ALWAYS,[Nh]:i.LESS,[Ac]:i.LEQUAL,[kh]:i.EQUAL,[Oh]:i.GEQUAL,[Fh]:i.GREATER,[Bh]:i.NOTEQUAL};function Re(T,b){if(b.type===Cn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===sn||b.magFilter===Sa||b.magFilter===qr||b.magFilter===Yn||b.minFilter===sn||b.minFilter===Sa||b.minFilter===qr||b.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,te[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,te[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,te[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,se[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,se[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==qr&&b.minFilter!==Yn||b.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ve(T,b){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",A));const J=b.source;let Q=u.get(J);Q===void 0&&(Q={},u.set(J,Q));const K=q(b);if(K!==T.__cacheKey){Q[K]===void 0&&(Q[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[K].usedTimes++;const ce=Q[T.__cacheKey];ce!==void 0&&(Q[T.__cacheKey].usedTimes--,ce.usedTimes===0&&E(b)),T.__cacheKey=K,T.__webglTexture=Q[K].texture}return O}function Z(T,b,O){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);const Q=Ve(T,b),K=b.source;t.bindTexture(J,T.__webglTexture,i.TEXTURE0+O);const ce=n.get(K);if(K.version!==ce.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);const ae=Qe.getPrimaries(Qe.workingColorSpace),de=b.colorSpace===jn?null:Qe.getPrimaries(b.colorSpace),$e=b.colorSpace===jn||ae===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ne=_(b.image,!1,r.maxTextureSize);ne=We(b,ne);const _e=s.convert(b.format,b.colorSpace),Ie=s.convert(b.type);let Pe=x(b.internalFormat,_e,Ie,b.colorSpace,b.isVideoTexture);Re(J,b);let ve;const Ze=b.mipmaps,ze=b.isVideoTexture!==!0,ut=ce.__version===void 0||Q===!0,D=K.dataReady,ue=w(b,ne);if(b.isDepthTexture)Pe=v(b.format===Ui,b.type),ut&&(ze?t.texStorage2D(i.TEXTURE_2D,1,Pe,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ne.width,ne.height,0,_e,Ie,null));else if(b.isDataTexture)if(Ze.length>0){ze&&ut&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Ze[0].width,Ze[0].height);for(let Y=0,ee=Ze.length;Y<ee;Y++)ve=Ze[Y],ze?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ve.width,ve.height,_e,Ie,ve.data):t.texImage2D(i.TEXTURE_2D,Y,Pe,ve.width,ve.height,0,_e,Ie,ve.data);b.generateMipmaps=!1}else ze?(ut&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,ne.width,ne.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,_e,Ie,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,ne.width,ne.height,0,_e,Ie,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ze&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,Ze[0].width,Ze[0].height,ne.depth);for(let Y=0,ee=Ze.length;Y<ee;Y++)if(ve=Ze[Y],b.format!==an)if(_e!==null)if(ze){if(D)if(b.layerUpdates.size>0){const pe=cd(ve.width,ve.height,b.format,b.type);for(const fe of b.layerUpdates){const Be=ve.data.subarray(fe*pe/ve.data.BYTES_PER_ELEMENT,(fe+1)*pe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,fe,ve.width,ve.height,1,_e,Be)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ve.width,ve.height,ne.depth,_e,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Pe,ve.width,ve.height,ne.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ve.width,ve.height,ne.depth,_e,Ie,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Pe,ve.width,ve.height,ne.depth,0,_e,Ie,ve.data)}else{ze&&ut&&t.texStorage2D(i.TEXTURE_2D,ue,Pe,Ze[0].width,Ze[0].height);for(let Y=0,ee=Ze.length;Y<ee;Y++)ve=Ze[Y],b.format!==an?_e!==null?ze?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,ve.width,ve.height,_e,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Pe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ve.width,ve.height,_e,Ie,ve.data):t.texImage2D(i.TEXTURE_2D,Y,Pe,ve.width,ve.height,0,_e,Ie,ve.data)}else if(b.isDataArrayTexture)if(ze){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Pe,ne.width,ne.height,ne.depth),D)if(b.layerUpdates.size>0){const Y=cd(ne.width,ne.height,b.format,b.type);for(const ee of b.layerUpdates){const pe=ne.data.subarray(ee*Y/ne.data.BYTES_PER_ELEMENT,(ee+1)*Y/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ne.width,ne.height,1,_e,Ie,pe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,Ie,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ne.width,ne.height,ne.depth,0,_e,Ie,ne.data);else if(b.isData3DTexture)ze?(ut&&t.texStorage3D(i.TEXTURE_3D,ue,Pe,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,Ie,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ne.width,ne.height,ne.depth,0,_e,Ie,ne.data);else if(b.isFramebufferTexture){if(ut)if(ze)t.texStorage2D(i.TEXTURE_2D,ue,Pe,ne.width,ne.height);else{let Y=ne.width,ee=ne.height;for(let pe=0;pe<ue;pe++)t.texImage2D(i.TEXTURE_2D,pe,Pe,Y,ee,0,_e,Ie,null),Y>>=1,ee>>=1}}else if(Ze.length>0){if(ze&&ut){const Y=ye(Ze[0]);t.texStorage2D(i.TEXTURE_2D,ue,Pe,Y.width,Y.height)}for(let Y=0,ee=Ze.length;Y<ee;Y++)ve=Ze[Y],ze?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,_e,Ie,ve):t.texImage2D(i.TEXTURE_2D,Y,Pe,_e,Ie,ve);b.generateMipmaps=!1}else if(ze){if(ut){const Y=ye(ne);t.texStorage2D(i.TEXTURE_2D,ue,Pe,Y.width,Y.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ie,ne)}else t.texImage2D(i.TEXTURE_2D,0,Pe,_e,Ie,ne);m(b)&&p(J),ce.__version=K.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function re(T,b,O){if(b.image.length!==6)return;const J=Ve(T,b),Q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const K=n.get(Q);if(Q.version!==K.__version||J===!0){t.activeTexture(i.TEXTURE0+O);const ce=Qe.getPrimaries(Qe.workingColorSpace),ae=b.colorSpace===jn?null:Qe.getPrimaries(b.colorSpace),de=b.colorSpace===jn||ce===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const $e=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let ee=0;ee<6;ee++)!$e&&!ne?_e[ee]=_(b.image[ee],!0,r.maxCubemapSize):_e[ee]=ne?b.image[ee].image:b.image[ee],_e[ee]=We(b,_e[ee]);const Ie=_e[0],Pe=s.convert(b.format,b.colorSpace),ve=s.convert(b.type),Ze=x(b.internalFormat,Pe,ve,b.colorSpace),ze=b.isVideoTexture!==!0,ut=K.__version===void 0||J===!0,D=Q.dataReady;let ue=w(b,Ie);Re(i.TEXTURE_CUBE_MAP,b);let Y;if($e){ze&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ze,Ie.width,Ie.height);for(let ee=0;ee<6;ee++){Y=_e[ee].mipmaps;for(let pe=0;pe<Y.length;pe++){const fe=Y[pe];b.format!==an?Pe!==null?ze?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,0,0,fe.width,fe.height,Pe,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,Ze,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,0,0,fe.width,fe.height,Pe,ve,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,Ze,fe.width,fe.height,0,Pe,ve,fe.data)}}}else{if(Y=b.mipmaps,ze&&ut){Y.length>0&&ue++;const ee=ye(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ze,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ne){ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,_e[ee].width,_e[ee].height,Pe,ve,_e[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ze,_e[ee].width,_e[ee].height,0,Pe,ve,_e[ee].data);for(let pe=0;pe<Y.length;pe++){const Be=Y[pe].image[ee].image;ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,0,0,Be.width,Be.height,Pe,ve,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,Ze,Be.width,Be.height,0,Pe,ve,Be.data)}}else{ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Pe,ve,_e[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ze,Pe,ve,_e[ee]);for(let pe=0;pe<Y.length;pe++){const fe=Y[pe];ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,0,0,Pe,ve,fe.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,Ze,Pe,ve,fe.image[ee])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=Q.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ge(T,b,O,J,Q,K){const ce=s.convert(O.format,O.colorSpace),ae=s.convert(O.type),de=x(O.internalFormat,ce,ae,O.colorSpace),$e=n.get(b),ne=n.get(O);if(ne.__renderTarget=b,!$e.__hasExternalTextures){const _e=Math.max(1,b.width>>K),Ie=Math.max(1,b.height>>K);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,de,_e,Ie,b.depth,0,ce,ae,null):t.texImage2D(Q,K,de,_e,Ie,0,ce,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,ne.__webglTexture,0,Se(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,ne.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(T,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){const J=b.depthTexture,Q=J&&J.isDepthTexture?J.type:null,K=v(b.stencilBuffer,Q),ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=Se(b);Ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,K,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,T)}else{const J=b.textures;for(let Q=0;Q<J.length;Q++){const K=J[Q],ce=s.convert(K.format,K.colorSpace),ae=s.convert(K.type),de=x(K.internalFormat,ce,ae,K.colorSpace),$e=Se(b);O&&Ce(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,de,b.width,b.height):Ce(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,de,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,de,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);const Q=J.__webglTexture,K=Se(b);if(b.depthTexture.format===Di)Ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Ui)Ce(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Xe(T){const b=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){const J=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=J}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ee(b.__webglFramebuffer,T)}else if(O){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),le(b.__webglDepthbuffer[J],T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),le(b.__webglDepthbuffer,T,!1);else{const J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(T,b,O){const J=n.get(T);b!==void 0&&ge(J.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Xe(T)}function ht(T){const b=T.texture,O=n.get(T),J=n.get(b);T.addEventListener("dispose",R);const Q=T.textures,K=T.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),K){O.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ae]=[];for(let de=0;de<b.mipmaps.length;de++)O.__webglFramebuffer[ae][de]=i.createFramebuffer()}else O.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ae=0;ae<b.mipmaps.length;ae++)O.__webglFramebuffer[ae]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ce)for(let ae=0,de=Q.length;ae<de;ae++){const $e=n.get(Q[ae]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Ce(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ae=0;ae<Q.length;ae++){const de=Q[ae];O.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);const $e=s.convert(de.format,de.colorSpace),ne=s.convert(de.type),_e=x(de.internalFormat,$e,ne,de.colorSpace,T.isXRRenderTarget===!0),Ie=Se(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,_e,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,O.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),le(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Re(i.TEXTURE_CUBE_MAP,b);for(let ae=0;ae<6;ae++)if(b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)ge(O.__webglFramebuffer[ae][de],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,de);else ge(O.__webglFramebuffer[ae],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let ae=0,de=Q.length;ae<de;ae++){const $e=Q[ae],ne=n.get($e);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),Re(i.TEXTURE_2D,$e),ge(O.__webglFramebuffer,T,$e,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,0),m($e)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ae=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,J.__webglTexture),Re(ae,b),b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)ge(O.__webglFramebuffer[de],T,b,i.COLOR_ATTACHMENT0,ae,de);else ge(O.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,ae,0);m(b)&&p(ae),t.unbindTexture()}T.depthBuffer&&Xe(T)}function dt(T){const b=T.textures;for(let O=0,J=b.length;O<J;O++){const Q=b[O];if(m(Q)){const K=y(T),ce=n.get(Q).__webglTexture;t.bindTexture(K,ce),p(K),t.unbindTexture()}}}const He=[],I=[];function Ne(T){if(T.samples>0){if(Ce(T)===!1){const b=T.textures,O=T.width,J=T.height;let Q=i.COLOR_BUFFER_BIT;const K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(T),ae=b.length>1;if(ae)for(let de=0;de<b.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let de=0;de<b.length;de++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[de]);const $e=n.get(b[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,Q,i.NEAREST),l===!0&&(He.length=0,I.length=0,He.push(i.COLOR_ATTACHMENT0+de),T.depthBuffer&&T.resolveDepthBuffer===!1&&(He.push(K),I.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let de=0;de<b.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ce.__webglColorRenderbuffer[de]);const $e=n.get(b[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Se(T){return Math.min(r.maxSamples,T.samples)}function Ce(T){const b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Me(T){const b=a.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function We(T,b){const O=T.colorSpace,J=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Ni&&O!==jn&&(Qe.getTransfer(O)===lt?(J!==an||Q!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function ye(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=Ae,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ce}function w0(i,e){function t(n,r=jn){let s;const a=Qe.getTransfer(r);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.BYTE;if(n===_c)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===xr)return i.HALF_FLOAT;if(n===vc)return i.ALPHA;if(n===xc)return i.RGB;if(n===an)return i.RGBA;if(n===yc)return i.LUMINANCE;if(n===Sc)return i.LUMINANCE_ALPHA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===Ec)return i.RG;if(n===Aa)return i.RG_INTEGER;if(n===Ra)return i.RGBA_INTEGER;if(n===Yr||n===jr||n===Kr||n===Zr)if(a===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Yr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Yr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Ia||n===Pa||n===La)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ca)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Ua||n===Na)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Da||n===Ua)return a===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Na)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===Fa||n===Ba||n===Oa||n===Ha||n===za||n===Ga||n===Va||n===Wa||n===Xa||n===$a||n===qa||n===Ya||n===ja)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ka)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oa)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===za)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jr||n===Ka||n===Za)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Jr)return a===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ja||n===Qa||n===eo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Jr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ja)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const A0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R0=`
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

}`;class C0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Pt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ti({vertexShader:A0,fragmentShader:R0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I0 extends Fi{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=new C0,m=t.getContextAttributes();let p=null,y=null;const x=[],v=[],w=new tt;let A=null;const R=new Jt;R.viewport=new pt;const U=new Jt;U.viewport=new pt;const E=[R,U],M=new Pf;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=x[Z];return re===void 0&&(re=new wo,x[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=x[Z];return re===void 0&&(re=new wo,x[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=x[Z];return re===void 0&&(re=new wo,x[Z]=re),re.getHandSpace()};function z(Z){const re=v.indexOf(Z.inputSource);if(re===-1)return;const ge=x[re];ge!==void 0&&(ge.update(Z.inputSource,Z.frame,c||a),ge.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",j);for(let Z=0;Z<x.length;Z++){const re=v[Z];re!==null&&(v[Z]=null,x[Z].disconnect(re))}P=null,N=null,_.reset(),e.setRenderTarget(p),f=null,u=null,d=null,r=null,y=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",q),r.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,le=null,Ee=null;m.depth&&(Ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?Ui:Di,le=m.stencil?Li:li);const Xe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(Xe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new di(u.textureWidth,u.textureHeight,{format:an,type:Rn,depthTexture:new nd(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new di(f.framebufferWidth,f.framebufferHeight,{format:an,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ve.setContext(r),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(Z){for(let re=0;re<Z.removed.length;re++){const ge=Z.removed[re],le=v.indexOf(ge);le>=0&&(v[le]=null,x[le].disconnect(ge))}for(let re=0;re<Z.added.length;re++){const ge=Z.added[re];let le=v.indexOf(ge);if(le===-1){for(let Xe=0;Xe<x.length;Xe++)if(Xe>=v.length){v.push(ge),le=Xe;break}else if(v[Xe]===null){v[Xe]=ge,le=Xe;break}if(le===-1)break}const Ee=x[le];Ee&&Ee.connect(ge)}}const X=new G,V=new G;function B(Z,re,ge){X.setFromMatrixPosition(re.matrixWorld),V.setFromMatrixPosition(ge.matrixWorld);const le=X.distanceTo(V),Ee=re.projectionMatrix.elements,Xe=ge.projectionMatrix.elements,Ae=Ee[14]/(Ee[10]-1),ht=Ee[14]/(Ee[10]+1),dt=(Ee[9]+1)/Ee[5],He=(Ee[9]-1)/Ee[5],I=(Ee[8]-1)/Ee[0],Ne=(Xe[8]+1)/Xe[0],Se=Ae*I,Ce=Ae*Ne,Me=le/(-I+Ne),We=Me*-I;if(re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(We),Z.translateZ(Me),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ee[10]===-1)Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const ye=Ae+Me,T=ht+Me,b=Se-We,O=Ce+(le-We),J=dt*ht/T*ye,Q=He*ht/T*ye;Z.projectionMatrix.makePerspective(b,O,J,Q,ye,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function te(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let re=Z.near,ge=Z.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),M.near=U.near=R.near=re,M.far=U.far=R.far=ge,(P!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,N=M.far),R.layers.mask=Z.layers.mask|2,U.layers.mask=Z.layers.mask|4,M.layers.mask=R.layers.mask|U.layers.mask;const le=Z.parent,Ee=M.cameras;te(M,le);for(let Xe=0;Xe<Ee.length;Xe++)te(Ee[Xe],le);Ee.length===2?B(M,R,U):M.projectionMatrix.copy(R.projectionMatrix),se(Z,M,le)};function se(Z,re,ge){ge===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(ge.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=no*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let me=null;function Re(Z,re){if(h=re.getViewerPose(c||a),g=re,h!==null){const ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let le=!1;ge.length!==M.cameras.length&&(M.cameras.length=0,le=!0);for(let Ae=0;Ae<ge.length;Ae++){const ht=ge[Ae];let dt=null;if(f!==null)dt=f.getViewport(ht);else{const I=d.getViewSubImage(u,ht);dt=I.viewport,Ae===0&&(e.setRenderTargetTextures(y,I.colorTexture,u.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(y))}let He=E[Ae];He===void 0&&(He=new Jt,He.layers.enable(Ae),He.viewport=new pt,E[Ae]=He),He.matrix.fromArray(ht.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(ht.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(dt.x,dt.y,dt.width,dt.height),Ae===0&&(M.matrix.copy(He.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),le===!0&&M.cameras.push(He)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&d){const Ae=d.getDepthInformation(ge[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(e,Ae,r.renderState)}}for(let ge=0;ge<x.length;ge++){const le=v[ge],Ee=x[ge];le!==null&&Ee!==void 0&&Ee.update(le,re,c||a)}me&&me(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}const Ve=new dd;Ve.setAnimationLoop(Re),this.setAnimationLoop=function(Z){me=Z},this.dispose=function(){}}}const vi=new Un,P0=new mt;function L0(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,v=y.envMapRotation;x&&(m.envMap.value=x,vi.copy(v),vi.x*=-1,vi.y*=-1,vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(P0.makeRotationFromEuler(vi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function D0(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function c(y,x){let v=r[y.id];v===void 0&&(g(y),v=h(y),r[y.id]=v,y.addEventListener("dispose",m));const w=x.program;n.updateUBOMapping(y,w);const A=e.render.frame;s[y.id]!==A&&(u(y),s[y.id]=A)}function h(y){const x=d();y.__bindingPointIndex=x;const v=i.createBuffer(),w=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=r[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,R=v.length;A<R;A++){const U=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,M=U.length;E<M;E++){const P=U[E];if(f(P,A,E,w)===!0){const N=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let j=0;j<z.length;j++){const X=z[j],V=_(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,N+q,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,q),q+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,x,v,w){const A=y.value,R=x+"_"+v;if(w[R]===void 0)return typeof A=="number"||typeof A=="boolean"?w[R]=A:w[R]=A.clone(),!0;{const U=w[R];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return w[R]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(y){const x=y.uniforms;let v=0;const w=16;for(let R=0,U=x.length;R<U;R++){const E=Array.isArray(x[R])?x[R]:[x[R]];for(let M=0,P=E.length;M<P;M++){const N=E[M],z=Array.isArray(N.value)?N.value:[N.value];for(let q=0,j=z.length;q<j;q++){const X=z[q],V=_(X),B=v%w,te=B%V.boundary,se=B+te;v+=te,se!==0&&w-se<V.storage&&(v+=w-se),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=V.storage}}}const A=v%w;return A>0&&(v+=w-A),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class U0{constructor(e={}){const{canvas:t=Gh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=qn,this.toneMappingExposure=1;const v=this;let w=!1,A=0,R=0,U=null,E=-1,M=null;const P=new pt,N=new pt;let z=null;const q=new Ge(0);let j=0,X=t.width,V=t.height,B=1,te=null,se=null;const me=new pt(0,0,X,V),Re=new pt(0,0,X,V);let Ve=!1;const Z=new Co;let re=!1,ge=!1;this.transmissionResolutionScale=1;const le=new mt,Ee=new mt,Xe=new G,Ae=new pt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function He(){return U===null?B:1}let I=n;function Ne(S,k){return t.getContext(S,k)}try{const S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${la}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),I===null){const k="webgl2";if(I=Ne(k,S),I===null)throw Ne(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Se,Ce,Me,We,ye,T,b,O,J,Q,K,ce,ae,de,$e,ne,_e,Ie,Pe,ve,Ze,ze,ut,D;function ue(){Se=new Wm(I),Se.init(),ze=new w0(I,Se),Ce=new Fm(I,Se,e,ze),Me=new E0(I,Se),Ce.reverseDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),We=new qm(I),ye=new u0,T=new T0(I,Se,Me,ye,Ce,ze,We),b=new Om(v),O=new Vm(v),J=new Df(I),ut=new Nm(I,J),Q=new Xm(I,J,We,ut),K=new jm(I,Q,J,We),Pe=new Ym(I,Ce,T),ne=new Bm(ye),ce=new d0(v,b,O,Se,Ce,ut,ne),ae=new L0(v,ye),de=new f0,$e=new v0(Se),Ie=new Um(v,b,O,Me,K,f,l),_e=new S0(v,K,Ce),D=new D0(I,We,Ce,Me),ve=new km(I,Se,We),Ze=new $m(I,Se,We),We.programs=ce.programs,v.capabilities=Ce,v.extensions=Se,v.properties=ye,v.renderLists=de,v.shadowMap=_e,v.state=Me,v.info=We}ue();const Y=new I0(v,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=Se.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Se.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(S){S!==void 0&&(B=S,this.setSize(X,V,!1))},this.getSize=function(S){return S.set(X,V)},this.setSize=function(S,k,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,V=k,t.width=Math.floor(S*B),t.height=Math.floor(k*B),W===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(X*B,V*B).floor()},this.setDrawingBufferSize=function(S,k,W){X=S,V=k,B=W,t.width=Math.floor(S*W),t.height=Math.floor(k*W),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(me)},this.setViewport=function(S,k,W,$){S.isVector4?me.set(S.x,S.y,S.z,S.w):me.set(S,k,W,$),Me.viewport(P.copy(me).multiplyScalar(B).round())},this.getScissor=function(S){return S.copy(Re)},this.setScissor=function(S,k,W,$){S.isVector4?Re.set(S.x,S.y,S.z,S.w):Re.set(S,k,W,$),Me.scissor(N.copy(Re).multiplyScalar(B).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(S){Me.setScissorTest(Ve=S)},this.setOpaqueSort=function(S){te=S},this.setTransparentSort=function(S){se=S},this.getClearColor=function(S){return S.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,W=!0){let $=0;if(S){let F=!1;if(U!==null){const ie=U.texture.format;F=ie===Ra||ie===Aa||ie===wa}if(F){const ie=U.texture.type,he=ie===Rn||ie===li||ie===vr||ie===Li||ie===Ea||ie===Ta,be=Ie.getClearColor(),xe=Ie.getClearAlpha(),Le=be.r,De=be.g,Te=be.b;he?(g[0]=Le,g[1]=De,g[2]=Te,g[3]=xe,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Le,_[1]=De,_[2]=Te,_[3]=xe,I.clearBufferiv(I.COLOR,0,_))}else $|=I.COLOR_BUFFER_BIT}k&&($|=I.DEPTH_BUFFER_BIT),W&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ie.dispose(),de.dispose(),$e.dispose(),ye.dispose(),b.dispose(),O.dispose(),K.dispose(),ut.dispose(),D.dispose(),ce.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",vu),Y.removeEventListener("sessionend",xu),Si.stop()};function ee(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const S=We.autoReset,k=_e.enabled,W=_e.autoUpdate,$=_e.needsUpdate,F=_e.type;ue(),We.autoReset=S,_e.enabled=k,_e.autoUpdate=W,_e.needsUpdate=$,_e.type=F}function fe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Be(S){const k=S.target;k.removeEventListener("dispose",Be),_t(k)}function _t(S){Ut(S),ye.remove(S)}function Ut(S){const k=ye.get(S).programs;k!==void 0&&(k.forEach(function(W){ce.releaseProgram(W)}),S.isShaderMaterial&&ce.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,W,$,F,ie){k===null&&(k=ht);const he=F.isMesh&&F.matrixWorld.determinant()<0,be=__(S,k,W,$,F);Me.setMaterial($,he);let xe=W.index,Le=1;if($.wireframe===!0){if(xe=Q.getWireframeAttribute(W),xe===void 0)return;Le=2}const De=W.drawRange,Te=W.attributes.position;let Je=De.start*Le,rt=(De.start+De.count)*Le;ie!==null&&(Je=Math.max(Je,ie.start*Le),rt=Math.min(rt,(ie.start+ie.count)*Le)),xe!==null?(Je=Math.max(Je,0),rt=Math.min(rt,xe.count)):Te!=null&&(Je=Math.max(Je,0),rt=Math.min(rt,Te.count));const xt=rt-Je;if(xt<0||xt===1/0)return;ut.setup(F,$,be,W,xe);let bt,et=ve;if(xe!==null&&(bt=J.get(xe),et=Ze,et.setIndex(bt)),F.isMesh)$.wireframe===!0?(Me.setLineWidth($.wireframeLinewidth*He()),et.setMode(I.LINES)):et.setMode(I.TRIANGLES);else if(F.isLine){let we=$.linewidth;we===void 0&&(we=1),Me.setLineWidth(we*He()),F.isLineSegments?et.setMode(I.LINES):F.isLineLoop?et.setMode(I.LINE_LOOP):et.setMode(I.LINE_STRIP)}else F.isPoints?et.setMode(I.POINTS):F.isSprite&&et.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ci("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const we=F._multiDrawStarts,Rt=F._multiDrawCounts,st=F._multiDrawCount,fn=xe?J.get(xe).bytesPerElement:1,or=ye.get($).currentProgram.getUniforms();for(let qt=0;qt<st;qt++)or.setValue(I,"_gl_DrawID",qt),et.render(we[qt]/fn,Rt[qt])}else if(F.isInstancedMesh)et.renderInstances(Je,xt,F.count);else if(W.isInstancedBufferGeometry){const we=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rt=Math.min(W.instanceCount,we);et.renderInstances(Je,xt,Rt)}else et.render(Je,xt)};function ot(S,k,W){S.transparent===!0&&S.side===Vt&&S.forceSinglePass===!1?(S.side=Bt,S.needsUpdate=!0,Us(S,k,W),S.side=Xn,S.needsUpdate=!0,Us(S,k,W),S.side=Vt):Us(S,k,W)}this.compile=function(S,k,W=null){W===null&&(W=S),p=$e.get(W),p.init(k),x.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),S!==W&&S.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const $=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ie=F.material;if(ie)if(Array.isArray(ie))for(let he=0;he<ie.length;he++){const be=ie[he];ot(be,W,F),$.add(be)}else ot(ie,W,F),$.add(ie)}),p=x.pop(),$},this.compileAsync=function(S,k,W=null){const $=this.compile(S,k,W);return new Promise(F=>{function ie(){if($.forEach(function(he){ye.get(he).currentProgram.isReady()&&$.delete(he)}),$.size===0){F(S);return}setTimeout(ie,10)}Se.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let hn=null;function zn(S){hn&&hn(S)}function vu(){Si.stop()}function xu(){Si.start()}const Si=new dd;Si.setAnimationLoop(zn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(S){hn=S,Y.setAnimationLoop(S),S===null?Si.stop():Si.start()},Y.addEventListener("sessionstart",vu),Y.addEventListener("sessionend",xu),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,k,U),p=$e.get(S,x.length),p.init(k),x.push(p),Ee.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(Ee),ge=this.localClippingEnabled,re=ne.init(this.clippingPlanes,ge),m=de.get(S,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ie=v.xr.getDepthSensingMesh();ie!==null&&Jo(ie,k,-1/0,v.sortObjects)}Jo(S,k,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(te,se),dt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,dt&&Ie.addToRenderList(m,S),this.info.render.frame++,re===!0&&ne.beginShadows();const W=p.state.shadowsArray;_e.render(W,S,k),re===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,F=m.transmissive;if(p.setupLights(),k.isArrayCamera){const ie=k.cameras;if(F.length>0)for(let he=0,be=ie.length;he<be;he++){const xe=ie[he];Su($,F,S,xe)}dt&&Ie.render(S);for(let he=0,be=ie.length;he<be;he++){const xe=ie[he];yu(m,S,xe,xe.viewport)}}else F.length>0&&Su($,F,S,k),dt&&Ie.render(S),yu(m,S,k);U!==null&&R===0&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(v,S,k),ut.resetDefaultState(),E=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],re===!0&&ne.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Jo(S,k,W,$){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Z.intersectsSprite(S)){$&&Ae.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ee);const he=K.update(S),be=S.material;be.visible&&m.push(S,he,be,W,Ae.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Z.intersectsObject(S))){const he=K.update(S),be=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ae.copy(S.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ae.copy(he.boundingSphere.center)),Ae.applyMatrix4(S.matrixWorld).applyMatrix4(Ee)),Array.isArray(be)){const xe=he.groups;for(let Le=0,De=xe.length;Le<De;Le++){const Te=xe[Le],Je=be[Te.materialIndex];Je&&Je.visible&&m.push(S,he,Je,W,Ae.z,Te)}}else be.visible&&m.push(S,he,be,W,Ae.z,null)}}const ie=S.children;for(let he=0,be=ie.length;he<be;he++)Jo(ie[he],k,W,$)}function yu(S,k,W,$){const F=S.opaque,ie=S.transmissive,he=S.transparent;p.setupLightsView(W),re===!0&&ne.setGlobalState(v.clippingPlanes,W),$&&Me.viewport(P.copy($)),F.length>0&&Ds(F,k,W),ie.length>0&&Ds(ie,k,W),he.length>0&&Ds(he,k,W),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Su(S,k,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new di(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?xr:Rn,minFilter:Yn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const ie=p.state.transmissionRenderTarget[$.id],he=$.viewport||P;ie.setSize(he.z*v.transmissionResolutionScale,he.w*v.transmissionResolutionScale);const be=v.getRenderTarget();v.setRenderTarget(ie),v.getClearColor(q),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),dt&&Ie.render(W);const xe=v.toneMapping;v.toneMapping=qn;const Le=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),re===!0&&ne.setGlobalState(v.clippingPlanes,$),Ds(S,W,$),T.updateMultisampleRenderTarget(ie),T.updateRenderTargetMipmap(ie),Se.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Te=0,Je=k.length;Te<Je;Te++){const rt=k[Te],xt=rt.object,bt=rt.geometry,et=rt.material,we=rt.group;if(et.side===Vt&&xt.layers.test($.layers)){const Rt=et.side;et.side=Bt,et.needsUpdate=!0,Mu(xt,W,$,bt,et,we),et.side=Rt,et.needsUpdate=!0,De=!0}}De===!0&&(T.updateMultisampleRenderTarget(ie),T.updateRenderTargetMipmap(ie))}v.setRenderTarget(be),v.setClearColor(q,j),Le!==void 0&&($.viewport=Le),v.toneMapping=xe}function Ds(S,k,W){const $=k.isScene===!0?k.overrideMaterial:null;for(let F=0,ie=S.length;F<ie;F++){const he=S[F],be=he.object,xe=he.geometry,Le=$===null?he.material:$,De=he.group;be.layers.test(W.layers)&&Mu(be,k,W,xe,Le,De)}}function Mu(S,k,W,$,F,ie){S.onBeforeRender(v,k,W,$,F,ie),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(v,k,W,$,S,ie),F.transparent===!0&&F.side===Vt&&F.forceSinglePass===!1?(F.side=Bt,F.needsUpdate=!0,v.renderBufferDirect(W,k,$,F,S,ie),F.side=Xn,F.needsUpdate=!0,v.renderBufferDirect(W,k,$,F,S,ie),F.side=Vt):v.renderBufferDirect(W,k,$,F,S,ie),S.onAfterRender(v,k,W,$,F,ie)}function Us(S,k,W){k.isScene!==!0&&(k=ht);const $=ye.get(S),F=p.state.lights,ie=p.state.shadowsArray,he=F.state.version,be=ce.getParameters(S,F.state,ie,k,W),xe=ce.getProgramCacheKey(be);let Le=$.programs;$.environment=S.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(S.isMeshStandardMaterial?O:b).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Le===void 0&&(S.addEventListener("dispose",Be),Le=new Map,$.programs=Le);let De=Le.get(xe);if(De!==void 0){if($.currentProgram===De&&$.lightsStateVersion===he)return Tu(S,be),De}else be.uniforms=ce.getUniforms(S),S.onBeforeCompile(be,v),De=ce.acquireProgram(be,xe),Le.set(xe,De),$.uniforms=be.uniforms;const Te=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=ne.uniform),Tu(S,be),$.needsLights=v_(S),$.lightsStateVersion=he,$.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),$.currentProgram=De,$.uniformsList=null,De}function Eu(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=Ss.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Tu(S,k){const W=ye.get(S);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function __(S,k,W,$,F){k.isScene!==!0&&(k=ht),T.resetTextureUnits();const ie=k.fog,he=$.isMeshStandardMaterial?k.environment:null,be=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ni,xe=($.isMeshStandardMaterial?O:b).get($.envMap||he),Le=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,De=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Te=!!W.morphAttributes.position,Je=!!W.morphAttributes.normal,rt=!!W.morphAttributes.color;let xt=qn;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(xt=v.toneMapping);const bt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,et=bt!==void 0?bt.length:0,we=ye.get($),Rt=p.state.lights;if(re===!0&&(ge===!0||S!==M)){const kt=S===M&&$.id===E;ne.setState($,S,kt)}let st=!1;$.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Rt.state.version||we.outputColorSpace!==be||F.isBatchedMesh&&we.batching===!1||!F.isBatchedMesh&&we.batching===!0||F.isBatchedMesh&&we.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&we.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&we.instancing===!1||!F.isInstancedMesh&&we.instancing===!0||F.isSkinnedMesh&&we.skinning===!1||!F.isSkinnedMesh&&we.skinning===!0||F.isInstancedMesh&&we.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&we.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&we.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&we.instancingMorph===!1&&F.morphTexture!==null||we.envMap!==xe||$.fog===!0&&we.fog!==ie||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ne.numPlanes||we.numIntersection!==ne.numIntersection)||we.vertexAlphas!==Le||we.vertexTangents!==De||we.morphTargets!==Te||we.morphNormals!==Je||we.morphColors!==rt||we.toneMapping!==xt||we.morphTargetsCount!==et)&&(st=!0):(st=!0,we.__version=$.version);let fn=we.currentProgram;st===!0&&(fn=Us($,k,F));let or=!1,qt=!1,kr=!1;const ft=fn.getUniforms(),Qt=we.uniforms;if(Me.useProgram(fn.program)&&(or=!0,qt=!0,kr=!0),$.id!==E&&(E=$.id,qt=!0),or||M!==S){Me.buffers.depth.getReversed()?(le.copy(S.projectionMatrix),Wh(le),Xh(le),ft.setValue(I,"projectionMatrix",le)):ft.setValue(I,"projectionMatrix",S.projectionMatrix),ft.setValue(I,"viewMatrix",S.matrixWorldInverse);const zt=ft.map.cameraPosition;zt!==void 0&&zt.setValue(I,Xe.setFromMatrixPosition(S.matrixWorld)),Ce.logarithmicDepthBuffer&&ft.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ft.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,qt=!0,kr=!0)}if(F.isSkinnedMesh){ft.setOptional(I,F,"bindMatrix"),ft.setOptional(I,F,"bindMatrixInverse");const kt=F.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ft.setValue(I,"boneTexture",kt.boneTexture,T))}F.isBatchedMesh&&(ft.setOptional(I,F,"batchingTexture"),ft.setValue(I,"batchingTexture",F._matricesTexture,T),ft.setOptional(I,F,"batchingIdTexture"),ft.setValue(I,"batchingIdTexture",F._indirectTexture,T),ft.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&ft.setValue(I,"batchingColorTexture",F._colorsTexture,T));const en=W.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&Pe.update(F,W,fn),(qt||we.receiveShadow!==F.receiveShadow)&&(we.receiveShadow=F.receiveShadow,ft.setValue(I,"receiveShadow",F.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Qt.envMap.value=xe,Qt.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(Qt.envMapIntensity.value=k.environmentIntensity),qt&&(ft.setValue(I,"toneMappingExposure",v.toneMappingExposure),we.needsLights&&b_(Qt,kr),ie&&$.fog===!0&&ae.refreshFogUniforms(Qt,ie),ae.refreshMaterialUniforms(Qt,$,B,V,p.state.transmissionRenderTarget[S.id]),Ss.upload(I,Eu(we),Qt,T)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ss.upload(I,Eu(we),Qt,T),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ft.setValue(I,"center",F.center),ft.setValue(I,"modelViewMatrix",F.modelViewMatrix),ft.setValue(I,"normalMatrix",F.normalMatrix),ft.setValue(I,"modelMatrix",F.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const kt=$.uniformsGroups;for(let zt=0,Qo=kt.length;zt<Qo;zt++){const Mi=kt[zt];D.update(Mi,fn),D.bind(Mi,fn)}}return fn}function b_(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function v_(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,k,W){ye.get(S.texture).__webglTexture=k,ye.get(S.depthTexture).__webglTexture=W;const $=ye.get(S);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){const W=ye.get(S);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};const x_=I.createFramebuffer();this.setRenderTarget=function(S,k=0,W=0){U=S,A=k,R=W;let $=!0,F=null,ie=!1,he=!1;if(S){const xe=ye.get(S);if(xe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(xe.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(xe.__hasExternalTextures)T.rebindTextures(S,ye.get(S.texture).__webglTexture,ye.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Te=S.depthTexture;if(xe.__boundDepthTexture!==Te){if(Te!==null&&ye.has(Te)&&(S.width!==Te.image.width||S.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}const Le=S.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(he=!0);const De=ye.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(De[k])?F=De[k][W]:F=De[k],ie=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?F=ye.get(S).__webglMultisampledFramebuffer:Array.isArray(De)?F=De[W]:F=De,P.copy(S.viewport),N.copy(S.scissor),z=S.scissorTest}else P.copy(me).multiplyScalar(B).floor(),N.copy(Re).multiplyScalar(B).floor(),z=Ve;if(W!==0&&(F=x_),Me.bindFramebuffer(I.FRAMEBUFFER,F)&&$&&Me.drawBuffers(S,F),Me.viewport(P),Me.scissor(N),Me.setScissorTest(z),ie){const xe=ye.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,xe.__webglTexture,W)}else if(he){const xe=ye.get(S.texture),Le=k;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.__webglTexture,W,Le)}else if(S!==null&&W!==0){const xe=ye.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xe.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(S,k,W,$,F,ie,he){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ye.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&he!==void 0&&(be=be[he]),be){Me.bindFramebuffer(I.FRAMEBUFFER,be);try{const xe=S.texture,Le=xe.format,De=xe.type;if(!Ce.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-$&&W>=0&&W<=S.height-F&&I.readPixels(k,W,$,F,ze.convert(Le),ze.convert(De),ie)}finally{const xe=U!==null?ye.get(U).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(S,k,W,$,F,ie,he){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ye.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&he!==void 0&&(be=be[he]),be){const xe=S.texture,Le=xe.format,De=xe.type;if(!Ce.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-$&&W>=0&&W<=S.height-F){Me.bindFramebuffer(I.FRAMEBUFFER,be);const Te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Te),I.bufferData(I.PIXEL_PACK_BUFFER,ie.byteLength,I.STREAM_READ),I.readPixels(k,W,$,F,ze.convert(Le),ze.convert(De),0);const Je=U!==null?ye.get(U).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,Je);const rt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Vh(I,rt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ie),I.deleteBuffer(Te),I.deleteSync(rt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,W=0){S.isTexture!==!0&&(ci("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);const $=Math.pow(2,-W),F=Math.floor(S.image.width*$),ie=Math.floor(S.image.height*$),he=k!==null?k.x:0,be=k!==null?k.y:0;T.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,he,be,F,ie),Me.unbindTexture()};const y_=I.createFramebuffer(),S_=I.createFramebuffer();this.copyTextureToTexture=function(S,k,W=null,$=null,F=0,ie=null){S.isTexture!==!0&&(ci("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,S=arguments[1],k=arguments[2],ie=arguments[3]||0,W=null),ie===null&&(F!==0?(ci("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=F,F=0):ie=0);let he,be,xe,Le,De,Te,Je,rt,xt;const bt=S.isCompressedTexture?S.mipmaps[ie]:S.image;if(W!==null)he=W.max.x-W.min.x,be=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,De=W.min.y,Te=W.isBox3?W.min.z:0;else{const en=Math.pow(2,-F);he=Math.floor(bt.width*en),be=Math.floor(bt.height*en),S.isDataArrayTexture?xe=bt.depth:S.isData3DTexture?xe=Math.floor(bt.depth*en):xe=1,Le=0,De=0,Te=0}$!==null?(Je=$.x,rt=$.y,xt=$.z):(Je=0,rt=0,xt=0);const et=ze.convert(k.format),we=ze.convert(k.type);let Rt;k.isData3DTexture?(T.setTexture3D(k,0),Rt=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(T.setTexture2DArray(k,0),Rt=I.TEXTURE_2D_ARRAY):(T.setTexture2D(k,0),Rt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const st=I.getParameter(I.UNPACK_ROW_LENGTH),fn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),or=I.getParameter(I.UNPACK_SKIP_PIXELS),qt=I.getParameter(I.UNPACK_SKIP_ROWS),kr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,bt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Le),I.pixelStorei(I.UNPACK_SKIP_ROWS,De),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Te);const ft=S.isDataArrayTexture||S.isData3DTexture,Qt=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){const en=ye.get(S),kt=ye.get(k),zt=ye.get(en.__renderTarget),Qo=ye.get(kt.__renderTarget);Me.bindFramebuffer(I.READ_FRAMEBUFFER,zt.__webglFramebuffer),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Qo.__webglFramebuffer);for(let Mi=0;Mi<xe;Mi++)ft&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(S).__webglTexture,F,Te+Mi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(k).__webglTexture,ie,xt+Mi)),I.blitFramebuffer(Le,De,he,be,Je,rt,he,be,I.DEPTH_BUFFER_BIT,I.NEAREST);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||S.isRenderTargetTexture||ye.has(S)){const en=ye.get(S),kt=ye.get(k);Me.bindFramebuffer(I.READ_FRAMEBUFFER,y_),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,S_);for(let zt=0;zt<xe;zt++)ft?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,en.__webglTexture,F,Te+zt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,en.__webglTexture,F),Qt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kt.__webglTexture,ie,xt+zt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,kt.__webglTexture,ie),F!==0?I.blitFramebuffer(Le,De,he,be,Je,rt,he,be,I.COLOR_BUFFER_BIT,I.NEAREST):Qt?I.copyTexSubImage3D(Rt,ie,Je,rt,xt+zt,Le,De,he,be):I.copyTexSubImage2D(Rt,ie,Je,rt,Le,De,he,be);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Qt?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Rt,ie,Je,rt,xt,he,be,xe,et,we,bt.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(Rt,ie,Je,rt,xt,he,be,xe,et,bt.data):I.texSubImage3D(Rt,ie,Je,rt,xt,he,be,xe,et,we,bt):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ie,Je,rt,he,be,et,we,bt.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ie,Je,rt,bt.width,bt.height,et,bt.data):I.texSubImage2D(I.TEXTURE_2D,ie,Je,rt,he,be,et,we,bt);I.pixelStorei(I.UNPACK_ROW_LENGTH,st),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,fn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,or),I.pixelStorei(I.UNPACK_SKIP_ROWS,qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,kr),ie===0&&k.generateMipmaps&&I.generateMipmap(Rt),Me.unbindTexture()},this.copyTextureToTexture3D=function(S,k,W=null,$=null,F=0){return S.isTexture!==!0&&(ci("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,S=arguments[2],k=arguments[3],F=arguments[4]||0),ci('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,W,$,F)},this.initRenderTarget=function(S){ye.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Me.unbindTexture()},this.resetState=function(){A=0,R=0,U=null,Me.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const at={clear:{id:"clear",fogColor:1448740,fogDensity:.022,skyColor:8295608,groundColor:2761758,hemiIntensity:.85,keyColor:16770238,keyIntensity:1.55,rimColor:7115460,rimIntensity:.55,particleColor:14275264,particleOpacity:.14,particleSize:.08,velocity:{x:.18,y:.08,z:.04},swirl:.15},darkness:{id:"darkness",fogColor:790811,fogDensity:.052,skyColor:3886960,groundColor:1053464,hemiIntensity:.55,keyColor:9349580,keyIntensity:.9,rimColor:6061224,rimIntensity:.65,particleColor:10466508,particleOpacity:.5,particleSize:.28,velocity:{x:.55,y:.05,z:.12},swirl:.35},sandstorm:{id:"sandstorm",fogColor:3879204,fogDensity:.044,skyColor:12757382,groundColor:4010016,hemiIntensity:.8,keyColor:16766883,keyIntensity:1.45,rimColor:13215605,rimIntensity:.5,particleColor:15127475,particleOpacity:.72,particleSize:.14,velocity:{x:-5.4,y:-.65,z:.3},swirl:.4},scorched_earth:{id:"scorched_earth",fogColor:2823184,fogDensity:.036,skyColor:14248760,groundColor:3675404,hemiIntensity:.78,keyColor:16751186,keyIntensity:1.65,rimColor:16734763,rimIntensity:.9,particleColor:16747576,particleOpacity:.88,particleSize:.16,velocity:{x:.35,y:1.65,z:.1},swirl:.55},cleansing_rain:{id:"cleansing_rain",fogColor:1253936,fogDensity:.038,skyColor:7251401,groundColor:1582384,hemiIntensity:.75,keyColor:12115186,keyIntensity:1.25,rimColor:5417172,rimIntensity:.75,particleColor:11197429,particleOpacity:.7,particleSize:.14,velocity:{x:-.9,y:-6.8,z:.1},swirl:.05},arcane_winds:{id:"arcane_winds",fogColor:1512491,fogDensity:.035,skyColor:9335513,groundColor:1841203,hemiIntensity:.8,keyColor:11923698,keyIntensity:1.4,rimColor:10186495,rimIntensity:.95,particleColor:10089215,particleOpacity:.8,particleSize:.18,velocity:{x:1.4,y:.95,z:-.25},swirl:1.15}},N0={star_clear:at.clear,gilded_noon:{...at.clear,fogColor:13214810,keyColor:16769696},chaff_gale:{...at.sandstorm,fogColor:7034150},summer_thunder:{...at.cleansing_rain,fogColor:1185574,fogDensity:.04,keyColor:11451360,rimColor:8228816},scorch_smoke:{...at.scorched_earth,fogColor:2366488,fogDensity:.046},glass_sleet:{...at.cleansing_rain,fogColor:1187115,fogDensity:.032,keyColor:13954303,rimColor:8964341,particleColor:14480127,particleOpacity:.82,particleSize:.17,velocity:{x:-2.4,y:-4.2,z:.2},swirl:.25},rime_hush:{...at.darkness,fogColor:1581100,fogDensity:.042,keyColor:12768488,rimColor:9349580,particleColor:15134970,particleOpacity:.62,particleSize:.26,velocity:{x:.35,y:-.35,z:.08},swirl:.45},thaw_gale:{...at.scorched_earth,fogColor:2365716,fogDensity:.034,keyColor:16761208,rimColor:16747074,particleColor:16757606,particleOpacity:.82,particleSize:.16,velocity:{x:-3.6,y:.65,z:.2},swirl:.65},bell_fog:{...at.arcane_winds,fogColor:1515051,fogDensity:.044,keyColor:13163248,rimColor:10076136,particleColor:14412280,particleOpacity:.68,particleSize:.24,velocity:{x:.55,y:.25,z:.1},swirl:.85},wyrms_breath:{...at.darkness,fogColor:2498580,fogDensity:.036,keyColor:16769190,rimColor:14264398,particleColor:16244636,particleOpacity:.68,particleSize:.22,velocity:{x:.45,y:.4,z:.1},swirl:.6},hearth_ash:at.scorched_earth,harvest_wind:at.sandstorm,sun_glare:at.clear,still_dawn:at.clear,sky_clear:{...at.clear,fogColor:1713971,fogDensity:.016,keyColor:16774364,rimColor:12575728,particleColor:16055295,particleOpacity:.28,particleSize:.14,velocity:{x:-1.2,y:.1,z:.1},swirl:.2},becalm:{...at.darkness,fogColor:9210500,fogDensity:.05,keyColor:15262938,rimColor:12236460,particleColor:15921128,particleOpacity:.4,particleSize:.3,velocity:{x:0,y:-.04,z:0},swirl:.05},squall_line:{...at.cleansing_rain,fogColor:1317924,fogDensity:.038,keyColor:12110552,rimColor:8365762,particleColor:13622760,particleOpacity:.78,particleSize:.15,velocity:{x:-5.2,y:-3.4,z:.3},swirl:.55},drag_tide:{...at.darkness,fogColor:1845808,fogDensity:.04,keyColor:11125960,rimColor:4153198,particleColor:14083302,particleOpacity:.55,particleSize:.22,velocity:{x:.2,y:-1.8,z:.05},swirl:.35},cloud_surge:{...at.darkness,fogColor:12110036,fogDensity:.055,keyColor:15003380,rimColor:9416900,particleColor:15922936,particleOpacity:.5,particleSize:.32,velocity:{x:.35,y:.9,z:.1},swirl:.6},lamp_clear:{...at.clear},chalk_still:{...at.darkness,fogColor:10131600,fogDensity:.045,keyColor:14210248,rimColor:9080726,particleColor:13223612,particleOpacity:.45,particleSize:.12,velocity:{x:.05,y:-.25,z:.02},swirl:.08},lead_squall:{...at.cleansing_rain,fogColor:2763824,fogDensity:.04,keyColor:11843774,rimColor:7107194,particleColor:10396586,particleOpacity:.75,particleSize:.14,velocity:{x:-3.6,y:-4.2,z:.2},swirl:.4},vault_hush:{...at.darkness,fogColor:1973282,fogDensity:.05,keyColor:15255696,rimColor:5984584,particleColor:15785136,particleOpacity:.3,particleSize:.08,velocity:{x:0,y:.15,z:0},swirl:.05},audit_glare:{...at.clear,fogColor:15263456,fogDensity:.02,keyColor:16777215,rimColor:14210767,particleColor:16777215,particleOpacity:.2,particleSize:.06,velocity:{x:0,y:.3,z:0},swirl:.1}};function Go(i){return i?at[i]??N0[i]??at.clear:at.clear}class Od{constructor(e,t,n,r){L(this,"scene");L(this,"fog");L(this,"hemiLight");L(this,"keyLight");L(this,"rimLight");L(this,"targetPreset",at.clear);L(this,"tmpColor",new Ge);L(this,"disposed",!1);this.scene=e,this.hemiLight=t,this.keyLight=n,this.rimLight=r,this.fog=new Ao(this.targetPreset.fogColor,this.targetPreset.fogDensity),this.scene.fog=this.fog,this.scene.background=null,this.applyImmediate(this.targetPreset)}setWeather(e){this.targetPreset=Go(e)}getWeatherId(){return this.targetPreset.id}applyImmediate(e){this.fog.color.setHex(e.fogColor),this.fog.density=e.fogDensity,this.hemiLight.color.setHex(e.skyColor),this.hemiLight.groundColor.setHex(e.groundColor),this.hemiLight.intensity=e.hemiIntensity,this.keyLight.color.setHex(e.keyColor),this.keyLight.intensity=e.keyIntensity,this.rimLight.color.setHex(e.rimColor),this.rimLight.intensity=e.rimIntensity}update(e){if(this.disposed)return;const t=this.targetPreset,n=Math.min(1,e*3.5);this.tmpColor.setHex(t.fogColor),this.fog.color.lerp(this.tmpColor,n),this.fog.density+=(t.fogDensity-this.fog.density)*n,this.tmpColor.setHex(t.skyColor),this.hemiLight.color.lerp(this.tmpColor,n),this.tmpColor.setHex(t.groundColor),this.hemiLight.groundColor.lerp(this.tmpColor,n),this.hemiLight.intensity+=(t.hemiIntensity-this.hemiLight.intensity)*n,this.tmpColor.setHex(t.keyColor),this.keyLight.color.lerp(this.tmpColor,n),this.keyLight.intensity+=(t.keyIntensity-this.keyLight.intensity)*n,this.tmpColor.setHex(t.rimColor),this.rimLight.color.lerp(this.tmpColor,n),this.rimLight.intensity+=(t.rimIntensity-this.rimLight.intensity)*n}dispose(){this.disposed||(this.disposed=!0,this.scene.fog=null)}}const Ht=(...i)=>i.map(([e,t])=>({kind:"fire",u:e,v:t})),Hd=(...i)=>i.map(([e,t])=>({kind:"fire",u:e,v:t,green:!0})),k0=(...i)=>i.map(([e,t])=>({kind:"fire",u:e,v:t,size:.5})),F0=(...i)=>i.map(([e,t])=>({kind:"smoke",u:e,v:t,dark:!0})),nt=(...i)=>i.map(([e,t])=>({kind:"lamp",u:e,v:t})),Vo=(...i)=>i.map(([e,t])=>({kind:"smoke",u:e,v:t})),it=(i,e=.1)=>({kind:"mist",v:i,alpha:e}),Et=(i,e)=>({kind:"fall",what:i,count:e}),Ye=(i,e,t,n,r,s)=>({kind:i,u:e,v:t,w:n,h:r,count:s}),Es=(i,e)=>({kind:"lightning",u:i,v:e}),Ts=i=>(e,t,n,r)=>({kind:i,u:e,v:t,ru:n,rv:r}),un=Ts("leaves"),je=Ts("cloth"),$t=Ts("water"),Ke=Ts("sky"),Fe=(i,...e)=>({warps:i,effects:e.flat()}),B0={"salt-refinery-battle":Fe([$t(.5,.515,.075,.032),Ke(.5,.38,.03,.065),Ke(.5,.03,.3,.05)],Ht([.2,.47],[.8,.47]),nt([.166,.425],[.833,.425]),Vo([.09,.09],[.29,.21],[.91,.08],[.72,.2]),it(.54,.14)),"silt-docks-battle":Fe([$t(.5,.54,.17,.06),Ke(.5,.32,.038,.13)],nt([.142,.125],[.858,.125],[.216,.417],[.784,.417]),it(.5,.13),Ye("glint",.38,.5,.24,.08,10)),"lantern-square-battle":Fe([Ke(.39,.07,.12,.09),Ke(.66,.05,.07,.06)],nt([.242,.344],[.759,.344],[.075,.42],[.923,.42],[.37,.46],[.63,.46]),it(.54,.14),Et("rain",45)),"high-terrace-battle":Fe([$t(.5,.495,.14,.045),Ke(.63,.1,.15,.13)],Ht([.203,.475],[.797,.475]),it(.46,.09)),"sunken-archive-battle":Fe([$t(.5,.52,.15,.03)],Ht([.2,.47],[.8,.47]),nt([.144,.4],[.855,.4],[.167,.333],[.831,.333]),Hd([.447,.345],[.553,.345]),it(.53,.13),Ye("drip",.3,.12,.4,.4,6),Ye("motes",.3,.2,.4,.35,18)),"cloister-of-ash-battle":Fe([Ke(.45,.1,.12,.1)],Ht([.203,.475],[.797,.475]),Et("ash",22),it(.52,.11)),"drowned-vaults-battle":Fe([$t(.5,.54,.12,.06),$t(.5,.08,.05,.1)],Hd([.2,.47],[.8,.47]),Ye("drip",.28,.42,.03,.15,14),Ye("drip",.69,.42,.03,.15,14),Ye("drip",.34,.1,.32,.4,7),it(.53,.14)),"greenwood-battle":Fe([un(.1,.07,.18,.17),un(.9,.07,.18,.17),un(.31,.06,.12,.13),un(.69,.06,.12,.13),un(.5,.04,.14,.08)],nt([.153,.344],[.31,.378],[.695,.39],[.847,.344]),Et("leaves",11),it(.5,.07),Ye("motes",.3,.2,.4,.37,16)),"old-harrow-manor-battle":Fe([un(.09,.06,.13,.13),un(.91,.06,.13,.13),Ke(.44,.05,.14,.06)],Ht([.2,.47],[.8,.47]),nt([.15,.375],[.85,.375]),Et("leaves",9),it(.51,.1)),"granary-mill-battle":Fe([un(.395,.47,.08,.05),Ke(.4,.1,.11,.1),$t(.695,.45,.03,.07)],nt([.158,.34],[.842,.34]),Ye("drip",.685,.4,.02,.1,9),Ye("motes",.25,.3,.5,.27,34)),"tourney-ground-battle":Fe([je(.155,.045,.04,.06),je(.85,.05,.04,.06),je(.32,.25,.035,.035),je(.41,.27,.03,.03),je(.6,.25,.035,.035),je(.11,.2,.11,.06),je(.89,.2,.11,.06),je(.2,.58,.05,.075),je(.8,.58,.05,.075),Ke(.5,.13,.22,.15)],Ht([.063,.49],[.94,.49],[.33,.455],[.67,.455]),Ye("motes",.25,.32,.5,.25,22)),"gaunts-keep-battle":Fe([Ke(.63,.09,.16,.11),Ke(.22,.06,.08,.07)],Ht([.203,.475],[.797,.475]),Et("rain",75),Es(.42,.1),it(.5,.11)),"scorched-ring-battle":Fe([Ke(.5,.1,.33,.12)],Ht([.2,.47],[.8,.47]),k0([.336,.366],[.657,.366],[.968,.385],[.03,.44]),F0([.36,.33],[.675,.33],[.455,.39]),Ye("embers",.05,.3,.9,.27,16),Et("ash",12)),"inside-the-hill-battle":Fe([],Ht([.2,.47],[.8,.47]),nt([.36,.35],[.64,.35]),Ye("motes",.25,.15,.5,.42,30),it(.53,.11)),"living-hoard-battle":Fe([],{kind:"lamp",u:.5,v:.4,size:3.4},Ht([.2,.47],[.8,.47]),Ye("glint",.02,.55,.28,.2,14),Ye("glint",.7,.55,.28,.2,14),Ye("glint",.34,.45,.32,.12,12),Ye("motes",.3,.2,.4,.37,26)),"solstice-concourse":Fe([],Ht([.106,.51],[.216,.69],[.32,.625],[.62,.725],[.81,.625]),Ye("glint",.12,.05,.76,.17,20),Et("snow",30)),"crystal-palace":Fe([],nt([.219,.547],[.78,.547],[.32,.59],[.68,.59],[.5,.355]),Ye("glint",.2,.1,.6,.55,26),Ye("motes",.3,.2,.4,.37,18)),"thaw-border-camp-battle":Fe([je(.2,.075,.06,.055),je(.12,.17,.11,.045),je(.84,.17,.11,.045),je(.16,.26,.03,.1),je(.83,.26,.03,.1),je(.36,.22,.05,.06),je(.66,.2,.05,.06)],Ht([.06,.43],[.198,.375],[.945,.43],[.8,.375],[.356,.33],[.65,.35]),Vo([.62,.11],[.42,.12]),Et("snow",20)),alderwick:Fe([],Vo([.117,.47],[.28,.4],[.555,.41],[.685,.385]),nt([.36,.56],[.45,.55],[.6,.66],[.3,.7]),Et("snow",34)),"season-gates-battle":Fe([Ke(.5,.45,.06,.08)],Ht([.203,.475],[.797,.475]),Et("snow",30),it(.51,.13)),"season-gates-cracked-battle":Fe([Ke(.5,.45,.06,.08)],Ht([.2,.47],[.8,.47]),nt([.4,.135],[.6,.135],[.42,.33],[.58,.33],[.48,.82],[.56,.88]),Ye("embers",.25,.3,.5,.27,12),Et("snow",26)),"unnamed-hamlet-battle":Fe([un(.06,.07,.08,.1),un(.86,.06,.08,.08),un(.33,.24,.05,.09)],Et("snow",36),it(.49,.14)),"bell-vault":Fe([],nt([.58,.625]),Ye("motes",.3,.2,.45,.37,30),Ye("glint",.08,.36,.25,.45,10),Ye("glint",.62,.45,.2,.25,6)),"solstice-dais-battle":Fe([],nt([.152,.478],[.41,.49],[.59,.49],[.72,.478],[.85,.478]),Ye("glint",.2,.04,.6,.24,18),Et("snow",22),it(.56,.11)),"gannet-reach-battle":Fe([Ke(.33,.14,.11,.13),Ke(.67,.14,.11,.13),Ke(.3,.45,.1,.06),Ke(.7,.45,.1,.06),je(.09,.26,.07,.14),je(.91,.26,.07,.14)],nt([.27,.425],[.73,.425]),it(.47,.16),Ye("motes",.3,.1,.4,.4,12)),"chainhead-pier-battle":Fe([Ke(.33,.09,.12,.1),Ke(.67,.09,.12,.1),je(.094,.28,.1,.07),je(.9,.3,.09,.07)],nt([.216,.33],[.786,.33]),it(.51,.14)),"merrow-lark-battle":Fe([je(.09,.16,.11,.2),je(.91,.16,.11,.2),Ke(.36,.39,.1,.08),Ke(.64,.39,.1,.08)],nt([.25,.43],[.75,.43]),it(.44,.2),it(.2,.12)),"admiralty-yards-battle":Fe([Ke(.5,.18,.2,.17),Ke(.5,.45,.15,.11),je(.33,.18,.08,.1),je(.67,.09,.08,.05)],nt([.18,.31],[.847,.294],[.62,.275],[.69,.41]),Et("rain",80),Es(.52,.2),it(.55,.09)),"ballast-exchange-vaults-battle":Fe([],nt([.225,.48],[.9,.5]),Ye("motes",.45,.2,.22,.37,40),Ye("glint",.18,.5,.08,.24,7),Ye("glint",.85,.5,.11,.24,7)),"chain-wright-gantries-battle":Fe([Ke(.34,.24,.1,.14),Ke(.66,.24,.1,.14),je(.255,.18,.025,.14),je(.745,.24,.025,.12),je(.6,.13,.02,.14)],nt([.196,.44],[.804,.44]),it(.52,.15)),"long-reckoning-battle":Fe([Ke(.5,.2,.22,.17),je(.265,.165,.07,.07),je(.735,.23,.07,.07)],nt([.3,.38],[.7,.38]),Et("rain",85),Es(.34,.18),Es(.66,.2)),"undercloud-chain-battle":Fe([Ke(.33,.2,.11,.17),Ke(.67,.2,.11,.17)],nt([.217,.367],[.78,.367]),Et("rain",70),Ye("drip",.45,.25,.1,.35,18),it(.62,.16)),"salvage-nets-battle":Fe([je(.31,.19,.1,.15),je(.67,.19,.1,.15)],nt([.2,.29],[.8,.29]),Et("rain",55),it(.52,.12)),"master-anchor-battle":Fe([Ke(.62,.14,.13,.11),Ke(.63,.42,.08,.05)],nt([.033,.35],[.23,.46],[.767,.46],[.945,.34]),it(.52,.16),it(.3,.08)),"chalk-pier-battle":Fe([$t(.06,.515,.07,.045),$t(.94,.515,.07,.045),$t(.5,.38,.11,.04),Ke(.5,.05,.2,.06)],nt([.286,.267],[.71,.267]),it(.43,.16),Ye("motes",.25,.32,.5,.25,26)),"lantern-ward-battle":Fe([],nt([.053,.43],[.316,.497],[.8,.48],[.39,.5]),it(.54,.14),Et("rain",38)),"sluice-vault-battle":Fe([$t(.5,.4,.055,.2),$t(.24,.58,.06,.05),$t(.76,.58,.06,.05)],nt([.033,.356],[.21,.37],[.79,.37],[.967,.356]),Ye("drip",.47,.18,.06,.42,28),Ye("drip",.28,.1,.44,.45,6),it(.61,.14)),"chalk-galleries-battle":Fe([],nt([.055,.56],[.216,.556],[.31,.57],[.69,.57],[.78,.56],[.945,.56]),Ye("motes",.3,.1,.4,.47,36),it(.6,.07)),"surety-vaults-battle":Fe([],nt([.25,.2],[.75,.2],[.35,.32],[.65,.32]),Ye("motes",.3,.15,.4,.42,30),it(.56,.11)),"unwritten-margin-battle":Fe([je(.38,.36,.13,.17),je(.6,.32,.13,.17),Ke(.5,.52,.2,.1)],nt([.28,.186],[.74,.186]),Et("pages",7),it(.52,.13)),"seat-of-the-ledger-battle":Fe([je(.13,.24,.045,.22),je(.95,.24,.045,.22)],nt([.6,.03]),Ye("motes",.46,.06,.24,.5,44))},zd=new Map;function Sn(i,e,t){let n=zd.get(i);return n||(n=document.createElement("canvas"),n.width=n.height=e,t(n.getContext("2d"),e),zd.set(i,n)),n}function ws(i){let e=i*2654435761;return()=>(e=(e*16807+11)%2147483647,Math.abs(e)/2147483647)}function tr(i,e){i.beginPath(),e.forEach(([t,n],r)=>r?i.lineTo(t,n):i.moveTo(t,n)),i.closePath()}const Gd=new WeakMap;function O0(i,e,t){let n=Gd.get(i);n||Gd.set(i,n=new Map);const r=`${e}:${t}`;let s=n.get(r);if(!s){s=document.createElement("canvas"),s.width=i.width,s.height=i.height;const a=s.getContext("2d");a.drawImage(i,0,0),a.globalCompositeOperation="source-atop",a.fillStyle=`rgba(${e},${t})`,a.fillRect(0,0,s.width,s.height),n.set(r,s)}return s}const Vd=[["#c4701f","#7c3510","#eba43e"],["#9e3f1b","#571a0c","#c8622a"],["#c0942c","#7d5815","#e8c55c"],["#836024","#4a3212","#ac8743"]];function H0(i){if(i===2){const n=[[0,-.46],[.08,-.26],[.2,-.31],[.17,-.11],[.44,-.19],[.34,-.03],[.45,.05],[.21,.13],[.24,.25],[.02,.2]];return[...n,...n.slice(1,-1).reverse().map(([r,s])=>[-r,s])]}const e=[],t=[];for(let n=0;n<=48;n++){const r=n/48,s=Math.pow(Math.sin(Math.PI*Math.pow(r,.82)),.85),a=i===0?.66+.44*Math.pow(Math.abs(Math.sin(r*Math.PI*3.6)),.6):1+.09*(r*13%1),o=(i===0?.27:.25)*s*a,l=.035*Math.sin(r*Math.PI),c=.32-r*.8;e.push([l+o,c]),t.push([l-o,c])}return[...e,...t.reverse()]}function z0(i,e){const t=i%3,n=Math.floor(i/3)%Vd.length;return Sn(`leaf:${t}:${n}:${e}`,128,(r,s)=>{const[a,o,l]=Vd[n],c=ws(i+3);r.translate(s/2,s/2),r.scale(s,s),r.lineCap="round",r.lineJoin="round";const h=H0(t),d=g=>t===2?0:.035*Math.sin((.32-g)/.8*Math.PI);r.strokeStyle="#3c2109",r.lineWidth=.028,r.beginPath(),r.moveTo(d(.2),.2),r.quadraticCurveTo(.01,.36,.06,.47),r.stroke(),r.save(),tr(r,h),r.clip();const u=r.createLinearGradient(-.4,.3,.35,-.4);u.addColorStop(0,o),u.addColorStop(.55,a),u.addColorStop(1,l),r.fillStyle=u,r.fillRect(-.5,-.5,1,1),r.fillStyle="rgba(255,224,150,0.2)",r.beginPath(),r.moveTo(d(.32),.34),r.quadraticCurveTo(.08,-.08,0,-.5),r.lineTo(.5,-.5),r.lineTo(.5,.34),r.fill();for(let g=0;g<26;g++)r.fillStyle=`rgba(62,28,8,${.12+c()*.3})`,r.beginPath(),r.arc(c()*.7-.35,c()*.75-.42,.006+c()*.022,0,Math.PI*2),r.fill();r.strokeStyle="rgba(92,44,10,0.45)",r.lineWidth=.075,tr(r,h),r.stroke(),e&&(r.fillStyle="rgba(214,192,146,0.42)",r.fillRect(-.5,-.5,1,1)),r.restore(),r.strokeStyle=e?"rgba(96,62,24,0.8)":"rgba(72,30,8,0.72)",r.lineWidth=.022,r.beginPath(),r.moveTo(d(.3),.3),r.quadraticCurveTo(.055,-.08,d(-.4),-.4),r.stroke(),r.lineWidth=.011;const f=t===2?.3:.18;for(let g=0;g<4;g++){const _=.18-g*.14;for(const m of[-1,1]){const p=d(_);r.beginPath(),r.moveTo(p,_),r.quadraticCurveTo(p+m*f*.5,_-.04,p+m*f*(1-g*.16),_-.13),r.stroke()}}r.strokeStyle="rgba(46,21,6,0.88)",r.lineWidth=.02,tr(r,h),r.stroke()})}function G0(i,e){return Sn(`page:${i%3}:${e}`,128,(t,n)=>{const r=ws(i%3);t.scale(n/128,n/128);const s=[[30,14],[62,18],[100,12],[96,46],[102,78],[98,114],[66,108],[28,116],[33,82],[26,48]],a=t.createLinearGradient(26,12,102,116);if(a.addColorStop(0,"#f1e8cf"),a.addColorStop(.55,"#d8cba9"),a.addColorStop(1,"#ab9a76"),t.fillStyle=a,tr(t,s),t.fill(),!e){t.strokeStyle="rgba(46,34,22,0.62)",t.lineWidth=2.2;for(let o=30;o<102;o+=9){let l=38;for(;l<86;){const c=4+r()*12;t.beginPath(),t.moveTo(l,o),t.lineTo(Math.min(l+c,90),o+r()*1.6-.8),t.stroke(),l+=c+4}}}t.strokeStyle="rgba(60,44,26,0.8)",t.lineWidth=2.4,tr(t,s),t.stroke()})}function V0(i){return Sn(`ash:${i%4}`,64,(e,t)=>{const n=ws(i%4+11),r=[];for(let a=0;a<17;a++){const o=a/17*Math.PI*2,l=t*(a%2?.1+n()*.18:.24+n()*.24);r.push([t/2+Math.cos(o)*l,t/2+Math.sin(o)*l*.6])}const s=e.createLinearGradient(12,12,52,52);s.addColorStop(0,"#d8d2c8"),s.addColorStop(.5,"#8f877e"),s.addColorStop(1,"#4b4440"),e.fillStyle=s,tr(e,r),e.fill(),e.strokeStyle="rgba(40,34,30,0.35)",e.lineWidth=1.2,e.stroke()})}function W0(i){return Sn(`chaff:${i%3}`,96,e=>{const t=i%3*8-8;e.lineCap="round";const n=e.createLinearGradient(6,48,90,48);n.addColorStop(0,"#8a6a26"),n.addColorStop(.5,"#e0bd66"),n.addColorStop(1,"#f6dfa0"),e.fillStyle=n,e.strokeStyle="rgba(92,66,20,0.8)",e.lineWidth=2,e.beginPath(),e.moveTo(6,50),e.quadraticCurveTo(48,36+t,90,46),e.quadraticCurveTo(48,50+t,6,50),e.fill(),e.stroke(),e.beginPath(),e.moveTo(52,45+t/2),e.quadraticCurveTo(66,30+t,82,26+t),e.stroke()})}function As(i,e,t,n,r){const s=i.createRadialGradient(e,t,0,e,t,n);for(const[a,o]of r)s.addColorStop(a,o);i.fillStyle=s,i.fillRect(e-n,t-n,n*2,n*2)}function Wo(i){return Sn(`blob:${i}`,64,e=>{As(e,32,32,32,[[0,`rgba(${i},1)`],[.45,`rgba(${i},0.5)`],[1,`rgba(${i},0)`]])})}function Xo(i){return Sn(`snow:${i}`,64,e=>{const t=(n,r,s,a)=>As(e,n,r,s,[[0,`rgba(255,255,255,${a})`],[.55,`rgba(236,244,255,${a*.75})`],[1,"rgba(220,234,255,0)"]]);if(i===0){t(32,32,24,1);return}if(i===1){t(28,30,17,1),t(39,36,14,.95),t(33,23,11,.9),t(23,40,9,.8);return}t(32,32,20,.4),e.strokeStyle="rgba(250,253,255,0.96)",e.lineCap="round",e.lineWidth=3.4,e.translate(32,32);for(let n=0;n<6;n++)e.beginPath(),e.moveTo(0,0),e.lineTo(0,-25),e.moveTo(0,-13),e.lineTo(-7,-20),e.moveTo(0,-13),e.lineTo(7,-20),e.stroke(),e.rotate(Math.PI/3)})}function Rs(i){return Sn(`streak:${i}`,128,e=>{const t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,`rgba(${i},0)`),t.addColorStop(.75,`rgba(${i},0.6)`),t.addColorStop(.95,`rgba(${i},1)`),t.addColorStop(1,`rgba(${i},0)`),e.fillStyle=t,e.beginPath(),e.moveTo(64,0),e.quadraticCurveTo(96,112,64,128),e.quadraticCurveTo(32,112,64,0),e.fill()})}function $o(){return Sn("ember",64,i=>{As(i,32,32,32,[[0,"rgba(255,250,220,1)"],[.16,"rgba(255,206,96,1)"],[.34,"rgba(255,112,32,0.7)"],[1,"rgba(190,40,0,0)"]])})}function X0(i){return Sn(`flame:${i}`,128,e=>{const t=e.createRadialGradient(64,92,4,64,78,62);t.addColorStop(0,i?"rgba(236,255,240,1)":"rgba(255,252,222,1)"),t.addColorStop(.3,i?"rgba(150,255,186,0.95)":"rgba(255,205,80,0.95)"),t.addColorStop(.68,i?"rgba(48,200,120,0.55)":"rgba(238,108,24,0.6)"),t.addColorStop(1,i?"rgba(10,120,70,0)":"rgba(170,36,0,0)"),e.fillStyle=t,e.beginPath(),e.moveTo(66,6),e.bezierCurveTo(54,40,100,62,98,92),e.bezierCurveTo(96,132,32,132,30,92),e.bezierCurveTo(29,68,50,60,50,42),e.bezierCurveTo(60,50,70,30,66,6),e.fill()})}function qo(i,e){return Sn(`puff:${i}:${e%3}`,128,t=>{const n=ws(e%3+29);for(let r=0;r<34;r++){const s=n()*Math.PI*2,a=Math.sqrt(n())*36,o=12+n()*15;As(t,64+Math.cos(s)*a,64+Math.sin(s)*a*.8,o,[[0,`rgba(${i},0.3)`],[.6,`rgba(${i},0.16)`],[1,`rgba(${i},0)`]])}})}const Yo=55,$0={darkness:{wind:45,what:"puffs",count:9},sandstorm:{wind:-330,what:"sand",count:70},scorched_earth:{wind:60,what:"embers",count:24},cleansing_rain:{wind:-90,what:"rain",count:60},arcane_winds:{wind:170,what:"motes",count:24},gilded_noon:{wind:40,what:"motes",count:14},chaff_gale:{wind:-300,what:"chaff",count:26},summer_thunder:{wind:-340,what:"rain",count:70,lightning:!0},scorch_smoke:{wind:90,what:"smoke",count:9},wyrms_breath:{wind:35,what:"puffs",count:9},rime_hush:{wind:20,what:"snow",count:24},glass_sleet:{wind:-170,what:"sleet",count:55},thaw_gale:{wind:-270,what:"embers",count:24},bell_fog:{wind:40,what:"puffs",count:11},becalm:{wind:5,what:"puffs",count:8},squall_line:{wind:-370,what:"rain",count:75,lightning:!0},drag_tide:{wind:30,what:"rain",count:36},cloud_surge:{wind:90,what:"puffs",count:12},chalk_still:{wind:4,what:"ash",count:18},lead_squall:{wind:-310,what:"rain",count:65},vault_hush:{wind:4,what:"motes",count:14},audit_glare:{wind:15,what:"motes",count:12}};function q0(i){const e=Math.sin(i*.53)+.7*Math.sin(i*1.31+1.7)+.4*Math.sin(i*2.9+.4);return Math.max(0,e)/2.1}const Y0={leaves:{fall:48,carry:1,flutter:58,drag:2.2,lift:.3},pages:{fall:34,carry:.8,flutter:64,drag:1.6,lift:.28},chaff:{fall:26,carry:1.1,flutter:46,drag:3,lift:.22},ash:{fall:24,carry:.6,flutter:24,drag:2,lift:.16},snow:{fall:46,carry:.75,flutter:24,drag:2.4,lift:.1},rain:{fall:940,carry:.95,flutter:0,drag:8,lift:0},sleet:{fall:420,carry:1,flutter:10,drag:6,lift:0},sand:{fall:30,carry:1.7,flutter:40,drag:5,lift:.05},embers:{fall:-78,carry:.55,flutter:36,drag:2,lift:.14},motes:{fall:-11,carry:.28,flutter:26,drag:1.4,lift:.05},puffs:{fall:-3,carry:.55,flutter:8,drag:1,lift:0},smoke:{fall:-16,carry:.65,flutter:12,drag:1,lift:.04}},Ur=420,Wd=.55,xi=-50,Xd=70;class $d{constructor(e,t,n=Math.random){L(this,"pieces");L(this,"placed",!1);this.kind=e,this.random=n,this.pieces=Array.from({length:t},(r,s)=>({x:0,y:0,depth:(s+n())/t,vx:0,vy:0,angle:n()*Math.PI*2,spin:(n()-.5)*3.2,flip:n()*Math.PI*2,flipRate:(1.4+n()*2.6)*(n()<.5?-1:1),phase:n()*Math.PI*2,variant:Math.floor(n()*12)}))}visible(e){const t=Math.max(.65,Math.min(1,e.width/1280*1.6));return Math.ceil(this.pieces.length*t)}update(e,t,n,r){const s=Y0[this.kind],a=Math.min(1,Math.abs(n.speed)/320);if(!this.placed){this.placed=!0;for(const o of this.pieces)o.x=r.left+this.random()*r.width,o.y=xi+this.random()*(Ur-xi),o.vx=n.speed*s.carry,o.vy=s.fall}for(const o of this.pieces){const l=.65+o.depth*.6,c=Math.sin(e*2.1+o.phase)*s.flutter+Math.sin(e*5.3+o.phase*2.7)*s.flutter*a,h=n.speed*s.carry*l+c,d=s.fall*l+Math.cos(e*2.6+o.phase*1.3)*s.flutter*.6-n.gust*Math.abs(n.speed)*s.lift,u=Math.min(1,t*s.drag*(.7+o.depth*.6));o.vx+=(h-o.vx)*u,o.vy+=(d-o.vy)*u,o.x+=o.vx*t*Wd,o.y+=o.vy*t*Wd;const f=Math.hypot(o.vx,o.vy);o.angle+=o.spin*t*(.25+Math.min(3.5,f/90)),o.flip+=o.flipRate*t*(.45+Math.min(2.6,f/150)),this.recycle(o,n,r,s)}}recycle(e,t,n,r){const s=n.left-Xd,a=n.left+n.width+Xd;if(!(e.x<s||e.x>a||e.y>Ur||e.y<xi-40))return;const l=r.fall<0;Math.abs(t.speed)*r.carry>110&&this.random()<.7?(e.x=t.speed>0?s+4:a-4,e.y=xi+this.random()*(Ur-xi)*.8):(e.x=n.left+this.random()*n.width,e.y=l?Ur-this.random()*110:xi+this.random()*30),e.vx=t.speed*r.carry,e.vy=r.fall,e.depth=this.random()}draw(e,t,n,r,s,a,o){const l=this.visible(n);for(let c=0;c<l;c++){const h=this.pieces[Math.floor(c*this.pieces.length/l)],d=Math.max(0,Math.min(1,(Ur-h.y)/110,(h.y-xi+40)/50));d<=0||(e.save(),e.translate(r(h.x),s(h.y)),this.drawPiece(e,h,t,a,d,o),e.restore())}}drawPiece(e,t,n,r,s,a){const o=t.depth,l=(d,u,f,g)=>{e.globalAlpha=Math.max(0,Math.min(1,g*s)),e.drawImage(d,-u/2,-f/2,u,f)},c=d=>O0(d,a,.28),h=()=>e.rotate(Math.atan2(-t.vx,t.vy));switch(this.kind){case"leaves":case"pages":case"chaff":{const d=Math.cos(t.flip),u=(this.kind==="leaves"?12+o*10:this.kind==="pages"?13+o*11:12+o*10)*r;e.rotate(t.angle+Math.sin(n*2.1+t.phase)*.5),e.transform(1,0,Math.sin(t.flip*.7)*.28,1,0,0),e.scale(1,Math.max(.14,Math.abs(d)));const f=this.kind==="leaves"?z0(t.variant,d<0):this.kind==="pages"?G0(t.variant,d<0):W0(t.variant);l(c(f),u,u,.72+o*.23);break}case"ash":{const d=(4+o*5)*r;e.rotate(t.angle),e.scale(1,Math.max(.2,Math.abs(Math.cos(t.flip)))),l(c(V0(t.variant)),d,d,.45+o*.3);break}case"snow":{const d=(3+o*o*4.5)*r;l(c(Xo(t.variant%2)),d,d,.6+o*.3);break}case"sleet":if(t.variant%3===0){const d=(3+o*4)*r;l(c(Xo(1)),d,d,.65);break}h(),l(c(Rs("214,236,255")),(1.4+o)*r,(9+o*12)*r,.32+o*.24);break;case"rain":h(),l(c(Rs("196,216,236")),(1.2+o*1.2)*r,(14+o*22)*r,.45+o*.3);break;case"sand":h(),l(c(Rs("232,206,158")),(1.2+o*1.4)*r,(7+o*16)*r,.24+o*.28);break;case"embers":{const d=(4+o*5)*r;h(),e.globalCompositeOperation="lighter",l($o(),d,d*1.9,.55+.25*Math.sin(n*9+t.phase));break}case"motes":{const d=(3+o*3.5)*r;e.globalCompositeOperation="lighter",l(Wo("255,232,180"),d,d,.3+.22*Math.sin(n*2+t.phase));break}case"puffs":case"smoke":{const d=(130+o*170)*r,u=this.kind==="smoke";e.rotate(t.angle*.06),l(qo(u?"72,62,58":"214,222,232",t.variant),d*1.5,d*.7,u?.6:.34);break}}}}const nr=12,qd=1e3/30,j0={leaves:0,cloth:1,water:2,sky:3};function Yd(i,e,t,n){const r=Math.max(i/t,e/n),s=t*r,a=n*r;return{x:(i-s)*.5,y:(e-a)*.42,w:s,h:a}}function K0(i){var t;const e=((t=i.split("/").pop())==null?void 0:t.replace(/\.\w+$/,""))??"";return B0[e]}const Z0=`
attribute vec2 pos;
uniform vec2 size;
uniform vec4 rect;
varying vec2 uv;
void main() {
  uv = (pos * size - rect.xy) / rect.zw;
  gl_Position = vec4(pos.x * 2.0 - 1.0, 1.0 - pos.y * 2.0, 0.0, 1.0);
}`,J0=`
precision highp float;
varying vec2 uv;
uniform sampler2D img;
uniform float t;
uniform float force;
uniform vec4 zone[${nr}];
uniform float mode[${nr}];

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
  for (int i = 0; i < ${nr}; i++) {
    vec4 z = zone[i];
    if (z.z <= 0.0) continue;
    float m = 1.0 - smoothstep(0.55, 1.0, length((uv - z.xy) / z.zw));
    if (m <= 0.0) continue;
    vec2 d;
    if (mode[i] < 0.5) {
      float gust = 0.7 + 0.3 * sin(t * 0.7 + z.x * 9.0);
      d = vec2(noise(uv * 46.0 + vec2(t * 2.1, 0.0)), noise(uv * 46.0 + vec2(7.3, t * 1.7)))
        * 0.0095 * gust * force + vec2(sin(t * 1.3 + uv.y * 14.0) * 0.0022 * gust * force, 0.0);
    } else if (mode[i] < 1.5) {
      float wave = sin(uv.x * 70.0 + uv.y * 34.0 - t * 3.2 + z.x * 20.0);
      d = vec2(wave * 0.0026, wave * 0.0034) * force;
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
}`,yi=Math.random;class Q0{constructor(e){L(this,"warpCanvas");L(this,"fxCanvas");L(this,"ctx");L(this,"gl",null);L(this,"program",null);L(this,"image",null);L(this,"air",jd);L(this,"scene",null);L(this,"emitters",[]);L(this,"weatherId","");L(this,"weather",null);L(this,"weatherSwarm",null);L(this,"weatherBolts",[]);L(this,"windBase",Yo);L(this,"wind",{speed:Yo,gust:0});L(this,"swayTime",0);L(this,"rafId",null);L(this,"lastFrame",0);L(this,"time",0);L(this,"url","");L(this,"disposed",!1);var t,n,r,s,a,o;this.warpCanvas=document.createElement("canvas"),this.fxCanvas=document.createElement("canvas"),this.warpCanvas.className="ab-arena-fx",this.fxCanvas.className="ab-arena-fx",(n=(t=this.warpCanvas).setAttribute)==null||n.call(t,"aria-hidden","true"),(s=(r=this.fxCanvas).setAttribute)==null||s.call(r,"aria-hidden","true"),e.append(this.warpCanvas,this.fxCanvas),this.ctx=((o=(a=this.fxCanvas).getContext)==null?void 0:o.call(a,"2d"))??null}setBackdrop(e){if(this.disposed||e===this.url||typeof Image>"u")return;this.url=e;const t=new Image;t.onload=()=>{var n;this.disposed||this.url!==e||(this.image=t,this.air=e_(t),this.scene=K0(e)??null,this.emitters=(((n=this.scene)==null?void 0:n.effects)??[]).map(Kd),this.initWarp(),this.start())},t.src=e}setWeather(e){var n;const t=e??"";t!==this.weatherId&&(this.weatherId=t,this.weather=$0[t]??null,this.weatherSwarm=this.weather?new $d(this.weather.what,this.weather.count):null,this.weatherBolts=(n=this.weather)!=null&&n.lightning?[[.36,.1],[.66,.14]].map(([r,s])=>Kd({kind:"lightning",u:r,v:s})):[])}setTransform(e){this.warpCanvas.style.transform=e,this.fxCanvas.style.transform=e}dispose(){var e,t,n,r,s,a;this.disposed||(this.disposed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,(t=(e=this.gl)==null?void 0:e.getExtension("WEBGL_lose_context"))==null||t.loseContext(),this.gl=null,(r=(n=this.warpCanvas).remove)==null||r.call(n),(a=(s=this.fxCanvas).remove)==null||a.call(s))}initWarp(){var s,a,o;const e=((s=this.scene)==null?void 0:s.warps)??[];if(this.warpCanvas.style.display=e.length?"":"none",!e.length||!this.image)return;this.gl??(this.gl=((o=(a=this.warpCanvas).getContext)==null?void 0:o.call(a,"webgl"))??null);const t=this.gl;if(!t)return;if(!this.program){const l=t.createProgram();for(const[h,d]of[[t.VERTEX_SHADER,Z0],[t.FRAGMENT_SHADER,J0]]){const u=t.createShader(h);t.shaderSource(u,d),t.compileShader(u),t.attachShader(l,u)}if(t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS)){console.warn("[AshmereBattlefield] Backdrop shader failed:",t.getProgramInfoLog(l)),this.gl=null;return}t.useProgram(l),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW);const c=t.getAttribLocation(l,"pos");t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,0,0),t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),this.program=l}t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,this.image);const n=new Float32Array(nr*4),r=new Float32Array(nr);e.slice(0,nr).forEach((l,c)=>{n.set([l.u,l.v,l.ru,l.rv],c*4),r[c]=j0[l.kind]}),t.uniform4fv(t.getUniformLocation(this.program,"zone"),n),t.uniform1fv(t.getUniformLocation(this.program,"mode"),r)}start(){if(this.rafId!==null||typeof requestAnimationFrame>"u")return;const e=t=>{if(this.disposed||(this.rafId=requestAnimationFrame(e),t-this.lastFrame<qd-2))return;const n=this.lastFrame?Math.min(.1,(t-this.lastFrame)/1e3):qd/1e3;this.lastFrame=t,this.time+=n,this.render(n)};this.rafId=requestAnimationFrame(e)}render(e){var v,w;const t=this.image,n=this.fxCanvas.clientWidth,r=this.fxCanvas.clientHeight;if(!t||!n||!r)return;const s=window.devicePixelRatio||1,a=(A,R)=>{const U=Math.round(n*R),E=Math.round(r*R);(A.width!==U||A.height!==E)&&(A.width=U,A.height=E)};a(this.warpCanvas,Math.min(s,1.5)),a(this.fxCanvas,Math.min(s,2));const o=t.naturalWidth||1280,l=t.naturalHeight||720;this.windBase+=((((v=this.weather)==null?void 0:v.wind)??Yo)-this.windBase)*Math.min(1,e*1.2);const c=q0(this.time);this.wind={speed:this.windBase*(.65+c*1.2),gust:c};const h=.75+Math.min(1.4,Math.abs(this.wind.speed)/260);this.swayTime+=e*(.5+h*.5);const d=this.gl;if(d&&this.program&&((w=this.scene)!=null&&w.warps.length)){const A=this.warpCanvas.width,R=this.warpCanvas.height,U=Yd(A,R,o,l);d.viewport(0,0,A,R),d.uniform2f(d.getUniformLocation(this.program,"size"),A,R),d.uniform4f(d.getUniformLocation(this.program,"rect"),U.x,U.y,U.w,U.h),d.uniform1f(d.getUniformLocation(this.program,"t"),this.swayTime%600),d.uniform1f(d.getUniformLocation(this.program,"force"),h),d.drawArrays(d.TRIANGLE_STRIP,0,4)}const u=this.ctx;if(!u)return;const f=this.fxCanvas.width,g=this.fxCanvas.height,_=Yd(f,g,o,l);u.clearRect(0,0,f,g);const m={u:-_.x/_.w,v:-_.y/_.h,w:f/_.w,h:g/_.h},p=A=>_.x+A*_.w,y=A=>_.y+A*_.h,x=_.h/720;this.weather&&this.drawHaze(u,this.weatherId,f,g);for(const A of this.emitters)this.drawEffect(u,A,e,m,p,y,x);this.weatherSwarm&&this.drawSwarm(u,this.weatherSwarm,e,m,p,y,x);for(const A of this.weatherBolts)this.drawEffect(u,A,e,m,p,y,x);u.globalAlpha=1,u.globalCompositeOperation="source-over"}dot(e,t,n,r,s,a,o){this.stamp(e,Wo(t),n,r,s*2,a*2,o)}stamp(e,t,n,r,s,a,o,l=0){if(!(o<=0)){if(e.globalAlpha=Math.min(1,o),!l){e.drawImage(t,n-s/2,r-a/2,s,a);return}e.save(),e.translate(n,r),e.rotate(l),e.drawImage(t,-s/2,-a/2,s,a),e.restore()}}drawHaze(e,t,n,r){e.globalCompositeOperation="source-over",e.globalAlpha=.16,e.fillStyle=n_(Go(t).fogColor),e.fillRect(0,0,n,r)}drawSwarm(e,t,n,r,s,a,o){const l={left:r.u*1280,width:r.w*1280};e.globalCompositeOperation="source-over",t.update(this.time,n,this.wind,l),t.draw(e,this.time,l,c=>s(c/1280),c=>a(c/720),o,this.air)}drawEffect(e,{effect:t,particles:n,swarm:r},s,a,o,l,c){const h=this.time;switch(e.globalCompositeOperation="source-over",t.kind){case"fire":case"lamp":{e.globalCompositeOperation="lighter";const d=o(t.u),u=l(t.v),f=t.u*97+t.v*53,g=.72+.16*Math.sin(h*11+f)+.12*Math.sin(h*23+f*2.7),_=t.size??1;if(t.kind==="lamp"){const v=34*_*c*(.92+g*.12);this.dot(e,"255,186,92",d,u,v,v,.34*g);break}const m=t.green?"120,255,170":"255,178,74",p=c*_,y=Math.max(-.5,Math.min(.5,this.wind.speed/600));this.dot(e,m,d,u,70*p*(.9+g*.15),70*p*(.9+g*.15),.3*g);const x=X0(!!t.green);for(const v of n){v.age+=s*(1.1+v.r),v.age>=1&&(v.age-=1);const w=v.age;if(v.r>.68){const E=Math.sin(h*5+v.r*30)*14*p*w+y*70*p*w,M=(7-w*3)*p,P=t.green?Wo(m):$o();this.stamp(e,P,d+(v.x-.5)*24*p+E,u-w*100*p,M,M*1.5,1-w,y);continue}const A=(34-w*16)*(.8+v.r*.5)*p,R=d+(v.x-.5)*20*p*(1-w*.5)+y*30*p*w,U=y*.8+Math.sin(h*7+v.r*40)*.18;this.stamp(e,x,R,u+8*p-w*26*p-A*.28,A*.7,A,Math.sin(w*Math.PI)*.62,U)}break}case"smoke":{const d=t.dark?"62,52,48":"196,200,208",u=this.wind.speed*.35;for(const f of n){f.age+=s*.14,f.age>=1&&(f.age-=1);const g=o(t.u)+(f.age*u+Math.sin(h*.9+f.r*20)*7)*c,_=l(t.v)-f.age*110*c,m=(20+f.age*74)*c,p=Math.sin(f.age*Math.PI)*(t.dark?.9:.6);this.stamp(e,qo(d,Math.floor(f.r*3)),g,_,m,m,p,f.r*6+h*(f.r-.5)*.5)}break}case"mist":{for(const d of n){d.x=ir(d.x+(.012+d.r*.018)*s);const u=a.u-.15+d.x*(a.w+.3),f=t.v+(d.y-.5)*.07+Math.sin(h*.3+d.r*25)*.008,g=qo("206,214,224",Math.floor(d.r*3));this.stamp(e,g,o(u),l(f),(300+d.r*240)*c,(66+d.r*56)*c,t.alpha*Math.sin(d.x*Math.PI)*2.2)}break}case"fall":{r&&this.drawSwarm(e,r,s,a,o,l,c);break}case"motes":{e.globalCompositeOperation="lighter";for(const d of n){d.x=ir(d.x+Math.sin(h*.4+d.r*30)*.03*s+.008*s),d.y=ir(d.y-(.01+d.r*.02)*s);const u=(1.4+d.r*1.6)*c;this.dot(e,"255,230,170",o(t.u+d.x*t.w),l(t.v+d.y*t.h),u,u,.4*Math.sin(d.y*Math.PI)*(.6+.4*Math.sin(h*2+d.r*50)))}break}case"embers":{e.globalCompositeOperation="lighter";for(const d of n){d.y=ir(d.y-(.08+d.r*.16)*s),d.x=ir(d.x+Math.sin(h*1.6+d.r*30)*.02*s);const u=(4+d.r*5)*c,f=o(t.u+d.x*t.w),g=l(t.v+d.y*t.h);this.stamp(e,$o(),f,g,u,u*1.5,Math.sin(d.y*Math.PI)*.75,this.wind.speed/500)}break}case"glint":{e.globalCompositeOperation="lighter";for(const d of n){d.age+=s*(.25+d.r*.35),d.age>=1&&(d.age-=1,d.x=yi(),d.y=yi());const u=Math.max(0,Math.sin(d.age*Math.PI*3-Math.PI*2)),f=o(t.u+d.x*t.w),g=l(t.v+d.y*t.h),_=(5+d.r*6)*c*u;this.dot(e,"255,248,220",f,g,_,1.4*c,u),this.dot(e,"255,248,220",f,g,1.4*c,_,u)}break}case"drip":{const d=Rs("186,224,232");for(const u of n){u.y=ir(u.y+(.8+u.r*.6)*s);const f=o(t.u+u.x*t.w),g=l(t.v+u.y*t.h),_=(14+u.r*18)*c;this.stamp(e,d,f,g-_/2,3.4*c,_,.7*Math.sin(u.y*Math.PI)),u.r>.6&&this.stamp(e,Xo(0),f,g,4.5*c,4.5*c,.45*Math.sin(u.y*Math.PI))}break}case"lightning":{const d=n[0];d.age+=s;const u=4+d.r*9;if(d.age>u+.45){d.age=0,d.r=yi();break}const f=d.age-u;if(f<0)break;const g=f<.1?1:f<.18?.25:Math.max(0,1-(f-.18)*3.7);e.globalCompositeOperation="lighter",this.dot(e,"190,205,255",o(t.u),l(t.v),300*c,170*c,g*.6);break}}}}const jd="120,120,128";function e_(i){try{const e=document.createElement("canvas");e.width=e.height=1;const t=e.getContext("2d"),n=i.naturalHeight;t.drawImage(i,0,n*.18,i.naturalWidth,n*.36,0,0,1,1);const[r,s,a]=t.getImageData(0,0,1,1).data;return[r,s,a].map(o=>Math.round(o/16)*16).join(",")}catch{return jd}}function Kd(i){return i.kind==="fall"?{effect:i,particles:[],swarm:new $d(i.what,i.count)}:{effect:i,particles:t_(i)}}function t_(i){const e="count"in i?i.count:i.kind==="fire"?16:i.kind==="smoke"||i.kind==="mist"?9:i.kind==="lightning"?1:0;return Array.from({length:e},(t,n)=>({x:yi(),y:yi(),r:yi(),age:i.kind==="lightning"?0:(n+yi())/e}))}function ir(i){return i-Math.floor(i)}function n_(i){return`#${i.toString(16).padStart(6,"0")}`}const i_=350,r_=980,s_=1900,Cs=120,On={strong:"#62c786",weak:"#d96b5c",utility:"#6fb8d6",neutral:"#8f8578"};function jo(i,e){return!e||i===void 0?On.utility:i==="strong"?On.strong:i==="weak"?On.weak:On.neutral}class Zd{constructor(e){L(this,"container");L(this,"pack");L(this,"callbacks");L(this,"root");L(this,"arenaBgImg");L(this,"arenaBgFade");L(this,"currentBackdropUrl","");L(this,"backdropFx");L(this,"backdropSwapTimer",null);L(this,"roundBadge");L(this,"weatherPill");L(this,"objectivePill");L(this,"inspectToggleBtn");L(this,"settingsToggleBtn");L(this,"playerFrame");L(this,"enemyFrame");L(this,"playerRibbon");L(this,"enemyRibbon");L(this,"ribbonState",{player:null,enemy:null});L(this,"ribbonTimers",{player:null,enemy:null});L(this,"lastActingSide",null);L(this,"stageSlot");L(this,"calloutsLayer");L(this,"logPopover");L(this,"logBody");L(this,"settingsPopover");L(this,"camGentleBtn");L(this,"camStaticBtn");L(this,"tooltipEl");L(this,"dockBanner");L(this,"dockBannerText");L(this,"passBtn");L(this,"abilityBtns");L(this,"swapBtn");L(this,"swapBackdrop");L(this,"swapTitle");L(this,"swapCloseBtn");L(this,"swapList");L(this,"teamOverlay");L(this,"resultOverlay");L(this,"cameraMode");L(this,"inspectMode",!1);L(this,"logOpen",!1);L(this,"settingsOpen",!1);L(this,"swapOpen",!1);L(this,"swapForced",!1);L(this,"allyTargetSlot",null);L(this,"inputLocked",!1);L(this,"disposed",!1);L(this,"currentState",null);L(this,"currentViewModels",[]);L(this,"logEntries",[]);L(this,"holdTimer",null);L(this,"suppressClickSlot",null);L(this,"calloutTimers",new Set);L(this,"onKeyDownBound");this.container=e.container,this.pack=e.pack,this.callbacks=e.callbacks??{},this.cameraMode=e.cameraMode??"gentle_pan",Jl(),this.root=C("div","ab-root");const t=C("div","ab-arena-bg");this.arenaBgImg=document.createElement("img"),this.arenaBgImg.className="ab-arena-bg-img",this.arenaBgImg.alt="",this.arenaBgImg.decoding="async",this.arenaBgFade=document.createElement("img"),this.arenaBgFade.className="ab-arena-bg-fade",this.arenaBgFade.alt="",this.arenaBgFade.decoding="async";const n=C("div","ab-arena-bg-vignette");t.append(this.arenaBgImg,this.arenaBgFade),this.backdropFx=new Q0(t),t.append(n);const r=C("header","ab-top-bar"),s=C("div","ab-header-grid"),a=C("div","ab-unit-col ab-col-player");this.playerFrame=C("div","ab-unit-frame ab-player"),this.playerFrame.setAttribute("role","button"),this.playerFrame.title="Tap to view full combat log",this.playerFrame.addEventListener("click",()=>this.toggleLog()),this.playerRibbon=C("div","ab-action-ribbon ab-ribbon-player is-empty"),this.playerRibbon.setAttribute("role","button"),this.playerRibbon.title="Tap to view full combat log",this.playerRibbon.addEventListener("click",()=>this.toggleLog()),a.append(this.playerFrame,this.playerRibbon);const o=C("div","ab-center-crest");this.roundBadge=C("span","ab-round-badge","Rd 1"),this.weatherPill=C("div","ab-weather-pill ab-hidden"),this.objectivePill=C("div","ab-objective-pill ab-hidden");const l=C("div","ab-crest-tools");this.inspectToggleBtn=gt("ab-crest-btn","?","Toggle ability tooltip inspect mode"),this.settingsToggleBtn=gt("ab-crest-btn","⚙","Battle settings"),this.inspectToggleBtn.addEventListener("click",()=>this.toggleInspectMode()),this.settingsToggleBtn.addEventListener("click",()=>this.toggleSettings()),l.append(this.inspectToggleBtn,this.settingsToggleBtn),o.append(this.roundBadge,this.weatherPill,this.objectivePill,l);const c=C("div","ab-unit-col ab-col-enemy");this.enemyFrame=C("div","ab-unit-frame ab-enemy"),this.enemyFrame.setAttribute("role","button"),this.enemyFrame.title="Tap to view full combat log",this.enemyFrame.addEventListener("click",()=>this.toggleLog()),this.enemyRibbon=C("div","ab-action-ribbon ab-ribbon-enemy is-empty"),this.enemyRibbon.setAttribute("role","button"),this.enemyRibbon.title="Tap to view full combat log",this.enemyRibbon.addEventListener("click",()=>this.toggleLog()),c.append(this.enemyFrame,this.enemyRibbon),s.append(a,o,c),r.append(s);const h=C("div","ab-stage-wrap");this.stageSlot=C("div","ab-stage-slot"),this.calloutsLayer=C("div","ab-callouts-layer"),this.logPopover=C("aside","ab-popover ab-hidden");const d=C("div","ab-popover-header");d.append(C("span","","Tactical Log"));const u=gt("ab-icon-btn","✕","Close log");u.addEventListener("click",()=>this.setLogOpen(!1)),d.append(u),this.logBody=C("div","ab-log-body"),this.logPopover.append(d,this.logBody),this.settingsPopover=C("aside","ab-popover ab-hidden");const f=C("div","ab-popover-header");f.append(C("span","","Settings"));const g=gt("ab-icon-btn","✕","Close settings");g.addEventListener("click",()=>this.setSettingsOpen(!1)),f.append(g);const _=C("div","ab-settings-body"),m=C("div","ab-setting-row");m.append(C("span","","Camera"));const p=C("div","ab-segmented");this.camGentleBtn=gt("","Gentle Pan"),this.camStaticBtn=gt("","Locked Static"),this.camGentleBtn.addEventListener("click",()=>this.handleCameraSelect("gentle_pan")),this.camStaticBtn.addEventListener("click",()=>this.handleCameraSelect("static")),p.append(this.camGentleBtn,this.camStaticBtn),m.append(p),_.append(m),this.settingsPopover.append(f,_),this.syncCameraButtons(),this.tooltipEl=C("div","ab-tooltip ab-hidden"),this.tooltipEl.setAttribute("role","tooltip"),this.swapBackdrop=C("div","ab-drawer-backdrop ab-hidden"),this.swapBackdrop.addEventListener("click",E=>{E.target===this.swapBackdrop&&!this.swapForced&&this.closeSwapDrawer()});const y=C("div","ab-drawer"),x=C("div","ab-drawer-header");this.swapTitle=C("div","ab-drawer-title","Swap Companion"),this.swapCloseBtn=gt("ab-icon-btn","✕","Close swap drawer"),this.swapCloseBtn.addEventListener("click",()=>this.closeSwapDrawer()),x.append(this.swapTitle,this.swapCloseBtn),this.swapList=C("div","ab-swap-list"),y.append(x,this.swapList),this.swapBackdrop.append(y),h.append(this.calloutsLayer,this.logPopover,this.settingsPopover,this.tooltipEl,this.swapBackdrop);const v=C("footer","ab-dock");this.dockBanner=C("div","ab-dock-banner ab-hidden"),this.dockBannerText=C("span","","Active companion is stunned."),this.passBtn=gt("ab-pass-btn","Pass Turn [P]"),this.passBtn.addEventListener("click",()=>{var E,M;this.inputLocked||(this.hideTooltip(),(M=(E=this.callbacks).onAction)==null||M.call(E,{type:"PASS"}))}),this.dockBanner.append(this.dockBannerText,this.passBtn);const w=C("div","ab-dock-grid"),A=this.createAbilityButton(0),R=this.createAbilityButton(1),U=this.createAbilityButton(2);this.abilityBtns=[A,R,U],this.swapBtn=gt("ab-action-btn ab-swap-btn",""),this.swapBtn.addEventListener("click",()=>{!this.currentState||this.inputLocked||(this.hideTooltip(),this.openSwapDrawer(this.currentState,!1))}),w.append(A,R,U,this.swapBtn),v.append(this.dockBanner,w),this.teamOverlay=C("div","ab-overlay ab-hidden"),this.resultOverlay=C("div","ab-overlay ab-hidden"),this.root.append(t,this.stageSlot,r,h,v,this.teamOverlay,this.resultOverlay),this.container.appendChild(this.root),this.onKeyDownBound=E=>this.handleKeyDown(E),typeof window<"u"&&window.addEventListener("keydown",this.onKeyDownBound)}getStageContainer(){return this.stageSlot}setArenaBackdrop(e){if(!(this.disposed||!e||e===this.currentBackdropUrl)){if(this.backdropFx.setBackdrop(e),!this.currentBackdropUrl){this.currentBackdropUrl=e,this.arenaBgImg.onload=()=>{this.arenaBgImg.classList.add("is-loaded")},this.arenaBgImg.src=e,this.arenaBgImg.complete&&this.arenaBgImg.classList.add("is-loaded");return}this.backdropSwapTimer!==null&&(clearTimeout(this.backdropSwapTimer),this.backdropSwapTimer=null),this.currentBackdropUrl=e,this.arenaBgFade.classList.remove("is-visible"),this.arenaBgFade.onload=()=>{this.disposed||(this.arenaBgFade.classList.add("is-visible"),this.backdropSwapTimer=setTimeout(()=>{this.disposed||(this.arenaBgImg.src=e,this.arenaBgImg.classList.add("is-loaded"),this.arenaBgFade.classList.remove("is-visible"),this.backdropSwapTimer=null)},460))},this.arenaBgFade.src=e}}setBackdropParallax(e){if(this.disposed)return;const n=`translate3d(${Math.max(-18,Math.min(18,-e*14)).toFixed(1)}px, 0, 0)`;this.backdropFx.setTransform(n),this.arenaBgImg.style.transform=n,this.arenaBgFade.style.transform=n}renderBattle(e,t=!1){var n;this.disposed||(this.currentState=e,this.inputLocked=t,t||this.backdropFx.setWeather(((n=e.weather)==null?void 0:n.id)??null),this.roundBadge.textContent=`Rd ${e.round}`,this.renderWeatherPill(e),e.objectiveCount>0?(this.objectivePill.textContent=`${e.objectiveLabel}: ${e.objectivesBroken} / ${e.objectiveCount}`,this.objectivePill.classList.remove("ab-hidden")):this.objectivePill.classList.add("ab-hidden"),this.renderUnitFrame(this.playerFrame,e.player,!1),this.renderUnitFrame(this.enemyFrame,e.enemy,!0,e.bearingDuel),this.markFirstStriker(e),this.renderDock(e,t),e.phase==="AWAITING_FORCED_SWAP"&&!t?this.openSwapDrawer(e,!0):this.swapOpen&&!this.swapForced&&(this.allyTargetSlot!==null?this.populateAllyTargetDrawer(e,this.allyTargetSlot):this.populateSwapDrawer(e)))}appendLogEvents(e,t){var r;if(this.disposed)return;const n=ic(e,t,this.pack,{bearingDuel:(r=this.currentState)==null?void 0:r.bearingDuel});if(n.length!==0){for(const s of n)this.logEntries.push(s);this.logEntries.length>Cs&&(this.logEntries=this.logEntries.slice(-Cs)),this.renderLogBody()}}appendLogEntry(e){this.disposed||(this.logEntries.push(e),this.logEntries.length>Cs&&(this.logEntries=this.logEntries.slice(-Cs)),this.renderLogBody())}clearLog(){this.logEntries=[],this.logBody.textContent="",this.clearActionRibbons()}handleLiveEvent(e){var n,r;if(this.disposed)return;const t=!!((n=this.currentState)!=null&&n.bearingDuel);switch(e.type){case"WEATHER_CHANGED":case"WEATHER_EXPIRED":this.backdropFx.setWeather(e.type==="WEATHER_CHANGED"?e.weatherId:null);break;case"ROUND_START":this.lastActingSide=null,this.settleRibbon("player"),this.settleRibbon("enemy");return;case"ABILITY_USED":{this.lastActingSide=e.side;const a=e.style==="spell"||e.style==="buff"?"✦":"⚔";this.updateRibbon(e.side,{title:`${a} ${e.abilityName}`,outcome:"",details:[],accent:Tn[e.family]??"#d8a24c",tone:"neutral",abilityId:e.abilityId,totalDamage:0,hitCount:0});return}case"DAMAGE":{const s=e.effectiveness==="strong"?"Strong ▲":e.effectiveness==="weak"?"Weak ▼":"",a=[];e.amplifiedByHowl&&a.push("2× Amp"),e.cappedByMagic&&a.push("Magic Cap"),e.reducedByBoss&&a.push("Boss DR"),e.reducedBySandstorm&&a.push("Squall DR");const o=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"damage",l=t&&e.targetSide==="enemy"?"Bearing":"dmg";if(e.sourceKind==="ability"&&((r=this.ribbonState[e.sourceSide])==null?void 0:r.abilityId)===e.abilityId){const g=this.ribbonState[e.sourceSide],_=(g.totalDamage??0)+e.amount,m=(g.hitCount??0)+1,p=e.totalHits&&e.totalHits>1?` (${m} hits)`:"",y=[`→ ${_} ${l}${p}`];s&&y.push(s);const x=[...g.details];for(const v of a)x.includes(v)||x.push(v);this.updateRibbon(e.sourceSide,{...g,outcome:y.join(" · "),details:x,tone:o,totalDamage:_,hitCount:m});return}const c=e.sourceKind==="delayed"?e.sourceSide:e.targetSide,h=e.sourceKind==="dot"?`🔥 DoT -${e.amount} ${l}`:e.sourceKind==="weather"?`❄ Weather -${e.amount} ${l}`:`⚔ Delayed -${e.amount} ${l}`,d=this.ribbonState[c];if(d&&d.abilityId&&e.sourceKind!=="delayed"){const g=d.details.includes(h)?d.details:[...d.details,h];this.updateRibbon(c,{...d,details:g});return}const u=e.sourceKind==="dot"?"🔥 DoT":e.sourceKind==="weather"?"❄ Weather":"⚔ Delayed Strike",f=[`→ ${e.amount} ${l}`];s&&f.push(s),this.updateRibbon(c,{title:u,outcome:f.join(" · "),details:a,accent:e.sourceKind==="weather"?"#88c2d8":"#d96b5c",tone:o});return}case"ATTACK_MISSED":{const s=this.ribbonState[e.attackerSide],a=e.reason==="deflected"?"→ Deflected!":"→ Missed!";s&&s.abilityId===e.abilityId?this.updateRibbon(e.attackerSide,{...s,outcome:a,tone:"status"}):this.updateRibbon(e.attackerSide,{title:"⚔ Strike",outcome:a,details:[],accent:"#a99d8b",tone:"status"});return}case"HEAL":{const s=this.ribbonState[e.side];if(e.sourceKind==="ability"&&s&&s.abilityId===e.abilityId){this.updateRibbon(e.side,{...s,outcome:s.outcome?`${s.outcome} · +${e.amount} HP`:`→ +${e.amount} HP`,tone:"heal"});return}if((e.sourceKind==="passive"||e.sourceKind==="hot")&&s&&s.abilityId){const o=e.sourceKind==="passive"?`★ Recovery +${e.amount} HP`:`✦ Regen +${e.amount} HP`,l=s.details.includes(o)?s.details:[...s.details,o];this.updateRibbon(e.side,{...s,details:l});return}const a=e.sourceKind==="passive"?"★ Recovery":e.sourceKind==="hot"?"✦ Regen":"✦ Field Draught";this.updateRibbon(e.side,{title:a,outcome:`→ +${e.amount} HP`,details:[],accent:"#6da882",tone:"heal"});return}case"STATUS_APPLIED":{const s=`${e.statusName} ${e.duration}r`,a=this.lastActingSide;if(a&&this.ribbonState[a]){const o=this.ribbonState[a];if(!o.outcome)this.updateRibbon(a,{...o,outcome:`→ ${s}`,tone:"status"});else{const l=o.details.includes(s)?o.details:[...o.details,s];this.updateRibbon(a,{...o,details:l})}return}this.updateRibbon(e.side,{title:"✦ Status",outcome:`→ ${s}`,details:[],accent:"#d8a24c",tone:"status"});return}case"STATUS_IMMUNE":{const s=this.lastActingSide;if(s&&this.ribbonState[s]){const a=this.ribbonState[s],o=`Immune (${e.reason.replace(/_/g," ")})`,l=a.details.includes(o)?a.details:[...a.details,o];this.updateRibbon(s,{...a,details:l})}return}case"WEATHER_CHANGED":{const s=this.pack.getWeatherDisplayName(e.weatherId)||e.weatherName,a=`${s} (${e.duration}r)`,o=this.ribbonState[e.sourceSide];if(o&&o.abilityId&&this.lastActingSide===e.sourceSide){if(!o.outcome)this.updateRibbon(e.sourceSide,{...o,outcome:`→ ${a}`,tone:"weather"});else{const l=`❄ ${a}`,c=o.details.includes(l)?o.details:[...o.details,l];this.updateRibbon(e.sourceSide,{...o,details:c})}return}this.updateRibbon(e.sourceSide,{title:`❄ ${s}`,outcome:`→ ${e.duration} rounds`,details:[],accent:"#88c2d8",tone:"weather"});return}case"TELEGRAPH_STARTED":this.updateRibbon(e.side,{title:"⚠ Charging",outcome:e.label,details:[],accent:"#e86c5c",tone:"telegraph"});return;case"TELEGRAPH_CANCELLED":this.updateRibbon(e.side,{title:"✕ Interrupted",outcome:"Stun broke charge!",details:[],accent:"#d8a24c",tone:"status"});return;case"PHASE_CHANGED":this.updateRibbon(e.side,{title:"✦ Phase Shift",outcome:e.banner,details:[],accent:"#e5b762",tone:"telegraph"});return;case"UNIT_SWAPPED":this.lastActingSide=e.side,this.updateRibbon(e.side,{title:"⇄ Swap",outcome:`Sent out ${e.unitName}`,details:[],accent:"#c8b07a",tone:"neutral"});return;case"PASSIVE_TRIGGERED":{if(e.passive==="humanoid_recovery")return;const s=`★ ${e.detail||e.passive.replace(/_/g," ")}`,a=this.ribbonState[e.side];if(a&&a.abilityId){const o=a.details.includes(s)?a.details:[...a.details,s];this.updateRibbon(e.side,{...a,details:o})}else this.updateRibbon(e.side,{title:s,outcome:"",details:[],accent:"#c49cf0",tone:"status"});return}case"TRINKET_TRIGGERED":{const s=`◆ ${e.trinketName}`,a=this.ribbonState[e.side];if(a){const o=a.details.includes(s)?a.details:[...a.details,s];this.updateRibbon(e.side,{...a,details:o})}return}case"TURN_PASSED":this.lastActingSide=e.side,this.updateRibbon(e.side,{title:"⏳ Pass",outcome:"Held stance",details:[],accent:"#9a8f80",tone:"neutral"});return;case"TURN_SKIPPED":this.lastActingSide=e.side,this.updateRibbon(e.side,{title:"⚡ Stunned",outcome:"Turn skipped",details:[],accent:"#d8a24c",tone:"status"});return;case"UNIT_KO":this.updateRibbon(e.side,{title:"✕ Fallen",outcome:`${e.unitName} knocked out`,details:[],accent:"#d96b5c",tone:"ko"});return;case"OBJECTIVE_PROGRESS":this.updateRibbon("enemy",{title:"✦ Objective",outcome:`${e.label}: ${e.broken} / ${e.total}`,details:[],accent:"#f3d88b",tone:"status"});return;default:return}}showCallout(e){if(this.disposed)return;const t=C("div",`ab-callout ab-side-${e.side} ab-callout-${e.kind}`,e.text);this.calloutsLayer.appendChild(t);const n=setTimeout(()=>{this.calloutTimers.delete(n),t.remove()},r_);this.calloutTimers.add(n)}showTeamSelect(e){if(this.disposed)return;const t=e.maxSquadSize??3;let n=tc(e.roster,e.lastSquadIds,e.hardMode,t);const r=e.unlockedTrinkets??[];let s=null,a=null;const o=new Map,l=new Map;for(const h of e.roster){const d=e.pack.getUnit(h.unitId),u=h.loadout??d.abilities;o.set(h.unitId,[u[0],u[1],u[2]]),l.set(h.unitId,h.trinketId??null)}const c=()=>{var M,P;const h=this.teamOverlay.querySelector(".ab-modal-body"),d=h?h.scrollTop:0;this.teamOverlay.textContent="";const u=C("div","ab-modal"),f=C("div","ab-modal-header");f.append(C("div","ab-modal-kicker",e.hardMode?"Team Select · Hard Mode":"Team Select"),C("div","ab-modal-title",e.encounter.title));const g=C("div","ab-modal-body"),_=C("div","ab-intel-section");_.append(C("div","ab-section-label","Encounter Intel · Resistances & Enemy Moves"));const m=oc(e.encounter,e.pack);for(const N of m){const z=C("div","ab-intel-card");z.style.setProperty("--ab-intel-accent",Tn[N.family]??"#d96b5c");const q=C("div","ab-intel-head"),j=C("div","ab-intel-name"),X=C("span","ab-family-dot");X.style.backgroundColor=Tn[N.family]??"#d8a24c",j.append(X,document.createTextNode(N.name)),N.isBoss&&j.append(C("span","ab-boss-tag","Boss")),q.append(j,C("span","ab-unit-level",`Lv ${N.level} · ${N.familyName}`)),z.append(q);const V=C("div","ab-intel-pills");N.weakToAttackFamilies.length>0&&V.append(C("span","ab-intel-pill ab-intel-pill-good",`Weak vs: ${N.weakToAttackFamilies.join(", ")} (+50%)`)),N.resistsAttackFamilies.length>0&&V.append(C("span","ab-intel-pill ab-intel-pill-warn",`Resists: ${N.resistsAttackFamilies.join(", ")} (-33%)`)),V.append(C("span","ab-intel-pill ab-intel-pill-info",`Attacks: Strong vs ${N.dealsStrongTo} · Weak vs ${N.dealsWeakTo}`));for(const B of N.traits)V.append(C("span","ab-intel-pill ab-intel-pill-trait",B));if(z.append(V),N.abilities.length>0){const B=C("div","ab-intel-moves");for(const te of N.abilities){const se=C("div","ab-intel-move"),me=C("div","ab-intel-move-head"),Re=C("span","ab-family-dot");Re.style.backgroundColor=Tn[te.family]??"#d8a24c",me.append(Re,C("span","",te.name));for(const Ve of te.tags)me.append(C("span",Ve==="Telegraphed"?"ab-badge ab-badge-stunned":"ab-badge ab-badge-acc",Ve));se.append(me,C("div","ab-intel-move-desc",te.description)),B.append(se)}z.append(B)}_.append(z)}g.append(_),e.autoRallied&&g.append(C("div","ab-notice-banner","All companions were Downed — rallied your squad at 1 HP to prevent soft-lock.")),g.append(C("div","ab-section-label",`Your Squad & Loadout (Pick up to ${t} · Slot 1 Leads First)`));const p=C("div","ab-color-key"),y=[[On.strong,"Strong (+50%)"],[On.utility,"Utility / Ward / Heal"],[On.neutral,"Neutral"],[On.weak,"Resisted (-33%)"]];for(const[N,z]of y){const q=C("span","ab-key-item"),j=C("span","ab-key-swatch");j.style.backgroundColor=N,q.append(j,document.createTextNode(z)),p.append(q)}g.append(p);const x=C("div","ab-roster-grid");for(const N of e.roster){const z=e.hardMode&&N.hp<=0,q=n.indexOf(N.unitId),j=q>=0,X=e.pack.getUnit(N.unitId),V=X.abilityPool??X.abilities.map(Ne=>({id:Ne,unlockLevel:1})),B=new Set(N.unlockedAbilities??V.filter(Ne=>Ne.unlockLevel<=N.level).map(Ne=>Ne.id)),te=o.get(N.unitId)??[...X.abilities],se=l.get(N.unitId)??null,me=B.size>3||r.length>0,Re=oa(N.family,te,e.encounter,e.pack),Ve=C("div","ab-roster-item"),Z=gt(`ab-roster-card${j?" ab-selected":""}`,"");Z.disabled=z;const re=C("div","ab-roster-card-top"),ge=C("div","");ge.style.display="flex",ge.style.alignItems="center",ge.style.gap="9px",ge.style.minWidth="0";const le=C("span","ab-roster-slot-num",j?String(q+1):""),Ee=C("div","");Ee.style.minWidth="0";const Xe=C("div","ab-intel-move-head");Xe.append(C("span","ab-unit-name",N.name)),q===0?Xe.append(C("span","ab-lead-badge","★ Leads First")):q>0&&Xe.append(C("span","ab-reserve-badge",`Reserve #${q+1}`));const Ae=C("div","ab-unit-subrow"),ht=C("span","ab-family-tag"),dt=C("span","ab-family-dot");if(dt.style.backgroundColor=Tn[N.family]??"#d8a24c",ht.append(dt,document.createTextNode(`${e.pack.getFamilyDisplayName(N.family)} · Lv ${N.level}`)),Ae.append(ht),se){const Ne=e.pack.getTrinket(se),Se=C("span","ab-status-pill ab-status-trinket",Ne?`◆ ${Ne.name} (${Ne.shortEffect})`:se);Se.title=(Ne==null?void 0:Ne.description)??se,Ae.append(Se)}if(Ee.append(Xe,Ae),Re.badges.length>0){const Ne=C("div","ab-roster-matchups");for(const Se of Re.badges)Ne.append(C("span",`ab-intel-pill ab-intel-pill-${Se.tone}`,Se.label));Ee.append(Ne)}ge.append(le,Ee);const He=C("div","");if(He.style.textAlign="right",He.style.flexShrink="0",z)He.append(C("span","ab-badge ab-badge-stunned","Downed · 0 HP"));else{const Ne=e.hardMode?N.hp:N.maxHp;He.append(C("div","ab-unit-level",`${Ne} / ${N.maxHp} HP`))}re.append(ge,He);const I=C("div","ab-roster-moves-strip");for(const Ne of Re.moveSummaries){const Se=C("div","ab-roster-move-mini");Se.style.setProperty("--ab-move-accent",jo(Ne.effectiveness,Ne.effectiveness!==void 0));const Ce=C("div","ab-roster-move-title");Ce.append(C("span","",Ne.name)),Ne.effectiveness==="strong"?Ce.append(C("span","ab-badge ab-badge-strong","Strong ▲")):Ne.effectiveness==="weak"&&Ce.append(C("span","ab-badge ab-badge-weak","Weak ▼")),Se.append(Ce,C("div","ab-roster-move-desc",Ne.description)),I.append(Se)}if(Z.append(re,I),Z.addEventListener("click",()=>{z||(j?n=n.filter(Ne=>Ne!==N.unitId):n.length<t&&(n=[...n,N.unitId]),c())}),Ve.append(Z),me||q>0){const Ne=C("div","ab-roster-toolbar");if(q>0){const Se=gt("ab-make-lead-btn","★ Make Lead");Se.addEventListener("click",()=>{n=[N.unitId,...n.filter(Ce=>Ce!==N.unitId)],a=`${N.name} will lead first.`,c()}),Ne.append(Se)}if(me){const Se=s===N.unitId,Ce=gt("ab-loadout-toggle",Se?"Hide Moves & Trinket ▲":"Customize Moves & Trinket ▼");Ce.addEventListener("click",()=>{s=Se?null:N.unitId,c()}),Ne.append(Ce)}if(Ve.append(Ne),me&&s===N.unitId){const Se=C("div","ab-loadout-panel");Se.append(C("div","ab-loadout-section-title","Active Moves (Tap to equip 3)"));const Ce=C("div","ab-pick-move-list"),Me=oa(N.family,V.map(We=>We.id),e.encounter,e.pack).moveSummaries;if(V.forEach((We,ye)=>{const T=e.pack.getAbility(We.id),b=Me[ye],O=B.has(We.id),J=te.includes(We.id),Q=gt(`ab-pick-move-card${J?" ab-active":""}`,"");Q.style.setProperty("--ab-move-accent",jo(b.effectiveness,b.effectiveness!==void 0)),Q.disabled=!O;const K=C("div","ab-intel-move-head");K.append(C("span","",O?T.name:`${T.name} (Lv ${We.unlockLevel})`)),b.effectiveness==="strong"?K.append(C("span","ab-badge ab-badge-strong","Strong ▲")):b.effectiveness==="weak"&&K.append(C("span","ab-badge ab-badge-weak","Weak ▼"));for(const ce of b.tags)K.append(C("span","ab-badge ab-badge-acc",ce));Q.append(K,C("div","ab-intel-move-desc",T.description)),Q.addEventListener("click",()=>{var ae,de;if(!O)return;const ce=Gs(te,We.id);ce&&(o.set(N.unitId,ce),(de=(ae=this.callbacks).onLoadoutChange)==null||de.call(ae,N.unitId,ce),a=`${N.name} equipped ${T.name}.`,c())}),Ce.append(Q)}),Se.append(Ce),r.length>0){Se.append(C("div","ab-loadout-section-title","Field Trinket · Passive Bonus (Active automatically while worn — 1 per companion)"));const We=C("div","ab-pick-move-list"),ye=gt(`ab-pick-move-card${se===null?" ab-active":""}`,"");ye.style.setProperty("--ab-move-accent",On.neutral),ye.append(C("div","ab-intel-move-head","No Trinket"),C("div","ab-intel-move-desc","Leave this companion's passive trinket slot empty.")),ye.addEventListener("click",()=>{var T,b;l.set(N.unitId,null),(b=(T=this.callbacks).onTrinketEquip)==null||b.call(T,N.unitId,null),a=`${N.name} unequipped trinket.`,c()}),We.append(ye);for(const T of r){const b=e.pack.getTrinket(T),O=se===T;let J=null;for(const[ce,ae]of l.entries())if(ce!==N.unitId&&ae===T){J=((M=e.pack.book.units[ce])==null?void 0:M.name)??((P=e.roster.find(de=>de.unitId===ce))==null?void 0:P.name)??ce;break}const Q=gt(`ab-pick-move-card${O?" ab-active":""}`,"");Q.style.setProperty("--ab-move-accent","#d8a24c"),Q.title=(b==null?void 0:b.description)??T;const K=C("div","ab-intel-move-head");K.append(C("span","",(b==null?void 0:b.name)??T),C("span","ab-badge ab-badge-bonus","Passive")),J&&K.append(C("span","ab-badge ab-badge-cd",`On ${J}`)),Q.append(K,C("div","ab-intel-move-desc",(b==null?void 0:b.description)??(b==null?void 0:b.shortEffect)??"")),Q.addEventListener("click",()=>{var ae,de,$e;const ce=(de=(ae=this.callbacks).onTrinketEquip)==null?void 0:de.call(ae,N.unitId,T);for(const[ne,_e]of l.entries())ne!==N.unitId&&_e===T&&l.set(ne,null);if(l.set(N.unitId,T),ce!=null&&ce.movedFromUnitId){const ne=(($e=e.pack.book.units[ce.movedFromUnitId])==null?void 0:$e.name)??ce.movedFromUnitId;a=`Moved ${(b==null?void 0:b.name)??T} from ${ne}.`}else a=`${N.name} equipped ${(b==null?void 0:b.name)??T}.`;c()}),We.append(Q)}Se.append(We)}Ve.append(Se)}}x.append(Ve)}g.append(x);const v=C("div","ab-modal-footer"),w=C("div","ab-footer-lead"),A=n.map(N=>{var z;return((z=e.roster.find(q=>q.unitId===N))==null?void 0:z.name)??N});A.length>0?w.append(C("div","ab-footer-lead-main",`★ Leads First: ${A[0]}`),C("div","ab-footer-lead-sub",a||(A.length>1?`Reserves: ${A.slice(1).join(", ")}`:"No reserves selected"))):w.append(C("div","ab-footer-lead-main","Select at least 1 companion to lead"));const R=C("div","ab-footer-actions"),U=C("span","ab-round-badge",`${n.length} / ${t}`),E=gt("ab-btn-primary","Start Battle");E.disabled=n.length===0,E.addEventListener("click",()=>{var N,z;n.length!==0&&(this.hideTeamSelect(),(z=(N=this.callbacks).onTeamConfirm)==null||z.call(N,[...n]))}),R.append(U,E),v.append(w,R),u.append(f,g,v),this.teamOverlay.append(u),d>0&&(g.scrollTop=d)};c(),this.teamOverlay.classList.remove("ab-hidden")}hideTeamSelect(){this.teamOverlay.classList.add("ab-hidden"),this.teamOverlay.textContent=""}openSwapDrawer(e,t=!1){this.disposed||(this.currentState=e,this.allyTargetSlot=null,this.swapOpen=!0,this.swapForced=t,this.swapTitle.textContent=t?"Choose Next Companion":"Swap Companion (Braced 50% DR)",this.swapCloseBtn.style.display=t?"none":"",this.populateSwapDrawer(e),this.swapBackdrop.classList.remove("ab-hidden"))}openAllyTargetDrawer(e,t,n){this.disposed||(this.currentState=e,this.allyTargetSlot=t,this.swapOpen=!0,this.swapForced=!1,this.swapTitle.textContent=`${n} — Choose Ally`,this.swapCloseBtn.style.display="",this.populateAllyTargetDrawer(e,t),this.swapBackdrop.classList.remove("ab-hidden"))}closeSwapDrawer(){this.swapForced||(this.swapOpen=!1,this.allyTargetSlot=null,this.swapBackdrop.classList.add("ab-hidden"))}showVictory(e,t){if(this.disposed)return;this.swapForced=!1,this.closeSwapDrawer(),this.hideTooltip(),this.resultOverlay.textContent="";const n=C("div","ab-modal"),r=C("div","ab-modal-header");r.append(C("div","ab-modal-kicker",e.bearingDuel?"Formal Yield":"Victory"),C("div","ab-modal-title",e.encounterTitle));const s=C("div","ab-modal-body"),a=C("div","ab-xp-list");for(const c of t){const h=e.player.units.find(x=>x.unitId===c.unitId),d=(h==null?void 0:h.name)??this.pack.getUnit(c.unitId).name,u=C("div","ab-xp-row"),f=C("div","ab-xp-top");f.append(C("span","ab-unit-name",d));const g=C("div","");g.style.display="flex",g.style.alignItems="center",g.style.gap="6px",g.append(C("span","ab-unit-level",`+${c.xpGained} XP`)),c.leveledUp?g.append(C("span","ab-levelup-chip",`Lv ${c.oldLevel} → Lv ${c.newLevel}`)):g.append(C("span","ab-round-badge",`Lv ${c.newLevel}`)),f.append(g),u.append(f);const _=dr(c.newLevel,this.pack.getLevelCap()),m=_>0?Math.min(100,Math.round(c.newXp/_*100)):100,p=C("div","ab-xp-bar"),y=C("div","ab-xp-bar-fill");if(y.style.width=`${m}%`,p.append(y),u.append(p),c.leveledUp){const x=c.newStats.maxHp-c.oldStats.maxHp,v=c.newStats.power-c.oldStats.power,w=c.newStats.speed-c.oldStats.speed;u.append(C("div","ab-stat-deltas",`Level Up! +${x} HP · +${v} Power · +${w} Speed`))}if(c.unlockedAbilityIds&&c.unlockedAbilityIds.length>0)for(const x of c.unlockedAbilityIds){const v=this.pack.core.abilities[x];v&&u.append(C("div","ab-move-unlock",`New Move Unlocked: ${v.name} — ${v.description}`))}a.append(u)}s.append(a);const o=C("div","ab-modal-footer"),l=gt("ab-btn-primary","Continue");l.addEventListener("click",()=>{var c,h;this.hideResultOverlay(),(h=(c=this.callbacks).onVictoryContinue)==null||h.call(c)}),o.append(l),n.append(r,s,o),this.resultOverlay.append(n),this.resultOverlay.classList.remove("ab-hidden")}showDefeat(e){if(this.disposed)return;this.swapForced=!1,this.closeSwapDrawer(),this.hideTooltip(),this.resultOverlay.textContent="";const t=C("div","ab-modal"),n=C("div","ab-modal-header");n.append(C("div","ab-modal-kicker","Defeat"),C("div","ab-modal-title",e.encounterTitle));const r=C("div","ab-modal-body");r.append(C("div","",e.bearingDuel?"Your squad can stand no longer. The Trial is decided; the tale goes on.":e.noRetry?"Your squad can stand no longer. This fight can't be retried; the story goes on.":"Your squad has fallen. Retry this encounter from Turn 1 or continue on."));const s=C("div","ab-modal-footer"),a=gt("ab-btn-secondary","Retry Battle");a.addEventListener("click",()=>{var l,c;this.hideResultOverlay(),(c=(l=this.callbacks).onDefeatRetry)==null||c.call(l)});const o=gt("ab-btn-primary","Continue");o.addEventListener("click",()=>{var l,c;this.hideResultOverlay(),(c=(l=this.callbacks).onDefeatContinue)==null||c.call(l)}),e.bearingDuel||e.noRetry?s.append(o):s.append(a,o),t.append(n,r,s),this.resultOverlay.append(t),this.resultOverlay.classList.remove("ab-hidden")}hideResultOverlay(){this.resultOverlay.classList.add("ab-hidden"),this.resultOverlay.textContent=""}setCameraMode(e){this.cameraMode=e,this.syncCameraButtons()}dispose(){if(!this.disposed){this.disposed=!0,this.backdropFx.dispose(),this.holdTimer&&(clearTimeout(this.holdTimer),this.holdTimer=null),this.backdropSwapTimer!==null&&(clearTimeout(this.backdropSwapTimer),this.backdropSwapTimer=null);for(const e of this.calloutTimers)clearTimeout(e);this.calloutTimers.clear();for(const e of["player","enemy"])this.ribbonTimers[e]&&(clearTimeout(this.ribbonTimers[e]),this.ribbonTimers[e]=null);typeof window<"u"&&window.removeEventListener("keydown",this.onKeyDownBound),this.root.remove()}}renderWeatherPill(e){if(!e.weather){this.weatherPill.classList.add("ab-hidden"),this.weatherPill.textContent="";return}const t=this.pack.core.weathers[e.weather.id],n=this.pack.getWeatherDisplayName(e.weather.id)||e.weather.name;this.weatherPill.textContent="",this.weatherPill.append(C("span","",n),C("span","ab-weather-turns",`${e.weather.roundsRemaining}r`)),this.weatherPill.title=(t==null?void 0:t.description)??n,this.weatherPill.classList.remove("ab-hidden")}markFirstStriker(e){var o;const t=l=>{const c=l.units[l.activeIndex];return c&&c.hp>0?wi(c,e.round,this.pack):0},n=t(e.player),r=t(e.enemy);if(n<=0||r<=0)return;const s=C("span","ab-first-tag",n===r?"⚡ Speed tie":"⚡ Strikes first");s.title=`Speed ${n} vs ${r}. Quick moves and swaps can still jump the queue.`,(o=(n>=r?this.playerFrame:this.enemyFrame).querySelector(".ab-unit-subrow"))==null||o.append(s)}renderUnitFrame(e,t,n,r=!1){const s=t.units[t.activeIndex];if(e.textContent="",!s)return;const a=C("div","ab-unit-header"),o=C("div","");o.style.display="flex",o.style.alignItems="center",o.style.gap="5px",o.style.minWidth="0",n&&(o.style.flexDirection="row-reverse"),o.append(C("span","ab-unit-name",s.name)),s.isBoss&&o.append(C("span","ab-boss-tag","Boss"));const l=sc(s.level,n);if(l){const y=C("span","ab-mastery-badge",l);y.title=ac(cr(s.level))??`Mastery Rank ${l}`,o.append(y)}a.append(o,C("span","ab-unit-level",`Lv ${s.level}`));const c=C("div","ab-unit-subrow"),h=C("span","ab-family-tag"),d=C("span","ab-family-dot");d.style.backgroundColor=Tn[s.family]??"#d8a24c",h.append(d,document.createTextNode(this.pack.getFamilyDisplayName(s.family)));const u=C("span","ab-inline-statuses");if(s.pendingTelegraph){const y=C("span","ab-status-pill ab-status-telegraph","⚠ Charging");y.title=`${s.pendingTelegraph.label} — Deflect, Swap-Brace, or Stun to counter!`,u.append(y)}if(this.inspectMode&&s.trinketId){const y=this.pack.getTrinket(s.trinketId),x=C("span","ab-status-pill ab-status-trinket",(y==null?void 0:y.name)??s.trinketId);x.title=(y==null?void 0:y.description)??s.trinketId,u.append(x)}for(const y of s.statuses){const x=this.pack.core.statuses[y.id],v=C("span",`ab-status-pill ab-status-${(x==null?void 0:x.kind)??"buff"}`,`${(x==null?void 0:x.name)??y.id} ${y.duration}r`);v.title=(x==null?void 0:x.description)??y.id,u.append(v)}const f=C("span","ab-reserve-pips");t.units.forEach((y,x)=>{const v=C("span",`ab-pip${x===t.activeIndex?" ab-pip-active":y.hp<=0?" ab-pip-ko":""}`);v.title=`${y.name} (${y.hp}/${y.maxHp} HP)`,f.append(v)}),c.append(h,u,f);const g=s.maxHp>0?Math.max(0,Math.min(100,s.hp/s.maxHp*100)):0,_=C("div",`ab-hp-track${r?" ab-bearing-track":""}`),m=C("div",r?"ab-hp-fill ab-bearing-fill":`ab-hp-fill${g<=25?" ab-hp-low":g<=55?" ab-hp-mid":""}`);m.style.width=`${g}%`;const p=C("div","ab-hp-text",s.invulnerable?"UNMOVED":r?`BEARING ${s.hp} / ${s.maxHp}`:`${s.hp} / ${s.maxHp}`);_.append(m,p),e.append(a,c,_)}renderDock(e,t){const n=Kt(e,"player",this.pack),r=Ql(e,this.pack,t);this.currentViewModels=r;for(let c=0;c<3;c++){const h=r[c],d=this.abilityBtns[c];d.disabled=h.disabled&&!this.inspectMode,d.style.borderLeftColor=jo(h.effectiveness,Hr(h.ability)),d.textContent="";const u=C("div","ab-action-top");u.append(C("span","ab-action-name",h.ability.name),C("span","ab-hotkey",`[${h.hotkey}]`));const f=C("div","ab-action-badges");h.stunned?f.append(C("span","ab-badge ab-badge-stunned","Stunned")):(h.effectiveness==="strong"?f.append(C("span","ab-badge ab-badge-strong","Strong ▲")):h.effectiveness==="weak"&&f.append(C("span","ab-badge ab-badge-weak","Weak ▼")),h.cooldown>0&&f.append(C("span","ab-badge ab-badge-cd",`CD ${h.cooldown}`)),h.accuracy<100&&f.append(C("span","ab-badge ab-badge-acc",`${h.accuracy}%`)),h.conditionMet&&f.append(C("span","ab-badge ab-badge-bonus","★ Bonus")),f.childNodes.length===0&&f.append(C("span","",h.familyName))),d.append(u,f)}const s=!t&&(e.phase==="AWAITING_ACTION"||e.phase==="AWAITING_FORCED_SWAP")&&n.legalSwapIndices.length>0;this.swapBtn.disabled=!s,this.swapBtn.textContent="";const a=C("div","ab-action-top");a.append(C("span","ab-action-name","Swap"),C("span","ab-hotkey","[4]"));const o=C("div","ab-action-badges");if(o.append(C("span","",n.legalSwapIndices.length>0?`${n.legalSwapIndices.length} reserve${n.legalSwapIndices.length===1?"":"s"} · 50% Guard`:"No reserves")),this.swapBtn.append(a,o),!t&&e.phase==="AWAITING_ACTION"&&n.canPass){const c=ct(e,"player");this.dockBannerText.textContent=n.isStunned?`${c.name} is stunned — Swap or Pass Turn`:"No abilities ready — Pass Turn",this.passBtn.disabled=!1,this.dockBanner.classList.remove("ab-hidden")}else this.dockBanner.classList.add("ab-hidden")}createAbilityButton(e){const t=gt("ab-action-btn","");t.addEventListener("pointerenter",r=>{if(r.pointerType==="mouse"){const s=this.currentViewModels[e];s&&this.showTooltip(s)}}),t.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&this.hideTooltip()}),t.addEventListener("pointerdown",r=>{r.pointerType!=="mouse"&&(this.clearHoldTimer(),this.suppressClickSlot=null,this.holdTimer=setTimeout(()=>{this.holdTimer=null,this.suppressClickSlot=e;const s=this.currentViewModels[e];s&&this.showTooltip(s)},i_))});const n=()=>{this.clearHoldTimer()};return t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("click",()=>{if(this.suppressClickSlot===e){this.suppressClickSlot=null;return}const r=this.currentViewModels[e];if(r){if(this.inspectMode){this.showTooltip(r);return}r.disabled||this.inputLocked||(this.hideTooltip(),this.triggerAbilitySlot(e))}}),t}triggerAbilitySlot(e){var n,r,s,a;const t=this.currentViewModels[e];if(!(!t||t.disabled||this.inputLocked||!this.currentState)){if(t.ability.targetAlly){if(ec(this.currentState,t.ability)){this.openAllyTargetDrawer(this.currentState,e,t.ability.name);return}(r=(n=this.callbacks).onAction)==null||r.call(n,{type:"ABILITY",abilityIndex:e,allyTargetIndex:this.currentState.player.activeIndex});return}(a=(s=this.callbacks).onAction)==null||a.call(s,{type:"ABILITY",abilityIndex:e})}}populateAllyTargetDrawer(e,t){this.swapList.textContent="",e.player.units.forEach((n,r)=>{const s=r===e.player.activeIndex,a=n.hp<=0,o=gt("ab-swap-card","");o.disabled=a||this.inputLocked;const l=C("div","");l.append(C("div","ab-unit-name",n.name));const c=C("div","ab-unit-subrow"),h=C("span","ab-family-tag"),d=C("span","ab-family-dot");d.style.backgroundColor=Tn[n.family]??"#d8a24c",h.append(d,document.createTextNode(`${this.pack.getFamilyDisplayName(n.family)} · ${s?"Active":"Backline"}`)),c.append(h),l.append(c);const u=C("div","");u.style.textAlign="right",a?u.append(C("span","ab-badge ab-badge-stunned","KO")):u.append(C("div","ab-unit-level",`${n.hp} / ${n.maxHp} HP`)),o.append(l,u),o.addEventListener("click",()=>{var f,g;o.disabled||(this.closeSwapDrawer(),(g=(f=this.callbacks).onAction)==null||g.call(f,{type:"ABILITY",abilityIndex:t,allyTargetIndex:r}))}),this.swapList.append(o)})}populateSwapDrawer(e){this.swapList.textContent="",e.player.units.forEach((t,n)=>{const r=n===e.player.activeIndex,s=t.hp<=0,a=gt("ab-swap-card","");a.disabled=r||s||this.inputLocked;const o=C("div","");o.append(C("div","ab-unit-name",t.name));const l=C("div","ab-unit-subrow"),c=C("span","ab-family-tag"),h=C("span","ab-family-dot");h.style.backgroundColor=Tn[t.family]??"#d8a24c",c.append(h,document.createTextNode(`${this.pack.getFamilyDisplayName(t.family)} · Lv ${t.level}`)),l.append(c),o.append(l);const d=C("div","");d.style.textAlign="right",r?d.append(C("span","ab-badge ab-badge-bonus","Active")):s?d.append(C("span","ab-badge ab-badge-stunned","KO")):d.append(C("div","ab-unit-level",`${t.hp} / ${t.maxHp} HP`)),a.append(o,d),a.addEventListener("click",()=>{var u,f;a.disabled||(this.swapForced=!1,this.closeSwapDrawer(),(f=(u=this.callbacks).onAction)==null||f.call(u,{type:"SWAP",targetIndex:n}))}),this.swapList.append(a)})}showTooltip(e){this.tooltipEl.textContent="";const t=C("div","ab-tooltip-title");t.append(C("span","",e.ability.name),C("span","ab-unit-level",e.familyName));const n=C("div","ab-tooltip-meta"),r=[`Hit ${e.accuracy}%`,e.ability.cooldown>0?`CD ${e.ability.cooldown}r`:"No CD"];e.ability.priority>0&&r.push("Priority +1"),e.estimatedDamage>0&&r.push(`Est. ~${e.estimatedDamage} dmg`),e.effectiveness==="strong"&&r.push("Strong ▲ (+50%)"),e.effectiveness==="weak"&&r.push("Weak ▼ (-33%)"),e.conditionMet&&r.push("★ Bonus Active");for(const a of r)n.append(C("span","",a));const s=C("div","ab-tooltip-desc",e.ability.description);this.tooltipEl.append(t,n,s),this.tooltipEl.classList.remove("ab-hidden")}hideTooltip(){this.tooltipEl.classList.add("ab-hidden")}renderLogBody(){this.logBody.textContent="";for(const e of this.logEntries)this.logBody.append(C("div",`ab-log-row ab-tone-${e.tone}`,e.text));this.logBody.scrollTop=this.logBody.scrollHeight}toggleLog(){this.setLogOpen(!this.logOpen)}clearActionRibbons(){this.lastActingSide=null;for(const e of["player","enemy"]){this.ribbonState[e]=null,this.ribbonTimers[e]&&(clearTimeout(this.ribbonTimers[e]),this.ribbonTimers[e]=null);const t=e==="player"?this.playerRibbon:this.enemyRibbon;t.textContent="",t.classList.add("is-empty"),t.classList.remove("is-fresh","is-settled")}}settleRibbon(e){const t=e==="player"?this.playerRibbon:this.enemyRibbon;t.classList.contains("is-empty")||(t.classList.remove("is-fresh"),t.classList.add("is-settled"))}updateRibbon(e,t){this.ribbonState[e]=t;const n=e==="player"?this.playerRibbon:this.enemyRibbon;n.style.setProperty("--ab-ribbon-accent",t.accent),n.textContent="";const r=C("div","ab-ribbon-main");r.append(C("span","ab-ribbon-title",t.title)),t.outcome&&r.append(C("span",`ab-ribbon-outcome ab-tone-${t.tone}`,t.outcome)),n.append(r),t.details.length>0&&n.append(C("div","ab-ribbon-detail",t.details.join(" · "))),n.classList.remove("is-empty","is-settled","is-fresh"),n.offsetWidth,n.classList.add("is-fresh"),this.ribbonTimers[e]&&clearTimeout(this.ribbonTimers[e]),this.ribbonTimers[e]=setTimeout(()=>{this.ribbonTimers[e]=null,this.settleRibbon(e)},s_)}setLogOpen(e){this.logOpen=e,e&&this.setSettingsOpen(!1),this.logPopover.classList.toggle("ab-hidden",!e),this.playerFrame.classList.toggle("ab-log-open",e),this.enemyFrame.classList.toggle("ab-log-open",e),e&&(this.logBody.scrollTop=this.logBody.scrollHeight)}toggleSettings(){this.setSettingsOpen(!this.settingsOpen)}setSettingsOpen(e){this.settingsOpen=e,e&&this.setLogOpen(!1),this.settingsPopover.classList.toggle("ab-hidden",!e),this.settingsToggleBtn.classList.toggle("ab-active",e)}toggleInspectMode(){this.inspectMode=!this.inspectMode,this.inspectToggleBtn.classList.toggle("ab-active",this.inspectMode),this.inspectMode||this.hideTooltip(),this.currentState&&(this.renderUnitFrame(this.playerFrame,this.currentState.player,!1),this.renderUnitFrame(this.enemyFrame,this.currentState.enemy,!0,this.currentState.bearingDuel),this.renderDock(this.currentState,this.inputLocked))}handleCameraSelect(e){var t,n;this.cameraMode!==e&&(this.cameraMode=e,this.syncCameraButtons(),(n=(t=this.callbacks).onCameraModeChange)==null||n.call(t,e))}syncCameraButtons(){this.camGentleBtn.classList.toggle("ab-active",this.cameraMode==="gentle_pan"),this.camStaticBtn.classList.toggle("ab-active",this.cameraMode==="static")}handleKeyDown(e){var n,r,s;if(this.disposed)return;const t=(n=e.target)==null?void 0:n.tagName;if(!(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")){if(e.key==="Escape"){this.hideTooltip(),this.logOpen&&this.setLogOpen(!1),this.settingsOpen&&this.setSettingsOpen(!1),this.swapOpen&&!this.swapForced&&this.closeSwapDrawer();return}if(!(this.inputLocked||!this.currentState||this.swapOpen||!this.teamOverlay.classList.contains("ab-hidden")||!this.resultOverlay.classList.contains("ab-hidden"))){if(e.key==="1"||e.key==="2"||e.key==="3"){const a=Number(e.key)-1,o=this.currentViewModels[a];o&&!o.disabled&&(this.hideTooltip(),this.triggerAbilitySlot(a));return}if(e.key==="4"){this.swapBtn.disabled||(this.hideTooltip(),this.openSwapDrawer(this.currentState,!1));return}if(e.key==="p"||e.key==="P"){const a=Kt(this.currentState,"player",this.pack);this.currentState.phase==="AWAITING_ACTION"&&a.canPass&&(this.hideTooltip(),(s=(r=this.callbacks).onAction)==null||s.call(r,{type:"PASS"}))}}}}clearHoldTimer(){this.holdTimer&&(clearTimeout(this.holdTimer),this.holdTimer=null),this.backdropSwapTimer!==null&&(clearTimeout(this.backdropSwapTimer),this.backdropSwapTimer=null)}}function Jd(i){return new Zd(i)}function C(i,e,t){const n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n}function gt(i,e,t){const n=document.createElement("button");return n.type="button",i&&(n.className=i),e&&(n.textContent=e),t&&n.setAttribute("aria-label",t),n}const rr={x:0,y:4.1,z:11.8},Is={x:0,y:2.35,z:0};function Ko(i,e){const t=Math.max(1,i),n=Math.max(1,e),r=t/n;if(r>=1.15)return{x:rr.x,y:rr.y,z:rr.z,lookAtX:Is.x,lookAtY:Is.y,lookAtZ:Is.z,fov:38,isPortrait:!1};const s=Qd(r),a=rr.z+s*3.4,o=rr.y+s*1.15,l=38+s*6;return{x:0,y:Number(o.toFixed(3)),z:Number(a.toFixed(3)),lookAtX:0,lookAtY:Number(a_(o,a,l,.775-s*.035).toFixed(3)),lookAtZ:0,fov:Number(l.toFixed(2)),isPortrait:r<1}}function Qd(i){return Math.max(0,Math.min(1,(1.15-i)/.7))}function a_(i,e,t,n){const r=Math.tan(t*Math.PI/360),s=Math.atan(i/e)-Math.atan((2*n-1)*r);return i-e*Math.tan(s)}function eu(i,e){const t=Qd(Math.max(1,i)/Math.max(1,e)),n=(r,s)=>r+(s-r)*t;return{lead:{x:n(2.15,1.45),z:.15,scale:n(1.12,1)},reserves:[{x:n(4,2.45),z:n(-1.7,-5),scale:n(.6,.66)},{x:n(5.1,.8),z:n(-.6,-6.4),scale:n(.54,.66)}],maxLeadWidth:n(4.6,2.65)}}function tu(i,e,t,n){if(i==="static")return{x:0,y:0,z:0};const r=Math.sin(e*.42)*.34,s=Math.cos(e*.31)*.11,a=n>.001?Math.sin(e*58)*n:0,o=n>.001?Math.cos(e*49)*n*.6:0;return{x:r+t+a,y:s+o,z:0}}const nu={player:{x:-1.95,z:.35},enemy:{x:1.95,z:-.15}},Hn={centerX:.5,bottomPad:.05,width:.9,height:.92};function iu(i,e,t){let n=e,r=t,s=-1,a=-1;for(let o=0;o<t;o++)for(let l=0;l<e;l++)i[(o*e+l)*4+3]<96||(l<n&&(n=l),l>s&&(s=l),o<r&&(r=o),o>a&&(a=o));return s<0?Hn:{centerX:(n+s+1)/2/e,bottomPad:1-(a+1)/t,width:(s-n+1)/e,height:(a-r+1)/t}}function Ps(i,e=1,t=1){if(typeof document>"u")return Hn;const n=i.image;if(!(n!=null&&n.width))return Hn;const r=256,s=document.createElement("canvas");s.width=r,s.height=r;const a=s.getContext("2d",{willReadFrequently:!0});return a?(a.drawImage(n,0,0,n.width/e,n.height/t,0,0,r,r),iu(a.getImageData(0,0,r,r).data,r,r)):Hn}const o_=.06,l_=.45,ru=.015,Zo=.92,sr=3.1;let su=8;function au(i){su=Math.max(1,Math.min(16,Math.floor(i||1)))}function ar(i){return i.colorSpace=Tt,i.generateMipmaps=!0,i.minFilter=Yn,i.magFilter=sn,i.anisotropy=su,i.needsUpdate=!0,i}function c_(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");if(!e)return null;e.clearRect(0,0,128,128);const t=e.createRadialGradient(64,64,4,64,64,60);t.addColorStop(0,"rgba(4, 6, 10, 0.82)"),t.addColorStop(.48,"rgba(4, 6, 10, 0.45)"),t.addColorStop(.78,"rgba(4, 6, 10, 0.14)"),t.addColorStop(1,"rgba(4, 6, 10, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new Lr(i);return n.colorSpace=Tt,n.needsUpdate=!0,n}function ou(i,e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;const r=gr[e]??"#c8b07a";n.clearRect(0,0,512,512);const s=26,a=96,o=48,l=320,c=512-o-s,h=n.createLinearGradient(0,o,0,o+c);h.addColorStop(0,"#232833"),h.addColorStop(1,"#12151c"),n.save(),n.beginPath(),n.roundRect(a,o,l,c,28),n.fillStyle=h,n.fill(),n.lineWidth=8,n.strokeStyle=r,n.stroke(),n.beginPath(),n.arc(256,200,74,0,Math.PI*2),n.fillStyle="rgba(255,255,255,0.06)",n.fill(),n.lineWidth=4,n.strokeStyle=r,n.stroke();const d=i.split(/\s+/).filter(Boolean).slice(0,2).map(f=>{var g;return((g=f[0])==null?void 0:g.toUpperCase())??""}).join("");n.fillStyle=r,n.font="700 58px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText(d||"?",256,202),n.fillStyle="#f2ead8",n.font="700 30px Georgia, serif",n.fillText(i.slice(0,18),256,336),n.fillStyle=r,n.font="600 22px system-ui, sans-serif",n.fillText(Mn[e].toUpperCase(),256,382),n.restore();const u=new Lr(t);return ar(u)}class Ls{constructor(e,t){L(this,"side");L(this,"group");L(this,"plinthMesh");L(this,"shadowTexture");L(this,"ringMesh");L(this,"spritePivot");L(this,"spriteMesh");L(this,"spriteMaterial");L(this,"textureLoader");L(this,"currentTexture",null);L(this,"attackTexture",null);L(this,"castTexture",null);L(this,"attackSheetTexture",null);L(this,"attackSheetDef",null);L(this,"activePose","idle");L(this,"poseTimer",0);L(this,"sheetElapsed",0);L(this,"currentUnitId",null);L(this,"loadToken",0);L(this,"basePos");L(this,"isReserve");L(this,"baseTint");L(this,"tmpColor",new Ge);L(this,"baseScale",1);L(this,"layoutScale",1);L(this,"maxArtWidth",Number.POSITIVE_INFINITY);L(this,"hovers",!1);L(this,"idleMetrics",Hn);L(this,"attackMetrics",Hn);L(this,"castMetrics",Hn);L(this,"sheetMetrics",Hn);L(this,"isPlaceholder",!0);L(this,"dashTimer",0);L(this,"dashDuration",.52);L(this,"swapSlideOffset",0);L(this,"targetSwapSlide",0);L(this,"recoilOffset",0);L(this,"hopOffset",0);L(this,"flashTimer",0);L(this,"flashColor",new Ge(16777215));L(this,"targetOpacity",1);L(this,"currentOpacity",1);L(this,"targetTiltZ",0);L(this,"currentTiltZ",0);L(this,"stunned",!1);L(this,"deflecting",!1);L(this,"immortal",!1);L(this,"disposed",!1);this.side=e,this.basePos=nu[e],this.isReserve=!!(t!=null&&t.isReserve),this.baseTint=new Ge(this.isReserve?13157307:16777215),this.textureLoader=new Af,this.group=new ii,this.group.position.set(this.basePos.x,0,this.basePos.z),this.shadowTexture=c_();const n=new Io(Zo*1.18,32);n.rotateX(-Math.PI/2);const r=new bn({color:16777215,map:this.shadowTexture??void 0,transparent:!0,opacity:this.isReserve?.72:.94,depthWrite:!1,fog:!1});this.plinthMesh=new yt(n,r),this.plinthMesh.position.y=.01,this.plinthMesh.renderOrder=1,this.group.add(this.plinthMesh);const s=new Po(Zo*.68,Zo*.75,32);s.rotateX(-Math.PI/2);const a=new bn({color:13936218,transparent:!0,opacity:this.isReserve?.22:.38,side:Vt,depthWrite:!1,fog:!1});this.ringMesh=new yt(s,a),this.ringMesh.position.y=.014,this.ringMesh.renderOrder=2,this.group.add(this.ringMesh),this.spritePivot=new ii,this.spritePivot.position.y=ru,this.group.add(this.spritePivot);const o=new Bn(sr,sr);o.translate(0,sr/2,0),this.spriteMaterial=new bn({color:this.baseTint.clone(),transparent:!0,alphaTest:.01,depthWrite:!1,fog:!1,side:Vt}),this.spriteMesh=new yt(o,this.spriteMaterial),this.spriteMesh.castShadow=!0,this.spriteMesh.receiveShadow=!1,this.spriteMesh.renderOrder=this.isReserve?4:6,this.spritePivot.add(this.spriteMesh)}getCurrentUnitId(){return this.currentUnitId}getPosition(){return this.basePos}setLayout(e,t,n,r=Number.POSITIVE_INFINITY){this.basePos={x:this.side==="player"?-e:e,z:t},this.layoutScale=n,this.maxArtWidth=r,this.group.position.set(this.basePos.x,0,t),this.applyScaleAndMirror()}setVisible(e){this.group.visible=e,e||(this.currentUnitId=null)}clearActionTextures(){var e,t,n;(e=this.attackTexture)==null||e.dispose(),this.attackTexture=null,(t=this.castTexture)==null||t.dispose(),this.castTexture=null,(n=this.attackSheetTexture)==null||n.dispose(),this.attackSheetTexture=null,this.attackSheetDef=null,this.activePose="idle",this.poseTimer=0,this.sheetElapsed=0}setUnit(e){var r;if(this.disposed)return;this.currentUnitId=e.unitId,this.group.visible=!0,this.baseScale=e.scale??(e.isBoss?1.35:1),this.hovers=e.family==="flying",this.stunned=!1,this.deflecting=!1,this.immortal=!1,this.targetOpacity=e.hp>0?1:.25,this.currentOpacity=this.targetOpacity,this.targetTiltZ=e.hp>0?0:this.side==="player"?.55:-.55,this.currentTiltZ=this.targetTiltZ,this.clearActionTextures(),this.ringMesh.material.color.set(gr[e.family]??"#d4a65a"),this.applyPlaceholder(e.name,e.family);const n=++this.loadToken;if(e.sprite&&this.textureLoader.load(e.sprite,s=>{if(this.disposed||n!==this.loadToken){s.dispose();return}ar(s),this.setTexture(s,!1)},void 0,()=>{}),!this.isReserve&&e.attackSprite&&this.textureLoader.load(e.attackSprite,s=>{var a;if(this.disposed||n!==this.loadToken){s.dispose();return}ar(s),(a=this.attackTexture)==null||a.dispose(),this.attackTexture=s,this.attackMetrics=Ps(s)},void 0,()=>{}),!this.isReserve&&e.castSprite&&this.textureLoader.load(e.castSprite,s=>{var a;if(this.disposed||n!==this.loadToken){s.dispose();return}ar(s),(a=this.castTexture)==null||a.dispose(),this.castTexture=s,this.castMetrics=Ps(s)},void 0,()=>{}),!this.isReserve&&((r=e.attackSheet)!=null&&r.url)){const s=e.attackSheet;this.attackSheetDef=s,this.textureLoader.load(s.url,a=>{var o;if(this.disposed||n!==this.loadToken){a.dispose();return}ar(a),a.wrapS=An,a.wrapT=An,a.repeat.set(1/s.cols,1/s.rows),a.offset.set(0,1-1/s.rows),(o=this.attackSheetTexture)==null||o.dispose(),this.attackSheetTexture=a,this.sheetMetrics=Ps(a,s.cols,s.rows)},void 0,()=>{})}}setSpriteUrl(e){if(this.disposed||!e)return;const t=++this.loadToken;this.textureLoader.load(e,n=>{if(this.disposed||t!==this.loadToken){n.dispose();return}ar(n),this.setTexture(n,!1)},void 0,()=>{})}applyPlaceholder(e,t){const n=ou(e,t);n&&this.setTexture(n,!0)}setTexture(e,t){this.currentTexture&&this.currentTexture.dispose(),this.currentTexture=e,this.isPlaceholder=t,this.idleMetrics=t?Hn:Ps(e),this.activePose==="idle"&&(this.spriteMaterial.map=e,this.spriteMaterial.needsUpdate=!0),this.applyScaleAndMirror()}applyScaleAndMirror(){const e=this.side==="enemy"&&!this.isPlaceholder?-1:1,t=this.idleMetrics,n=Math.min(this.baseScale*this.layoutScale,this.maxArtWidth/(t.width*sr)),r=this.activePose==="sheet"?this.sheetMetrics:this.activePose==="attack"?this.attackMetrics:this.activePose==="cast"?this.castMetrics:t,s=n*(t.height/r.height),a=sr*s;this.spriteMesh.scale.set(e*s,s,1),this.spriteMesh.position.set(-e*(r.centerX-.5)*a,-r.bottomPad*a-o_,0);const o=Math.max(.6,Math.min(1.5,t.width*sr*n/2.2));this.plinthMesh.scale.set(o,1,o),this.ringMesh.scale.set(o,1,o)}showIdleTexture(){this.activePose="idle",this.poseTimer=0,this.currentTexture&&(this.spriteMaterial.map=this.currentTexture,this.spriteMaterial.needsUpdate=!0),this.applyScaleAndMirror()}triggerLunge(){if(this.dashTimer=this.dashDuration,this.attackSheetTexture&&this.attackSheetDef){this.activePose="sheet",this.sheetElapsed=0;const e=this.attackSheetDef.fps??18;this.poseTimer=this.attackSheetDef.frames/e,this.spriteMaterial.map=this.attackSheetTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror();return}this.attackTexture&&(this.activePose="attack",this.poseTimer=.56,this.spriteMaterial.map=this.attackTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror())}triggerCastLift(){if(this.castTexture){this.activePose="cast",this.poseTimer=.58,this.spriteMaterial.map=this.castTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror();return}if(this.attackSheetTexture&&this.attackSheetDef){this.activePose="sheet",this.sheetElapsed=0;const e=this.attackSheetDef.fps??18;this.poseTimer=this.attackSheetDef.frames/e,this.spriteMaterial.map=this.attackSheetTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror();return}this.hopOffset=.18}triggerHitFlash(e="normal"){e!=="dot"&&(this.recoilOffset=this.side==="player"?-.42:.42),this.flashTimer=.28,e==="strong"?this.flashColor.set(16769182):e==="dot"?this.flashColor.set(16748152):this.flashColor.set(16777215)}triggerHealPulse(){this.flashTimer=.32,this.flashColor.set(8975022)}triggerDodge(){this.recoilOffset=this.side==="player"?-.65:.65}triggerKO(){this.showIdleTexture(),this.targetOpacity=.18,this.targetTiltZ=this.side==="player"?.65:-.65}setStatusVisual(e,t){e==="stunned"&&(this.stunned=t),e==="deflecting"&&(this.deflecting=t),e==="undead_immortal"&&(this.immortal=t)}setSwapVisibility(e){const t=this.side==="player"?-2:2;e?(this.swapSlideOffset=t,this.targetSwapSlide=0,this.targetOpacity=1):(this.targetSwapSlide=t,this.targetOpacity=0)}update(e,t){if(this.disposed)return;if(this.activePose==="sheet"&&this.attackSheetTexture&&this.attackSheetDef){this.sheetElapsed+=e;const h=this.attackSheetDef.fps??18,d=Math.floor(this.sheetElapsed*h);if(d>=this.attackSheetDef.frames)this.showIdleTexture();else{const u=d%this.attackSheetDef.cols,f=Math.floor(d/this.attackSheetDef.cols);this.attackSheetTexture.offset.set(u/this.attackSheetDef.cols,1-(f+1)/this.attackSheetDef.rows)}}else(this.activePose==="attack"||this.activePose==="cast")&&(this.poseTimer=Math.max(0,this.poseTimer-e),this.poseTimer<=0&&this.showIdleTexture());const n=Math.min(1,e*11);let r=0,s=0;if(this.dashTimer>0){this.dashTimer=Math.max(0,this.dashTimer-e);const h=this.dashDuration-this.dashTimer,d=this.side==="player"?1:-1,u=this.activePose==="sheet"?.55:1.55,f=this.activePose==="sheet"?.04:.14;if(h<.15){const g=h/.15,_=1-(1-g)*(1-g);r=d*u*_,s=-d*f*_}else if(h<.28)r=d*u,s=-d*f;else{const g=Math.min(1,(h-.28)/(this.dashDuration-.28)),_=1-g*g*(3-2*g);r=d*u*_,s=-d*(f*.75)*_}}this.swapSlideOffset+=(this.targetSwapSlide-this.swapSlideOffset)*n,this.recoilOffset*=Math.max(0,1-e*8.5),this.hopOffset*=Math.max(0,1-e*6.5),this.currentOpacity+=(this.targetOpacity-this.currentOpacity)*n,this.currentTiltZ+=(this.targetTiltZ-this.currentTiltZ)*n;const a=this.side==="player"?0:Math.PI*.7,o=this.activePose==="idle"&&this.targetOpacity>.5&&!this.stunned?1+Math.sin(t*2.1+a)*.014:1,l=this.stunned?Math.sin(t*7.5)*.09:0;this.group.position.x=this.basePos.x+r+this.swapSlideOffset+this.recoilOffset;const c=this.hovers&&this.targetOpacity>.5?l_+Math.sin(t*1.7+a)*.09:0;if(this.spritePivot.position.y=ru+c+Math.max(0,this.hopOffset),this.spritePivot.scale.set(1,o,1),this.spritePivot.rotation.z=this.currentTiltZ+s+l,this.spriteMaterial.opacity=this.currentOpacity,this.tmpColor.copy(this.baseTint),this.flashTimer>0){this.flashTimer=Math.max(0,this.flashTimer-e);const h=Math.min(1,this.flashTimer*3.5);this.tmpColor.lerp(this.flashColor,h*.65)}else this.deflecting?this.tmpColor.lerp(new Ge(10213119),.25+Math.sin(t*6)*.08):this.immortal&&this.tmpColor.lerp(new Ge(8118440),.28+Math.sin(t*5)*.1);this.spriteMaterial.color.copy(this.tmpColor)}dispose(){var e;this.disposed||(this.disposed=!0,this.loadToken+=1,this.currentTexture&&(this.currentTexture.dispose(),this.currentTexture=null),this.clearActionTextures(),(e=this.shadowTexture)==null||e.dispose(),this.plinthMesh.geometry.dispose(),this.plinthMesh.material.dispose(),this.ringMesh.geometry.dispose(),this.ringMesh.material.dispose(),this.spriteMesh.geometry.dispose(),this.spriteMaterial.dispose())}}function d_(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=512,i.height=512;const e=i.getContext("2d");if(!e)return null;e.clearRect(0,0,512,512);const t=e.createRadialGradient(256,256,24,256,256,252);t.addColorStop(0,"rgba(6, 8, 12, 0.56)"),t.addColorStop(.55,"rgba(8, 10, 14, 0.34)"),t.addColorStop(.82,"rgba(8, 10, 14, 0.12)"),t.addColorStop(1,"rgba(8, 10, 14, 0)"),e.fillStyle=t,e.fillRect(0,0,512,512);const n=new Lr(i);return n.colorSpace=Tt,n.needsUpdate=!0,n}class lu{constructor(e,t){L(this,"group");L(this,"shadowPlane");L(this,"contactPlane");L(this,"contactTexture");L(this,"disposed",!1);this.group=new ii,this.contactTexture=d_();const n=new Bn(24,16);n.rotateX(-Math.PI/2);const r=new yf({opacity:.42});this.shadowPlane=new yt(n,r),this.shadowPlane.position.y=0,this.shadowPlane.receiveShadow=!0,this.group.add(this.shadowPlane);const s=new Bn(11.2,5.8);s.rotateX(-Math.PI/2);const a=new bn({color:16777215,map:this.contactTexture??void 0,transparent:!0,opacity:.9,depthWrite:!1});this.contactPlane=new yt(s,a),this.contactPlane.position.set(0,.004,.15),this.group.add(this.contactPlane)}setBackdrop(e){}setForegroundLayer(e){}setParallaxOffset(e){}update(e){}dispose(){var e;this.disposed||(this.disposed=!0,(e=this.contactTexture)==null||e.dispose(),this.shadowPlane.geometry.dispose(),this.shadowPlane.material.dispose(),this.contactPlane.geometry.dispose(),this.contactPlane.material.dispose())}}const cu=550;class du{constructor(e){L(this,"driver");L(this,"activeTimer",null);L(this,"activeResolve",null);L(this,"cancelled",!1);L(this,"playing",!1);this.driver=e}isPlaying(){return this.playing}cancel(){if(this.cancelled=!0,this.activeTimer!==null&&(clearTimeout(this.activeTimer),this.activeTimer=null),this.activeResolve){const e=this.activeResolve;this.activeResolve=null,e()}this.playing=!1}async play(e,t={}){var r,s;this.cancel(),this.cancelled=!1,this.playing=!0;const n=t.beatMs??cu;try{let a=!1;for(const o of e){if(this.cancelled||!a&&o.type==="DAMAGE"&&(o.sourceKind==="dot"||o.sourceKind==="weather")&&(a=!0,await this.sleep(Math.round(n*.8)),this.cancelled))break;(s=(r=this.driver).onEvent)==null||s.call(r,o);const l=await this.dispatchEvent(o,n,t);if(this.cancelled)break;l>0&&await this.sleep(l)}}finally{this.driver.focusSide(null),this.playing=!1}}async dispatchEvent(e,t,n){var r,s,a,o,l,c,h,d,u,f;switch(e.type){case"ROUND_START":return this.driver.focusSide(null),Math.round(t*.25);case"UNIT_SWAPPED":{const g=(r=n.resolveUnit)==null?void 0:r.call(n,e.side,e.unitId);return this.driver.focusSide(e.side),g&&await this.driver.swapUnit(e.side,g),Math.round(t*.45)}case"ABILITY_USED":return this.driver.focusSide(e.side),e.style==="spell"?(this.driver.castLift(e.side),(a=(s=this.driver).launchProjectile)==null||a.call(s,e.side,e.family)):e.style==="buff"?this.driver.castLift(e.side):this.driver.lunge(e.side),Math.round(t*.65);case"TURN_PASSED":return this.driver.emitCallout({side:e.side,text:"PASS",kind:"status"}),Math.round(t*.55);case"TURN_SKIPPED":return this.driver.emitCallout({side:e.side,text:"STUNNED",kind:"status"}),Math.round(t*.65);case"ATTACK_MISSED":return this.driver.dodge(e.targetSide),this.driver.emitCallout({side:e.targetSide,text:e.reason==="deflected"?"DEFLECTED":"MISS",kind:"miss"}),Math.round(t*.75);case"DAMAGE":{if(e.sourceKind==="dot"||e.sourceKind==="weather"){const y=(e.statusId??"weather").replace(/_/g," ").toUpperCase();return this.driver.focusSide(null),this.driver.hitFlash(e.targetSide,"dot"),this.driver.emitCallout({side:e.targetSide,text:`${y} -${e.amount}`,kind:"status"}),Math.round(t*1.1)}const g=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"normal";this.driver.hitFlash(e.targetSide,g),this.driver.shake(g==="strong"?.22:.1);const _=e.effectiveness==="strong"?" ▲":e.effectiveness==="weak"?" ▼":"",m=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"damage";this.driver.emitCallout({side:e.targetSide,text:`-${e.amount}${_}`,kind:m});const p=e.totalHits&&e.totalHits>1?.52:1;return Math.round(t*p)}case"HEAL":return e.amount>0?(this.driver.healPulse(e.side),this.driver.emitCallout({side:e.side,text:`+${e.amount}`,kind:"heal"}),Math.round(t*.75)):0;case"STATUS_APPLIED":return this.driver.setStatusVisual(e.side,e.statusId,!0),e.statusId==="deflecting"&&this.driver.castLift(e.side),this.driver.emitCallout({side:e.side,text:e.statusName,kind:"status"}),Math.round(t*.5);case"STATUS_EXPIRED":return this.driver.setStatusVisual(e.side,e.statusId,!1),Math.round(t*.2);case"STATUS_IMMUNE":return this.driver.emitCallout({side:e.side,text:"IMMUNE",kind:"miss"}),Math.round(t*.55);case"WEATHER_CHANGED":return this.driver.setWeather(e.weatherId),this.driver.emitCallout({side:"center",text:e.weatherName,kind:"weather"}),Math.round(t*.8);case"WEATHER_EXPIRED":return this.driver.setWeather(null),Math.round(t*.35);case"DELAYED_STRIKE_QUEUED":return this.driver.emitCallout({side:e.targetSide,text:`${e.abilityName} (${e.roundsRemaining}r)`,kind:"status"}),Math.round(t*.55);case"PASSIVE_TRIGGERED":return this.driver.emitCallout({side:e.side,text:qs(e.passive),kind:"passive"}),Math.round(t*.45);case"TRINKET_TRIGGERED":return this.driver.emitCallout({side:e.side,text:`${e.trinketName}!`,kind:"passive"}),Math.round(t*.5);case"PHASE_CHANGED":{this.driver.shake(.28),e.phaseBackdrop&&((l=(o=this.driver).setArenaBackdrop)==null||l.call(o,e.phaseBackdrop)),e.phaseSprite&&((h=(c=this.driver).setUnitSprite)==null||h.call(c,e.side,e.phaseSprite)),this.driver.emitCallout({side:"center",text:e.banner,kind:"strong"});const g=globalThis,_=((d=g.setup)==null?void 0:d.audio)??((f=(u=g.SugarCube)==null?void 0:u.setup)==null?void 0:f.audio);return _&&typeof _.playStinger=="function"&&_.playStinger(e.phaseId==="overpressure"?"stinger-overpressure":"stinger-breakwater-gutter"),Math.round(t*1.15)}case"TELEGRAPH_STARTED":return this.driver.castLift(e.side),this.driver.emitCallout({side:e.side,text:`⚠ ${e.label}`,kind:"strong"}),Math.round(t*.85);case"TELEGRAPH_CANCELLED":return this.driver.emitCallout({side:e.side,text:"INTERRUPTED!",kind:"status"}),Math.round(t*.65);case"OBJECTIVE_PROGRESS":return this.driver.shake(.22),this.driver.emitCallout({side:"enemy",text:`${e.label.toUpperCase()}: ${e.broken} / ${e.total}`,kind:"strong"}),Math.round(t*1);case"UNIT_KO":return n.bearingDuel&&e.side==="enemy"?(this.driver.emitCallout({side:e.side,text:"YIELDS",kind:"status"}),Math.round(t*1.25)):(this.driver.ko(e.side),this.driver.shake(.26),this.driver.emitCallout({side:e.side,text:"KO!",kind:"strong"}),Math.round(t*1.25));case"FORCED_SWAP_REQUIRED":return this.driver.focusSide(null),0;case"BATTLE_END":return this.driver.focusSide(null),Math.round(t*.6)}}sleep(e){return e<=0||this.cancelled?Promise.resolve():new Promise(t=>{this.activeResolve=t,this.activeTimer=setTimeout(()=>{this.activeTimer=null,this.activeResolve=null,t()},e)})}}function uu(i){if(i!==void 0)return i;if(typeof window>"u")return!1;const e=window.innerWidth<=820,t=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches;return e||t}function u_(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");if(!e)return null;e.clearRect(0,0,256,256),e.save(),e.translate(128,128),e.rotate(-.45);const t=e.createLinearGradient(-100,-40,100,40);t.addColorStop(0,"rgba(255, 224, 150, 0)"),t.addColorStop(.35,"rgba(255, 210, 110, 0.92)"),t.addColorStop(.75,"rgba(255, 248, 220, 1)"),t.addColorStop(1,"rgba(255, 224, 150, 0)"),e.beginPath(),e.arc(0,28,96,Math.PI*1.12,Math.PI*1.88,!1),e.arc(0,46,84,Math.PI*1.88,Math.PI*1.12,!0),e.closePath(),e.fillStyle=t,e.fill(),e.beginPath(),e.arc(0,32,92,Math.PI*1.2,Math.PI*1.82,!1),e.strokeStyle="rgba(255, 255, 255, 0.95)",e.lineWidth=4,e.stroke(),e.restore();const n=new Lr(i);return n.colorSpace=Tt,n.needsUpdate=!0,n}function h_(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");if(!e)return null;e.clearRect(0,0,256,256);const t=e.createRadialGradient(128,128,36,128,128,120);t.addColorStop(0,"rgba(255, 255, 255, 0)"),t.addColorStop(.55,"rgba(255, 255, 255, 0.25)"),t.addColorStop(.76,"rgba(255, 255, 255, 0.92)"),t.addColorStop(.88,"rgba(255, 255, 255, 0.3)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const n=new Lr(i);return n.colorSpace=Tt,n.needsUpdate=!0,n}class hu{constructor(e){L(this,"container");L(this,"renderer");L(this,"scene");L(this,"camera");L(this,"arena");L(this,"weather");L(this,"standees");L(this,"backlineStandees");L(this,"projectileGroup");L(this,"projectileCoreMat");L(this,"projectileHaloMat");L(this,"projectileFrom",new G);L(this,"projectileTo",new G);L(this,"projectileTimer",0);L(this,"projectileDuration",.28);L(this,"slashMesh");L(this,"slashMat");L(this,"slashTex");L(this,"slashTimer",0);L(this,"slashDuration",.26);L(this,"auraMesh");L(this,"auraMat");L(this,"auraTex");L(this,"auraTimer",0);L(this,"auraDuration",.42);L(this,"player");L(this,"onCallout");L(this,"onEvent");L(this,"onBackdropChange");L(this,"onParallaxChange");L(this,"phaseBackdrops");L(this,"weatherBackdrops");L(this,"hemiLight");L(this,"keyLight");L(this,"rimLight");L(this,"cameraMode");L(this,"framing");L(this,"focusLeanTarget",0);L(this,"focusLeanCurrent",0);L(this,"shakeIntensity",0);L(this,"rafId",null);L(this,"lastTimestamp",0);L(this,"elapsedSec",0);L(this,"paused",!1);L(this,"contextLost",!1);L(this,"disposed",!1);L(this,"resizeObserver",null);L(this,"handleVisibilityBound");L(this,"handleResizeBound");L(this,"handleContextLostBound");L(this,"handleContextRestoredBound");this.container=e.container,this.cameraMode=e.cameraMode??"gentle_pan",this.onCallout=e.onCallout,this.onEvent=e.onEvent,this.onBackdropChange=e.onBackdropChange,this.onParallaxChange=e.onParallaxChange,this.phaseBackdrops=e.phaseBackdrops??{},this.weatherBackdrops=e.weatherBackdrops??{};const t=uu(e.isMobile),n=Math.max(1,this.container.clientWidth||800),r=Math.max(1,this.container.clientHeight||450);this.renderer=new U0({antialias:!t,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),au(this.renderer.capabilities.getMaxAnisotropy());const s=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.renderer.setPixelRatio(s),this.renderer.setSize(n,r,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=dc,this.renderer.outputColorSpace=Tt,this.renderer.toneMapping=pc,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",this.container.appendChild(this.renderer.domElement),this.scene=new bf,this.framing=Ko(n,r),this.camera=new Jt(this.framing.fov,n/r,.2,60),this.applyCameraPosition(0),this.hemiLight=new Rf(8295608,2761758,.85),this.scene.add(this.hemiLight);const a=t?1024:2048;this.keyLight=new ld(16770238,1.55),this.keyLight.position.set(4.5,9.5,6),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.width=a,this.keyLight.shadow.mapSize.height=a,this.keyLight.shadow.camera.near=1,this.keyLight.shadow.camera.far=26,this.keyLight.shadow.camera.left=-7,this.keyLight.shadow.camera.right=7,this.keyLight.shadow.camera.top=7,this.keyLight.shadow.camera.bottom=-5,this.keyLight.shadow.bias=-5e-4,this.scene.add(this.keyLight),this.rimLight=new ld(7115460,.55),this.rimLight.position.set(-5,5.5,-5.5),this.scene.add(this.rimLight),this.arena=new lu(e.arenaBackdropUrl,e.arenaForegroundUrl),this.scene.add(this.arena.group),this.weather=new Od(this.scene,this.hemiLight,this.keyLight,this.rimLight),this.standees={player:new Ls("player"),enemy:new Ls("enemy")},this.scene.add(this.standees.player.group),this.scene.add(this.standees.enemy.group);const o=h=>new Ls(h,{isReserve:!0});this.backlineStandees={player:[o("player"),o("player")],enemy:[o("enemy"),o("enemy")]};for(const h of["player","enemy"])for(const d of this.backlineStandees[h])d.setVisible(!1),this.scene.add(d.group);this.applyLayout(n,r),this.projectileGroup=new ii,this.projectileCoreMat=new bn({color:16110728}),this.projectileHaloMat=new bn({color:16110728,transparent:!0,opacity:.35});const l=new yt(new bs(.22,16,12),this.projectileCoreMat),c=new yt(new bs(.44,16,12),this.projectileHaloMat);this.projectileGroup.add(l,c),this.projectileGroup.visible=!1,this.scene.add(this.projectileGroup),this.slashTex=u_(),this.slashMat=new bn({color:16768926,map:this.slashTex??void 0,transparent:!0,opacity:0,depthWrite:!1,blending:Xr,side:Vt,fog:!1}),this.slashMesh=new yt(new Bn(2.8,2.8),this.slashMat),this.slashMesh.visible=!1,this.slashMesh.renderOrder=10,this.scene.add(this.slashMesh),this.auraTex=h_(),this.auraMat=new bn({color:10281727,map:this.auraTex??void 0,transparent:!0,opacity:0,depthWrite:!1,blending:Xr,side:Vt,fog:!1}),this.auraMesh=new yt(new Bn(3.2,3.2),this.auraMat),this.auraMesh.visible=!1,this.auraMesh.renderOrder=9,this.scene.add(this.auraMesh),this.player=new du(this.createAnimationDriver()),this.handleVisibilityBound=()=>{typeof document<"u"&&document.hidden?this.pause():this.resume()},this.handleResizeBound=()=>this.resize(),this.handleContextLostBound=h=>{h.preventDefault(),this.contextLost=!0,this.stopLoop()},this.handleContextRestoredBound=()=>{this.contextLost=!1,this.resize(),!this.paused&&!this.disposed&&this.startLoop()},typeof document<"u"&&document.addEventListener("visibilitychange",this.handleVisibilityBound),typeof window<"u"&&window.addEventListener("resize",this.handleResizeBound),this.renderer.domElement.addEventListener("webglcontextlost",this.handleContextLostBound),this.renderer.domElement.addEventListener("webglcontextrestored",this.handleContextRestoredBound),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),this.startLoop()}createAnimationDriver(){return{lunge:e=>this.standees[e].triggerLunge(),castLift:e=>{this.standees[e].triggerCastLift(),this.triggerAuraVfx(e,"ward")},launchProjectile:(e,t)=>this.launchProjectile(e,t),hitFlash:(e,t)=>{this.standees[e].triggerHitFlash(t),this.triggerSlashVfx(e,t)},healPulse:e=>{this.standees[e].triggerHealPulse(),this.triggerAuraVfx(e,"heal")},dodge:e=>this.standees[e].triggerDodge(),ko:e=>this.standees[e].triggerKO(),setStatusVisual:(e,t,n)=>this.standees[e].setStatusVisual(t,n),setWeather:e=>this.setWeather(e),setArenaBackdrop:e=>this.setArenaBackdrop(e),setUnitSprite:(e,t)=>this.setUnitSprite(e,t),swapUnit:(e,t)=>this.swapUnit(e,t),focusSide:e=>{this.focusLeanTarget=e==="player"?-.45:e==="enemy"?.45:0},shake:e=>{this.shakeIntensity=Math.max(this.shakeIntensity,e)},emitCallout:e=>{var t;return(t=this.onCallout)==null?void 0:t.call(this,e)},onEvent:e=>{var t;return(t=this.onEvent)==null?void 0:t.call(this,e)}}}setUnits(e,t){this.disposed||(this.standees.player.setUnit(e),this.standees.enemy.setUnit(t))}applyLayout(e,t){const n=eu(e,t);for(const r of["player","enemy"]){const s=r==="enemy"?-.3:0,{lead:a}=n;this.standees[r].setLayout(a.x,a.z+s,a.scale,n.maxLeadWidth),this.backlineStandees[r].forEach((o,l)=>{const c=n.reserves[l];o.setLayout(c.x,c.z+s,c.scale)})}}setReserves(e,t){if(this.disposed)return;const n={player:e,enemy:t};for(const r of["player","enemy"]){const s=n[r],a=this.backlineStandees[r];for(let o=0;o<a.length;o++){const l=a[o],c=s[o];!c||c.hp<=0?l.setVisible(!1):(l.getCurrentUnitId()!==c.unitId||!l.group.visible)&&l.setUnit(c)}}}async swapUnit(e,t){if(this.disposed)return;const n=this.standees[e];n.setSwapVisibility(!1),await new Promise(r=>setTimeout(r,160)),!this.disposed&&(n.setUnit(t),n.setSwapVisibility(!0))}triggerAuraVfx(e,t){if(this.disposed)return;const n=this.standees[e].getPosition();this.auraMesh.position.set(n.x,1.55,n.z+.35),this.auraMesh.scale.set(.55,.55,1),this.auraMat.color.setHex(t==="heal"?8319654:10148095),this.auraMat.opacity=.9,this.auraMesh.visible=!0,this.auraTimer=this.auraDuration}triggerSlashVfx(e,t="normal"){if(this.disposed||t==="dot")return;const n=this.standees[e].getPosition();this.slashMesh.position.set(n.x,1.65,n.z+.45);const r=e==="enemy"?1:-1;this.slashMesh.scale.set(r*.85,.85,1),this.slashMesh.rotation.set(0,0,r*.25),this.slashMat.color.setHex(t==="strong"?16770180:t==="weak"?12571878:16768938),this.slashMat.opacity=1,this.slashMesh.visible=!0,this.slashTimer=this.slashDuration}launchProjectile(e,t){if(this.disposed)return;const n=e==="player"?"enemy":"player",r=this.standees[e].getPosition(),s=this.standees[n].getPosition();this.projectileFrom.set(r.x,1.55,r.z),this.projectileTo.set(s.x,1.45,s.z);const a=gr[t]??"#f5d488";this.projectileCoreMat.color.set(a),this.projectileHaloMat.color.set(a),this.projectileGroup.position.copy(this.projectileFrom),this.projectileGroup.visible=!0,this.projectileTimer=this.projectileDuration}setArenaBackdrop(e){var n;if(this.disposed||!e)return;const t=this.phaseBackdrops[e]??e;this.arena.setBackdrop(t),(n=this.onBackdropChange)==null||n.call(this,t)}setUnitSprite(e,t){this.disposed||!t||this.standees[e].setSpriteUrl(t)}setWeather(e){var t;if(!this.disposed&&(this.weather.setWeather(e),e&&this.weatherBackdrops[e])){const n=this.weatherBackdrops[e];this.arena.setBackdrop(n),(t=this.onBackdropChange)==null||t.call(this,n)}}setCameraMode(e){this.cameraMode=e,e==="static"&&(this.focusLeanCurrent=0,this.shakeIntensity=0)}getCameraMode(){return this.cameraMode}playEvents(e,t){return this.disposed?Promise.resolve():this.player.play(e,t)}cancelPlayback(){this.player.cancel()}resize(e,t){if(this.disposed)return;const n=Math.max(1,e??this.container.clientWidth??800),r=Math.max(1,t??this.container.clientHeight??450),s=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.renderer.setPixelRatio(s),this.renderer.setSize(n,r,!1),this.framing=Ko(n,r),this.camera.fov=this.framing.fov,this.camera.aspect=n/r,this.camera.updateProjectionMatrix(),this.applyCameraPosition(0),this.applyLayout(n,r)}pause(){this.paused=!0,this.stopLoop()}resume(){this.disposed||this.contextLost||(this.paused=!1,this.lastTimestamp=0,this.startLoop())}startLoop(){if(this.rafId!==null||this.paused||this.contextLost||this.disposed)return;const e=t=>{if(this.paused||this.contextLost||this.disposed){this.rafId=null;return}const n=this.lastTimestamp>0?Math.min(.05,(t-this.lastTimestamp)/1e3):.016;this.lastTimestamp=t,this.elapsedSec+=n,this.update(n),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}update(e){this.standees.player.update(e,this.elapsedSec),this.standees.enemy.update(e,this.elapsedSec);for(const t of["player","enemy"])for(const n of this.backlineStandees[t])n.group.visible&&n.update(e,this.elapsedSec);if(this.projectileTimer>0){this.projectileTimer=Math.max(0,this.projectileTimer-e);const t=1-this.projectileTimer/this.projectileDuration;this.projectileGroup.position.lerpVectors(this.projectileFrom,this.projectileTo,t),this.projectileGroup.position.y+=Math.sin(t*Math.PI)*.65;const n=.9+Math.sin(t*Math.PI)*.35;this.projectileGroup.scale.setScalar(n),this.projectileTimer<=0&&(this.projectileGroup.visible=!1)}if(this.slashTimer>0){this.slashTimer=Math.max(0,this.slashTimer-e);const t=1-this.slashTimer/this.slashDuration,n=.75+t*.65;this.slashMesh.scale.set(this.slashMesh.scale.x<0?-n:n,n,1),this.slashMesh.rotation.z+=e*(this.slashMesh.scale.x<0?1.8:-1.8),this.slashMat.opacity=Math.sin(t*Math.PI)*.95,this.slashTimer<=0&&(this.slashMesh.visible=!1)}if(this.auraTimer>0){this.auraTimer=Math.max(0,this.auraTimer-e);const t=1-this.auraTimer/this.auraDuration,n=.55+t*.95;this.auraMesh.scale.set(n,n,1),this.auraMat.opacity=Math.sin(t*Math.PI)*.88,this.auraTimer<=0&&(this.auraMesh.visible=!1)}this.arena.update(e),this.weather.update(e),this.applyCameraPosition(e)}applyCameraPosition(e){var s;e>0&&(this.focusLeanCurrent+=(this.focusLeanTarget-this.focusLeanCurrent)*Math.min(1,e*5),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*1.4));const t=tu(this.cameraMode,this.elapsedSec,this.focusLeanCurrent,this.shakeIntensity),n=this.cameraMode==="static"?0:t.x;this.arena&&this.arena.setParallaxOffset(n),(s=this.onParallaxChange)==null||s.call(this,n);const r=this.cameraMode!=="static"&&this.shakeIntensity>.001?Math.cos(this.elapsedSec*49)*this.shakeIntensity*.6:0;this.camera.position.set(this.framing.x+t.x,this.framing.y+r,this.framing.z+t.z),this.camera.lookAt(this.framing.lookAtX,this.framing.lookAtY,this.framing.lookAtZ)}dispose(){var e,t;if(!this.disposed){this.disposed=!0,this.player.cancel(),this.stopLoop(),typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityBound),typeof window<"u"&&window.removeEventListener("resize",this.handleResizeBound),this.renderer.domElement.removeEventListener("webglcontextlost",this.handleContextLostBound),this.renderer.domElement.removeEventListener("webglcontextrestored",this.handleContextRestoredBound),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.standees.player.dispose(),this.standees.enemy.dispose();for(const n of["player","enemy"])for(const r of this.backlineStandees[n])r.dispose();(e=this.slashTex)==null||e.dispose(),this.slashMesh.geometry.dispose(),this.slashMat.dispose(),(t=this.auraTex)==null||t.dispose(),this.auraMesh.geometry.dispose(),this.auraMat.dispose(),this.arena.dispose(),this.weather.dispose(),this.scene.traverse(n=>{var r;if(n instanceof yt){(r=n.geometry)==null||r.dispose();const s=Array.isArray(n.material)?n.material:[n.material];for(const a of s)a==null||a.dispose()}}),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}}}const fu="The Wyrm's Breath weighs on you — no Gilt-grain carried";function f_(i){if(typeof i!="string")return i;if(typeof document>"u")throw new Error("Cannot resolve container selector without a DOM document.");const e=document.getElementById(i.replace(/^#/,""))??document.querySelector(i);if(!e)throw new Error(`Battle container "${i}" not found in document.`);return e}function p_(){var e;const i=globalThis;return i.State??((e=i.SugarCube)==null?void 0:e.State)}function m_(){var e;const i=globalThis;return i.Engine??((e=i.SugarCube)==null?void 0:e.Engine)}function g_(){const i=globalThis;return typeof i.jQuery=="function"?i.jQuery:typeof i.$=="function"?i.$:void 0}function Nr(i,e){const t=e==null?void 0:e.getUnit(i.unitId);return{side:i.side,unitId:i.unitId,name:i.name,family:i.family,sprite:i.sprite,attackSprite:t==null?void 0:t.attackSprite,castSprite:t==null?void 0:t.castSprite,attackSheet:t==null?void 0:t.attackSheet,scale:i.scale,isBoss:i.isBoss,hp:i.hp,maxHp:i.maxHp}}async function pu(i,e,t){var X;const n=e.bookId??"ashmere",r=await i.loadContentPack(n),s=r.getEncounter(e.encounterId),a=r.getArena(s.arenaId);if(e.container===void 0&&!e.createHud)throw new Error("Battle container is required when createHud is not provided.");const o=e.container!==void 0?f_(e.container):null,l=p_();let c;e.campaign?c=pr(e.campaign,r,n):l!=null&&l.variables?(c=pr(l.variables.campaign,r,n),l.variables.campaign=c):c=pr(void 0,r,n);const h=Ml(c,r);let d=!1,u=!1,f=null,g=[],_=[],m=0,p=null,y=null;const x=g_(),v=()=>{j()};let w=null;e.registerTeardown?w=e.registerTeardown(()=>j()):x&&typeof document<"u"&&(x(document).one(":passagestart",v),w=()=>{x(document).off(":passagestart",v)});const A=(V,B)=>{if(j(),!V)return;if(e.onNavigate){e.onNavigate(V,B);return}const te=m_();te&&typeof te.play=="function"&&te.play(V)},R=(V,B)=>{if(!f)return;const se=(V==="player"?f.player:f.enemy).units.find(me=>me.unitId===B);return se?Nr(se,r):void 0},U=()=>{if(!f||!y||!y.setReserves)return;const V=f.player.units.filter((te,se)=>se!==f.player.activeIndex&&te.hp>0).map(te=>Nr(te,r)),B=f.enemy.units.filter((te,se)=>se!==f.enemy.activeIndex&&te.hp>0).map(te=>Nr(te,r));y.setReserves(V,B)},E=V=>{var me,Re,Ve,Z;if(d||!p||!y)return;const B=e.seed!==void 0?e.seed+m:(Date.now()^m*2654435761)>>>0;f=zl(r,{encounterId:e.encounterId,playerSquad:V.map(re=>({...re})),seed:B,startHpPct:e.startHpPct,startWeather:e.startWeather,weathered:e.weathered,startObjectivesBroken:e.startObjectivesBroken}),g=[];const te=ct(f,"player"),se=ct(f,"enemy");if(y.setUnits(Nr(te,r),Nr(se,r)),U(),y.setWeather(((me=f.weather)==null?void 0:me.id)??null),p.hideTeamSelect(),p.hideResultOverlay(),p.clearLog(),f.weathered&&((Re=p.appendLogEntry)==null||Re.call(p,{round:1,text:fu,tone:"weather"})),f.objectiveCount>0&&f.objectivesBroken>0){const re=e.encounterId.startsWith("book4:")?"Pell drives the first lock home before you've drawn breath":e.encounterId.startsWith("book3:")?"Seren rings the Frost-Bell under their chosen name":"Pip steps away from the rite";(Ve=p.appendLogEntry)==null||Ve.call(p,{round:1,text:`${re} — ${f.objectiveLabel}: ${f.objectivesBroken} / ${f.objectiveCount}.`,tone:"system"})}e.encounterId==="book4:tension-locks-lanterns"&&((Z=p.appendLogEntry)==null||Z.call(p,{round:1,text:"The Lamplighter's lanterns are lit along the chain — they'll pin the Anchor-Wrought once.",tone:"system"})),p.renderBattle(f,!1)},M=async V=>{if(!(d||!f||!p||!y)&&(p.appendLogEvents(V,f.round),await y.playEvents(V,{resolveUnit:R,beatMs:e.beatMs,bearingDuel:f.bearingDuel}),!(d||!f||!p))){if(U(),f.phase==="FINISHED"){const B=V.find(te=>te.type==="BATTLE_END");g=B&&B.type==="BATTLE_END"?[...B.xpResults]:[],p.renderBattle(f,!0),f.winner==="player"?(Ws(c,f,g,r),p.showVictory(f,g)):p.showDefeat(f);return}p.renderBattle(f,!1),f.phase==="AWAITING_ACTION"&&Kt(f,"player",r).autoSkip&&(p.showCallout({side:"player",text:"STUNNED · TURN LOST",kind:"status"}),await new Promise(te=>setTimeout(te,(e.beatMs??550)*2)),await P(void 0))}},P=async V=>{if(!(d||u||!f||!p||!y)&&f.phase!=="FINISHED"){u=!0,p.renderBattle(f,!0);try{let B;if(f.phase==="AWAITING_FORCED_SWAP"){if(!V||V.type!=="SWAP"){u=!1,p.renderBattle(f,!1);return}B=Vl(f,V.targetIndex).events}else B=Gl(f,r,V).events;u=!1,await M(B)}catch(B){u=!1,!d&&f&&p&&p.renderBattle(f,!1),console.error("[AshmereBattlefield] Error resolving battle turn:",B)}}},N=()=>{if(d||!p)return;const V=El(c,r);p.showTeamSelect({encounter:s,roster:V,lastSquadIds:c.lastSquadIds,unlockedTrinkets:c.unlockedTrinkets??[],hardMode:c.hardMode,autoRallied:h,maxSquadSize:3,pack:r})};p=(e.createHud??Jd)({container:o,pack:r,cameraMode:c.cameraMode,callbacks:{onTeamConfirm:V=>{d||(c.lastSquadIds=[...V],_=Tl(c,V,r),E(_))},onLoadoutChange:(V,B)=>{d||Or(c,V,B,r)},onTrinketEquip:(V,B)=>d?{}:_n(c,V,B),onAction:V=>{P(V)},onCameraModeChange:V=>{d||(c.cameraMode=V,y==null||y.setCameraMode(V),p==null||p.setCameraMode(V))},onVictoryContinue:()=>{d||A(e.onWin,"victory")},onDefeatRetry:()=>{d||u||(m+=1,p==null||p.hideResultOverlay(),N())},onDefeatContinue:()=>{d||(f&&Ws(c,f,[],r),A(e.onLose,"defeat"))}}}),a.backdrop&&((X=p.setArenaBackdrop)==null||X.call(p,a.backdrop)),y=(e.createStage??(V=>new hu(V)))({container:p.getStageContainer(),arenaId:s.arenaId,arenaBackdropUrl:a.backdrop,arenaForegroundUrl:a.foregroundLayer,phaseBackdrops:a.phaseBackdrops,weatherBackdrops:a.weatherBackdrops,cameraMode:c.cameraMode,onCallout:V=>{d||p==null||p.showCallout(V)},onEvent:V=>{var B;d||(B=p==null?void 0:p.handleLiveEvent)==null||B.call(p,V)},onBackdropChange:V=>{var B;d||(B=p==null?void 0:p.setArenaBackdrop)==null||B.call(p,V)},onParallaxChange:V=>{var B;d||(B=p==null?void 0:p.setBackdropParallax)==null||B.call(p,V)}}),N();function j(){if(!d){if(d=!0,w){const V=w;w=null,V()}y&&(y.cancelPlayback(),y.dispose(),y=null),p&&(p.dispose(),p=null),t==null||t()}}return{get state(){return f},campaign:c,dispose:j}}const mu="0.7.0-v2";function gu(){var t,n;const i=globalThis,e=i.State??((t=i.SugarCube)==null?void 0:t.State);return(n=e==null?void 0:e.variables)==null?void 0:n.campaign}function _u(i){const e=Ns(i),t=new Map;let n=null;function r(){if(n){const a=n;n=null,a.dispose()}}const s=a=>{const o=a??gu();if(!o||typeof o!="object")return null;const l=o,c=typeof l.bookId=="string"?l.bookId:"ashmere",h=t.get(c)??t.get("ashmere");return{state:l,pack:h}};return{version:mu,async start(a){r();const o=a.bookId??"ashmere",l=await e.loadContentPack(o);t.set(o,l);const c=await pu(e,a,()=>{n===c&&(n=null)});n=c},destroy:r,async preload(a="ashmere"){const o=await e.preload(a);t.set(a,o)},exportCampaignCode(a){const o=a??gu(),l=t.get("ashmere"),c=pr(o,l,"ashmere");return wl(c)},importCampaignCode(a){return Al(a)},restCompendium(a){const o=s(a);o&&bl(o.state,o.pack)},createDefaultCampaign(a="ashmere"){return Fr(t.get(a),a)},createStoryCampaign(a="ashmere"){return al(t.get(a),a)},createBook2FreshStartCampaign(){return cl(t.get("book2"))},createBook3FreshStartCampaign(){return Fs(t.get("book3"))},createBook4FreshStartCampaign(){return fl(t.get("book4"))},createBook5FreshStartCampaign(){return gl(t.get("book5"))},prepareBook3CarryOverCampaign(a){const o=s(a);return o?_l(o.state,t.get("book3")):Fs(t.get("book3"))},recruitCompanion(a,o,l){const c=s(a);return c?Hs(c.state,o,c.pack,l):!1},setUnitLoadout(a,o,l){const c=s(a);return c&&c.pack?Or(c.state,o,l,c.pack):!1},rotateUnitLoadout(a,o,l){const c=s(a);return c&&c.pack?xl(c.state,o,l,c.pack):!1},unlockTrinket(a,o){const l=s(a);return l?tn(l.state,o):!1},equipTrinket(a,o,l){const c=s(a);return c?_n(c.state,o,l):{}},getPack(a="ashmere"){return t.get(a)},getDownedCount(a){const o=s(a);return o?yl(o.state):0},getRosterRows(a){const o=s(a);return o?Sl(o.state,o.pack):[]}}}const bu=_u();return typeof window<"u"&&(window.AshmereBattlefield=bu),H.AB_HUD_CSS=Zl,H.ArenaDiorama=lu,H.AshmereBattlefield=bu,H.BOOK2_FRESH_START_LEVEL=ol,H.BOOK2_STARTER_IDS=ll,H.BOOK2_STARTER_TRINKET_ID=En,H.BOOK3_FRESH_START_LEVEL=hr,H.BOOK3_STARTER_IDS=dl,H.BOOK3_STARTER_TRINKET_ID=fr,H.BOOK4_FRESH_START_LEVEL=ul,H.BOOK4_STARTER_IDS=hl,H.BOOK4_STARTER_TRINKET_ID=Bs,H.BOOK5_FRESH_START_LEVEL=pl,H.BOOK5_STARTER_IDS=ml,H.BOOK5_STARTER_TRINKET_ID=Os,H.BORROWED_TIME_HASTE_ROUNDS=jl,H.BORROWED_TIME_SLIP_ROUNDS=Yl,H.BattleHud=Zd,H.BattleStage=hu,H.CAMERA_LOOK_AT=Is,H.CAMPAIGN_CODE_PREFIX=ur,H.CAMPAIGN_SCHEMA_VERSION=Ei,H.CANONICAL_FAMILY_IDS=pn,H.CANONICAL_FAMILY_NAMES=Mn,H.DEFAULT_BEAT_MS=cu,H.DESKTOP_CAMERA_POS=rr,H.DataLoadError=Yt,H.FAMILY_COLORS=gr,H.FAMILY_MATRIX=$s,H.HUD_FAMILY_COLORS=Tn,H.HUD_STYLE_ELEMENT_ID=sa,H.MAX_LEVEL=jt,H.MIN_LEVEL=ri,H.NEUTRAL_MULTIPLIER=Pl,H.STANDEE_POSITIONS=nu,H.STARTER_COMPANION_IDS=rl,H.STORY_STARTER_ID=Ft,H.STRONG_MULTIPLIER=Cl,H.StandeeRig=Ls,H.TurnEventPlayer=du,H.VERSION=mu,H.WEAK_MULTIPLIER=Il,H.WEATHERED_HP_LOSS=Hl,H.WEATHERED_NOTICE=fu,H.WEATHER_PRESETS=at,H.WeatherController=Od,H.applyBattleResultToCampaign=Ws,H.applyHardModeAutoRally=Ml,H.applyUnitXp=nl,H.buildAbilityButtonViewModels=Ql,H.buildCompendiumRoster=El,H.buildEnemyTacticalIntel=oc,H.buildFieldDraughtViewModel=Qu,H.buildPlayerSquadInputs=Tl,H.chooseAiAction=kl,H.chooseAiForcedSwap=Bl,H.chooseTacticalAction=ia,H.chooseWildAction=Fl,H.clampLevel=mn,H.clearDataCache=Du,H.computeCameraFraming=Ko,H.computeCameraOffset=tu,H.computeSandstormFlatReduction=Ys,H.computeStageLayout=eu,H.computeUnitStats=si,H.createBattle=zl,H.createBattleHud=Jd,H.createBattlefieldAPI=_u,H.createBook2FreshStartCampaign=cl,H.createBook3FreshStartCampaign=Fs,H.createBook4FreshStartCampaign=fl,H.createBook5FreshStartCampaign=gl,H.createContentLoader=Ns,H.createContentPack=tl,H.createDefaultCampaign=Fr,H.createPlaceholderTexture=ou,H.createRng=Rl,H.createStoryCampaign=al,H.cumulativeXpForLevel=Uu,H.detectMobileViewport=uu,H.distributeEncounterXp=il,H.ensureCampaign=pr,H.equipTrinket=_n,H.evaluateAttackHit=Ul,H.evaluateAttackRawDamage=Ks,H.evaluateCompanionMatchup=oa,H.evaluateMitigatedDamage=Zs,H.exportCampaignCode=wl,H.extractBookId=Ru,H.findAbilitySlot=Nl,H.formatMasteryRankBadge=sc,H.formatMasteryRankSheetLine=ac,H.formatPassiveLabel=qs,H.formatTurnEventToLog=nc,H.formatTurnEventsBatch=ic,H.getActiveUnit=ct,H.getCampaignRosterRows=Sl,H.getCompendiumMedianLevel=vl,H.getCompendiumUnitMaxHp=gn,H.getDownedCount=yl,H.getEffectiveAccuracy=ea,H.getEffectiveLoadout=zs,H.getEffectiveSpeed=wi,H.getEffectiveness=Ct,H.getFieldDraughtHealAmount=js,H.getLegalActions=Kt,H.getLegalSwapIndices=_r,H.getMasteryRankMultiplier=ks,H.getMasteryRankTier=cr,H.getOpponentSide=ai,H.getSandstormFlatReduction=Bu,H.getTeam=Gt,H.getTypeMultiplier=mr,H.getUnlockedAbilities=Br,H.hasStatus=Wn,H.importCampaignCode=Al,H.injectHudStyles=Jl,H.isDirectDamageAbility=Hr,H.isHostileAbility=Dl,H.isUnitAlive=Ue,H.isUnitStunned=Js,H.loadBook=Iu,H.loadContentPack=Pu,H.loadCore=Cu,H.measureAlphaBounds=iu,H.preloadData=Lu,H.prepareBook3CarryOverCampaign=_l,H.previewAbilityDamage=na,H.recruitCompanion=Hs,H.resolveInitialTeamSelection=tc,H.resolveRound=Gl,H.resolveWeatherPreset=Go,H.restCompendium=bl,H.rotateLoadoutTuple=Gs,H.rotateUnitLoadout=xl,H.selfHpBelowPctMet=ta,H.setStandeeMaxAnisotropy=au,H.setUnitLoadout=Or,H.shouldOpenAllyPicker=ec,H.startBattleSession=pu,H.submitForcedSwap=Vl,H.summarizeAbilityTags=aa,H.unitCountsAsStatus=Qs,H.unlockTrinket=tn,H.validateCampaignObject=Xs,H.xpToNextLevel=dr,Object.defineProperty(H,Symbol.toStringTag,{value:"Module"}),H})({});
