
const STORE='gradepilot_classes_v2';
const seed=[{id:'calc',name:'AP Calculus BC',method:'points',earned:974.25,possible:1127,grade:86.45},{id:'world',name:'AP World History',method:'weighted',grade:88.2,categories:[{name:'Classwork / HW',grade:99.28,weight:20},{name:'Quizzes',grade:84.49,weight:25},{name:'Tests',grade:88.39,weight:40},{name:'Finals',grade:85,weight:15}]},{id:'seminar',name:'AP Seminar',method:'manual',grade:91}];
function loadClasses(){try{let x=JSON.parse(localStorage.getItem(STORE));return x||seed}catch(e){return seed}}
function saveClasses(x){localStorage.setItem(STORE,JSON.stringify(x))}
function calcClass(c){if(c.method==='points')return c.possible>0?100*c.earned/c.possible:Number(c.grade)||0;if(c.method==='weighted'&&c.categories?.length){let w=c.categories.reduce((s,x)=>s+Number(x.weight||0),0);return w?c.categories.reduce((s,x)=>s+Number(x.grade)*Number(x.weight),0)/w:Number(c.grade)||0}return Number(c.grade)||0}
function fmt(n){return Number(n).toFixed(2)+'%'}function letter(g){return g>=90?'A':g>=80?'B':g>=70?'C':g>=60?'D':'F'}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
