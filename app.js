{
/* ---------- constants ---------- */
const K1='budget-tracker-v1',K2='budget-tracker-v2',KT='budget-tracker-tries',KBAD='budget-tracker-damaged',ITER=600000;
const CATS=['Food','Transport','Fuel','Seed','Bills','Debt','Tithe','Offerings','Giving','Health','Shopping','Savings','Investments','Unexpected','Other'];
const INC=['Salary','Business','Side work','Gifts','Benefits','Investment income','Other income'];
/* Places money can be. Treasury bills are locked away, so income paid into them counts as invested, not as cash. */
const PLACES=[['bank','Bank account','landmark',205],['momo','Mobile money','smartphone',46],['cash','Cash','banknote',145],['tbill','Treasury bills','scroll-text',265]];
const WP=['Marriage','Building','Emergency','Family','Other'];
const SYM={GBP:'£',GHS:'₵'};
/* Icons: Lucide, ISC licence */
const IC={"calendar-clock": "<path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\"/> <path d=\"M16 2v4\"/> <path d=\"M8 2v4\"/> <path d=\"M3 10h5\"/> <path d=\"M17.5 17.5 16 16.3V14\"/> <circle cx=\"16\" cy=\"16\" r=\"6\"/>",
"calendar-check": "<path d=\"M8 2v4\"/> <path d=\"M16 2v4\"/> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/> <path d=\"M3 10h18\"/> <path d=\"m9 16 2 2 4-4\"/>",
"chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/> <path d=\"M18 17V9\"/> <path d=\"M13 17V5\"/> <path d=\"M8 17v-3\"/>",
"smartphone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"/> <path d=\"M12 18h.01\"/>",
"scroll-text": "<path d=\"M15 12h-5\"/> <path d=\"M15 8h-5\"/> <path d=\"M19 17V5a2 2 0 0 0-2-2H4\"/> <path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\"/>",
"wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>",
"circle-help": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/> <path d=\"M12 17h.01\"/>",
"store": "<path d=\"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7\"/> <path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"/> <path d=\"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4\"/> <path d=\"M2 7h20\"/> <path d=\"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7\"/>",
"hammer": "<path d=\"m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9\"/> <path d=\"m18 15 4-4\"/> <path d=\"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5\"/>",
"landmark": "<line x1=\"3\" x2=\"21\" y1=\"22\" y2=\"22\"/> <line x1=\"6\" x2=\"6\" y1=\"18\" y2=\"11\"/> <line x1=\"10\" x2=\"10\" y1=\"18\" y2=\"11\"/> <line x1=\"14\" x2=\"14\" y1=\"18\" y2=\"11\"/> <line x1=\"18\" x2=\"18\" y1=\"18\" y2=\"11\"/> <polygon points=\"12 2 20 7 4 7\"/>",
"banknote": "<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"/> <circle cx=\"12\" cy=\"12\" r=\"2\"/> <path d=\"M6 12h.01M18 12h.01\"/>",
"trending-up": "<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\"/> <polyline points=\"16 7 22 7 22 13\"/>",
"gift": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\"/> <path d=\"M12 8v13\"/> <path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\"/> <path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\"/>",
"house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>",
"receipt-text": "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"/> <path d=\"M14 8H8\"/> <path d=\"M16 12H8\"/> <path d=\"M13 16H8\"/>",
"target": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <circle cx=\"12\" cy=\"12\" r=\"6\"/> <circle cx=\"12\" cy=\"12\" r=\"2\"/>",
"sprout": "<path d=\"M7 20h10\"/> <path d=\"M10 20c5.5-2.5.8-6.4 3-10\"/> <path d=\"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z\"/> <path d=\"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z\"/>",
"bird": "<path d=\"M16 7h.01\"/> <path d=\"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20\"/> <path d=\"m20 7 2 .5-2 .5\"/> <path d=\"M10 18v3\"/> <path d=\"M14 17.75V21\"/> <path d=\"M7 18a6 6 0 0 0 3.84-10.61\"/>",
"shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/>",
"utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/> <path d=\"M7 2v20\"/> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>",
"bus": "<path d=\"M8 6v6\"/> <path d=\"M15 6v6\"/> <path d=\"M2 12h19.6\"/> <path d=\"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3\"/> <circle cx=\"7\" cy=\"18\" r=\"2\"/> <path d=\"M9 18h5\"/> <circle cx=\"16\" cy=\"18\" r=\"2\"/>",
"fuel": "<line x1=\"3\" x2=\"15\" y1=\"22\" y2=\"22\"/> <line x1=\"4\" x2=\"14\" y1=\"9\" y2=\"9\"/> <path d=\"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18\"/> <path d=\"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5\"/>",
"lightbulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/> <path d=\"M9 18h6\"/> <path d=\"M10 22h4\"/>",
"link": "<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/> <path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/>",
"hand-heart": "<path d=\"M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\"/> <path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\"/> <path d=\"m2 15 6 6\"/> <path d=\"M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z\"/>",
"heart-pulse": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/> <path d=\"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\"/>",
"shopping-bag": "<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\"/> <path d=\"M3 6h18\"/> <path d=\"M16 10a4 4 0 0 1-8 0\"/>",
"piggy-bank": "<path d=\"M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z\"/> <path d=\"M2 9v1c0 1.1.9 2 2 2h1\"/> <path d=\"M16 11h.01\"/>",
"siren": "<path d=\"M7 18v-6a5 5 0 1 1 10 0v6\"/> <path d=\"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z\"/> <path d=\"M21 12h1\"/> <path d=\"M18.5 4.5 18 5\"/> <path d=\"M2 12h1\"/> <path d=\"M12 2v1\"/> <path d=\"m4.929 4.929.707.707\"/> <path d=\"M12 12v6\"/>",
"sparkles": "<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/> <path d=\"M20 3v4\"/> <path d=\"M22 5h-4\"/> <path d=\"M4 17v2\"/> <path d=\"M5 18H3\"/>",
"briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>",
"tag": "<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/> <circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>",
"wheat": "<path d=\"M2 22 16 8\"/> <path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"/> <path d=\"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"/> <path d=\"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"/> <path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z\"/> <path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"/> <path d=\"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"/> <path d=\"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"/>",
"warehouse": "<path d=\"M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z\"/> <path d=\"M6 18h12\"/> <path d=\"M6 14h12\"/> <rect width=\"12\" height=\"12\" x=\"6\" y=\"10\"/>",
"key-round": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/> <circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>",
"book-open": "<path d=\"M12 7v14\"/> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>",
"undo-2": "<path d=\"M9 14 4 9l5-5\"/> <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>",
"repeat": "<path d=\"m17 2 4 4-4 4\"/> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/> <path d=\"m7 22-4-4 4-4\"/> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>",
"scan-face": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/> <path d=\"M8 14s1.5 2 4 2 4-2 4-2\"/> <path d=\"M9 9h.01\"/> <path d=\"M15 9h.01\"/>",
"hand-coins": "<path d=\"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17\"/> <path d=\"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\"/> <path d=\"m2 16 6 6\"/> <circle cx=\"16\" cy=\"9\" r=\"2.9\"/> <circle cx=\"6\" cy=\"5\" r=\"3\"/>",
"lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>",
"triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/> <path d=\"M12 9v4\"/> <path d=\"M12 17h.01\"/>",
"circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"m9 12 2 2 4-4\"/>",
"bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/> <path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/>",
"plus": "<path d=\"M5 12h14\"/> <path d=\"M12 5v14\"/>"};
const CAT=new Map(Object.entries({Food:['utensils',28],Transport:['bus',205],Fuel:['fuel',355],Seed:['sprout',110],Rent:['house',18],Bills:['lightbulb',46],Debt:['link',225],Tithe:['hand-coins',265],Offerings:['gift',285],Giving:['hand-heart',335],Health:['heart-pulse',350],Shopping:['shopping-bag',300],Savings:['piggy-bank',160],Investments:['trending-up',240],Unexpected:['siren',10],Other:['sparkles',185],Income:['banknote',145],Salary:['briefcase',145],Business:['store',28],'Side work':['hammer',205],Gifts:['gift',335],Benefits:['landmark',265],'Investment income':['trending-up',240],'Other income':['banknote',185]}));
const VS=[['…take up the fifth part of the land of Egypt in the seven plenteous years.','Genesis 41:34'],['The rich ruleth over the poor, and the borrower is servant to the lender.','Proverbs 22:7'],['Owe no man any thing, but to love one another.','Romans 13:8'],['I know both how to be abased, and I know how to abound.','Philippians 4:12'],['I have learned, in whatsoever state I am, therewith to be content.','Philippians 4:11'],['There is treasure to be desired and oil in the dwelling of the wise; but a foolish man spendeth it up.','Proverbs 21:20'],['Go to the ant, thou sluggard; consider her ways, and be wise.','Proverbs 6:6'],['Honour the Lord with thy substance, and with the firstfruits of all thine increase.','Proverbs 3:9'],['He that is faithful in that which is least is faithful also in much.','Luke 16:10'],['The thoughts of the diligent tend only to plenteousness; but of every one that is hasty only to want.','Proverbs 21:5'],['But godliness with contentment is great gain.','1 Timothy 6:6'],['For where your treasure is, there will your heart be also.','Matthew 6:21'],['A good man leaveth an inheritance to his children’s children.','Proverbs 13:22']];
const TABS={ov:['house','Home'],tx:['receipt-text','Entries'],bd:['target','Budgets'],gl:['sprout','Goals'],jo:['bird','Faith'],wm:['shield','Watchman']};

/* ---------- small helpers ---------- */
const $=id=>document.getElementById(id),val=id=>$(id)?.value??'';
class Raw{constructor(s){this.s=s}toString(){return this.s}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const out=x=>x instanceof Raw?x.s:Array.isArray(x)?x.map(out).join(''):x==null||x===false?'':esc(x);
/* Every value placed in h`…` is escaped unless it is itself h`…`. Always build markup with it. */
const h=(p,...v)=>new Raw(p.reduce((a,s,i)=>a+out(v[i-1])+s));
const uid=()=>[...crypto.getRandomValues(new Uint8Array(9))].map(b=>b.toString(36)).join('');
const p2=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const td=()=>ymd(new Date()),thisMon=()=>td().slice(0,7);
const shift=(m,n)=>{const[y,k]=m.split('-').map(Number);return ymd(new Date(y,k-1+n,1)).slice(0,7)};
const dim=m=>{const[y,k]=m.split('-').map(Number);return new Date(y,k,0).getDate()};
const dfmt=(s,o)=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d||1).toLocaleDateString('en-GB',o)};
const r2=n=>Math.round((n+Number.EPSILON)*100)/100||0;
const num=id=>{const n=parseFloat(val(id));return Number.isFinite(n)?r2(n):NaN};

/* ---------- state ---------- */
const blank=()=>({v:2,tx:[],bud:{},goals:[],rec:[],store:[],storeMode:'',debts:[],notes:{},cats:[],incCats:[],open:null,disp:'GBP',rate:15,lockAfter:60,lastBackup:'',snooze:'',days:[],invVal:null,places:[],moves:[],bills:[],pay:{every:'month',day:27,date:'',next:'',keep:0,cur:'GBP'},reviews:[]});
let S=blank(),V=null,key=null,tab='ov',mon=thisMon(),editId=null,vo=0,undo=null,broken=false,locked=false,query='',kind='all',pending=null,q=Promise.resolve();

/* Rebuilds data field by field, so a damaged or hostile backup cannot carry anything unexpected in. */
function normalise(d){
  if(!d||typeof d!=='object'||!Array.isArray(d.tx))throw Error('format');
  const s=blank(),seen=new Set(),arr=x=>Array.isArray(x)?x:[],str=(x,n=200)=>typeof x==='string'||typeof x==='number'?String(x).slice(0,n):'';
  const n=x=>{x=Number(x);return Number.isFinite(x)&&Math.abs(x)<1e12?r2(x):0},rate=x=>Number(x)>0&&Number(x)<1e6?Number(x):s.rate;
  const id=x=>{x=str(x,40);if(!/^[\w-]+$/.test(x)||seen.has(x))x=uid();seen.add(x);return x};
  const ref=x=>/^[\w-]{1,40}$/.test(str(x))?str(x):undefined;
  const cur=x=>x==='GHS'?'GHS':'GBP',date=x=>/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(x)?x:null;
  const month=x=>/^20\d\d-(0[1-9]|1[0-2])$/.test(x)?x:null,type=x=>['exp','inc','wd'].includes(x)?x:'exp';
  s.rate=rate(d.rate);s.disp=cur(d.disp);
  for(const t of arr(d.tx)){if(!t||!date(t.date)||!(n(t.amt)>0))continue;
    s.tx.push({id:id(t.id),type:type(t.type),amt:n(t.amt),cur:cur(t.cur),rate:rate(t.rate),cat:str(t.cat,40)||'Other',note:str(t.note),purpose:str(t.purpose,40),date:t.date,rid:ref(t.rid),debtId:ref(t.debtId),goalId:ref(t.goalId),place:ref(t.place),billId:ref(t.billId),billDue:date(t.billDue)||undefined,payday:t.payday===true&&t.type==='inc'||undefined})}
  for(const[c,b]of Object.entries(d.bud||{}))if(c!=='__proto__'&&b&&n(b.amt)>0)s.bud[str(c,40)]={amt:n(b.amt),cur:cur(b.cur)};
  for(const g of arr(d.goals))if(g&&n(g.target)>0)s.goals.push({id:id(g.id),name:str(g.name)||'Goal',target:n(g.target),saved:Math.max(0,n(g.saved)),cur:cur(g.cur),by:month(g.by)||''});
  for(const r of arr(d.rec))if(r&&n(r.amt)>0&&month(r.last))s.rec.push({id:id(r.id),type:type(r.type),amt:n(r.amt),cur:cur(r.cur),cat:str(r.cat,40)||'Other',note:str(r.note),purpose:str(r.purpose,40),day:Math.min(31,Math.max(1,Math.round(n(r.day))||1)),last:r.last,goalId:ref(r.goalId),place:ref(r.place),payday:r.payday===true||undefined});
  for(const x of arr(d.store))if(x&&date(x.date)&&n(x.amt))s.store.push({id:id(x.id),date:x.date,amt:n(x.amt),cur:cur(x.cur),rate:rate(x.rate),note:str(x.note)});
  for(const x of arr(d.places))if(x&&ref(x.id)&&str(x.name).trim())s.places.push({id:id(x.id),name:str(x.name,40).trim()});
  for(const x of arr(d.moves))if(x&&date(x.date)&&n(x.amt)>0)s.moves.push({id:id(x.id),date:x.date,amt:n(x.amt),cur:cur(x.cur),rate:rate(x.rate),from:ref(x.from)||'',to:ref(x.to)||''});
  const day=x=>Math.min(31,Math.max(1,Math.round(n(x))||27));
  for(const x of arr(d.bills))if(x&&n(x.amt)>0&&str(x.name).trim())s.bills.push({id:id(x.id),name:str(x.name,60).trim(),cat:str(x.cat,40)||'Bills',amt:n(x.amt),cur:cur(x.cur),every:['week','month','year','once'].includes(x.every)?x.every:'month',day:day(x.day),next:date(x.next)||'',place:ref(x.place)});
  if(d.pay&&typeof d.pay==='object'){const e=['month','week','2week','vary'].includes(d.pay.every)?d.pay.every:'month',k=date(d.pay.date)||'';s.pay={every:(e==='week'||e==='2week')&&!k?'month':e,day:day(d.pay.day),date:k,next:date(d.pay.next)||'',keep:Math.max(0,n(d.pay.keep)),cur:cur(d.pay.cur)}}
  s.reviews=[...new Set(arr(d.reviews).filter(date))].sort();
  for(const x of arr(d.debts))if(x&&n(x.orig)>0)s.debts.push({id:id(x.id),name:str(x.name)||'Debt',orig:n(x.orig),bal:Math.min(n(x.orig),Math.max(0,n(x.bal))),cur:cur(x.cur)});
  for(const[m,t]of Object.entries(d.notes||{}))if(month(m)&&str(t))s.notes[m]=str(t,20000);
  for(const k of['cats','incCats'])s[k]=[...new Set(arr(d[k]).map(c=>str(c,40).trim()).filter(Boolean))];
  if(d.open&&Number.isFinite(Number(d.open.amt))){s.open={amt:n(d.open.amt),cur:cur(d.open.cur),rate:rate(d.open.rate),by:[]};for(const x of arr(d.open.by))if(x&&ref(x.id)&&n(x.amt)&&!s.open.by.some(y=>y.id===x.id))s.open.by.push({id:x.id,amt:n(x.amt),cur:cur(x.cur)})}
  if(d.invVal&&n(d.invVal.amt)>=0)s.invVal={amt:n(d.invVal.amt),base:n(d.invVal.base),cur:cur(d.invVal.cur),date:date(d.invVal.date)||td()};
  s.storeMode=['add','ignore'].includes(d.storeMode)?d.storeMode:'';
  s.lockAfter=[0,60,300].includes(d.lockAfter)?d.lockAfter:60;
  s.days=[...new Set(arr(d.days).filter(date))].sort();
  s.lastBackup=date(d.lastBackup)||'';s.snooze=date(d.snooze)||'';
  return s;
}

