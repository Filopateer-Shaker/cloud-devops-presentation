'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const NS='http://www.w3.org/2000/svg',RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sv=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const el=(html)=>{const d=document.createElement('div');d.innerHTML=html.trim();return d.firstChild};
const rnd=(a,b)=>a+Math.random()*(b-a);
const sleep=(t,ms)=>new Promise((ok,no)=>setTimeout(()=>t.on?ok():no('stop'),RM?ms/4:ms));
const pkt=(svg,path,col='#22D3EE',ms=600)=>new Promise(ok=>{const L=path.getTotalLength(),c=sv('circle',{r:9,fill:col,filter:'url(#glow)'},svg),t0=performance.now();(function f(n){const k=Math.min(1,(n-t0)/ms),p=path.getPointAtLength(L*k);c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);k<1?requestAnimationFrame(f):(c.remove(),ok())})(t0)});
const type=async(t,box,txt,cls='',ms=22)=>{const d=el(`<div class="${cls}"></div>`);box.appendChild(d);if(cls==='o'){d.textContent=txt;await sleep(t,350);return d}for(const c of txt){d.textContent+=c;await sleep(t,ms)}await sleep(t,250);return d};
$$('.cards').forEach(c=>c.innerHTML=c.dataset.c.split(';').map(x=>{const[a,b]=x.split('|');return `<div class="k"><h3>${a}</h3><p>${b}</p></div>`}).join(''));

/* ---------- background network ---------- */
const cx=$('#bg').getContext('2d'),P=Array.from({length:64},()=>({x:rnd(0,1920),y:rnd(0,1080),vx:rnd(-.3,.3),vy:rnd(-.3,.3)}));
const TH={cl:[34,211,238],dv:[167,139,250],bo:[125,170,250]};let cur=[...TH.cl],tgt=TH.cl;
function draw(){cur=cur.map((c,j)=>c+(tgt[j]-c)*.04);const col=cur.map(Math.round).join(',');cx.clearRect(0,0,1920,1080);
 for(const p of P){if(!RM){p.x=(p.x+p.vx+1920)%1920;p.y=(p.y+p.vy+1080)%1080}cx.fillStyle=`rgba(${col},.7)`;cx.beginPath();cx.arc(p.x,p.y,2.4,0,7);cx.fill()}
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);if(d<190){cx.strokeStyle=`rgba(${col},${.35*(1-d/190)})`;cx.beginPath();cx.moveTo(P[i].x,P[i].y);cx.lineTo(P[j].x,P[j].y);cx.stroke()}}
 if(!RM)requestAnimationFrame(draw)}
draw();

/* ---------- scenes ---------- */
const scenes={};
scenes.models=async r=>{
 const L=['Applications','Data','Runtime','Middleware','Operating system','Virtualization','Servers','Storage','Networking'],M={IaaS:5,PaaS:2,SaaS:0},
 T={IaaS:'Rent an empty kitchen. You manage the OS, apps, and data. Example: Amazon EC2.',PaaS:'Ingredients ready, you cook. You manage your application. Example: AWS Elastic Beanstalk.',SaaS:'Order the finished meal. You manage nothing, just use it. Example: web-based email.'};
 r.innerHTML='<div class="seg">'+Object.keys(M).map(k=>`<button class="btn" data-k="${k}">${k}</button>`).join('')+'</div><div class="stack">'+L.map(x=>`<div class="ly">${x}</div>`).join('')+'</div><p class="leg"><span style="color:#A78BFA">■</span> You manage &nbsp; <span style="color:#22D3EE">■</span> Provider manages</p><p class="info"></p>';
 const set=k=>{$$('.btn',r).forEach(b=>b.classList.toggle('act',b.dataset.k===k));$$('.ly',r).forEach((e,j)=>e.className='ly '+(j<M[k]?'you':'prov'));$('.info',r).textContent=T[k]};
 $$('.btn',r).forEach(b=>b.onclick=()=>set(b.dataset.k));set('IaaS')};

