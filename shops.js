// Every business gets its own front: trade, corporate style, sign construction, lettering, glazing and things by the door.
// Trades: OpenStreetMap tags (© OpenStreetMap contributors, ODbL 1.0) matched in shops-data.js, otherwise the name.
// Brand colours are drawn from memory of the public identities, simplified; layouts of the fronts are our own.
(()=>{
// trade: [icon, Uzbek caption, window display]
// displays: 0 shelves 1 clothes 2 tables 3 pharmacy 4 mirrors 5 bakery case 6 gadgets 7 office 8 jewels 9 flowers 10 parts 11 bar 12 hall 13 gym 14 curtains 15 fridge
const TR={
cafe:['cafe','KAFE',2],coffee:['cafe','COFFEE',2],rest:['rest','RESTORAN',2],milliy:['pot','MILLIY TAOMLAR',2],choy:['tea','CHOYXONA',2],fast:['burger','FAST FOOD',2],pizza:['pizza','PIZZA',2],lavash:['wrap','LAVASH · DONER',2],sushi:['sushi','SUSHI',2],fish:['fish','BALIQ',2],asia:['noodles','NOODLES',2],grill:['grill','GRILL',2],somsa:['pot','SOMSA',5],
bakery:['bakery','NONVOYXONA',5],cake:['cake','SHIRINLIKLAR',5],ice:['ice','MUZQAYMOQ',5],candy:['candy','SHIRINLIKLAR',5],nut:['nut','QURUQ MEVALAR',5],
bar:['bar','BAR',11],pub:['beer','PUB',11],club:['music','CLUB',11],hookah:['hook','LOUNGE',11],wine:['wine','ALKOMARKET',11],
super:['cart','SUPERMARKET',0],mini:['basket','OZIQ-OVQAT',0],meat:['meat','GO‘SHT',15],fruit:['fruit','MEVA-SABZAVOT',0],milk:['milk','SUT MAHSULOTLARI',15],water:['water','SUV',15],
pharm:['plus','DORIXONA',3],clinic:['med','KLINIKA',7],dent:['tooth','STOMATOLOGIYA',7],optic:['glasses','OPTIKA',8],lab:['lab','LABORATORIYA',7],vet:['paw','ZOO · VET',0],
wear:['hanger','KIYIM',1],shoes:['heel','POYABZAL',1],kids:['baby','BOLALAR UCHUN',1],toys:['teddy','O‘YINCHOQLAR',0],jewel:['gem','ZARGARLIK',8],watch:['watch','SOATLAR',8],bags:['bag','SUMKALAR',1],atelier:['needle','ATELYE',1],bridal:['ring','KELIN SALONI',1],fabric:['needle','GAZLAMALAR',1],
cosm:['lips','KOSMETIKA',3],perfume:['perfume','PARFYUMERIYA',8],beauty:['face','GO‘ZALLIK SALONI',4],hair:['cut','SARTAROSHXONA',4],barber:['mustache','BARBERSHOP',4],nails:['hand','NAIL STUDIO',4],spa:['spa','SPA · MASSAGE',14],
tech:['tv','TEXNIKA',6],phone:['phone','SMARTFONLAR',6],pc:['laptop','KOMPYUTERLAR',6],repair:['tools','TA’MIRLASH',10],
sofa:['sofa','MEBEL',12],lamp:['lamp','YORITGICHLAR',12],hard:['hammer','QURILISH MOLLARI',10],paint:['paint','BO‘YOQLAR',10],curtain:['curtain','PARDALAR',14],rug:['rug','GILAMLAR',14],doors:['door','ESHIKLAR',12],bath:['bath','SANTEXNIKA',12],electro:['bolt','ELEKTR',10],home:['lamp','UY UCHUN',12],kitchen:['pot','OSHXONA JIHOZLARI',12],
books:['book','KITOBLAR',0],paper:['pencil','KANSTOVARLAR',0],print:['print','POLIGRAFIYA',7],photo:['camera','FOTO',7],art:['palette','SAN’AT',8],gift:['gift','SOVG‘ALAR',8],flower:['flower','GULLAR',9],sport:['ball','SPORT',1],bike:['bike','VELO',10],gym:['gym','FITNES',13],music:['music','MUSIQA',12],
parts:['gear','EHTIYOT QISMLAR',10],wash:['wash','AVTOMOYKA',10],tire:['tire','SHINA',10],auto:['car','AVTOSERVIS',10],rent:['key','AVTOIJARA',7],fuel:['fuel','YOQILG‘I',0],
bank:['bank','BANK',7],cash:['cash','VALYUTA AYIRBOSHLASH',7],insure:['shield','SUG‘URTA',7],notary:['sign','NOTARIUS',7],law:['law','ADVOKATLAR',7],estate:['estate','KO‘CHMAS MULK',7],travel:['plane','SAYOHAT AGENTLIGI',7],post:['parcel','POCHTA · KURYER',7],mail:['mail','POCHTA',7],sim:['sim','MOBIL ALOQA',6],it:['code','IT',7],office:['case','OFIS',7],firm:['case','KOMPANIYA',7],
school:['school','TA’LIM',7],lang:['translate','TIL MARKAZI',7],kinder:['teddy','BOLALAR MARKAZI',7],uni:['school','INSTITUT',7],lib:['book','KUTUBXONA',0],
hotel:['bed','HOTEL',12],hostel:['bed','HOSTEL',12],theatre:['mask','TEATR',12],cinema:['movie','KINOTEATR',12],museum:['museum','MUZEY',12],karaoke:['mic','KARAOKE',11],pool:['pool','BILYARD',11],bowl:['bowl','BOWLING',11],game:['pad','GAME CLUB',6],
gov:['emblem','DAVLAT MUASSASASI',7],embassy:['flag','ELCHIXONA',7],police:['emblem','IIB',7],faith:['mosque','',12],church:['church','',12],
laundry:['washer','KIR YUVISH',10],clean:['hanger','KIMYOVIY TOZALASH',10],keys:['key','KALIT YASASH',10],shoefix:['heel','POYABZAL TA’MIRI',10],smoke:['smoke','TOBACCO',11],home2:['estate','TURAR JOY MAJMUASI',12],mall:['store','SAVDO MARKAZI',1],shop:['store','DO‘KON',0],ev:['fuel','EV CHARGE',6],locker:['parcel','POSTAMAT',10],plate:['emblem','',7],none:['store','',0]}; // new trades go last: shops-data.js stores their order
// \b in JavaScript only knows Latin letters, so word edges are spelled out for Cyrillic
const wordy=r=>new RegExp(r.source.replace(/\\b/g,'(?:(?<=[\\p{L}\\d])(?![\\p{L}\\d])|(?<![\\p{L}\\d])(?=[\\p{L}\\d]))').replace(/\\w/g,'[\\p{L}\\d]'),'iu');
// Name rules, first match wins. Used where OpenStreetMap gives no closer tag.
const RULES=[
['ev',/tok ?bor\b|charging|зарядн|revo charge|ev ?charge/i],['locker',/locker ?post|постамат/i],
['none',/долбо|[хx]у[йяеё]|пизд|бляд|\bеба|мудак|пидор|гандон|\bfuck|станция метро|\bтупик\b|строящ|ordinary house|территория|лошадиная зона|ЧИЛАНЗАР$|фонтан|fountain|^массив|^улица|квартал,? ?\d|^\d+\s?дом$|^дом \d+|^\d{1,3}\s?[а-я]$|заброш|памятник|остановк|парковк/i],
['plate',/^\(?(пнс|кнс|гвс|к?тп|рп|атс|бсу)[\s)\d-]|насосн|котельн|hojatxona|tahoratxona|туалет|подстанц|корпус\b|^охрана|проходная|\bкпп\b|yotoqxona|об[щш]ежит|\bttj|classroom|лекцион|админист\S* здан|сторожка|беседка|dormitory|виварий|\bсклад/i],
['embassy',/посольств|elchixona|embassy|консульств/i],['faith',/мавзол|гробниц|хазрат|чиллахон|\bота$|масжид|masjid|мечеть|mosque/i],['church',/церк|храм|кирх|собор|church|епарх/i],
['shoefix',/ремонт обуви|poyabzal ta/i],['clean',/химчист|kimyoviy toz|dry clean/i],['laundry',/прачеч|laundry|kir yuv/i],['keys',/ключ/i],['atelier',/ателье|atel|пошив|швей|tikuv/i],
['bridal',/свадеб|kelin|bridal|wedding/i],['notary',/нотари|notari/i],['law',/адвокат|advokat|юрид|lawyer|legal|\blaw\b/i],
['dent',/стомат|stomat|dent|зуб|\btish\b|дента?\b/i],['optic',/оптик|optik|optic|линз|lens|очки/i],['lab',/лаборат|\blab|диагнос|мрт|\bузи\b|рентген/i],['vet',/\bzoo|зоо|ветер|\bvet|pet\b/i],['pharm',/аптек|dorixona|apteka|pharm|farm|фарм|oxy ?med|dori|дори[- ]|таблетк|999/i],
['spa',/массаж|massaj|massage|\bspa\b|сауна|sauna|hammom|баня/i],['nails',/ногт|маникюр|nail/i],['barber',/barber|барбер/i],['hair',/махерск|sartarosh|hair|причес/i],['beauty',/красот|beauty|эстети|estet|косметолог|cosmetolog|салон кра|go.?zallik/i],['perfume',/парфюм|parf|perfum/i],['cosm',/cosmet|космет|kosmet/i],
['clinic',/клиник|clinic|klinik|поликлин|больни|госпит|hospital|мед|\bmed|shifo|shifoxona|доктор|врач|medical|\bлор\b|диабет|вакцин|vaksin|венерол|невролог|материнств|хирург|санатор|диспансер|роддом|citymed|тансик|проктол|травм/i],
['kinder',/детск\w* сад|детсад|bog.?cha|ясли|kids? club|детский центр/i],['lang',/корейск|английск|язык|english|cambridge|\bielts|til markazi/i],['uni',/факультет|fakultet|\bуниверс(?!ал)|univer|институт|institut|академ|akadem/i],['school',/школ|school|учебн|o.?quv|maktab|лицей|litsey|колледж|kollej|курсы|academy|education|образов|эдукейшн/i],['lib',/библиотек|kutubxona|library/i],
['karaoke',/караоке|karaoke/i],['pool',/бил+ь?ярд|billiard|bilyard|snooker/i],['bowl',/боулинг|bowling/i],['game',/playstation|гейм|e-?sport|game|компьютерный клуб|cyber|vr\b/i],['hookah',/hookah|кальян|lounge|лаунж/i],
['pizza',/pizz|пицц|piza/i],['sushi',/sushi|суши|yapona|япон|roll/i],['coffee',/coffee|кофе|kofe|kofi|cofe|espresso/i],['somsa',/somsa|самса|сомса/i],['lavash',/lavash|лаваш|донар|doner|donar|шаурм|gyro|гиро/i],['fast',/burger|бургер|kfc|wendy|evos|chicken|hot.?dog|fast.?food|фаст|max way|les ailes|feed up|street 77/i],['choy',/чайхан|чайхон|чойхон|чойхан|авайхон|choyxona|choyhona|\btea\b|чай/i],['milliy',/\bosh\b|oshxona|\bош\b|ошхон|плов|palov|milliy|столов|пельмен|taom|таом|national food|манты/i],['grill',/гриль|grill|шашл|shashl|kebab|кебаб|steak|стейк|kabob/i],['asia',/wok|noodle|лагман|lag.?mon|kore|chin|китай|uyg.?ur|уйгур|кукси/i],['fish',/рыб|baliq|балик|\bfish|seafood/i],
['bakery',/пекарн|булоч|bakery|\bnon\b|\bнон\b|леп[её]ш|нонвой|tandir|тандыр|хлеб|pain |boulang|baget/i],['ice',/ice.?cream|морож|gelat|baskin|muzqaymoq/i],['cake',/кондитер|конфет|торт|cake|пирож|плюш|сладост|shirinlik|вафл|waffle|waff|donut|cookie|patisser|шокол|chocol|choco/i],['nut',/сухофр|орех/i],['wine',/алко|вино|винн|wine|вина|\balco|арака/i],['pub',/\bpub\b|\bпаб|пив|beer|пиво/i],['bar',/\bbar\b|\bбар\b/i],['club',/\bclub\b.*(night|dance)|ночной/i],['cafe',/кафе|cafe|kafe/i],['rest',/ресторан|restoran|restaurant|trattor|bistro|тойхон|to.?yxona|бистро/i],
['meat',/мясо|мясн|go.?sht|goʻsht|колбас/i],['fruit',/фрукт|овощ|meva|мева|sabzavot/i],['milk',/молоч|\bsut\b|\bсыр\b/i],['water',/питьев|aqua|\bsuv\b/i],['super',/korzinka|makro|supermarket|супермаркет|havas|макро|хавас|\bolma\b|carrefour|magnum|baraka market|гипермаркет|bi1/i],
['kids',/детск|bolalar|\bkids?\b|baby|малыш|мамин/i],['toys',/игруш|toys?\b|o.?yinchoq/i],['shoes',/обув|poyabzal|shoes|ecco|basconi/i],['jewel',/ювелир|zargar|jewel|золот|gold|oltin|жемчуг|diamond|brilliant|бриллиант|silver/i],['watch',/часы|часов|soat|watch/i],['bags',/сумк|sumka|bags/i],['fabric',/ткан|пряжа|gazlama|textile|текстил|шторы и/i],['curtain',/штор|parda|curtain/i],['rug',/ковр|gilam|carpet/i],
['flower',/цвет|gul(lar)?\b|flower|flora|букет|роз[ыа]/i],['gift',/подар|souvenir|сувенир|sovg|gift/i],['books',/книг|kitob|\bbook/i],['paper',/канц|kans/i],['print',/типограф|полиграф|print|принт|копи|copy|реклам/i],['photo',/фото|foto|photo|kodak/i],['art',/галере|gallery|художн|антиквар|багет|\bart\b/i],
['sim',/beeline|ucell|uzmobile|mobiuz|perfectum|uztelecom|билайн/i],['phone',/chehol|чехол|чехл|телефон|phone|smartfon|samsung|xiaomi|mi store|iphone|apple|macbro|мобил|gsm/i],['pc',/компьют|computer|notebook|ноутбук|laptop/i],['tech',/техник|texnik|electron|электроник|mediapark|elmakon|artel|техно|texno|\blg\b/i],
['sofa',/мебел|mebel|матрас|диван|furniture|matras/i],['lamp',/люстр|\bсвет\b|светильн|light|yoritg/i],['paint',/краск|обои|bo.?yoq/i],['doors',/двер|eshik|окна|okna|жалюзи/i],['bath',/сантех|santex|кафел|плитк|керам/i],['electro',/электро|elektr/i],['hard',/строй|туникабонд|хозяйств|хозмаг|металл|мрамор|пиломат|floorpan|qurilish|инструмент|хозтовар|xo.?jalik|хоз\b|metall/i],['kitchen',/посуд|кухн|kitchen/i],['home',/\bhome\b|интерьер|декор|decor/i],
['parts',/запчаст|автомаг|ehtiyot|масл[оа]|аккумул|akkum/i],['wash',/мойк|carwash|moyka|car wash/i],['tire',/шин(а|ы|омонтаж)|vulkan|вулкан/i],['fuel',/азс|п[еэ]трол|бензин|лукойл|lukoil|mustang|мустанг|neftegaz|нефтегаз|метан|пропан|metan|petrol|заправ/i],['auto',/авто|техосмотр|avto|\bauto|motors|тюнинг/i],
['cash',/обмен|valyuta|exchange|ломбард|lombard/i],['insure',/страх|sug.?urta|insurance/i],['bank',/банк|bank|\bnbu\b|\bнбу\b|\bsqb\b|микрокред|kredit/i],['estate',/недвиж|real estate|риэлт|kochmas|развитие/i],['travel',/\btour|\bтур\b|такси\b|taxi\b|travel|туризм|авиакас|авиабил|airlines|airways|flydubai|sayohat|trip/i],['post',/\bbts\b|express|cdek|сдэк|dhl|fedex|ups\b|boxberry|курьер|cargo|логист|logist|ozon|wildberries|uzum/i],['mail',/почт|отделение связи|pochta/i],['it',/\bit\b|soft|digital|web|софт/i],
['gym',/fitness|спортзал|фитнес|gym|\bspo?rt club|тренаж|йога|yoga/i],['hostel',/hostel|хостел/i],['hotel',/hotel|отель|гостиниц|guest house|mehmonxona|plaza hotel/i],['theatre',/театр|teatr/i],['cinema',/кинотеатр|cinema|kino/i],['museum',/музей|muzey|museum/i],
['police',/милиц|\bгаи\b|внутренн\w* дел|\bгом\b|рувд|\bровд|\bруб\b|пост дпс|участков|опорн|ички|уввд|ивб|ювд|police/i],['gov',/министер|vazirlig|хоким|hokim|комитет|qo.?mita|\bсуд\b|\bsudi?\b|\bмфй|\bmfy|кадастр|\bовир|пожарн|стандартиз|\bжэк|\bрэп\b|\bгни\b|\bзагс|военком|водоканал|энергосб|газтаминот|пенсион|прокур|налог|soliq|мчс|агентство|agentlig|департамент|управлен|boshqarma|инспек|махал|mahalla|центр занят|davlat|республ|respublik|шахар|городск|районн/i],
['wear',/одежд|обмундиров|kiyim|fashion|бутик|boutique|butik|style|стиль|мода\b|nike|adidas|puma|zara|джинс|jeans|collection|трикот|пальто|lc waikiki|terranova/i],['mall',/торгов|\bтрц|\bтц\b|рынок|базар|bozor|bazar|savdo markaz|mall|универмаг|торговый/i],['mini',/лар[её]к|минутка|маркет|market|magazin|магазин|продукт|oziq|mart\b|gastronom|гастроном|товары/i],['home2',/жилой|\bжк\b|residence|turar joy|tjm/i],['office',/бизнес.?центр|business|офис|office/i],['repair',/ремонт|ремон\b|дом быта|станок/i],['smoke',/курил|табак|tabak|сиги\b/i],['firm',/завод|zavod|фабрик|\bооо|ooo|оао|mchj|\baj\b|llc|трест|компани|company|group|груп/i]];
for(const r of RULES)r[1]=wordy(r[1]);
const KIND=[,'gov','home2','school','shop','office','gov','clinic','cafe','rest','hotel','auto','mini','firm','museum','bank','gym','pharm','fast','faith','mall'];
const tradeOf=(n,k=4)=>{const s=n.replace(/[‘’`ʻʼ]/g,"'");for(const [t,r] of RULES){if(k===17&&t==='firm')break;if(r.test(s)&&!(k===17&&!['pharm','optic','clinic'].includes(t)&&0))return t}return k===4&&/^\p{L}+(ов|ев|ова|ева)( \p{L}+){0,2}$/iu.test(s)?'plate':KIND[k]||'shop'};
const ATL=window.SHOP_ATLAS,CAP=30,SIZE=2048,GL=40,LOGO=41;
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return (h^h>>>15)>>>0};
const nz=s=>s.replace(/[ʻʼ`´]/g,'‘').replace(/[„]/g,'“').replace(/ā|á|à|â|ã/g,'a').replace(/ō|ó|ô/g,'o').replace(/ñ/g,'n').replace(/[Çç]/g,'c').replace(/Ü/g,'U').replace(/Ö/g,'O').replace(/É/g,'E').replace(/…/g,'...').replace(/\s+/g,' ').trim();

// ---- identities ----------------------------------------------------------
// [name, board, letters, options]. f font: 0 grotesque 1 narrow 2 script 3 antiqua 4 round 5 square 6 brush; a accent; s sign type; c cladding; l logo picture; i icon; t text
const BR=[
[/korzinka|корзинка/i,0xffffff,0xd91b36,{l:'kor',e:1,a:0xd91b36,s:0,t:'korzinka',f:4}],[/^makro|^макро/i,0xc21328,0xffffff,{f:4,s:2,t:'makro',a:0xffffff}],[/^havas|хавас/i,0xf6c518,0xc3202c,{f:4,s:0}],[/^magnit|^магнит/i,0xe21b22,0xffffff,{f:0,s:0,t:'МАГНИТ'}],[/^baraka market/i,0x14803f,0xffffff,{f:4,s:0,i:'cart'}],
[/^7[- ]?eleven/i,0xffffff,0x0c7a4b,{f:0,s:0,t:'7-ELEVEN',st:[0xf58220,0xe2231a,0x0c7a4b]}],[/^gross/i,0x0f3275,0xffffff,{l:'gross',e:1,f:0,s:0,t:'GROSS'}],
[/^safia|^сафия/i,0xf3cb8c,0x52291f,{l:'safia',e:1,f:2,s:9,t:'Safia',a:0x52291f,c:'wood'}],[/^bon[!\s]*$/i,0x63251d,0xffebbd,{f:2,s:2,t:'Bon!',c:'wood'}],[/^evos|^[эе]вос/i,0xffffff,0x18853c,{l:'evos',f:0,s:0,a:0x18853c}],[/oqtepa.*lavash|актепа.*лаваш|октепа.*лаваш/i,0xffffff,0xbd1b25,{l:'oqtepa',f:0,s:0,a:0xbd1b25}],[/^kfc/i,0xc90724,0xffffff,{f:0,s:2,t:'KFC',st:[0xffffff,0xc90724,0xffffff,0xc90724]}],
[/^wendy/i,0xc8102e,0xffffff,{f:6,s:2,t:'Wendy’s',i:'burger'}],[/^black star/i,0x0c0c0d,0xffffff,{f:0,s:2,t:'BLACK STAR BURGER',i:'star'}],[/^bellissimo|^беллис+имо/i,0x087147,0xffffff,{l:'bell',e:1,f:2,s:0,t:'Bellissimo'}],[/^feed ?up|^фид ?ап/i,0xffefbc,0x302934,{l:'feed',f:0,s:0}],[/^les ailes|^лес айлес/i,0xc8161d,0xffffff,{f:0,s:2,i:'chicken'}],[/^max way/i,0x17181a,0xffc629,{f:0,s:2,i:'burger'}],[/^chopar/i,0xe85a1a,0xffffff,{f:0,s:2,i:'pizza'}],[/^street 77/i,0x161616,0xffd02e,{f:5,s:3,i:'burger'}],[/^yapona ?mama|^японамама/i,0x17171a,0xe8413a,{f:0,s:2,i:'sushi'}],
[/^costa/i,0x6d1f37,0xffffff,{f:4,s:2,t:'COSTA COFFEE',i:'cafe'}],[/^black bear/i,0x151515,0xffffff,{f:0,s:1,t:'BLACK BEAR KOFI',i:'paw',c:'wood'}],[/^the buzz/i,0x141318,0xffd451,{f:5,s:3,t:'the buzz'}],[/^b&b/i,0x2b1d17,0xffe1b0,{f:3,s:1,c:'wood'}],[/^baskin/i,0xffffff,0xe4418f,{f:4,s:0,t:'baskin robbins',a:0x4a2417,i:'ice'}],[/^paul$/i,0x111111,0xffffff,{f:3,s:1,t:'PAUL',c:'black'}],[/^kulikov/i,0xf5ecdf,0x8a2231,{f:2,s:2,i:'cake'}],[/^tim.?s$/i,0x231f20,0xffffff,{f:0,s:2,i:'cafe'}],[/^dolce italia/i,0x1b5e3b,0xffffff,{f:2,s:2,st:[0x009246,0xffffff,0xce2b37]}],
[/^kapital ?bank|^капитал ?банк/i,0xffb720,0x151a23,{f:0,s:0,t:'KAPITALBANK',i:'bank'}],[/hamkorbank/i,0xffffff,0x008950,{l:'ham',f:0,s:0,a:0x008950}],[/ipak yo|ipak yö/i,0xffffff,0x164d42,{l:'ipak',f:0,s:0,a:0x1a8a63}],[/^ipoteka|ипотека/i,0xffffff,0x006435,{l:'ipoteka',f:0,s:0,a:0x006435}],[/^sqb|sanoatqurilish|промстрой/i,0xffffff,0x193556,{l:'sqb',f:0,s:0,a:0x193556}],[/^xalq ?bank|^халк ?банк/i,0xffffff,0x0c594c,{l:'xalq',f:0,s:0,a:0x0c594c}],[/^nbu$|^нбу$/i,0x00377d,0xffdc86,{f:3,s:0,t:'NBU'}],[/^asaka ?bank|^асака ?банк/i,0xffffff,0xc52031,{f:0,s:0,t:'ASAKABANK',a:0xc52031}],[/^infin/i,0xffffff,0x1f4e9c,{f:0,s:0,t:'InfinBANK',a:0xf08a1c}],[/^agro ?bank|^агробанк/i,0x0b7a3f,0xffffff,{f:0,s:0,t:'AGROBANK',i:'leaf'}],[/^aloqabank|алока/i,0x0d4fa1,0xffffff,{f:0,s:0,t:'ALOQABANK'}],[/^tenge/i,0x0a8f5b,0xffffff,{f:0,s:0,t:'TENGE BANK'}],[/^davr ?bank|^давр ?банк/i,0x15803d,0xffffff,{f:0,s:0,t:'DAVR BANK'}],[/^turon ?bank|туронбанк/i,0x0b3f86,0xffffff,{f:0,s:0,t:'TURONBANK'}],[/^kdb|кдб/i,0xffffff,0x0a4fa0,{f:0,s:0,t:'KDB BANK UZBEKISTAN',a:0x0a4fa0}],[/ofb|orient finans|ориент финанс/i,0x10294f,0xe8c37a,{f:3,s:0,t:'ORIENT FINANS BANK'}],[/трас?т ?банк|trastbank/i,0x0c4a8c,0xffffff,{f:0,s:0,t:'TRASTBANK'}],
[/^beeline|^билайн/i,0xffcb03,0x101010,{l:'bee',f:4,s:0,t:'beeline',st:[0xffcb03,0x101010,0xffcb03,0x101010]}],[/^ucell|^юсел/i,0xffffff,0x631071,{l:'ucell',f:4,s:0,a:0x631071,t:'Ucell'}],[/^mobiuz|ums$/i,0xe01f26,0xffffff,{f:4,s:0,t:'mobiuz'}],[/^uzmobile|uztelecom|узбектелеком/i,0xffffff,0x14488f,{l:'uztel',f:0,s:0,a:0x14488f}],[/^perfectum/i,0x1f2f79,0xffffff,{f:4,s:0}],[/^humans\b/i,0xfff5d4,0x101010,{l:'human',f:0,s:0,a:0x101010,t:'HUMANS'}],[/^paynet|^пайнет/i,0x00a651,0xffffff,{f:0,s:0,t:'PAYNET'}],
[/^mediapark/i,0xffffff,0x213668,{l:'media',f:0,s:0,a:0xe81730,t:'MEDIAPARK'}],[/^elmakon/i,0xffffff,0xe5232b,{f:0,s:0,t:'elmakon',a:0xe5232b}],[/^artel/i,0xe4002b,0xffffff,{f:4,s:2,t:'artel'}],[/samsung/i,0x1428a0,0xffffff,{f:0,s:2,t:'SAMSUNG'}],[/^mi[- ]?store|xiaomi/i,0xff6900,0xffffff,{f:4,s:0,t:'mi store'}],[/^huawei/i,0xffffff,0xcf0a2c,{f:0,s:0,t:'HUAWEI',a:0xcf0a2c}],[/^macbro/i,0x101113,0xffffff,{f:4,s:2,t:'MacBro',c:'black'}],[/apple|^ibox/i,0xf3f3f3,0x1b1b1d,{f:4,s:2,c:'white'}],[/^lg\b/i,0xffffff,0xa50034,{f:0,s:0,a:0xa50034}],[/^bosch/i,0xffffff,0xe20015,{f:0,s:0,t:'BOSCH',a:0x0a6ea8}],[/^nokia/i,0xffffff,0x124191,{f:0,s:0,t:'NOKIA',a:0x124191}],[/logitech/i,0x111111,0xffffff,{f:4,s:2,t:'logitech G'}],
[/^ozon/i,0x005bff,0xffffff,{f:4,s:0,t:'OZON',i:'parcel'}],[/^wildberries/i,0x8b1a96,0xffffff,{f:4,s:0,t:'wildberries',i:'parcel'}],[/^uzum/i,0x7000ff,0xffffff,{f:4,s:0,t:'uzum',i:'parcel'}],[/^cdek|сдэк/i,0x1ab248,0xffffff,{f:0,s:0,t:'CDEK',i:'parcel'}],[/^boxberry/i,0xed1651,0xffffff,{f:4,s:0,t:'boxberry',i:'parcel'}],[/^bts\b/i,0xf9fcff,0x143149,{l:'bts',f:0,s:0,a:0xf08a1c,i:'parcel'}],[/^dhl/i,0xffcc00,0xd40511,{f:0,s:0,t:'DHL',i:'parcel'}],[/^fargo/i,0x2a2f86,0xffffff,{f:0,s:0,t:'FARGO',i:'parcel'}],[/^ems\b|emu экспресс/i,0xf47b20,0xffffff,{f:0,s:0,i:'parcel'}],
[/^m cosmetic/i,0xffffff,0xb92c87,{l:'mcos',e:1,f:0,s:0,a:0xed5386,t:'M COSMETIC'}],[/^l.?occitane/i,0xffc72c,0x20305e,{f:3,s:1,t:'L’OCCITANE',c:'cream'}],[/^oriflame/i,0xffffff,0x3b7a57,{f:4,s:0,t:'ORIFLAME',a:0x3b7a57}],[/^faberlic/i,0xffffff,0x6d2077,{f:4,s:0,t:'faberlic',a:0x6d2077}],
[/^nike$|^найк$/i,0x111111,0xffffff,{f:0,s:2,t:'NIKE',c:'black'}],[/^adidas/i,0x0c0c0c,0xffffff,{f:4,s:2,t:'adidas',c:'black'}],[/^ли-нинг|^li-ning/i,0xc8102e,0xffffff,{f:0,s:2,t:'LI-NING'}],[/^new balance/i,0xffffff,0xcf0a2c,{f:0,s:2,t:'new balance',c:'white'}],[/^lacoste/i,0xffffff,0x004526,{f:1,s:2,t:'LACOSTE',c:'white'}],[/^zara$/i,0xf5f3ef,0x111111,{f:3,s:1,t:'ZARA',c:'white'}],[/^mango$/i,0xf5f3ef,0x111111,{f:3,s:1,t:'MANGO',c:'white'}],[/^lc waikiki/i,0xffffff,0x0055a5,{f:4,s:0,t:'LC WAIKIKI',a:0x0055a5}],[/^defacto/i,0x111111,0xffffff,{f:0,s:2,t:'DeFacto',c:'black'}],[/benetton/i,0x00843d,0xffffff,{f:1,s:0,t:'UNITED COLORS OF BENETTON'}],[/armani/i,0x0b0b0c,0xffffff,{f:3,s:1,t:'EMPORIO ARMANI',c:'black'}],[/^canali/i,0x1a1714,0xe7d6b1,{f:3,s:1,t:'CANALI',c:'stone'}],[/zegna/i,0x1d1a17,0xf1e6d0,{f:3,s:1,t:'ZEGNA',c:'stone'}],[/^u\.?s\.? polo/i,0x14234a,0xffffff,{f:3,s:2,t:'U.S. POLO ASSN.'}],[/^camper/i,0xc8102e,0xffffff,{f:0,s:2,t:'CAMPER'}],[/^rieker/i,0x7b1a2c,0xffffff,{f:4,s:2,t:'rieker'}],[/^salamander/i,0x0b6b3a,0xffffff,{f:3,s:2,t:'SALAMANDER'}],[/^miniso/i,0xe60012,0xffffff,{f:4,s:0,t:'MINISO'}],[/^mexx/i,0x111111,0xffffff,{f:0,s:2,t:'MEXX',c:'black'}],[/^parfois/i,0xf4efe8,0x1d1d1d,{f:3,s:1,t:'PARFOIS',c:'cream'}],[/^uztex/i,0x1b4f9c,0xffffff,{f:0,s:0,t:'UZTEX'}],
[/oxy ?med|окси ?мед/i,0xffffff,0x007cbc,{l:'oxy',f:4,s:0,t:'OXYmed',a:0x007cbc}],[/^999|аптек.*999/i,0xe5232b,0xffffff,{f:0,s:0,t:'999'}],[/аптек.*03/i,0xc8161d,0xffffff,{f:0,s:0,t:'АПТЕКА +03'}],[/dori[- ]?darmon|дори дармон/i,0x0b8a4a,0xffffff,{f:0,s:0,t:'DORI-DARMON',i:'plus'}],[/grand ?pharm|гранд ?фарм/i,0x0f6fb5,0xffffff,{f:0,s:0,t:'GRAND PHARM'}],[/^iqos/i,0xf6f4f0,0x1c1c1e,{f:4,s:2,t:'IQOS',c:'white',a:0x16b8b0}],
[/^uzcard/i,0xf8fafc,0x112c65,{l:'card',e:1,t:'UZCARD',f:0,s:0,a:0x112c65}],[/turkish airlines/i,0xc8102e,0xffffff,{f:4,s:2,t:'TURKISH AIRLINES',i:'plane'}],[/^fly ?dubai/i,0x005b9c,0xffffff,{f:4,s:0,t:'flydubai',st:[0xf58220]}],[/^knauf|кнауф/i,0x00a0e3,0xffffff,{f:0,s:0,t:'KNAUF'}],[/^jotun/i,0x14357a,0xffffff,{f:0,s:0,t:'JOTUN'}],[/^yamaha/i,0xffffff,0xd7001f,{f:0,s:2,t:'YAMAHA',a:0xd7001f}],[/^unesco/i,0x0077d4,0xffffff,{f:3,s:6}],[/goethe/i,0xa0c814,0x1d3a1b,{f:4,s:0,t:'GOETHE-INSTITUT'}],[/^cinematica/i,0xffffff,0x1e3992,{l:'cin',f:0,s:0}],[/^(anor|anorbank)/i,0xe4002b,0xffffff,{f:4,s:0,t:'anorbank'}],[/jw marriott/i,0x212733,0xf5f3d2,{l:'jw',f:3,s:1,c:'stone'}],[/^gm uz|chevrolet/i,0x1b1c1f,0xe5b53b,{f:0,s:2}],[/яндекс|yandex/i,0xfc3f1d,0xffffff,{f:0,s:0}],[/^tok ?bor\b/i,0x0f1f1a,0x5df08a,{f:4,s:2,t:'TOK BOR'}],[/^locker ?post/i,0xffc21a,0x17181b,{f:0,s:0,t:'LOCKERPOST'}],[/^tbc/i,0x00a3e0,0xffffff,{f:0,s:0,t:'TBC BANK'}],[/^lukoil|^лукойл/i,0xd2232a,0xffffff,{f:0,s:0,t:'LUKOIL'}],[/^texnomart|^техномарт/i,0xffc20e,0x17181b,{f:0,s:0,t:'texnomart'}],[/^asaxiy|^асахий/i,0x008dff,0xffffff,{f:4,s:0,t:'asaxiy'}],[/^mytaxi/i,0xffd200,0x111111,{f:0,s:0,t:'MyTaxi'}]
];
// ---- trade manners: board/letters pairs, sign types, claddings, fonts -------------------
const W=0xffffff,P=(...a)=>a;
const G={
 cafe:{p:[P(0x2a1b14,0xffdca6),P(0x1d2a26,0xf4e6c4),P(0xf2e7d5,0x6b3a22),P(0x3b2a4a,0xffd8ec),P(0x74362a,0xfff0d8),P(0x20262e,0xff9d5c),P(0xc9dccb,0x1f4a3a),P(0xe9b44c,0x3a2212)],s:[1,3,9,2,7,1],c:['wood','brick','black','cream','wood','green'],f:[2,6,3,4,2,1]},
 rest:{p:[P(0x231512,0xf3cf8d),P(0x14171c,0xe9d6b0),P(0x5a1420,0xffe3b6),P(0x0f2f2c,0xeed9a2),P(0x2b2f36,0xffffff),P(0xeadfca,0x4c2a18)],s:[1,1,2,3,8,9],c:['stone','wood','black','brick','marble'],f:[3,2,3,1,0]},
 milliy:{p:[P(0x0e4f6b,0xffe2a0),P(0x6a2016,0xffdf9a),P(0x0c5a54,0xfff0c8),P(0x3f2414,0xffca70),P(0x1f3f7a,0xffe08a)],s:[8,8,1,2],c:['wood','tile','brick'],f:[3,2,0,6]},
 fast:{p:[P(0xc4161c,W),P(0xf5b81c,0x3a1206),P(0x17181b,0xffb52e),P(0xe8551b,W),P(0x1f8a3c,W),P(0x8c1d18,0xffe08a)],s:[2,0,4,2,3],c:['panel','black','panel','brick'],f:[0,5,1,0]},
 sweet:{p:[P(0xf6d7dc,0x8c2350),P(0xf4e4c8,0x6a3a1c),P(0xd7efe8,0x1e6a5c),P(0x8a3b2a,0xffeccb),P(0xffd9a0,0x7a2c16),P(0x5c2f56,0xffe0f0)],s:[2,9,7,0,1],c:['cream','wood','white','tile'],f:[2,6,4,3]},
 bar:{p:[P(0x120d1a,0xff4fb0),P(0x0d141a,0x4fd8ff),P(0x1a0f0c,0xff9a3c),P(0x10160f,0x8dff6a),P(0x1b1216,0xff4a3d),P(0x15120c,0xffd766)],s:[3,3,1,3],c:['black','brick','wood'],f:[6,2,5,1]},
 wine:{p:[P(0x4c1022,0xffe2b8),P(0x1b2b1f,0xe8d28e),P(0x20242b,W),P(0x7a1720,W),P(0x2c2348,0xffd766)],s:[0,4,2,1],c:['panel','black','wood'],f:[3,0,1]},
 mart:{p:[P(0xc21f26,W),P(0x15803d,W),P(0xf07d1a,W),P(0x1c4fa1,0xffe45c),P(0xffd23c,0xb01c1c),P(0x0f766e,W),P(0xffffff,0x178240),P(0x7a1f6a,W)],s:[0,4,0,4,2],c:['panel','panel','white','plaster'],f:[0,4,5,1]},
 pharm:{p:[P(0x0b8a4a,W),P(0xffffff,0x0b8a4a),P(0x0f766e,W),P(0x1273b8,W),P(0xeaf7ee,0x127a45),P(0x2fa84f,W)],s:[0,4,2,0],c:['white','panel','white'],f:[0,4,0]},
 med:{p:[P(0xffffff,0x1766ad),P(0x1a6f9b,W),P(0xeaf5f2,0x0f8276),P(0x143f6b,W),P(0xf4f7fa,0xb3262e),P(0x0f9aa0,W)],s:[2,0,4,6],c:['white','panel','stone'],f:[4,0,3]},
 wear:{p:[P(0x121214,W),P(0xf3efe8,0x1a1a1c),P(0x2a2433,0xf0d9ff),P(0x6b1a2b,0xffe9d8),P(0xe9d3c4,0x5a2430),P(0x1f3140,0xe9f3ff),P(0xc9a27a,0x221610)],s:[2,1,2,1,3],c:['black','white','marble','cream','stone'],f:[3,4,1,0,3]},
 kids:{p:[P(0xff8a3c,W),P(0x2aa7d8,W),P(0xffd23c,0xc2255c),P(0x6fbf4a,W),P(0xe8528c,W),P(0x7a5bd0,W)],s:[4,2,0,4],c:['white','panel','cream'],f:[4,6,2]},
 lux:{p:[P(0x101114,0xf0cf88),P(0x0f2a3a,0xf2dfae),P(0x3b0f1c,0xf6d999),P(0xf1ece2,0x7b5a24),P(0x17241f,0xe6cf95)],s:[1,2,1],c:['marble','stone','black'],f:[3,3,2]},
 beauty:{p:[P(0xf7dfe3,0x9a2c5c),P(0x241a24,0xffa8d0),P(0xf3ece4,0x7a5a3a),P(0x5a2348,0xffe3f2),P(0xd9c9ea,0x4b2c74),P(0x1c1c1f,0xffd2b0)],s:[3,2,9,1,2],c:['cream','white','marble','black'],f:[2,6,3,4]},
 barber:{p:[P(0x16181c,W),P(0x1f2a3a,0xffd38a),P(0x3a1a16,0xfbe6c8),P(0x233029,0xf2e2b8)],s:[1,3,2],c:['wood','brick','black'],f:[1,5,3]},
 tech:{p:[P(0x0f1c33,0x7fd4ff),P(0xffffff,0x1557c0),P(0x14161a,W),P(0xe5232b,W),P(0x5b2bd6,W),P(0x006fb9,W)],s:[2,0,4,2],c:['black','white','panel'],f:[5,4,0]},
 build:{p:[P(0xf28c18,0x1a1a1a),P(0x1c4f8c,W),P(0xffcf24,0x202020),P(0xb8281e,W),P(0x2c5f3c,W),P(0x3a3d42,0xffc53a)],s:[0,4,0,2],c:['panel','plaster','panel','brick'],f:[0,1,5]},
 home:{p:[P(0x4a3322,0xffe5b0),P(0x20262c,W),P(0xefe7da,0x5a3a24),P(0x234a52,0xf3e4c4),P(0x6a4a7a,W),P(0x9a5b1e,W)],s:[2,1,0,4],c:['wood','stone','cream','panel'],f:[3,4,0]},
 cult:{p:[P(0x1b2f57,0xffe3a1),P(0x5a2430,0xfbe8cf),P(0xf3ecdc,0x7a2a1a),P(0x1f4a3a,0xf3e6c0),P(0x31294f,0xffdcb0)],s:[1,2,0],c:['stone','wood','cream','brick'],f:[3,0,6]},
 auto:{p:[P(0x17191d,0xffc933),P(0x22324c,W),P(0xc22a1e,W),P(0x0d5aa7,W),P(0xf5c211,0x17191d)],s:[0,2,4],c:['panel','black','plaster'],f:[5,0,1]},
 fin:{p:[P(0x12335e,W),P(0x0f5b49,0xf4e7bd),P(0xffffff,0x12335e),P(0x23262c,W),P(0x7a1c24,W),P(0x0d6e8a,W)],s:[2,0,4,2],c:['stone','marble','panel','granite'],f:[0,3,4]},
 office:{p:[P(0x1f2a36,W),P(0xe9ecee,0x1f3c5c),P(0x173a52,0xe4f1ff),P(0x3a2f28,0xf0e0c0),P(0x24463c,W),P(0x4a5058,W)],s:[6,2,6,0],c:['stone','granite','plaster','marble'],f:[0,3,4,1]},
 travel:{p:[P(0x0b6fb8,W),P(0xffffff,0x0b6fb8),P(0xf58220,W),P(0x0e8a8a,W),P(0x173a6b,0xffd766)],s:[0,2,4],c:['panel','white','stone'],f:[4,2,0]},
 edu:{p:[P(0x15509a,W),P(0xffffff,0x15509a),P(0xb3262e,W),P(0x1f7a5a,W),P(0xf5b81c,0x1b2f57),P(0x4a2c86,W)],s:[0,2,4],c:['panel','brick','plaster','stone'],f:[0,4,3]},
 hotel:{p:[P(0x1a1d24,0xffd98f),P(0x3b2a1b,0xffe1a6),P(0x14323c,0xf3e3b8),P(0xf0e8d8,0x5a3216),P(0x4a1520,0xffe0b0)],s:[1,2,8],c:['stone','marble','wood'],f:[3,2,1]},
 fun:{p:[P(0x1a1030,0xff5ad0),P(0x0b1f3a,0x5fe0ff),P(0x3a0d16,0xffd24a),P(0x10261c,0x7dff9a),P(0x22130a,0xffa040)],s:[3,2,3],c:['black','brick','panel'],f:[5,6,0]},
 gov:{p:[P(0x173a6b,W),P(0x7a1c24,0xffe3a1),P(0x0f5b49,W),P(0x2b2f36,0xf0dfb8)],s:[6],c:['stone','granite','plaster'],f:[3,0]},
 trade:{p:[P(0x1b3a5c,W),P(0x6a2430,0xffeccb),P(0x23262b,W),P(0x2f5a4a,0xfff4d8),P(0xe9e6de,0x7a1f1f),P(0x5a3a70,W),P(0xb57a17,W),P(0xf2f0ea,0x1d4d8a),P(0x0f766e,W)],s:[0,4,2,1,9],c:['panel','plaster','stone','brick','white'],f:[0,1,4,3,5]}};
const MAN={};for(const [g,l] of Object.entries({cafe:'cafe coffee hookah',rest:'rest grill fish sushi asia',milliy:'milliy choy somsa',fast:'fast pizza lavash',sweet:'bakery cake ice candy nut flower gift',bar:'bar pub club karaoke pool',wine:'wine smoke',mart:'super mini meat fruit milk water',pharm:'pharm',med:'clinic dent optic lab vet',wear:'wear shoes bags fabric atelier',kids:'kids toys kinder',lux:'jewel watch perfume bridal',beauty:'cosm beauty hair nails spa',barber:'barber',tech:'tech phone pc game sim it photo',build:'hard paint doors bath electro repair keys shoefix',home:'sofa lamp curtain rug home kitchen',cult:'books paper art music lib museum theatre',auto:'parts wash tire auto rent fuel bike',fin:'bank cash insure estate',office:'office firm notary law print home2 church',travel:'travel post mail',edu:'school lang uni',hotel:'hotel hostel',fun:'cinema bowl gym sport',gov:'gov embassy police faith plate',tech_:'ev locker',trade:'shop mall laundry clean'}))for(const t of l.split(' '))MAN[t]=G[g.replace('_','')];
const CLAD={wood:['WOOD',0x8a5a36],brick:['BRICK',0xa5593f],black:['METAL',0x25282c],white:['PANEL',0xe9ebea],cream:['PLASTER',0xe9dcc4],green:['WOOD',0x3f5f4e],stone:['STONE',0xcabda6],granite:['GRANITE',0x6d6862],marble:['STONE',0xe7e3da],panel:['PANEL',0],plaster:['PLASTER',0xd9cfbc],tile:['TILE',0x2b7f8c]};
const OLD={food:'cafe',market:'mini',mosque:'faith',beauty:'beauty',home:'home'};
const GENERIC=/^(кафе|cafe|ресторан|restaurant|салон красоты|магазин|аптека|клиника|отель|гостиница|hotel|стоматология|типография|издательство|ателье|авиакасса|учебный центр|бизнес[- ]?центр|бц|трц|трк|тц|ооо|ooo|оао|ао|аж|ип ооо|сп ооо|ansor|центр красоты|барбершоп|сеть аптек|медицинский центр|редакция|арт-галерея|студия красоты)\s+(?=[^\s№\d]\S)/i;
function split(raw){
 let s=nz(raw),sub='';if(s.length>20&&/\S{3,} \/ \S/.test(s))s=s.split(' / ')[0].trim();const lone=s.match(/^([^"«»“”]{2,}[^\s"«»“”])["»”]\s*([^"«»“”]*)$/);if(lone&&lone[1].trim().length>=lone[2].length*.6)s='"'+lone[1].trim()+'" '+lone[2];
 let m=s.match(/["«“]([^"»”]{2,})["»”]?/);
 if(m&&m[1].trim().length>2){sub=(s.slice(0,m.index)+' '+s.slice(m.index+m[0].length)).replace(/["«»“”(),]/g,' ').replace(/\s+/g,' ').trim();s=m[1].trim()}
 else{s=s.replace(/["«»“”]/g,'').trim();const g=s.match(GENERIC);if(g&&s.length>g[0].length+1){sub=g[1];s=s.slice(g[0].length).trim()}}
 const b=s.match(/^(.{3,}?)\s*\((.+?)\)?$/);if(b){s=b[1];sub=sub||b[2]}
 if(s.length>58)s=s.slice(0,58).replace(/\s+\S*$/,'');
 let lines=[s];if(s.length>21&&s.includes(' ')){let k=-1;for(let i=0;i<s.length;i++)if(s[i]===' '&&(k<0||Math.abs(i-s.length/2)<Math.abs(k-s.length/2)))k=i;lines=[s.slice(0,k),s.slice(k+1)]}
 return {lines,sub:sub.length>34?sub.slice(0,34).replace(/\s+\S*$/,''):sub}}
for(const b of BR)b[0]=wordy(b[0]);
// one spelling for places the map writes both ways, so that branches still match
const SAME=[[/^легион( ко)?\b.*|^legion( co)?$/i,'Legion Co','wine'],[/^теген$/i,'Tegen','mini'],[/^мустанг$/i,'Mustang','fuel'],[/^сомса$|^самса$/i,'Somsa','somsa'],[/^uzbekneftegaz|^узбекнефтегаз/i,'UzbekNefteGaz','fuel']].map(([r,n,t])=>[wordy(r),n,t]);
const info=new Map();
function styleOf(name,kind,trade,hours=''){ // one identity per name, so branches of a chain match
 const same=SAME.find(x=>x[0].test(name.trim()));if(same){name=same[1];trade=trade||same[2]}const key=name+'|'+(trade||kind)+hours;let r=info.get(key);if(r)return r;
 const tr=TR[trade]?trade:typeof kind==='number'?tradeOf(name,kind):(()=>{const t=tradeOf(name,4);return t!=='shop'?t:TR[kind]?kind:OLD[kind]||'shop'})();
 const b=BR.find(x=>x[0].test(nz(name))),g=MAN[tr]||G.trade,h=hash(nz(name).toLowerCase()),n=k=>(h>>>k*5)%997,cy=(a,k)=>a[n(k)%a.length],o=b?b[3]:{};
 const [bg,fg]=b?[b[1],b[2]]:cy(g.p,0),{lines,sub}=split(name);
 r={tr,g,brand:!!b,seed:h%9973/9973,h,bg,fg,ac:o.a??(lum(bg)>.55?fg:lum(fg)>.8?cy([0xffb347,0x7fd4ff,0xff6f61,0x9be37a,0xffd766],4):fg),s:o.s??cy(g.s,1),c:o.c||cy(g.c,2),f:o.f??cy(g.f,3),lines:o.t?[o.t]:lines,sub:o.t?'':sub,logo:o.l,emb:o.e,icon:o.i||TR[tr][0],own:!!o.i,cap:TR[tr][1],show:TR[tr][2],st:o.st,hours};
 // plain capitals for block fonts, but keep short mixed-case trade names as written
 if(!b&&[1,5].includes(r.f)||!b&&r.f===0&&n(5)%5<2)r.lines=r.lines.map(x=>x.toUpperCase());
  const fold={'Ğ':'G','Ö':'O','Ş':'S','Ü':'U','Ú':'U','İ':'I','Ç':'C','_':' ','—':'-','[':'(',']':')'};
 r.lines=r.lines.map(x=>x.replace(/[ĞÖŞÜÚİÇ_—\[\]]/g,c=>fold[c]).replace(/[^\p{Script=Latin}\p{Script=Cyrillic}\d\s.,\-–«»'‘’“”№&+/()!?:;·•%@#*]/gu,'').trim()).filter(Boolean);if(!r.lines.length)r.lines=[r.cap||'DO‘KON'];
 if(!b&&Math.max(...r.lines.map(x=>x.length))>17&&r.f!==1){r.f=1;r.lines=r.lines.map(x=>x.toUpperCase())}
 info.set(key,r);return r}
function lum(c){return ((c>>16)*.3+((c>>8)&255)*.59+(c&255)*.11)/255}
const mixc=(a,b,t)=>[16,8,0].reduce((r,s)=>r|Math.round(((a>>s)&255)*(1-t)+((b>>s)&255)*t)<<s,0);

// ---- textures ------------------------------------------------------------
let logos={};
function textures(T,scale,extra=[]){
 const c=document.createElement('canvas');c.width=c.height=SIZE*scale;const t=new T.CanvasTexture(c);t.anisotropy=8;
 const im=new Image();im.onload=()=>{c.getContext('2d').drawImage(im,0,0,c.width,c.height);t.needsUpdate=true};im.src=ATL.src;
 const d=document.createElement('canvas');d.width=d.height=1024;const q=d.getContext('2d'),u=new T.CanvasTexture(d);u.anisotropy=8;
 const src={...window.marks31};['evos','oqtepa','ipak','oxy'].forEach((n,i)=>{if(extra[i])src[n]=extra[i]});
 [...new Set(BR.map(b=>b[3].l).filter(Boolean))].forEach((n,i)=>{const X=i%4*256,Y=(i>>2)*128;if(!src[n]||i>31)return;const g=new Image();
  g.onload=()=>{const r=g.naturalWidth/g.naturalHeight||2,w=Math.min(248,120*r),h=w/r;q.drawImage(g,X+128-w/2,Y+64-h/2,w,h);u.needsUpdate=true};
  g.src=src[n];logos[n]=[X,Y]});
 return {sdf62:{value:t},logo62:{value:u}}}

window.shops62={TR,tradeOf,styleOf,textures,install};

// ---- building kit ----------------------------------------------------------
function install(K){
 const {FR,M,strip,rnd,street,prop32,fine,low,awning,put,homes,realSigns}=K,{min,max,round,abs,floor,PI,cos,sin}=Math;
 const glyph=(f,c)=>ATL.f[f][c]||ATL.f[0][c]||null;
 const width=(s,f,tr=0)=>{let w=0;for(const c of s)w+=(glyph(f,c)?.[6]??.4)+tr;return w-tr};
 // mode: 0 filled letters, 1 neon tube, 2 white face with a coloured rim, 3 dull painted letters
 function word(R,F,s,u,z,cap,d,color,o={}){
  const f=o.font||0,tr=o.track||0,W0=width(s,f,tr)*cap,k=min(1,(o.max||99)/W0),sx=cap*k,sz=cap*max(k,min(1,k*1.18));let x=u-(o.left?0:W0*k/2);z+=(cap-sz)/2;
  for(const c of s){const g=glyph(f,c);if(!g){x+=.4*sx;continue}
   if(g[2]){const X=x+g[4]*sx,Z=z+g[5]*sz,w=g[2]/CAP*sx,h=g[3]/CAP*sz;
    R.quad(F.at(X,d,Z),F.at(X+w,d,Z),F.at(X+w,d,Z+h),F.at(X,d,Z+h),[g[0]/SIZE,1-(g[1]+g[3])/SIZE],[(g[0]+g[2])/SIZE,1-g[1]/SIZE],GL,color,0,.5,o.glow??1.4,o.mode||0)}
   x+=(g[6]+tr)*sx}
  return W0*k}
 function icon(R,F,n,u,z,s,d,color,o={}){const g=ATL.i[n];if(!g)return;s*=1.25;const a=[F.at(u-s/2,d,z-s/2),F.at(u+s/2,d,z-s/2),F.at(u+s/2,d,z+s/2),F.at(u-s/2,d,z+s/2)];
  R.quad(...a,[g[0]/SIZE,1-(g[1]+60)/SIZE],[(g[0]+60)/SIZE,1-g[1]/SIZE],GL,color,0,.5,o.glow??1.4,o.mode||0)}
 function logo(R,F,n,u,z,h,d,glow=1.1,maxw=99){const g=logos[n];if(!g)return 0;if(h*2>maxw)h=maxw/2;R.quad(F.at(u-h,d,z),F.at(u+h,d,z),F.at(u+h,d,z+h),F.at(u-h,d,z+h),[g[0]/1024,1-(g[1]+128)/1024],[(g[0]+256)/1024,1-g[1]/1024],LOGO,0xffffff,0,.5,glow,0);return h*2}
 const lampOf=c=>lum(c)>.5?c:mixc(c,0xffffff,.45);
 function disc(R,F,u,z,r,d,c,up=.8,n=14,m=M.LIGHT){for(let i=0;i<n;i+=2){const p=k=>F.at(u+r*cos(k*2*PI/n),d,z+r*sin(k*2*PI/n));R.quad(F.at(u,d,z),p(i),p(i+1),p(i+2),[0,0],[1,1],m,c,up)}}

 // The lettering itself, one or two lines, fitted to the space.
 function letters(R,F,S,u,z,w,h,d,o={}){
  const two=S.lines.length>1,mode=o.mode||0,col=o.color??S.fg,L=S.lines,f=S.f,cap=two?h*.36:h*(o.fill||.56),gl=o.glow??1.4,big=f===2||f===6?1.12:1;
  if(S.logo&&logos[S.logo]&&!S.emb&&o.logo!==false){logo(R,F,S.logo,u,z+h*.06,h*.88,d,gl*.8,w);return}
  L.forEach((s,i)=>{const Z=two?z+h*(i?.12:.56):z+(h-cap*big)/2;
   if(o.deep)word(R,F,s,u+.02,Z-.025,cap*big,d-.07,o.deep,{font:f,max:w,glow:.05,mode:3});
   word(R,F,s,u,Z,cap*big,d,col,{font:f,max:w,glow:gl,mode,track:f===3&&s.length<9?.14:0})})}

 // One sign on a wall: u centre, z bottom, w × h, d distance from the wall.
 function sign(R,F,S,u,z,w,h,d){
  if(S.tr==='none')return;if(S.tr==='ev'||S.tr==='locker')return utility(R,F,S,u,w,4,d,3);if(S.tr==='plate')return plaque(R,F,S,u,z,min(w,1.9),min(h,.7),d);
  const {bg,fg,ac}=S,lt=lum(bg)>.55,type=S.s===7?0:S.s,ic=S.icon&&ATL.i[S.icon]&&w>2.3&&(S.emb||!(S.logo&&logos[S.logo])),capt=S.sub||(!S.brand||S.own?S.cap:''),sub=capt&&h>.66&&S.lines.length<2&&!S.logo&&nz(capt).toLowerCase()!==S.lines[0].toLowerCase()&&(S.sub||S.h%3>0);
  const sh=sub?h*.27:0,H=h-sh,tz=z+sh*.86;
  const subline=(c,D,U=u,X=w*.8)=>{if(sub)word(R,F,capt.toUpperCase(),U,z+h*.1,h*.17,D,c,{font:S.f===1?1:0,max:X,glow:.95,track:.1})};
  const left=(x,D,c,r=1)=>{if(S.emb&&logos[S.logo])logo(R,F,S.logo,x,z+h*.08,h*.84,D,1);else icon(R,F,S.icon,x,z+h/2,h*.62*r,D,c,{glow:1.3})};
  if(type===0||type===4){ // light box, optionally with a contrasting block for the emblem
   F.B(u,d-.04,z,w,.2,h,M.FLAT,bg,{up:lt?1.25:.75,snow:true});const D=d+.175,k=ic?h*1.05:0;
   if(type===4&&k){F.W(u-w/2+k/2,z,k,h,M.LIGHT,ac===fg?mixc(bg,lt?0:0xffffff,.22):ac,D,{up:.42});left(u-w/2+k/2,D+.015,lum(ac)>.6&&ac!==fg?bg:0xffffff)}
   else if(k)left(u-w/2+k*.55,D,fg,.95);
   for(const e of [z+.02,z+h-.05])F.W(u,e,w-.04,.03,M.LIGHT,S.logo?ac:lt?ac:lampOf(fg),D+.005,{up:1});
   if(S.st)S.st.forEach((c,i)=>F.W(u,z+h*(.03+.07*i),w-.04,h*.06,M.LIGHT,c,D+.008,{up:.7}));
   const U=u+k*.42,X=w-k-.3;letters(R,F,S,U,tz+(S.st?h*.08:0),X,H-(S.st?h*.08:0),D+.012,{glow:lt?.35:1.5});subline(fg,D+.012,U,X);return}
  if(type===3){ // neon tubes on a dark field
   const dark=lum(bg)>.3?0x15161a:bg,n=lum(fg)>.3?fg:ac;F.B(u,d-.04,z,w,.1,h,M.METAL,dark,{up:.15,snow:true});const D=d+.12,k=ic?h*.95:0;
   if(k)icon(R,F,S.icon,u-w/2+k*.62,z+h/2,h*.66,D,ac===n?0xff6fb0:ac,{mode:1,glow:2.3});
   letters(R,F,S,u+k*.42,tz,w-k-.3,H,D,{color:n,mode:1,glow:2.5,logo:false});subline(n,D,u+k*.42,w-k-.4);
   if(S.h%2){for(const e of [z+.06,z+h-.09])F.W(u,e,w-.2,.028,M.LIGHT,ac,D,{up:1.9})}return}
  if(type===6){ // institutions: stone slab, quiet letters, emblem
   F.B(u,d-.04,z,w,.12,h,M.GRANITE,mixc(bg,0x333333,.25),{up:.5,snow:true});const D=d+.1,k=ic?h*.95:0;F.W(u,z+.04,w-.1,.025,M.GOLD,0xcaa05a,D);F.W(u,z+h-.065,w-.1,.025,M.GOLD,0xcaa05a,D);
   if(k)left(u-w/2+k*.6,D,0xf0cf88,.85);letters(R,F,S,u+k*.42,tz,w-k-.35,H,D,{color:lum(fg)>.45?fg:0xf4ead2,glow:.85,fill:.46});subline(0xf0dfb8,D,u+k*.42,w-k-.4);strip(F,u,z+h+.05,w*.9,d+.3,0xffdfae,.04,1.5);return}
  if(type===8){ // carved timber, ornament and brass lamps
   F.B(u,d-.04,z,w,.16,h,M.WOOD,0x6a4227,{up:.8,snow:true});const D=d+.135,t=h*.13;F.W(u,z+t,w-t*2,h-2*t,M.FLAT,bg,D,{up:.7});
   const n=max(6,round(w/.42));for(let i=0;i<n;i++)for(const e of [z+t*.5,z+h-t*.5])if(fine)icon(R,F,'star',u-w/2+w*(i+.5)/n,e,t*.8,D+.01,0xe7b45a,{glow:.5});
   const k=ic?h*.85:0;if(k){disc(R,F,u-w/2+k*.72,z+h/2,h*.31,D+.01,0xf2dcab,.3);icon(R,F,S.icon,u-w/2+k*.72,z+h/2,h*.4,D+.03,bg,{glow:.05,mode:3})}
   letters(R,F,S,u+k*.45,z+t+(sub?h*.12:0),w-k-.5,h-2*t-(sub?h*.12:0),D+.02,{glow:1.2,fill:.62});if(sub)word(R,F,capt.toUpperCase(),u+k*.45,z+t+h*.03,h*.11,D+.02,fg,{max:w-k-.6,glow:.9,track:.1});return lamps(R,F,u,z+h,w,d)}
  if(type===9){ // emblem in a disc, script and an underline
   F.B(u,d-.04,z,w,.13,h,CL(S)[0],CL(S)[1],{up:.9,snow:true});const D=d+.11,r=h*.42,k=h;const board=lum(CL(S)[1])>.45?(lum(fg)<.4?fg:lum(bg)<.4?bg:0x3a2216):(lum(fg)>.5?fg:lum(bg)>.5?bg:0xffe9c8);
   disc(R,F,u-w/2+k*.6,z+h/2,r,D+.02,lt?bg:fg,.75);if(S.logo&&logos[S.logo])logo(R,F,S.logo,u-w/2+k*.6,z+h*.3,h*.4,D+.04,.9);else icon(R,F,S.icon,u-w/2+k*.6,z+h/2,h*.46,D+.04,lt?fg:bg,{glow:.1,mode:3});
   letters(R,F,S,u+k*.45,tz,w-k-.45,H,D+.02,{color:board,glow:lum(board)>.45?1.5:.12,mode:lum(board)>.45?0:3,logo:false,fill:.6});subline(board,D+.02,u+k*.45,w-k-.6);return lamps(R,F,u,z+h,w,d)}
  if(type===5){for(const e of [z+h*.12,z+h*.6])F.B(u,d+.02,e,w*.96,.05,.05,M.METAL,0x2a2e33,{snow:false})}
  // 1 painted or cut letters under lamps, 2 lit letters standing off a fascia
  const lit=type===2,cl=lit?['METAL_',mixc(bg,0,lt?0:.12)]:null;
  F.B(u,d-.04,z,w,.13,h,lit?M.FLAT:CL(S)[0],lit?bg:CL(S)[1],{up:lit?(lt?.9:.45):1,snow:true});const D=d+.17,k=ic&&(S.own||S.h%5<3)?h*.9:0;
  let c=fg;if(!lit){const base=lum(CL(S)[1]);c=base>.45?(lum(fg)<.4?fg:lum(bg)<.35?bg:0x2a1c14):(lum(fg)>.5?fg:lum(bg)>.5?bg:0xffe7c0)}
  if(k)icon(R,F,S.icon,u-w/2+k*.62,z+h/2,h*.6,D,lit&&!lt?ac:c,{glow:lum(c)>.45?1.4:.15,mode:lum(c)>.45?0:3});
  const bright=lum(c)>.4;letters(R,F,S,u+k*.42,tz,w-k-.3,H,D,{color:c,glow:bright?(lit?1.9:1.1):.12,mode:bright?(lit&&S.h%4===0&&lum(fg)<.85?2:0):3,deep:fine&&bright?mixc(bg,0,.65):0});subline(c,D-.02,u+k*.42,w-k-.4);
  if(S.st)S.st.forEach((x,i)=>F.W(u,z+h*(.02+.05*i),w,.045*h,M.LIGHT,x,D-.03,{up:.8}));
  if(!lit)lamps(R,F,u,z+h,w,d)}
 function CL(S){const c=CLAD[S.c]||CLAD.panel;return [M[c[0]],c[1]||mixc(S.bg,0x9a9a98,.35)]}
 function lamps(R,F,u,z,w,d){if(!fine)return;const n=max(2,min(5,round(w/1.9)));for(let i=0;i<n;i++){const x=u-w/2+w*(i+.5)/n;F.B(x,d,z+.1,.035,.55,.035,M.METAL,0x1c1e21,{snow:false});F.B(x,d+.46,z-.02,.24,.18,.12,M.METAL,0x1c1e21,{snow:true});F.B(x,d+.48,z-.045,.18,.14,.03,M.LIGHT,0xffd9a0,{up:2.6,snow:false})}}
 // Projecting two-sided sign with the emblem of the trade.
 function blade(R,F,S,u,z,d,s=.72){const p=F.at(u,d+s*.72,0),q=F.at(1,0,0),o=F.at(0,0,0),tx=q[0]-o[0],ty=q[1]-o[1],round_=S.h%3===0&&S.tr!=='pharm',cross=S.tr==='pharm';
  F.B(u,d,z+s*.92,.04,s*1.2,.04,M.METAL,0x202327,{snow:false});
  for(const k of [1,-1]){const G=R.frame(p[0],p[1],k*ty,-k*tx);G.up=.6;
   if(cross){for(const [a,b] of [[.34,1],[1,.34]])G.W(0,z+s*.45-s*b/2,s*a,s*b,M.LIGHT,0x1fe07a,.05,{up:2});G.W(0,z+s*.45-s*.36,s*.13,s*.72,M.LIGHT,0xd8ffe8,.06,{up:1.5});G.W(0,z+s*.45-s*.065,s*.72,s*.13,M.LIGHT,0xd8ffe8,.06,{up:1.5});continue}
   if(round_)disc(R,G,0,z+s*.45,s*.5,.05,S.bg,lum(S.bg)>.5?.8:.55);else{G.B(0,0,z,s,.06,s*.9,M.FLAT,S.bg,{up:.9,snow:false});if(S.h%2)for(const e of [z+.02,z+s*.9-.04])G.W(0,e,s-.03,.022,M.LIGHT,lampOf(S.fg),.07,{up:1.2})}
   if(S.logo&&logos[S.logo]&&!round_)logo(R,G,S.logo,0,z+s*.22,s*.46,.075,1);else icon(R,G,S.icon,0,z+s*.45,s*.56,.075,S.fg,{glow:lum(S.bg)>.55?.3:1.5})}}

 // Things by the door. room = free pavement in metres.
 function props(R,F,S,u,w,d,side,room){
  if(!fine||room<2.1)return;const t=S.tr,e=u-side*(w/2-.55),v=S.h>>>9;
  const planter=x=>{F.B(x,d+.1,.02,.62,.42,.5,M.WOOD,0x4a3426,{snow:false});F.B(x,d+.14,.5,.54,.34,.42,M.HEDGE,0x2f4a34)};
  if(['cafe','coffee','rest','sushi','asia','pizza','fish','grill','ice','cake'].includes(t)){
   if(v%3<2)for(const s of [-1,1])planter(u+s*(w/2-.42));
   if(v%4===1&&room>3){const p=F.at(e+side*.9,0,0);const G=F;G.B(e+side*1,d+.75,.02,.62,.05,.95,M.WOOD,0x3a2618,{snow:false,back:1});G.W(e+side*1,.12,.52,.78,M.DARK,0x1a1d1c,d+.81);word(R,G,'MENU',e+side*1,.7,.1,d+.82,0xf5efdc,{font:6,glow:.7});for(let i=0;i<3;i++)G.W(e+side*1,.52-.13*i,.34-.05*i,.03,M.LIGHT,0xe8dcc0,d+.82,{up:.35})}}
  else if(t==='flower'){for(let i=0;i<5;i++){const x=u-w/2+.4+i*.42;if(abs(x-u-side*w*.2)<.7)continue;F.col(x,d+.45,0,.13,.38,M.METAL,0x8a9498,7,{R:.17});for(let j=0;j<3;j++)F.B(x-.1+.1*j,d+.38+.05*j,.42+.06*(j%2),.14,.14,.14,M.FLAT,[0xe2334a,0xffd84d,0xf7f1f5,0xd457a8,0xff8a4a][(i+j+v)%5],{snow:false,up:1.2})}}
  else if(t==='fruit'||t==='mini'&&v%3===0){for(let i=0;i<3;i++){const x=e+side*(i*.62);F.B(x,d+.12,.02,.56,.5,.42+.12*(i%2),M.WOOD,0x9a713f,{snow:false});F.W(x,.46+.12*(i%2),.5,.1,M.FLAT,[0xd8322a,0xf08a1c,0x6aa52e,0xf2c230][(i+v)%4],d+.63,{up:1})}}
  else if(t==='barber'||t==='hair'&&v%3===0){for(let i=0;i<7;i++)F.col(u+side*(w/2-.22)*-1,d+.24,1.35+i*.13,.09,.13,M.LIGHT,[0xf3f3f3,0xd22a32,0xf3f3f3,0x2456b8][i%4],8,{up:1});F.col(u-side*(w/2-.22),d+.24,2.26,.11,.08,M.METAL,0xd5d8da,8);F.col(u-side*(w/2-.22),d+.24,1.27,.11,.08,M.METAL,0xd5d8da,8)}
  else if(t==='tire'||t==='auto'){for(let s=0;s<2;s++)for(let i=0;i<4;i++)F.col(e+side*s*.74,d+.45,.01+i*.22,.33,.19,M.FLAT,0x17181a,10,{R:.33})}
  else if(t==='bank'||t==='cash'){const x=e+side*.05;F.B(x,d,.25,.72,.22,1.5,M.METAL,mixc(S.ac,0x50565c,.35),{snow:false});F.W(x,1.18,.42,.32,M.LIGHT,0x7fc8ff,d+.23,{up:.9});F.W(x,.9,.4,.12,M.DARK,0x15181b,d+.23);F.W(x,1.56,.6,.13,M.LIGHT,S.fg===0xffffff?S.bg:S.fg,d+.23,{up:.6});word(R,F,'ATM',x,1.585,.08,d+.24,0xffffff,{glow:1})}
  else if(t==='post'){const x=e+side*.35;F.B(x,d,.05,1.2,.42,1.75,M.METAL,S.bg,{snow:true});for(let i=0;i<3;i++)for(let j=0;j<4;j++)F.W(x-.38+i*.38,.14+j*.4,.33,.35,M.FLAT,mixc(S.bg,0xffffff,.14),d+.43)}
  else if(['hotel','gov','embassy','uni','theatre','museum','home2','lux'].includes(t)){for(const s of [-1,1])planter(u+s*(w/2-.42))}}

 // Places that are not shops: charging posts, parcel lockers, service doors
 function utility(R,F,S,u,w,H,d,room){
  const t=S.tr;if(t==='none')return;
  if(t==='ev'){if(room<1.6)return;for(const x of w>3.4?[-.95,.95]:[0]){const D=d+.35;F.B(u+x,D-.06,0,.95,.6,.1,M.GRANITE,0x6f6a64);F.B(u+x,D,.1,.62,.42,1.85,M.FLAT,0xe9eef0,{up:.7,snow:true});F.W(u+x,.12,.62,.5,M.FLAT,S.bg,D+.425,{up:.7});F.W(u+x,1.28,.4,.3,M.LIGHT,0x8fd8ff,D+.43,{up:.9});F.W(u+x,1.12,.5,.05,M.LIGHT,0x3dff86,D+.43,{up:2.4});F.W(u+x,1.82,.5,.045,M.LIGHT,0x3dff86,D+.43,{up:2.4});
     word(R,F,S.lines[0].toUpperCase(),u+x,1.67,.085,D+.435,0x12382a,{max:.54,glow:.1,mode:3});icon(R,F,'fuel',u+x,.86,.24,D+.435,0x1fae5a,{glow:.8});for(const s of [-1,1]){F.B(u+x+s*.34,D+.12,.95,.09,.16,.3,M.METAL,0x202428,{snow:false});F.B(u+x+s*.36,D+.18,.3,.035,.035,.68,M.METAL,0x15171a,{snow:false})}}
   return}
  if(t==='locker'){if(room<1.4)return;const n=max(3,min(6,floor((w-.3)/.5))),W=n*.5,D=d+.5;F.B(u,d,.05,W+.1,.5,2.05,M.METAL,S.bg,{up:.6,snow:true});for(let i=0;i<n;i++)for(let j=0;j<5;j++){if(i===(n>>1)&&j>1&&j<4)continue;F.W(u-W/2+.5*(i+.5),.1+j*.34,.46,.3,M.FLAT,mixc(S.bg,0xffffff,(i+j)%2?.1:.2),D+.01,{up:.5})}
   F.W(u-W/2+.5*((n>>1)+.5),.86,.38,.4,M.LIGHT,0x9fdcff,D+.015,{up:.9});word(R,F,S.lines[0].toUpperCase(),u,1.86,.17,D+.02,S.fg,{max:W-.2,glow:lum(S.fg)>.4?1.2:.2,mode:lum(S.fg)>.4?0:3});F.B(u,d,2.12,W+.3,.95,.07,M.METAL,0x2a2e33,{snow:true});strip(F,u,2.09,W-.1,D+.2,0xf2f6ff,.04,1.8);return}
  const W=min(w,2.6),side=S.h%2?1:-1;F.W(u,.02,W,2.95,M.PLASTER,mixc(0xb9b2a4,S.bg,.1),d+.02);F.B(u,d+.02,0,1.16,.1,2.25,M.METAL,0x3a4046);F.W(u,.08,1,2.1,M.METAL,S.h%3?0x5d6a70:0x6a4a34,d+.13);F.B(u,d,2.42,1.5,.7,.07,M.METAL,0x33383c,{snow:true});F.B(u,d+.05,2.3,.26,.12,.09,M.LIGHT,0xffe0ae,{up:2.2,snow:false});F.B(u,d,0,1.6,.8,.1,M.GRANITE,0x77706a);plaque(R,F,S,u+side*min(.98,W/2-.05),1.42,.72,.46,d+.03)}
 function plaque(R,F,S,u,z,w,h,d){F.B(u,d,z,w,.03,h,M.FLAT,0x17406e,{up:.7,snow:false});for(const e of [z+.02,z+h-.035])F.W(u,e,w-.04,.015,M.FLAT,0xf2f4f6,d+.035,{up:.7});const L=S.lines;L.forEach((s,i)=>word(R,F,s.toUpperCase(),u,L.length>1?z+h*(i?.2:.55):z+h*.36,h*.2,d+.036,0xffffff,{font:1,max:w-.1,glow:.3,mode:3}))}
 const ODD=new Set(['ev','locker','plate','none']);
 // Complete front of one business. o.H wall height, o.room free pavement
 function front(R,F,S,u,w,H,d,o={}){
  if(ODD.has(S.tr))return utility(R,F,S,u,w,H,d,o.room??3);
  const h=min(H<5.2?H-.62:H-.1,o.top||3.95),room=o.room??3;if(h<1.7||w<1.3)return;
  const v=k=>(S.h>>>k)%64/64,off=[6].includes(S.s)||S.show===7&&S.s!==0,SH=max(.5,min(1.08,h*.255,w*.32)),z=h-SH,[cm,cc]=CL(S),pier=min(.5,max(.16,w*(.045+.05*v(3)))),side=v(7)<.5?-1:1,shut=S.hours==='c';
  const old=F.up;F.up=.5;
  F.W(u,.02,w,z,cm,cc,d+.02,{p:.9,q:.6,seed:S.seed});F.W(u,.02,w,.33,M.GRANITE,0x57524d,d+.045);
  for(const s of [-1,1])F.B(u+s*(w-pier)/2,d,.02,pier,.13,z,cm,cc,{p:.9,q:.6,seed:S.seed,snow:false});
  // opening: door in the middle for formal and wide fronts, otherwise at one side
  const iw=w-2*pier-.06,dw=min(iw*.5,w>7?1.75:1.05),mid=o.mode===2||off&&v(5)<.6||w>8.4&&v(5)<.5,du=mid?u:u+side*(iw/2-dw/2-.06),frame=lum(S.bg)>.55||['black','brick'].includes(S.c)?0x202326:v(9)<.5?0x2a2d31:mixc(S.bg,0,.35),gh=z-.42;
  const kind=-(S.show+(shut?16:0)+.06+.88*S.seed),glass=(a,b)=>{if(b-a<.3)return;const m=(a+b)/2,q=b-a;
   if(off&&!o.shop){const n=max(1,round(q/1.7)),k=q/n;for(let i=0;i<n;i++){const x=a+k*(i+.5),W=min(1.35,k-.3);if(W<.4)continue;F.B(x,d+.02,.8,W+.2,.09,min(1.9,z-1.15)+.2,M.STONE,lum(cc)>.6?0xb9ad99:0xe4dccb,{snow:true});F.W(x,.9,W,min(1.9,z-1.15),M.SHOP,S.ac,d+.13,{p:.35,q:2.5,seed:kind})}return}
   F.W(m,.35,q,gh,M.SHOP,S.ac,d+.06,{p:.35,q:gh,seed:kind});
   for(const x of [a,b])F.B(x,d+.04,.33,.07,.09,gh+.04,M.METAL,frame,{snow:false});F.B(m,d+.04,.3,q,.1,.07,M.METAL,frame,{snow:true});F.B(m,d+.04,.33+gh,q,.1,.07,M.METAL,frame,{snow:false})};
  const A=u-iw/2,B=u+iw/2;glass(A,du-dw/2-.05);glass(du+dw/2+.05,B);
  const dh=min(2.3,z-.25),deco=off||['milliy','choy','hotel','rest','theatre'].includes(S.tr)&&v(11)<.6;
  F.B(du,d+.03,.05,dw+.16,.1,dh+.12,deco?M.WOOD:M.METAL,deco?0x5a3a24:frame,{snow:false});
  if(deco){for(const s of dw>1.3?[-1,1]:[0])F.W(du+s*dw/4,.14,dw/(s?2:1)-.08,dh-.02,M.WOOD,0x7a4f2e,d+.14,{up:.9})}else F.W(du,.14,dw,dh-.04,M.SHOP,S.ac,d+.14,{p:.1,q:dh,seed:.3+.4*S.seed});
  for(const s of dw>1.3?[-1,1]:[side])F.B(du-s*(dw>1.3?.07:dw*.36),d+.14,.95,.04,.06,.5,M.GOLD,0xc89764,{snow:false});
  if(z-dh>.55&&!deco)F.W(du,dh+.2,dw,z-dh-.32,M.SHOP,S.ac,d+.07,{p:.1,q:z,seed:.6});
  if(room>1.2&&fine)F.B(du,d+.02,.0,dw+.5,.75,.11,M.GRANITE,0x77706a);
  // vinyl on the glass: emblem, trade, opening hours
  const gu=mid?A+(du-dw/2-A)*.5:u-side*(dw/2+.03),gw=mid?du-dw/2-A:iw-dw;
  if(fine&&!off&&gw>1.1&&!shut){const c=lum(S.fg)>.55?S.fg:lum(S.bg)>.55?S.bg:0xffffff,x=gu-side*gw*(mid?0:.3);
   if(v(13)<.7)icon(R,F,S.icon,x,1.45,min(.62,gw*.4),d+.09,c,{glow:.75,mode:v(17)<.5?1:0});
   if(v(15)<.75&&S.cap)word(R,F,S.cap,mid?gu:gu,.62,.12,d+.09,c,{font:S.f===1?1:4,max:gw*.86,glow:.7,track:.08});
   if(S.hours==='a'){word(R,F,'24/7',du,dh-.42,.22,d+.16,0xff5a3c,{font:5,max:dw*.8,glow:2,mode:1})}
   else if(v(19)<.28)word(R,F,'OCHIQ',gu+side*gw*.26,min(2.25,z-.5),.15,d+.09,0xff4f6a,{font:4,glow:2.3,mode:1})}
  // canopy or awning above the glass
  const aw=S.s===7||['cafe','bakery','cake','fruit','flower','choy'].includes(S.tr)&&v(21)<.35;
  if(aw&&room>2){const c=lum(S.bg)>.7?[S.bg,S.fg]:[S.bg,lum(S.fg)>.7?S.fg:0xf3ebdc];awning(R,F,u,w-.15,z+.05,d+.12,1.15,...c)}
  else if(w>3&&(v(23)<.45||off)){F.B(off?du:u,d,z-.09,off?dw+1.3:w,room>2?.85:.4,.1,M.METAL,frame,{snow:true});strip(F,off?du:u,z-.13,(off?dw+1.1:w)-.2,d+(room>2?.6:.3),0xffd9a6,.05,2)}
  else strip(F,u,z-.07,w-.3,d+.2,lum(S.bg)>.5?0xf2f6ff:0xffd09a,.045,1.7);
  F.up=.6;sign(R,F,S,u,z,w-.06,SH,d+.1);
  if((S.tr==='pharm'||S.brand||v(25)<.45)&&room>1.6&&z>2.5&&!off)blade(R,F,S,u-side*(w/2-.12),max(2.35,z-.55),d+.12,.62+.16*v(27));
  if(['theatre','cinema','karaoke','club','game'].includes(S.tr)&&fine){const n=min(26,round(w/.32));for(let i=0;i<n;i++)for(const e of [z+.02,h-.02])F.B(u-w/2+w*(i+.5)/n,d+.24,e,.07,.05,.07,M.LIGHT,(i&1)?0xffe2a0:S.ac,{up:2.1,snow:false})}
  props(R,F,S,u,w,d,side,room);F.up=old}

 // Letters on a frame above the parapet
 function roof(R,F,S,w,H){const n=S.lines.length,h=n>1?2:1.25,z=H+.95,W=w*.96;for(let i=0,k=max(2,round(w/2));i<=k;i++)F.B(W*(i/k-.5),-.42,H-.2,.07,.07,h+1.1,M.METAL,0x23272c,{snow:false});for(const e of [z+.02,z+h])F.B(0,-.4,e,W,.05,.06,M.METAL,0x23272c);
  letters(R,F,S,0,z,W,h,-.3,{color:lum(S.fg)>.4?S.fg:lum(S.bg)>.4?S.bg:0xffe2ae,glow:2.2,fill:.74,logo:false})}

 // ---- the centre: businesses from the map ------------------------------------
 const data=window.SHOP_DATA||{},keys=Object.keys(TR);
 const code=(s,i)=>{const c=s?.slice(i*3,i*3+3);return c&&c[0]!=='.'?[keys[parseInt(c.slice(0,2),36)],c[2]==='.'?'':c[2]]:[null,'']};
 function centre(list,skip){const seen=new Map();
  list.forEach((b,i)=>{let [j,name,k,x,y,a,w,m]=b;if(x==null||/^PANORAMA/.test(name))return;
   put(x,y,R=>{if(skip(i))return;const [t,hr]=code(data.b,i),S=styleOf(name,k,t,hr),F=R.frame(x,y,cos(a),-sin(a)),H=homes[j][0];F.up=.5;F.off=(x+y)%50;
    const near=F.at(0,1.6,0),far=F.at(0,3.2,0),room=street(far[0],far[1]).beyond>.7?4:street(near[0],near[1]).beyond>.6?2.4:1;
    front(R,F,S,0,w,H,.12,{top:m===1?3.75:3.95,room,mode:m});if((['hotel','cinema','theatre'].includes(S.tr)||S.tr==='mall'&&/трц|трк|\bmall|plaza|atrium/i.test(name))&&w>4&&H>8)roof(R,F,S,w,H)})})}
 const outer=new Map();(K.outer||[]).forEach((s,i)=>{const c=code(data.s,i);if(c[0])outer.set(s,c)});
 return {front,sign,centre,odd:S=>ODD.has(S.tr),styleOf,tradeFor:s=>outer.get(s),word,icon}}
})();