/* ---------- encryption: PBKDF2-SHA256 wraps a random AES-256-GCM data key ---------- */
const sub=globalThis.crypto?.subtle,te=new TextEncoder(),tdc=new TextDecoder();
const b64=b=>{let s='';for(const x of new Uint8Array(b))s+=String.fromCharCode(x);return btoa(s)},ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
async function kek(pass,salt,it){if(!(it>=1e5&&it<=2e6))throw Error('format');const k=await sub.importKey('raw',te.encode(pass.normalize('NFKC')),'PBKDF2',false,['deriveKey']);
  return sub.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:it},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function seal(k,bytes){const i=rnd(12);return{i:b64(i),c:b64(await sub.encrypt({name:'AES-GCM',iv:i},k,bytes))}}
const unseal=(k,o)=>sub.decrypt({name:'AES-GCM',iv:ub(o.i)},k,ub(o.c));
async function passSeal(pass,bytes){const s=rnd(16);return{s:b64(s),it:ITER,...await seal(await kek(pass,s,ITER),bytes)}}
const passUnseal=async(pass,o)=>unseal(await kek(pass,ub(o.s),o.it),o);
async function makeVault(pass,recovery){
  const k=await sub.generateKey({name:'AES-GCM',length:256},true,['encrypt','decrypt']),rawKey=await sub.exportKey('raw',k);
  const meta={v:2,enc:1,num:/^\d+$/.test(pass),pw:await passSeal(pass,rawKey),rk:await passSeal(recovery,rawKey)};
  return{meta,key:await sub.importKey('raw',rawKey,'AES-GCM',false,['encrypt','decrypt'])}
}
async function openVault(secret,slot){const k=await sub.importKey('raw',await passUnseal(secret,V[slot]),'AES-GCM',false,['encrypt','decrypt']);
  return{k,data:normalise(JSON.parse(tdc.decode(await unseal(k,V))))}}
function newKey(){const A='ABCDEFGHJKMNPQRSTVWXYZ23456789',o=[];while(o.length<25){const b=rnd(1)[0];if(b<240)o.push(A[b%30])}return o.join('').match(/.{5}/g).join('-')}

/* ---------- Face ID: a passkey on this phone gives a secret (WebAuthn PRF) that wraps the same data key ---------- */
let fidOK=false,fidRaw=null;
const fidReady=(async()=>{try{fidOK=!!sub&&self===top&&location.protocol!=='file:'&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch{}})();
const fidName=/iPhone/.test(navigator.userAgent)?'Face ID':'Face ID or fingerprint';
async function fidKey(prf){const k=await sub.importKey('raw',prf,'HKDF',false,['deriveKey']);return sub.deriveKey({name:'HKDF',hash:'SHA-256',salt:new Uint8Array(32),info:te.encode('budget-tracker-unlock')},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function fidAsk(id,salt){pickUntil=Date.now()+7e4;const c=await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:'public-key',id,transports:['internal']}],hints:['client-device'],userVerification:'required',timeout:6e4,extensions:{prf:{eval:{first:salt}}}}});
  pickUntil=0;const x=c.getClientExtensionResults().prf?.results?.first;if(!x)throw Error('prf');return x}
async function fidMake(){const salt=rnd(32);pickUntil=Date.now()+7e4;
  const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Budget Tracker'},user:{id:rnd(16),name:'Budget Tracker',displayName:'Budget Tracker'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'preferred',userVerification:'required'},timeout:6e4,extensions:{prf:{eval:{first:salt}}}}});
  pickUntil=0;const x=c.getClientExtensionResults().prf;if(!x?.enabled&&!x?.results?.first)throw Error('prf');return{id:new Uint8Array(c.rawId),salt,prf:x.results?.first}}
async function fidFinish(o,prf){const w=await seal(await fidKey(prf),fidRaw);fidRaw=null;V.fid={id:b64(o.id),s:b64(o.salt),...w};save();await q;lkOff();render();toast(fidName+' is on. Your passcode still works too.')}
const fidErr=e=>e?.message==='prf'?`This device cannot unlock encrypted records with ${fidName}. It needs iOS 18 or later, with the passkey saved in Apple Passwords. Your passcode still works.`:`${fidName} was cancelled. Try again, or use your passcode.`;

/* ---------- storage ---------- */
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},del=k=>{try{localStorage.removeItem(k)}catch{}};
let seen=get(K2);
function put(v){try{localStorage.setItem(K2,v);seen=v;broken=false}catch{if(!broken){broken=true;toast('This browser is not saving. Make a backup now.')}}}
function save(){
  if(locked)return;const text=JSON.stringify(S);
  if(!V){put(text);return}
  const k=key,m=V;q=q.then(async()=>{const o=await seal(k,te.encode(text));if(V===m){Object.assign(m,o);put(JSON.stringify(m))}}).catch(()=>toast('That change was not saved. Try again.'));
}
const commit=(msg,back)=>{save();render();if(msg)toast(msg,back)};
/* Run a change that can be undone from the toast. */
function undoable(msg,fn){const before=structuredClone(S);fn();undo=()=>{S=before;commit('Undone')};commit(msg,true)}

/* ---------- money ---------- */
const conv=(a,from,rate)=>from===S.disp?a:from==='GBP'?a*rate:a/rate;
const cv=(a,c)=>conv(a,c,S.rate),tv=x=>conv(x.amt,x.cur,x.rate||S.rate);
const sm=a=>r2(a.reduce((s,x)=>s+tv(x),0));
const n2=a=>Math.abs(a).toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2});
const fc=(a,c)=>(r2(a)<0?'−':'')+SYM[c]+n2(r2(a)),f=a=>fc(a,S.disp);
const short=a=>SYM[S.disp]+(a>=10000?(a/1000).toFixed(a>=100000?0:1)+'K':Math.round(a).toLocaleString('en-GB'));
const inMon=(m=mon)=>S.tx.filter(t=>t.date.startsWith(m));
const isSav=t=>t.type==='exp'&&t.cat==='Savings',toBill=t=>t.type==='inc'&&t.place==='tbill',isInv=t=>t.type==='exp'&&t.cat==='Investments'||toBill(t),isLiv=t=>t.type==='exp'&&t.cat!=='Savings'&&t.cat!=='Investments',isInc=t=>t.type==='inc',isWd=t=>t.type==='wd'&&t.cat!=='Investments',isInvOut=t=>t.type==='wd'&&t.cat==='Investments';
/* Money still in investments, in one currency, and what it is worth: the last value entered plus anything put in or taken out since. */
const invNet=c=>r2(S.tx.reduce((a,t)=>a+(isInv(t)?1:isInvOut(t)?-1:0)*(isInv(t)||isInvOut(t)?inCur(t,c):0),0));
const invWorth=()=>S.invVal?r2(Math.max(0,S.invVal.amt+invNet(S.invVal.cur)-S.invVal.base)):null;
const storeOn=()=>S.storeMode==='add'?S.store:[];
/* The starting balance: an amount for each place, plus any amount with no place (open.amt). */
const openBy=()=>(S.open?.by||[]).map(x=>({...x,rate:S.open.rate})),openAll=()=>S.open?tv(S.open)+openBy().reduce((a,x)=>a+tv(x),0):0;
const cashTo=(m,incl)=>{const t=S.tx.filter(x=>incl?x.date.slice(0,7)<=m:x.date.slice(0,7)<m);return r2(openAll()+sm(t.filter(x=>x.type!=='exp'&&!toBill(x)))-sm(t.filter(x=>x.type==='exp')))};
/* Cash in each place at the end of a month. '' holds whatever has no place yet, so the places always add up to the cash balance. */
const places=()=>[...PLACES,...S.places.map(p=>[p.id,p.name,'wallet',80])];
const placeOf=id=>places().find(p=>p[0]===id);
function byPlace(m,to){const o=new Map([['',S.open?tv(S.open):0]]),add=(id,a)=>{id=id!=='tbill'&&placeOf(id)?id:'';o.set(id,(o.get(id)||0)+a)};for(const x of openBy())add(x.id,tv(x));
  for(const t of S.tx)if(t.date.slice(0,7)<=m&&!toBill(t)&&!(to&&t.date>to))add(t.place,t.type==='exp'?-tv(t):tv(t));
  for(const x of S.moves)if(x.date.slice(0,7)<=m){add(x.from,-tv(x));add(x.to,tv(x))}
  return new Map([...o].map(([k,v])=>[k,r2(v)]))}
/* Money sorted by hand out of "Not sorted yet" may be the same money the starting balance now places. Take back only what was sorted beyond what was there. */
function trimMoves(){const out=S.moves.filter(x=>!x.from||x.from!=='tbill'&&!placeOf(x.from)),un=byPlace('9999-12').get('')||0;if(!out.length)return;
  const keep=S.moves;S.moves=[];const base=byPlace('9999-12').get('')||0;S.moves=keep;let cut=r2(Math.min(0,base)-un);if(cut<=0)return;
  const own=new Set((S.open?.by||[]).map(x=>x.id));for(const x of out.reverse().sort((a,b)=>own.has(b.to)-own.has(a.to))){if(cut<=0)break;const v=tv(x),k=Math.min(cut,v);x.amt=k>=v-.005?0:r2(x.amt*(1-k/v));cut=r2(cut-k)}
  S.moves=S.moves.filter(x=>x.amt>0)}
const lastPlace=type=>{const t=S.tx.findLast(x=>x.type===type&&x.place&&placeOf(x.place));return t?t.place:''};
const pot=m=>{const t=S.tx.filter(x=>x.date.slice(0,7)<=m);return r2(sm(t.filter(isSav))-sm(t.filter(isWd))+sm(storeOn().filter(x=>x.date.slice(0,7)<=m)))};
function byCat(m,test){const o=new Map();for(const t of inMon(m))if(test(t))o.set(t.cat,(o.get(t.cat)||0)+tv(t));return o}
function avgSpend(){const v=[1,2,3].map(i=>sm(inMon(shift(mon,-i)).filter(isLiv))).filter(x=>x>0);return v.length?v.reduce((a,b)=>a+b,0)/v.length:0}
const allCats=()=>[...new Set([...CATS,...S.cats,...Object.keys(S.bud),...S.tx.filter(t=>t.type==='exp').map(t=>t.cat)])];
function genRec(){let n=0;const now=td();for(const r of S.rec)for(;;){const m=shift(r.last,1),dt=m+'-'+p2(Math.min(r.day,dim(m)));if(dt>now)break;const t={id:uid(),type:r.type,amt:r.amt,cur:r.cur,rate:S.rate,cat:r.cat,note:r.note,purpose:r.purpose,date:dt,rid:r.id,goalId:r.goalId,place:r.place,payday:r.payday};S.tx.push(t);goalShift(t,1);r.last=m;n++}return n}
const onDay=(m,day)=>m+'-'+p2(Math.min(day,dim(m))),gapDays=(a,b)=>{const u=x=>{const[y,m,d]=x.split('-').map(Number);return Date.UTC(y,m-1,d)};return Math.round((u(b)-u(a))/864e5)};
/* Paydays follow the usual rule, but real pay moves. An income entry marked as regular pay settles the payday it is near, early or late,
   and S.pay.next moves one payday without changing the rule. When pay varies, plan to the end of the month. */
const payStep=()=>S.pay.every==='week'?7:14,payNear=()=>({week:3,'2week':5}[S.pay.every]||12);
const ruleAfter=t=>{const p=S.pay,m=t.slice(0,7);if(p.every==='vary')return shift(m,1)+'-01';
  if(p.every==='month'){const d=onDay(m,p.day);return d>t?d:onDay(shift(m,1),p.day)}
  const st=payStep();return back(p.date,-st*(Math.floor(gapDays(p.date,t)/st)+1))};
const lastPaid=()=>S.tx.reduce((a,x)=>x.payday&&isInc(x)&&x.date<=td()&&x.date>a?x.date:a,'');
function nextPay(){const t=td();if(S.pay.next>t)return S.pay.next;
  const d=ruleAfter(t),g=lastPaid();return S.pay.every!=='vary'&&g&&gapDays(g,d)<=payNear()?ruleAfter(d):d}
/* The payday that has come without any pay being logged, or '' when nothing is waited for. */
function payWait(){const t=td(),p=S.pay;if(p.next>t)return'';let d=p.next;
  if(!d){if(p.every==='vary')return'';d=p.every==='month'?onDay(thisMon(),p.day):back(ruleAfter(t),payStep());if(d>t)d=onDay(shift(thisMon(),-1),p.day)}
  const from=back(d,payNear());return gapDays(d,t)>10||S.tx.some(x=>isInc(x)&&x.date<=t&&x.date>=from&&(x.payday||x.cat==='Salary'||x.cat==='Income'))?'':d}
const billAfter=(b,d)=>b.every==='once'?'':b.every==='week'?back(d,-7):onDay(shift(d.slice(0,7),b.every==='year'?12:1),b.day);
/* Everything due before a date: bills waiting to be paid (late ones too) and monthly repeats that log themselves. */
function due(before){const o=[];
  for(const b of S.bills)for(let d=b.next,n=0;d&&d<before&&n<60;d=billAfter(b,d),n++)o.push({bill:b.id,first:!n,type:'exp',name:b.name,cat:b.cat,amt:b.amt,cur:b.cur,rate:S.rate,date:d});
  for(const r of S.rec)for(let m=shift(r.last,1),n=0;onDay(m,r.day)<before&&n<60;m=shift(m,1),n++)o.push({rec:r.id,type:r.type,place:r.place,name:r.note||r.cat,cat:r.cat,amt:r.amt,cur:r.cur,rate:S.rate,date:onDay(m,r.day)});
  return o.sort((a,b)=>a.date.localeCompare(b.date))}
/* What can go today: cash in hand, less everything due before payday and the amount kept back, shared over the days left. */
const PLANNED=new Set(['Bills','Debt','Tithe','Offerings','Giving','Seed']);
function safe(){
  const t=td(),pay=nextPay(),days=gapDays(t,pay),held=due(pay),past=S.tx.filter(x=>x.date<=t&&!toBill(x)),cash=r2(openAll()+sm(past.filter(x=>x.type!=='exp'))-sm(past.filter(x=>x.type==='exp')));
  const bills=sm(held.filter(x=>x.type==='exp')),later=S.tx.filter(x=>x.type==='exp'&&x.date>t&&x.date<pay),plan=sm(later),keep=r2(cv(S.pay.keep,S.pay.cur)),left=r2(cash-bills-plan-keep);
  const spent=sm(S.tx.filter(x=>x.date===t&&isLiv(x)&&!x.billId&&!x.rid&&!PLANNED.has(x.cat))),today=r2((left+spent)/days-spent);
  let bal=cash,short=null;for(const x of[...held,...later.map(x=>({...x,name:x.note||x.cat}))].sort((a,b)=>a.date.localeCompare(b.date))){if(x.type==='exp')bal-=tv(x);else if(!toBill(x))bal+=tv(x);if(bal<-.005&&x.type==='exp'&&!short)short={name:x.name,date:x.date,by:r2(-bal)}}
  return{t,pay,days,cash,bills,plan,keep,left,spent,today,short}}
