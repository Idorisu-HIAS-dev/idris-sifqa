/* YANG BISA KAMU GANTI
   - ME.cv    : isi "cv.pdf" setelah file CV ditaruh di folder ini (kosong = tombol disembunyikan)
   - ME.fb / ME.lynk : isi link-mu (kosong = ikon disembunyikan)
   - SONGS    : contoh [{n:"Lagu 1",src:"/audio/lagu1.mp3"}]
   - CERTS    : tambah sertifikat baru di daftar (image = file di folder images/)
   - SK       : kartu skill & proyek (link = alamat proyek)
*/
export const ME={name:"Haidar Idris",email:"punyadrs@gmail.com",cv:"",
wa:"https://wa.me/6285137535790",li:"https://www.linkedin.com/in/haidar-asy-syafiq-87715b391/",
ig:"https://www.instagram.com/idris_sifqa/",be:"https://www.behance.net/punyaidris",tiktok:"https://www.tiktok.com/@idris_sifqa",
fb:"",lynk:""};
export const CUT="/images/foto-utama.webp",PICS=["/images/foto-1.webp","/images/foto-2.webp","/images/foto-3.webp"];
export const CERTS=[
  {t:"Kartika Cyber Hackathon 2026 (Peserta)",by:"PUSSIBERAD TNI AD & CODEPOLITAN",y:"2026",image:"/images/sertifikat-kartika.jpeg",link:"/images/sertifikat-kartika.jpeg"},
  {t:"Belajar Dasar Pemrograman Web",by:"Dicoding Indonesia",y:"2026",image:"/images/sertifikat-dicoding.png",link:"/images/sertifikat-dicoding.png"},
  {t:"ASEAN Cyber Security School (CSASEAN) - 1st Edition",by:"The Hague Centre for Strategic Studies & BINUS University",y:"2026",image:"/images/HSCCcertificate.png",link:"/images/HSCCcertificate.png"},
  {t:"Peraih Medali Perak - Lomba Arab SMA Usia 16-18 Tahun",by:"Islamic Youth Festival 2025 / JSIT Indonesia",y:"2025",image:"/images/sertifikatlombabahasaarab.png",link:"/images/sertifikatlombabahasaarab.png"}
];

/* Skill: [judul, deskripsi] per bahasa. i = ikon */
export const SK=[
{i:"spark",link:"https://mosukku-app.chivkaedrisi.workers.dev",image:"images/mosukku.png",id:["Vibecoder","Claude, ChatGPT, Lovable, dan lainnya"],en:["Vibecoder","Claude, ChatGPT, Lovable, and more"],ar:["Vibecoder","Claude وChatGPT وLovable وغيرها"]},
{i:"grid",link:"https://drive.google.com/file/d/1SSQ_4OKDhEfpOcYOXP4m7SBgIoq0uRw3/view?usp=drive_link",image:"images/python.png",id:["Project Python","Presentasi Python Rapot Santri"],en:["English","Explaining about the future"],ar:["اللغة الإنجليزية","الشرح حول المستقبل"]},
{i:"shield",link:"/wallnut.html",image:"images/wallnut.png",id:["Cybersecurity","Wallnut: firewall manusia untuk prajurit dan keluarganya"],en:["Cybersecurity","Wallnut: a human firewall for soldiers and their families"],ar:["الأمن السيبراني","Wallnut: جدار حماية بشري للجنود وعائلاتهم"]},
{i:"pen",link:"https://drive.google.com/file/d/1jW7lOIIBmhbnMLSTjXcvarXV0xwL_fUT/view?usp=drive_link",image:"images/inggris.png",id:["Bahasa Inggris","Menguasai bahasa Inggris dengan baik"],en:["English","Proficient in English"],ar:["اللغة الإنجليزية"," владение اللغة الإنجليزية بشكل جيد"]},
{i:"book",link:"https://drive.google.com/file/d/14gLGxcpMQ2BxKfoPxkDc5mGIbcKOWAbn/view",image:"/images/tasmi-juz-26.png",id:["Tasmi juz 26","Bacaan Al-Qur'an juz 26"],en:["Tasmi juz 26","Qur'an recitation of juz 26"],ar:["تسميع الجزء 26","تلاوة القرآن الكريم، الجزء 26"]},
{i:"shield",link:"/images/HSCCcertificate.png",image:"/images/ASEAN.png",id:["ASEAN Cyber Security","Kuliah Cyber security bersama ASEAN - Netherlands"],en:["ASEAN Cyber Security","Studying Cyber Security with ASEAN - Netherlands"],ar:["الأمن السيبراني في ASEAN","دراسة الأمن السيبراني بالتعاون بين ASEAN وNetherlands"]},
{i:"book",link:"https://edu.hsi.id/hsi/",image:"/images/hasiedu.png",id:["HSI edu","Belajar tafsir Al-Quran bersama HSI"],en:["HSI Edu","Learning Quranic exegesis with HSI"],ar:["أكاديمية HSI","تعلم تفسير القرآن الكريم مع HSI"]},
{i:"book",link:"/images/toefl.jpeg",image:"/images/toefl.jpeg",id:["Sertifikat TOEFL","Sertifikat hasil tes kemampuan bahasa Inggris TOEFL"],en:["TOEFL Certificate","Certificate of TOEFL English proficiency test"],ar:["شهادة TOEFL","شهادة اختبار إتقان اللغة الإنجليزية TOEFL"]},
{i:"book",link:"https://edu.hsi.id/hsi/",image:"/images/hsiakademi.png",id:["HSI Akademi","Belajar tafsir Al-Quran bersama HSI"],en:["HSI Academy","Learning Quranic exegesis with HSI"],ar:["أكاديمية HSI","تعلم تفسير القرآن الكريم مع HSI"]}];




