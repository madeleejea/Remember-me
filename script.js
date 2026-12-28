// MNEME: 모든 음향은 Web Audio API로 실시간 합성합니다.
// 외부 음원 파일을 사용하지 않으며, 사용자가 사운드를 켜기 전에는 재생하지 않습니다.
const $ = (s) => document.querySelector(s);
const phrases = [
  {title:'당신은<br><em>정말로</em> 기억하는가.', sub:'기억은 과거를 보관하지 않는다.<br>그럴듯한 과거를 매번 다시 만든다.', pre:'AN EXPERIMENT IN REMEMBERING'},
  {title:'어쩌면 그 장면은<br><em>없었던</em> 일이다.', sub:'그러나 없었던 일을 그리워할 수는 없는가.', pre:'A FRAGMENT WITHOUT AN ORIGIN'},
  {title:'확신은 기억의<br><em>가장 아름다운 오류</em>다.', sub:'선명하다는 이유만으로 참이라고 부를 수 있을까.', pre:'CONFIDENCE IS NOT EVIDENCE'},
  {title:'당신의 과거는<br><em>누가 편집했는가.</em>', sub:'기억하는 자와 기억되는 자는 같은 사람인가.', pre:'THE EDITOR IS INSIDE THE MEMORY'},
  {title:'잊었다는 사실조차<br><em>기억해야</em> 한다.', sub:'부재를 인식하는 순간, 부재는 이미 흔적이 된다.', pre:'NOTHING DISAPPEARS COMPLETELY'}
];
const fragments = [
  ['어느 날, 당신은<br>분명히 <em>그곳에</em> 있었다.','그 장면을 떠올리는 순간, 장면은 이미 달라져 있다.'],
  ['창문 밖에는<br><em>비가 내렸던</em> 것 같다.','비가 왔는지, 울고 있었는지, 이제는 구별할 수 없다.'],
  ['그 사람은 당신에게<br>무언가를 <em>말했다.</em>','문장의 내용보다 목소리의 온도만 남아 있다.'],
  ['당신은 그날을<br><em>기다렸다고</em> 믿는다.','기다림은 사건이 지나간 뒤에 만들어진 이름일지도 모른다.'],
  ['그 장소에는<br><em>아무것도</em> 없었다.','그런데 왜 아직도 그곳을 지나칠 때 걸음이 느려지는가?'],
  ['당신은 분명<br><em>다른 선택</em>을 했다.','기억은 선택하지 않은 삶까지 경험처럼 꾸며낸다.']
];
const questions = ['방금 본 형상은 처음부터 그 모습이었을까?','당신은 움직임을 보았나, 움직임을 예상했나?','형태가 바뀌기 전의 모습을 정확히 떠올릴 수 있는가?','시선을 돌린 사이에도 대상은 계속 존재했을까?','당신이 본 것은 형상인가, 형상을 보는 자신의 습관인가?'];
const words = ['가까움','낯섦','잔상','확신','누락','되돌아옴','타인의 기억','빈자리','오래된 빛','처음 보는 것'];
const archiveLines = [
  '당신은 어릴 적 어느 여름을 기억한다.',
  '그러나 그 여름의 색은 누구에게서 빌려온 것인가.',
  '기록은 아직 완성되지 않았다.',
  '누군가 그날 당신이 웃었다고 말했다.',
  '당신은 그 말을 듣고 웃었던 장면을 떠올렸다.',
  '그 기억에는 원본이 존재하지 않을 수도 있다.',
  '기억의 순서는 사건의 순서와 일치하지 않는다.',
  '당신이 잊은 것은 정말로 사라졌을까?',
  '기록자: 확인할 수 없음.',
  '이 문장은 이전 버전과 다르게 저장되었다.'
];
let alterations = 0, formNo = 1, drift = 0;
let audio = null, audioOn = false, master = null, oscillators = [], lfos = [];
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
const shuffle = arr => [...arr].sort(()=>Math.random()-.5);