/* A savings entry can belong to a goal. Adding, editing or deleting the entry moves the goal by the same amount. */
const goalOf=t=>t.goalId&&(isSav(t)||isWd(t))?S.goals.find(g=>g.id===t.goalId):null;
const inCur=(t,c)=>t.cur===c?t.amt:t.cur==='GBP'?t.amt*(t.rate||S.rate):t.amt/(t.rate||S.rate);
function goalShift(t,sign){const g=goalOf(t);if(g)g.saved=r2(Math.max(0,g.saved+sign*(isWd(t)?-1:1)*inCur(t,g.cur)))}
/* A debt payment entry and its debt move together. */
function debtShift(t,sign){const d=t.debtId&&S.debts.find(x=>x.id===t.debtId);if(d)d.bal=r2(Math.min(d.orig,Math.max(0,d.bal+sign*t.amt)))}

/* ---------- the field: one stalk of wheat for each day tended ---------- */
const tended=()=>new Set([...S.days,...S.tx.filter(t=>!t.rid).map(t=>t.date)]);
const back=(d,n)=>{const[y,m,k]=d.split('-').map(Number);return ymd(new Date(y,m-1,k-n))};
function streak(){const s=tended(),t=td();let d=s.has(t)?t:back(t,1),n=0;while(s.has(d)){n++;d=back(d,1)}return n}
const phase=()=>{const x=new Date().getHours();return x<5||x>=20?'night':x<8?'dawn':x<17?'day':'dusk'};
const greet=()=>{const x=new Date().getHours();return x<5?'Still awake?':x<12?'Good morning':x<17?'Good afternoon':'Good evening'};
const SKY={dawn:'#2f4a86',day:'#14618f',dusk:'#1d3a63',night:'#081627'};
/* kinds: one letter per day. w wheat, n new wheat, s small sprout, t today and waiting, f still to come */
function scene(kinds,sheaves=0){
  const n=kinds.length,rows=[[],[],[]];
  kinds.forEach((k,i)=>{const row=[1,0,2][i%3],x=(14+i/(n-1)*372).toFixed(1),y=262+row*13,z=(.82+row*.12).toFixed(2);
    rows[row].push(k==='f'?`<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.4" class="soil"/>`:`${k==='t'?`<circle class="ring" cx="${x}" cy="${y-10}" r="13"/>`:''}<g transform="translate(${x} ${y}) scale(${z})"><use href="#${k==='w'||k==='n'?'wh':'sp'}"${k==='n'?' class="grow"':''}/></g>`)});
  const stars=[[30,34],[66,72],[24,120],[118,96],[176,118],[232,92],[372,130],[262,136],[92,146],[150,150]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1:1.7}"/>`).join('');
  const sh=Array.from({length:sheaves},(_,i)=>`<use href="#sh" x="${283-i*13}" y="${197+(i%2)*3}"/>`).join('');
  return new Raw(`<svg class="scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
<g id="wh"><path d="M0 0C1-20-1-34 0-50" class="stem"/><path d="M0-14C-7-18-10-25-10-32-4-29-1-22 0-14Z" class="leaf"/>${[0,1,2,3].map(i=>`<ellipse cx="-3.6" cy="${-48-i*6.2}" rx="2.7" ry="4.6" transform="rotate(-24 -3.6 ${-48-i*6.2})" class="gr"/><ellipse cx="3.6" cy="${-48-i*6.2}" rx="2.7" ry="4.6" transform="rotate(24 3.6 ${-48-i*6.2})" class="gd"/>`).join('')}<ellipse cx="0" cy="-73" rx="2.5" ry="5" class="gr"/></g>
<g id="sp"><path d="M0 0V-9" class="sprs"/><path d="M0-8C-7-8-9-12-9-16-3-16 0-13 0-8ZM0-9C6-9 8-13 8-17 3-17 0-14 0-9Z" class="spr"/></g>
<g id="sh"><path d="M-7 0C-3-7-3-9-8-17H8C3-9 3-7 7 0Z" class="gr"/><path d="M-4-8H4" class="tie"/></g></defs>
<g class="stars">${stars}</g><g class="orb"><circle r="46" class="halo"/><circle r="24" class="disc"/></g>
<path d="M0 190C60 158 120 172 180 178 250 186 300 140 400 166V300H0Z" class="h1"/>
<path d="M0 214C80 188 160 206 230 202 300 197 350 184 400 194V300H0Z" class="h2"/>
<g transform="translate(330 196)"><path d="M-26 0V-30L0-48 26-30V0Z" class="barn"/><path d="M0-48 26-30V0H8V-30Z" class="barnd"/><path d="M-31-27 0-52 31-27" class="roof"/><path d="M-9 0V-18H9V0Z" class="door"/><circle cy="-31" r="4" class="door"/></g>${sh}
<path d="M0 238C90 222 190 236 270 230 330 226 370 222 400 226V300H0Z" class="h3"/><path d="M0 262C100 250 220 262 400 250M0 282C120 270 240 284 400 272" class="fur"/>
${rows.map((g,i)=>`<g class="sway s${i}">${g.join('')}</g>`).join('')}</svg>`)}
let grew=false;
function field(){
  const s=tended(),first=[...s].sort()[0]||td(),t=td(),n=dim(mon);let c=0,past=0;
  const k=Array.from({length:n},(_,i)=>{const d=mon+'-'+p2(i+1);if(s.has(d)){c++;if(d<=t)past++;return d===t&&grew?'n':'w'}if(d===t)return't';if(d>t||d<first)return'f';past++;return's'});grew=false;
  const cover=avgSpend()?Math.max(0,Math.min(6,Math.floor(pot(mon)/avgSpend()))):0;
  return{art:scene(k,cover),c,cover}}
const quickCats=()=>{const o=new Map(),from=back(td(),60);for(const t of S.tx)if(isLiv(t)&&!t.rid&&t.date>=from)o.set(t.cat,(o.get(t.cat)||0)+1);return[...new Set([...[...o].sort((a,b)=>b[1]-a[1]).map(x=>x[0]),'Food','Transport','Shopping','Bills'])].slice(0,4)};
function tend(){
  const s=tended(),t=td(),done=s.has(t),n=streak(),last=[...s].filter(d=>d<t).sort().pop(),gap=last?Math.round((new Date(t)-new Date(last))/864e5):0;
  return h`<div class="card tend"><h2>${done?svg('circle-check'):svg('sprout')}${done?'Today is tended':'What did today look like?'}</h2>
<p>${done?(n>1?`${n} days in a row. Anything else to add?`:'Your field grew by one. Anything else to add?'):gap>2?h`Your last visit was ${gap} days ago. Start again with today. <i>“They are new every morning: great is thy faithfulness.”</i> (Lamentations 3:23)`:n>1?`${n} days in a row so far. Tap what you spent on, and today’s wheat will grow.`:'Tap what you spent on, and today’s wheat will grow.'}</p>
<div class="picks">${quickCats().map(c=>h`<button data-act="pick" data-i="${c}">${icon(c)}${c}</button>`)}</div><div class="row">${done?'':btn('nospend','Nothing today')}${btn('add','+ Something else','gold')}</div></div>`}

/* ---------- view pieces ---------- */
const opts=(list,sel)=>list.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return h`<option value="${v}"${v===sel?h` selected`:''}>${l}</option>`});
const curSel=(id,sel=S.disp)=>h`<select id="${id}" class="fit" aria-label="Currency">${opts(Object.keys(SYM).map(c=>[c,SYM[c]+' '+c]),sel)}</select>`;
const money=(id,ph,v='')=>h`<input id="${id}" type="number" inputmode="decimal" step="0.01" min="0" placeholder="${ph}" aria-label="${ph}" value="${v}">`;
const bar=(p,cls='')=>h`<div class="bar ${cls}"><i style="width:${Math.max(0,Math.min(100,p||0)).toFixed(1)}%"></i></div>`;
const btn=(act,label,cls='',arg='')=>h`<button type="button" class="${cls}" data-act="${act}" data-i="${arg}">${label}</button>`;
const xb=(act,id,label)=>h`<button type="button" class="x" data-act="${act}" data-i="${id}" aria-label="${label}">×</button>`;
const svg=n=>new Raw(`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`);
const tile=(n,hue)=>h`<span class="ic" style="--h:${hue}">${svg(n)}</span>`;
const icon=c=>tile(...(CAT.get(c)||['tag',80]));

function monBar(){return h`<div class="mon"><button data-act="mon" data-i="-1" aria-label="Previous month">‹</button><button class="lab" data-act="today" title="Back to this month">${dfmt(mon,{month:'long',year:'numeric'})}</button><button data-act="mon" data-i="1" aria-label="Next month">›</button></div>`}
function verse(){const v=VS[(Math.floor(Date.now()/864e5)+vo)%VS.length];return h`<div class="card word">${svg('wheat')}<p>Word for today</p><p class="verse">“${v[0]}”</p><div class="split"><b class="m">${v[1]} (KJV)</b>${btn('verse','Next','link')}</div></div>`}
function season(inc,liv){
  if(!inc&&!liv)return h`<div class="card"><h2>${svg('wheat')}Begin the month</h2><p>Log your income first. Plan, then spend. Joseph prepared in the good years before the lean ones came.</p></div>`;
  const d=inc-liv;return h`<div class="card"><h2>${svg('wheat')}${d>=0?'A season of abounding':'A season of abasing'}</h2><p>${d>=0?`You have ${f(d)} of margin. Joseph stored in the good years. Set aside your fifth (${f(inc*.2)}) before it is spent. See the Faith tab.`:`You are ${f(-d)} over this month. Paul learned contentment in every state. Trim what you can, trust God, and draw on the storehouse only if you must.`}</p></div>`}
function storeAsk(){if(!S.store.length||S.storeMode)return'';return h`<div class="card warn"><h2>${svg('warehouse')}One question about your storehouse</h2><p>Older storehouse entries total ${f(sm(S.store))}. They were kept apart from your Savings entries, so the app cannot tell if both record the same money. Is this money separate from your Savings entries?</p><div class="row">${btn('store','Yes, count it','', 'add')}${btn('store','No, same money','','ignore')}</div></div>`}
function backupAsk(){const now=td(),old=ymd(new Date(Date.now()-30*864e5));if(S.tx.length<5||S.lastBackup>old||S.snooze>now)return'';return h`<div class="card warn"><h2>${svg('shield')}${S.lastBackup?'Your backup is over 30 days old':'You have no backup yet'}</h2><p>Your records exist only in this browser. Clearing its data deletes them.</p><div class="row">${btn('backup','Back up now')}${btn('snooze','Remind me in a week')}</div></div>`}

function placeCard(now){
  const m=byPlace(mon),used=[...places().filter(p=>p[0]!=='tbill'&&(m.has(p[0])||['bank','momo','cash'].includes(p[0])||S.places.some(x=>x.id===p[0])))],un=m.get('')||0,bills=sm(inMon().filter(toBill)),opt=[...used.map(p=>[p[0],p[1]])],mv=S.moves.filter(x=>x.date.startsWith(mon)).slice(-5).reverse(),nm=id=>id!=='tbill'&&placeOf(id)?.[1]||'Not sorted yet';
  const row=(i,u,n,a)=>h`<div class="li">${tile(i,u)}<span class="g">${n}</span><span class="amt ${a<0?'neg':''}">${f(a)}</span></div>`;
  return h`<div class="card" id="plc"><h2>${svg('wallet')}Where your cash is</h2>${used.map(p=>row(p[2],p[3],p[1],m.get(p[0])||0))}${un?row('circle-help',185,'Not sorted yet',un):''}${now&&un>0?h`<div id="sortall"><p><b>Where is this ${f(un)}?</b> If it is all in one place, tap it. If it is split, use Move money below.</p><div class="chips">${opt.map(([a,b])=>h`<button data-act="sortAll" data-i="${a}">${b}</button>`)}</div></div>`:''}<dl><div class="sum"><dt>Cash balance</dt><dd>${f(cashTo(mon,1))}</dd></div></dl>
${bills?h`<p>${f(bills)} of this month’s income went into Treasury bills. Find it under Money put to work in the Faith tab.</p>`:''}
${now?h`<details id="pld"><summary>Set a balance or move money</summary>
<p><b>Set a balance.</b> Type what is really there, and the app sorts the rest.</p><div class="row"><select id="spl" aria-label="Place">${opts(opt)}</select></div><div class="row"><input id="spa" type="number" inputmode="decimal" step="0.01" placeholder="Amount there" aria-label="Amount there now">${curSel('spc')}${btn('setPlace','Save','fit')}</div>
<p><b>Move money,</b> such as taking cash out of mobile money.</p><div class="row"><select id="mf" aria-label="From">${opts([...(un>0?[['','From Not sorted yet']]:[]),...opt.map(([a,b])=>[a,'From '+b])],un>0?'':'momo')}</select><select id="mt" aria-label="To">${opts(opt.map(([a,b])=>[a,'To '+b]),'cash')}</select></div><div class="row">${money('ma','Amount')}${curSel('mc')}${btn('move','Move','fit')}</div>
<p><b>Add a place,</b> such as a second bank or a susu.</p><div class="row"><input id="np" maxlength="40" placeholder="Name" aria-label="Name of the place">${btn('addPlace','Add','fit')}</div>${S.places.length?h`<div class="chips">${S.places.map(p=>h`<button data-act="delPlace" data-i="${p.id}" aria-label="Remove ${p.name}">${p.name} ×</button>`)}</div>`:''}</details>`:''}
${mv.length?h`<details><summary>Moves this month</summary>${mv.map(x=>h`<div class="li"><span class="g">${nm(x.from)} to ${nm(x.to)}<br><span class="m">${dfmt(x.date,{day:'numeric',month:'short'})}</span></span><span class="amt">${fc(x.amt,x.cur)}</span>${xb('delMove',x.id,'Undo this move')}</div>`)}</details>`:''}</div>`}
const sday=d=>dfmt(d,{day:'numeric',month:'short'}),lday=d=>dfmt(d,{weekday:'long',day:'numeric',month:'long'});
const EVERY=[['month','Every month'],['week','Every week'],['year','Every year'],['once','Just once']],PAYS=[['month','Same day every month'],['2week','Every 2 weeks'],['week','Every week'],['vary','It varies']];
const ln=(l,a)=>h`<div><dt>${l}</dt><dd>${a}</dd></div>`;
function safeCard(){
  const s=safe(),none=!S.tx.length&&!S.open,left=s.left+s.spent,when=S.pay.every==='vary'&&!(S.pay.next>s.t)?'the end of the month':`payday on ${lday(s.pay)}`,dd=`${s.days} day${s.days===1?'':'s'}`;
  const wait=none?'':payWait(),near=!none&&!wait&&S.pay.every!=='vary'&&s.days<=7;
  const msg=none?'Add your income or a starting balance to begin.':left<=0?`Everything you have is needed before ${when}${s.left<0?`, and you are ${f(-s.left)} short`:''}. Spend only on what you must.`:s.today<0?`You are ${f(-s.today)} past today’s amount. ${s.left>0&&s.days>1?`From tomorrow it is ${f(s.left/(s.days-1))} a day until ${when}.`:`Nothing is left until ${when}.`}`:s.spent?`You have spent ${f(s.spent)} today. ${f(s.left)} is left until ${when}, ${dd} away.`:`${f(s.left)} has to last ${dd}, until ${when}.`;
  return h`<div class="card lift" id="safe"><h2>${svg('wallet')}Safe to spend today</h2><div class="big ${!none&&(left<=0||s.today<0)?'neg':''}">${f(Math.max(0,s.today))}</div><p>${msg}</p>${wait?h`<p><b>${wait===s.t?'It is payday.':`Payday was ${lday(wait)}.`}</b> Has your money landed?</p>`:near?h`<p>Paid early? Tell the app when it lands.</p>`:''}${wait||near?h`<div class="row">${btn('paid','I’ve been paid',wait?'pri':'')}${btn('payMoved',wait?'Not yet':'It has moved')}</div>`:''}
<details><summary>How this is worked out</summary><dl>${ln('Cash today',f(s.cash))}${ln('Still to pay before payday','−'+f(s.bills))}${s.plan?ln('Entries dated ahead','−'+f(s.plan)):''}${s.keep?ln('Kept back','−'+f(s.keep)):''}<div class="sum"><dt>Left to spend</dt><dd>${f(s.left)}</dd></div></dl><p>Shared over ${dd}. Savings and investments are not counted, because they have already left your cash.</p></details>
<details id="payd"><summary>Payday and money to keep back</summary><p><b>Money landed?</b> Log your Salary on the day it arrives, here or with + Add. The count starts again from that day.</p>${wait||near?'':btn('paid','I’ve been paid')}<label class="f">Next payday, if it has moved this time<input id="pnx" type="date" min="${back(s.t,-1)}" value="${s.pay}"></label>${btn('movePay','Move this one payday')}<p><b>Your usual payday</b></p><label class="f">How often are you paid?<select id="pe">${opts(PAYS,S.pay.every)}</select></label><label class="f" id="pdl"${S.pay.every==='month'?'':h` hidden`}>Day of the month<input id="pd" type="number" inputmode="numeric" min="1" max="31" value="${S.pay.day}"></label><label class="f" id="pnl"${['week','2week'].includes(S.pay.every)?'':h` hidden`}>A date you were or will be paid<input id="pn" type="date" value="${S.pay.date||s.t}"></label><label class="f">Always keep back (optional)</label><div class="row">${money('pk','Such as 50',S.pay.keep||'')}${curSel('pkc',S.pay.cur)}</div>${btn('setPay','Save')}</details></div>`}
function billsCard(){
  const s=safe(),to=[s.pay,back(s.t,-31)].sort().pop(),all=due(to),A=all.filter(x=>x.date<s.pay),B=all.filter(x=>x.date>=s.pay),C=S.bills.filter(b=>b.next>=to).map(b=>({...b,bill:b.id,first:true,type:'exp',date:b.next})).sort((x,y)=>x.date.localeCompare(y.date));
  const when=x=>{const n=gapDays(s.t,x.date);return n<0?`${-n} day${n===-1?'':'s'} late`:n===0?'due today':n===1?'due tomorrow':`due ${dfmt(x.date,{day:'numeric',month:'short',year:n>300?'numeric':undefined})}`};
  const row=x=>h`<div class="li bill">${icon(x.cat)}${x.bill?h`<button class="g" data-act="billEdit" data-i="${x.bill}"><span><b>${x.name}</b><br><span class="m ${x.date<s.t?'neg':''}">${when(x)}</span></span></button>`:h`<span class="g"><b>${x.name}</b><br><span class="m">${sday(x.date)}, logs itself</span></span>`}<span class="amt">${x.type==='exp'?'−':'+'}${fc(x.amt,x.cur)}</span>${x.first?btn('billPay','Paid','fit',x.bill):''}</div>`;
  return h`<div class="card${s.short?' warn':''}" id="bills"><h2>${svg('calendar-clock')}Bills coming up</h2>
${s.short?h`<p><b class="neg">Your cash will run ${f(s.short.by)} short</b> when ${s.short.name} falls due on ${sday(s.short.date)}. Cut back, delay something or bring money in before then.</p>`:A.some(x=>x.type==='exp')?h`<p>Your cash covers everything due before ${S.pay.every==='vary'&&!(S.pay.next>s.t)?'the month ends':'payday'}.</p>`:''}
${A.length?h`<div class="dayh">${S.pay.every==='vary'&&!(S.pay.next>s.t)?'This month':`Before payday, ${sday(s.pay)}`}</div>${A.map(row)}`:''}${B.length?h`<div class="dayh">After that</div>${B.map(row)}`:''}
${C.length?h`<details id="later"><summary>Later bills (${C.length})</summary>${C.map(row)}</details>`:''}
${all.length||C.length?'':h`<p>Add rent, light bill, subscriptions, school fees or susu. The app then holds that money back, so you do not spend it by mistake.</p>`}
${btn('billNew','Add a bill',all.length?'':'pri')}</div>`}
/* Plain sentences on which kinds of spending moved most between two sets of entries. */
function moved(a,b,tail){const t=l=>{const o=new Map();for(const x of l)if(isLiv(x))o.set(x.cat,(o.get(x.cat)||0)+tv(x));return o},A=t(a),B=t(b);
  return[...new Set([...A.keys(),...B.keys()])].map(c=>({c,now:A.get(c)||0,was:B.get(c)||0})).map(x=>({...x,d:r2(x.now-x.was)})).filter(x=>Math.abs(x.d)>=Math.max(cv(5,'GBP'),x.was*.1)).sort((x,y)=>Math.abs(y.d)-Math.abs(x.d)).slice(0,3).map(x=>({...x,row:h`<div class="li">${icon(x.c)}<span class="g"><b>${x.c}</b> is ${x.d>0?'up':'down'} <b class="${x.d>0?'amb':'pos'}">${f(Math.abs(x.d))}</b> ${tail}<br><span class="m">${f(x.now)}, was ${f(x.was)}</span></span></div>`}))}
