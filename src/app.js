const input = document.querySelector("#input");
const output = document.querySelector("#output");
const status = document.querySelector("#status");
const runButton = document.querySelector("#run");
let activeTool = "json";

const tools = {
  json: { kicker:"DATA / FORMATTER", title:"JSON Formatter", description:"Format or compact JSON and validate its syntax.", action:"Format JSON", placeholder:'Paste JSON, e.g. {"name":"ByteScope","version":1}', run:value=>JSON.stringify(JSON.parse(value),null,2) },
  base64: { kicker:"ENCODING / BASE64", title:"Base64 Encoder & Decoder", description:"Encode plain text or decode a Base64 string.", action:"Encode to Base64", placeholder:"Enter text to encode. Choose decode mode below if needed.", run:value=>btoa(unescape(encodeURIComponent(value))) },
  url: { kicker:"WEB / URL", title:"URL Encoder & Decoder", description:"Safely encode or decode URL components.", action:"Encode URL", placeholder:"Enter a URL component or query value.", run:value=>encodeURIComponent(value) },
  text: { kicker:"TEXT / ANALYSIS", title:"Text Analyzer", description:"Review character, word, line and byte counts.", action:"Analyze text", placeholder:"Paste or write text to analyze.", run:value=>{const words=value.trim()?value.trim().split(/\s+/).length:0;return `Characters: ${value.length}\nCharacters (without spaces): ${value.replace(/\s/g,"").length}\nWords: ${words}\nLines: ${value.length?value.split(/\r\n|\r|\n/).length:0}\nUTF-8 bytes: ${new TextEncoder().encode(value).length}`;} },
  hash: { kicker:"CRYPTOGRAPHY / HASH", title:"SHA-256 Generator", description:"Generate a SHA-256 digest for the supplied text using the browser Crypto API.", action:"Generate hash", placeholder:"Enter text to hash.", run:async value=>{const bytes=new TextEncoder().encode(value);const digest=await crypto.subtle.digest("SHA-256",bytes);return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("");} }
};

function selectTool(name){
  activeTool=name; const config=tools[name];
  document.querySelectorAll(".tab").forEach(tab=>tab.classList.toggle("active",tab.dataset.tool===name));
  document.querySelector("#tool-kicker").textContent=config.kicker;
  document.querySelector("#tool-title").textContent=config.title;
  document.querySelector("#tool-description").textContent=config.description;
  runButton.textContent=config.action; input.placeholder=config.placeholder;
  output.value=""; status.textContent="";
}
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>selectTool(tab.dataset.tool)));
runButton.addEventListener("click",async()=>{
  status.textContent="";
  if(!input.value){status.textContent="Enter some input first.";return;}
  try{
    let result;
    if(activeTool==="base64") result=document.querySelector("#decode-mode").checked?decodeURIComponent(escape(atob(input.value.trim()))):tools.base64.run(input.value);
    else if(activeTool==="url") result=document.querySelector("#decode-mode").checked?decodeURIComponent(input.value):tools.url.run(input.value);
    else result=await tools[activeTool].run(input.value);
    output.value=result; status.textContent="Completed successfully.";
  }catch(error){output.value="";status.textContent=`Could not process input: ${error.message}`;}
});
document.querySelector("#clear").addEventListener("click",()=>{input.value="";output.value="";status.textContent="";input.focus();});
document.querySelector("#copy").addEventListener("click",async()=>{
  if(!output.value){status.textContent="Nothing to copy.";return;}
  try{await navigator.clipboard.writeText(output.value);status.textContent="Output copied.";}
  catch{status.textContent="Clipboard access unavailable in this browser.";}
});
const mode=document.createElement("label");
mode.className="mode-toggle";
mode.innerHTML='<input type="checkbox" id="decode-mode"> Decode instead of encode (Base64 / URL)';
document.querySelector(".actions").before(mode);
