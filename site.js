{const $=s=>document.querySelector(s),m=$('#menu'),n=$('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('open'));
n.addEventListener('click',()=>{n.classList.remove('open');m.setAttribute('aria-expanded',false)});
const f=$('#quote');
if(f){const d=new Date,z=x=>String(x).padStart(2,'0');$('#q-date').min=`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`;
f.addEventListener('submit',e=>{e.preventDefault();
 const t='Valet quote request\n'+[...f.querySelectorAll('[data-l]')].filter(x=>x.value.trim()).map(x=>x.dataset.l+': '+x.value.trim()).join('\n');
 $('#msg').textContent=t;const u=encodeURIComponent(t);
 $('#s-text').href='sms:+15513289637?&body='+u;$('#s-mail').href='mailto:GreenValetParking2026@gmail.com?subject='+encodeURIComponent('Valet quote request')+'&body='+u;
 $('#copied').textContent='';$('#out').hidden=false;$('#out').scrollIntoView({block:'nearest'});$('#out').focus()});
f.addEventListener('input',()=>$('#out').hidden=true);
$('#s-copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#msg').textContent);$('#copied').textContent='Copied. Paste it into a text or email.'}catch{$('#copied').textContent='Copy was blocked. Select the message above and copy it.'}}}
}