let trend='liv';
const TREND={liv:['Spending',isLiv],inc:['Income',isInc],sav:['Saved',t=>isSav(t)||isInv(t)]};
function trendCard(){
  const now=mon===thisMon(),ms=[-5,-4,-3,-2,-1,0].map(i=>{const m=shift(mon,i);return{m,v:sm(inMon(m).filter(TREND[trend][1]))}}),mx=Math.max(1,...ms.map(x=>x.v));
  const day=now?td().slice(8):'31',upTo=m=>inMon(m).filter(t=>t.date.slice(8)<=day),a=upTo(mon),b=upTo(shift(mon,-1)),pm=dfmt(shift(mon,-1),{month:'long'}),had=inMon(shift(mon,-1)).length>0;
  const inc=sm(a.filter(isInc)),liv=sm(a.filter(isLiv)),pl=sm(b.filter(isLiv)),d=r2(liv-pl),mv=moved(a,b,now?`on this point in ${pm}`:`on ${pm}`),full=ms.slice(0,now?-1:6).filter(x=>x.v>0).slice(-3),avg=full.length>1?r2(full.reduce((s,x)=>s+x.v,0)/full.length):0;
  return h`<div class="card" id="trend"><h2>${svg('chart-column')}Month by month</h2><div class="chips tog" role="group" aria-label="Show">${Object.entries(TREND).map(([k,[l]])=>h`<button data-act="trend" data-i="${k}" aria-pressed="${k===trend?'true':'false'}">${l}</button>`)}</div>
<div class="cols">${ms.map(x=>h`<button data-act="gomon" data-i="${x.m}" class="${x.m===mon?'on':''}" aria-label="${dfmt(x.m,{month:'long',year:'numeric'})}: ${f(x.v)}" title="${f(x.v)}"><b>${short(x.v)}</b><i style="height:${Math.max(2,x.v/mx*90).toFixed(0)}px"></i>${dfmt(x.m,{month:'short'})}</button>`)}</div>
${avg?h`<p>${f(avg)} a month on average over the last ${full.length} full months.</p>`:''}
${had&&(liv||pl)?h`<p><b>${Math.abs(d)<.01?'Spending is level':`Spending is ${d>0?'up':'down'} ${f(Math.abs(d))}`}</b> ${now?`on this point in ${pm}`:`on ${pm}`}.${inc>0&&inc>=liv?` You have kept ${Math.round((inc-liv)/inc*100)}% of what came in.`:''}</p>${mv.map(x=>x.row)}`:h`<p>Once there are two months of entries, this shows what changed.</p>`}
${btn('go','Do a weekly review','','rv')}</div>`}
const sunday=()=>back(td(),new Date().getDay());
const reviewDue=()=>new Date().getDay()<3&&!S.reviews.some(d=>d>=sunday())&&S.tx.some(t=>t.date<sunday());
const reviewAsk=()=>reviewDue()?h`<div class="card"><h2>${svg('calendar-check')}Your Sunday review is ready</h2><p>Two minutes: see the week, fix one thing, and check your balances.</p><div class="row">${btn('go','Start','pri','rv')}</div></div>`:'';
/* The one thing most worth doing now. */
function oneThing(mv){
  const s=safe(),late=due(s.t)[0],un=byPlace(thisMon(),s.t).get('')||0,now=byCat(thisMon(),isLiv),over=Object.keys(S.bud).map(c=>({c,x:r2((now.get(c)||0)-cv(S.bud[c].amt,S.bud[c].cur))})).filter(b=>b.x>0).sort((a,b)=>b.x-a.x)[0],up=mv.find(x=>x.d>0);
  if(s.short)return[`Your cash will run ${f(s.short.by)} short when ${s.short.name} falls due on ${sday(s.short.date)}. Decide today what to cut or delay.`,'ov','See your bills'];
  if(late?.bill)return[`${late.name} was due on ${sday(late.date)}. Pay it, or mark it as paid.`,'ov','See your bills'];
  if(un>0)return[`${f(un)} is not sorted yet. Say where that money is.`,'ov','Sort it on Home'];
  if(over)return[`${over.c} is ${f(over.x)} over its budget this month. Hold off until next month, or set a truer budget.`,'bd','See budgets'];
  if(S.tx.length>=5&&!(S.lastBackup>back(s.t,30)))return['Your last backup is missing or over 30 days old. Make one today.','wm','Go to Watchman'];
  if(up)return[`${up.c} rose the most this week, by ${f(up.d)}. Choose one thing to do differently in the next seven days.`];
  return['Nothing needs fixing. Give thanks, and keep going.']}
/* Turn the real balances typed in into the smallest set of changes that makes the app agree. */
function checkPlan(){const by=byPlace(thisMon(),td()),o=[];let un=by.get('')||0;
  for(const p of places()){const e=$('rv-'+p[0]);if(!e||e.value==='')continue;const v=parseFloat(e.value);if(!Number.isFinite(v))continue;
    let d=r2(cv(v,val('rvc-'+p[0]))-(by.get(p[0])||0));if(!d)continue;
    if(d*un>0){const k=r2(Math.min(Math.abs(d),Math.abs(un)));o.push({kind:'move',p,k,into:d>0});un=r2(un-Math.sign(un)*k);d=r2(d-Math.sign(d)*k)}
    if(d)o.push({kind:d<0?'exp':'inc',p,k:Math.abs(d)})}
  return o}
const planText=()=>{const l=checkPlan();return l.length?h`${l.map(x=>h`<p>${x.kind==='move'?`${x.p[1]}: ${f(x.k)} ${x.into?'comes out of':'goes to'} “Not sorted yet”.`:x.kind==='exp'?`${x.p[1]} has ${f(x.k)} less than the app shows. Finishing logs it as missed spending.`:`${x.p[1]} has ${f(x.k)} more than the app shows. Finishing logs it as missed income.`}</p>`)}<p>If you remember what it was, leave that box empty and add the entry yourself instead.</p>`:''};
function rv(){
  const t=td(),a=S.tx.filter(x=>x.date<=t&&x.date>=back(t,6)),b=S.tx.filter(x=>x.date<=back(t,7)&&x.date>=back(t,13)),mv=moved(a,b,'on the week before'),one=oneThing(mv),by=byPlace(thisMon(),t),pl=places().filter(p=>p[0]!=='tbill'),last=S.reviews.at(-1),L=sm(a.filter(isLiv)),P=sm(b.filter(isLiv));
  return h`<div class="card"><h2>1. The last seven days</h2><p>${sday(back(t,6))} to ${sday(t)}</p><dl>${ln('Came in',f(sm(a.filter(isInc))))}${ln('Spent on living',f(L))}${ln('Saved and invested',f(sm(a.filter(x=>isSav(x)||isInv(x)))))}</dl><p>${P?`The week before, you spent ${f(P)}.`:'There is nothing logged for the week before.'}${last?` Your last review was on ${sday(last)}.`:''}</p></div>
<div class="card"><h2>2. What changed</h2>${mv.length?mv.map(x=>x.row):h`<p>No big changes in what you spend on.</p>`}</div>
<div class="card" id="one"><h2>3. One thing to do</h2><p>${one[0]}</p>${one[1]?btn('go',one[2],'',one[1]):''}</div>
<div class="card" id="chk"><h2>4. Check your real balances</h2><p>Look at your bank app, your mobile money and the cash in hand. Type what is really there. Leave a box empty to skip it.</p>${pl.map(p=>h`<div><div class="split"><b>${tile(p[2],p[3])}${p[1]}</b><span class="m">App says ${f(by.get(p[0])||0)}</span></div><div class="row"><input id="rv-${p[0]}" class="rvi" type="number" inputmode="decimal" step="0.01" placeholder="Really there" aria-label="Really in ${p[1]}">${curSel('rvc-'+p[0])}</div></div>`)}<div id="rvp" role="status"></div></div>
<div class="card word">${svg('wheat')}<p class="verse">“Be thou diligent to know the state of thy flocks, and look well to thy herds.”</p><b class="m">Proverbs 27:23 (KJV)</b></div>
${btn('rvDone','Finish my review','pri')}<p style="text-align:center;margin-top:8px">${btn('go','Back to Home','link','ov')}</p>`}
function billSheet(b){
  billId=b?.id||null;$('sheet').innerHTML=h`<form id="bf"><div class="split"><h2>${b?'Edit bill':'New bill'}</h2>${btn('close','×','x')}</div>
<label class="f">What is it?<input id="bn" required maxlength="60" placeholder="Such as Rent or Light bill" value="${b?.name||''}"></label>
<label class="f">How much?</label><div class="row">${money('bam','Amount',b?.amt||'')}${curSel('bcu',b?.cur)}</div>
<label class="f">${b?'Next due':'When is it next due?'}<input id="bd" type="date" required value="${b?.next||td()}"></label>
<label class="f">How often?<select id="be">${opts(EVERY,b?.every||'month')}</select></label>
<label class="f">Category<select id="bct">${opts(allCats(),b?.cat||'Bills')}</select></label>
<label class="f">Paid from<select id="bpf">${opts([['','Not sure'],...places().filter(p=>p[0]!=='tbill').map(p=>[p[0],p[1]])],b?.place||'')}</select></label>
<p>The money is held back until you tap Paid. The app only keeps a record. It never sends money. If it already shows in the list as “logs itself”, do not add it again.</p>
<button class="pri">${b?'Save changes':'Add bill'}</button>${b?btn('billDel','Delete this bill','danger',b.id):''}</form>`;$('sheet').showModal()}
function saveBill(){
  const name=val('bn').trim(),amt=num('bam'),next=val('bd');if(!name)return toast('Name the bill');if(!need(amt))return;if(!/^20\d\d-\d\d-\d\d$/.test(next))return toast('Choose a due date');
  const e=billId&&S.bills.find(x=>x.id===billId);if(billId&&!e){closeSheet();return toast('That bill was removed in another tab')}
  const o={name,amt,cur:val('bcu'),next,every:val('be'),cat:val('bct'),place:val('bpf')||undefined,day:e&&e.next===next?e.day:+next.slice(8)};closeSheet();
  undoable(e?'Bill saved':`${name} added`,()=>{if(e)Object.assign(e,o);else S.bills.push({id:uid(),...o})})}
