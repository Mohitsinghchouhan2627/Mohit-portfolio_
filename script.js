/* ===== EDIT HERE ===== */
const LINKS={linkedin:'https://www.linkedin.com/in/mohit-singh-chouhan-28804a371',github:'https://github.com/Mohitsinghchouhan2627',whatsapp:'https://wa.me/917898724820?text=Hi%20Mohit%2C%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect.',resume:'assets/Mohit_Singh_Chouhan_Resume.pdf'}; 
const CERT_IMAGES={tally:'assets/certificates/tally-certificate.jpg',web:'assets/certificates/web-internship-certificate.jpg'}; // paths to certificate images
const PROJECTS=[
{title:'La Perla Real Estate Website',cat:'Web Development',tech:['HTML','CSS'],img:'assets/projects/real-estate.jpg',desc:'A multi-page real estate website for a fictional apartment building, with Home, About, The Building, Location and Amenities pages.',url:'projects/real-estate/index.html'},
{title:'Mohit’s Consulting Website',cat:'Web Development',tech:['HTML','CSS','JavaScript'],img:'assets/projects/consulting.jpg',desc:'A consulting company landing page with services, projects, clients, about and contact sections. The hero background zooms with scroll using JavaScript.',url:'projects/consulting/index.html'},
{title:'3D Solar System Explorer',cat:'Web Development',tech:['HTML','CSS','JavaScript'],img:'assets/projects/solar-system.jpg',desc:'An animated 3D solar system built mainly with CSS transforms. Drag to rotate, pause or play the orbits, tilt the view and reset it.',url:'projects/solar-system/index.html'},
{title:'Webpage Development',cat:'Web Development',tech:['HTML','CSS'],desc:'A webpage developed during my web development internship, focusing on webpage structure, content organization, styling, and fundamental frontend development.',url:''}
];
/* ===================== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const fill=(id,arr,fn)=>{$(id).append(...arr.map(fn))};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('s');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('s'),2800)};
const CH={cur:['Current','cur'],lrn:['Learning','lrn'],pl:['Planned','pl'],fg:['Future goal','fg']};
const chip=k=>`<span class="chip ${CH[k][1]}">${CH[k][0]}</span>`;

fill('#facts',[['BCA','Currently pursuing'],['HTML + CSS','Web development experience'],['JavaScript','Learning right now'],['Cloud','Future Cloud Architect']],([k,t])=>E(`<div class="card rv"><div class="k">${k}</div><p>${t}</p></div>`));

const SK=[['Web Development',[['HTML5','cur'],['CSS3','cur'],['JavaScript','lrn']]],['Programming &amp; Fundamentals',[['Programming Fundamentals','cur'],['Basic Computer Knowledge','cur'],['Problem Solving','lrn']]],['Full-Stack Development',[['React.js','fg'],['React Native','fg'],['Node.js','fg'],['Express.js','fg'],['MongoDB','fg'],['REST APIs','fg']]],['Video &amp; Creative',[['Professional Video Editing','cur'],['Video Shooting','cur'],['CapCut','cur'],['VN','cur'],['Canva','cur'],['Figma','cur']]],['Tools',[['Visual Studio Code','cur'],['Microsoft Excel','cur'],['Tally','cur']]],['Professional Skills',[['Leadership','cur'],['Communication','cur'],['Adaptability','cur'],['Team Guidance','cur'],['Willingness to Learn','cur']]]];
fill('#skgrid',SK,([t,l])=>E(`<div class="card rv"><h3>${t}</h3><div class="sk">${l.map(([n,s])=>`<span>${n} ${chip(s)}</span>`).join('')}</div></div>`));

/* projects */
const trk=$('#trk');
PROJECTS.forEach((p,i)=>{const c=E(`<article class="pc"><div class="pv">${p.img?`<img src="${p.img}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover">`:`<div class="mini"><div class="hd"><b>MY WEBPAGE</b><span>Home&nbsp;&nbsp;About&nbsp;&nbsp;Contact</span></div><div class="hr"><b>Welcome to my first webpage</b>Built with HTML &amp; CSS</div><div class="row"><i></i><i></i><i></i></div></div>`}</div><div class="cp"><span>${i+1}. ${p.title}</span><a href="#">View project ↗</a></div><div class="tags2">${p.cat} · ${p.tech.join(' + ')}</div></article>`);
c.querySelector('a').onclick=e=>{e.preventDefault();p.url?window.open(p.url,'_blank','noopener'):toast('Add a url to this project in the PROJECTS array.')};trk.append(c)});
trk.append(E(`<article class="pc soon"><div class="pv"><span>Next project<br><small>coming soon</small></span></div><div class="cp"><span>${PROJECTS.length+1}. In progress</span></div></article>`));
const step=d=>trk.scrollBy({left:d*(trk.clientWidth*.5+12),behavior:'smooth'});$('#pp').onclick=()=>step(-1);$('#pn').onclick=()=>step(1);