/* Quote di Home (kotak di bawah kalender). Tulis sendiri di sini, 3 bahasa. */
export const QUOTE={id:{t:"Mehr als die Vergangenheit interessiert mich die Zukunft, denn in ihr gedenke ich zu leben",by:"Albert Einstein"},en:{t:"Mehr als die Vergangenheit interessiert mich die Zukunft, denn in ihr gedenke ich zu leben",by:"Albert Einstein"},ar:{t:"Mehr als die Vergangenheit interessiert mich die Zukunft, denn in ihr gedenke ich zu leben",by:"Albert Einstein"}};


/* Backing track yang tersedia di folder audio. */
export const SONGS=[{n:"La la tahsab",src:"/audio/La la tahsab.mp3"}];


/* Halaman Biografi: foto kiri + logo aplikasi skill kanan (f = nama file logo, k = huruf cadangan, c = warna) */
export const BIOPIC=CUT;
export const LOGOS=[{n:"Claude",f:"/images/logo-claude.png",k:"C",c:"#D97757"},{n:"ChatGPT",f:"/images/logo-chatgpt.jpeg",k:"G",c:"#10A37F"},{n:"Lovable",f:"/images/logo-lovable.jpeg",k:"L",c:"#E8457C"},{n:"Excel",f:"/images/logo-excell.jpeg",k:"X",c:"#1D6F42"},
{n:"Word",f:"/images/logo-word.jpeg",k:"W",c:"#2B579A"},{n:"HTML CSS JS",f:"/images/logo-code.jpeg",k:"</>",c:"#E4802B"},{n:"Canva",f:"/images/logo-canva.png",k:"Ca",c:"#00A3AD"},{n:"Figma",f:"/images/logo-figma.jpeg",k:"F",c:"#8C4FE0"}];

