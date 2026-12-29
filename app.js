var $=function(i){return document.getElementById(i)};
var LO={
601:['பொருட்கள், உயிரினங்களை இனங்காணுதல்','Identifies materials and organisms'],
602:['பொருட்கள், உயிரினங்களை வேறுபடுத்துதல்','Differentiates materials and organisms'],
603:['பொருட்கள், உயிரினங்களை வகைப்படுத்துதல்','Classifies materials and organisms'],
605:['காரண-காரியத்துடன் அறிவியல் நிகழ்வுகளைத் தொடர்புபடுத்துதல்','Relates processes with cause and effect'],
606:['அறிவியல் நிகழ்வுகளை விளக்குதல்','Explains scientific processes'],
610:['அறிவியல் கருத்துகளை அன்றாட வாழ்வில் பயன்படுத்துதல்','Applies science concepts in daily life'],
611:['சுற்றுச்சூழல் பாதுகாப்பு குறித்த விழிப்புணர்வைப் பரப்புதல்','Spreads awareness on protecting the environment'],
613:['அறிவியல் விழுமங்களை வெளிப்படுத்துதல்','Exhibits values: honesty, cooperation, respect for life'],
701:['பொருட்கள், உயிரினங்களை இனங்காணுதல்','Identifies materials and organisms'],
702:['பொருட்கள், உயிரினங்களை வேறுபடுத்துதல்','Differentiates materials and organisms'],
703:['பொருட்கள், உயிரினங்களை வகைப்படுத்துதல்','Classifies materials and organisms'],
705:['காரண-காரியத்துடன் அறிவியல் நிகழ்வுகளைத் தொடர்புபடுத்துதல்','Relates processes with cause and effect'],
706:['அறிவியல் நிகழ்வுகளை விளக்குதல்','Explains scientific processes'],
708:['படுகோணம், மீள்கோணங்களை அளவிடுதல்','Measures angles of incidence and reflection'],
709:['அறிவியல் படம் வரைந்து பாகம் குறித்தல்','Draws labelled scientific diagrams'],
712:['அறிவியல் கண்டுபிடிப்புகளைப் போற்றிக் கலந்துரையாடுதல்','Appreciates and discusses scientific discoveries'],
713:['அறிவியல் கருத்துகளை அன்றாட வாழ்வில் பயன்படுத்துதல்','Applies science concepts in daily life'],
714:['சுற்றுச்சூழல், இயற்கை வள மேலாண்மை விழிப்புணர்வு பரப்புதல்','Spreads awareness on environment and resources'],
715:['சூழலுக்கு உகந்த வளங்களால் மாதிரி வடிவமைத்தல்','Designs models with eco-friendly resources'],
716:['அறிவியல் விழுமங்களை வெளிப்படுத்துதல்','Exhibits values: honesty, cooperation, respect for life']};
var X={diff:['பொருட்கள், உயிரினங்களை வேறுபடுத்துதல்','Differentiates materials and organisms'],cls:['பொருட்கள், உயிரினங்களை வகைப்படுத்துதல்','Classifies materials and organisms'],inq:['அறிவியல் ஆய்வு மூலம் விடைகளைக் கண்டறிதல்','Finds answers through scientific inquiry'],plan:['அறிவியல் ஆய்வுகளைத் திட்டமிட்டு மேற்கொள்ளுதல்','Plans and conducts investigations'],cau:['காரண-காரியத்துடன் அறிவியல் நிகழ்வுகளைத் தொடர்புபடுத்துதல்','Relates processes with cause and effect'],exp:['அறிவியல் நிகழ்வுகளை விளக்குதல்','Explains scientific processes'],map:['கருத்துப்படம், விளக்கப்படம் வரைதல்','Draws concept maps and flow charts'],cal:['தரவுகளைப் பயன்படுத்திக் கணக்கிடுதல்','Calculates using given data'],unit:['அலகு, குறியீடு, சமன்பாடு, அறிவியல் மரபுகளைப் பயன்படுத்துதல்','Uses units, symbols, equations and conventions'],eq:['வேதி வினைகளுக்குச் சொல் சமன்பாடு எழுதுதல்','Writes word equations for reactions'],ang:['படுகோணம், மீள்கோணங்களை அளவிடுதல்','Measures angles of incidence and reflection'],slide:['நுண்ணுயிரி, செல் நழுவம் தயாரித்துப் பண்புகளை விளக்குதல்','Prepares slides of microbes and cells'],draw:['அறிவியல் படம் வரைந்து பாகம் குறித்தல்','Draws labelled scientific diagrams'],graph:['வரைபடம், தரவுகளைப் பகுப்பாய்வு செய்தல்','Analyses graphs and data'],lab:['ஆய்வகச் சாதனங்களால் முறையாக அளவிடுதல்','Uses apparatus properly and measures'],hyp:['அறிவியல் அறிவை அனுமானச் சூழலில் பயன்படுத்துதல்','Applies knowledge to hypothetical situations'],prob:['அறிவியல் கருத்துகளால் அன்றாடச் சிக்கல்களுக்குத் தீர்வு காணல்','Solves daily life problems using science'],der:['சூத்திரங்கள், விதிகள், சமன்பாடுகளை வருவித்தல்','Derives formulae, laws and equations'],con:['அறிவியல் அடிப்படையில் முடிவுகளைப் பெறுதல்','Draws conclusions scientifically'],disc:['அறிவியல் கண்டுபிடிப்புகளை விவரித்தல்','Describes scientific discoveries'],know:['அறிவியல் கண்டுபிடிப்புகளை அறிய முனைதல்','Takes initiative to learn about discoveries'],mod:['எளிய பொருள்களால் மாதிரி செய்து செயல்பாட்டை விளக்குதல்','Makes models and explains how they work'],app:['அறிவியல் கண்டுபிடிப்புகளைப் போற்றிக் கலந்துரையாடுதல்','Appreciates and discusses discoveries'],day:['அறிவியல் கருத்துகளை அன்றாட வாழ்வில் பயன்படுத்துதல்','Applies science concepts in daily life'],env:['சுற்றுச்சூழல், இயற்கை வள மேலாண்மை விழிப்புணர்வு பரப்புதல்','Spreads awareness on environment and resources'],eco:['சூழலுக்கு உகந்த வளங்களால் மாதிரி வடிவமைத்தல்','Designs eco-friendly models'],val:['அறிவியல் விழுமங்களை வெளிப்படுத்துதல்','Exhibits values: honesty, cooperation, respect for life'],com:['சோதனை முடிவுகளைத் திறனுடன் எடுத்துக்கூறுதல்','Communicates findings effectively'],cons:['சூழல் பாதுகாப்பு முயற்சி; உயிர்-உயிரற்ற காரணிகளின் சார்பை அறிதல்','Takes up conservation; understands interdependence']};
function seq(st,str){str.split(' ').forEach(function(k,i){LO[st+i]=X[k]})}
seq(801,'diff cls inq cau exp eq ang slide draw mod day app env eco val');
seq(901,'diff cls plan cau exp cal draw graph eq lab hyp prob der con disc mod val com cons');
seq(1001,'diff cls plan cau exp map graph cal unit lab hyp prob der con know eco val com cons');
var MO={8:[6,7,8,9,10,11,1,2,6,7,8,10,11,12,1,6,7,8,10,11,1,2,2],9:[6,7,8,10,11,12,1,2,3,6,7,8,10,11,1,2,6,7,8,10,11,11,1,2,9],10:[6,7,8,9,10,11,6,7,8,10,11,6,6,7,7,8,8,9,10,10,11,11,12]};
var MN={t:['ஜனவரி','பிப்ரவரி','மார்ச்','ஏப்ரல்','மே','ஜூன்','ஜூலை','ஆகஸ்ட்','செப்டம்பர்','அக்டோபர்','நவம்பர்','டிசம்பர்'],e:['January','February','March','April','May','June','July','August','September','October','November','December']};
// senior units give core fields only; the rest follow a common pattern
function full(u,m){if(u.pk)return u;u.intro=u.in;var a=u.act.split('~'),s=u.s,k=u.key.split('~');
if(m=='t'){u.pk=u.t+' தொடர்பாக முந்தைய வகுப்புகளில் கற்றவை எவை?~அன்றாட வாழ்வில் இதனை எங்கே காண்கிறீர்கள்?';u.tea=a[0]+'~'+s+' ஆகியவற்றை விளக்கப்படத்துடன் விளக்குதல்~வினா-விடை மூலம் புரிதலைச் சரிபார்த்தல்';u.stu=a[1]+'~முக்கியக் கருத்துகளைக் குறிப்பெடுத்தல்';u.grp='குழுவாக மனவரைபடம் தயாரித்து வகுப்பில் விளக்குதல்~'+a[1].replace(/$/,' - குழுவில் ஒப்பிட்டுக் கலந்துரையாடல்');u.con=k[0]+'~'+k[1]+'~வாய்மொழி வினாக்கள் மூலம் தொகுத்தல்';u.rem='முக்கியச் சொற்களைப் பட அட்டைகள் மூலம் மீண்டும் கற்பித்தல்~சக மாணவர் உதவியுடன் '+u.t+' பாடப் பயிற்சி';u.hw='பாடநூல் பயிற்சி வினாக்களை எழுதுதல்~'+u.t+' குறித்து ஒரு படம் அல்லது அட்டவணை தயாரித்தல்'}
else{u.pk='What did you learn earlier about '+u.t+'?~Where do you meet this in daily life?';u.tea=a[0]+'~Explains '+s+' using a chart~Checks understanding by questioning';u.stu=a[1]+'~Notes down the key concepts';u.grp='Prepare a mind map in groups and present it~Compare and discuss the results of the activity';u.con=k[0]+'~'+k[1]+'~Sum up through oral questions';u.rem='Reteach key terms with picture cards~Peer-supported practice on '+u.t;u.hw='Answer the textbook exercise questions~Make a diagram or table on '+u.t}
return u}
function parse(k){var o=[];D[k].split(/\n@\d+\n/).slice(1).forEach(function(b){var u={};b.trim().split('\n').forEach(function(l){var i=l.indexOf('|');u[l.slice(0,i)]=l.slice(i+1)});o.push(full(u,k.slice(-1)))});return o}
var ART={6:[['🧲','🧭','📎','🔩','🚄'],['💧','🌧️','☀️','🌊','🚰'],['🧼','🧪','🌾','🏗️','⚗️'],['🌍','🌳','🐸','♻️','🦋'],['🌱','🌾','🌿','🐝','🌻'],['💻','⌨️','🖱️','💾','🖨️']],
7:[['💡','🔦','🪞','🌈','🕯️'],['🌌','🪐','🌙','🛰️','🚀'],['🧵','🧶','🥤','♻️','🔗'],['💊','🕯️','🔥','🧯','🩺'],['🐄','🐑','🐛','🐝','🥛'],['🖥️','📝','📊','🎨','📽️']]};
function lines(x,t,w){var o=[],l='';t.split(' ').forEach(function(s){var n=l?l+' '+s:s;if(l&&x.measureText(n).width>w){o.push(l);l=s}else l=n});o.push(l);return o}
function box(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function cv(w,h){var c=document.createElement('canvas');c.width=w*2;c.height=h*2;var x=c.getContext('2d');x.scale(2,2);x.textAlign='center';x.textBaseline='middle';return [c,x]}
function banner(icons,title){var a=cv(720,150),c=a[0],x=a[1];var g=x.createLinearGradient(0,0,0,150);g.addColorStop(0,'#8fd3ff');g.addColorStop(1,'#fff3c4');box(x,0,0,720,150,18);x.fillStyle=g;x.fill();x.save();x.clip();
x.fillStyle='#ffd93b';x.beginPath();x.arc(680,28,34,0,7);x.fill();
[['#8ddf7a',170,180,190],['#5cc46a',520,195,230],['#8ddf7a',690,180,130]].forEach(function(h){x.fillStyle=h[0];x.beginPath();x.arc(h[1],h[2]+40,h[3]*.62,0,7);x.fill()});x.restore();
var col=['#ff6b6b','#7b2ff7','#ff9f1c','#00b4a6','#e6317e'];icons.forEach(function(e,i){var p=90+i*135,q=i%2?54:64;x.fillStyle='#fff';x.strokeStyle=col[i];x.lineWidth=5;x.beginPath();x.arc(p,q,39,0,7);x.fill();x.stroke();x.fillStyle='#000';x.font='42px sans-serif';x.fillText(e,p,q+3)});
x.font="800 20px 'Noto Sans Tamil',sans-serif";var w=Math.min(690,x.measureText(title).width+50);box(x,360-w/2,110,w,32,16);x.fillStyle='#3b1c8c';x.fill();x.fillStyle='#fff';x.fillText(title,360,127,660);return c}
function mindmap(s){var p=s.split('~'),centre=p.shift(),n=p.length,a=cv(720,310),c=a[0],x=a[1];var col=['#e6317e','#0a8f5b','#ff8a00','#1f6fe5','#7b2ff7','#00a3a3'];
var pos=[[125,52],[595,52],[125,155],[595,155],[125,258],[595,258]];if(n==5)pos[4]=[360,262];
p.forEach(function(t,i){var q=pos[i];x.strokeStyle=col[i];x.lineWidth=5;x.beginPath();x.moveTo(360,155);x.quadraticCurveTo((360+q[0])/2,q[1],q[0],q[1]);x.stroke()});
p.forEach(function(t,i){var q=pos[i],w=n==5&&i==4?330:230;box(x,q[0]-w/2,q[1]-43,w,86,18);x.fillStyle='#fff';x.fill();x.strokeStyle=col[i];x.lineWidth=4;x.stroke();
var j=t.indexOf(': '),h=j<0?t:t.slice(0,j),r=j<0?'':t.slice(j+2);x.font="800 20px 'Noto Sans Tamil',sans-serif";var H=lines(x,h,w-18);var f=18,R=[];do{x.font="600 "+f+"px 'Noto Sans Tamil',sans-serif";R=r?lines(x,r,w-18):[];f--}while((H.length*24+R.length*(f+6))>80&&f>9);f++;
var y=q[1]-(H.length*24+R.length*(f+5))/2+10;x.font="800 20px 'Noto Sans Tamil',sans-serif";x.fillStyle=col[i];H.forEach(function(l){x.fillText(l,q[0],y,w-14);y+=24});x.font="600 "+f+"px 'Noto Sans Tamil',sans-serif";x.fillStyle='#222';R.forEach(function(l){x.fillText(l,q[0],y,w-14);y+=f+5})});
x.fillStyle='#3b1c8c';x.beginPath();x.ellipse(360,155,92,50,0,0,7);x.fill();x.strokeStyle='#ffd93b';x.lineWidth=5;x.stroke();x.fillStyle='#fff';x.font="800 18px 'Noto Sans Tamil',sans-serif";var C=lines(x,centre,160);C.forEach(function(l,i){x.fillText(l,360,155+(i-(C.length-1)/2)*24,170)});return c}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function ul(s){return '<ul>'+s.split('~').map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul>'}
var CL=[['#e6317e','#fff0f6'],['#0a8f5b','#effcf5'],['#c96a00','#fff7e8'],['#1f6fe5','#eef5ff'],['#7b2ff7','#f5efff'],['#00808a','#ebfbfc']];
function S(n,title,body){var c=CL[n%6];return '<div class="sec" style="--s:'+c[0]+';--b:'+c[1]+'"><h3>'+title+'</h3>'+body+'</div>'}
var T={t:{head:'பாடக்குறிப்பு - அறிவியல்',p:['பகுதி 1: அடிப்படை விவரங்கள்','பகுதி 2: பாடத் திட்டமிடல்','பகுதி 3: வகுப்பறைச் செயல்பாடுகள்','பகுதி 4: மதிப்பீடும் தொடர் செயலும்','பகுதி 5: ஆசிரியர் குறிப்பு'],
d:['தேதி','வகுப்பு','பாடம்','அலகு','பாடத்தலைப்பு','துணைத் தலைப்பு','ஆசிரியர்','பருவம்'],sub:'அறிவியல்',term:'மூன்றாம் பருவம்',
h:['1. கற்றல் நோக்கங்கள் / விளைவுகள்','2. முன்னறிவு','3. கற்றல் கற்பித்தல் துணைக்கருவிகள்','4. முக்கியக் கருத்துகள்','5. அறிமுகம் / ஆர்வமூட்டல்','6. மனவரைபடம் / கருத்து வரைபடம்','7. கற்றல் கற்பித்தல் செயல்பாடுகள்','8. தொகுத்தல் / வலுவூட்டல்','9. வாழ்வியல் பயன்பாடு','10. மதிப்பீடு','11. குறைதீர் கற்பித்தல்','12. தொடர் பணி / ஒப்படைப்பு','13. ஆசிரியரின் சுயமதிப்பீடு / குறிப்புகள்'],
lo:'கற்றல் விளைவு எண்',tea:'ஆசிரியர் செயல்பாடு',stu:'மாணவர் செயல்பாடு',grp:'குழுச் செயல்பாடு',mcq:'சரியான விடை தேர்க',sa:'குறுவினா',la:'நெடுவினா',ref:'நோக்கம் நிறைவேறியதா:  ☐ ஆம்  ☐ பகுதி  ☐ இல்லை     மாணவர் பங்கேற்பு:  ☐ நன்று  ☐ சுமார்',next:'அடுத்த வகுப்பிற்கான மாற்றங்கள்:',s1:'ஆசிரியர் கையொப்பம்',s2:'தலைமையாசிரியர் கையொப்பம்'},
e:{head:'Notes of Lesson - Science',p:['Part 1: Basic Details','Part 2: Lesson Planning','Part 3: Classroom Activities','Part 4: Assessment and Follow-Up','Part 5: Teacher\'s Note'],
d:['Date','Class','Subject','Unit','Lesson Title','Sub-Topic','Teacher','Term'],sub:'Science',term:'Term 3',
h:['1. Learning Objectives / Outcomes','2. Prior Knowledge','3. Teaching Learning Materials (TLM)','4. Key Concepts','5. Introduction / Motivation','6. Mind Map / Concept Map','7. Teaching-Learning Activities','8. Consolidation / Reinforcement','9. Life Application','10. Evaluation','11. Remedial Teaching','12. Follow-Up Work / Assignment','13. Teacher\'s Reflection / Remarks'],
lo:'Learning Outcome No.',tea:'Teacher Activities',stu:'Student Activities',grp:'Group Activities',mcq:'Choose the correct answer',sa:'Short answer',la:'Descriptive',ref:'Goals met:  ☐ Yes  ☐ Partly  ☐ No     Participation:  ☐ Good  ☐ Fair',next:'Adjustments for the next class:',s1:'Signature of Teacher',s2:'Signature of Headmaster'}};
function fill(){var u=parse($('cls').value+$('med').value),v=$('unit').value;$('unit').innerHTML=u.map(function(x,i){return '<option value="'+i+'">'+(i+1)+'. '+esc(x.t)+'</option>'}).join('');$('unit').value=v||0}
function page(c,d,icons,html){var p=document.createElement('div');p.className='page';p.style.setProperty('--c',c);p.style.setProperty('--d',d);
p.innerHTML=['left:6px;top:6px','right:6px;top:6px','left:6px;bottom:6px','right:6px;bottom:6px'].map(function(s,i){return '<span class="cn" style="'+s+'">'+icons[i]+'</span>'}).join('')+'<div class="in" contenteditable="true"><div>'+html+'</div></div><div class="by">CREATED BY S.NAGOOR GANI</div>';$('pages').appendChild(p);return p}
function fit(p){var i=p.querySelector('.in'),b=i.firstChild,lo=8,hi=17;for(var k=0;k<9;k++){var m=(lo+hi)/2;i.style.fontSize=m+'px';if(b.offsetHeight<=i.clientHeight-6)lo=m;else hi=m}i.style.fontSize=lo+'px'}
function build(){var cl=$('cls').value,m=$('med').value,n=+$('unit').value,u=parse(cl+m)[n],L=T[m];
var dt=$('date').value?$('date').value.split('-').reverse().join('-'):'___ / ___ / 2027';
var lo=u.lo.split(',').map(function(c){return '<div><span class="lo">LO '+c+'</span> – '+LO[c][m=='t'?0:1]+'</div>'}).join('');
var vals=[dt,cl+' - '+esc($('secn').value),L.sub,n+1,esc(u.t),esc(u.s),esc($('name').value),cl<8?L.term:MN[m][MO[cl][n]-1]];if(cl>7)L=Object.assign({},L,{d:L.d.slice(0,7).concat(m=='t'?'மாதம்':'Month')});
var icons=u.ic?u.ic.split(' '):ART[cl][n];
function r(a,b){return '<tr><td>'+L.d[a]+'</td><td>'+vals[a]+'</td><td>'+L.d[b]+'</td><td>'+vals[b]+'</td></tr>'}
function P(i){return '<div class="part">'+L.p[i]+'</div>'}
$('form').style.display='none';$('bar').style.display='flex';$('pages').innerHTML='';
var p1=page('#7b2ff7','#ff8a00',['🌸','🌼','🌻','🌺'],'<div class="top">📘 '+L.head+'</div>'+($('school').value?'<div style="text-align:center;font-weight:800">'+esc($('school').value)+'</div>':'')+'<div id="ban"></div>'+P(0)+'<table>'+r(0,1)+r(2,7)+r(3,4)+'<tr><td>'+L.d[5]+'</td><td colspan="3">'+vals[5]+'</td></tr><tr><td>'+L.d[6]+'</td><td colspan="3">'+vals[6]+'</td></tr></table>'+P(1)+S(0,'🎯 '+L.h[0],ul(u.obj)+'<div class="sub">'+L.lo+':</div>'+lo)+S(1,'🧠 '+L.h[1],ul(u.pk))+S(2,'🧰 '+L.h[2],ul(u.tlm))+S(3,'🔑 '+L.h[3],ul(u.key)));
p1.querySelector('#ban').appendChild(banner(icons,u.t));
var p2=page('#0a8f5b','#e6317e',['🦋','🐝','🌿','🍀'],P(2)+S(4,'💡 '+L.h[4],ul(u.intro))+S(5,'🗺️ '+L.h[5],'<div id="map"></div>')+S(0,'👩‍🏫 '+L.h[6],'<div class="sub">'+L.tea+'</div>'+ul(u.tea)+'<div class="sub">'+L.stu+'</div>'+ul(u.stu)+'<div class="sub">'+L.grp+'</div>'+ul(u.grp))+S(1,'🔁 '+L.h[7],ul(u.con))+S(2,'🌏 '+L.h[8],ul(u.life)));
p2.querySelector('#map').appendChild(mindmap(u.map));
var p3=page('#e6317e','#1f6fe5',['⭐','🎈','🎨','🏆'],P(3)+S(3,'📝 '+L.h[9],'<div class="sub">'+L.mcq+'</div>'+ul(u.mcq)+'<div class="sub">'+L.sa+'</div>'+ul(u.sa)+'<div class="sub">'+L.la+'</div>'+ul(u.la))+S(4,'🤝 '+L.h[10],ul(u.rem))+S(5,'🏠 '+L.h[11],ul(u.hw))+P(4)+S(0,'✍️ '+L.h[12],'<div style="white-space:pre-wrap">'+L.ref+'</div><div>'+L.next+'</div><div class="line"></div><div class="line"></div>')+'<div class="sign"><span>'+L.s1+'</span><span>'+L.s2+'</span></div><div id="end" style="margin-top:1.5em"></div>');
p3.querySelector('#end').appendChild(banner(icons.slice().reverse(),m=='t'?'கற்போம்! வெல்வோம்! 🌟':'Learn with joy! 🌟'));
[p1,p2,p3].forEach(fit);zoom();window.scrollTo(0,0)}
function zoom(){$('pages').style.zoom=Math.min(1,(document.documentElement.clientWidth-8)/794)}
function fname(){return 'NOL_Std'+$('cls').value+'_Unit'+(+$('unit').value+1)+'_'+($('med').value=='t'?'TM':'EM')+'.pdf'}
function makePdf(){if(!window.html2canvas||!window.jspdf){alert('PDF library did not load. Use Print → Save as PDF.');return window.print()}
var b=$('pdf');b.disabled=true;b.textContent='⏳';$('pages').style.zoom=1;var doc=new jspdf.jsPDF({unit:'mm',format:'a4'}),ps=[].slice.call(document.querySelectorAll('.page'));
ps.reduce(function(q,p,i){return q.then(function(){return html2canvas(p,{scale:2,backgroundColor:'#fff',useCORS:true}).then(function(c){if(i)doc.addPage();doc.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,0,210,297)})})},Promise.resolve()).then(function(){doc.save(fname())}).catch(function(){alert('PDF failed. Use Print → Save as PDF.')}).then(function(){b.disabled=false;b.textContent='📄 PDF';zoom()})}
$('cls').onchange=$('med').onchange=fill;fill();
['name','school','secn'].forEach(function(i){try{var v=localStorage.getItem('nol_'+i);if(v)$(i).value=v}catch(e){}});
var now=new Date();$('date').value=new Date(now-now.getTimezoneOffset()*6e4).toISOString().slice(0,10);
$('go').onclick=function(){if(!$('name').value.trim()){$('name').focus();return alert('ஆசிரியர் பெயர் / Enter teacher name')}['name','school','secn'].forEach(function(i){try{localStorage.setItem('nol_'+i,$(i).value)}catch(e){}});(document.fonts?Promise.all([document.fonts.load("400 14px 'Noto Sans Tamil'",'அ'),document.fonts.load("800 14px 'Noto Sans Tamil'",'அ')]).catch(function(){}):Promise.resolve()).then(build)};
$('back').onclick=function(){$('pages').innerHTML='';$('bar').style.display='none';$('form').style.display='block'};
$('pdf').onclick=makePdf;$('prn').onclick=function(){window.print()};
window.onresize=function(){if($('pages').firstChild)zoom()};
