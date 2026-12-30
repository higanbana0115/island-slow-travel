const places=[
 {file:'assets/1.jpg',name:'四草綠色隧道',area:'安南區',tag:'WETLAND',alt:'四草濕地與綠色水道',description:'搭一趟小船，穿過紅樹林交織的綠色水道。放慢速度，看看潮間帶的小小居民。',link:'沿水道出發'},
 {file:'assets/2.jpg',name:'井仔腳瓦盤鹽田',area:'北門區',tag:'SALT FIELD',alt:'井仔腳瓦盤鹽田與海岸風景',description:'看鹽田映著天空，也聽聽海風怎麼說。傍晚前後可以留意天色變化。',link:'追一場夕陽'},
 {file:'assets/3.jpg',name:'赤崁樓',area:'中西區',tag:'OLD TOWN',alt:'赤崁樓的紅磚建築',description:'走進舊城的時間裡，從紅磚與石碑讀一段台南故事。',link:'走進舊時光'},
 {file:'assets/4.jpg',name:'台南孔廟',area:'中西區',tag:'CULTURE',alt:'台南孔廟的庭院與建築',description:'在古木和紅牆之間散步，感受「全臺首學」的安靜氣息。',link:'在老樹下停留'}
];
const cards=[...document.querySelectorAll('.place-card')];
const status=document.querySelector('#photoStatus');
const lightbox=document.querySelector('#lightbox');
let activePhoto=0;
let lastPhotoButton=null;
function openPhoto(index,trigger){
 activePhoto=(index+places.length)%places.length;
 lastPhotoButton=trigger||document.activeElement;
 const place=places[activePhoto];
 lightbox.querySelector('img').src=place.file;
 lightbox.querySelector('img').alt=place.alt;
 lightbox.querySelector('.lightbox-label').textContent=`${String(activePhoto+1).padStart(2,'0')} / ${place.name}`;
 lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
 lightbox.querySelector('.lightbox-close').focus();
}
function closePhoto(){
 lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';
 if(lastPhotoButton)lastPhotoButton.focus();
}
function updateCard(card,place,index){
 const button=card.querySelector('.photo-button');
 button.dataset.photo=String(places.indexOf(place)+1);button.setAttribute('aria-label',`放大${place.name}照片`);
 const image=card.querySelector('img');image.src=place.file;image.alt=place.alt;
 card.querySelector('.card-meta span:first-child').textContent=`0${index+1} / ${place.tag}`;
 card.querySelector('.card-meta span:last-child').textContent=place.area;
 card.querySelector('h3').textContent=place.name;
 card.querySelector('p').textContent=place.description;
 card.querySelector('.card-link').innerHTML=`${place.link} <span>↗</span>`;
}
cards.forEach((card,index)=>card.querySelector('.photo-button').addEventListener('click',event=>openPhoto(Number(event.currentTarget.dataset.photo)-1,event.currentTarget)));
document.querySelector('#shuffleBtn').addEventListener('click',()=>{
 const order=[...places];
 for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
 order.forEach((place,index)=>updateCard(cards[index],place,index));
 status.textContent='景點照片和介紹已重新安排。';
});
lightbox.querySelector('.lightbox-close').addEventListener('click',closePhoto);
lightbox.querySelector('.lightbox-prev').addEventListener('click',()=>openPhoto(activePhoto-1,lastPhotoButton));
lightbox.querySelector('.lightbox-next').addEventListener('click',()=>openPhoto(activePhoto+1,lastPhotoButton));
lightbox.addEventListener('click',event=>{if(event.target===lightbox)closePhoto()});
document.addEventListener('keydown',event=>{
 if(!lightbox.classList.contains('open'))return;
 if(event.key==='Escape'){event.preventDefault();closePhoto()}
 if(event.key==='ArrowLeft')openPhoto(activePhoto-1,lastPhotoButton);
 if(event.key==='ArrowRight')openPhoto(activePhoto+1,lastPhotoButton);
 if(event.key==='Tab'){
  const focusable=[...lightbox.querySelectorAll('button')];const first=focusable[0],last=focusable[focusable.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
 }
});
document.querySelector('#planForm').addEventListener('submit',event=>{
 event.preventDefault();const place=document.querySelector('#placeSelect').value;
 document.querySelector('#formMessage').textContent=`散步目的地已選為「${place}」。出發前請再確認營業與交通資訊。`;
});
const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');
menuButton.addEventListener('click',()=>{const expanded=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('open',!expanded)});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));
const backTop=document.querySelector('#backTop');
window.addEventListener('scroll',()=>backTop.classList.toggle('visible',window.scrollY>480),{passive:true});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