function mutateMain(){
  const p = pick(phrases);
  $('#mainTitle').innerHTML = p.title;
  $('#subline').innerHTML = p.sub;
  $('#pretitle').textContent = p.pre;
  $('#ghostTitle').textContent = p.title.replace(/<[^>]*>/g,'').replace(/\n/g,' ');
  drift += Math.random()*.17;
  $('#driftLabel').textContent = `DRIFT ${drift.toFixed(2)}`;
}
function alterFragment(){
  const f=pick(fragments);
  $('#fragmentText').style.opacity='0';
  $('#fragmentText').style.filter='blur(8px)';
  setTimeout(()=>{
    $('#fragmentText').innerHTML=f[0];
    $('#fragmentFoot').textContent=f[1];
    $('#fragmentText').style.opacity='1';
    $('#fragmentText').style.filter='blur(0)';
  },420);
  alterations++;
  $('#fragmentNumber').textContent=String(1+Math.floor(Math.random()*999)).padStart(3,'0');
  $('#alterCount').textContent=`ALTERATIONS: ${alterations}`;
  $('#fragmentLabel').textContent=pick(['A MEMORY YOU DID NOT ASK FOR','SOURCE: UNKNOWN','RECOLLECTION / VERSION '+(alterations+1),'THIS MAY NOT HAVE HAPPENED']);
}
function shiftForm(){
  formNo++;
  const shapes=document.querySelectorAll('.shape');
  shapes.forEach((s,i)=>{
    s.style.transform=`translate(${Math.random()*100-50}px,${Math.random()*100-50}px) rotate(${Math.random()*360}deg) scale(${.65+Math.random()*.9})`;
    s.style.borderRadius=`${20+Math.random()*70}% ${20+Math.random()*70}% ${20+Math.random()*70}% ${20+Math.random()*70}%`;
    s.style.opacity=.25+Math.random()*.7;
  });
  $('#stageWord').textContent=pick(words);
  $('#stageCount').textContent=`FORM ${String(formNo).padStart(2,'0')} / ∞`;
  $('#perceptionQuestion').textContent=pick(questions);
}
function refreshArchive(){
  const list=$('#archiveList');
  list.innerHTML='';
  const chosen=shuffle(archiveLines).slice(0,3+Math.floor(Math.random()*3));
  chosen.forEach((line,i)=>{
    const p=document.createElement('p');p.textContent=line;
    p.style.animationDelay=`${i*.16}s`;
    if(Math.random()<.22)p.style.opacity='.35';
    list.appendChild(p);
  });
  $('#archiveStatus').textContent=`${chosen.length} FRAGMENTS FOUND`;
  $('#archiveTime').textContent=new Date().toLocaleTimeString('ko-KR',{hour12:false});
}
function updateClock(){
  const d=new Date();
  $('#dateStamp').textContent=`RECORD ${d.toLocaleTimeString('ko-KR',{hour12:false})}`;
  if(Math.random()<.32) $('#ghostTitle').style.left=`${48+Math.random()*4}%`;
}
setInterval(updateClock,1000);
setInterval(()=>{if(Math.random()<.48)mutateMain();if(Math.random()<.6)shiftForm();},7200);
setInterval(()=>{if(Math.random()<.55)alterFragment();},11000);
setInterval(()=>{if(Math.random()<.45)refreshArchive();},16000);
$('#beginButton').addEventListener('click',()=>{alterFragment();shiftForm();document.querySelector('.fracture').scrollIntoView({behavior:'smooth'});});
$('#alterButton').addEventListener('click',alterFragment);
$('#answerButton').addEventListener('click',()=>{shiftForm();$('#perceptionQuestion').textContent=pick(['의심은 관찰을 바꾸고, 관찰은 기억을 바꾼다.','확신하지 않는다는 사실도 하나의 판단이다.','대답은 기록되었지만 검증되지는 않았다.']);});
$('#perceptionStage').addEventListener('pointermove',e=>{
  const r=e.currentTarget.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
  e.currentTarget.querySelectorAll('.shape').forEach((s,i)=>s.style.translate=`${x*(i+1)*18}px ${y*(i+1)*18}px`);
});
$('#perceptionStage').addEventListener('click',shiftForm);
$('#recoverButton').addEventListener('click',refreshArchive);
$('#memoryInput').addEventListener('input',()=>$('#inputCount').textContent=`${$('#memoryInput').value.length} / 220`);
$('#saveButton').addEventListener('click',()=>{
  const value=$('#memoryInput').value.trim();
  if(!value){$('#saveResult').textContent='기록할 문장이 아직 없다.';return;}
  try{
    const old=JSON.parse(localStorage.getItem('mneme-fragments')||'[]');
    old.push({text:value,at:new Date().toISOString()});
    localStorage.setItem('mneme-fragments',JSON.stringify(old.slice(-30)));
    $('#saveResult').textContent='이 기기에 임시 보관되었다. 보관은 진실을 보증하지 않는다.';
    $('#memoryInput').value='';$('#inputCount').textContent='0 / 220';
  }catch{$('#saveResult').textContent='저장할 수 없다. 이 문장을 직접 복사해 두어라.';}
});
$('#eraseButton').addEventListener('click',()=>{
  localStorage.removeItem('mneme-fragments');
  $('#saveResult').textContent='이 사이트가 이 기기에 남긴 기록을 삭제했다.';
});