scenes.fund=async r=>{
 const F=[['Compute','Runs the application code. Think: the brain. Example: Amazon EC2.'],['Storage','Keeps files like photos and videos. Think: a locker. Example: Amazon S3.'],['Database','Organizes records like student grades. Think: a library. Example: Amazon RDS.'],['Network','Connects the servers and the users. Think: the roads. Example: Amazon VPC.'],['Elasticity','Traffic grows, monitoring notices, servers are added automatically and the load is shared. On AWS: CloudWatch, EC2 Auto Scaling, Elastic Load Balancing.'],['Regions and zones','A Region is a geographic area with two or more Availability Zones (isolated data centers). Edge locations keep copies of popular content close to users. If one zone fails, traffic moves to the zones still running.'],['Shared responsibility','You: security IN the cloud (your data, access with IAM, OS, network and firewall settings, applications). Provider: security OF the cloud (physical data centers, hardware, regions, zones, edge network).'],['Billing','Compute is billed by running time, storage per GB, and data transfer out is charged (inbound is usually free). Control the bill with the AWS Free Tier, Pricing Calculator and Billing and Cost Management.']];
 r.innerHTML='<div class="chips">'+F.map(f=>`<button class="chip">${f[0]}</button>`).join('')+'</div><p class="info big"></p><p class="leg">Quick check: which block keeps a student\'s uploaded photo?</p>';
 const set=j=>{$$('.chip',r).forEach((b,q)=>b.classList.toggle('act',q===j));$('.info',r).textContent=F[j][1]};
 $$('.chip',r).forEach((b,j)=>b.onclick=()=>set(j));set(0)};

scenes.arch=async(r,t)=>{
 r.innerHTML='<svg viewBox="0 0 1664 570"></svg><div class="row"><button class="btn" id="sp">⚡ Spike traffic</button><button class="btn" id="cm">Calm traffic</button><p class="info">Click any component. The request goes: name lookup, load balancer, servers, database. Spike traffic to see servers added.</p></div>';
 const s=$('svg',r),info=$('.info',r);
 const Z=(x,y,w,h,l)=>{sv('rect',{x,y,width:w,height:h,rx:16,class:'zone'},s);sv('text',{x:x+14,y:y+28,class:'zl'},s).textContent=l};
 Z(290,10,1020,550,'VPC');Z(340,215,210,170,'Public subnet');Z(640,60,270,470,'Private subnet · Auto Scaling');Z(1020,215,250,170,'Private subnet · Data');
 const D={user:[20,265,100],r53:[160,265,110],alb:[395,265,130],rds:[1060,265,150],cw:[1340,265,190]};
 const edge=(a,b,c='edge')=>sv('path',{d:`M${a[0]+a[2]} ${a[1]+35} L${b[0]} ${b[1]+35}`,class:c},s);
 const node=(a,l,tx,sg)=>{const g=sv('g',{class:'nd'},s);sv('rect',{x:a[0],y:a[1],width:a[2],height:70,rx:14},g);sv('text',{x:a[0]+a[2]/2,y:a[1]+43},g).textContent=l;if(sg)sv('text',{x:a[0]+a[2]-14,y:a[1]-8,class:'sg'},g).textContent='SG';g.onclick=()=>info.textContent=l+': '+tx;return g};
 const eu=edge(D.user,D.r53),er=edge(D.r53,D.alb);edge(D.rds,D.cw).setAttribute('stroke-dasharray','6 6');
 node(D.user,'User','a student opening the university website in a browser.');node(D.r53,'Route 53','name lookup: turns the website name into an address.');
 node(D.alb,'Load Balancer','(ELB) shares visitors across healthy servers.',1);node(D.rds,'RDS','keeps student records in an organized way.',1);node(D.cw,'CloudWatch','monitoring: watches the whole system and raises alarms.');
 const Y=[265,115,415],live=[];
 const add=()=>{const a=[700,Y[live.length],150],g=node(a,'EC2','the servers run the app and grow and shrink automatically when busy.',1);live.push({g,a:edge(D.alb,a),b:edge(a,D.rds)});g.classList.add('fade')};
 add();[...s.children].forEach((e,i)=>{e.classList.add('fade');e.style.animationDelay=i*.1+'s'});
 let spike=false;
 $('#sp',r).onclick=()=>{spike=true;while(live.length<3)add();info.textContent='Traffic spike: Auto Scaling launched extra EC2 instances.'};
 $('#cm',r).onclick=()=>{spike=false;while(live.length>1){const x=live.pop();x.g.remove();x.a.remove();x.b.remove()}info.textContent='Traffic back to normal: scaled in to one instance.'};
 (async()=>{await sleep(t,1800);while(t.on){const e=live[Math.floor(Math.random()*live.length)];(async()=>{await pkt(s,eu,'#fff',300);await pkt(s,er,'#22D3EE',350);await pkt(s,e.a,'#22D3EE',450);await pkt(s,e.b,'#7DD3FC',450)})();await sleep(t,spike?250:900)}})().catch(()=>{})};

