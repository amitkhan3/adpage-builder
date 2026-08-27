const $=s=>document.querySelector(s);
const els={title:$('#title'),primary:$('#primary'),description:$('#description'),button:$('#buttonText'),url:$('#url'),whatsapp:$('#whatsapp'),message:$('#whatsappMessage'),duration:$('#duration'),bottom:$('#bottom'),previewTitle:$('#previewTitle'),previewPrimary:$('#previewPrimary'),previewDescription:$('#previewDescription'),previewDuration:$('#previewDuration'),previewBottom:$('#previewBottom'),cta:$('#cta'),whatsappCta:$('#whatsappCta'),stage:$('#stage'),toast:$('#toast')};
const placeholder='data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f7c8d8"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><rect width="900" height="700" fill="url(#g)"/><circle cx="680" cy="190" r="170" fill="#fff" opacity=".18"/><circle cx="180" cy="520" r="230" fill="#fff" opacity=".13"/><text x="450" y="330" text-anchor="middle" font-family="Arial" font-size="54" font-weight="700" fill="white">YOUR PRODUCT</text><text x="450" y="390" text-anchor="middle" font-family="Arial" font-size="28" fill="white">Add images or video</text></svg>`);

const state={buttonText:true,website:true,whatsapp:true,message:true};
const media=[];

function setToggle(id,on){const b=$(id);if(!b)return;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));}
function bindToggle(buttonId,key,fieldId){const b=$(buttonId);if(!b)return;b.onclick=()=>{state[key]=!state[key];setToggle(buttonId,state[key]);const f=$(fieldId);if(f)f.classList.toggle('disabled',!state[key]);sync();};}
bindToggle('#buttonTextToggle','buttonText','#buttonTextField');
bindToggle('#websiteToggle','website','#websiteField');
bindToggle('#whatsappToggle','whatsapp','#whatsappField');
bindToggle('#messageToggle','message','#messageField');

function cleanPhone(v){return String(v||'').replace(/\D/g,'');}
function sync(){
 if(!els.title)return;
 els.previewTitle.textContent=els.title.value;
 els.previewPrimary.textContent=els.primary.value;
 els.previewDescription.textContent=els.description.value;
 els.previewDuration.textContent=els.duration.value||'00:00';
 els.previewBottom.textContent='✓ '+els.bottom.value;
 const text=state.buttonText&&els.button.value.trim()?els.button.value.trim():'Learn More';
 els.cta.querySelector('span').textContent=text;
 els.cta.href=els.url.value.trim()||'#';
 els.cta.style.display=state.website?'flex':'none';
 els.whatsappCta.style.display=state.whatsapp?'flex':'none';
 els.whatsappCta.querySelector('span').textContent=state.buttonText&&els.button.value.trim()?els.button.value.trim():'Order on WhatsApp';
 const phone=cleanPhone(els.whatsapp.value);
 const msg=state.message?els.message.value.trim():'';
 els.whatsappCta.href=phone?`https://wa.me/${phone}${msg?'?text='+encodeURIComponent(msg):''}`:'#';
 $('#titleCount').textContent=`${els.title.value.length}/100`;
 renderMedia();
}
['title','primary','description','button','url','whatsapp','message','duration','bottom'].forEach(k=>els[k].addEventListener('input',sync));

