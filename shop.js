'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu={
 food:{title:'餐饮',example:'36',object:'菜品',sample:['巷口小馆','合肥三里街','砂锅鱼头','砂锅端上桌，汤还在咕嘟咕嘟冒泡'],
 question:'刚出锅和上桌有什么区别？拍顾客拿起筷子前能看见的那一刻。',opening:['我在店里，最喜欢听这一声。','两个人吃，点这一锅够吗？','别看菜单上那张图，看看上桌这份。'],
 middle:['今天我端一份@给你看。','来看@，旁边放个饭碗比一比。','这份@，镜头再近一点。'],
 end:['你来，想坐靠窗还是靠厨房？','几个人来？我帮你看看怎么点。','下次来，记得先看一眼刚上桌的。'],
 action:['老板从出餐口端出菜，抬头看镜头。','老板把餐碗放在菜旁，保留整盘。','从菜单移到老板手里的实物，框住盘沿。'],
 detail:'同一份菜从全景拍到近景，别换盘。',finish:'老板放稳餐具，回身指向座位。',tag:'探店',focus:'上桌的样子'},
 style:{title:'女装',example:'01',object:'上身效果',sample:['小满衣橱','南门街','蓝衬衫','只收一边衣角，另一边自然垂下来'],
 question:'只调整一个地方。前后用同一件衣服、同一人、同一机位。',opening:['这件衣服，我会先穿给你看两遍。','上身显得没腰？先别换小一码。','你看，我只动了这一个地方。'],
 middle:['先看这件@原本的样子。','试@，先看侧面这条线。','就拿这件@，我转个身。'],
 end:['这两种穿法，你更喜欢哪一种？','来试的时候，把常穿的裤子带上。','到店试试，走两步再照镜子。'],
 action:['店主穿着同一套衣服走至镜前，停住。','店主先站正，再转半圈给出侧面。','店主手指调整部位，暂时不要动衣服。'],
 detail:'手部特写接全身，保留腰线和鞋尖。',finish:'退回地面标记，转身，展示变化。',tag:'穿搭',focus:'上身前后'},
 photo:{title:'旅拍',example:'02',object:'拍摄现场',sample:['慢半拍照相馆','海边栈道','海边人像','先让她看海，叫她名字时按下快门'],
 question:'给一个能照做的动作口令，再拍下口令前后的表情。',opening:['我拍照时，最少说的两个字是看我。','一看镜头就紧张？先别笑。','这张照片，只等了一个回头。'],
 middle:['拍@，我会先放下相机。','拍@，先把视线挪开。','给你看@按快门之前的几秒。'],
 end:['要不要试试，我从侧面拍你？','收藏这句口令，下次换你拍朋友。','来这里，咱们换个角度再试一张。'],
 action:['摄影师边说边放下相机，用眼神示意。','摄影师示范放松肩膀和移开视线。','摄影师先展示获准使用的照片，再指机位。'],
 detail:'保持机位不变，连拍口令和人物反应。',finish:'摄影师转过相机，给对方看照片。',tag:'拍照技巧',focus:'按快门之前'},
 travel:{title:'箱包',example:'03',object:'箱体细节',sample:['在路上箱包','车站路','登机箱','把袜子卷起来，先填平两根拉杆之间的凹槽'],
 question:'拿一只真箱子演示一个收纳细节。容量和尺寸以实测为准。',opening:['我卖箱子，最爱先把箱子打开。','衣服总铺不平？先看看箱底。','这个地方空着，怪可惜的。'],
 middle:['今天就拿这只@试试。','把@摊开，先别急着塞衣服。','打开这只@，镜头往下走。'],
 end:['你出门最占地方的是什么？','下次打包，试试这个顺序。','到店带上常用的东西，亲手试装。'],
 action:['店主把箱子放平，顺手解开拉链。','店主移开衣服，指给镜头看不平的位置。','店主俯身示意箱底，镜头跟手走。'],
 detail:'俯拍箱子内部，展示放入前后，不跳切。',finish:'人物回到画面，铺平衣服，轻合箱盖。',tag:'旅行收纳',focus:'打开以后的细节'}
}
const fields=['store','area','product','fact'].map(id=>$('#'+id))
const byType=new URLSearchParams(location.search).get('type')
let type=Object.hasOwn(menu,byType)?byType:'food',mode=0,sample=true,edits=[{},{},{}],media=[null,null,null],rev=[0,0,0],toastTimer
const modes=all('.modes button')
const txt=(el,s)=>{el.textContent=s;return el}
const el=(tag,s)=>txt(document.createElement(tag),s)
function tell(s){clearTimeout(toastTimer);txt($('#message'),s);toastTimer=setTimeout(()=>txt($('#message'),''),3000)}
function press(btn,on){btn.setAttribute('aria-pressed',String(on))}
function values(){return fields.map(f=>f.value.trim().replace(/\s+/g,' '))}
// Pick the demonstration from the actual detail instead of assuming every dish comes in a pot.
function pitch(c,item,fact){
 const variant=prefix=>[prefix[mode],prefix[3+mode],prefix[6+mode]]
 const fallback=[c.opening[mode],c.middle[mode].replace('@',()=>item),c.end[mode]]
 if(type==='food'){
  if(/咕嘟|冒泡|滋滋|沸腾|滚烫/.test(fact))return variant([
   '我端这道菜，走路得快一点。','这道菜多热？你看桌上。','火关了，怎么还在开锅？',
   '就为了让你看见，'+item+'刚上桌这一刻。','看这份'+item+'，从厨房一路端过来。','镜头别切，跟着这份'+item+'走。',
   '下次来，等我端上桌再开拍。','你来吃，喜欢先喝汤还是先夹菜？','刚端上来别急着吃，小心烫。'])
  if(/(只|个|颗|枚|片|粒)/.test(fact)&&/[一二两三四五六七八九十百0-9]+(只|个|颗|枚|片|粒)/.test(fact))return variant([
   '我上菜前，要多做一道算术题。','这一份有多少？你跟我数。','先别动筷子，猜猜有几个？',
   '这份'+item+'，咱们从头数一遍。','这份'+item+'，镜头拉近点。','就看桌上这份'+item+'。',
   /葱/.test(fact)?'轮到你这碗，葱花加不加？':'换你来吃，这一份够吗？','你平时一个人吃，够不够？','刚才你猜对了吗？'])
  return variant(['在我店里，我想请你先看这一眼。','第一次点，先看看实物再决定。','同一道菜，菜单和上桌差多少？',
   '今天让你看看我家的'+item+'。','这份'+item+'，旁边放个勺子比一比。','菜单翻到'+item+'，再看桌上这份。',
   '换成你，第一口想怎么吃？','有忌口的话，点之前先问我。','你想看哪道菜？下回我端给你看。'])
 }
 if(type==='style'&&!/上衣|衬衫|腰|衣角|下摆/.test(item+fact))return [
  ['我选衣服有个习惯，先走两步。','站着好看，走起来呢？','试衣镜前，多看这一个细节。'][mode],
  '拿这件'+item+'，咱们看个侧面。',['你更在意版型，还是走动时的感觉？','来试的时候，记得也坐一下。','下次来，你自己试试看。'][mode]]
 if(type==='travel'&&!/行李箱|拉杆|登机箱|箱底/.test(item+fact))return [
  ['我挑包，会先把自己的东西拿出来。','看着能装，真放得下吗？','买之前，先把常带的东西装进去。'][mode],
  '今天用这款'+item+'试一遍。',c.end[mode]]
 return fallback
}
function plan(){
 const c=menu[type],[shop,area,product,fact]=values(),item=product||'【主打产品】'
 const [intro,body,close]=pitch(c,item,fact)
 const invite=area&&shop?'我在'+area+'的'+shop+'。':shop?'我在'+shop+'。':area?'我在'+area+'。':'【补充店名】'
 const line=fact?(fact+(/[.!?。！？…]$/.test(fact)?'':'。')):'【补充现场能看到的细节】'
 const rows=[
  ['出镜',0,intro,c.action[mode]],
  [c.object,2,body,type==='food'&&/数一遍|多少|猜猜/.test(intro+body)?'正上方一镜拍清整份，让顾客也能跟着数。':c.detail],
  ['看细节',2,line,'拍到这句台词里的细节，保留人物的手和动作。'],
  ['认路',1,invite,'从街口拍到门头，招牌和入口都要清楚。'],
  ['收尾',0,close,c.finish]]
 let total=0,used=[0,0,0]
 return rows.map(([name,slot,s,action],i)=>{
  const line=(edits[mode][i]??s).trim(),start=total,offset=used[slot]
  const len=Math.max(3,Math.ceil(Array.from(line.replace(/[^\p{L}\p{N}]/gu,'')).length/4.4))
  total+=len;used[slot]+=len
  return {name,slot,line,action,start,end:total,len,offset}
 })
}
function label(r){return r.start+'–'+r.end+' 秒'}
const span=rows=>rows.at(-1).end
function warnings(rows){
 const out=[]
 if(rows.some(r=>!r.line||r.line.includes('【')))out.push('请补齐台词里标出的信息。')
 if(rows.some(r=>/全网最|全国最|第一名|全城最|绝对|包治|百分百|100[%％]|零风险|保证效果|顶级|销量第一|必火/.test(r.line)))out.push('有绝对化表述，建议换成镜头能验证的事实。')
 if(rows.some(r=>/[\d一二三四五六七八九十]+([.。]\d+)?\s*(?:元|折|块钱|份|斤)|免费|赠送|[¥￥]/.test(r.line)))out.push('请核实价格、份量或活动条件。')
 if(rows.some(r=>r.len>6))out.push('有一句超过约 6 秒，试着拆短。')
 if(fields.some((f,i)=>f.value.trim()&&f.value.trim()===menu[type].sample[i])&&!sample)out.push('部分字段与示例相同，请核实。')
 return out
}
function check(rows){
 const notes=warnings(rows),missing=[],short=[]
 for(let i=0;i<3;i++){
  const m=media[i],name=slotNames()[i]
  if(!m)missing.push(name)
  else if(m.video){
   const need=Math.ceil(forPlayback(rows).filter(r=>r.slot===i).reduce((t,r)=>t+r.len,0))
   if(m.duration+.07<need)short.push(name+'建议拍足 '+need+' 秒')
  }else if(i===0)short.push('人物照只能预览构图，正式拍摄请录一段连续动作')
 }
 const box=$('#review');box.classList.toggle('warn',!!(notes.length||short.length))
 const status=missing.length?'待拍清单 · '+missing.join('、'):'三类素材已选，请核对人物、服饰与商品是否一致。'
 txt(box,[...notes,...short,status].join('　'))
 txt($('#duration'),'5 镜 · 约 '+span(rows)+' 秒')
 all('.take time').forEach((b,i)=>txt(b,label(rows[i])))
 txt($('#caption'),post(rows))
}
function post(rows){
 const [shop,area,product]=values(),tag=s=>s.replace(/[^\p{L}\p{N}]/gu,'')
 return rows[0].line+'\n'+[rows[1].line,rows[2].line,rows[4].line].join('')+'\n'+[area,shop].filter(Boolean).join(' · ')+'\n'+[area,menu[type].tag,product].map(tag).filter(Boolean).map(s=>'#'+s).join(' ')
}
function grow(a){a.style.height='auto';a.style.height=a.scrollHeight+3+'px'}
function draw(){
 const c=menu[type],rows=plan(),[name,area,item]=values()
 txt($('#kicker'),[sample?'示例提案':'我的提案',area,name].filter(Boolean).join('　·　'))
 txt($('#subject'),(item||'主打产品')+'，'+c.focus)
 txt($('#source'),sample?'虚构示例 · 可直接试播':'填写真实门店信息')
 $('.hint').classList.toggle('real',!sample);$('#mine').hidden=!sample
 modes.forEach((btn,i)=>press(btn,mode===i))
 all('#types button').forEach(b=>press(b,b.dataset.key===type))
 txt($('#ask'),c.question);$('#example').href='./cases.html?watch='+c.example
 txt($('#example'),'看'+c.title+'样片 ↗')
 const list=$('#script');list.replaceChildren()
 rows.forEach((r,i)=>{
  const div=document.createElement('div'),meta=document.createElement('aside'),body=document.createElement('div'),a=document.createElement('textarea')
  div.className='take';meta.append(el('b',r.name),el('time',label(r)))
  a.value=r.line;a.rows=1;a.maxLength=48;a.setAttribute('aria-label','第 '+(i+1)+' 镜台词')
  a.autocomplete='off'
  a.oninput=()=>{forgetVoice();edits[mode][i]=a.value;grow(a);check(plan())}
  body.append(a,el('p',r.action));div.append(meta,body);list.append(div);grow(a)
 })
 check(rows)
}
function fill(useDemo){
 sample=useDemo;edits=[{},{},{}]
 fields.forEach((f,i)=>{f.value=sample?menu[type].sample[i]:'';f.placeholder='例如'+menu[type].sample[i]})
 draw()
}
function hasEdits(){return edits.some(o=>Object.keys(o).length)}
function changed(){return hasEdits()||media.some(Boolean)||voice||(!sample&&values().some(Boolean))}
function confirmDiscard(){return !changed()||confirm('将清空当前资料和手改台词，继续吗？')}
function reset(demo){stop();dropMedia();mode=0;fill(demo);renderSlots()}
for(const [key,c] of Object.entries(menu)){
 const b=el('button',c.title);b.dataset.key=key
 b.onclick=()=>{if(type===key||!confirmDiscard())return;type=key;reset(sample)}
 $('#types').append(b)
}
$('#mine').onclick=()=>{if(!confirmDiscard())return;reset(false);fields[0].focus()}
$('#demo').onclick=()=>{if(confirmDiscard())reset(true)}
$('#clear').onclick=()=>{if(confirmDiscard()){reset(false);window.scrollTo(0,0);tell('资料和试播素材已清空')}}
fields.forEach((f,i)=>f.addEventListener('input',()=>{
 forgetVoice()
 if(sample){sample=false;edits=[{},{},{}];fields.forEach(g=>{if(g!==f)g.value=''})}
 // Keep custom lines that do not depend on the field that changed.
 for(const set of edits)delete set[[3,3,1,2][i]]
 draw()
}))
modes.forEach((b,i)=>b.onclick=()=>{if(mode!==i)forgetVoice();mode=i;draw()})
$('#restore').onclick=()=>{if(Object.keys(edits[mode]).length&&!confirm('要还原当前讲法的手改台词吗？'))return;forgetVoice();edits[mode]={};draw()}
window.addEventListener('resize',()=>all('.take textarea').forEach(grow))

