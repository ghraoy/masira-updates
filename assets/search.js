/* Arabic full-text search over the three books (BM25 with light stemming), all in the browser.
   API: Corpus.load(onProgress) → Promise; Corpus.search(q,{k,books,who}) → [{b,p,score,snip}];
        Corpus.page(b,p) → text; Corpus.books → catalogue. */
(function(){
 const TASH=/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;
 const norm=t=>t.replace(TASH,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي");
 const STOP=new Set("من في على الى إلى عن ان أن إن ما لا لم لن قد ثم او أو و ف ب ل هذا هذه ذلك تلك التي الذي الذين كان كانت كما مع بعد قبل عند كل بين حتى اذا إذا هو هي هم هن انه أنه انها أنها له لها لهم به بها فيه فيها عليه عليها منه منها وقد وكان ولم ولا فان فإن الا إلا غير بل اي أي ايضا أيضا".split(" ").map(norm));
 function stem(w){
  if(w.length<=3)return w;
  for(const p of["وبال","وال","بال","كال","فال","ولل","لل","ال"])if(w.startsWith(p)&&w.length-p.length>=3){w=w.slice(p.length);break}
  if(w.length>4&&/^[وفبل]/.test(w))w=w.slice(1);
  for(const s of["هما","كما","ات","ون","ين","ان","ها","هم","هن","كم","نا","يه","ية","ه","ي"])if(w.endsWith(s)&&w.length-s.length>=3){w=w.slice(0,-s.length);break}
  return w}
 const toks=t=>norm(t).split(/[^ء-ي\w]+/).filter(w=>w.length>1&&!STOP.has(w)).map(stem);
 const C={books:[],docs:[],idx:new Map(),avg:0,ready:false,
  /* ids: which books to index (default: the core books, i.e. those without "ext"). Loads only what is missing. */
  has(ids){return C.books.length>0&&(ids||C.books.filter(b=>!b.ext).map(b=>b.id)).every(id=>C._have.has(id))},
  _have:new Set(),
  load(onProgress,ids){
   C._p=(C._p||Promise.resolve()).then(async()=>{
    if(!C.books.length)C.books=await (await fetch("data/books.json")).json();
    const want=C.books.filter(b=>(ids?ids.includes(b.id):!b.ext)&&!C._have.has(b.id));
    if(!want.length){C.ready=true;return}
    let done=0;
    await Promise.all(want.map(async bk=>{
     const pages=await (await fetch(`data/text/${bk.id}.json`)).json();
     bk._pages=new Map(pages.map(x=>[x.p,x.t]));
     for(const x of pages){if(!x.t||x.t.length<40)continue;if((x.t.match(/\.{5,}|…{2,}/g)||[]).length>=2)continue;const id=C.docs.length,tk=toks(x.t);C.docs.push({b:bk.id,p:x.p,len:tk.length,who:bk.who||null});
      const tf=new Map();for(const w of tk)tf.set(w,(tf.get(w)||0)+1);
      for(const[w,c]of tf){let l=C.idx.get(w);if(!l)C.idx.set(w,l=[]);l.push(id,c)}}
     C._have.add(bk.id);done++;onProgress&&onProgress(done/want.length)}));
    C.avg=C.docs.reduce((s,d)=>s+d.len,0)/C.docs.length;C.ready=true});
   return C._p},
  page(b,p){const bk=C.books.find(x=>x.id===b);return bk&&bk._pages?bk._pages.get(+p)||"":""},
  search(q,{k=12,books=null,who=null}={}){
   const qt=[...new Set(toks(q))];if(!qt.length)return[];
   const N=C.docs.length,sc=new Map(),k1=1.4,bb=.72;
   for(const w of qt){const l=C.idx.get(w);if(!l)continue;const df=l.length/2,idf=Math.log(1+(N-df+.5)/(df+.5));
    for(let i=0;i<l.length;i+=2){const d=C.docs[l[i]];if(books&&!books.includes(d.b))continue;if(who&&d.who&&d.who!==who)continue;
     const tf=l[i+1],s=idf*tf*(k1+1)/(tf+k1*(1-bb+bb*d.len/C.avg));sc.set(l[i],(sc.get(l[i])||0)+s)}}
   /* reward pages that contain several query words, and exact phrase hits */
   const qn=norm(q).trim();
   const out=[...sc.entries()].map(([id,s])=>{const d=C.docs[id],t=C.page(d.b,d.p),tn=norm(t);let cov=0;for(const w of qt)if(tn.includes(w))cov++;
    if(qn.length>4&&tn.includes(qn))s*=1.6;return{b:d.b,p:d.p,score:s*(.6+.4*cov/qt.length),t}}).sort((a,b)=>b.score-a.score).slice(0,k);
   for(const r of out){r.snip=C.snippet(r.t,qt);delete r.t}
   return out},
  snippet(t,qt,len=260){const tn=norm(t);let best=0,bi=0;
   for(let i=0;i<tn.length;i+=40){let c=0;const win=tn.slice(i,i+len);for(const w of qt)if(win.includes(w))c++;if(c>best){best=c;bi=i}}
   const s=Math.max(0,bi-20);return(s?"…":"")+t.slice(s,s+len).replace(/\s+/g," ")+(s+len<t.length?"…":"")},
  norm,toks};
 window.Corpus=C;
})();
