const $=s=>document.querySelector(s);
const els={title:$('#title'),primary:$('#primary'),description:$('#description'),button:$('#buttonText'),url:$('#url'),whatsapp:$('#whatsapp'),message:$('#whatsappMessage'),duration:$('#duration'),bottom:$('#bottom'),previewTitle:$('#previewTitle'),previewPrimary:$('#previewPrimary'),previewDescription:$('#previewDescription'),previewDuration:$('#previewDuration'),previewBottom:$('#previewBottom'),cta:$('#cta'),whatsappCta:$('#whatsappCta'),stage:$('#stage'),toast:$('#toast')};
const placeholder='data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f7c8d8"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><rect width="900" height="700" fill="url(#g)"/><circle cx="680" cy="190" r="170" fill="#fff" opacity=".18"/><circle cx="180" cy="520" r="230" fill="#fff" opacity=".13"/><text x="450" y="330" text-anchor="middle" font-family="Arial" font-size="54" font-weight="700" fill="white">YOUR PRODUCT</text><text x="450" y="390" text-anchor="middle" font-family="Arial" font-size="28" fill="white">Upload your own image</text></svg>`);
$('#previewImg').src=placeholder;
const state={buttonText:true,website:true,whatsapp:true,message:true};
function setToggle(id,on){const b=$(id);b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));}
function bindToggle(buttonId,key,fieldId){$(buttonId).onclick=()=>{state[key]=!state[key];setToggle(buttonId,state[key]);$(fieldId).classList.toggle('disabled',!state[key]);sync();};}
bindToggle('#buttonTextToggle','buttonText','#buttonTextField');
bindToggle('#websiteToggle','website','#websiteField');
bindToggle('#whatsappToggle','whatsapp','#whatsappField');
bindToggle('#messageToggle','message','#messageField');
function cleanPhone(v){return v.replace(/\D/g,'');}
function sync(){
 els.previewTitle.textContent=els.title.value;
 els.previewPrimary.textContent=els.primary.value;
 els.previewDescription.textContent=els.description.value;
 els.previewDuration.textContent=els.duration.value||'00:00';
 els.previewBottom.textContent='✓ '+els.bottom.value;
 const text=state.buttonText && els.button.value.trim()?els.button.value.trim():'Learn More';
 els.cta.querySelector('span').textContent=text;
 els.cta.href=els.url.value.trim()||'#';
 els.cta.style.display=state.website?'flex':'none';
 els.whatsappCta.style.display=state.whatsapp?'flex':'none';
 els.whatsappCta.querySelector('span').textContent=state.buttonText && els.button.value.trim()?els.button.value.trim():'Order on WhatsApp';
 const phone=cleanPhone(els.whatsapp.value);
 const msg=state.message?els.message.value.trim():'';
 els.whatsappCta.href=phone?`https://wa.me/${phone}${msg?'?text='+encodeURIComponent(msg):''}`:'#';
 $('#titleCount').textContent=`${els.title.value.length}/100`;
}
['title','primary','description','button','url','whatsapp','message','duration','bottom'].forEach(k=>els[k].addEventListener('input',sync));
$('#imageInput').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;if(f.size>5*1024*1024){show('Image is larger than 5MB');return}const r=new FileReader();r.onload=()=>{$('#previewImg').src=r.result;$('#uploadPreview').innerHTML=`<img src="${r.result}" alt="Uploaded">`;$('#uploadLabel').textContent='Image Uploaded ✓'};r.readAsDataURL(f)});
document.querySelectorAll('.swatch').forEach(b=>b.onclick=()=>{document.querySelectorAll('.swatch').forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen');els.cta.className='cta '+b.dataset.color;els.whatsappCta.className='cta whatsapp';});
$('#playToggle').onclick=()=>{$('#playToggle').classList.toggle('on');$('#previewPlay').style.display=$('#playToggle').classList.contains('on')?'grid':'none';};
$('#timeToggle').onclick=()=>{$('#timeToggle').classList.toggle('on');$('#previewDuration').style.display=$('#timeToggle').classList.contains('on')?'block':'none';};
$('#hdToggle').onclick=()=>{$('#hdToggle').classList.toggle('on');$('#previewHd').style.display=$('#hdToggle').classList.contains('on')?'block':'none';};
$('#mobileBtn').onclick=()=>{$('#stage').className='preview-stage mobile';$('#mobileBtn').classList.add('sel');$('#desktopBtn').classList.remove('sel')};
$('#desktopBtn').onclick=()=>{$('#stage').className='preview-stage desktop';$('#desktopBtn').classList.add('sel');$('#mobileBtn').classList.remove('sel')};
async function copy(){try{await navigator.clipboard.writeText(location.href);show('Page link copied!')}catch{show('Copy failed — copy the browser URL manually')}}
$('#copy').onclick=copy;$('#copy2').onclick=copy;$('#generate').onclick=()=>{sync();show('Preview updated!')};$('#openPreview').onclick=()=>window.open(location.href,'_blank');$('#newPage').onclick=()=>location.reload();$('#reset').onclick=()=>location.reload();
function show(t){els.toast.textContent='✓ '+t;els.toast.classList.add('show');setTimeout(()=>els.toast.classList.remove('show'),1600)}
sync();