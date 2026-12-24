const groups=[
{id:'genel',title:'Atlanta Nasıl Bir Şehir?',desc:'Şehri ve metropolitan alanı tanıyın.',keys:['genel'],img:'img-7.webp'},
{id:'tarih',title:'Atlanta’nın Tarihi',desc:'Demiryolundan Sivil Haklar Hareketi’ne ve olimpiyatlara.',keys:['tarih'],img:'img-6.webp'},
{id:'cografya',title:'Coğrafya ve Şehir Yapısı',desc:'Midtown, Downtown, Buckhead ve diğer mahalleler.',keys:['cografya'],img:'img-8.webp'},
{id:'nufus',title:'Nüfus ve Demografi',desc:'Atlanta’nın toplumsal ve demografik çeşitliliği.',keys:['nufus'],symbol:'◎'},
{id:'ekonomi',title:'Ekonomi ve Kariyer',desc:'Şirketler, teknoloji ekosistemi ve Georgia Tech.',keys:['ekonomi'],img:'img-10.webp'},
{id:'ulasim',title:'Ulaşım',desc:'Havalimanı, MARTA ve otomobilsiz yaşam.',keys:['hava','ulasim'],img:'img-12.webp'},
{id:'kultur',title:'Kültür ve Sosyal Hayat',desc:'Müzik, sanat, spor ve dinî yaşam.',keys:['kultur','din'],symbol:'♫'},
{id:'yemek',title:'Yemek Kültürü',desc:'Güney mutfağı ve Atlanta’nın dünya mutfakları.',keys:['yemek'],symbol:'✦'},
{id:'doga',title:'İklim ve Doğa',desc:'Hava koşulları, parklar ve açık hava yaşamı.',keys:['iklim','doga'],img:'img-14.webp'},
{id:'guvenlik',title:'Yaşam ve Güvenlik',desc:'Mahalleleri değerlendirme ve suç verilerine ulaşma.',keys:['guvenlik'],symbol:'⌂'}
];