function slotNames(){return ['人物出镜','门头',menu[type].object]}
let voice=null,audioRev=0
function forgetVoice(){
 audioRev++
 if(voice){voice.pause();URL.revokeObjectURL(voice.src);voice=null}
 $('#recording').value='';$('#removeAudio').hidden=true
 txt($('#audioState'),'选填 · 选一段 3 到 90 秒的录音')
 txt($('#play'),'▶　试播分镜')
}
$('#removeAudio').onclick=()=>{forgetVoice();check(plan())}
$('#recording').onchange=async e=>{
 const file=e.target.files[0]
 if(!file)return
 forgetVoice();check(plan())
 if(file.size>32*1024*1024||!(/^(audio\/|video\/mp4)/i.test(file.type)||file.name.split('.').at(-1).toLowerCase()==='m4a'))return tell('请选择 32 MB 以内的 M4A、MP3 或 WAV。')
 const v=audioRev,node=new Audio(),url=URL.createObjectURL(file)
 try{
  await new Promise((resolve,reject)=>{
   const timer=setTimeout(reject,8000)
   node.oncanplay=()=>{clearTimeout(timer);resolve()};node.onerror=()=>{clearTimeout(timer);reject()}
   node.preload='auto';node.src=url;node.load()
  })
  if(v!==audioRev){URL.revokeObjectURL(url);return}
  if(!Number.isFinite(node.duration)||node.duration<3||node.duration>90)throw Error()
  voice=node
  const long=Math.abs(span(plan())-node.duration)>span(plan())*.33
  txt($('#audioState'),node.duration.toFixed(1)+' 秒 · '+(long?'时长与脚本差距较大，请检查台词':'已按录音分配试播时长'))
  $('#removeAudio').hidden=false;txt($('#play'),'▶　带声试播');check(plan())
 }catch{URL.revokeObjectURL(url);if(v===audioRev)tell('无法播放，请换成 3 到 90 秒的 M4A、MP3 或 WAV。')}
}
function forPlayback(rows){
 if(!voice)return rows
 const ratio=voice.duration/span(rows)
 return rows.map(r=>({...r,start:r.start*ratio,end:r.end*ratio,len:r.len*ratio,offset:r.offset*ratio}))
}
function dropMedia(){
 forgetVoice()
 media.forEach((m,i)=>{rev[i]++;if(m)URL.revokeObjectURL(m.url)})
 media=[null,null,null]
 $('#visual').replaceChildren();$('#png').removeAttribute('src');$('#download').removeAttribute('href');$('#fallback').value=''
 txt($('#subtitle'),'');txt($('#credit'),'');$('#slots').replaceChildren()
}
function element(video){
 const a=document.createElement(video?'video':'img')
 if(video){a.playsInline=true;a.muted=true;a.preload='auto';a.disablePictureInPicture=true}
 else a.alt='实拍素材'
 return a
}
async function choose(file,i){
 if(!file)return
 if(!/^image\/(png|jpeg|webp|avif|heic|heif)$|^video\/(mp4|quicktime|webm)$/i.test(file.type))return tell('请选择 JPG、PNG、WebP 照片或常用 MP4 视频。')
 if(file.size>250*1024*1024)return tell('单份素材请控制在 250 MB 以内。')
 const version=++rev[i],video=file.type.startsWith('video/'),url=URL.createObjectURL(file),node=element(video)
 try{
  await new Promise((resolve,reject)=>{
   const timer=setTimeout(reject,10000)
   function done(fn){clearTimeout(timer);fn()}
   node.onerror=()=>done(reject)
   if(video)node.onloadeddata=()=>done(resolve);else node.onload=()=>done(resolve)
   node.src=url
  })
  if(video&&(!node.videoWidth||!Number.isFinite(node.duration)||node.duration<=0))throw Error('unplayable')
  if(version!==rev[i]){URL.revokeObjectURL(url);return}
  if(media[i])URL.revokeObjectURL(media[i].url)
  media[i]={url,video,duration:video?node.duration:null};renderSlots();check(plan())
 }catch(e){URL.revokeObjectURL(url);if(version===rev[i])tell('这个格式无法在当前浏览器预览，请换 JPG 或 H.264 MP4。')}
}
function renderSlots(){
 const group=$('#slots');group.replaceChildren()
 slotNames().forEach((s,i)=>{
  const block=document.createElement('div'),label=document.createElement('label'),input=document.createElement('input'),m=media[i]
  block.className='slot';input.type='file';input.accept='image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif,video/mp4,video/quicktime,video/webm'
  input.setAttribute('aria-label','选择'+s)
  input.onchange=()=>{const f=input.files?.[0];input.value='';choose(f,i)}
  if(m){const v=element(m.video);v.src=m.url;label.append(v);label.className='filled'}else label.append(el('em','＋'))
  label.append(el('span',s),input);block.append(label)
  if(m){const btn=el('button',(m.video?m.duration.toFixed(1)+' 秒':'照片')+' · 移除');btn.className='text'
   btn.onclick=()=>{rev[i]++;URL.revokeObjectURL(m.url);media[i]=null;renderSlots();check(plan())};block.append(btn)}
  group.append(block)
 })
}
const modal=$('#screen'),visual=$('#visual')
let timeline=[],index=-1,clock=0,origin=0,tick=0,running=false
function stop(){
 cancelAnimationFrame(tick);running=false
 voice?.pause()
 visual.querySelector('video')?.pause()
 txt($('#pause'),index>=0&&clock>=span(timeline)?'重播':'继续')
}
function showFrame(i){
 const r=timeline[i],m=media[r.slot],old=timeline[index],v=visual.querySelector('video')
 const keep=old&&old.slot===r.slot&&index+1===i&&Math.abs(clock-r.start)<.12&&v
 index=i
 txt($('#subtitle'),r.line||'此处待补台词')
 txt($('#credit'),[sample?'虚构示例':'',values()[1],values()[0]].filter(Boolean).join(' · '))
 if(!keep){
  v?.pause();visual.replaceChildren()
  if(m){
   const a=element(m.video);a.src=m.url;visual.append(a)
   if(m.video){
    const offset=Math.min(m.duration-.01,Math.max(0,clock-r.start+r.offset))
    a.currentTime=Math.max(0,offset)
    if(running)a.play().catch(()=>{})
   }
  }else visual.append(el('small','待补拍　/　'+slotNames()[r.slot]),el('b',r.name),el('span',r.action))
 }
}
function paint(){
 const total=span(timeline),ix=timeline.findIndex(r=>clock<r.end)
 if(ix!==index&&ix>=0)showFrame(ix)
 txt($('#time'),(voice?'录音试播':'静音分镜')+'　'+(index+1)+'/5　'+Math.floor(clock)+' / '+Math.round(total)+' s')
 $('progress').value=clock/total*100
 $('#prev').disabled=index===0;$('#next').disabled=index===timeline.length-1
}
function step(t){
 if(!running)return
 const duration=span(timeline);clock=voice?(voice.ended?duration:voice.currentTime):Math.max(0,Math.min((t-origin)/1000,duration));paint()
 if(clock>=duration)stop();else tick=requestAnimationFrame(step)
}
function resume(){
 if(clock>=span(timeline)){clock=0;index=-1}
 running=true;origin=performance.now()-clock*1000
 if(voice){
  const active=voice
  active.currentTime=clock
  active.play().catch(e=>{if(voice===active&&running&&e.name!=='AbortError'){stop();txt($('#time'),'录音未播放，请点继续')}})
 }
 paint();visual.querySelector('video')?.play().catch(()=>{});txt($('#pause'),'暂停');tick=requestAnimationFrame(step)
}
function jump(i){
 if(!timeline[i])return
 const play=running;stop();clock=timeline[i].start;index=-1;paint();if(play)resume();else txt($('#pause'),'继续')
}
$('#play').onclick=()=>{timeline=forPlayback(plan());index=-1;clock=0;modal.showModal();resume()}
$('#pause').onclick=()=>running?stop():resume()
$('#prev').onclick=()=>jump(index-1);$('#next').onclick=()=>jump(index+1)
modal.onclose=()=>{stop();visual.replaceChildren();index=-1;timeline=[]}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&modal.open)stop()})
all('dialog').forEach(d=>{d.querySelector('.x').onclick=()=>d.close();d.onclick=e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left)d.close()}})
function valid(rows){
 if(rows.some(r=>!r.line||r.line.includes('【'))||(!sample&&(!values()[0]||!values()[2]||!values()[3]))){
  tell('请补齐店名、主打产品、实拍细节和台词，再带走提案。');return false
 }
 return true
}
function heading(rows){const [name,area,item]=values();return (sample?'示例 · ':'')+[name,area,item].filter(Boolean).join(' / ')+'\n'+modes[mode].textContent+' · 约 '+span(rows)+' 秒'}
async function copy(s){
 try{await navigator.clipboard.writeText(s);tell('已复制')}
 catch{$('#fallback').value=s;$('#manual').showModal();$('#fallback').select()}
}
$('#copy').onclick=()=>{
 const r=plan()
 if(valid(r))copy([heading(r),...r.map(t=>[label(t)+'　'+t.name,'“'+t.line+'”',t.action].join('\n')),'发布文案\n'+post(r),warnings(r).join('\n')].filter(Boolean).join('\n\n'))
}
$('#copyPost').onclick=()=>{const rows=plan();if(valid(rows))copy((sample?'【虚构示例】\n':'')+post(rows))}
$('#save').onclick=()=>{
 const rows=plan();if(!valid(rows))return
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 if(!ctx)return tell('此设备不支持导出图片，可以复制脚本。')
 const width=1080,ink='#14362f',green='#006a55',mute='#506a60'
 const lines=[];let y=74
 function text(str,size,weight=500,color=ink){
  const font=weight+' '+size+'px "Yingji", "Microsoft YaHei", "PingFang SC",sans-serif'
  ctx.font=font
  for(const paragraph of str.split('\n')){
   let buffer=''
   function add(){lines.push({value:buffer,y,font,color});y+=Math.ceil(size*1.48);buffer=''}
   for(const ch of paragraph){if(ctx.measureText(buffer+ch).width>width-144)add();buffer+=ch}
   add()
  }
 }
 function rule(){y+=18;lines.push({y});y+=22}
 text('门店拍摄提案    /    '+menu[type].title+(sample?'    ·    虚构示例':''),32,660,green);y+=15
 text(heading(rows),43,700);rule()
 rows.forEach((t,i)=>{
  text('0'+(i+1)+'    '+label(t)+'　 /　'+t.name,29,650,green);y+=6
  text('“'+t.line+'”',38,650);text(t.action,29,500,mute);rule()
 })
 text('发布文案',31,670,green);y+=8;text(post(rows),32);y+=25
 text(warnings(rows).join(' ')||'核对门店信息、实物与出镜授权后再发布。',26,500,mute)
 y+=30;text('映己   /   门店提案',25,650,green)
 canvas.width=width;canvas.height=y+54;ctx.fillStyle='#f7f8f1';ctx.fillRect(0,0,width,y+54)
 ctx.textBaseline='top'
 for(const line of lines){
  if(!line.font){ctx.fillStyle='#cddfd6';ctx.fillRect(72,line.y,width-144,2);continue}
  ctx.font=line.font;ctx.fillStyle=line.color;ctx.fillText(line.value,72,line.y)
 }
 const url=canvas.toDataURL('image/png');$('#png').src=url;$('#download').href=url;$('#paper').showModal();$('#paper').scrollTop=0
}
window.addEventListener('pagehide',()=>{
 all('dialog[open]').forEach(d=>d.close())
 stop();dropMedia();mode=0;fill(false);renderSlots()
})
reset(true)