fill('#tl2',[['Class 10','CBSE (Central Board of Secondary Education)','Samta International School, Ratlam'],['Class 12 · Commerce','CBSE (Central Board of Secondary Education)','Samta International School, Ratlam'],['Bachelor of Computer Applications (BCA)','Second Year, currently pursuing','Shree Sai Institute of Technology, Ratlam · Vikram University, Ujjain']],([a,b,c])=>E(`<div class="ti rv card"><h3>${a}</h3><p>${b}<br>${c}</p></div>`));

/* roadmap */
const RM=[['Computer Fundamentals','pl',['Hardware and operating systems','How applications work','Files and processes','Command line basics','Basic troubleshooting'],''],
['Networking','pl',['TCP/IP and OSI model','IP addresses, subnets, DNS','HTTP/HTTPS, ports, routing','Firewalls and VPNs'],'Wireshark, Cisco Packet Tracer'],
['Linux','pl',['Architecture and terminal','File permissions, users, groups','Processes and services','Bash basics, system administration'],'Ubuntu, Linux, Bash'],
['Programming &amp; Scripting','lrn',['JavaScript fundamentals','Python and Bash scripting','Automation and API fundamentals','Git'],'Git, GitHub, VS Code'],
['Full-Stack Development','pl',['React.js for building interfaces','React Native for mobile apps','Node.js and Express.js backends','MongoDB and REST APIs'],'React, React Native, Node.js, Express, MongoDB'],
['Cloud Computing','pl',['AWS: IAM, EC2, S3, VPC','Route 53, CloudFront, RDS','Lambda, CloudWatch','Load balancers, Auto Scaling'],'AWS will be my primary cloud platform for learning and building projects.'],
['Databases','pl',['SQL and relational databases','Database design and connections','Backups and security','Cloud database services'],'MySQL, PostgreSQL'],
['DevOps','pl',['Git, GitHub, Linux','Docker and containerization','CI/CD and build pipelines','Deployment automation, environments'],'Docker, GitHub Actions, Jenkins, Nginx'],
['Infrastructure as Code','fg',['Infrastructure automation','Reproducible infrastructure','Configuration management','Cloud provisioning'],'Terraform, Ansible'],
['Containers &amp; Orchestration','fg',['Docker images and containers','Container networking','Kubernetes deployments','Services and scaling'],'Docker, Kubernetes'],
['CI/CD Pipelines','fg',['Code from development to production','Automated build, test, deploy'],'GitHub, GitHub Actions, Jenkins, Docker, AWS'],
['Monitoring &amp; Observability','fg',['Logs, metrics, alerts','Performance monitoring','Infrastructure health','Troubleshooting'],'CloudWatch, Prometheus, Grafana'],
['Cloud Security','fg',['IAM and least privilege','Network security, encryption','Secrets management','Secure deployment'],''],
['Cloud Architecture','fg',['Highly available, scalable systems','Multi-tier applications','Disaster recovery, fault tolerance','Secure, cost-efficient environments'],'']];
$('#path').innerHTML=['Web Development','Programming','Full-Stack','Linux','Networking','Cloud Computing','DevOps','Cloud Architecture'].join(' <i>→</i> ');
fill('#rm',RM,([t,s,l,tools],i)=>E(`<div class="card rv"><span class="n">${String(i+1).padStart(2,'0')}</span>${chip(s)}<h3 style="margin-top:12px">${t}</h3><div class="ex"><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>${tools?`<small>${tools}</small>`:''}</div><button class="mo">Show more</button></div>`));
$$('#rm .mo').forEach(b=>b.onclick=()=>{const c=b.closest('.card');c.classList.toggle('open');b.textContent=c.classList.contains('open')?'Show less':'Show more'});

const PP=['Developer','GitHub','Build','Testing','Docker','CI/CD Pipeline','Cloud Deployment','Monitoring'];
fill('#pipe',PP,t=>E(`<div>${t}</div>`));
let pk=0;const ps=$$('#pipe div');setInterval(()=>{ps.forEach((e,i)=>e.classList.toggle('on',i===pk));pk=(pk+1)%(ps.length+1)},900);