scenes.trans=async(r,t)=>{
 r.className='scene cin';r.innerHTML='<p class="big2"></p><div class="chal"></div>';const tt=$('.big2',r),ch=$('.chal',r);
 const say=async(x,ms)=>{tt.classList.remove('show');await sleep(t,400);tt.textContent=x;tt.classList.add('show');await sleep(t,ms)};
 await say('We have the infrastructure.',2200);await say('But how do we build, test, deploy, automate and continuously improve the applications running on it?',4200);
 for(const c of ['Manual deployments','Slow release cycles','Configuration inconsistencies','Development and operations silos','Lack of automation']){ch.appendChild(el(`<span>${c}</span>`));await sleep(t,700)}
 await sleep(t,1500);ch.style.opacity=.25;await say('This is where DevOps comes in.',3000);document.body.dataset.t='dv';tgt=TH.dv};

scenes.loop=async(r,t)=>{
 const ST=[['Plan','Define goals, backlog and priorities.'],['Code','Write code and track it in Git.'],['Build','Compile and package the application.'],['Test','Automated tests catch problems early.'],['Release','Version and approve what ships.'],['Deploy','Roll out to environments automatically.'],['Operate','Run and scale the application in production.'],['Monitor','Metrics, logs and feedback flow back into Plan.']];
 r.innerHTML='<svg viewBox="0 0 1664 380"></svg><p class="info"></p>';const s=$('svg',r),info=$('.info',r);
 const p=sv('path',{d:'M832 190C704 50 364 50 364 190C364 330 704 330 832 190C960 50 1300 50 1300 190C1300 330 960 330 832 190Z',class:'lp'},s),L=p.getTotalLength();
 sv('text',{x:598,y:205,fill:'#fff3','font-size':64},s).textContent='';
 [['DEV',598],['OPS',1066]].forEach(([x,px])=>{const e=sv('text',{x:px,y:205,style:'font-size:56px;fill:#ffffff22'},s);e.textContent=x});
 let hold=-1,k=0,last=-1;
 const act=j=>{nodes.forEach((g,q)=>g.classList.toggle('act',q===j));info.textContent=ST[j][0]+': '+ST[j][1]};
 const nodes=ST.map((x,j)=>{const q=p.getPointAtLength(L*(j+.5)/8),g=sv('g',{class:'ln',transform:`translate(${q.x} ${q.y})`},s);sv('circle',{r:52},g);sv('text',{y:8},g).textContent=x[0];g.onclick=()=>{hold=hold===j?-1:j;if(hold>=0){k=(j+.5)/8;act(j)}};return g});
 const dot=sv('circle',{r:12,fill:'#fff',filter:'url(#glow)'},s);
 (function f(){if(!t.on)return;if(hold<0&&!RM)k=(k+.0012)%1;const q=p.getPointAtLength(L*k);dot.setAttribute('cx',q.x);dot.setAttribute('cy',q.y);const j=Math.floor(k*8)%8;if(j!==last&&hold<0){last=j;act(j)}requestAnimationFrame(f)})()};

scenes.git=async(r,t)=>{
 r.innerHTML=`<div class="cols"><div class="term"></div><svg viewBox="0 0 700 300"><path class="edge" d="M60 80H640"/><path class="edge" d="M200 80C240 80 240 200 300 200H420C480 200 480 80 520 80"/>
 <g class="gc" opacity="0"><circle cx="60" cy="80" r="14" fill="#A78BFA"/><circle cx="200" cy="80" r="14" fill="#A78BFA"/></g><g class="gc" opacity="0"><circle cx="300" cy="200" r="14" fill="#22D3EE"/><text x="300" y="250">feature</text></g><g class="gc" opacity="0"><circle cx="420" cy="200" r="14" fill="#22D3EE"/><text x="420" y="250">commit</text></g><g class="gc" opacity="0"><circle cx="520" cy="80" r="14" fill="#7DD3FC"/><text x="520" y="40">merge</text><text x="60" y="40">main</text></g></svg></div>`;
 const b=$('.term',r),G=$$('.gc',r);const show=i=>{G[i].setAttribute('opacity',1);G[i].style.animation='fade .6s both'};
 show(0);await sleep(t,500);
 await type(t,b,'$ git checkout -b feature/login','c');await type(t,b,"Switched to a new branch 'feature/login'",'o');show(1);
 await type(t,b,'$ git commit -am "Add login form"','c');await type(t,b,'[feature/login] Add login form','o');show(2);
 await type(t,b,'$ git push origin feature/login','c');await type(t,b,'Pull request opened. CI pipeline triggered.','o');
 await type(t,b,'$ git merge feature/login   # after review','c');await type(t,b,'Merged into main. Every change is tracked and reversible.','o');show(3)};