function ov(){
  const t=inMon(),inc=sm(t.filter(isInc)),liv=sm(t.filter(isLiv)),sav=sm(t.filter(isSav)),wd=sm(t.filter(isWd)),inv=sm(t.filter(isInv)),ivo=sm(t.filter(isInvOut)),cash=cashTo(mon,1),pct=inc?Math.round(liv/inc*100):0;
  const cats=[...byCat(mon,isLiv)].sort((a,b)=>b[1]-a[1]),ins=[...byCat(mon,isInc)].sort((a,b)=>b[1]-a[1]),top=cats[0]?.[1]||1,now=mon===thisMon();
  const over=Object.keys(S.bud).map(c=>({c,l:cv(S.bud[c].amt,S.bud[c].cur),s:byCat(mon,x=>x.type==='exp').get(c)||0})).filter(b=>b.c!=='Savings'&&b.c!=='Investments'&&b.s>=b.l*.9);
  const line=(l,a)=>h`<div><dt>${l}</dt><dd>${a}</dd></div>`;
  const fl=field(),n=streak();
  return h`<section class="hero ${phase()}">${fl.art}<div class="in">${monBar()}<div>Cash balance</div><div class="big">${f(cash)}</div><p class="sub">${inc||liv?`${f(inc)} in · ${f(liv)} spent`:'Nothing logged this month yet'}</p></div>
<p class="cap" role="img" aria-label="${fl.c} days tended in ${dfmt(mon,{month:'long'})}. Storehouse covers ${fl.cover} months."><span>${fl.c} ${fl.c===1?'day':'days'} tended</span>${now&&n>1?h`<span>${n} in a row</span>`:''}${fl.cover?h`<span>${fl.cover} ${fl.cover===1?'month':'months'} stored</span>`:''}</p></section>
${now?safeCard():''}
${now?tend():''}
${now?reviewAsk():''}
${storeAsk()}${backupAsk()}
${now?billsCard():''}
${over.length?h`<div class="card"><h2>Budgets to watch</h2>${over.map(b=>h`<div class="split"><span>${icon(b.c)} ${b.c}</span><b class="${b.s>b.l?'neg':'amb'}">${b.s>b.l?`Over by ${f(b.s-b.l)}`:`${f(b.l-b.s)} left`}</b></div>`)}</div>`:''}
<div class="card"><h2>This month</h2><dl>${line('Brought forward',f(cashTo(mon,0)))}${line('Income',(inc?'+':'')+f(inc))}${line('Living costs',(liv?'−':'')+f(liv))}${sav?line('Moved to savings','−'+f(sav)):''}${wd?line('Drawn from savings','+'+f(wd)):''}${inv?line('Invested','−'+f(inv)):''}${ivo?line('Back from investments','+'+f(ivo)):''}<div class="sum"><dt>Cash balance</dt><dd>${f(cash)}</dd></div></dl>
<dl>${line('Savings balance',f(pot(mon)))}</dl>
${bar(inc?pct:0,liv>inc?'over':'')}<p>${inc?`${pct}% of this month’s income spent on living costs`:'No income logged this month'}</p></div>
${placeCard(now)}
${season(inc,liv)}
${ins.length?h`<div class="card"><h2>Where it came from</h2>${ins.map(([c,a])=>h`<button class="cat" data-act="icat" data-i="${c}"><span class="split"><span>${icon(c)} ${c} <span class="m">${Math.round(a/inc*100)}%</span></span><span class="amt">${f(a)}</span></span>${bar(a/ins[0][1]*100)}</button>`)}<dl><div class="sum"><dt>Total income</dt><dd>${f(inc)}</dd></div></dl></div>`:''}
<div class="card"><h2>Where it went</h2>${cats.length?cats.map(([c,a])=>h`<button class="cat" data-act="cat" data-i="${c}"><span class="split"><span>${icon(c)} ${c} <span class="m">${Math.round(a/liv*100)}%</span></span><span class="amt">${f(a)}</span></span>${bar(a/top*100)}</button>`):h`<p>No spending logged this month.</p>`}</div>
${trendCard()}
${verse()}
<div class="card"><h2>Exchange rate</h2><div class="row"><span class="fit">£1 =</span><input id="rt" type="number" inputmode="decimal" step="0.01" min="0" value="${S.rate}" aria-label="Cedis per pound"><span class="fit">₵</span>${btn('rate','Save','fit')}</div><p>Used for new entries, budgets, goals and debts. Entries already logged keep the rate they were saved with.</p></div>
<div class="card" id="start"><h2>${svg('wallet')}Starting balance</h2><p>What you already had in each place before your first entry here. It carries forward into every month.</p>
${[...places().filter(p=>p[0]!=='tbill'),['','Not sure where','circle-help',185]].map(([id,n,i,u])=>{const x=id?S.open?.by.find(y=>y.id===id):S.open?.amt?S.open:null,k=id?'ob-'+id:'ob';return h`<div><div class="split"><b>${tile(i,u)}${n}</b></div><div class="row"><input id="${k}" type="number" inputmode="decimal" step="0.01" placeholder="Amount" aria-label="Starting balance, ${n}" value="${x?x.amt:''}">${curSel(id?'obc-'+id:'obc',x?.cur)}</div></div>`})}
${S.open?h`<dl><div class="sum"><dt>Total at the start</dt><dd>${f(openAll())}</dd></div></dl>`:''}${btn('open','Save starting balance','pri')}<p>To correct what is in a place today, use “Set a balance” under Where your cash is.</p></div>`}

function entryList(){
  const s=query.trim().toLowerCase(),base=s?S.tx:inMon();
  const t=base.filter(x=>(kind==='all'||(kind==='sav'?isSav(x)||isWd(x):kind==='inv'?isInv(x)||isInvOut(x):kind==='nop'?!placeOf(x.place):x.type===kind))&&(!s||[x.cat,x.note,x.purpose,goalOf(x)?.name,placeOf(x.place)?.[1],x.amt.toFixed(2),x.date].join(' ').toLowerCase().includes(s))).sort((a,b)=>b.date.localeCompare(a.date));
  if(!t.length)return h`<div class="card"><p>${s?'No entries match in any month.':'Nothing logged this month. Tap + Add to start.'}</p></div>`;
  let d='';const list=t.slice(0,300);
  return h`<div class="card"><p>${t.length} ${t.length===1?'entry':'entries'}${s?' across all months':''} · in ${f(sm(t.filter(isInc)))} · out ${f(sm(t.filter(isLiv)))}</p>${list.map(x=>{const head=x.date!==d?h`<div class="dayh">${dfmt(d=x.date,{weekday:'short',day:'numeric',month:'short',year:s?'numeric':undefined})}</div>`:'';
  return h`${head}<div class="li"><button class="g" data-act="edit" data-i="${x.id}">${isInvOut(x)?tile('undo-2',240):isWd(x)?tile('undo-2',160):icon(x.cat)}<span class="g"><b>${isInvOut(x)?'From investments':isWd(x)?'From savings':x.cat}</b> <span class="m">${x.note}${goalOf(x)?` · ${goalOf(x).name}`:''}${isWd(x)&&x.purpose?` (${x.purpose})`:''}${placeOf(x.place)?` · ${placeOf(x.place)[1]}`:''}${x.rid?' · repeats':''}</span></span><span class="amt ${x.type==='exp'?'neg':'pos'}">${x.type==='exp'?'−':'+'}${fc(x.amt,x.cur)}</span></button>${xb('delTx',x.id,`Delete ${x.cat} ${fc(x.amt,x.cur)}`)}</div>`})}${t.length>300?h`<p>Showing the newest 300. Search to narrow it down.</p>`:''}</div>`}
function tx(){return h`${monBar()}<div class="row" style="margin-bottom:14px"><input id="qs" type="search" placeholder="Search every month" aria-label="Search entries" value="${query}"><select id="kd" class="fit" aria-label="Show">${opts([['all','All'],['exp','Expenses'],['inc','Income'],['sav','Savings'],['inv','Investments'],['nop','No place yet']],kind)}</select></div><div id="list">${entryList()}</div>
${S.rec.length?h`<div class="card"><h2>Repeats monthly</h2>${S.rec.map(r=>h`<div class="li">${tile('repeat',185)}<span class="g"><b>${r.cat}</b> <span class="m">${r.note}<br>Day ${r.day} each month</span></span><span class="amt">${r.type==='exp'?'−':'+'}${fc(r.amt,r.cur)}</span>${xb('delRec',r.id,`Stop repeating ${r.cat}`)}</div>`)}</div>`:''}`}

function bd(){const sp=byCat(mon,t=>t.type==='exp'),ks=Object.keys(S.bud),L=ks.reduce((s,k)=>s+cv(S.bud[k].amt,S.bud[k].cur),0),U=ks.reduce((s,k)=>s+(sp.get(k)||0),0);
  return h`${monBar()}${ks.length?h`<div class="card"><h2>All budgets</h2><div class="split"><span class="big">${f(U)}</span><span class="m">of ${f(L)}</span></div>${bar(U/L*100,U>L?'over':'')}</div>`:''}
<div class="card">${ks.length?ks.map(k=>{const l=cv(S.bud[k].amt,S.bud[k].cur),s=sp.get(k)||0,o=s>l,sv=k==='Savings'||k==='Investments',near=!sv&&s>=l*.9;return h`<div><div class="split"><b>${icon(k)} ${k}</b><span class="amt">${f(s)} / ${f(l)}</span></div>${bar(s/l*100,sv?'':o?'over':near?'near':'')}<div class="split"><span class="m ${!sv&&o?'neg':''}">${sv?(s>=l?'Target reached':f(l-s)+' to reach your target'):o?'Over by '+f(s-l):f(l-s)+' left'}</span>${xb('delBud',k,`Remove ${k} budget`)}</div></div>`}):h`<p>No budgets set yet.</p>`}</div>
<div class="card"><h2>Set a budget</h2><select id="bc" aria-label="Category">${opts(allCats())}</select><div class="row">${money('ba','Monthly limit')}${curSel('bu')}</div>${btn('setBud','Set budget','pri')}</div>
<div class="card"><h2>Your own categories</h2><p>Add any you need, such as Rent, School fees or Remittance. You can also tap Add new when you log an expense or income.</p><div class="row"><input id="nc" maxlength="40" placeholder="Category name" aria-label="Category name">${btn('addCat','Add','fit')}</div>${S.cats.length?h`<div class="chips">${S.cats.map(c=>h`<button data-act="delCat" data-i="${c}" aria-label="Remove ${c}">${c} ×</button>`)}</div>`:''}${S.incCats.length?h`<p>For income</p><div class="chips">${S.incCats.map(c=>h`<button data-act="delInc" data-i="${c}" aria-label="Remove ${c}">${c} ×</button>`)}</div>`:''}</div>`}

function gl(){const p=pot(thisMon()),as=S.goals.reduce((s,g)=>s+cv(g.saved,g.cur),0);
  return h`${S.goals.length?h`<div class="card"><h2>How your savings are shared</h2><p>You have ${f(p)} in savings.${as>p+.005?` Your goals add up to ${f(as)}, which is ${f(as-p)} more. Log the missing Savings entries, or lower a goal.`:` ${f(as)} is for goals and ${f(p-as)} is general savings.`}</p></div>`:''}
${S.goals.map(g=>{const pc=Math.round(g.saved/g.target*100),rem=Math.max(0,g.target-g.saved);let n=0;if(g.by){const[a,b]=g.by.split('-').map(Number),d=new Date();n=(a-d.getFullYear())*12+b-d.getMonth()}
  return h`<div class="card"><div class="split"><h2>${g.name}</h2>${xb('delGoal',g.id,`Delete ${g.name}`)}</div>${bar(pc)}<p>${fc(g.saved,g.cur)} of ${fc(g.target,g.cur)} (${pc}%)${!rem?' · Reached. Give thanks.':g.by?n>0?` · Set aside ${fc(rem/n,g.cur)} a month to finish by ${dfmt(g.by,{month:'long',year:'numeric'})}`:` · The ${dfmt(g.by,{month:'long',year:'numeric'})} date has passed`:''}</p><div class="row">${money('f'+g.id,'Amount')}${btn('fund','Add','fit',g.id)}${btn('unfund','Take out','fit',g.id)}</div><label class="chk"><input type="checkbox" id="gx${g.id}" checked>Move the money too, between my cash and savings</label></div>`})}
<div class="card"><h2>New goal</h2><input id="gn" placeholder="Goal name" aria-label="Goal name" maxlength="200"><div class="row">${money('ga','Target')}${curSel('gu')}</div>${money('gs','Already saved (optional)')}<label class="f">Finish by (optional)<input id="gb" type="month" min="${thisMon()}" placeholder="YYYY-MM"></label>${btn('addGoal','Add goal','pri')}</div>`}