const AR=[['Users','Real people using the app through a browser or phone.','Without users there is nothing to serve; every design choice starts here.','Browsers, mobile apps','Sends requests to DNS.'],
['DNS','Turns a name like example.com into an IP address.','Lets people reach servers without remembering numbers.','Route 53, Cloudflare','Points users to the CDN or load balancer.'],
['CDN','Caches content close to users around the world.','Faster pages and less load on servers.','CloudFront, Cloudflare','Serves cached files, forwards the rest to the load balancer.'],
['Load Balancer','Spreads incoming traffic across several servers.','Avoids overload and keeps the app up if one server fails.','AWS ELB, Nginx','Routes requests to app servers or containers.'],
['App Servers','Run the application code and business logic.','They process requests and talk to the database.','EC2, Lambda','Receive traffic from the load balancer, query the database.'],
['Database','Stores application data permanently.','Apps need reliable, backed-up data.','MySQL, PostgreSQL, RDS','Used by app servers; protected inside the private network.'],
['Virtual Network','A private, isolated network in the cloud with subnets and routing.','Keeps internal systems away from the public internet.','AWS VPC','Contains the servers, containers, and database.'],
['Containers','Package an app with everything it needs to run.','Same behavior on every machine; easy to scale.','Docker, Kubernetes','Run on app servers and are deployed by the pipeline.'],
['Cloud Storage','Stores files, images, backups, and logs.','Cheap, durable storage separate from servers.','S3','Used by apps and backups.'],
['CI/CD Pipeline','Automatically builds, tests, and deploys code.','Makes releases fast, repeatable, and safer.','GitHub Actions, Jenkins','Pushes new container versions to the servers.'],
['Monitoring','Collects logs, metrics, and alerts.','Problems are found before users report them.','CloudWatch, Prometheus, Grafana','Watches servers, databases, and the load balancer.'],
['Security Layer','Controls who can access what, and encrypts data.','Protects data and limits damage from mistakes or attacks.','IAM, firewalls, encryption','Wraps every other component.']];
const ar=$('#arch');fill('#arch',AR,(a,i)=>{const b=E(`<button class="nd ${i<5?'fl2':''}">${a[0]}</button>`);b.onclick=()=>pick(i);return b});
function pick(i){$$('.nd').forEach((n,j)=>n.classList.toggle('on',j===i));const a=AR[i];$('#info').innerHTML=`<div><b>${a[0]}: what it does</b>${a[1]}</div><div><b>Why it is needed</b>${a[2]}</div><div><b>Example technologies</b>${a[3]}</div><div><b>How it connects</b>${a[4]}</div>`}
pick(3);

fill('#duty',[['Infrastructure Design','Design cloud environments for applications, businesses, and enterprise systems.'],['Cloud Networking','Virtual networks, subnets, routing, DNS, load balancers, firewalls, and VPNs.'],['Cloud Security','Identity and access management, permissions, encryption, and secure infrastructure.'],['Computing &amp; Servers','Virtual machines, containers, serverless, and compute infrastructure.'],['Databases &amp; Data','SQL and NoSQL databases, backups, replication, and storage architecture.'],['DevOps &amp; Automation','CI/CD, automated deployments, Infrastructure as Code, monitoring, and logging.'],['Reliability &amp; Scale','Handle high traffic, failures, scaling needs, and disaster recovery.'],['Cost Optimization','Deliver performance and reliability without unnecessary spending.']],([t,d])=>E(`<div class="card rv"><h3>${t}</h3><p>${d}</p></div>`));

fill('#tech',[['Currently used','cur',['HTML','CSS','VS Code','Excel','Tally']],['Currently learning','lrn',['JavaScript']],['Full-stack path (planned)','fg',['React.js','React Native','Node.js','Express.js','MongoDB','REST APIs']],['Future learning roadmap','fg',['Git','GitHub','Linux','Python','AWS','Docker','Terraform','Ansible','Kubernetes','Jenkins','GitHub Actions','MySQL','PostgreSQL','Nginx','CloudWatch','Grafana']]],([t,s,l])=>E(`<div class="card rv"><h3>${t}</h3><div class="sk">${l.map(x=>`<span>${x}</span>`).join('')}</div></div>`));

