/* Hijri date calibrated to «حقيبة المؤمن» (Umm al-Qura + offset + announced month starts) and occasions lookup.
   Data: data/occasions.json ({items, cfg}). */
(function(){
 const MONTHS=["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];
 const KIND={birth:"ولادة",martyrdom:"استشهاد",death:"وفاة",event:"حدث",feast:"عيد",amal:"أعمال"};
 const DAY=864e5,FMT=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"numeric",year:"numeric"});
 const midday=d=>{const x=new Date(d);x.setHours(12,0,0,0);return x};
 const addDays=(g,n)=>midday(new Date(+midday(g)+n*DAY));
 const H={MONTHS,KIND,addDays,midday,items:[],cfg:{offset:0,starts:{}},
  base:{offset:0,starts:{}},marjas:{},
  /* the chosen marja (from the prayer-times settings) decides the announced month starts */
  marja(){try{return (JSON.parse(localStorage.getItem("masira.adhan")||"{}").marja)||""}catch(e){return ""}},
  userAdj(){try{return +(JSON.parse(localStorage.getItem("masira.adhan")||"{}").hijriAdj)||0}catch(e){return 0}},
  apply(){const m=H.marjas[H.marja()]&&H.marjas[H.marja()].hijri;H.cfg={offset:(m&&m.offset!=null?m.offset:H.base.offset||0)+H.userAdj(),starts:Object.assign({},H.base.starts||{},(m&&m.starts)||{})};return H.cfg},
  async load(){if(H._p)return H._p;H._p=Promise.all([fetch("data/occasions.json").then(r=>r.json()),fetch("data/adhan.json").then(r=>r.json()).catch(()=>({})),fetch("data/hilal-seed.json").then(r=>r.json()).catch(()=>null)]).then(([d,a,seed])=>{H.items=d.items;H.base=d.cfg||H.base;H.marjas=a.marjas||{};let nat=null;try{const N=window.MasiraNative;nat=N&&N.hilal&&JSON.parse(N.hilal()||"null")}catch(e){}for(const j of[seed,nat])if(j&&j.marjas)for(const[k,v]of Object.entries(j.marjas)){if(!v||!v.starts)continue;const m=H.marjas[k]=H.marjas[k]||{};m.hijri=m.hijri||{offset:0,starts:{}};m.hijri.starts=Object.assign({},m.hijri.starts||{},v.starts)}H.apply()});return H._p},
  of(g){if(window.HijriCore){HijriCore.load();return HijriCore.of(g)}g=addDays(g,H.cfg.offset||0);const p={};FMT.formatToParts(g).forEach(t=>p[t.type]=+t.value);return{y:p.year,m:p.month,d:p.day}},
  on(m,d){return H.items.filter(o=>o.m===m&&o.d===d)},
  next(from,days=90,pred=o=>o.who&&o.kind!=="event"){for(let i=0;i<=days;i++){const g=addDays(from,i),h=H.of(g),f=H.on(h.m,h.d).filter(pred)[0];if(f)return{o:f,days:i,date:g,h}}return null},
  label(h){return`${h.d} ${MONTHS[h.m-1]} ${h.y} هـ`}};
 window.Hijri=H;
})();