function investCard(inc,t){
  const put=sm(t.filter(isInv)),yr=sm(S.tx.filter(x=>isInv(x)&&x.date.startsWith(mon.slice(0,4)))),c=S.invVal?.cur||S.disp,net=invNet(c),w=invWorth(),gain=w===null?0:r2(w-net),any=S.tx.some(x=>isInv(x)||isInvOut(x)),debt=S.debts.some(d=>d.bal>0);
  return h`<div class="card"><h2>${svg('trending-up')}Money put to work</h2><p>“Thou oughtest therefore to have put my money to the exchangers, and then at my coming I should have received mine own with usury.” (Matthew 25:27)</p>
${any?h`<div class="big">${fc(w??net,c)}</div><p>${w===null?`${fc(net,c)} invested. Add what it is worth now to see how it is growing.`:h`<b class="${gain<0?'neg':'pos'}">${gain<0?'Down':'Up'} ${fc(Math.abs(gain),c)}${net>0?` (${(Math.abs(gain)/net*100).toFixed(1)}%)`:''}</b> on the ${fc(net,c)} still invested. Value last checked ${dfmt(S.invVal.date,{day:'numeric',month:'short',year:'numeric'})}.`}</p>`:''}
${bar(inc?put/(inc*.1)*100:0)}<p>${f(put)} invested of ${f(inc*.1)} this month (a tenth of income) · ${f(yr)} this year</p>
<div class="row">${btn('invest','Log an investment','pri')}</div>
${any?h`<div class="row">${money('iv','Value now')}${curSel('ivc',c)}${btn('invVal','Save','fit')}</div>`:''}
<details><summary>Wisdom for investing</summary><p>“A part of all you earn is yours to keep.” George S. Clason’s <i>The Richest Man in Babylon</i> teaches keeping at least a tenth, making it multiply, and guarding it from loss.</p><p>“Give a portion to seven, and also to eight; for thou knowest not what evil shall be upon the earth.” (Ecclesiastes 11:2) Spread it out. Values fall as well as rise.</p><p>Build the storehouse${debt?' and clear costly debt':''} first, so you never have to sell at a bad time. Walk away from anyone who promises guaranteed high returns or rushes you.</p></details></div>`}
function jo(){
  const t=mt(),yr=mon.slice(0,4),inY=S.tx.filter(x=>x.date.startsWith(yr)),inc=sm(t.filter(isInc)),cat=(l,c)=>sm(l.filter(x=>x.type==='exp'&&x.cat===c));
  const tithe=cat(t,'Tithe'),off=r2(cat(t,'Offerings')+cat(t,'Giving')),wd=sm(t.filter(isWd)),sv=r2(sm(t.filter(isSav))+sm(storeOn().filter(x=>x.date.startsWith(mon)))-wd),seeds=t.filter(x=>x.type==='exp'&&x.cat==='Seed');
  const w=new Map();for(const x of inY.filter(isWd))w.set(x.purpose||'Other',(w.get(x.purpose||'Other')||0)+tv(x));
  const p=pot(mon),avg=avgSpend(),cover=avg?p/avg:0,open=S.debts.filter(d=>d.bal>0).sort((a,b)=>cv(a.bal,a.cur)-cv(b.bal,b.cur)),done=S.debts.filter(d=>d.bal<=0);
  const moves=t.filter(x=>isSav(x)||isWd(x)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
  return h`${monBar()}
<div class="card"><h2>${svg('hand-coins')}First fruits</h2><p>“Honour the Lord with thy substance, and with the firstfruits of all thine increase.” (Proverbs 3:9)</p>${bar(inc?tithe/(inc*.1)*100:0)}<p>${f(tithe)} tithed of ${f(inc*.1)} (10% of income)${off?` · plus ${f(off)} in offerings and giving`:''}</p>${inc*.1-tithe>.005?btn('quick',`Log ${f(inc*.1-tithe)} tithe`,'','Tithe:'+r2(inc*.1-tithe)):''}</div>
<div class="card"><h2>${svg('wheat')}Joseph’s fifth</h2><p>“…take up the fifth part of the land of Egypt in the seven plenteous years.” (Genesis 41:34)</p>${bar(inc?sv/(inc*.2)*100:0)}<p>${f(sv)} stored of ${f(inc*.2)} (20% of this month’s income)${wd?` · ${f(wd)} drawn out`:''}</p>${inc*.2-sv>.005?btn('quick',`Store ${f(inc*.2-sv)}`,'','Savings:'+r2(inc*.2-sv)):''}</div>
<div class="card"><h2>${svg('sprout')}Seed sown</h2><p>“…he which soweth bountifully shall reap also bountifully.” (2 Corinthians 9:6)</p><div class="big">${f(sm(seeds))}</div><p>${inc?Math.round(sm(seeds)/inc*100)+'% of this month’s income · ':''}${seeds.length} seed${seeds.length===1?'':'s'} sown this month · ${f(cat(inY,'Seed'))} sown this year</p></div>
${investCard(inc,t)}
${storeAsk()}
<div class="card"><h2>${svg('warehouse')}The storehouse</h2><p>Your reserve for the lean years. Deposits move cash into savings, and withdrawals move it back.</p><div class="big">${f(p)}</div>${bar(cover/6*100)}<p>${avg?`Covers ${Math.max(0,cover).toFixed(1)} months of living costs (goal: 6)`:'Log a full month of living costs to see how long it covers'}</p>
<div class="row"><select id="sty" aria-label="Deposit or withdraw">${opts([['d','Deposit'],['w','Withdraw']])}</select><select id="swp" aria-label="Purpose" hidden>${opts(WP)}</select></div><div class="row">${money('sa','Amount')}${curSel('sc')}</div><div class="row"><input id="sn" placeholder="Note (optional)" aria-label="Note" maxlength="200">${btn('stAdd','Save','fit')}</div>
${moves.map(x=>h`<div class="li"><span class="g"><b class="${isWd(x)?'neg':'pos'}">${isWd(x)?'−':'+'}${fc(x.amt,x.cur)}</b> <span class="m">${x.note||x.purpose} ${dfmt(x.date,{day:'numeric',month:'short'})}</span></span></div>`)}
${S.store.length?h`<details><summary>Older storehouse entries (${S.storeMode==='add'?'counted':'not counted'})</summary>${S.store.map(x=>h`<div class="li"><span class="g">${fc(x.amt,x.cur)} <span class="m">${x.note} ${x.date}</span></span>${xb('stDel',x.id,'Delete storehouse entry')}</div>`)}${S.storeMode?btn('store',S.storeMode==='add'?'Stop counting these':'Count these','',S.storeMode==='add'?'ignore':'add'):''}</details>`:''}</div>
<div class="card"><h2>${svg('undo-2')}Drawn from savings in ${yr}</h2>${w.size?h`${[...w].sort((a,b)=>b[1]-a[1]).map(([k,a])=>h`<div class="li"><span class="g">${k}</span><b>${f(a)}</b></div>`)}<p>${f([...w.values()].reduce((a,b)=>a+b,0))} in total</p>`:h`<p>Nothing drawn this year.</p>`}</div>
<div class="card"><h2>${svg('link')}Freedom from debt</h2><p>“Owe no man any thing, but to love one another.” (Romans 13:8)</p><p>Debt spends tomorrow’s income today, so there is nothing left to store. It ties your obedience, giving and rest to a lender. Joseph’s plan only works when you have margin, and debt eats margin.</p>
${S.debts.length?h`<div class="big">${f(open.reduce((s,d)=>s+cv(d.bal,d.cur),0))} <span class="m">still owed</span></div>`:''}
${open.map((d,i)=>h`<div><div class="split"><b>${d.name}${i===0&&open.length>1?h` <span class="m">· focus here first</span>`:''}</b>${xb('delDebt',d.id,`Delete ${d.name}`)}</div>${bar((d.orig-d.bal)/d.orig*100)}<p>${fc(d.bal,d.cur)} left of ${fc(d.orig,d.cur)}</p><div class="row">${money('dp'+d.id,'Payment made')}${btn('pay','Pay','fit',d.id)}</div><label class="chk"><input type="checkbox" id="dx${d.id}" checked>Also log it as an expense, so your cash goes down</label></div>`)}
${done.map(d=>h`<div class="li">${tile('circle-check',145)}<span class="g">${d.name}<br><span class="pos">Paid off. Give thanks.</span></span>${xb('delDebt',d.id,`Delete ${d.name}`)}</div>`)}
<input id="dn" placeholder="Debt name" aria-label="Debt name" maxlength="200"><div class="row">${money('da','Balance owed')}${curSel('du')}</div>${btn('addDebt','Add debt','pri')}<p>Clear the smallest first for quick wins.</p></div>
<div class="card"><h2>${svg('book-open')}To abase and to abound</h2><p>“I know both how to be abased, and I know how to abound.” (Philippians 4:12)</p><textarea id="jn" rows="4" aria-label="Reflection" placeholder="Where did I abound this month? Where was I abased? What am I thankful for?">${S.notes[mon]||''}</textarea>${btn('note','Save reflection','pri')}</div>`}
const mt=()=>inMon();

function wm(){
  const old=ymd(new Date(Date.now()-30*864e5)),ck=(ok,a,b)=>h`<div class="li">${ok?tile('circle-check',145):tile('triangle-alert',40)}<span class="g">${ok?a:b}</span></div>`;
  return h`<div class="card"><h2>${svg('shield')}Watchman</h2><p>“Except the LORD keep the city, the watchman waketh but in vain.” (Psalm 127:1)</p>
${ck(V,'Your records are encrypted on this device','Your records are readable by anyone who can use this browser')}${ck(V,'A recovery key can get you back in','No recovery key yet. It comes with the passcode')}${ck(S.lastBackup>old,`Last backup ${S.lastBackup?dfmt(S.lastBackup,{day:'numeric',month:'long',year:'numeric'}):''}`,S.lastBackup?'Your last backup is over 30 days old':'You have never made a backup')}${broken?ck(false,'','This browser is refusing to save. Make a backup now'):''}</div>
<div class="card"><h2>Passcode</h2>${!sub?h`<p>This browser cannot encrypt here. Open the app over https to use a passcode.</p>`:V?h`<p>AES-256 encryption is on. Your records unlock only with your passcode or recovery key.</p><label class="f">Lock after I leave the app<select id="la">${opts([['0','Immediately'],['60','1 minute'],['300','5 minutes']],String(S.lockAfter))}</select></label><div class="row">${btn('lock','Lock now')}${btn('chg','Change')}${btn('off','Turn off','danger')}</div>${fidOK?V.fid?btn('fidOff',`Turn off ${fidName}`):btn('fidOn',`Unlock with ${fidName}`,'pri'):''}<p>In Bitwarden, save a login for this site with the username Budget Tracker, your passcode as the password, and the recovery key in a hidden field.</p>`:h`<p>Encrypts everything on this device. A longer passphrase protects you best. Six digits is enough to stop someone who picks up your phone.</p>${btn('setup','Set a passcode','pri')}`}</div>
<div class="card"><h2>${svg('bell')}A daily nudge</h2><p>Let your iPhone remind you. Open Reminders, add “Tend my field”, tap the ⓘ, set a time such as 8:00 pm, and set Repeat to Daily.</p></div>
<div class="card" id="bkc"><h2>${svg('shield')}Back up</h2><ol><li>Make up a backup password and save it in your password manager. You need it to open the backup.</li><li>Type it below and tap <b>Save my backup</b>.</li><li>On iPhone, choose <b>Save to Files</b>, then <b>iCloud Drive</b>.</li></ol><input id="bp" type="password" autocomplete="new-password" placeholder="Backup password (12+ characters)" aria-label="Backup password"><label class="chk"><input id="bps" type="checkbox">Show what I typed</label>${btn('dl','Save my backup','pri')}<details><summary>Other ways</summary><label class="chk"><input id="bpl" type="checkbox">Make it without a password. Anyone who opens it can read your finances.</label><div class="row">${btn('copy','Copy instead')}</div></details><textarea id="bk" rows="3" readonly hidden aria-label="Backup text"></textarea>${btn('csv','Export entries as a spreadsheet (CSV)')}</div>
<div class="card"><h2>Restore</h2><p>Choose a backup file, or paste one. You will see what is inside before anything changes. Older backups work too.</p><input id="rf" type="file" accept=".json,.txt,application/json,text/plain" aria-label="Backup file"><textarea id="rb" rows="3" placeholder="Or paste a backup here" aria-label="Paste backup"></textarea><input id="rp" type="password" autocomplete="off" placeholder="Backup password, if it has one" aria-label="Backup password for restore">${btn('read','Check this backup','pri')}<div id="ri">${pending?preview():''}</div></div>
<div class="card"><h2>Erase everything</h2><p>Deletes every record in this browser. Only a backup can bring them back.</p><div class="row"><input id="rs" placeholder="Type RESET" aria-label="Type RESET to confirm" autocomplete="off">${btn('erase','Erase','danger fit')}</div></div>`}
function preview(){const p=pending,d=p.tx.map(t=>t.date).sort();return h`<div class="card warn"><h2>${p.tx.length} entries${d.length?`, ${dfmt(d[0],{month:'short',year:'numeric'})} to ${dfmt(d.at(-1),{month:'short',year:'numeric'})}`:''}</h2><p>Also ${p.goals.length} goals, ${p.debts.length} debts and ${Object.keys(p.bud).length} budgets. Restoring replaces the ${S.tx.length} entries here now.</p><div class="row">${btn('restore','Replace my records')}${btn('unread','Cancel')}</div></div>`}

function render(){
  if(locked)return;const at=document.activeElement?.id;
  $('cur').textContent=SYM[S.disp]+' '+S.disp;$('cur').setAttribute('aria-label',`Showing ${S.disp}. Switch currency`);
  $('tabs').innerHTML=h`${Object.entries(TABS).map(([k,[e,l]])=>h`<button data-act="go" data-i="${k}"${k===tab?h` aria-current="page"`:''}>${svg(e)}${l}</button>`)}`;
  document.body.dataset.tab=tab;$('ti').textContent=tab==='ov'?greet():(TABS[tab]?.[1]||'Weekly review');$('tg').textContent=tab==='ov'?new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}):'Faithful in little, trusted with much';paintBar(tab==='ov');
  topped();
  $('fab').hidden=!['ov','tx'].includes(tab);
  $('v').innerHTML={ov,tx,bd,gl,jo,wm,rv}[tab]();if(at)$(at)?.focus({preventScroll:true});
}
/* The gold card on Home already offers Add, so the floating button waits until it scrolls away. */
const topped=()=>document.body.classList.toggle('top0',mon===thisMon()&&scrollY<620);
addEventListener('scroll',topped,{passive:true});
/* Colour the phone’s status bar to match the sky. */
function paintBar(sky){const c=sky?SKY[phase()]:getComputedStyle(document.body).backgroundColor;for(const m of document.querySelectorAll('meta[name=theme-color]'))m.content=c}
let tt;function toast(m,back){$('toast').innerHTML=h`<span>${m}</span>${back?btn('undo','Undo'):''}`;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,back?8000:4000)}

/* Words for the day’s first entry. */
const grown=()=>{const n=streak()+1;return{7:'Seven days faithful. Well done.',14:'Two weeks tended. Keep sowing.',30:'Thirty days faithful. A full field.',100:'One hundred days. Well done.'}[n]||(n>1?`Your field grew. ${n} days in a row.`:'Your field grew.')};
/* ---------- entry sheet ---------- */
function sheet(e,preset={},pay=null){
  paying=pay;payPre=!!preset.payday;  editId=e?.id||null;const x=e||{type:'exp',cat:quickCats()[0],cur:S.disp,date:mon===thisMon()?td():mon+'-01',rate:S.rate,...preset};
  $('sheet').innerHTML=h`<form id="ef"><div class="split"><h2>${pay?'Log this bill as paid':e?'Edit entry':'New entry'}</h2>${btn('close','×','x')}</div>
<fieldset class="seg" aria-label="Type">${[['exp','Expense'],['inc','Income'],['wd','Take out']].map(([v,l])=>h`<label><input type="radio" name="ty" value="${v}"${x.type===v?h` checked`:''}>${l}</label>`)}</fieldset>
<div class="row amtrow"><input id="a" type="number" inputmode="decimal" step="0.01" min="0.01" required placeholder="0.00" aria-label="Amount" value="${x.amt||''}">${curSel('c',x.cur)}</div>
<fieldset class="cats" id="ct" aria-label="Category"></fieldset>
<fieldset class="places" id="pl"></fieldset>
<label class="f" id="gll">${S.goals.length?h`Which goal?<select id="gol">${opts([['','General savings, no goal'],...S.goals.map(g=>[g.id,`${g.name} (${fc(g.saved,g.cur)} of ${fc(g.target,g.cur)})`])],goalOf(x)?.id||'')}</select><span class="m">The goal moves by this amount too.</span>`:h`<span class="m">To save towards something, make a goal in the Goals tab first.</span>`}</label>
<label class="f" id="srl">Take it from<select id="src">${opts([['Savings','Savings'],['Investments','Investments']],isInvOut(x)?'Investments':'Savings')}</select></label>
<label class="f" id="wpl">What is it for?<select id="wp">${opts(WP,x.purpose)}</select></label>
<label class="f">Note<input id="nt" maxlength="200" placeholder="Optional" value="${x.note||''}"></label>
<label class="f">Date<input id="dt" type="date" required value="${x.date}"></label>
<details><summary class="m">Exchange rate for this entry</summary><label class="f">Cedis per pound<input id="er" type="number" inputmode="decimal" step="any" min="0" value="${x.rate}"></label></details>
<label class="chk" id="pyl"><input id="py" type="checkbox"${x.payday?h` checked`:''}>My pay has landed. Start counting to the next payday.</label>
${e||pay?'':h`<label class="chk"><input id="rpt" type="checkbox">Repeat every month</label>`}
<button class="pri">${pay?'Mark as paid':e?'Save changes':'Add entry'}</button></form>`;
  picked={exp:quickCats()[0],inc:incCats().sort(usage(isInc))[0]};if(x.type!=='wd')picked[x.type]=x.cat;pPick={exp:lastPlace('exp'),inc:lastPlace('inc'),wd:lastPlace('wd')};if(e)pPick[x.type]=x.place||'';if(preset.place)pPick[x.type]=preset.place;
  sheetType();$('sheet').showModal();if(!x.amt)$('a').focus();
}
const incCats=()=>[...new Set([...INC,...S.incCats,...S.tx.filter(isInc).map(t=>t.cat)])];
const usage=test=>{const o=new Map();for(const t of S.tx)if(test(t))o.set(t.cat,(o.get(t.cat)||0)+1);return(a,b)=>(o.get(b)||0)-(o.get(a)||0)};
const sheetCats=(k,sel)=>[...new Set([...(k==='inc'?incCats():allCats()),sel])].filter(Boolean).sort(usage(t=>t.type===k));
const catGrid=(k,sel)=>h`${sheetCats(k,sel).map(c=>h`<label><input type="radio" name="ct" value="${c}"${c===sel?h` checked`:''}>${icon(c)}<span>${c}</span></label>`)}<button type="button" class="newc" data-act="newCat">${tile('plus',80)}<span>Add new</span></button><div class="row ncb" id="ncb" hidden><input id="ncs" maxlength="40" placeholder="${k==='inc'?'Name, such as Allowance':'Name, such as Hair'}" aria-label="New category name">${btn('saveCat','Add','fit')}</div>`;
/* Adds a category, or finds the one already there under that name. Returns the name to use. */
function makeCat(n,k='exp'){const list=k==='inc'?incCats():allCats(),own=k==='inc'?S.incCats:S.cats;n=n.trim().replace(/\s+/g,' ');if(!n)return toast('Enter a name');if(n==='__proto__'||k==='exp'&&n.toLowerCase()==='income')return toast('Choose a different name');
  const had=list.find(x=>x.toLowerCase()===n.toLowerCase());if(!had)own.push(n);return{name:had||n,had:!!had}}
let picked={},pPick={},billId=null,paying=null,payPre=false;
const placeChips=(type,sel)=>h`<legend>${{exp:'Where is it paid from?',inc:'Where did it go?',wd:'Where are you putting it?'}[type]}</legend>${[...places().filter(p=>type==='inc'||p[0]!=='tbill'),['','Not sure','circle-help',185]].map(([id,n,i,u])=>h`<label><input type="radio" name="pl" value="${id}"${id===sel?h` checked`:''}>${tile(i,u)}<span>${n}</span></label>`)}${type==='inc'?h`<p id="tbn" hidden>This counts as income and goes straight to your investments, so it will not show as cash.</p>`:''}`;
const sheetType=()=>{const t=document.querySelector('[name=ty]:checked').value,was=$('ct').dataset.k,now=document.querySelector('[name=ct]:checked')?.value;if(was&&now)picked[was]=now;
  if(t!=='wd'&&was!==t){$('ct').dataset.k=t;$('ct').innerHTML=catGrid(t,picked[t])}$('ct').hidden=t==='wd';
  const pw0=$('pl').dataset.k,pn=document.querySelector('[name=pl]:checked');if(pw0&&pn)pPick[pw0]=pn.value;if(pw0!==t){$('pl').dataset.k=t;const v=pPick[t]||'';$('pl').innerHTML=placeChips(t,placeOf(v)&&(t==='inc'||v!=='tbill')?v:'')}if($('tbn'))$('tbn').hidden=document.querySelector('[name=pl]:checked')?.value!=='tbill';$('pyl').hidden=t!=='inc';if(!editId&&!$('py').dataset.set)$('py').checked=t==='inc'&&(payPre||document.querySelector('[name=ct]:checked')?.value==='Salary');$('srl').hidden=t!=='wd';$('gll').hidden=!(t==='wd'&&val('src')==='Savings'||t==='exp'&&document.querySelector('[name=ct]:checked')?.value==='Savings');$('wpl').hidden=t!=='wd'};
