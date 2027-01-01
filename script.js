// ===== ඔබේ configs මෙතනට දාන්න =====
const CONFIGS=[
 {name:"Singapore 01",type:"VLESS",link:"vless://00000000-0000-0000-0000-000000000000@sg.example.com:443?security=tls&type=ws&path=%2F#Singapore-01"},
 {name:"India 01",type:"Trojan",link:"trojan://your-password@in.example.com:443?security=tls#India-01"},
 {name:"Germany 01",type:"VMess",link:"vmess://"+btoa(JSON.stringify({v:"2",ps:"Germany-01",add:"de.example.com",port:"443",id:"00000000-0000-0000-0000-000000000000",net:"ws",tls:"tls"}))},
 {name:"Japan 01",type:"Shadowsocks",link:"ss://"+btoa("aes-256-gcm:your-password")+"@jp.example.com:8388#Japan-01"}
];
const GUIDE={
 Android:["Play Store එකෙන් v2rayNG install කරන්න.","මෙතනින් config එකක් Copy කරන්න.","v2rayNG හි + ඔබලා Import config from clipboard තෝරන්න.","Config එක තෝරලා connect button එක ඔබන්න."],
 iPhone:["App Store එකෙන් V2Box හෝ Streisand install කරන්න.","මෙතනින් config එකක් Copy කරන්න.","App එකේ + ඔබලා clipboard එකෙන් import කරන්න.","Connect කර VPN permission එක Allow කරන්න."],
 Windows:["v2rayN හි GitHub releases පිටුවෙන් download කරන්න.","මෙතනින් config එකක් Copy කරන්න.","v2rayN window එකේ Ctrl+V ඔබන්න.","Server එක තෝරා Enter ඔබලා System proxy on කරන්න."]
};
const $=id=>document.getElementById(id);
const el=(t,p={},...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c);return e};
let type="All";
function render(){
 const q=$("q").value.trim().toLowerCase();
 const rows=CONFIGS.filter(c=>(type==="All"||c.type===type)&&c.name.toLowerCase().includes(q));
 $("list").replaceChildren(...rows.map(c=>{
  const code=el("code",{textContent:c.link});
  const b=el("button",{className:"main",textContent:"Copy"});
  b.onclick=()=>{navigator.clipboard.writeText(c.link).then(()=>b.textContent="Copy වුණා").catch(()=>{getSelection().selectAllChildren(code);b.textContent="Select වුණා, copy කරන්න"})};
  return el("article",{},el("header",{},el("strong",{textContent:c.name}),el("span",{className:"tag",textContent:c.type})),code,b);
 }));
 if(!rows.length)$("list").append(el("p",{className:"mute",textContent:"ගැළපෙන config එකක් නැහැ."}));
}
function chips(box,names,pick){
 names.forEach((n,i)=>{const b=el("button",{textContent:n});b.setAttribute("aria-pressed",i===0);
  b.onclick=()=>{[...box.children].forEach(x=>x.setAttribute("aria-pressed",x===b));pick(n)};box.append(b)});
}
chips($("filters"),["All",...new Set(CONFIGS.map(c=>c.type))],n=>{type=n;render()});
const guide=n=>$("steps").replaceChildren(...GUIDE[n].map(s=>el("li",{textContent:s})));
chips($("os"),Object.keys(GUIDE),guide);
$("q").oninput=render;
function parse(s){
 if(s.startsWith("vmess://")){const j=JSON.parse(atob(s.slice(8)));return{Protocol:"vmess",Server:j.add,Port:j.port,Network:j.net,TLS:j.tls||"none",Name:j.ps}}
 const m=s.match(/^(vless|trojan|ss):\/\/[^@]+@([^:/?#]+|\[[^\]]+\]):(\d+)[^#]*(?:#(.*))?$/);
 if(!m)throw 0;
 const p=new URLSearchParams((s.split("?")[1]||"").split("#")[0]);
 return{Protocol:m[1],Server:m[2],Port:m[3],Network:p.get("type")||"tcp",TLS:p.get("security")||"none",Name:decodeURIComponent(m[4]||"")}
}
$("in").oninput=e=>{
 const s=e.target.value.trim();if(!s){$("out").replaceChildren();return}
 try{const d=el("dl");for(const[k,v]of Object.entries(parse(s)))d.append(el("dt",{textContent:k}),el("dd",{textContent:v||"-"}));$("out").replaceChildren(el("article",{},d))}
 catch{$("out").replaceChildren(el("p",{className:"note",textContent:"මේ link එක කියවන්න බැහැ. vless://, vmess://, trojan:// හෝ ss:// link එකක් සම්පූර්ණයෙන් paste කරන්න."}))}
};
render();guide("Android");