scenes.cicd=async(r,t)=>{
 const ST=['Git push','CI trigger','Build','Test','Docker image','Registry','Deploy'];
 r.innerHTML='<div class="row"><button class="btn" id="go">▶ Run pipeline</button><button class="btn" id="bad">✖ Run with a failing test</button><p class="info" style="min-height:0"></p></div><svg viewBox="0 0 1664 250"></svg><div class="cards" data-c="Continuous Integration|Merge often; every change is built and tested automatically;Continuous Delivery|Every passing build is ready to release with one approval;Continuous Deployment|Every passing build goes to production automatically"></div>';
 $$('.cards',r).forEach(c=>c.innerHTML=c.dataset.c.split(';').map(x=>{const[a,b]=x.split('|');return `<div class="k"><h3>${a}</h3><p>${b}</p></div>`}).join(''));
 const s=$('svg',r),info=$('.info',r);const E=[],N=[],S=[];
 ST.forEach((x,i)=>{const X=i*244,g=sv('g',{class:'nd'},s);sv('rect',{x:X,y:50,width:200,height:100,rx:16},g);sv('text',{x:X+100,y:110},g).textContent=x;S.push(sv('text',{x:X+100,y:195,style:'fill:#8EA0C2'},s));N.push(g);if(i<6)E.push(sv('path',{d:`M${X+200} 100H${X+244}`,class:'edge'},s))});
 let run=0;const st=(i,txt,col,rect)=>{S[i].textContent=txt;S[i].style.fill=col};
 const go=async bad=>{const me=++run;info.textContent='';S.forEach((_,i)=>st(i,'idle','#8EA0C2'));
  try{for(let i=0;i<7;i++){st(i,'running…','#FBBF24');await sleep(t,800);if(me!==run)return;if(bad&&i===3){st(i,'failed ✗','#F87171');for(let q=4;q<7;q++)st(q,'skipped','#6B7A99');info.textContent='Pipeline stopped. Broken code never reached production.';return}st(i,'success ✓','#34D399');if(i<6)await pkt(s,E[i],'#A78BFA',350)}info.textContent='Deployed automatically with no manual steps.'}catch(e){}};
 $('#go',r).onclick=()=>go(0);$('#bad',r).onclick=()=>go(1);S.forEach((_,i)=>st(i,'idle','#8EA0C2'));await sleep(t,900);go(0)};

scenes.cont=async(r,t)=>{
 r.innerHTML=`<div class="cols2" style="grid-template-columns:1fr 1fr"><div class="panel"><h3>Docker: containers on one host</h3><div class="host"><div class="eng">Docker engine</div><div class="cts"></div><div class="os">Host operating system</div></div><p class="mono"></p><figure><img src="assets/ref/containers-vs-vms.png" alt="Containers versus virtual machines" style="max-height:290px;width:auto"><figcaption>Reference: AWS Academy</figcaption></figure></div>
 <div class="panel"><h3>Kubernetes: desired state</h3><div class="knodes"></div><p class="info"></p><div class="row"><button class="btn" id="up">＋ Scale up</button><button class="btn" id="kill">✖ Kill a pod</button></div></div></div>`;
 let pods=[1,2,3,4].map(id=>({id})),d=4,nid=5;const kn=$('.knodes',r),info=$('.info',r);
 const render=()=>{kn.innerHTML=[0,1,2].map(n=>'<div class="kn"><b>Node '+(n+1)+'</b>'+pods.filter((p,i)=>i%3===n).map(p=>`<span class="pod ${p.cls||''}">pod</span>`).join('')+'</div>').join('');pods.forEach(p=>p.cls='');info.textContent=`Desired: ${d} · Running: ${pods.filter(p=>!p.dead).length}`+(info.dataset.m?' · '+info.dataset.m:'')};
 $('#up',r).onclick=()=>{if(d>=9)return;d+=2;info.dataset.m='scaled out';pods.push({id:nid++,cls:'new'},{id:nid++,cls:'new'});render()};
 $('#kill',r).onclick=async()=>{const p=pods[Math.floor(rnd(0,pods.length))];if(!p||p.dead)return;p.dead=1;p.cls='dead';info.dataset.m='pod crashed';render();await sleep(t,1100).catch(()=>{});pods=pods.filter(x=>x!==p);pods.push({id:nid++,cls:'new'});info.dataset.m='self-healed';render()};
 render();const cts=$('.cts',r),m=$('.mono',r);
 for(const n of ['web','api','cache']){m.textContent='$ docker run -d '+n;await sleep(t,700);cts.appendChild(el(`<div class="ct">${n}</div>`));await sleep(t,500)}};