/* certificates */
const lb=$('#lb');lb.onclick=()=>lb.classList.remove('o');addEventListener('keydown',e=>e.key==='Escape'&&lb.classList.remove('o'));
$$('[data-cert]').forEach(e=>{const u=CERT_IMAGES[e.dataset.cert];if(u){e.classList.add('has');e.innerHTML=`<img src="${u}" alt="Certificate image" loading="lazy"><span>Click to view full</span>`;e.onclick=()=>{$('img',lb).src=u;lb.classList.add('o')}}else e.textContent='Certificate image placeholder'});
/* links */
$$('[data-link]').forEach(a=>a.onclick=e=>{const k=a.dataset.link,u=LINKS[k];if(u){a.href=u;a.target='_blank';a.rel='noopener';if(k==='resume')a.setAttribute('download','Mohit_Singh_Chouhan_Resume.pdf')}else{e.preventDefault();toast('Link not added yet. Set it in LINKS at the top of the script.')}});

/* background code, nav, reveal */
$('#code').textContent=Array(30).fill(['const goal = "Cloud Architect";','function learn(skill){ return skill.practice(); }','$ ssh ubuntu@server && sudo systemctl status nginx','<div class="future">build.deploy.monitor</div>','git commit -m "keep building"'].join('   ')).join('\n');
const mb=$('#mb'),lk=$('#lk');mb.onclick=()=>{const o=lk.classList.toggle('o');mb.setAttribute('aria-expanded',o)};$$('#lk a').forEach(a=>a.onclick=()=>{lk.classList.remove('o');mb.setAttribute('aria-expanded',false)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>{t.classList.remove('rv');t.style.transitionDelay=''},1100)}}),{threshold:.15});
$$('.rv').forEach((e,i)=>{e.style.transitionDelay=(i%4)*70+'ms';io.observe(e)});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#lk a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});$$('section').forEach(s=>so.observe(s));
['tl1','tl2'].forEach(id=>{const t=$('#'+id);const f=()=>{const r=t.getBoundingClientRect();t.style.setProperty('--p',Math.max(0,Math.min(100,(innerHeight*.7-r.top)/r.height*100))+'%')};addEventListener('scroll',f,{passive:true});f()});
const bg=$('#bg');addEventListener('pointermove',e=>{bg.style.setProperty('--mx',e.clientX+'px');bg.style.setProperty('--my',e.clientY+'px')},{passive:true});
addEventListener('load',()=>{setTimeout(()=>{$('#ld').classList.add('h');document.body.classList.add('ready')},350)});

/* ===== extra motion ===== */
const fine=matchMedia('(pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* typed roles */
(()=>{const R=['BCA student','aspiring web developer','future Cloud Architect'],t=$('#typed');let r=0,c=0,d=0;if(calm){t.textContent=R.join(' → ');return}
(function tick(){const w=R[r];c+=d?-1:1;t.textContent=w.slice(0,c);let ms=d?35:75;if(!d&&c===w.length){d=1;ms=1400}else if(d&&c===0){d=0;r=(r+1)%R.length;ms=350}setTimeout(tick,ms)})()})();
/* progress bar + cursor */
addEventListener('scroll',()=>{$('#sp').style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
if(fine&&!calm){const cu=$('#cur');let x=0,y=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;cu.style.opacity=1});
(function f(){x+=(tx-x)*.18;y+=(ty-y)*.18;cu.style.transform=`translate(${x-14}px,${y-14}px)`;requestAnimationFrame(f)})();
document.addEventListener('pointerover',e=>cu.classList.toggle('big',!!e.target.closest('a,button,.card,.nd,.pc')));
/* card tilt + hero parallax + magnetic buttons */
let tc=null;document.addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(tc&&tc!==c)tc.style.transform='';tc=c;
if(c&&!c.classList.contains('rv')){const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateX(${-py*7}deg) rotateY(${px*9}deg) translateY(-4px)`}
const hi=$('.cir img');if(hi)hi.style.transform=`translate(${(e.clientX/innerWidth-.5)*-14}px,${(e.clientY/innerHeight-.5)*-10}px) scale(1.04)`;
const b=e.target.closest('.btn');$$('.btn').forEach(x=>{if(x!==b)x.style.translate=''});if(b){const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.25}px`}},{passive:true})}
/* particles */
(()=>{if(calm)return;const cv=$('#pc'),g=cv.getContext('2d');let W,H,P=[];const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(60,innerWidth/22|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}))};rs();addEventListener('resize',rs);
(function f(){g.clearRect(0,0,W,H);for(const p of P){p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H;g.fillStyle='rgba(29,233,196,.5)';g.fillRect(p.x,p.y,2,2)}
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);if(d<120){g.strokeStyle=`rgba(29,233,196,${.12*(1-d/120)})`;g.beginPath();g.moveTo(P[i].x,P[i].y);g.lineTo(P[j].x,P[j].y);g.stroke()}}
if(!document.hidden)requestAnimationFrame(f);else setTimeout(f,500)})()})();