const additional=[
 {id:'basvuru',title:'Başvuru Aşaması',desc:'Başvuru ekranı, kabul, hesap ve belge işlemleri.'},
 {id:'kurumsal',title:'Kurumsal İlişkiler',desc:'Eğitim ataşeliği ve konsolosluk.'},
 {id:'oie',title:'OIE Kaydı (Check-In)',desc:'Uluslararası öğrenci kayıt işlemleri.'},
 {id:'oryantasyon-once',title:'Genel Oryantasyon',desc:'Varış öncesi oryantasyon.'},
 {id:'konaklama-ici',title:'Kampüs İçi Konaklama',desc:'Yurt seçenekleri ve başvuru süreci.'},
 {id:'konaklama-disi',title:'Kampüs Dışı Konaklama',desc:'Ev arama, mahalleler, sözleşme ve taşınma.'},
 {id:'havalimani-varis',title:'Havalimanına Varış',desc:'Ülkeye girişte gerekli olabilecek belgeler.'},
 {id:'havalimani-ulasim',title:'Havalimanından Georgia Tech’e Ulaşım',desc:'Kampüse ulaşım seçenekleri.'},
 {id:'buzzcard',title:'BuzzCard Edinme',desc:'Öğrenci kimliği ve dijital kart.'},
 {id:'oryantasyon-sonra',title:'Varış Sonrası Oryantasyon',desc:'Kampüse geldikten sonraki oryantasyon.'},
 {id:'ders-kaydi',title:'Ders Kaydı',desc:'Akademik takvim ve kayıt işlemleri.'},
 {id:'harc',title:'Harç ve Ücretlerin Ödenmesi',desc:'Öğrenci hesabı ve üniversite ödemeleri.'},
 {id:'vergi-eski',title:'Vergi Statüsü: Önceki Sistem',desc:'GLACIER sistemine ilişkin rehber içeriği.'},
 {id:'vergi-yeni',title:'Vergi Statüsü: Yeni Sistem',desc:'Sprintax Calculus sistemi.'},
 {id:'sigorta',title:'Öğrenci Sağlık Sigortası',desc:'Zorunlu sağlık sigortası ve işlemler.'},
 {id:'kampus-ulasim',title:'Kampüs ve Şehir İçi Ulaşım',desc:'Kampüs servisleri ve toplu taşıma.'},
 {id:'finans',title:'Finansal İşlemler',desc:'Bankacılık ve gündelik finansal işlemler.'},
 {id:'posta',title:'Posta Hizmetleri',desc:'Kampüs postanesi ve teslimatlar.'},
 {id:'market',title:'Marketler',desc:'Atlanta’da alışveriş ve market seçenekleri.'},
 {id:'yemek-hizmetleri',title:'Yemek Hizmetleri',desc:'Kampüste yemek, yemekhaneler ve işletmeler.'},
 {id:'stamps',title:'Stamps Health Services',desc:'Sağlık merkezi ve hizmetleri.'},
 {id:'ssn',title:'Sosyal Güvenlik Numarası (SSN) Edinme',desc:'SSN sürecine ilişkin deneyimler.'},
 {id:'spor',title:'Sportif Faaliyetler',desc:'Spor tesisleri ve aktiviteler.'},
 {id:'sanat',title:'Sanatsal Faaliyetler',desc:'Kampüsteki sanat olanakları.'},
 {id:'student-center',title:'John Lewis Student Center',desc:'Öğrenci merkezi ve olanakları.'},
 {id:'kutuphane',title:'Kütüphane Hizmetleri',desc:'Kütüphaneler, mekânlar ve hizmetler.'},
 {id:'kampus-guvenlik',title:'Kampüs Güvenliği',desc:'Üniversite güvenlik hizmetleri.'},
 {id:'star',title:'STAR Ağı',desc:'Öğrenci destek kaynakları.'},
 {id:'green-goodbyes',title:'Green Goodbyes Thrift Store',desc:'İkinci el eşya ve bağış olanakları.'},
 {id:'gelenek',title:'Üniversite Gelenekleri',desc:'Georgia Tech’in kampüs kültürü.'},
 {id:'sosyal-medya',title:'Alternatif Sosyal Medya',desc:'Öğrencilerin kullandığı platformlar.'},
 {id:'wifi',title:'Wi-Fi’a Bağlanma',desc:'Eduroam ve bağlantı ayarları.'},
 {id:'kulup',title:'Kulüp Etkinlikleri',desc:'Topluluklar ve öğrenci etkinlikleri.'},
 {id:'yazdirma',title:'Yazdırma İşlemleri',desc:'Pharos ve Central-PS baskı hizmetleri.'},
 {id:'turk-org',title:'Türk Organizasyonları',desc:'Georgia Tech ve Atlanta’daki Türk toplulukları.'},
 {id:'greek-life',title:'Greek Life',desc:'Fraternity ve sorority kültürü.'},
 {id:'community-market',title:'Georgia Tech Community Market',desc:'Yerel üreticiler ve kampüs pazarı.'},
 {id:'tech-square',title:'Tech Square',desc:'Teknoloji ve inovasyon bölgesi.'},
 {id:'telefon',title:'Telefon Edinme Süreci',desc:'ABD operatörleri ve cihaz uyumluluğu.'},
 {id:'ogrenci-medya',title:'Öğrenci Medyası ve Yayınları',desc:'Gazeteler, dergiler ve öğrenci yayınları.'},
 {id:'tarihi-yapilar',title:'Tarihi Yapılar',desc:'Georgia Tech’in tarihî kampüs binaları.'},
 {id:'gelecek',title:'Eklenecek Bölümler',desc:'Rehberin güncellenme planı.'}
].map(g=>({...g,keys:[g.id]}));
const allTopics=[...groups,...additional];
const categories=[
 {id:'atlanta',title:"Atlanta’yı Tanıyalım",desc:'Şehrin tarihi, coğrafyası, kültürü ve yaşam koşulları.',topics:groups.map(g=>g.id),img:'assets/img-14.webp'},
 {id:'hazirlik',title:'Başvuru ve ABD’ye Gelmeden Önce',desc:'Kabul, kurumsal işlemler ve oryantasyon.',topics:['basvuru','kurumsal','oie','oryantasyon-once'],symbol:'✎'},
 {id:'konaklama',title:'Konaklama ve Ev Kiralama',desc:'Kampüs içi ve kampüs dışı konaklama.',topics:['konaklama-ici','konaklama-disi'],symbol:'⌂',img:'assets/full-016.webp'},
 {id:'varis',title:'ABD’ye Varış ve İlk Günler',desc:'Havalimanı, BuzzCard, Wi-Fi ve telefon.',topics:['havalimani-varis','havalimani-ulasim','buzzcard','oryantasyon-sonra','wifi','telefon'],symbol:'✈'},
 {id:'akademik',title:'Akademik Yaşam ve Üniversite İşlemleri',desc:'Ders kaydı, kütüphane ve baskı hizmetleri.',topics:['ders-kaydi','harc','kutuphane','yazdirma'],coverTopic:'kutuphane',symbol:'▤'},
 {id:'idari',title:'Finansal ve İdari İşlemler',desc:'Banka, SSN ve vergi statüsü.',topics:['finans','ssn','vergi-yeni','vergi-eski'],symbol:'$'},
 {id:'gunluk',title:'Atlanta’da Günlük Yaşam',desc:'Ulaşım, alışveriş, yemek ve posta.',topics:['kampus-ulasim','market','yemek-hizmetleri','posta','green-goodbyes','community-market'],img:'assets/full-052.webp',symbol:'◇'},
 {id:'saglik',title:'Sağlık, Güvenlik ve Destek',desc:'Sigorta, sağlık merkezi, güvenlik ve STAR ağı.',topics:['sigorta','stamps','kampus-guvenlik','star'],coverTopic:'stamps',symbol:'+'},
 {id:'sosyal',title:'Sosyal, Kültürel ve Sportif Yaşam',desc:'Spor, sanat, topluluklar ve sosyal iletişim.',topics:['spor','sanat','kulup','turk-org','greek-life','sosyal-medya','ogrenci-medya'],img:'assets/full-074.webp',symbol:'♫'},
 {id:'kampus',title:'Georgia Tech’i Keşfetmek',desc:'Kampüsün gelenekleri, binaları ve öğrenci merkezi.',topics:['gelenek','tarihi-yapilar','student-center','tech-square'],img:'assets/full-113.webp',symbol:'▥'}
];
const checklist=[
 {title:'Başvuru ve varış öncesi',items:[['Başvuru belgelerini ve kabul durumunu kontrol et.','basvuru'],['Georgia Tech hesabını oluştur ve Duo doğrulamayı ayarla.','basvuru'],['DS-2019 ve seyahat belgelerini hazırla.','havalimani-varis'],['İlgili eğitim ataşeliği ile iletişim kur.','kurumsal'],['OIE kayıt adımlarını ve güncel son tarihleri kontrol et.','oie'],['Genel oryantasyon oturumunu seç.','oryantasyon-once'],['Konaklama seçeneklerini araştır ve konaklamayı ayarla.','konaklama']]},
 {title:'Varış ve ilk günler',items:[['Havalimanından kampüse ulaşımı planla.','havalimani-ulasim'],['BuzzCard işlemlerini tamamla.','buzzcard'],['Kampüs oryantasyonuna katıl.','oryantasyon-sonra'],['Eduroam bağlantısını kur.','wifi'],['Telefon ve ABD numarası seçeneklerini değerlendir.','telefon'],['Georgia Tech Police iletişim bilgilerini kaydet.','kampus-guvenlik']]},
 {title:'Ders öncesi ve idari işlemler',items:[['Ders kaydını danışmanınla tamamla.','ders-kaydi'],['Harç ve ücretlerin ödeme sürecini kontrol et.','harc'],['Geçerli vergi statüsü sistemini kontrol et.','vergi-yeni'],['Sağlık sigortası kapsamını ve ödemeyi kontrol et.','sigorta'],['Finansal işlemler için banka seçeneklerini incele.','finans'],['Uygunsa SSN başvurusu sürecini takip et.','ssn']]}
];
const titles={genel:'Atlanta Nasıl Bir Şehir?',tarih:'Demiryolundan Sivil Haklar Hareketi’ne',cografya:'Coğrafya ve Şehir Yapısı',nufus:'Nüfus ve Demografik Yapı',ekonomi:'Güneydoğu’nun Önemli Ekonomik Merkezlerinden Biri',hava:'Hava Ulaşımı ve Atlanta’nın Dünyaya Bağlantısı',ulasim:'Ulaşım: Araba Şehri mi?',kultur:'Kültür, Sanat ve Sosyal Hayat',yemek:'Yemek Kültürü',din:'Dinî Hayat',iklim:'İklim',doga:'Doğa ve Açık Hava Yaşamı',guvenlik:'Yaşam ve Güvenlik'};
const originalTitles={"basvuru": "Başvuru Aşaması", "kurumsal": "Kurumsal İlişkiler", "oie": "Office of International Education (OIE) Kaydı (Check-In)", "oryantasyon-once": "Genel Oryantasyon", "konaklama-ici": "Konaklamanın Ayarlanması: Kampüs İçi", "konaklama-disi": "Konaklamanın Ayarlanması: Kampüs Dışı", "havalimani-varis": "Havalimanına Varış", "havalimani-ulasim": "Havalimanından Georgia Tech’e Ulaşım", "buzzcard": "BuzzCard'ınızı Alın", "oryantasyon-sonra": "Kampüse Varış Sonrası Oryantasyon", "ders-kaydi": "Ders Kaydı Yapma", "harc": "Harç ve Ücretlerin Ödenmesi", "vergi-eski": "Vergi Statüsü (Eski Sistem)", "vergi-yeni": "Vergi Statüsü (Yeni Sistem)", "sigorta": "Öğrenci Sağlık Sigortası", "kampus-ulasim": "Ulaşım", "finans": "Finansal İşlemler", "posta": "Posta Hizmetleri", "market": "Marketler", "yemek-hizmetleri": "Yemek Hizmetleri", "stamps": "Stamps Health Services", "ssn": "Sosyal Güvenlik Numarası (SSN) Temini", "spor": "Sportif Faaliyetler", "sanat": "Sanatsal Faaliyetler", "student-center": "John Lewis Student Center", "kutuphane": "Kütüphane Hizmetleri", "kampus-guvenlik": "Güvenlik", "star": "STAR Ağı", "green-goodbyes": "Green Goodbyes Thrift Store", "gelenek": "Üniversite Gelenekleri", "sosyal-medya": "Alternatif Sosyal Medya", "wifi": "Wi-Fi’a Bağlanma", "kulup": "Kulüp Etkinlikleri", "yazdirma": "Yazdırma İşlemleri", "turk-org": "Türk Organizasyonları", "greek-life": "Greek Life", "community-market": "Georgia Tech Community Market", "tech-square": "Tech Square", "telefon": "Telefon Edinme Süreci", "ogrenci-medya": "Öğrenci Medyası ve Yayınları", "tarihi-yapilar": "Tarihi Yapılar", "gelecek": "Eklenecek Bölümler"}; Object.assign(titles,originalTitles);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let content; const main=document.querySelector('main');
const hero=(head,sub,cta,link)=>`<section class="hero" style="background-image:url('assets/img-14.webp')"><div class="hero-inner"><div class="hero-panel"><p class="eyebrow">ATLANTA · GEORGIA · ABD</p><h1>${head}</h1><p>${sub}</p>${cta?`<a class="btn" href="${link}">${cta}</a>`:''}</div></div></section>`;
const tile=g=>`<a class="tile" href="#${g.id}">${g.img?`<img src="assets/${g.img}" alt="" loading="lazy">`:`<div class="symbol" aria-hidden="true">${g.symbol}</div>`}<div class="tilebody"><h3>${g.title}</h3><p>${g.desc}</p></div></a>`;