// Dreamlike ambient sound synthesis: layered sine tones, slow beating, filtered noise and gentle reverb-like delay.
function startSound(){
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx)return;
  audio=audio||new Ctx();
  audio.resume();
  if(audioOn)return;
  audioOn=true;
  master=audio.createGain();master.gain.value=0;master.connect(audio.destination);
  master.gain.setTargetAtTime(.22,audio.currentTime,2.5);
  const delay=audio.createDelay(5);delay.delayTime.value=2.8;
  const feedback=audio.createGain();feedback.gain.value=.24;
  const wet=audio.createGain();wet.gain.value=.24;
  delay.connect(feedback);feedback.connect(delay);delay.connect(wet);wet.connect(master);
  const filter=audio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=850;filter.Q.value=.4;filter.connect(master);filter.connect(delay);
  [110,164.81,220,329.63].forEach((freq,i)=>{
    const osc=audio.createOscillator(),gain=audio.createGain(),pan=audio.createStereoPanner();
    osc.type='sine';osc.frequency.value=freq*(i%2?1.002:.998);
    gain.gain.value=[.14,.07,.045,.025][i];
    pan.pan.value=(i-1.5)*.38;
    osc.connect(gain);gain.connect(pan);pan.connect(filter);osc.start();
    oscillators.push({osc,gain});
    const lfo=audio.createOscillator(),lg=audio.createGain();lfo.frequency.value=.025+i*.012;lg.gain.value=.7+i*.35;lfo.connect(lg);lg.connect(osc.detune);lfo.start();lfos.push(lfo);
  });
  // Very quiet, slowly filtered noise creates an airy texture.
  const buffer=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate);
  const data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.16;
  const noise=audio.createBufferSource();noise.buffer=buffer;noise.loop=true;
  const nf=audio.createBiquadFilter();nf.type='lowpass';nf.frequency.value=320;
  const ng=audio.createGain();ng.gain.value=.018;noise.connect(nf);nf.connect(ng);ng.connect(filter);noise.start();
  oscillators.push({osc:noise,gain:ng});
  $('#soundButton').setAttribute('aria-pressed','true');$('#soundText').textContent='SOUND: ON';
}
function stopSound(){
  if(!audio||!audioOn)return;
  audioOn=false;master.gain.setTargetAtTime(0,audio.currentTime,.8);
  setTimeout(()=>{if(!audioOn){oscillators.forEach(o=>{try{o.osc.stop()}catch{}});lfos.forEach(o=>{try{o.stop()}catch{}});oscillators=[];lfos=[];master?.disconnect();}},3500);
  $('#soundButton').setAttribute('aria-pressed','false');$('#soundText').textContent='SOUND: OFF';
}
$('#soundButton').addEventListener('click',()=>audioOn?stopSound():startSound());
refreshArchive();updateClock();