'use strict';
(() => {
  // Row order matches the transparent sprite sheet.
  const objects = [
    ['key','Brass key','The blue ribbon matches a tiny door behind the books.'],
    ['camera','Pocket camera','One frame left on the roll. The first 23 are all of the dog.'],
    ['duck','Rubber duck','The squeaker gave out on a very long bath.'],
    ['star','Enamel star','A little bit of the night sky, chipped along one edge.'],
    ['robot','Tin robot','Wind it up and it walks in a small, determined circle.'],
    ['shell','Scallop shell','There’s still a grain of sand in the hinge.'],
    ['letter','Sealed letter','Someone drew a paw print where the address should go.'],
    ['tape','Mixtape','Side A is for slow mornings. Side B is for dancing in socks.'],
    ['biplane','Toy biplane','It used to hang from a thread above the desk.']
  ].map(([id,name,story],index)=>({id,name,story,index}));
  const storageKey='room-pocket-v1';
  const known = readIds(storageKey);
  const bag = new Set([...known].filter(id=>objects.some(item=>item.id===id)));
  const field = document.getElementById('finds');
  const trigger = document.getElementById('pocket-btn');
  const tally = document.getElementById('tally');
  const pocket = document.getElementById('pocket');
  const tip = document.getElementById('tip');
  const collection = document.getElementById('collection');
  const description = document.getElementById('description');
  const putBack = document.getElementById('return-item');
  const status = document.getElementById('pocket-status');
  const autoFetch = document.getElementById('auto-fetch');
  const fetchChoice = document.getElementById('fetch-choice');
  const dog = document.getElementById('spot-corgi');
  let fetchTimer;
  const visible = new Map();
  const pick = values => values[Math.floor(Math.random()*values.length)];
  let selected = null;
  let timer;
  let positions = [];
  let canSave = true;
  function notify(words, duration=2600) {
    clearTimeout(timer);
    tip.textContent=words;
    tip.classList.add('show');
    timer=setTimeout(()=>tip.classList.remove('show'),duration);
  }
  function paintCount() {
    tally.textContent=`${bag.size} / ${objects.length}`;
    fetchChoice.hidden=bag.size===objects.length;
    if (fetchChoice.hidden) {
      clearTimeout(fetchTimer);
      autoFetch.checked=false;
    }
    trigger.classList.toggle('fetching',autoFetch.checked);
    const extra=autoFetch.checked ? ', corgi fetching' : '';
    trigger.setAttribute('aria-label',`Open pocket, ${bag.size} of ${objects.length} treasures${extra}`);
  }
  // Fetch is opt-in for this visit. Pause while the room is out of sight.
  function scheduleFetch() {
    clearTimeout(fetchTimer);
    if (!autoFetch.checked || document.hidden || bag.size===objects.length) return;
    fetchTimer=setTimeout(()=>{
      if (!autoFetch.checked || document.hidden) return;
      if (!viewport.inert && !document.querySelector('dialog[open]')) {
        const bounds=dog.getBoundingClientRect();
        if(bounds.right>0 && bounds.left<innerWidth && bounds.bottom>0 && bounds.top<innerHeight) {
          room.dispatchEvent(new CustomEvent('fetch-treasure',{detail:dog}));
        }
      }
      scheduleFetch();
    },7000+Math.random()*7000);
  }
  autoFetch.addEventListener('change',()=>{
    paintCount();
    if (autoFetch.checked) {
      pocket.close();
      notify('The corgi is looking for treasures.');
    }
    scheduleFetch();
  });
  document.addEventListener('visibilitychange',scheduleFetch);
  pocket.addEventListener('close',scheduleFetch);
  function remember() {
    paintCount();
    try {
      localStorage.setItem(storageKey,JSON.stringify([...bag]));
    } catch { canSave=false; }
  }
  function picture(item) {
    const img=document.createElement('span');
    img.className='treasure';
    img.setAttribute('aria-hidden','true');
    img.style.backgroundPosition=(item.index%3)*50+'% '+Math.floor(item.index/3)*50+'%';
    return img;
  }
  function layout() {
    // Each spot is clear of the dog's face, furniture openings, and the guestbook.
    // Percent coordinates refer to the complete room, even when the edges scroll.
    const spots=portrait.matches
      ? [[34,77],[69,63],[77,82],[52,84],[59,74],[16,85],[87,60],[38,55]]
      : [[24,77],[34,88],[53,73],[58,87],[79,84],[73,67],[46,86],[88,76],[28,68]];
    const w=room.clientWidth, h=room.clientHeight;
    const size=portrait.matches ? Math.min(79,Math.max(56,viewport.clientWidth*.16)) :
      Math.min(108,Math.max(51,h*.099));
    field.style.setProperty('--size',size+'px');
    const safe=spots.filter(([x,y])=>{
      const px=w*x/100-viewport.scrollLeft,py=h*y/100-viewport.scrollTop;
      return px>size*.52 && px<viewport.clientWidth-size*.52 &&
        py>62 && py<viewport.clientHeight-size*.45 &&
        (px<viewport.clientWidth-115 || py<viewport.clientHeight-84);
    });
    // On extra-wide and short screens the room can be panned to every spot.
    positions=safe.length>=3 ? safe : spots;
    const carry=Array.from(visible.values(),v=>v.item);
    field.replaceChildren();
    visible.clear();
    for (const item of carry) place(item);
    replenish();
  }
  function place(item,avoid) {
    const minDistance=parseFloat(field.style.getPropertyValue('--size'))*1.04;
    const distance=([x,y],[otherX,otherY])=>Math.hypot(
      (x-otherX)*room.clientWidth/100,(y-otherY)*room.clientHeight/100);
    const remaining=positions.filter(p=>Array.from(visible.values()).every(v=>distance(p,v.point)>=minDistance));
    if (!remaining.length) return false;
    const different=remaining.filter(p=>p!==avoid);
    const point=pick(different.length?different:remaining);
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='loose';
    btn.setAttribute('aria-label','Pick up '+item.name.toLowerCase());
    btn.style.cssText=`left:${point[0]}%;top:${point[1]}%;--tilt:${Math.random()*22-11}deg;--wait:${-Math.random()*3}s`;
    btn.append(picture(item));
    btn.addEventListener('click',()=>collect(item,btn,false));
    field.append(btn);
    visible.set(item.id,{btn,point,item});
    return true;
  }
  function replenish(avoid) {
    const pool=objects.filter(item=>!bag.has(item.id) && !visible.has(item.id));
    while(visible.size<3 && pool.length) {
      const [next]=pool.splice(Math.floor(Math.random()*pool.length),1);
      if (!place(next,avoid)) break;
    }
  }
  function fly(item,from) {
    if (REDUCED.matches || !Element.prototype.animate) return;
    const target=trigger.getBoundingClientRect();
    const size=Math.min(133,innerWidth*.28,innerHeight*.28);
    const sprite=picture(item);
    sprite.classList.add('in-flight');
    const x=from.x+from.width/2, y=from.y+from.height/2;
    const dx=target.x+target.width/2-x, dy=target.y+target.height/2-y;
    sprite.style.cssText+=`;left:${x-size/2}px;top:${y-size/2}px;width:${size}px;height:${size}px`;
    document.body.append(sprite);
    const rise=Math.min(110,Math.max(44,innerHeight*.11));
    const animation=sprite.animate([
      {transform:'translate(0,0) scale(.48) rotate(-9deg)',opacity:.9},
      {transform:`translate(0,-${rise}px) scale(1) rotate(5deg)`,offset:.34,opacity:1},
      {transform:`translate(0,-${rise}px) scale(1) rotate(-4deg)`,offset:.55,opacity:1},
      {transform:`translate(${dx}px,${dy}px) scale(.18)`,opacity:.05}
    ],{duration:810,easing:'cubic-bezier(.22,.6,.36,1)'});
    animation.onfinish=animation.oncancel=()=>sprite.remove();
  }
  function collect(item,source,fromDog) {
    if (bag.has(item.id)) return;
    const onFloor=visible.get(item.id);
    const from=source.getBoundingClientRect();
    const keyboard=document.activeElement===onFloor?.btn && source.matches(':focus-visible');
    bag.add(item.id);
    visible.delete(item.id);
    onFloor?.btn.remove();
    remember();
    fly(item,from);
    if (keyboard) trigger.focus({preventScroll:true});
    const complete=bag.size===objects.length;
    blip(complete ? [523,659,784,1047] : [659,880],.083,'sine',.059);
    const message=fromDog ? `The corgi found the ${item.name.toLowerCase()}!` : item.name+' tucked away';
    notify(complete ? 'All nine found! Open your pocket.' : message,complete?5000:2350);
    setTimeout(()=>replenish(onFloor?.point),REDUCED.matches ? 0 : 800);
  }
  room.addEventListener('fetch-treasure',e=>{
    const source=e.detail;
    const uncollected=objects.filter(item=>!bag.has(item.id));
    const hidden=uncollected.filter(item=>!visible.has(item.id));
    const isDog=source===dog;
    const prize=isDog ? pick(hidden.length?hidden:uncollected) :
      uncollected.find(item=>item.id==='key') || pick(uncollected);
    if (prize) {
      if (!isDog) speak(room,51,74,prize.id==='key'?'You found the spare key.':'Something else under the rug!');
      collect(prize,source,isDog);
    }
    else notify(isDog ? 'A head scratch for the best treasure hunter.' : 'Your pocket is full.');
  });
  function select(item) {
    selected=item;
    for(const slot of collection.children) slot.setAttribute('aria-pressed', String(slot.dataset.id===item?.id));
    description.replaceChildren();
    putBack.hidden=!item;
    if (item) {
      const title=document.createElement('strong');
      title.textContent=item.name;
      const note=document.createElement('p');
      note.textContent=item.story;
      description.append(title,note);
      putBack.textContent='Put back in the room';
    } else description.textContent='Tap a sparkling object to pick it up. The corgi can fetch one, too.';
  }
  function renderPocket() {
    status.textContent=bag.size===objects.length ? 'You found all nine treasures.' :
      `${bag.size} of ${objects.length} treasures found`;
    if (!canSave) status.textContent+=' · Saved for this visit only';
    collection.replaceChildren();
    for (const item of objects) {
      const found=bag.has(item.id);
      const slot=document.createElement('button');
      slot.type='button';
      slot.disabled=!found;
      slot.dataset.id=item.id;
      slot.setAttribute('aria-label',found?item.name:'Still hidden');
      if(found) {
        slot.append(picture(item));
        slot.addEventListener('click',()=>select(item));
      } else slot.textContent='?';
      collection.append(slot);
    }
    const last=Array.from(bag).pop();
    select(objects.find(item=>item.id===last));
  }
  putBack.addEventListener('click',()=>{
    if (!selected) return;
    const item=selected;
    bag.delete(item.id);
    remember();
    pocket.close();
    if(visible.size>=3) {
      const old=pick([...visible.values()]);
      old.btn.remove();
      visible.delete(old.item.id);
    }
    if(!place(item)) {
      field.replaceChildren();
      visible.clear();
      place(item);
    }
    replenish();
    notify(item.name+' is back in the room.');
  });
  trigger.addEventListener('click',()=>{
    renderPocket();
    pocket.showModal();
    flipSnd();
  });
  pocket.querySelector('.close-paper').addEventListener('click',()=>pocket.close());
  room.addEventListener('roomresize',layout);
  window.addEventListener('storage',e=>{
    if(e.key!==storageKey) return;
    const updated=readIds(storageKey);
    bag.clear();
    for (const id of updated) if(objects.some(item=>item.id===id)) bag.add(id);
    visible.clear();
    paintCount();
    layout();
    if(pocket.open) renderPocket();
  });
  paintCount();
  layout();
  if (!bag.size) notify('Tap a treasure or pet the corgi.',6400);
})();