scenes.iac=async(r,t)=>{
 r.innerHTML=`<div class="tf"><div class="term" style="font-size:20px;min-height:600px"></div><div><div class="vpcb"><b>VPC 10.0.0.0/16</b><div class="rs">Public subnet<div class="rs" style="margin-top:8px">EC2 web server<span class="ng"></span></div></div><div class="rs">RDS database</div></div></div></div>`;
 const b=$('.term',r),R=$$('.rs',r);
 const hcl='# main.tf (simplified)\nresource "aws_vpc" "main" {\n  cidr_block = "10.0.0.0/16"\n}\nresource "aws_subnet" "public" {\n  vpc_id     = aws_vpc.main.id\n  cidr_block = "10.0.1.0/24"\n}\nresource "aws_instance" "web" {\n  instance_type = "t3.micro"\n}\nresource "aws_db_instance" "db" {\n  engine = "mysql"\n}';
 const d=el('<div></div>');b.appendChild(d);for(const c of hcl){d.textContent+=c;await sleep(t,5)}
 await type(t,b,'\n$ terraform apply','c');await type(t,b,'Plan: 4 to add, 0 to change, 0 to destroy.','o');
 const names=['aws_vpc.main','aws_subnet.public','aws_instance.web','aws_db_instance.db'],idx=[null,0,1,2];
 for(let i=0;i<4;i++){await type(t,b,names[i]+': Creation complete','o');if(i===0)$('.vpcb',r).style.borderColor='#22D3EE';else R[idx[i]===0?0:idx[i]===1?1:2].classList.add('show')}
 await type(t,b,'Apply complete! 4 added.','o');await type(t,b,'$ ansible-playbook site.yml','c');await type(t,b,'TASK [Install and configure nginx] ok: [web]','o');$('.ng',r).textContent=' · nginx configured ✓'};