function injectMediaUI(){
 const old=$('#imageInput');
 if(!old)return;
 const upload=old.closest('.upload');
 if(!upload)return;
 const parent=upload.parentElement;
 parent.querySelector('span').textContent='1. Media Gallery';
 upload.innerHTML=`<div class="upload-icon">↥</div><div class="upload-copy"><b>Add images or video</b><small>Multiple PNG, JPG, WEBP or MP4 • Max 20MB each</small></div><label class="upload-btn">＋ Add Media<input id="mediaInput" type="file" accept="image/png,image/jpeg,image/webp,video/mp4,video/webm" multiple></label>`;
 const note=document.createElement('div');note.id='mediaList';note.className='media-list';upload.parentElement.appendChild(note);
 const style=document.createElement('style');style.textContent=`
 .media-list{display:flex;flex-direction:column;gap:8px;margin-top:10px}.media-item{display:flex;align-items:center;gap:10px;padding:9px;border:1px solid #e5e7eb;border-radius:12px;background:#fafafa}.media-item img,.media-item video{width:52px;height:40px;object-fit:cover;border-radius:8px}.media-item b{flex:1;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.media-item button{border:0;background:#fee2e2;border-radius:8px;padding:6px 9px;cursor:pointer}.media-count{font-size:12px;color:#6b7280;margin-top:6px}.preview-media{position:relative}.preview-media img,.preview-media video{width:100%;display:block;aspect-ratio:1.25;object-fit:cover;border-radius:14px}.media-nav{display:flex;gap:6px;justify-content:center;margin:8px 0}.media-nav button{border:1px solid #ddd;background:white;border-radius:8px;padding:5px 9px;cursor:pointer}`;document.head.appendChild(style);
 $('#mediaInput').addEventListener('change',e=>{[...e.target.files].forEach(file=>{if(file.size>20*1024*1024){show(`${file.name} is larger than 20MB`);return}media.push({name:file.name,type:file.type.startsWith('video/')?'video':'image',url:URL.createObjectURL(file)});});e.target.value='';renderMedia();show(`${media.length} media item${media.length===1?'':'s'} added`);});
}
function renderMedia(){
 const list=$('#mediaList');
 if(list){list.innerHTML=media.length?media.map((m,i)=>`<div class="media-item"><${m.type==='video'?'video':'img'} src="${m.url}" ${m.type==='video'?'muted':''}></${m.type==='video'?'video':'img'}><b>${i+1}. ${m.name}</b><button type="button" data-remove="${i}">Remove</button></div>`).join(''):`<div class="media-count">No media added yet. You can add multiple images and videos.</div>`;list.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.remove);URL.revokeObjectURL(media[i].url);media.splice(i,1);renderMedia();renderPreviewMedia();});}
 renderPreviewMedia();
}
let previewIndex=0;
function renderPreviewMedia(){
 const box=document.querySelector('.media');if(!box)return;
 let holder=box.querySelector('.dynamic-media');
 if(!holder){holder=document.createElement('div');holder.className='dynamic-media';holder.style.position='absolute';holder.style.inset='0';box.appendChild(holder);}
 const img=$('#previewImg');
 if(!media.length){holder.innerHTML='';img.style.display='block';img.src=placeholder;return;}
 if(previewIndex>=media.length)previewIndex=0;
 img.style.display='none';
 const m=media[previewIndex];
 holder.innerHTML=m.type==='video'?`<video src="${m.url}" controls playsinline style="width:100%;height:100%;object-fit:cover;border-radius:14px"></video>`:`<img src="${m.url}" alt="Uploaded media" style="width:100%;height:100%;object-fit:cover;border-radius:14px">`;
 let nav=document.querySelector('.media-nav');if(!nav){nav=document.createElement('div');nav.className='media-nav';box.insertAdjacentElement('afterend',nav);}
 nav.innerHTML=media.length>1?`<button type="button" id="prevMedia">‹</button><span>${previewIndex+1}/${media.length}</span><button type="button" id="nextMedia">›</button>`:'';
 if($('#prevMedia'))$('#prevMedia').onclick=()=>{previewIndex=(previewIndex-1+media.length)%media.length;renderPreviewMedia();};
 if($('#nextMedia'))$('#nextMedia').onclick=()=>{previewIndex=(previewIndex+1)%media.length;renderPreviewMedia();};
}

function setupButtons(){
 const play=$('#playToggle'),time=$('#timeToggle'),hd=$('#hdToggle');
 if(play)play.onclick=()=>{play.classList.toggle('on');$('#previewPlay').style.display=play.classList.contains('on')?'grid':'none';};
 if(time)time.onclick=()=>{time.classList.toggle('on');$('#previewDuration').style.display=time.classList.contains('on')?'block':'none';};
 if(hd)hd.onclick=()=>{hd.classList.toggle('on');$('#previewHd').style.display=hd.classList.contains('on')?'block':'none';};
 $('#mobileBtn').onclick=()=>{$('#stage').className='preview-stage mobile';$('#mobileBtn').classList.add('sel');$('#desktopBtn').classList.remove('sel')};
 $('#desktopBtn').onclick=()=>{$('#stage').className='preview-stage desktop';$('#desktopBtn').classList.add('sel');$('#mobileBtn').classList.remove('sel')};
}
async function copy(){try{await navigator.clipboard.writeText(location.href);show('Page link copied!')}catch{show('Copy failed — copy the browser URL manually')}}
function show(t){els.toast.textContent='✓ '+t;els.toast.classList.add('show');setTimeout(()=>els.toast.classList.remove('show'),1800)}

injectMediaUI();
setupButtons();
$('#copy').onclick=copy;$('#copy2').onclick=copy;
$('#generate').onclick=()=>{sync();show('Preview updated!');};
$('#openPreview').onclick=()=>window.open(location.href,'_blank');
$('#newPage').onclick=()=>{location.reload();};
$('#reset').onclick=()=>location.reload();

document.querySelectorAll('.swatch').forEach(b=>b.onclick=()=>{document.querySelectorAll('.swatch').forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen');els.cta.className='cta '+b.dataset.color;els.whatsappCta.className='cta whatsapp';});

sync();