/* ---------- Teks 3 bahasa ---------- */
export const T={
id:{home:"Beranda",bio:"Biografi",cert:"Sertifikat",skill:"Skill",con:"Kontribusi",hi:"Hai, Haidar!",role:"Designer & Web Builder",cv:"Unduh CV",pick:"Pilih lagu dari perangkatmu",none:"Belum ada lagu",c1:"Sertifikat",c1s:"Klik kartu atau geser untuk membuka berikutnya",s1:"Skill",s1s:"Keahlian yang siap dipakai untuk bekerja",c2:"Mari berkolaborasi",nm:"Nama",em:"Email",ms:"Pesan",sd:"Kirim pesan",pv:"Sebelumnya",nx:"Berikutnya",mdS:"Tumpuk",mdG:"Grid",mdF:"Karusel",rm:"Selengkapnya",miss:"File lagu belum ada",tl:"Tools & Skill",pj:"Proyek",loc:"id-ID"},
en:{home:"Home",bio:"Biography",cert:"Certificates",skill:"Skills",con:"Contribute",hi:"Hi, Haidar!",role:"Designer & Web Builder",cv:"Download CV",pick:"Choose a song from your device",none:"No song yet",c1:"Certificates",c1s:"Click a card or swipe to open the next one",s1:"Skills",s1s:"Abilities ready to put to work",c2:"Let's collaborate",nm:"Name",em:"Email",ms:"Message",sd:"Send message",pv:"Previous",nx:"Next",mdS:"Stack",mdG:"Grid",mdF:"Carousel",rm:"Read More",miss:"Song file not found",tl:"Tools & Skills",pj:"Projects",loc:"en-US"},
ar:{home:"الرئيسية",bio:"السيرة",cert:"الشهادات",skill:"المهارات",con:"تواصل",hi:"مرحبًا، حيدر!",role:"مصمم ومطوّر ويب",cv:"تحميل السيرة الذاتية",pick:"اختر أغنية من جهازك",none:"لا توجد أغنية بعد",c1:"الشهادات",c1s:"اضغط على البطاقة أو اسحب لفتح التالية",s1:"المهارات",s1s:"مهارات جاهزة للعمل",c2:"لنتعاون",nm:"الاسم",em:"البريد الإلكتروني",ms:"الرسالة",sd:"إرسال الرسالة",pv:"السابق",nx:"التالي",mdS:"تكديس",mdG:"شبكة",mdF:"دوّار",rm:"المزيد",miss:"ملف الأغنية غير موجود",tl:"الأدوات والمهارات",pj:"المشاريع",loc:"ar-u-nu-latn"}};


export const BIO={
id:["Pertama kali menyentuh dunia digital, aku sempat merasa takut. Aku tidak tahu harus mulai dari mana, tidak yakin dengan kemampuan yang aku punya, dan bahkan sempat bertanya-tanya apakah aku benar-benar bisa membuat sesuatu yang berarti.",
"Namun, tiga tahun perjalanan bersama teman-temanku perlahan mengubah cara pandangku. Dari yang awalnya hanya mencoba, aku mulai belajar memahami proses, menemukan hal-hal yang kusukai, dan berani menuangkan ide ke dalam sebuah karya. Banyak hal yang tidak langsung berhasil, tetapi dari setiap kesalahan dan percobaan, aku belajar untuk terus mencoba dan menjadi lebih baik.",
"Perjalanan ini membuatku sadar bahwa dunia digital bukan hanya tentang bagaimana sesuatu terlihat atau bekerja, tetapi juga tentang bagaimana sebuah ide dapat diwujudkan menjadi sesuatu yang bisa dirasakan dan digunakan oleh orang lain. Dari sanalah muncul keinginan untuk terus berkarya, belajar lebih banyak, dan menemukan sejauh apa aku bisa berkembang.",
"Tiga tahun mungkin terdengar singkat, tetapi cukup untuk membuatku memiliki mimpi-mimpi baru. Dulu aku hanya takut tidak bisa apa-apa, sekarang aku mulai berani membayangkan apa yang ingin aku capai.",
"Aku masih dalam perjalanan. Masih banyak hal yang ingin kupelajari, masih banyak kemampuan yang ingin kukembangkan, dan masih banyak karya yang ingin kubuat. Namun, aku percaya setiap langkah kecil yang kulalui hari ini adalah bagian dari perjalanan menuju sesuatu yang lebih besar.",
"Semoga karya-karya yang ada di portofolio ini dapat menjadi sedikit gambaran tentang perjalanan, proses belajar, dan hal-hal yang sudah berhasil kuciptakan. Dan semoga, dari sini, aku bisa terus bertumbuh, menemukan kesempatan baru, serta perlahan mewujudkan cita-cita yang selama ini kuimpikan."],
en:["The first time I touched the digital world, I was scared. I didn't know where to start, wasn't sure about the abilities I had, and even wondered whether I could truly make something meaningful.",
"But three years of walking this path with my friends slowly changed the way I see things. From merely trying, I began to understand the process, discover what I love, and dare to pour my ideas into my work. Many things didn't work right away, but from every mistake and experiment I learned to keep trying and to get better.",
"This journey made me realize that the digital world is not only about how something looks or works, but also about how an idea can become something other people can feel and use. That is where the desire to keep creating, to learn more, and to find out how far I can grow comes from.",
"Three years may sound short, but it was enough to give me new dreams. I used to be afraid I couldn't do anything; now I'm starting to dare to imagine what I want to achieve.",
"I'm still on my way. There is still so much I want to learn, so many skills I want to develop, and so much work I want to make. Yet I believe every small step I take today is part of a journey toward something bigger.",
"I hope the works in this portfolio can give a small picture of my journey, my learning process, and the things I've managed to create. And I hope that from here, I can keep growing, find new opportunities, and slowly make the dreams I've held for so long come true."],
ar:["عندما لمستُ العالم الرقمي لأول مرة، شعرتُ بالخوف. لم أكن أعرف من أين أبدأ، ولم أكن واثقًا من قدراتي، بل تساءلتُ أحيانًا هل أستطيع حقًا أن أصنع شيئًا ذا معنى.",
"لكن ثلاث سنوات من الرحلة مع أصدقائي غيّرت نظرتي شيئًا فشيئًا. فبعد أن كنتُ أجرّب فقط، بدأتُ أتعلّم فهم المراحل، وأكتشف ما أحبه، وأجرؤ على تحويل أفكاري إلى عمل. كثير من الأمور لم تنجح من أول مرة، لكنني تعلمتُ من كل خطأ وتجربة أن أواصل المحاولة وأن أصبح أفضل.",
"جعلتني هذه الرحلة أدرك أن العالم الرقمي ليس فقط كيف يبدو الشيء أو كيف يعمل، بل أيضًا كيف تتحول الفكرة إلى شيء يشعر به الآخرون ويستخدمونه. ومن هنا وُلدت رغبتي في مواصلة الإبداع وتعلّم المزيد ومعرفة إلى أي مدى أستطيع أن أتطوّر.",
"قد تبدو ثلاث سنوات قصيرة، لكنها كانت كافية لتمنحني أحلامًا جديدة. كنتُ أخاف ألّا أستطيع فعل أي شيء، أما الآن فقد بدأتُ أجرؤ على تخيّل ما أريد تحقيقه.",
"ما زلتُ في منتصف الطريق. لا يزال هناك الكثير لأتعلمه، والكثير من المهارات التي أريد تطويرها، والكثير من الأعمال التي أريد صنعها. ومع ذلك أؤمن بأن كل خطوة صغيرة أخطوها اليوم هي جزء من رحلة نحو شيء أكبر.",
"أتمنى أن تعطي الأعمال في هذا الملف صورة صغيرة عن رحلتي وعملية تعلّمي وما نجحتُ في صنعه. وأتمنى أن أواصل النمو من هنا، وأجد فرصًا جديدة، وأحقق شيئًا فشيئًا الأحلام التي طالما حلمتُ بها."]};