const sourceNotice='<aside class="notice"><strong>Güncellik notu</strong><div>Bu içerik mevcut bursiyer rehberinden aktarılmıştır. İstatistikler, tarihler, ücretler, kurallar ve kişisel deneyimler değişebilir. Karar vermeden önce güncel resmî kaynakları kontrol edin.</div></aside>';
const categoryFor=id=>categories.find(c=>c.topics.includes(id));
const topicFor=id=>allTopics.find(g=>g.id===id);
const firstImg=id=>content[id]?.find(x=>x.image)?.image;
const visual=(item)=>item.img?(item.img.startsWith('assets/')?item.img:'assets/'+item.img):item.coverTopic?firstImg(item.coverTopic):null;
const categoryCard=c=>`<a class="tile category-card" href="#${c.id}">${visual(c)?`<img src="${visual(c)}" alt="" loading="lazy">`:`<div class="symbol" aria-hidden="true">${c.symbol||'▤'}</div>`}<div class="tilebody"><h3>${c.title}</h3><p>${c.desc}</p><span class="topic-count">${c.topics.length} konu</span></div></a>`;
function topicCard(g){return `<a class="topic-card" href="#${g.id}"><div><h3>${g.title}</h3><p>${g.desc}</p></div><span class="card-icon" aria-hidden="true">›</span></a>`;}
const pageHead=(title,desc,back='rehber',label='Tüm rehber')=>`<section class="page-header"><div class="wrap"><a class="crumb" href="#${back}">${label}</a><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div></section>`;
function linksBox(links){return `<aside class="linkbox"><strong>Faydalı bağlantılar</strong><ul>${links.map(l=>`<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a></li>`).join('')}</ul></aside>`;}
function renderBlocks(items){return items.map((x,i)=>{
 if(x.table)return `<div class="table-wrap"><table><thead><tr>${x.table[0].map(t=>`<th>${esc(t)}</th>`).join('')}</tr></thead><tbody>${x.table.slice(1).map(r=>`<tr>${r.map(t=>`<td>${esc(t)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 if(x.image)return `<figure><a href="${x.image}" target="_blank" rel="noopener"><img src="${x.image}" alt="${esc(x.caption||'Rehberdeki görsel')}" loading="lazy"></a>${x.caption?`<figcaption>${esc(x.caption)}</figcaption>`:''}</figure>`;
 if(x.links)return linksBox(x.links);
 if(x.bullet)return `<p class="bullet">${esc(x.bullet)}</p>`;
 if(x.text){
   if(x.box==='warning')return `<aside class="notice"><strong>Dikkat edilmesi gerekenler</strong><div>${esc(x.text)}</div></aside>`;
   if(x.box==='tip')return `<aside class="tip"><strong>Rehberden tavsiye</strong><div>${esc(x.text)}</div></aside>`;
   if(x.subheading)return `<h3>${esc(x.text)}</h3>`;
   let t=x.text, fragments=t.split(/\s*([●○])\s*/);
   if(fragments.length>1){let out=fragments[0]?`<p>${esc(fragments[0])}</p>`:'';for(let j=1;j<fragments.length;j+=2){out+=`<p class="bullet ${fragments[j]==='○'?'sub-bullet':''}">${esc(fragments[j+1]||'')}</p>`}return out;}
   // Only label explicit advice and warnings; retain original wording.
   if(/^(Önemli:|Dikkat:|Uyarı:|Unutmayın:|Gerçek olamayacak kadar iyi)/i.test(t))return `<aside class="notice"><strong>Dikkat edilmesi gerekenler</strong><div>${esc(t)}</div></aside>`;
   if(/^(Öneri:|Tavsiye:|Deneyimime göre|Benim deneyimim)/i.test(t))return `<aside class="tip"><strong>Deneyime dayalı tavsiye</strong><div>${esc(t)}</div></aside>`;
   return `<p>${esc(t)}</p>`;
 } return '';
}).join('');}
function listing(scope='all'){let isAtlanta=scope==='atlanta';return `<section class="band"><div class="wrap"><div class="section-head"><h2 class="section-title">${isAtlanta?'Atlanta’yı keşfedin':'Rehberin bölümleri'}</h2><input class="search" id="search" type="search" aria-label="Rehberde ara" placeholder="Rehberde ara…"></div><div class="grid" id="tiles">${isAtlanta?groups.map(tile).join(''):categories.map(categoryCard).join('')}</div></div></section>`;}
const intro=()=>`<section class="wrap twocol"><div><h2 class="section-title">Yeni şehrinizi tanıyın</h2><p class="lead">${esc(content.intro[0].text)}</p><a href="#genel">Atlanta nasıl bir şehir?</a></div><div><img src="assets/img-1.png" alt="Georgia Tech kampüs haritası"><div class="image-note">Georgia Tech kampüs haritası · Mevcut rehberden</div></div></section>`;
const home=()=>hero("Atlanta'ya Hoş Geldiniz!","Georgia Tech'teki yeni yaşamınız için kapsamlı bir rehber","Rehbere başlayın","#rehber")+`<section class="wrap twocol"><div><h2 class="section-title">Bursiyerlerden bursiyerlere</h2><p class="lead">Georgia Institute of Technology’ye yeni gelen YLSY burslu lisansüstü öğrenciler için hazırlanmış bağımsız bir bilgilendirme rehberi.</p><p>Üniversitenin farklı kaynaklarındaki bilgileri ve bireysel deneyimleri tek bir yerde buluşturmayı amaçlıyoruz.</p><a href="#hakkinda">Rehber hakkında</a></div><img src="assets/img-8.webp" alt="Midtown Atlanta şehir manzarası"></section><section class="wrap checklist-callout"><div><h2 class="section-title">İlk adımlarınızı planlayın</h2><p>Varış öncesinden ders kaydına kadar yapılacakları takip edin.</p></div><a href="#kontrol" class="btn">Kontrol listesini aç</a></section>`+listing();
function searchSetup(scope){let input=document.querySelector('#search');if(!input)return;input.addEventListener('input',()=>{let q=input.value.trim().toLocaleLowerCase('tr');let box=document.querySelector('#tiles');if(!q){box.className='grid';box.innerHTML=scope==='atlanta'?groups.map(tile).join(''):categories.map(categoryCard).join('');return;}let pool=scope==='atlanta'?groups:allTopics;let results=pool.filter(g=>(g.title+' '+g.desc+' '+g.keys.map(k=>(titles[k]||'')+' '+(content[k]||[]).map(v=>v.text||v.bullet||v.caption||'').join(' ')).join(' ')).toLocaleLowerCase('tr').includes(q));box.className='topic-grid';box.innerHTML=results.length?results.map(topicCard).join(''):'<p class="empty">Aramanıza uygun konu bulunamadı.</p>';});}
let done={};try{done=JSON.parse(localStorage.getItem('gt-checklist-v1')||'{}')||{}}catch(e){}
function renderChecklist(){let total=checklist.reduce((a,g)=>a+g.items.length,0);let count=Object.values(done).filter(Boolean).length;return pageHead('Yeni Bursiyer Kontrol Listesi','Rehberde yer alan işlemlerden oluşturulmuştur; son tarihleri ve size uygulanabilir koşulları ilgili kurumdan doğrulayın.')+`<section class="wrap checklist-wrap"><div class="check-summary"><h2 class="section-title">İlerlemeniz</h2><div><strong id="progress-text">${Math.min(count,total)} / ${total}</strong> tamamlandı</div><progress id="progress" value="${Math.min(count,total)}" max="${total}"></progress><button type="button" id="reset-check" class="outline-btn">Listeyi sıfırla</button></div>${checklist.map((g,i)=>`<section class="check-group"><h2>${g.title}</h2>${g.items.map((t,j)=>{let id=i+'-'+j;return `<div class="check-row"><label><input type="checkbox" data-check="${id}" ${done[id]?'checked':''}><span>${t[0]}</span></label><a href="#${t[1]}">İlgili bölüm</a></div>`}).join('')}</section>`).join('')}<p class="image-note">İşaretler yalnızca bu tarayıcıda saklanır.</p></section>`;}
function bindChecks(){function update(){let total=checklist.reduce((a,g)=>a+g.items.length,0);let count=Object.values(done).filter(Boolean).length;document.querySelector('#progress').value=count;document.querySelector('#progress-text').textContent=count+' / '+total;try{localStorage.setItem('gt-checklist-v1',JSON.stringify(done))}catch(e){}}document.querySelectorAll('[data-check]').forEach(el=>el.addEventListener('change',()=>{done[el.dataset.check]=el.checked;update()}));document.querySelector('#reset-check')?.addEventListener('click',()=>{done={};document.querySelectorAll('[data-check]').forEach(el=>el.checked=false);update()});}
function articlePage(g){let c=categoryFor(g.id)||{id:'hakkinda',title:'Rehber Hakkında',topics:['gelecek']};let i=c.topics.indexOf(g.id);let pages=g.keys.flatMap(k=>(content[k]||[]).flatMap(v=>[v.sourcePage,v.endPage]).filter(Boolean));let min=Math.min(...pages),max=Math.max(...pages);
return pageHead(g.title,g.desc,c.id,c.title)+`<div class="wrap layout"><aside class="side" aria-label="Bölümler"><h2>${c.title}</h2>${c.topics.map(t=>{let x=topicFor(t);return `<a class="${t===g.id?'current':''}" href="#${t}" ${t===g.id?'aria-current="page"':''}>${x.title}</a>`}).join('')}<a href="#rehber">Tüm bölümler</a></aside><article class="article">${['guvenlik','vergi-eski','vergi-yeni','ssn','sigorta','kampus-guvenlik'].includes(g.id)?sourceNotice:''}${g.keys.map(k=>`<h2>${titles[k]||g.title}</h2>${renderBlocks(content[k]||[])}`).join('')}${['guvenlik','vergi-eski','vergi-yeni','ssn','sigorta','kampus-guvenlik'].includes(g.id)?'':sourceNotice}<div class="source">Kaynak: Georgia Tech Türk Öğrenci Uyum Rehberi, s. ${min}${min!==max?'–'+max:''}. Görseller ve metinler mevcut rehberden alınmıştır.</div><div class="pagelinks">${i>0?`<a href="#${c.topics[i-1]}">Önceki: ${topicFor(c.topics[i-1]).title}</a>`:`<a href="#${c.id}">${c.title}</a>`}${i<c.topics.length-1?`<a href="#${c.topics[i+1]}">Sonraki: ${topicFor(c.topics[i+1]).title}</a>`:'<a href="#rehber">Tüm bölümler</a>'}</div></article></div>`;}
function render(){
 let route=location.hash.slice(1)||'ana';if(route==='main')return;
 let cat=categories.find(c=>c.id===route),g=topicFor(route);
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+((cat||g)?'rehber':route)));
 document.getElementById('nav').classList.remove('open');document.getElementById('menu-toggle').setAttribute('aria-expanded','false');
 if(route==='ana'){main.innerHTML=home();searchSetup('all');}
 else if(route==='rehber'){main.innerHTML=pageHead('Tüm Rehber','İhtiyacınız olan konuya doğrudan ulaşın.','ana','Ana Sayfa')+listing();searchSetup('all');}
 else if(route==='atlanta'){main.innerHTML=hero("Atlanta'yı Tanıyalım","Yeni yaşamınıza başlamadan önce şehri keşfedin.","Konuları incele","#konular")+intro()+listing('atlanta');main.querySelector('.btn').onclick=e=>{e.preventDefault();document.getElementById('tiles').scrollIntoView({behavior:'smooth'});};searchSetup('atlanta');}
 else if(route==='kontrol'){main.innerHTML=renderChecklist();bindChecks();}
 else if(route==='hakkinda'){main.innerHTML=pageHead('Rehber Hakkında','','ana','Ana Sayfa')+`<div class="wrap"><article class="article"><p>Bu rehber, Georgia Institute of Technology’ye (GT, GaTech, Tech, Georgia Tech) yeni gelen YLSY burslu lisansüstü öğrenciler için hazırlanmış bir bilgilendirme rehberidir. Burada verilen bilgiler zaman içinde değişime uğrayabileceği ve deneyimler bireysel olduğu için mutlaka resmî üniversite adreslerinden veya ilgili resmî sitelerden kontrol edilmelidir.</p><p>Rehberdeki bilgilerin çoğu üniversiteye ait farklı sayfalarda bulunmakta olup bu bilgilerin tek bir kaynakta daha kolay erişilebilir olması amaçlanmıştır. Ayrıca, bireysel deneyimlere dayalı olan süreçler de rehbere aktarılarak uygulamanın nasıl işlediğinin gösterilmesi hedeflenmiştir.</p><p>Keyifli bir üniversite hayatı dileriz!</p><p>veya Georgia Tech’teki deyişle:</p><p><strong>Go Jackets!</strong></p><aside class="notice">Georgia Tech'in resmî web sitesi değildir. İçerik, mevcut PDF rehberden aktarılmıştır.</aside><a href="#gelecek">Eklenecek bölümler ve güncelleme planı</a></article></div>`;}
 else if(cat){main.innerHTML=pageHead(cat.title,cat.desc)+`<div class="wrap"><h2 class="section-title">Bu bölümde</h2><div class="topic-grid">${cat.topics.map(id=>topicCard(topicFor(id))).join('')}</div><div class="pagelinks"><a href="#rehber">Tüm bölümler</a><a href="#kontrol">Kontrol listesi</a></div></div>`;}
 else if(g){main.innerHTML=articlePage(g);}
 else{location.hash='rehber';return;}
 document.title=(route==='ana'?'Georgia Tech Türk Bursiyerleri Rehberi':(g?.title||cat?.title||{'rehber':'Tüm Rehber','kontrol':'Kontrol Listesi','hakkinda':'Rehber Hakkında'}[route]||'Rehber')+' | GT Bursiyer Rehberi');window.scrollTo(0,0);
}
document.getElementById('menu-toggle').onclick=()=>{let n=document.getElementById('nav');let open=n.classList.toggle('open');document.getElementById('menu-toggle').setAttribute('aria-expanded',String(open));};fetch('content.json').then(r=>{if(!r.ok)throw Error('İçerik yüklenemedi');return r.json()}).then(c=>{content=c;render();window.addEventListener('hashchange',render);}).catch(()=>main.innerHTML='<div class="wrap">Rehber yüklenemedi. Sayfayı yenileyin.</div>');
