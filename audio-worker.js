// AeroControl V1.62 · Kokoro neural speech (desktop browsers).
// Model files are downloaded on first use and cached by the browser.
let enginePromise;
async function engine(){
  if(!enginePromise)enginePromise=(async()=>{
    const {KokoroTTS}=await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm');
    return KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm',progress_callback:p=>{
      if(p?.loaded&&p?.total)self.postMessage({progress:Math.round(100*p.loaded/p.total)});
    }});
  })().catch(e=>{enginePromise=null;throw e});
  return enginePromise;
}
self.onmessage=async({data})=>{
  try{
    const tts=await engine();
    const {text,voiceId='af_bella'}=data.options||{};
    const audio=await tts.generate(text,{voice:voiceId});
    const wav=audio.toWav();
    const bytes=wav instanceof ArrayBuffer?wav:wav.buffer.slice(wav.byteOffset,wav.byteOffset+wav.byteLength);
    self.postMessage({buffer:bytes},[bytes]);
  }catch(e){self.postMessage({error:String(e?.message||e)})}
};