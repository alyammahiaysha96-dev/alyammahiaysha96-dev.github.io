(() => {
  'use strict';
  const SPEC = 'Concept ad / Spec work';
  const CH = [
    {f:'scenelabs_showreel', t:'SceneLabs Showreel 2026', s:'Showreel', cat:'Showreel · 61 seconds of my best cuts', dur:'1:01', label:'',
     desc:'Eleven short cuts from the channels in this guide: 3D story ads, food ads, a lip-sync character, an explainer and a kids\u2019 episode. Every clip keeps its original sound.',
     ar:'عرضٌ مدته إحدى وستون ثانية يضم أحد عشر مقطعًا من أعمالي: إعلانات قصصية ثلاثية الأبعاد، وإعلانات طعام، وشخصية ناطقة، وفيديو توضيحي، وحلقة أطفال.'},
    {f:'01_grandpas_chair_3d_story_ad', t:'Grandpa\u2019s Chair', s:'3D story ad', cat:'AI video ad · 3D Pixar-style story · interiors', dur:'0:35', label:SPEC,
     desc:'Since Grandpa passed, Grandma couldn\u2019t enter his room, so a designer keeps his old armchair and builds the whole room around it. An emotional 3D story that sells a feeling, not a feature list.',
     ar:'بعد رحيل الجدّ عجزت الجدّة عن دخول غرفته، فيحتفظ المصمّم بكرسيّه القديم ويبني الغرفة كلَّها حوله.'},
    {f:'02_pet_grooming_rescue_3d_ad', t:'Pet Grooming Rescue', s:'3D character ad', cat:'AI video ad · 3D character · pet care', dur:'0:23', label:SPEC,
     desc:'A muddy golden puppy is swept up by a mobile grooming van and comes out fluffy. A playful before-and-after story with fast visual gags and a warm ending.',
     ar:'جروٌ ذهبي غارق في الوحل تلتقطه شاحنة عناية متنقلة فيخرج منها نظيفًا ناعمًا، ثم يعود إلى صاحبته سعيدًا.'},
    {f:'03_kids_play_world_story_ad', t:'Lina\u2019s Play World', s:'Illustrated story ad', cat:'AI story video · illustrated animation · kids venue', dur:'0:34', label:SPEC,
     desc:'Lina has no friends since moving to Dubai, until a day at an indoor play world, with a Burj Khalifa climbing wall, gives her a best friend.',
     ar:'لينا بلا أصدقاء منذ انتقالها إلى دبي، حتى يمنحها يومٌ في عالم ألعاب داخلي صديقةً مقرّبة.'},
    {f:'04_ai_story_ad_no_crew', t:'No Crew Needed', s:'Illustrated story ad', cat:'AI story video · illustrated animation', dur:'0:33', label:SPEC,
     desc:'Omar is reopening his late father\u2019s caf\u00e9 and dreams of an ad worthy of him, but crews, permits and a shoot in the heat are too much, until AI brings the story to the screen.',
     ar:'عمر يعيد افتتاح مقهى والده الراحل ويحلم بإعلانٍ يليق به، حتى ينقل الذكاءُ الاصطناعي قصتَه إلى الشاشة.'},
    {f:'05_camel_milk_soap_national_day_story_ad', t:'Coming Home', s:'National Day story ad', cat:'AI video ad · seasonal story · skincare', dur:'0:31', label:SPEC,
     desc:'Spending her first National Day 4,000 miles from home, a young woman receives her grandmother\u2019s camel-milk soap from Dubai, and on 2 December she comes home.',
     ar:'شابةٌ تقضي أول يومٍ وطني بعيدًا عن بلدها، فيصلها من جدّتها صابونُ حليب النوق، وفي الثاني من ديسمبر تعود إلى الوطن.'},
    {f:'06_chabab_karak_bilingual_food_ad', t:'Chabab & Karak', s:'Bilingual food ad', cat:'AI video ad · food · Arabic & English', dur:'0:21', label:SPEC,
     desc:'Hamad is running on empty at 6:45 a.m. until a cheese chabab on the griddle and karak poured from a dallah wake him up.',
     ar:'حمد منهكٌ في الصباح الباكر، حتى يوقظه خبزُ الجباب بالجبن وشايُ الكرك المسكوب من الدلّة.'},
    {f:'07_luqaimat_cinematic_food_ad', t:'Luqaimat', s:'Cinematic food ad', cat:'AI video ad · photoreal food hero', dur:'0:16', label:SPEC,
     desc:'Golden luqaimat in a brass bowl under a slow pour of date syrup: macro close-ups with steam and sesame.',
     ar:'لقيماتٌ ذهبية في وعاء نحاسي يُسكب عليها دبسُ التمر ببطء، في لقطاتٍ قريبة يعلوها البخار والسمسم.'},
    {f:'08_3d_talking_character_lipsync_ad', t:'Talking Character', s:'Lip-sync character ad', cat:'3D character animation · lip-sync', dur:'0:25', label:'Sample ad · fictional brand',
     desc:'A Pixar-style 3D young woman speaks straight to camera with lip-sync, then the spot cuts to dinner with friends. Made for a fictional savings app to show voice, lip-sync and an end card.',
     ar:'شابةٌ ثلاثية الأبعاد تتحدث إلى الكاميرا بمزامنة شفاه، في إعلانٍ تجريبي لتطبيقٍ خيالي.'},
    {f:'09_kidney_health_talking_objects_explainer', t:'Kidney 911', s:'Talking-objects explainer', cat:'Explainer · talking objects', dur:'0:22', label:'Original series',
     desc:'Two worried 3D kidneys and a half-empty glass of water explain, in two simple steps, why drinking water through the day matters. From my own social series.',
     ar:'كليتان قلقتان وكوبُ ماءٍ يشرحون في خطوتين بسيطتين أهمية شرب الماء على مدار اليوم.'},
    {f:'10_lio_mia_3d_kids_story_excerpt', t:'Lio & Mia: The Giant Surprise', s:'3D kids episode', cat:'3D Pixar-style cartoon story · excerpt', dur:'0:50', label:'Original kids series',
     desc:'The first 50 seconds of an original 3D kids\u2019 episode: Lio and Mia open a magic box in the garden and a giant red ball bounces out.',
     ar:'من حلقة أطفال أصلية ثلاثية الأبعاد: يفتح ليو وميا صندوقًا سحريًا فتقفز منه كرةٌ حمراء عملاقة.'},
    {f:'11_billboard_character_ai_ad', t:'Spotted in Downtown', s:'Character + motion graphics', cat:'AI video ad · self-promo', dur:'0:15', label:'Self-promo',
     desc:'A fluffy 3D creature walks through Downtown Dubai and stops under a giant billboard: \u201cYour brand could be up here next.\u201d',
     ar:'مخلوقٌ ثلاثي الأبعاد يتجول في وسط دبي ويتوقف أسفل لوحةٍ إعلانية ضخمة.'}
  ];


  /* ---------- Arabic channel copy (same order as CH) ---------- */
  const CH_AR = [
    {t:'شريط أعمال SceneLabs 2026', s:'الشريط التعريفي', cat:'شريط تعريفي · 61 ثانية من أفضل لقطاتي',
     desc:'أحد عشر مقطعًا قصيرًا من قنوات هذا الدليل: إعلانات قصصية ثلاثية الأبعاد، وإعلانات طعام، وشخصية ناطقة، وفيديو توضيحي، وحلقة أطفال. كل مقطع يحتفظ بصوته الأصلي.'},
    {t:'كرسي الجدّ', s:'إعلان قصصي ثلاثي الأبعاد', cat:'إعلان فيديو بالذكاء الاصطناعي · قصة ثلاثية الأبعاد بأسلوب بيكسار · تصميم داخلي',
     desc:'منذ رحيل الجدّ لم تعد الجدّة قادرة على دخول غرفته، فيحتفظ المصمّم بكرسيّه القديم ويبني الغرفة كلّها حوله. قصة ثلاثية الأبعاد مؤثّرة تبيع شعورًا، لا قائمة مزايا.'},
    {t:'إنقاذ الجرو', s:'إعلان شخصية ثلاثية الأبعاد', cat:'إعلان فيديو بالذكاء الاصطناعي · شخصية ثلاثية الأبعاد · العناية بالحيوانات الأليفة',
     desc:'جروٌ ذهبي غارق في الوحل تلتقطه شاحنة عناية متنقّلة فيخرج منها ناعم الفرو. قصة مرحة عن «قبل وبعد» بمواقف بصرية سريعة ونهاية دافئة.'},
    {t:'عالم لينا للّعب', s:'إعلان قصصي مرسوم', cat:'فيديو قصصي بالذكاء الاصطناعي · رسوم متحركة مرسومة · مركز ألعاب للأطفال',
     desc:'لينا بلا أصدقاء منذ انتقالها إلى دبي، حتى يمنحها يومٌ في عالم ألعاب داخلي، فيه جدار تسلّق على شكل برج خليفة، صديقةً مقرّبة.'},
    {t:'بلا طاقم تصوير', s:'إعلان قصصي مرسوم', cat:'فيديو قصصي بالذكاء الاصطناعي · رسوم متحركة مرسومة',
     desc:'عمر يعيد افتتاح مقهى والده الراحل ويحلم بإعلانٍ يليق به، لكن طاقم التصوير والتصاريح والتصوير في الحرّ أكبر من طاقته، حتى ينقل الذكاء الاصطناعي قصته إلى الشاشة.'},
    {t:'العودة إلى الوطن', s:'إعلان قصصي لليوم الوطني', cat:'إعلان فيديو بالذكاء الاصطناعي · قصة موسمية · العناية بالبشرة',
     desc:'تقضي شابة أول يوم وطني لها على بُعد 4,000 ميل من الوطن، فيصلها من جدّتها في دبي صابون حليب النوق، وفي الثاني من ديسمبر تعود إلى الوطن.'},
    {t:'جباب وكرك', s:'إعلان طعام بلغتين', cat:'إعلان فيديو بالذكاء الاصطناعي · طعام · عربي وإنجليزي',
     desc:'حمد منهك تمامًا في السادسة و45 دقيقة صباحًا، حتى يوقظه جباب بالجبن على الصاج وكرك يُسكب من الدلّة.'},
    {t:'لقيمات', s:'إعلان طعام سينمائي', cat:'إعلان فيديو بالذكاء الاصطناعي · لقطات طعام واقعية',
     desc:'لقيمات ذهبية في وعاء نحاسي يُسكب عليها دبس التمر ببطء: لقطات قريبة جدًا يعلوها البخار والسمسم.'},
    {t:'شخصية ناطقة', s:'إعلان شخصية بمزامنة الشفاه', cat:'تحريك شخصيات ثلاثية الأبعاد · مزامنة الشفاه',
     desc:'شابة ثلاثية الأبعاد بأسلوب بيكسار تتحدّث مباشرة إلى الكاميرا بمزامنة الشفاه، ثم ينتقل الإعلان إلى عشاء مع الأصدقاء. صُمّم لتطبيق ادّخار خيالي ليُظهر الصوت ومزامنة الشفاه والبطاقة الختامية.'},
    {t:'نجدة الكلى 911', s:'فيديو توضيحي بأشياء ناطقة', cat:'فيديو توضيحي · أشياء ناطقة',
     desc:'كليتان قلقتان وكوب ماء نصف فارغ يشرحون، في خطوتين بسيطتين، لماذا يهمّ شرب الماء على مدار اليوم. من سلسلتي الخاصة على منصّات التواصل.'},
    {t:'ليو وميا: المفاجأة العملاقة', s:'حلقة أطفال ثلاثية الأبعاد', cat:'قصة كرتونية ثلاثية الأبعاد بأسلوب بيكسار · مقتطف',
     desc:'أول 50 ثانية من حلقة أطفال أصلية ثلاثية الأبعاد: يفتح ليو وميا صندوقًا سحريًا في الحديقة فتقفز منه كرة حمراء عملاقة.'},
    {t:'شوهِد في وسط دبي', s:'شخصية ورسوم متحركة', cat:'إعلان فيديو بالذكاء الاصطناعي · ترويج ذاتي',
     desc:'مخلوق ثلاثي الأبعاد كثيف الفرو يتجوّل في وسط دبي ويتوقّف أسفل لوحة إعلانية ضخمة: «علامتك التجارية قد تكون هنا قريبًا».'}
  ];
  const LABEL_AR = {'Concept ad / Spec work':'إعلان مفاهيمي / عمل تجريبي', 'Sample ad · fictional brand':'إعلان نموذجي · علامة خيالية',
    'Original series':'سلسلة أصلية', 'Original kids series':'سلسلة أطفال أصلية', 'Self-promo':'ترويج ذاتي'};

  /* ---------- UI strings (Arabic; English is read from the HTML) ---------- */
  const UI_AR = {
    title:'SceneLabs | غرفة العرض - إعلانات فيديو بالذكاء الاصطناعي وقصص ثلاثية الأبعاد بأسلوب بيكسار',
    brandAria:'الصفحة الرئيسية لـ SceneLabs', onair:'يُعرض الآن',
    eyebrow:'غرفة العرض الخاصة بعائشة اليماحي',
    heroLine:'إعلانات فيديو بالذكاء الاصطناعي وقصص ثلاثية الأبعاد بأسلوب بيكسار',
    heroIntro:'أنا عائشة. أكتب كل لقطة وأولّدها وأحرّرها بنفسي، من أول فكرة للقصة حتى المونتاج النهائي، لتحصل علامتك التجارية على إعلان سينمائي من دون طاقم تصوير. أمسك جهاز التحكّم وتنقّل بين أعمالي.',
    stageAria:'غرفة العرض', videoAria:'فيديو من أعمالي', ch:'قناة', tapSound:'اضغط لتشغيل الصوت', press:'اضغط', tuneIn:'للمشاهدة',
    remoteAria:'جهاز التحكّم بالتلفاز', power:'تشغيل / إيقاف', muteAria:'كتم الصوت أو تشغيله', volume:'مستوى الصوت',
    volUp:'رفع الصوت / إلغاء الكتم', vol:'صوت', volDn:'خفض الصوت / كتم', playPause:'تشغيل أو إيقاف مؤقّت', ok:'تشغيل',
    channel:'القناة', chUp:'القناة التالية', chDn:'القناة السابقة',
    guideAria:'القائمة / الدليل: كل الفيديوهات', guideKey:'الدليل', infoAria:'عرض معلومات الفيديو', infoKey:'معلومات',
    waAria:'راسلني على واتساب', wa:'واتساب', mailAria:'راسلني عبر البريد الإلكتروني', email:'البريد',
    ig:'إنستغرام', tt:'تيك توك', yt:'يوتيوب', remoteSmall:'فيديو بالذكاء الاصطناعي · القنوات 01–12',
    hint:'استخدم جهاز التحكّم أو لوحة المفاتيح: ← → للتنقّل بين القنوات، <kbd>M</kbd> للصوت، <kbd>G</kbd> للدليل',
    makeTitle:'ماذا <em>أصنع</em>',
    c1t:'إعلانات فيديو بالذكاء الاصطناعي', c1p:'إعلانات قصيرة تخطف الانتباه لريلز وتيك توك وشورتس: بداية قصصية تشدّ المشاهد، ولقطات بطولية للمنتج، ونصوص على الشاشة، وتعليق صوتي بالعربية أو الإنجليزية.',
    c2t:'قصص ثلاثية الأبعاد بأسلوب بيكسار', c2p:'فيديوهات قصصية دافئة ثلاثية الأبعاد تقودها الشخصيات وتبيع شعورًا: لحظات عائلية، وحلقات للأطفال، وشخصيات متكرّرة تحافظ على ملامحها في كل حلقة.',
    c3t:'فيديوهات توضيحية ومحتوى للتواصل', c3p:'فيديوهات توضيحية بأشياء ناطقة، وشخصيات بمزامنة الشفاه، وتصاميم لمنصّات التواصل توصل الفكرة في ثوانٍ.',
    makeNote:'القنوات من 2 إلى 8 إعلانات مفاهيمية (أعمال تجريبية) صنعتها بمبادرة منّي لأُظهر ما يمكن تحقيقه، وليست أعمالًا بتكليف من عملاء.',
    contactEyebrow:'قد تظهر علامتك التجارية على هذه الشاشة قريبًا', contactTitle:'لنصنع <em>إعلانك</em>.',
    waBtn:'واتساب <bdi dir="ltr">+971 50 270 1314</bdi>',
    foot1:'© 2026 عائشة اليماحي · SceneLabs', foot2:'جميع المرئيات مولّدة بالذكاء الاصطناعي ومن تحريري. الإعلانات المفاهيمية أعمال تجريبية.',
    pillAria:'تواصل سريع', guidePill:'الدليل', guideKicker:'SceneLabs TV · دليل البرامج', guideTitle:'ماذا يُعرض <em>الليلة</em>',
    closeGuide:'إغلاق الدليل',
    studioLink:'قصة الاستوديو &larr;',
    /* dynamic */
    chFull:'القناة', noSignal:'لا إشارة على القناة ', mute:'كتم', volBars:'صوت ▮▮▮▮▮▮▮▮▯▯', volMax:'صوت ▮▮▮▮▮▮▮▮▮▮',
    play:'▶ تشغيل', pause:'❚❚ إيقاف مؤقّت', onNow:'يُعرض الآن'
  };
  const UI_EN = {title:document.title, chFull:'CH', noSignal:'No signal on CH ', mute:'MUTE', volBars:'VOL ▮▮▮▮▮▮▮▮▯▯', volMax:'VOL ▮▮▮▮▮▮▮▮▮▮',
    play:'▶ PLAY', pause:'❚❚ PAUSE', onNow:'ON NOW'};
  document.querySelectorAll('[data-i18n]').forEach(el => { UI_EN[el.dataset.i18n] ??= el.innerHTML; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { UI_EN['aria:' + el.dataset.i18nAria] ??= el.getAttribute('aria-label'); });
  let lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  const T = k => (lang === 'ar' ? UI_AR[k] : UI_EN[k]) ?? UI_EN[k] ?? k;
  const L = (c, k) => {
    if (lang !== 'ar') return c[k];
    if (k === 'label') return LABEL_AR[c.label] ?? c.label;
    return CH_AR[CH.indexOf(c)]?.[k] ?? c[k];
  };

  const $ = s => document.querySelector(s);
  const screen = $('#screen'), video = $('#video'), still = $('#still'), backdrop = $('#backdrop'), ambient = $('#ambient');
  const osd = $('#osd'), osdNum = $('#osdNum'), osdTitle = $('#osdTitle'), osdVol = $('#osdVol');
  const lower = $('#lower'), lowerTag = $('#lowerTag'), lowerLabel = $('#lowerLabel');
  const np = $('#nowPlaying'), unmuteChip = $('#unmuteChip'), muteBtn = $('#muteBtn'), progress = $('#progress');
  const guide = $('#guide'), grid = $('#guideGrid'), remoteLed = $('#remoteLed'), tvLed = $('#tvLed');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let idx = 0, on = false, muted = true, osdTimer, volTimer, lowerTimer, switching = false, numBuf = '', numTimer, userPaused = false;
  const pad = n => String(n).padStart(2, '0');
  const thumb = c => `img/${c.f}_thumb.webp`;
  const frame = c => c.img ? `img/${c.f}.webp` : `img/${c.f}_frame.jpg`;

  /* ---------- audio (only after user unmutes) ---------- */
  let actx;
  const ac = () => (actx ||= new (window.AudioContext || window.webkitAudioContext)());
  function click() {
    if (muted) return;
    try {
      const a = ac(), o = a.createOscillator(), g = a.createGain();
      o.type = 'square'; o.frequency.value = 1800;
      g.gain.setValueAtTime(.05, a.currentTime); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + .03);
      o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + .035);
    } catch (e) {}
  }
  function hiss(ms) {
    if (muted) return;
    try {
      const a = ac(), len = Math.floor(a.sampleRate * ms / 1000), b = a.createBuffer(1, len, a.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter();
      f.type = 'highpass'; f.frequency.value = 900; g.gain.value = .06;
      s.buffer = b; s.connect(f).connect(g).connect(a.destination); s.start();
    } catch (e) {}
  }

  /* ---------- static noise ---------- */
  const sc = $('#static'), sx = sc.getContext('2d'), simg = sx.createImageData(sc.width, sc.height);
  let staticRAF;
  function drawStatic() {
    const d = simg.data;
    for (let i = 0; i < d.length; i += 4) { const v = Math.random() * 255 | 0; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    // rolling bar
    sx.putImageData(simg, 0, 0);
    const y = (performance.now() / 4) % sc.height;
    sx.fillStyle = 'rgba(255,255,255,.18)'; sx.fillRect(0, y, sc.width, 8);
    staticRAF = requestAnimationFrame(drawStatic);
  }

  /* ---------- OSD ---------- */
  function showOSD(c, i) {
    osdNum.textContent = pad(i + 1); osdTitle.textContent = L(c, 't');
    osd.classList.add('show'); clearTimeout(osdTimer);
    osdTimer = setTimeout(() => osd.classList.remove('show'), 3200);
    lowerTag.textContent = L(c, 's'); lowerLabel.textContent = L(c, 'label');
    lower.classList.add('show'); clearTimeout(lowerTimer);
    lowerTimer = setTimeout(() => { if (!c.label) lower.classList.remove('show'); }, 5000);
  }
  function showVol(txt) {
    osdVol.textContent = txt; osdVol.classList.add('show'); clearTimeout(volTimer);
    volTimer = setTimeout(() => osdVol.classList.remove('show'), 1600);
  }
  function updateInfo(c, i) {
    $('#npCh').textContent = T('chFull') + ' ' + pad(i + 1); $('#npDur').textContent = c.dur;
    $('#npLabel').textContent = L(c, 'label'); $('#npTitle').textContent = L(c, 't'); $('#npCat').textContent = L(c, 'cat');
    $('#npDesc').textContent = L(c, 'desc'); $('#npAr').textContent = lang === 'ar' ? '' : c.ar; $('#pillCh').textContent = T('chFull') + ' ' + pad(i + 1);
    np.classList.remove('swap'); void np.offsetWidth; np.classList.add('swap');
    [...grid.children].forEach((li, k) => li.firstElementChild.classList.toggle('current', k === i));
  }

  /* ---------- tuning ---------- */
  function load(i, withStatic = true) {
    idx = (i + CH.length) % CH.length;
    const c = CH[idx];
    updateInfo(c, idx);
    if (!on) return;
    const finish = () => {
      backdrop.style.backgroundImage = `url(${frame(c)})`;
      ambient.style.backgroundImage = `url(${frame(c)})`;
      if (c.img) {
        video.pause(); video.removeAttribute('src'); video.load(); video.hidden = true;
        still.src = frame(c); still.alt = L(c, 't'); still.hidden = false; progress.style.width = '0';
        sampleColor(still);
      } else {
        still.hidden = true; video.hidden = false;
        video.poster = frame(c); video.preload = 'auto';
        video.src = `media/${c.f}.mp4`; video.muted = muted;
        userPaused = false;
        const p = video.play(); if (p) p.catch(() => {});
      }
      showOSD(c, idx);
    };
    if (withStatic && !reduce) {
      switching = true; screen.classList.add('is-switching'); hiss(420);
      cancelAnimationFrame(staticRAF); drawStatic();
      setTimeout(finish, 180);
      setTimeout(() => { screen.classList.remove('is-switching'); cancelAnimationFrame(staticRAF); switching = false; }, 460);
    } else finish();
    preloadNext();
  }
  function preloadNext() {
    const n = CH[(idx + 1) % CH.length], p = CH[(idx - 1 + CH.length) % CH.length];
    [n, p].forEach(c => { const im = new Image(); im.src = frame(c); });
  }
  const next = () => load(idx + 1), prev = () => load(idx - 1);

  /* ---------- power ---------- */
  function powerOn() {
    on = true; tvLed.classList.add('on');
    screen.classList.remove('is-off', 'is-powering-off'); void screen.offsetWidth; screen.classList.add('is-on');
    load(idx, false);
  }
  function powerOff() {
    on = false; tvLed.classList.remove('on'); video.pause();
    screen.classList.remove('is-on'); screen.classList.add('is-powering-off');
    setTimeout(() => { if (!on) { screen.classList.remove('is-powering-off'); screen.classList.add('is-off'); } }, 560);
  }

  /* ---------- sound ---------- */
  function setMuted(m) {
    muted = m; video.muted = m;
    muteBtn.classList.toggle('on', !m);
    unmuteChip.classList.toggle('hide', !m);
    showVol(m ? T('mute') : T('volBars'));
    if (!m) { try { ac().resume(); } catch (e) {} if (on && video.paused && !video.hidden && !userPaused) video.play().catch(() => {}); }
  }

  /* ---------- ambilight ---------- */
  const cc = document.createElement('canvas'); cc.width = cc.height = 6; const cx = cc.getContext('2d', {willReadFrequently: true});
  function sampleColor(src) {
    try {
      cx.drawImage(src, 0, 0, 6, 6);
      const d = cx.getImageData(0, 0, 6, 6).data; let r = 0, g = 0, b = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
      const n = d.length / 4; r /= n; g /= n; b /= n;
      const mx = Math.max(r, g, b, 1), k = Math.min(1.6, 190 / mx);
      const col = `${r * k | 0},${g * k | 0},${b * k | 0}`;
      document.documentElement.style.setProperty('--glow', col);
      document.documentElement.style.setProperty('--glow-soft', `rgba(${col},.55)`);
    } catch (e) {}
  }
  setInterval(() => { if (on && !video.hidden && !video.paused && video.readyState >= 2) sampleColor(video); }, 300);
  video.addEventListener('loadeddata', () => sampleColor(video));
  video.addEventListener('timeupdate', () => { if (video.duration) progress.style.width = (video.currentTime / video.duration * 100) + '%'; });
  video.addEventListener('ended', () => { if (on) next(); });
  still.addEventListener('load', () => sampleColor(still));

  /* ---------- guide ---------- */
  CH.forEach((c, i) => {
    const li = document.createElement('li');
    const spec = c.label === SPEC;
    li.innerHTML = `<button class="gitem" type="button" data-i="${i}">
      <span class="gitem__thumb"><img loading="lazy" decoding="async" src="${thumb(c)}" alt=""><span class="gitem__ch">${pad(i + 1)}</span></span>
      <span><span class="gitem__t"></span><span class="gitem__c"></span>${c.label ? `<span class="gitem__l ${spec ? '' : 'alt'}"></span>` : ''}</span></button>`;
    grid.appendChild(li);
  });
  function fillGuide() {
    CH.forEach((c, i) => {
      const li = grid.children[i];
      li.querySelector('.gitem__ch').textContent = (lang === 'ar' ? 'قناة' : 'CH') + ' ' + pad(i + 1);
      li.querySelector('.gitem__t').textContent = L(c, 't');
      li.querySelector('.gitem__c').textContent = `${L(c, 's')} · ${c.dur}`;
      if (c.label) li.querySelector('.gitem__l').textContent = L(c, 'label');
    });
  }
  fillGuide();
  let lastFocus;
  function openGuide() {
    lastFocus = document.activeElement;
    [...grid.querySelectorAll('.gitem__now')].forEach(n => n.remove());
    const cur = grid.children[idx]?.querySelector('.gitem__thumb');
    if (cur && on) cur.insertAdjacentHTML('beforeend', `<span class="gitem__now">${T('onNow')}</span>`);
    const d = new Date(); $('#guideClock').textContent = pad(d.getHours()) + ':' + pad(d.getMinutes());
    guide.hidden = false; requestAnimationFrame(() => guide.classList.add('open'));
    setTimeout(() => (grid.children[idx]?.firstElementChild || $('#guideClose')).focus({preventScroll: true}), 60);
    document.body.style.overflow = 'hidden';
  }
  function closeGuide() {
    guide.classList.remove('open'); document.body.style.overflow = '';
    setTimeout(() => { guide.hidden = true; }, 400);
    lastFocus?.focus?.({preventScroll: true});
  }
  grid.addEventListener('click', e => {
    const b = e.target.closest('.gitem'); if (!b) return;
    closeGuide(); const i = +b.dataset.i;
    if (!on) { idx = i; powerOn(); } else load(i);
    if (matchMedia('(max-width:979px)').matches) $('#tv').scrollIntoView({behavior: 'smooth', block: 'start'});
  });
  $('#guideClose').addEventListener('click', closeGuide);
  guide.addEventListener('click', e => { if (e.target === guide) closeGuide(); });

  /* ---------- remote actions ---------- */
  function flash() { remoteLed.classList.add('flash'); setTimeout(() => remoteLed.classList.remove('flash'), 120); click(); if (navigator.vibrate) try { navigator.vibrate(8); } catch (e) {} }
  const ACT = {
    power: () => on ? powerOff() : powerOn(),
    next: () => on ? next() : powerOn(),
    prev: () => on ? prev() : powerOn(),
    mute: () => setMuted(!muted),
    volup: () => muted ? setMuted(false) : showVol(T('volMax')),
    voldown: () => muted ? showVol(T('mute')) : setMuted(true),
    ok: () => {
      if (!on) return powerOn();
      if (video.hidden) return showOSD(CH[idx], idx);
      if (video.paused) { userPaused = false; video.play().catch(() => {}); showVol(T('play')); }
      else { userPaused = true; video.pause(); showVol(T('pause')); }
    },
    guide: () => guide.hidden ? openGuide() : closeGuide(),
    info: () => { if (on) showOSD(CH[idx], idx); np.scrollIntoView({behavior: 'smooth', block: 'center'}); }
  };
  function digit(n) {
    if (!on) powerOn();
    numBuf += n; clearTimeout(numTimer);
    osdNum.textContent = numBuf.padEnd(2, '-'); osdTitle.textContent = ''; osd.classList.add('show');
    const go = () => { const v = parseInt(numBuf, 10); numBuf = ''; if (v >= 1 && v <= CH.length) load(v - 1); else { osdNum.textContent = pad(idx + 1); osdTitle.textContent = T('noSignal') + v; setTimeout(() => showOSD(CH[idx], idx), 1200); } };
    if (numBuf.length >= 2 || parseInt(numBuf + '0', 10) > CH.length) go(); else numTimer = setTimeout(go, 1100);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act],[data-num]'); if (!b) return;
    flash();
    if (b.dataset.num) digit(b.dataset.num); else ACT[b.dataset.act]?.();
  });
  document.querySelectorAll('.app').forEach(a => a.addEventListener('pointerdown', flash));
  unmuteChip.addEventListener('click', () => setMuted(false));
  $('#picture').addEventListener('click', e => { if (e.target === unmuteChip) return; if (muted) setMuted(false); else ACT.ok(); });

  /* keyboard */
  const KEYMAP = {ArrowRight: 'next', ArrowUp: 'next', PageUp: 'next', ArrowLeft: 'prev', ArrowDown: 'prev', PageDown: 'prev', m: 'mute', M: 'mute', g: 'guide', G: 'guide', i: 'info', I: 'info', p: 'power', P: 'power', ' ': 'ok', Enter: 'ok'};
  const KEY2BTN = {next: '.dp--rt', prev: '.dp--lt', mute: '#muteBtn', guide: '[data-act=guide]', ok: '.dp-ok', power: '.rb--power', info: '[data-act=info]'};
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!guide.hidden) { if (e.key === 'Escape' || e.key === 'g' || e.key === 'G') { e.preventDefault(); closeGuide(); } return; }
    const t = e.target; if (t.closest && t.closest('a,input,textarea') ) return;
    if ((e.key === ' ' || e.key === 'Enter') && t.closest && t.closest('button')) return;
    if (/^[0-9]$/.test(e.key)) { press(document.querySelector(`[data-num="${e.key}"]`)); flash(); digit(e.key); return; }
    const a = KEYMAP[e.key]; if (!a) return;
    e.preventDefault(); press(document.querySelector(KEY2BTN[a])); flash(); ACT[a]();
  });
  function press(el) { if (!el) return; el.classList.add('pressed'); setTimeout(() => el.classList.remove('pressed'), 140); }

  /* swipe on screen (mobile) */
  let sx0 = null, sy0 = null;
  screen.addEventListener('touchstart', e => { sx0 = e.touches[0].clientX; sy0 = e.touches[0].clientY; }, {passive: true});
  screen.addEventListener('touchend', e => {
    if (sx0 == null) return; const dx = e.changedTouches[0].clientX - sx0, dy = e.changedTouches[0].clientY - sy0; sx0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && on) { flash(); dx < 0 ? next() : prev(); }
  }, {passive: true});

  /* pause when the screen leaves the viewport, resume when back */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => {
      if (!on || video.hidden) return;
      if (!en.isIntersecting) { if (!video.paused) { video.pause(); video.dataset.auto = '1'; } }
      else if (video.dataset.auto === '1' && !userPaused) { video.dataset.auto = ''; video.play().catch(() => {}); }
    }, {threshold: .25}).observe(screen);
    const pill = $('.pill');
    new IntersectionObserver(([en]) => pill.classList.toggle('show', !en.isIntersecting), {threshold: 0}).observe($('.remote'));
    const ro = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); } }), {threshold: .15});
    document.querySelectorAll('.make .card,.sec-title,.contact > *').forEach(el => { el.classList.add('reveal'); ro.observe(el); });
  }

  const topEl = document.querySelector('.top');
  const onScroll = () => topEl.classList.toggle('scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, {passive: true}); onScroll();

  /* ---------- language (EN / AR) ---------- */
  function setLang(l, save) {
    lang = l === 'ar' ? 'ar' : 'en';
    const html = document.documentElement;
    html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = T('title');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = T(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { const k = el.dataset.i18nAria; el.setAttribute('aria-label', lang === 'ar' ? (UI_AR[k] ?? UI_EN['aria:' + k]) : UI_EN['aria:' + k]); });
    document.querySelectorAll('.lang__btn').forEach(b => { const a = b.dataset.lang === lang; b.classList.toggle('on', a); b.setAttribute('aria-pressed', a); });
    updateInfo(CH[idx], idx); fillGuide();
    if (on) { osdNum.textContent = pad(idx + 1); osdTitle.textContent = L(CH[idx], 't'); lowerTag.textContent = L(CH[idx], 's'); lowerLabel.textContent = L(CH[idx], 'label'); if (!still.hidden) still.alt = L(CH[idx], 't'); }
    if (save) {
      try { localStorage.setItem('sl_lang', lang); } catch (e) {}
      try { const u = new URL(location.href); if (lang === 'ar') u.searchParams.set('lang', 'ar'); else u.searchParams.delete('lang'); history.replaceState(null, '', u); } catch (e) {}
    }
  }
  document.querySelectorAll('.lang__btn').forEach(b => b.addEventListener('click', () => { if (b.dataset.lang !== lang) setLang(b.dataset.lang, true); }));

  /* boot: first paint shows info, then CRT-on */
  setLang(lang, false);
  updateInfo(CH[0], 0);
  backdrop.style.backgroundImage = `url(${frame(CH[0])})`;
  ambient.style.backgroundImage = `url(${frame(CH[0])})`;
  setTimeout(powerOn, reduce ? 0 : 700);
})();