scenes.mon=async(r,t)=>{
 r.innerHTML=`<div class="cols2"><div class="panel"><h3>CPU utilisation (simulated data)</h3><canvas width="1000" height="340"></canvas></div><div class="tiles"><div class="tile"><span>Requests/s</span><b>0</b></div><div class="tile"><span>Error rate</span><b>0</b></div><div class="tile"><span>p95 latency</span><b>0</b></div><div class="tile"><span>Healthy instances</span><b>3</b></div></div></div><div class="row"><button class="btn">⚠ Inject incident</button><p class="alert">Dashboard healthy.</p></div>`;
 const c=$('canvas',r).getContext('2d'),B=$$('.tile b',r),al=$('.alert',r),cpu=Array(80).fill(35);let target=35,tick=0,inc=0,scaled=0;
 $('.btn',r).onclick=()=>{if(!inc){inc=1;tick=0;target=94}};
 while(t.on){const v=Math.max(5,Math.min(99,cpu.at(-1)+(target-cpu.at(-1))*.3+rnd(-3,3)));cpu.push(v);cpu.shift();
  if(inc){tick++;if(tick===6)al.textContent='🔴 ALERT: CPU above 80%. On-call notified, scale-out triggered.';if(tick===14){scaled=1;target=40;al.textContent='🟢 Auto Scaling added capacity. CPU recovering.'}if(tick===30){inc=0;scaled=0;al.textContent='Dashboard healthy.'}}
  c.clearRect(0,0,1000,340);c.strokeStyle='#F87171';c.setLineDash([8,6]);c.beginPath();c.moveTo(0,68);c.lineTo(1000,68);c.stroke();c.setLineDash([]);c.strokeStyle='#A78BFA';c.lineWidth=4;c.beginPath();cpu.forEach((y,i)=>{const X=i*1000/79,Y=340-y*3.4;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke();c.fillStyle='#F87171';c.font='20px system-ui';c.fillText('80% threshold',10,58);
  B[0].textContent=Math.round(v*14+rnd(-20,20));B[1].textContent=(v>80?2+(v-80)/3:.1).toFixed(1)+'%';B[2].textContent=Math.round(80+Math.max(0,v-60)*8)+' ms';B[3].textContent=scaled?4:3;
  await sleep(t,300)}};

scenes.journey=async(r,t)=>{
 const ST=[['Developer','Writes code','d'],['GitHub','Version control','d'],['CI/CD','Pipeline starts','d'],['Build & Test','Automated checks','d'],['Docker image','Packaged app','d'],['Registry','Stores images','d'],['Cloud infra','VPC · EC2 · ALB · RDS','c'],['Deployment','Runs on the cloud','d'],['Monitoring','Metrics and alerts','d']];
 r.innerHTML='<div class="row"><button class="btn">▶ Replay journey</button><p class="info" style="min-height:0"></p></div><svg viewBox="0 0 1664 300"></svg>';
 const s=$('svg',r),info=$('.info',r),G=[],E=[];
 ST.forEach((x,i)=>{const X=i*185,g=sv('g',{class:'nd',style:`--a:${x[2]==='c'?'#22D3EE':'#A78BFA'}`},s);sv('rect',{x:X,y:30,width:160,height:110,rx:16,style:`stroke:${x[2]==='c'?'#22D3EE':'#A78BFA'}`},g);sv('text',{x:X+80,y:90,style:'font-size:20px'},g).textContent=x[0];G.push(g);if(i<8)E.push(sv('path',{d:`M${X+160} 85H${X+185}`,class:'edge'},s))});
 const bar=(x,w,y,c,l)=>{sv('rect',{x,y,width:w,height:36,rx:10,fill:c,opacity:.35},s);sv('text',{x:x+w/2,y:y+25,style:'font-size:20px'},s).textContent=l};
 bar(0,1640,190,'#A78BFA','DevOps: automates delivery and operations');bar(6*185,3*185-25,240,'#22D3EE','Cloud: the infrastructure everything runs on');
 let run=0;const play=async()=>{const me=++run;G.forEach(g=>g.style.opacity=.4);try{for(let i=0;i<9;i++){G[i].style.opacity=1;info.textContent=ST[i][0]+': '+ST[i][1];await sleep(t,800);if(me!==run)return;if(i<8)await pkt(s,E[i],ST[i+1][2]==='c'?'#22D3EE':'#A78BFA',400)}}catch(e){}};
 $('.btn',r).onclick=play;await sleep(t,800);play()};


/* ---------- extra Cloud scenes ---------- */
scenes.where=async(r,t)=>{
 r.innerHTML='<svg viewBox="0 0 1664 440"></svg>';const s=$('svg',r);
 const box=(x,y,w,h,l,sub)=>{const g=sv('g',{class:'nd'},s);sv('rect',{x,y,width:w,height:h,rx:18},g);sv('text',{x:x+w/2,y:y+h/2-(sub?6:-10),style:'font-size:38px'},g).textContent=l;if(sub)sv('text',{x:x+w/2,y:y+h/2+38,style:'font-size:26px;fill:#8EA0C2'},g).textContent=sub};
 const e1=sv('path',{d:'M300 220H600',class:'edge'},s),e2=sv('path',{d:'M900 220H1160',class:'edge'},s);
 box(50,140,250,160,'You','phone or laptop');box(600,140,300,160,'Internet','the connection');
 sv('rect',{x:1160,y:10,width:480,height:420,rx:20,class:'zone'},s);sv('text',{x:1184,y:48,class:'zl',style:'font-size:24px'},s).textContent='Data center (huge and secure)';
 for(let i=0;i<5;i++){const y=70+i*72;const g=sv('g',{class:'nd'},s);sv('rect',{x:1190,y,width:420,height:56,rx:10},g);sv('circle',{cx:1220,cy:y+28,r:7,fill:'#34D399'},g);sv('text',{x:1420,y:y+36,style:'font-size:24px'},g).textContent='real computers, in rows'}
 [...s.children].forEach((e,i)=>{e.classList.add('fade');e.style.animationDelay=i*.12+'s'});
 await sleep(t,1200);while(t.on){await pkt(s,e1,'#fff',500);await pkt(s,e2,'#22D3EE',500);await sleep(t,300);const b=sv('path',{d:'M1160 220H900'},s);await pkt(s,b,'#7DD3FC',500);b.remove();const c=sv('path',{d:'M600 220H300'},s);await pkt(s,c,'#7DD3FC',500);c.remove();await sleep(t,600)}};

const farm=(s,nd,ns,over)=>{s.innerHTML='';const D=[],V=[];
 for(let i=0;i<nd;i++){const x=70+(i%8)*50,y=100+Math.floor(i/8)*50;D.push([x,y]);sv('circle',{cx:x,cy:y,r:16,fill:'#A78BFA'},s)}
 sv('text',{x:230,y:50,style:'font-size:28px;fill:#B4C2DC'},s).textContent='Students (each dot = many)';
 for(let j=0;j<ns;j++){const x=800+(j%3)*280,y=40+Math.floor(j/3)*150,g=sv('g',{class:'nd srv'},s);sv('rect',{x,y,width:230,height:125,rx:16,style:'stroke:'+(over?'#F87171':'#34D399')},g);sv('text',{x:x+115,y:y+52,style:'font-size:30px'},g).textContent='Server';sv('text',{x:x+115,y:y+95,style:'font-size:28px;fill:'+(over?'#F87171':'#34D399')},g).textContent=over?'Too busy!':'OK ✓';g.classList.add('fade');g.style.animationDelay=j*.15+'s';V.push([x+115,y+62])}
 return{D,V}};
const farmLoop=async(s,t,F,fast,me,cur)=>{while(t.on&&cur()===me){const d=F.D[Math.floor(rnd(0,F.D.length))],v=F.V[Math.floor(rnd(0,F.V.length))];const p=sv('path',{d:`M${d[0]} ${d[1]} L${v[0]-115} ${v[1]}`,style:'stroke:none'},s);pkt(s,p,'#22D3EE',500).then(()=>p.remove());await sleep(t,fast)}};
scenes.crowd=async(r,t)=>{
 r.innerHTML='<div class="row"><button class="btn" data-k="A">Option A: buy more servers</button><button class="btn" data-k="B">Option B: use the cloud</button><p class="info" style="min-height:0"></p></div><svg viewBox="0 0 1664 400"></svg>';
 const s=$('svg',r),info=$('.info',r);let run=0;
 const set=k=>{const me=++run;$$('.btn',r).forEach(b=>b.classList.toggle('act',b.dataset.k===k));
  const F=k==='A'?farm(s,40,1,true):farm(s,40,6,false);
  info.textContent=k==='A'?'One server and a huge rush: too busy. New servers take weeks to arrive and sit unused afterwards.':'Servers are added in minutes, and you pay only while you need them.';
  farmLoop(s,t,F,k==='A'?200:140,me,()=>run)};
 $$('.btn',r).forEach(b=>b.onclick=()=>set(b.dataset.k));set('A');await sleep(t,4000);if(run===1)set('B')};
scenes.elast=async(r,t)=>{
 r.innerHTML='<div class="row"><button class="btn" data-k="q">Quiet day</button><button class="btn" data-k="b">Registration day</button><p class="info" style="min-height:0"></p></div><svg viewBox="0 0 1664 340"></svg><p class="leg">On AWS: CloudWatch (monitoring), EC2 Auto Scaling, Elastic Load Balancing.</p>';
 $$('.cards',r).forEach(c=>c.innerHTML=c.dataset.c.split(';').map(x=>{const[a,b]=x.split('|');return `<div class="k"><h3>${a}</h3><p>${b}</p></div>`}).join(''));
 const s=$('svg',r),info=$('.info',r);let run=0;
 const set=k=>{const me=++run;$$('.btn',r).forEach(b=>b.classList.toggle('act',b.dataset.k===k));
  const F=k==='q'?farm(s,8,2,false):farm(s,40,6,false);info.textContent=k==='q'?'Quiet day: 2 servers, low cost.':'Registration day: 6 servers, every student served.';
  farmLoop(s,t,F,k==='q'?500:140,me,()=>run)};
 $$('.btn',r).forEach(b=>b.onclick=()=>set(b.dataset.k));set('q');await sleep(t,3500);if(run===1)set('b')};
scenes.zones=async(r,t)=>{
 r.innerHTML='<div class="row"><button class="btn" id="fz">✖ Fail Zone 2</button><button class="btn" id="rz">Restore</button><p class="info" style="min-height:0">All three zones are running.</p></div><svg viewBox="0 0 1664 420"></svg>';
 const s=$('svg',r),info=$('.info',r);
 const box=(x,y,w,h,l,sm)=>{const g=sv('g',{class:'nd'},s);sv('rect',{x,y,width:w,height:h,rx:14},g);sv('text',{x:x+w/2,y:y+h/2+8,style:'font-size:'+(sm||26)+'px'},g).textContent=l};
 box(10,170,130,80,'Users');box(190,170,190,80,'Edge location',22);
 sv('rect',{x:440,y:10,width:1210,height:400,rx:18,class:'zone'},s);sv('text',{x:460,y:42,class:'zl'},s).textContent='Region (example: London)';
 box(470,170,170,80,'Load balancer',22);
 const eu=sv('path',{d:'M140 210H190',class:'edge'},s),ee=sv('path',{d:'M380 210H470',class:'edge'},s);
 const Z=[],up=[true,true,true],P=[];
 for(let i=0;i<3;i++){const x=730+i*300,z={};
  z.r=sv('rect',{x,y:70,width:260,height:320,rx:16,class:'zone'},s);sv('text',{x:x+16,y:100,class:'zl'},s).textContent='Zone '+(i+1);
  z.g=[sv('g',{class:'nd srv'},s),sv('g',{class:'nd srv'},s)];z.g.forEach((g,q)=>{sv('rect',{x:x+30,y:130+q*115,width:200,height:90,rx:12},g);sv('text',{x:x+130,y:185+q*115,style:'font-size:26px'},g).textContent='Servers'});
  z.p=sv('path',{d:i?`M640 210C700 60 ${x-70} 50 ${x} 200`:`M640 210L${x} 230`,class:'edge'},s);z.x=sv('text',{x:x+130,y:370,style:'font-size:30px;fill:#F87171;opacity:0'},s);z.x.textContent='Failed ✗';Z.push(z)}
 const paint=()=>Z.forEach((z,i)=>{z.r.style.stroke=up[i]?'':'#F87171';z.x.style.opacity=up[i]?0:1;z.g.forEach(g=>g.style.opacity=up[i]?1:.25);z.p.style.opacity=up[i]?1:.2});
 $('#fz',r).onclick=()=>{up[1]=false;paint();info.textContent='Zone 2 failed. Traffic moves to the zones still running, and users notice nothing.'};
 $('#rz',r).onclick=()=>{up[1]=true;paint();info.textContent='All three zones are running.'};
 await sleep(t,800);while(t.on){const ok=Z.filter((z,i)=>up[i]);const z=ok[Math.floor(rnd(0,ok.length))];(async()=>{await pkt(s,eu,'#fff',250);await pkt(s,ee,'#7DD3FC',300);await pkt(s,z.p,'#22D3EE',500)})();await sleep(t,450)}};
scenes.reqflow=async(r,t)=>{
 const ST=[['Route 53','Name lookup','Turns the website name into an address'],['CloudFront','Content cache','Delivers content from a nearby location'],['Load balancer','ELB','Shares visitors across healthy servers'],['Servers','EC2','Run the app, and grow when busy'],['Database','RDS','Keeps student records in an organized way'],['File storage','S3','Stores uploaded images and files'],['Monitoring','CloudWatch','Watches the system and raises alarms']];
 r.innerHTML='<div class="row"><button class="btn">▶ Replay request</button></div><svg viewBox="0 0 1664 480"></svg><p class="info big2x" style="font-size:44px"></p>';
 const s=$('svg',r),info=$('.info',r),G=[],E=[];
 ST.forEach((x,i)=>{const X=i*240,g=sv('g',{class:'nd'},s);sv('rect',{x:X,y:70,width:200,height:340,rx:20},g);sv('circle',{cx:X+34,cy:70,r:28,fill:'#22D3EE'},g);sv('text',{x:X+34,y:80,style:'fill:#0A1020;font-size:30px'},g).textContent=i+1;sv('text',{x:X+100,y:250,style:'font-size:25px'},g).textContent=x[0];sv('text',{x:X+100,y:300,style:'font-size:24px;fill:#8EA0C2'},g).textContent=x[1];G.push(g);g.onclick=()=>{run++;G.forEach((q,j)=>q.style.opacity=j===i?1:.4);info.textContent=(i+1)+'. '+x[0]+' ('+x[1]+'): '+x[2]};if(i<6)E.push(sv('path',{d:`M${X+200} 240H${X+240}`,class:'edge'},s))});
 let run=0;const play=async()=>{const me=++run;G.forEach(g=>g.style.opacity=.4);try{for(let i=0;i<7;i++){G[i].style.opacity=1;info.textContent=(i+1)+'. '+ST[i][0]+' ('+ST[i][1]+'): '+ST[i][2];await sleep(t,1400);if(me!==run)return;if(i<6)await pkt(s,E[i],'#22D3EE',400)}}catch(e){}};
 $('.btn',r).onclick=play;await sleep(t,600);play()};

/* ---------- engine ---------- */
const S=$$('.s'),stage=$('#stage');let idx=-1,tok={on:false};
const fit=()=>stage.style.transform=`translate(-50%,-50%) scale(${Math.min(innerWidth/1920,innerHeight/1080)})`;addEventListener('resize',fit);fit();
function go(n){n=Math.max(0,Math.min(S.length-1,n));if(n===idx)return;idx=n;tok.on=false;tok={on:true};
 S.forEach((s,k)=>{s.classList.toggle('on',k===n);s.classList.toggle('out',k<n)});
 const s=S[n];document.body.dataset.t=s.dataset.t;tgt=TH[s.dataset.t];
 $('#num').textContent=`${n+1} / ${S.length}`;$('#bar i').style.width=(n+1)/S.length*100+'%';history.replaceState(null,'','#'+(n+1));
 if(s.dataset.scene){const r=$('.scene',s);r.className='scene';scenes[s.dataset.scene](r,tok).catch(()=>{})}}
addEventListener('keydown',e=>{if(['ArrowRight',' ','PageDown'].includes(e.key)){e.preventDefault();go(idx+1)}else if(['ArrowLeft','PageUp'].includes(e.key))go(idx-1);else if(e.key==='Home')go(0);else if(e.key==='End')go(S.length-1);else if(e.key==='f')fs()});
const fs=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
$('#prev').onclick=()=>go(idx-1);$('#next').onclick=()=>go(idx+1);$('#fs').onclick=fs;
go((parseInt(location.hash.slice(1))||1)-1);