export const IC={shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
bio:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
cert:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
skill:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
con:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',
grid:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 15h16M10 4v16"/>',
doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
pen:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>',plus:'<path d="M12 5v14M5 12h14"/>',
play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',pause:'<path d="M8 5v14M16 5v14"/>',
note:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
up:'<path d="M12 3v12M7 8l5-5 5 5M5 21h14"/>',dl:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
l:'<path d="M15 5l-7 7 7 7"/>',r:'<path d="M9 5l7 7-7 7"/>',
ig:'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>',
wa:'<path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z"/>',
li:'<text x="12" y="17" text-anchor="middle" font-size="13" font-weight="800" font-family="Manrope,sans-serif" fill="currentColor" stroke="none">in</text>',
be:'<text x="12" y="17" text-anchor="middle" font-size="12" font-weight="800" font-family="Manrope,sans-serif" fill="currentColor" stroke="none">Be</text>',
tt:'<path d="M14 3v11a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.7 2.2 4.5 5 4.8"/>',
fb:'<path fill="currentColor" stroke="none" d="M13.5 21v-8h2.7l.5-3.3h-3.2V7.6c0-1 .4-1.7 1.8-1.7h1.5V3.1c-.3 0-1.2-.1-2.2-.1-2.3 0-3.9 1.4-3.9 4v2.7H7.7V13h2.7v8z"/>',
lk:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
ne:'<path d="M7 17L17 7M8 7h9v9"/>'};
export const PAGES=[["/","home"],["/biografi","bio"],["/sertifikat","cert"],["/skill","skill"],["/kontribusi","con"]];

