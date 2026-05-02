document.addEventListener('DOMContentLoaded',()=>{
  // Particles
  const pc=document.querySelector('.cover-particles');
  for(let i=0;i<45;i++){
    const s=document.createElement('span');
    s.style.left=Math.random()*100+'%';
    s.style.animationDuration=(Math.random()*8+6)+'s';
    s.style.animationDelay=(Math.random()*5)+'s';
    const sz=Math.random()*2.5+1;
    s.style.width=s.style.height=sz+'px';
    pc.appendChild(s);
  }

  // Open
  document.getElementById('openBtn').addEventListener('click',()=>{
    document.getElementById('cover').classList.add('hidden');
    document.getElementById('main').classList.add('vis');
    startCD();
    const a=document.getElementById('bgM');
    if(a.src)a.play().catch(()=>{});
  });

  // Reveal
  const obs=new IntersectionObserver(e=>{
    e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('vis')});
  },{threshold:.08});
  document.querySelectorAll('.reveal').forEach(r=>obs.observe(r));

  // Nav
  const secs=document.querySelectorAll('section[id]');
  const dots=document.querySelectorAll('.s-nav a');
  const nobs=new IntersectionObserver(e=>{
    e.forEach(x=>{
      if(x.isIntersecting){
        dots.forEach(d=>d.classList.remove('active'));
        const i=[...secs].indexOf(x.target);
        if(dots[i])dots[i].classList.add('active');
      }
    });
  },{threshold:.35});
  secs.forEach(s=>nobs.observe(s));

  // Copy
  document.querySelectorAll('.cp-btn').forEach(b=>{
    b.addEventListener('click',()=>{
      navigator.clipboard.writeText(b.dataset.copy).then(()=>{
        const t=b.textContent;b.textContent='✓ Tersalin';
        setTimeout(()=>b.textContent=t,2000);
      });
    });
  });

  // Wishes
  const wf=document.getElementById('wForm'),wl=document.getElementById('wList');
  const saved=JSON.parse(localStorage.getItem('ww')||'[]');
  saved.forEach(w=>addW(w));
  wf.addEventListener('submit',e=>{
    e.preventDefault();
    const n=document.getElementById('wn').value.trim();
    const a=document.getElementById('wa').value;
    const m=document.getElementById('wm').value.trim();
    if(!n||!m)return;
    const w={n,a,m,t:new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})};
    saved.push(w);localStorage.setItem('ww',JSON.stringify(saved));
    addW(w);wf.reset();
  });
  function addW(w){
    const lb={hadir:'✓ Hadir',mungkin:'? Mungkin',tidak:'✗ Tidak Hadir'};
    const d=document.createElement('div');d.className='w-item';
    d.innerHTML=`<div class="w-a">${w.n}</div><div class="w-t">"${w.m}"</div><div class="w-m">${lb[w.a]||''} · ${w.t}</div>`;
    wl.prepend(d);
  }

  // Music
  let pl=false;
  const mb=document.getElementById('mBtn'),ma=document.getElementById('bgM');
  mb.addEventListener('click',()=>{
    if(pl){ma.pause();mb.textContent='♪';}
    else{ma.play().catch(()=>{});mb.textContent='■';}
    pl=!pl;
  });

  // Gallery Lightbox
  const lb=document.getElementById('lightbox');
  const lbImg=document.getElementById('lbImg');
  const lbClose=document.getElementById('lbClose');
  document.querySelectorAll('.gal-item').forEach(item=>{
    item.addEventListener('click',()=>{
      const img=item.querySelector('img');
      if(img){
        lbImg.src=img.src;
        lb.classList.add('open');
      }
    });
  });
  lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('open')});
  lbClose.addEventListener('click',()=>lb.classList.remove('open'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')});
});

function startCD(){
  const target=new Date('2025-12-21T09:00:00');
  function u(){
    const d=target-new Date();
    if(d<=0)return;
    const p=v=>String(Math.floor(v)).padStart(2,'0');
    document.getElementById('cdd').textContent=p(d/864e5);
    document.getElementById('cdh').textContent=p(d%864e5/36e5);
    document.getElementById('cdm').textContent=p(d%36e5/6e4);
    document.getElementById('cds').textContent=p(d%6e4/1e3);
  }
  u();setInterval(u,1000);
}
