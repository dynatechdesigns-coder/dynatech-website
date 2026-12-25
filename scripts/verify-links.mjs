import { readFileSync } from "fs";

const data = JSON.parse(readFileSync("scripts/insights-batch7.json","utf8"));

function safeUrl(v, allowFrag=false){
  const url=v.trim();
  if(!url || /[\s\x00-\x1f\x7f\\]/.test(url)) return;
  if(url.startsWith("/")) return url.startsWith("//")?undefined:url;
  if(allowFrag && url.startsWith("#")) return url;
  if(!/^https:\/\//i.test(url) || !URL.canParse(url)) return;
  const {username,password}=new URL(url);
  if(username||password) return;
  return url;
}

let ok=true;
for(const a of data){
  const urls = [...a.body.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(m=>m[2]);
  if(a.image) urls.push(a.image);
  for(const u of urls){
    if(!safeUrl(u,true)){
      console.error(`BAD URL in ${a.id}: ${u}`);
      ok=false;
    }
  }
  // markdown checks
  if(!/^## /m.test(a.body)) { console.error(`missing ## heading in ${a.id}`); ok=false; }
  if(!/- /.test(a.body)) { console.error(`missing list in ${a.id}`); ok=false; }
  if(!/`[^`]+`/.test(a.body)) { console.error(`missing inline code in ${a.id}`); ok=false; }
  if(!/```/.test(a.body)) console.log(`note: no fenced code in ${a.id} (ok if at least inline code exists)`);
}
console.log(ok ? "All article links: OK (https or /local only, no javascript:)" : "Link check FAILED");

// Also check InsightBody image handling
for(const a of data){
  if(a.image && !safeUrl(a.image)) { console.error(`image URL invalid ${a.id}`); ok=false; }
}
if(!ok) process.exit(1);
console.log("Markdown headings, lists, links, inline code: present in all articles");
console.log("AgentGuard check:", data.some(a=>/agentguard/i.test(JSON.stringify(a))) ? "FAIL" : "OK (no mention)");
