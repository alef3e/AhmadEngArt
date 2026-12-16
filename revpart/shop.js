const q=s=>document.querySelector(s),el=id=>document.getElementById(id),set=(id,t)=>el(id).textContent=t;
let en=false,bag={};try{en=localStorage.revLang==='en';bag=JSON.parse(localStorage.revBag||'{}')}catch{}
const t=(f,e)=>en?e:f,n=x=>x.toLocaleString(en?'en-US':'fa-IR'),price=x=>n(x*1000)+t(' تومان',' Toman');
const makes=['BMW','Mercedes-Benz','Hyundai'],fa=['بی ام و','مرسدس بنز','هیوندای'],models=['M4','530i','C200','E350','Tucson','Santa Fe'],mf=['ام ۴','۵۳۰','سی ۲۰۰','ای ۳۵۰','توسان','سانتافه'];
const names=[['دیسک ترمز','Brake disc'],['لنت ترمز','Brake pads'],['فیلتر هوا','Air filter'],['فیلتر روغن','Oil filter'],['شمع موتور','Spark plug'],['کمک فنر','Shock absorber'],['رینگ آلومینیومی','Alloy wheel'],['چراغ جلو','Headlight'],['توربوشارژر','Turbocharger']];
const categories=[['سیستم ترمز','Brakes'],['فیلترها','Filters'],['موتور','Engine'],['تعلیق و چرخ','Suspension & wheels'],['روشنایی','Lighting']];
const products=Array.from({length:27},(_,i)=>{let k=i%9,b=(Math.floor(i/9)+k)%3,m=b*2+(k%2);return {i,k,b,m,c:[0,0,1,1,2,3,3,4,2][k],cost:Math.round([4500,2250,670,530,880,6400,15800,21400,37600][k]*[1.2,1.3,.8][b]),code:'RP-'+(1100+i)}});
const brand=i=>t(fa[i],makes[i]),car=p=>makes[p.b]+' '+models[p.m],name=p=>t(...names[p.k]),pic=p=>'<div class="pic"><div class="part" style="--x:'+p.k%3*50+'%;--y:'+Math.floor(p.k/3)*50+'%"></div></div>';
function options(id,label,arr){let e=el(id),old=e.value;e.ariaLabel=label;e.replaceChildren(new Option(label,''));arr.forEach((v,i)=>{if(v)e.add(new Option(v,i))});e.value=old;if(e.selectedIndex<0)e.selectedIndex=0}
function modelList(){options('model',t('همه مدل‌ها','All models'),models.map((m,i)=>el('make').value===''||Math.floor(i/2)==el('make').value?t(mf[i]+' · '+m,m):null))}
function language(){
 document.documentElement.lang=en?'en':'fa';document.documentElement.dir=en?'ltr':'rtl';document.title='REV PART | '+t('قطعات خودرو','Auto parts');
 set('lang',t('EN','فارسی'));set('cartname',t('سبد خرید','Cart'));set('link',t('فروشگاه قطعات','Shop parts'));
 q('h1').innerHTML=t('قطعات تخصصی<br><em>خودروی شما</em>','Precision parts.<br><em>For your car.</em>');
 set('cta',t('انتخاب خودرو　↓','Find your vehicle　↓'));set('heading',t('قطعات خودرو','Auto parts'));set('reset',t('حذف فیلترها','Clear filters'));set('toplink',t('بازگشت به بالا ↑','Back to top ↑'));
 set('note',t('فروشگاه نمایشی است. تصاویر، قیمت‌ها و تطابق قطعات با خودروها نمونه‌اند و برای خرید واقعی تأیید نشده‌اند.','Demo store. Illustrations, prices and vehicle fitment are examples and have not been verified for real purchases.'));
 options('make',t('همه برندها','All makes'),makes.map((_,i)=>brand(i)));modelList();options('category',t('همه قطعات','All categories'),categories.map(x=>t(...x)));options('sort',t('پیشنهادی','Featured'),[t('ارزان‌ترین','Price ↑'),t('گران‌ترین','Price ↓')]);
 el('query').placeholder=t('جست‌وجوی نام یا کد قطعه','Search by part or code');el('query').ariaLabel=el('query').placeholder;el('basket').ariaLabel=t('سبد خرید','Cart');el('close').ariaLabel=t('بستن','Close');render();save()
}
function norm(s){return s.toLowerCase().replace(/[ي]/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[\s‌-]/g,'')}
function render(){
 let list=products.filter(p=>[['make',p.b],['model',p.m],['category',p.c]].every(([id,i])=>el(id).value===''||el(id).value==i)&&norm([...names[p.k],car(p),fa[p.b],mf[p.m],p.code].join(' ')).includes(norm(el('query').value)));
 if(el('sort').value!=='')list.sort((a,b)=>(a.cost-b.cost)*(el('sort').value==='0'?1:-1));
 set('total',n(list.length)+t(' محصول',' products'));
 q('.grid').innerHTML=list.map(p=>'<article class="card"><button class="view" data-view="'+p.i+'">'+pic(p)+'<div class="info" style="padding-bottom:0"><b>'+name(p)+'</b><bdi class="model" dir="ltr">'+car(p)+'</bdi></div></button><div class="info" style="padding-top:0"><div class="line"><span class="price">'+price(p.cost)+'</span><button aria-label="'+t('افزودن ','Add ')+name(p)+'" class="red add" data-add="'+p.i+'">+</button></div></div></article>').join('')||'<p>'+t('قطعه‌ای پیدا نشد. فیلترها را تغییر دهید.','No parts found. Try clearing filters.')+'</p>'
}
function save(){set('count',n(Object.values(bag).reduce((a,b)=>a+b,0)));try{localStorage.revBag=JSON.stringify(bag);localStorage.revLang=en?'en':'fa'}catch{}}
const dlg=q('dialog');
function panel(title,body){set('title',title);el('body').innerHTML=body;if(!dlg.open)dlg.showModal()}
function detail(p){panel(name(p),pic(p)+'<p dir="ltr">'+car(p)+'　 /　'+p.code+'</p><b>'+price(p.cost)+'</b><p>'+el('note').textContent+'</p><button class="red wide" data-add="'+p.i+'">'+t('افزودن به سبد خرید','Add to cart')+'</button>')}
function cart(){
 let sum=0,rows=Object.keys(bag).map(i=>{let p=products[i];sum+=p.cost*bag[i];return '<div class="item"><div>'+name(p)+'<span class="model" dir="ltr">'+car(p)+'</span>'+price(p.cost*bag[i])+'</div><div class="tools" dir="ltr"><button data-sub="'+i+'">−</button>'+n(bag[i])+'<button data-add="'+i+'">+</button></div></div>'}).join('');
 panel(t('سبد خرید','Shopping cart'),rows?rows+'<p>'+t('جمع کل','Total')+'　'+price(sum)+'</p><button class="red wide" id="checkout">'+t('ثبت سفارش آزمایشی','Simulate checkout')+'</button>':'<p>'+t('سبد خرید خالی است.','Your cart is empty.')+'</p>')}
document.onclick=e=>{let b=e.target.closest('button');if(!b)return;let {add,sub,view}=b.dataset;
 if(view!=null)detail(products[view]);
 if(add!=null||sub!=null){let i=add??sub;bag[i]=(bag[i]||0)+(add!=null?1:-1);if(bag[i]<=0)delete bag[i];save();cart()}
 if(b.id==='checkout'){bag={};save();panel(t('پایان خرید آزمایشی','Demo complete'),'<p>'+t('سفارش واقعی ثبت نشد و پرداختی انجام نگرفت.','No order was placed and no payment was taken.')+'</p>')}
};
el('basket').onclick=cart;el('close').onclick=()=>dlg.close();el('lang').onclick=()=>{en=!en;language()};
el('make').onchange=()=>{el('model').value='';modelList();render()};
for(let id of ['model','category','sort','query'])el(id).oninput=render;
el('reset').onclick=()=>{for(let id of ['make','category','model','sort','query'])el(id).value='';modelList();render()};language()
