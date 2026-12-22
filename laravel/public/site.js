'use strict';
const one=(selector,root=document)=>root.querySelector(selector);
const all=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
const ar=document.documentElement.lang==='ar';
const menu=one('[role=dialog]'), opener=one('[data-menu=open]');
function toggleMenu(open){
    if(!menu)return;
    menu.hidden=!open;
    opener.setAttribute('aria-expanded',String(open));
    document.body.style.overflow=open?'hidden':'';
    (open?one('button',menu):opener)?.focus();
}
all('[data-menu]').forEach(b=>b.onclick=()=>toggleMenu(b.dataset.menu==='open'));
all('[data-switch]').forEach(b=>b.onclick=()=>location.assign(location.pathname.replace(/^\/(en|ar)\b/,ar?'/en':'/ar')+location.search+location.hash));
all('nav a').forEach(a=>{
    if(a.pathname===location.pathname || (a.pathname.split('/').length>2 && location.pathname.startsWith(a.pathname+'/'))) a.setAttribute('aria-current','page');
});
const faq=all('main button[aria-expanded]');
function expand(active){
    faq.forEach(b=>{
        b.setAttribute('aria-expanded',String(b===active));
        b.nextElementSibling.hidden=b!==active;
        one('svg',b)?.classList.toggle('rotate-180',b===active);
    });
}
expand(faq[0]);
faq.forEach(b=>b.onclick=()=>expand(b.nextElementSibling.hidden?b:null));
const sectors={residential:/villa|residential|سكني/i,commercial:/commercial|office|تجار/i,industrial:/industrial|warehouse|صناع/i,renovation:/renovation|fit-out|refurbish|تجديد|تشطيب/i};
all('[data-category],[data-filter]').forEach(b=>b.onclick=()=>{
    all('[role=tab]',b.parentElement).forEach(t=>t.setAttribute('aria-selected',String(t===b)));
    const {category,filter}=b.dataset;
    if(category!==undefined)all('[data-group]').forEach(g=>g.hidden=!!category && g.dataset.group!==category);
    if(!filter)return;
    let n=0;
    all('[data-project]').forEach(p=>{
        const match=filter==='all'||filter===p.dataset.project||sectors[filter]?.test(p.dataset.sector);
        p.hidden=!match || (p.parentElement.dataset.grid==='home'&&n>=6);
        if(!p.hidden)n++;
    });
    if(one('[data-count]'))one('[data-count]').textContent=n;
    if(one('[data-empty]'))one('[data-empty]').hidden=n>0;
});
one('[data-filter=all]')?.click();
all('[data-apply]').forEach(b=>b.onclick=()=>{
    const f=one('form[data-submit]');
    f.elements.vacancyId.value=b.dataset.id||'';
    f.elements.vacancyTitle.value=b.dataset.apply==='general'?(ar?'تقديم سيرة ذاتية عامة':'General CV Submission'):b.dataset.apply;
    f.elements.department.value=b.dataset.dept||'';
    f.scrollIntoView({behavior:'smooth'});
});
all('input[type=file]').forEach(input=>{
    const area=input.closest('[role=button]'),list=document.createElement('div');
    area.after(list);
    area.onclick=e=>{if(e.target!==input)input.click()};
    area.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();input.click()}};
    area.ondragover=e=>e.preventDefault();
    function set(files){
        const transfer=new DataTransfer();
        files.forEach(file=>transfer.items.add(file));
        input.files=transfer.files;
        list.replaceChildren();
        files.forEach((file,i)=>{
            const b=document.createElement('button');
            b.type='button';b.className='block p-3 text-sm';b.textContent=file.name+' ×';
            b.onclick=()=>set(files.filter((_,j)=>j!==i));
            list.append(b);
        });
    }
    let selected=[];
    function add(files){
        const next=input.multiple?[...selected,...files]:files.slice(0,1);
        if(next.length>10||next.some(f=>f.size>(input.multiple?10:5)*1048576)){
            alert(ar?'حجم أو عدد الملفات غير صالح':'File count or size exceeds the limit.');
            set(selected);
        }else set(next);
    }
    list.addEventListener('click',()=>{selected=Array.from(input.files)});
    input.onchange=()=>{add(Array.from(input.files));selected=Array.from(input.files)};
    area.ondrop=e=>{e.preventDefault();add(Array.from(e.dataTransfer.files));selected=Array.from(input.files)};
});
// Each 2 MiB piece fits the PHP function's body limit even after base64 encoding.
const partSize=2*1024*1024;
async function stageFiles(data){
    const files=data.getAll('files[]').filter(file=>file.name);
    data.delete('files[]');
    for(const [i,file] of files.entries()){
        const upload=crypto.randomUUID(),parts=Math.ceil(file.size/partSize);
        for(let sequence=0;sequence<parts;sequence++){
            const raw=new Uint8Array(await file.slice(sequence*partSize,(sequence+1)*partSize).arrayBuffer());
            let binary='';
            for(let offset=0;offset<raw.length;offset+=32768){
                binary+=String.fromCharCode(...raw.subarray(offset,offset+32768));
            }
            const response=await fetch('/api/document-parts',{
                method:'POST',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':data.get('_token')},
                body:JSON.stringify({upload,sequence,data:btoa(binary)})
            });
            if(!response.ok)throw Error('Upload failed');
        }
        for(const [key,value] of Object.entries({upload,parts,name:file.name,bytes:file.size})){
            data.append('uploads['+i+']['+key+']',value);
        }
    }
}
all('a[data-bytes]').forEach(link=>link.onclick=async event=>{
    event.preventDefault();
    try{
        const pieces=[];
        for(let i=0;i<Math.ceil(Number(link.dataset.bytes)/partSize);i++){
            const response=await fetch(link.href,{headers:{Accept:'application/json','X-Document-Part':String(i)}});
            if(!response.ok)throw Error('Download failed');
            pieces.push(Uint8Array.from(atob((await response.json()).data),c=>c.charCodeAt(0)));
        }
        const anchor=document.createElement('a');
        anchor.download=link.download;
        anchor.href=URL.createObjectURL(new Blob(pieces,{type:'application/octet-stream'}));
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(anchor.href),60000);
    }catch{alert('Download unavailable. Refresh the dashboard and try again.')}
});
all('[data-submit]').forEach(form=>form.onsubmit=async e=>{
    e.preventDefault();
    const result=one('[data-result]',form),submit=one('[type=submit]',form);
    submit.disabled=true;
    result.textContent=ar?'جارٍ الإرسال…':'Sending…';
    all('[aria-invalid]',form).forEach(el=>el.setAttribute('aria-invalid','false'));
    try{
        const data=new FormData(form);
        if(data.has('consent'))await stageFiles(data);
        else data.delete('files[]');
        const response=await fetch(form.action,{method:'POST',headers:{Accept:'application/json'},body:new URLSearchParams(data)});
        const payload=await response.json();
        if(!response.ok){
            if(response.status===422){
                for(const name of Object.keys(payload.errors)) form.elements.namedItem(name)?.setAttribute?.('aria-invalid','true');
                result.textContent=(ar?'يرجى مراجعة الحقول التالية:\n':'')+Object.values(payload.errors).flat().join('\n');
            }else result.textContent=ar?'تعذر الإرسال. يرجى تحديث الصفحة والمحاولة مرة أخرى.':'Unable to submit. Refresh the page and try again.';
            return;
        }
        all(':scope > *',form).forEach(el=>el.hidden=el!==result);
        result.classList.add('success');
        result.textContent=(ar?'تم استلام طلبك. الرقم المرجعي: ':'Submission received. Reference: ')+payload.referenceCode;
        const again=document.createElement('button');
        again.type='button';again.textContent=ar?'إرسال طلب آخر':'Submit another';again.onclick=()=>location.reload();
        result.append(again);
    }catch{
        result.textContent=ar?'تعذر تأكيد الاستلام.':'Unable to confirm receipt. Please check your connection.';
    }finally{submit.disabled=false;result.focus()}
});
const panels=all('[data-panel]'),sidebar=one('aside');
function navigate(){
    const current=panels.find(p=>'#'+p.id===location.hash)||panels[0];
    if(!current)return;
    panels.forEach(p=>p.hidden=p!==current);
    all('[data-module]').forEach(b=>b.setAttribute('aria-current',b.dataset.module===current.id?'page':'false'));
    sidebar.classList.remove('drawer');
    window.scrollTo(0,0);
}
navigate();
window.addEventListener('hashchange',navigate);
all('[data-module]').forEach(b=>b.onclick=()=>{location.hash=b.dataset.module;navigate()});
all('[data-drawer]').forEach(b=>b.onclick=()=>sidebar.classList.toggle('drawer'));
all('[data-lang]').forEach(b=>b.onclick=()=>{
    const link=one('header a');
    if(link){
        link.href='/'+b.dataset.lang;
        one('span',link).textContent='View Public Site ('+b.dataset.lang.toUpperCase()+')';
    }
    all('[data-lang]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));
});
all('[data-status]').forEach(s=>s.onchange=()=>all('[data-state]',s.closest('section')).forEach(row=>row.hidden=!!s.value&&row.dataset.state!==s.value));
all('[data-delete]').forEach(b=>b.onclick=()=>confirm('Delete this record?'));
const slider=one('.compare input');
if(slider)slider.oninput=()=>slider.previousElementSibling.style.clipPath='inset(0 '+(100-slider.value)+'% 0 0)';
const dialog=one('#gallery'),photos=all('[data-photo] img');
let index=0;
function display(i){
    index=(i+photos.length)%photos.length;
    one('img',dialog).src=photos[index].src;
    if(!dialog.open)dialog.showModal();
}
if(dialog){
    photos.forEach((p,i)=>p.parentElement.onclick=()=>display(i));
    one('[data-close]').onclick=()=>dialog.close();
    one('[data-prev]').onclick=()=>display(index-1);
    one('[data-next]').onclick=()=>display(index+1);
}
document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){toggleMenu(false);sidebar?.classList.remove('drawer')}
    if(dialog?.open&&e.key==='ArrowRight')display(index+1);
    if(dialog?.open&&e.key==='ArrowLeft')display(index-1);
});