function closeSheet(){editId=billId=paying=null;$('sheet').close();$('sheet').innerHTML=''}
function saveEntry(){
  const amt=num('a');if(!(amt>0))return toast('Enter an amount above zero');
  const type=document.querySelector('[name=ty]:checked').value,rt=parseFloat(val('er')),date=val('dt');if(!/^\d{4}-\d\d-\d\d$/.test(date))return toast('Choose a date');
  const o={type,amt,cur:val('c'),rate:rt>0?rt:S.rate,cat:type==='wd'?val('src'):document.querySelector('[name=ct]:checked')?.value||(type==='inc'?'Income':'Other'),purpose:type==='wd'?val('wp'):'',note:val('nt').trim(),date,goalId:$('gll').hidden?undefined:val('gol')||undefined,place:document.querySelector('[name=pl]:checked')?.value||undefined,payday:type==='inc'&&$('py').checked||undefined};
  const pb=type==='exp'&&paying,e=editId&&S.tx.find(t=>t.id===editId),again=$('rpt')?.checked,was=!!editId;
  if(was&&!e){closeSheet();return toast('That entry was removed in another tab')}
  const g=goalOf(o);if(g&&type==='wd'){const held=g.saved+(e&&e.goalId===g.id&&isWd(e)?inCur(e,g.cur):0);if(inCur(o,g.cur)>held+.005)return toast(`${g.name} holds ${fc(held,g.cur)}`)}
  closeSheet();mon=date.slice(0,7);const fresh=!e&&!tended().has(td());if(fresh){grew=true;if(tab==='ov'){mon=thisMon();scrollTo(0,0)}}
  undoable(e?'Changes saved':fresh?grown():pb?'Paid':'Entry added',()=>{
    if(o.payday&&!e?.payday)S.pay.next='';
    if(!e&&!S.days.includes(td()))S.days.push(td());
    if(e){debtShift(e,1);goalShift(e,-1);if(e.debtId&&(o.type!=='exp'||o.cat!=='Debt'||o.cur!==e.cur))delete e.debtId;Object.assign(e,o);debtShift(e,-1);goalShift(e,1)}
    else{const t={id:uid(),...o},bl=pb&&S.bills.find(x=>x.id===pb.id&&x.next===pb.due);if(bl){t.billId=bl.id;t.billDue=bl.next;bl.next=billAfter(bl,bl.next)}S.tx.push(t);goalShift(t,1);if(again){const r={id:uid(),type:o.type,amt,cur:o.cur,cat:o.cat,note:o.note,purpose:o.purpose,day:+date.slice(8),last:date.slice(0,7),goalId:o.goalId,place:o.place,payday:o.payday};t.rid=r.id;S.rec.push(r);genRec()}}
  });
}

/* ---------- backup ---------- */
async function backupText(){
  const plain=$('bpl').checked,p=val('bp');if(!plain&&p.length<12){toast('Use a password of 12 or more characters');return null}
  if(plain)return JSON.stringify({app:'budget-tracker',...S});
  toast('Encrypting…');return JSON.stringify({app:'budget-tracker',v:2,enc:1,...await passSeal(p,te.encode(JSON.stringify(S)))});
}
async function saveFile(name,text,type){
  if(window.claude?.use){const d=await claude.use('downloads');if(!d){toast('Downloads are blocked here. Use Copy instead.');return false}
    try{await d.save({filename:name,data:new Blob([text],{type})});return true}catch{toast('The download was cancelled');return false}}
  /* Installed on a phone there is no download bar, so use the share sheet (Save to Files). */
  const file=new File([text],name,{type});if(matchMedia('(display-mode: standalone)').matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return true}catch(e){if(e.name==='AbortError'){toast('The backup was not saved');return false}toast('Sharing is blocked here. Use Copy instead.');return false}}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);return true;
}
function backedUp(m){S.lastBackup=td();commit(m)}
/* A leading = + - @ would run as a formula in Excel, so those cells are defused. */
const cell=v=>{v=String(v);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'};
async function readBackup(){
  let t=val('rb').trim();const file=$('rf').files[0];if(!t&&file){if(file.size>2e7)return toast('That file is too large to be a backup');t=(await file.text()).trim()}
  if(!t)return toast('Choose a file or paste a backup first');let d;
  try{d=JSON.parse(t)}catch{return toast('That is not a Budget Tracker backup')}
  if(d?.enc){if(!val('rp'))return toast('This backup is encrypted. Enter its password.');toast('Decrypting…');try{d=JSON.parse(tdc.decode(await passUnseal(val('rp'),d)))}catch{return toast('Wrong password, or the file is damaged')}}
  if(locked)return;
  try{pending=normalise(d)}catch{return toast('That is not a Budget Tracker backup')}
  $('rp').value='';$('ri').innerHTML=preview();$('ri').scrollIntoView({block:'center'});
}

/* ---------- lock screens ---------- */
const inert=on=>{for(const i of['app','fab','tabs'])$(i).inert=on};
const lk=(s,quiet,sc)=>{$('lk').className=sc?'sc '+phase():'';paintBar(sc);inert(true);$('lk').innerHTML=(sc?scene(Array(31).fill('w'),4):'')+s;$('lk').hidden=false;document.body.style.overflow='hidden';if(!quiet)$('lk').querySelector('input:not([type=checkbox]):not(.who)')?.focus()};
const lkOff=()=>{inert(false);$('lk').className='';$('lk').hidden=true;$('lk').innerHTML='';document.body.style.overflow='';document.body.classList.remove('veil')};
const err=m=>{const e=$('lk').querySelector('.err');if(e)e.textContent=m};
const head=(e,t,p)=>h`<div class="lki">${svg({'🔒':'lock','🗝️':'key-round','🛡️':'shield','🔓':'scan-face'}[e])}</div><h1>${t}</h1><p>${p}</p>`;
const tries=()=>{try{return JSON.parse(get(KT))||{n:0,u:0}}catch{return{n:0,u:0}}};
const waiting=()=>{const s=Math.ceil((Math.min(tries().u,Date.now()+36e5)-Date.now())/1000);if(s>0){err(`Too many tries. Wait ${s>90?Math.ceil(s/60)+' minutes':s+' seconds'}.`);return true}};
const failed=m=>{const n=tries().n+1;try{localStorage.setItem(KT,JSON.stringify({n,u:n>=5?Date.now()+Math.min(36e5,3e4*2**(n-5)):0}))}catch{}err(m)};
const pw=(id,l,ac,num)=>h`<label class="f">${l}<input id="${id}" type="password" autocomplete="${ac}"${num?h` inputmode="numeric"`:''}></label>`;
function lock(){if(!V||locked)return;locked=true;S=blank();key=null;undo=null;pending=null;query='';if($('sheet').open)closeSheet();$('v').innerHTML='';$('toast').hidden=true;unlockUI()}
const who=h`<input class="who" type="text" name="username" autocomplete="username" value="Budget Tracker" readonly tabindex="-1" aria-hidden="true">`;
/* With Face ID on, the passcode box is left out until asked for, so the phone has no password to offer. */
function unlockUI(how){if(V.fid&&fidOK&&how!=='code')return lk(h`<form data-f="unlock">${head('🔒',greet(),'Your field is waiting.')}<button type="button" class="pri" data-act="fid">Unlock with ${fidName}</button><p class="err" role="alert"></p>${btn('unlockUI','Use passcode instead','link','code')}</form>`,true,true);
  lk(h`<form data-f="unlock">${head('🔒',greet(),'Enter your passcode to unlock your records.')}${who}${pw('pc','Passcode','current-password',V.num)}<p class="err" role="alert"></p><button class="pri">Unlock</button>${btn('recover','Forgot it?','link')}${V.fid&&fidOK?btn('unlockUI',`Use ${fidName}`,'link'):''}</form>`,false,true)}
function recoverUI(){lk(h`<form data-f="recover">${head('🗝️','Use your recovery key','Paste the key you saved when you set the passcode. You will then choose a new passcode.')}${who}${pw('rk','Recovery key','current-password')}<p class="err" role="alert"></p><button class="pri">Unlock</button>${btn('unlockUI','Back','link')}</form>${eraseBox('Nobody can open these records without the passcode or the recovery key. If both are gone, erase and restore from a backup.')}`)}
const eraseBox=p=>h`<form data-f="reset" style="margin-top:28px"><p>${p}</p><input id="rz" placeholder="Type RESET to confirm" aria-label="Type RESET to confirm" autocomplete="off"><button class="danger">Erase this device’s records</button></form>`;
function setupUI(why,exit){lk(h`<form data-f="setup">${head('🛡️','Choose a passcode',why)}${who}${pw('p1','Passcode (6 or more characters)','new-password')}${pw('p2','Type it again','new-password')}<label class="f">Recovery key<input id="key" autocomplete="off" spellcheck="false" value="${newKey()}"></label><p>Save this key in Bitwarden. It is the only way back in if you forget the passcode, and it is shown once. You can paste your own from Keysmith instead (16 or more characters).</p>${btn('copyKey','Copy recovery key')}<label class="chk"><input id="ok" type="checkbox">I have saved the recovery key</label><p class="err" role="alert"></p><button class="pri">Encrypt my records</button>${exit?btn(exit[0],exit[1],'link'):''}</form>`)}
function askUI(next){lk(h`<form data-f="ask" data-next="${next}">${head('🔒','Confirm it is you',next==='off'?'Turning the passcode off stores your records unencrypted.':next==='fid'?'Enter your passcode once to turn on '+fidName+'.':'Enter your current passcode first.')}${who}${pw('pc','Current passcode','current-password',V.num)}<p class="err" role="alert"></p><button class="pri">Continue</button>${btn('lkOff','Cancel','link')}</form>`)}
async function finishUnlock(r){key=r.k;S=r.data;locked=false;del(KT);if(genRec())save();lkOff();render()}
function eraseAll(){for(const k of[K1,K2,KT,KBAD])del(k);V=null;key=null;S=blank();locked=false;legacy=null;undo=null;pending=null;mon=thisMon();tab='ov';lkOff();render();toast('All records erased')}

/* The first version stored records in plain text behind a 4-digit screen. This opens those and moves them over. */
let legacy=null;
const oldHash=async s=>{try{const b=await sub.digest('SHA-256',te.encode('bt'+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{return'p'+btoa(s)}};
function legacyUI(){lk(h`<form data-f="legacy">${head('🔒',greet(),'Enter your 4-digit PIN.')}${pw('pc','PIN','current-password',true)}<p class="err" role="alert"></p><button class="pri">Unlock</button>${btn('legacyForgot','Forgot it?','link')}</form>`)}
function legacyForgotUI(){lk(h`<form data-f="legacyRec">${head('🗝️','Forgot your PIN?',legacy.rp||legacy.rq?'Use either recovery method you set up.':'No recovery method was set for this PIN.')}${legacy.rp?pw('lp','Recovery password','off'):''}${legacy.rq?h`<label class="f">${legacy.rq}<input id="lq" autocomplete="off"></label>`:''}<p class="err" role="alert"></p>${legacy.rp||legacy.rq?h`<button class="pri">Unlock</button>`:''}${btn('legacyUI','Back','link')}</form>${eraseBox('Last resort: erase this device’s records, then restore from a backup.')}`)}
function legacyOpen(){S=normalise(legacy);del(KT);setupUI('Your old PIN hid the screen but left your records readable in the browser. A new passcode encrypts them.',['legacySkip','Continue without a passcode'])}

let fidNew=null;
const FORMS={
  async fid2(){try{await fidFinish(fidNew,await fidAsk(fidNew.id,fidNew.salt))}catch(e){pickUntil=0;err(fidErr(e))}},
  async unlock(){if(waiting())return;const p=val('pc');if(!p)return;err('Unlocking…');try{await finishUnlock(await openVault(p,'pw'))}catch{failed('That passcode is not right.')}},
  async recover(){err('Unlocking…');try{const r=await openVault(val('rk').trim(),'rk');await finishUnlock(r);setupUI('You are back in. Choose a new passcode. Your old one still works until you do.',['lkOff','Keep my old passcode'])}catch{err('That key does not match.')}},
  async ask(fm){if(waiting())return;err('Checking…');let got;try{got=await passUnseal(val('pc'),V.pw)}catch{return failed('That passcode is not right.')}del(KT);
    if(fm.dataset.next==='fid'){err('');let o;try{o=await fidMake();fidRaw=got;if(o.prf)await fidFinish(o,o.prf);else{fidNew=o;lk(h`<form data-f="fid2">${head('🔓','One more look',`Confirm with ${fidName} to finish.`)}<p class="err" role="alert"></p><button class="pri">Continue</button>${btn('lkOff','Cancel','link')}</form>`)}}catch(e){pickUntil=0;fidRaw=null;err(fidErr(e))}return}
    if(fm.dataset.next==='off'){await q;V=null;key=null;save();lkOff();render();toast('Passcode off. Records are no longer encrypted.')}else setupUI('This replaces your old passcode and your old recovery key.',['lkOff','Cancel'])},
  async setup(){const a=val('p1'),k=val('key').trim();if(a.length<6)return err('Use 6 or more characters.');if(a!==val('p2'))return err('The two passcodes do not match.');if(k.length<16)return err('The recovery key needs 16 or more characters.');if(k===a)return err('Make the recovery key different from the passcode.');if(!$('ok').checked)return err('Save the recovery key, then tick the box.');
    err('Encrypting…');const had=V?.fid,n=await makeVault(a,k);await q;V=n.meta;key=n.key;locked=false;genRec();save();await q;
    if(broken||!JSON.parse(get(K2)||'{}').c)return err('This browser would not save. Nothing was changed.');
    del(K1);del(KBAD);legacy=null;undo=null;lkOff();render();toast(had?`Passcode changed. Turn ${fidName} on again in Watchman.`:'Your records are now encrypted')},
  async legacy(){if(waiting())return;if(await oldHash(val('pc'))===legacy.pin)legacyOpen();else failed('That PIN is not right.')},
  async legacyRec(){if(waiting())return;const p=val('lp').trim(),a=val('lq').trim().toLowerCase().replace(/\s+/g,' ');if(p&&await oldHash('rp:'+p)===legacy.rp||a&&await oldHash('ra:'+a)===legacy.ra)legacyOpen();else failed('That does not match.')},
  reset(){if(val('rz').trim().toUpperCase()==='RESET')eraseAll();else{$('rz').value='';$('rz').placeholder='Type RESET exactly'}}
};

/* Take in anything another tab saved. Runs before every action, so an old copy never overwrites a newer one. */
async function sync(){
  const now=get(K2);if(locked||broken||now===seen)return;if(!now)return location.reload();
  const d=JSON.parse(now);if(!!d.enc!==!!V)return location.reload();
  const s=normalise(d.enc?JSON.parse(tdc.decode(await unseal(key,d))):d);if(d.enc)V=d;S=s;seen=now;undo=null;
}
/* ---------- actions ---------- */
const need=(a,m='Enter an amount above zero')=>a>0||(toast(m),false);
const drop=(list,i,msg)=>undoable(msg,()=>{S[list]=S[list].filter(x=>x.id!==i)});
const ACT={
  go(t){tab=t;pending=null;render();scrollTo(0,0)},cur(){S.disp=S.disp==='GBP'?'GHS':'GBP';commit()},
  mon(n){mon=shift(mon,+n);render()},today(){mon=thisMon();render()},gomon(m){mon=m;render();scrollTo(0,0)},
  icat(c){ACT.cat(c,'inc')},cat(c,k='exp'){tab='tx';query='';kind=k;render();query=c;$('qs').value=c;$('list').innerHTML=entryList();scrollTo(0,0)},
  verse(){vo++;render()},snooze(){S.snooze=ymd(new Date(Date.now()+7*864e5));commit()},store(m){S.storeMode=m;commit(m==='add'?'Storehouse entries are now counted':'Storehouse entries are not counted')},
  add(){sheet()},pick(c){sheet(null,{cat:c})},nospend(){const m=grown();grew=true;scrollTo(0,0);undoable(m,()=>S.days.push(td()))},edit(i){const t=S.tx.find(x=>x.id===i);if(t)sheet(t)},close:closeSheet,quick(s){const[cat,a]=s.split(':');sheet(null,{cat,amt:+a})},
  delTx(i){const t=S.tx.find(x=>x.id===i);undoable('Entry deleted',()=>{const bl=t.billId&&S.bills.find(x=>x.id===t.billId);if(bl&&t.billDue&&billAfter(bl,t.billDue)===bl.next)bl.next=t.billDue;debtShift(t,1);goalShift(t,-1);S.tx=S.tx.filter(x=>x!==t)})},
  delRec(i){drop('rec',i,'It will no longer repeat')},undo(){$('toast').hidden=true;const u=undo;undo=null;u?.()},
  rate(){const r=parseFloat(val('rt'));if(need(r,'Enter a rate above zero')){S.rate=r;commit(`£1 is now ₵${n2(r)} for new entries`)}},
  open(){const a=num('ob'),by=places().filter(p=>p[0]!=='tbill').map(p=>({id:p[0],amt:num('ob-'+p[0]),cur:val('obc-'+p[0])})).filter(x=>x.amt);
    undoable('Starting balance saved',()=>{S.open=!a&&!by.length?null:{amt:a||0,cur:val('obc'),rate:S.rate,by};trimMoves()})},
  setBud(){const a=num('ba');if(need(a)){S.bud[val('bc')]={amt:a,cur:val('bu')};commit('Budget set')}},delBud(c){undoable('Budget removed',()=>delete S.bud[c])},
  addCat(){const c=makeCat(val('nc'));if(c)c.had?toast('That category already exists'):commit(`${c.name} added`)},
  setPlace(){const a=num('spa'),id=val('spl');if(Number.isNaN(a))return toast('Enter how much is there');const diff=r2(cv(a,val('spc'))-(byPlace(thisMon()).get(id)||0));if(!diff)return toast('It already matches');
    undoable(`${placeOf(id)[1]} set to ${fc(a,val('spc'))}`,()=>S.moves.push({id:uid(),date:td(),amt:Math.abs(diff),cur:S.disp,rate:S.rate,from:diff>0?'':id,to:diff>0?id:''}))},
  move(){const a=num('ma'),x=val('mf'),y=val('mt');if(x===y)return toast('Choose two different places');if(!need(a))return;const has=byPlace(thisMon()).get(x)||0;if(r2(cv(a,val('mc')))>has)return toast(`${placeOf(x)?.[1]||'Not sorted yet'} only has ${f(has)} in the app`);undoable(`Moved to ${placeOf(y)[1]}`,()=>S.moves.push({id:uid(),date:td(),amt:a,cur:val('mc'),rate:S.rate,from:x,to:y}))},
  sortAll(i){const a=byPlace(thisMon()).get('')||0;if(a>0&&placeOf(i))undoable(`${f(a)} put in ${placeOf(i)[1]}`,()=>S.moves.push({id:uid(),date:td(),amt:a,cur:S.disp,rate:S.rate,from:'',to:i}))},
  delMove(i){drop('moves',i,'Move removed')},
  addPlace(){const n=val('np').trim().replace(/\s+/g,' ');if(!n)return toast('Enter a name');if(places().some(p=>p[1].toLowerCase()===n.toLowerCase()))return toast('That place already exists');S.places.push({id:uid(),name:n});commit(`${n} added`)},
  delPlace(i){undoable('Place removed. Its money is now “Not sorted yet”.',()=>{S.places=S.places.filter(p=>p.id!==i)})},
  billNew(){billSheet()},billEdit(i){const b=S.bills.find(x=>x.id===i);if(b)billSheet(b)},billDel(i){closeSheet();drop('bills',i,'Bill deleted')},
  billPay(i){const b=S.bills.find(x=>x.id===i);if(b?.next)sheet(null,{cat:b.cat,amt:b.amt,cur:b.cur,note:b.name,date:td(),place:b.place},{id:b.id,due:b.next})},
  paid(){const l=[...S.tx].filter(isInc).sort((a,b)=>b.date.localeCompare(a.date)),x=l.find(t=>t.payday)||l.find(t=>t.cat==='Salary');sheet(null,{type:'inc',cat:x?.cat||'Salary',amt:x?.amt,cur:x?.cur||S.disp,place:x?.place,date:td(),payday:true})},
  payMoved(){$('payd').open=true;$('pnx').scrollIntoView({block:'center'});$('pnx').focus({preventScroll:true})},
  movePay(){const d=val('pnx'),t=td();if(!/^20\d\d-\d\d-\d\d$/.test(d)||d<=t)return toast('Choose a date after today');if(gapDays(t,d)>92)return toast('Choose a date within three months');undoable(`Next payday is ${lday(d)}`,()=>{S.pay.next=d})},
  setPay(){const every=val('pe'),day=Math.round(num('pd')),date=val('pn'),k=num('pk');if(every==='month'&&!(day>=1&&day<=31))return toast('Choose a day from 1 to 31');if(['week','2week'].includes(every)&&!/^20\d\d-\d\d-\d\d$/.test(date))return toast('Choose a date');
    undoable('Payday saved',()=>{S.pay={every,day:day>=1&&day<=31?day:S.pay.day,date:['week','2week'].includes(every)?date:'',next:'',keep:k>0?k:0,cur:val('pkc')}})},
  trend(k){if(TREND[k]){trend=k;render()}},
  rvDone(){const l=checkPlan(),t=td();tab='ov';mon=thisMon();grew=!tended().has(t);undoable(l.length?'Review done. Your balances now match.':'Review done. Well tended.',()=>{
    for(const x of l)if(x.kind==='move')S.moves.push({id:uid(),date:t,amt:x.k,cur:S.disp,rate:S.rate,from:x.into?'':x.p[0],to:x.into?x.p[0]:''});
      else S.tx.push({id:uid(),type:x.kind,amt:x.k,cur:S.disp,rate:S.rate,cat:x.kind==='exp'?'Other':'Other income',note:x.kind==='exp'?'Missed spending, found in review':'Missed income, found in review',purpose:'',date:t,place:x.p[0]});
    if(!S.reviews.includes(t))S.reviews.push(t);if(!S.days.includes(t))S.days.push(t)});scrollTo(0,0)},
  backup(){tab='wm';pending=null;render();$('bkc').scrollIntoView({block:'start'})},
  newCat(){$('ncb').hidden=false;$('ncs').focus();$('ncb').scrollIntoView({block:'center'})},
  saveCat(){const k=$('ct').dataset.k,c=makeCat(val('ncs'),k);if(!c)return;if(!c.had)commit();$('ct').innerHTML=catGrid(k,c.name);sheetType();toast(c.had?`${c.name} was already there, so it is selected`:`${c.name} added`);document.querySelector('[name=ct]:checked').parentElement.scrollIntoView({block:'center'})},
  delInc(c){undoable(`${c} removed. Its entries stay.`,()=>{S.incCats=S.incCats.filter(x=>x!==c)})},
  delCat(c){undoable(`${c} removed. Its entries stay.`,()=>{S.cats=S.cats.filter(x=>x!==c)})},
  addGoal(){const a=num('ga'),n=val('gn').trim(),by=val('gb');if(!n)return toast('Name your goal');if(need(a,'Enter a target above zero')){S.goals.push({id:uid(),name:n,target:a,saved:Math.max(0,num('gs')||0),cur:val('gu'),by:/^20\d\d-(0[1-9]|1[0-2])$/.test(by)?by:''});commit('Goal added')}},
  fund(i,s=1){const a=num('f'+i),g=S.goals.find(x=>x.id===i),log=$('gx'+i).checked;if(!need(a))return;
    if(s<0&&a>g.saved+.005)return toast(`${g.name} holds ${fc(g.saved,g.cur)}`);
    if(s<0&&log&&cv(a,g.cur)>pot(thisMon())+.005)return toast(`Your savings hold ${f(pot(thisMon()))}. Untick the box to change the goal alone.`);
    undoable(s>0?`Added to ${g.name}`:`Taken out of ${g.name}`,()=>{if(!log){g.saved=r2(g.saved+s*a);return}
      const t={id:uid(),type:s>0?'exp':'wd',amt:a,cur:g.cur,rate:S.rate,cat:'Savings',note:'',purpose:s>0?'':'Other',date:td(),goalId:g.id};S.tx.push(t);goalShift(t,1)})},unfund(i){ACT.fund(i,-1)},delGoal(i){drop('goals',i,'Goal deleted')},
  invest(){sheet(null,{cat:'Investments'})},
  invVal(){const a=num('iv'),c=val('ivc');if(!(a>=0))return toast('Enter what it is worth now');undoable('Value saved',()=>{S.invVal={amt:a,cur:c,base:invNet(c),date:td()}})},
  stAdd(){const a=num('sa'),w=val('sty')==='w',c=val('sc');if(!need(a))return;if(w&&cv(a,c)>pot(thisMon())+.005)return toast(`The storehouse holds ${f(pot(thisMon()))}`);const o={id:uid(),type:w?'wd':'exp',amt:a,cur:c,rate:S.rate,cat:'Savings',purpose:w?val('swp'):'',note:val('sn').trim(),date:td()};mon=thisMon();undoable(w?'Withdrawn to cash':'Stored',()=>S.tx.push(o))},
  stDel(i){drop('store',i,'Storehouse entry deleted')},
  addDebt(){const a=num('da'),n=val('dn').trim();if(!n)return toast('Name the debt');if(need(a)){S.debts.push({id:uid(),name:n,orig:a,bal:a,cur:val('du')});commit('Debt added')}},
  pay(i){const d=S.debts.find(x=>x.id===i),a=Math.min(num('dp'+i),d.bal),log=$('dx'+i).checked;if(need(a))undoable(a>=d.bal?`${d.name} is paid off`:'Payment recorded',()=>{d.bal=r2(d.bal-a);if(log)S.tx.push({id:uid(),type:'exp',amt:a,cur:d.cur,rate:S.rate,cat:'Debt',note:d.name,purpose:'',date:td(),debtId:d.id})})},
  delDebt(i){drop('debts',i,'Debt deleted')},note(){S.notes[mon]=val('jn');commit('Reflection saved')},
  async fid(){err('');try{const x=await fidAsk(ub(V.fid.id),ub(V.fid.s)),k=await sub.importKey('raw',await unseal(await fidKey(x),V.fid),'AES-GCM',false,['encrypt','decrypt']);await finishUnlock({k,data:normalise(JSON.parse(tdc.decode(await unseal(k,V))))})}catch(e){pickUntil=0;err(fidErr(e))}},
  fidOn(){askUI('fid')},fidOff(){delete V.fid;save();render();toast(fidName+' is off')},
  lock,lkOff(){fidRaw=fidNew=null;lkOff()},unlockUI,recover:recoverUI,legacyUI,legacyForgot:legacyForgotUI,setup(){setupUI('It encrypts everything stored on this device.',['lkOff','Cancel'])},chg(){askUI('chg')},off(){askUI('off')},
  legacySkip(){legacy=null;locked=false;genRec();save();if(!broken)del(K1);lkOff();render()},
  async copyKey(){try{await navigator.clipboard.writeText(val('key'));toast('Recovery key copied')}catch{$('key').select();toast('Select the key and copy it')}},
  async dl(){const t=await backupText();if(t&&await saveFile(`budget-backup-${td()}.json`,t,'application/json'))backedUp('Backup made. Check that the file saved.')},
  async copy(){const t=await backupText();if(!t)return;try{await navigator.clipboard.writeText(t);backedUp('Backup copied. Paste it somewhere safe.')}catch{const b=$('bk');b.hidden=false;b.value=t;b.select();toast('Select the text and copy it')}},
  async csv(){const rows=[['Date','Type','Category','Purpose','Note','Amount','Currency','Cedis per pound','Goal','Place'],...[...S.tx].sort((a,b)=>a.date.localeCompare(b.date)).map(t=>[t.date,{exp:'Expense',inc:'Income',wd:'Taken out'}[t.type],t.cat,t.purpose,t.note,t.amt.toFixed(2),t.cur,t.rate,goalOf(t)?.name||'',placeOf(t.place)?.[1]||''])];if(await saveFile(`budget-entries-${td()}.csv`,'\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\r\n'),'text/csv'))toast('Spreadsheet exported')},
  read:readBackup,unread(){pending=null;render()},restore(){const p=pending;pending=null;tab='ov';mon=thisMon();undoable(`${p.tx.length} entries restored`,()=>{p.lockAfter=S.lockAfter;S=p;genRec()});scrollTo(0,0)},
  erase(){if(val('rs').trim().toUpperCase()==='RESET')eraseAll();else toast('Type RESET to confirm')}
};

/* ---------- events ---------- */
const stale=()=>!locked&&!broken&&get(K2)!==seen;
document.addEventListener('click',async e=>{if(e.target.id==='sheet')return closeSheet();if(e.target.id==='rf')pickUntil=Date.now()+12e4;const b=e.target.closest('[data-act]');if(!b)return;if(stale())try{await sync()}catch{return location.reload()}ACT[b.dataset.act]?.(b.dataset.i)});
document.addEventListener('submit',async e=>{e.preventDefault();if(e.target.id==='ef'){if(stale())try{await sync()}catch{return location.reload()}return saveEntry()}if(e.target.id==='bf'){if(stale())try{await sync()}catch{return location.reload()}return saveBill()}const b=e.submitter;if(b?.disabled)return;if(b)b.disabled=true;try{await FORMS[e.target.dataset.f]?.(e.target)}finally{if(b)b.disabled=false}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='ncs'){e.preventDefault();ACT.saveCat()}});
document.addEventListener('input',e=>{if(e.target.id==='qs'){query=e.target.value;$('list').innerHTML=entryList()}if(e.target.classList.contains('rvi'))$('rvp').innerHTML=planText()});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='py')t.dataset.set=1;if(t.id==='pe'){$('pdl').hidden=t.value!=='month';$('pnl').hidden=!['week','2week'].includes(t.value)}if(t.id.startsWith('rvc-'))$('rvp').innerHTML=planText();if(t.name==='ty'||t.name==='ct'||t.name==='pl'||t.id==='src')sheetType();if(t.id==='kd'){kind=t.value;$('list').innerHTML=entryList()}if(t.id==='bps')$('bp').type=t.checked?'text':'password';if(t.id==='sty')$('swp').hidden=t.value!=='w';if(t.id==='la'){S.lockAfter=+t.value;save();toast('Saved')}});
$('sheet').addEventListener('cancel',e=>{e.preventDefault();closeSheet()});

let hidAt=0,pickUntil=0,active=Date.now();
document.addEventListener('visibilitychange',()=>{if(!V||locked)return;
  if(document.hidden){hidAt=Date.now();document.body.classList.add('veil');if(!S.lockAfter&&Date.now()>pickUntil)lock()}
  else{document.body.classList.remove('veil');if(hidAt&&Date.now()-hidAt>=Math.max(S.lockAfter*1000,1)&&Date.now()>pickUntil)lock();active=Date.now()}});
for(const t of['pointerdown','keydown'])document.addEventListener(t,()=>active=Date.now(),true);
setInterval(()=>{if(V&&!locked&&Date.now()>pickUntil&&(Date.now()-active>3e5||document.hidden&&Date.now()-hidAt>=S.lockAfter*1000))lock()},5000);
/* Another tab changed the records: take its copy so neither overwrites the other. */
addEventListener('storage',async e=>{if(e.key!==K2)return;if(locked)return location.reload();try{await sync();render()}catch{location.reload()}});

/* ---------- start ---------- */
function start(){
  const a=get(K2),b=get(K1);let d=null,bad=false;
  for(const s of[a,b])if(s&&!d)try{const o=JSON.parse(s);if(o&&(o.enc||Array.isArray(o.tx)))d=o;else bad=true}catch{bad=true}
  if(bad){try{if(!get(KBAD))localStorage.setItem(KBAD,a||b)}catch{}setTimeout(()=>toast('Some saved data was damaged. A copy has been kept.'),300)}
  seen=a;
  if(d?.enc){V=d;locked=true;return unlockUI()}
  if(d?.pin){legacy=d;locked=true;return legacyUI()}
  if(d)S=normalise(d);
  try{localStorage.setItem(KT+'x','1');localStorage.removeItem(KT+'x')}catch{broken=true;toast('This browser is not saving. Entries will be lost when you close it.')}
  if(genRec()||(d&&!a))save();render();navigator.storage?.persist?.().catch(()=>{});
}
start();
fidReady.then(()=>{if(!fidOK)return;if(locked&&V?.fid&&$('pc')&&!val('pc'))unlockUI();else if(!locked&&tab==='wm'&&$('lk').hidden)render()});
}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
