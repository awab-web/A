document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  const loader = document.getElementById('loader');
  let loaderHidden = false;
  function hideLoader(){ if(loader && !loaderHidden){ loaderHidden=true; loader.classList.add('hide'); } }
  window.addEventListener('load', () => setTimeout(hideLoader, 400));
  setTimeout(hideLoader, 2500);
  const dotsBtn = document.getElementById('dotsBtn');
  const dotsPanel = document.getElementById('dotsPanel');
  const closeDots = document.getElementById('closeDots');
  const dotsOverlay = document.getElementById('dotsOverlay');
  function openDots(){
    if(!dotsPanel) return;
    dotsPanel.classList.remove('hidden'); dotsPanel.classList.add('open');
    if(dotsOverlay){ dotsOverlay.classList.remove('hidden'); dotsOverlay.classList.add('show'); }
    if(dotsBtn) dotsBtn.setAttribute('aria-expanded','true');
    document.body.classList.add('dots-open');
  }
  function closeDotsPanel(){
    if(!dotsPanel) return;
    dotsPanel.classList.remove('open');
    setTimeout(()=>{ if(!dotsPanel.classList.contains('open')) dotsPanel.classList.add('hidden'); },300);
    if(dotsOverlay){ dotsOverlay.classList.remove('show'); dotsOverlay.classList.add('hidden'); }
    if(dotsBtn) dotsBtn.setAttribute('aria-expanded','false');
    document.body.classList.remove('dots-open');
  }
  if(dotsBtn) dotsBtn.addEventListener('click', ()=>{ dotsPanel.classList.contains('open') ? closeDotsPanel() : openDots(); });
  if(closeDots) closeDots.addEventListener('click', closeDotsPanel);
  if(dotsOverlay) dotsOverlay.addEventListener('click', closeDotsPanel);
  if(dotsPanel) dotsPanel.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeDotsPanel));
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeDotsPanel(); });
  const topLinks = document.querySelectorAll('.topnav a');
  topLinks.forEach(a=>a.addEventListener('click', ()=>{
    topLinks.forEach(x=>x.classList.remove('active'));
    a.classList.add('active');
  }));
  const dict = {
    ar: {
      skipLink:"تجاوز القائمة والانتقال إلى المحتوى", loading:"جاري تحميل تجربة عالمية...", offer:"🔥 عرض الافتتاح: من 20$ فقط • نستقبل طلبات من مختلف الدول • أكد الدفع على واتساب قبل التحويل", orderNow:"اطلب الآن ←",
      home:"الرئيسية", work:"أعمالي", pricing:"الأسعار", calc:"الحاسبة", order:"طلب مشروع", services:"الخدمات", refundNav:"سياسة الاسترجاع", faq:"الأسئلة الشائعة", contactBtn:"اطلب موقعك",
      dotsTitle:"القائمة", settingsTitle:"⚙️ إعدادات الموقع", langLabel:"🌐 اللغة", themeLabel:"🌙 المظهر", themeDark:"ليلي", themeLight:"فاتح", themeAuto:"تلقائي", fontLabel:"🔤 حجم الخط", sizeSmall:"صغير", sizeMedium:"متوسط", sizeLarge:"كبير", colorLabel:"🎨 لون الموقع", settingsNote:"يتم حفظ اختياراتك تلقائياً في جهازك.", morePages:"📄 باقي الصفحات",
      aboutLink:"من أنا", privacy:"سياسة الخصوصية", terms:"شروط الاستخدام", mySites:"مواقعي الأخرى", report:"التبليغ عن مشكلة",
      badge:"موقعك هو وجه مشروعك", heroTitle:"إنشاء صفحات ويب متنوعة وعالمية",
      heroDesc:'أنا <b>أواب</b>، أصمم لك موقعاً سريعاً ومتنوعاً وعالمياً، من <b data-price="20">20$</b> فقط. موقع يشتغل على الجوال والكمبيوتر والتابلت، بكود خفيف، وألوان متناسقة، ويساعد عملاءك يتواصلون معك بسهولة، من أي دولة.',
      calcBtn:"🧮 احسب سعر موقعك ←", seeWork:"شاهد أعمالي", from:"تبدأ الأسعار", delivery:"التسليم حسب حجم المشروع", world:"نستقبل طلبات من مختلف الدول", pay:"دفعتان وفق الاتفاق", payTitle:"طرق دفع يمكن مناقشتها:", bank:"تحويل بنكي", payConfirm:"⚠️ أكد معي على واتساب أن طريقة الدفع متاحة فعلياً قبل أي تحويل.", review:"تصميم نظيف، سريع، وسهل الاستخدام - هذا ما أركز عليه في كل مشروع.", float1:"⚡ تحميل سريع - كود خفيف", float2:"📱 متجاوب مع كل الشاشات",
      altHero:"مثال بصري لتصميم موقع إلكتروني", altCafe:"صورة توضيحية لمقهى", altPersonal:"صورة توضيحية لمساحة عمل", altStore:"صورة توضيحية لمتجر ملابس",
      serve:"نستقبل طلبات لمختلف أنواع المشاريع", cat1:"🍽️ مطاعم", cat2:"🛒 متاجر", cat3:"💈 صالونات", cat4:"🎓 مدارس", cat5:"🏥 عيادات", cat6:"👤 أفراد", cat7:"🏢 شركات",
      servicesLabel:"خدماتي", servicesTitle:"ماذا أستطيع أن أصمم لك؟", servicesDesc:"خدمات تصميم تناسب احتياجات المشاريع المختلفة.",
      s1t:"موقع شركة", s1d:"يعرض خدماتك ويتيح لعملائك التواصل معك عبر واتساب.", s2t:"صفحة هبوط", s2d:"صفحة واحدة مركزة للتعريف بعرضك وتشجيع الزائر على التواصل.", s3t:"واجهة متجر إلكتروني", s3d:"عرض حتى 10 منتجات بصورها وأسعارها مع طلب عبر واتساب.", s4t:"موقع شخصي / CV", s4d:"اعرض مهاراتك وأعمالك ووسائل التواصل معك.", s5t:"موقع ثنائي اللغة - صفحة واحدة", s5d:"صفحة واحدة بالعربية والإنجليزية. إضافة اللغة الثانية تكلف +15$ وفق نطاق العمل.", s6t:"تحسين سرعة موقع", s6d:"مراجعة الصور والكود ومحاولة تحسين الأداء. النتيجة تعتمد على حالة الموقع الحالية.", popular:"الأكثر طلباً", orderThis:"اطلبها ←",
      workLabel:"معرض الأعمال", workTitle:"نماذج تجريبية من التصاميم", workDesc:"يمكنك فتح المعاينات المتاحة وتجربتها على الجوال والكمبيوتر.", all:"الكل", cafe:"مطاعم", personal:"شخصي", store:"متاجر", demoBadge:"نموذج تجريبي", livePreview:"معاينة حية",
      p1t:"موقع مقهى", p1d:"قائمة منتجات وزر تواصل أو حجز عبر واتساب.", p2t:"موقع شخصي", p2d:"سيرة ذاتية ومعرض أعمال وروابط تواصل.", p3t:"واجهة متجر", p3d:"عرض منتجات مع إمكانية طلبها عبر واتساب.", orderSame:"اطلب مثله", storeRequest:"اطلب معاينة مشابهة", disclaimer:"ملاحظة: هذه نماذج تجريبية لعرض أسلوب التصميم، وليست مشاريع عملاء حقيقيين.",
      pricingLabel:"أسعار واضحة", pricingTitle:"اختر الباقة المناسبة", pricingDesc:"يُدفع 50% مقدماً و50% وفق مراحل العمل والموافقة المحددة في الاتفاق المكتوب.",
      pack1:"أساسية - صفحة واحدة", pack1f1:"✓ صفحة واحدة - لغة واحدة", pack1f2:"✓ زر واتساب", pack1f3:"✓ موعد التسليم حسب حجم المشروع",
      pack2:"احترافية - موقع شركة", pack2f1:"✓ حتى 3 صفحات - لغة واحدة", pack2f2:"✓ روابط واتساب وبريد", pack2f3:"✓ تعديلان وفق الشروط", pack2f4:"✓ دعم لمدة 14 يوماً",
      payNotePrefix:"الدفعة الأولى", payNoteSuffix:"، والباقي وفق مراحل العمل المتفق عليها.",
      pack3:"واجهة متجر إلكتروني", pack3f1:"✓ عرض حتى 10 منتجات - لغة واحدة", pack3f2:"✓ استقبال الطلبات عبر واتساب", pack3f3:"✓ دعم لمدة شهر", orderPack:"اطلبها", orderPackNow:"اطلبها الآن",
      pricingNoteTitle:"💡 توضيح الأسعار الثنائية اللغة:", pricingNoteDesc1:"خدمة الصفحة الواحدة بلغتين سعرها", pricingNoteDesc2:". إضافة اللغة الثانية تكلف", pricingNoteDesc3:"، ويُؤكد السعر النهائي كتابةً قبل البدء.",
      calcLabel:"🧮 حاسبة الأسعار", calcTitle:"احسب السعر التقديري", calcDesc:"اختر الخيارات لمعرفة تقدير أولي. السعر النهائي يُحدد بعد مراجعة تفاصيل طلبك.",
      calcType:"نوع الموقع", calcPersonal:"موقع شخصي - 25$", calcLanding:"صفحة هبوط - 30$", calcCompany:"موقع شركة - 50$", calcStore:"متجر - 80$", calcBilingual:"موقع ثنائي اللغة (صفحة واحدة) - 65$", calcSpeedService:"تحسين سرعة موقع موجود - 20$",
      calcPages:"عدد الصفحات", calcP1:"صفحة واحدة", calcP2:"2-3 صفحات +10$", calcP3:"4-6 صفحات +25$",
      calcLang:"اللغات", calcL1:"لغة واحدة", calcL2:"عربي + English +15$",
      calcDeliverySpeedLabel:"سرعة التسليم", calcS1:"عادي - حسب حجم المشروع", calcS2:"مستعجل حسب الاتفاق +15$", calcTotalLabel:"السعر التقديري:", calcOrder:"اطلب بهذا السعر ←",
      orderLabel:"📝 طلب تصميم موقع", orderTitle:"أرسل تفاصيل مشروعك", orderDesc:"املأ النموذج، ثم أرسل ملخص الطلب عبر واتساب أو البريد. لا يتم حفظ الطلب على خادم.",
      orderName:"اسمك / اسم المشروع *", orderCountry:"الدولة", orderType:"نوع الموقع *", oType1:"موقع شركة - 50$", oType2:"صفحة هبوط - 30$", oType3:"متجر - 80$", oType4:"موقع شخصي - 25$", oType5:"موقع ثنائي اللغة (صفحة واحدة) - 65$", oType6:"تحسين سرعة موقع - 20$",
      orderPages:"عدد الصفحات", oPages1:"صفحة واحدة", oPages2:"2-3 صفحات", oPages3:"4-6 صفحات",
      orderLangs:"اللغات المطلوبة", oLangs1:"العربية فقط", oLangs2:"الإنجليزية فقط", oLangs3:"عربي + English (+15$)",
      orderBudget:"ميزانيتك", oBudget1:"20$ - 30$", oBudget2:"30$ - 50$", oBudget3:"50$ - 80$", oBudget4:"80$ فأكثر",
      orderDate:"موعد التسليم المطلوب", orderDateNote:"يُحدد الموعد النهائي بعد الاتفاق على تفاصيل المشروع.", orderColor:"الألوان المفضلة", orderDetails:"تفاصيل المشروع *",
      phName:"مثال: مطعمي أو متجري", phCountry:"مثال: اليمن أو السعودية", phColor:"مثال: أخضر وأبيض", phDetails:"اشرح فكرة مشروعك...", phMsg:"اشرح فكرة مشروعك...",
      fileTitle:"📎 ملفاتك وصورك:", fileDesc:"الموقع ثابت ولا يرفع الملفات إلى خادم. بعد إرسال الطلب، أرسل الصور والملفات مباشرة عبر واتساب.", fileBtn:"إرسال الملفات عبر واتساب ←",
      summaryTitle:"📋 ملخص طلبك:", sendWA:"إرسال عبر واتساب", copyOrder:"نسخ الطلب", sendEmail:"إرسال عبر البريد", formNote:"زر البريد يفتح تطبيق البريد في جهازك، ولا يرسل تلقائياً من خادم.",
      expectLabel:"ماذا تتوقع مني؟", expectTitle:"اتفاق واضح وتواصل مباشر", expect1t:"سعر واضح قبل البدء", expect1d:"أرسل لك السعر ونطاق العمل والموعد كتابةً قبل الدفع.", expect2t:"مراجعة التصميم قبل إكمال الدفع", expect2d:"تُدفع 50% مقدماً، وتُراجع مرحلة التصميم وفق الشروط المتفق عليها.", expect3t:"تواصل عبر واتساب", expect3d:"المتابعة حالياً عبر واتساب. لا توجد حالياً حسابات عملاء أو لوحة إدارة.", expectNote:"لا أعرض آراء عملاء غير حقيقية. يمكن إضافة تقييمات حقيقية لاحقاً بعد الحصول على موافقة أصحابها.",
      aboutLabel:"من أنا؟", aboutTitle:"أواب — تصميم ويب يركز على البساطة", aboutHi:"مرحباً، أنا أواب وليد الصالحي",
      aboutDesc:"أركز في تصميم المواقع على <b>السرعة</b> و<b>وضوح المحتوى</b> و<b>سهولة التواصل</b>، مع مراعاة عرض الموقع على مختلف الشاشات.",
      aboutP2:"✓ العربية والإنجليزية حسب نطاق المشروع", aboutP3:"✓ دعم بعد التسليم وفق الاتفاق", aboutP4:"✓ استقبال طلبات من دول مختلفة",
      payMethodsLabel:"💳 طرق الدفع", payMethodsTitle:"طرق الدفع المتاحة تُؤكد قبل التحويل", payMethodsDesc:"الدفعة الأولى 50%، والدفعة الثانية وفق مرحلة العمل المحددة في الاتفاق.",
      payBinanceDesc:"يمكن مناقشة الدفع عبر USDT أو Binance Pay بعد التأكد من إمكانية الاستلام وتفاصيل الشبكة والحساب.", payMost:"بعد التأكيد", payBinanceBtn:"استفسر عن الدفع ←", payWUDesc:"يمكن بحث خيار التحويل عبر ويسترن يونيون، حسب توفر الخدمة في بلد المرسل والمستلم.", payTrusted:"يتطلب التأكيد", payMGDesc:"يمكن بحث خيار موني جرام بعد التأكد من توفر الخدمة وإمكانية استلام الحوالة.", payBankTitle:"تحويل بنكي", payBankDesc:"تُحدد إمكانية التحويل والبنك والبيانات بعد الاتفاق عبر واتساب.", payBankNote:"بعد التأكيد", payWarning:"⚠️ لا ترسل أي مبلغ قبل التواصل عبر واتساب والتأكد من توفر وسيلة الدفع. لا تشارك كلمة مرورك أو رموز التحقق مع أي شخص.",
      refundLabel:"🔄 سياسة الاسترجاع", refundTitle:"شروط استرجاع الدفعة الأولى", refundDesc:"راجع الشروط واتفق عليها كتابةً قبل الدفع.",
      refund1Badge:"✅ الحالة 1: قبل بدء العمل", refund1t:"استرجاع 100% من الدفعة الأولى", refund1d:"إذا دفعت ولم أبدأ تنفيذ المشروع أو إرسال التصميم الأول، يحق لك طلب استرجاع كامل الدفعة الأولى.", refund1exPrefix:"مثال: دفعت", refund1exSuffix:"، يكون مبلغ الاسترجاع 25$.",
      refund2Badge:"⚠️ الحالة 2: بعد إرسال التصميم الأول", refund2t:"استرجاع 50% من الدفعة الأولى", refund2d:"إذا أرسلت التصميم الأول، واستُنفد التعديلان المجانيان، ثم قررت إيقاف المشروع، يكون الاسترجاع 50% من الدفعة الأولى.", refund2exPrefix:"مثال: دفعت", refund2exSuffix:"، يكون مبلغ الاسترجاع 12.5$.",
      refund3Badge:"❌ الحالة 3: بعد الموافقة وبدء التنفيذ النهائي", refund3t:"لا يُسترد مقابل العمل المنجز", refund3d:"بعد موافقتك الكتابية على التصميم وبدء تنفيذ المرحلة النهائية، لا يُسترد المبلغ المقابل للعمل المنجز.", refund3ex:"هذا الشرط لا يلغي حقك إذا لم أنفذ ما اتفقنا عليه.",
      refundRulesTitle:"📋 قواعد طلب الاسترجاع:", refundRule1:"1. أرسل طلب الاسترجاع عبر واتساب خلال 7 أيام من تاريخ دفع الدفعة الأولى، مع ذكر اسم المشروع.", refundRule2:"2. يتم الاسترجاع إلى وسيلة الدفع الأصلية متى أمكن، خلال 3 إلى 7 أيام عمل بعد تأكيد المبلغ.", refundRule3:"3. لا تُخصم رسوم إلا إذا كانت رسوم تحويل فعلية غير قابلة للاسترداد.", refundRule4:"4. لا يُسترد مقابل العمل الذي نُفذ وسُلّم ووافقت عليه كتابةً.", refundRule5:"5. إذا تجاوز التأخير موعد التسليم المتفق عليه بأكثر من 7 أيام دون عذر مقبول، يحق لك طلب استرجاع كامل الدفعة الأولى.", refundAsk:"استفسر عن الاسترجاع عبر واتساب ←",
      faqLabel:"الأسئلة الشائعة", faqTitle:"إجابات قبل طلب الخدمة",
      faq1q:"هل تستقبل طلبات من دول أخرى؟", faq1a:"نعم، يمكن إرسال الطلبات من دول مختلفة، لكن وسيلة الدفع والاستلام تُؤكد قبل الاتفاق النهائي.",
      faq2q:"كيف أدفع من دولة ثانية؟", faq2a:"يمكن مناقشة Binance Pay أو USDT أو ويسترن يونيون أو موني جرام أو التحويل البنكي، حسب توفرها. لا تحوّل قبل التأكيد عبر واتساب.",
      faq3q:"كيف أدفع عبر باينانس؟", faq3a:"تواصل معي أولاً عبر واتساب لتأكيد طريقة الاستلام والبيانات الصحيحة.",
      faq4q:"هل سيظهر الموقع في جوجل؟", faq4a:"يمكن إعداد أساسيات SEO مثل عنوان الصفحة والوصف والبنية المناسبة. الظهور والترتيب غير مضمونين.",
      faq5q:"كم يستغرق تنفيذ الموقع؟", faq5a:"المدة تقديرية وتعتمد على حجم المشروع وسرعة توفير المحتوى. يُحدد موعد التسليم كتابةً قبل بدء العمل.",
      faq6q:"ما الفرق بين الموقع الثنائي اللغة والباقات؟", faq6a:"خدمة 65$ هي صفحة واحدة بلغتين. أما الباقات فهي بلغة واحدة، وإضافة لغة ثانية تكلف +15$.",
      faq7q:"ما سياسة الاسترجاع؟", faq7a:"قبل البدء 100%، وبعد التصميم الأول 50%، وبعد الموافقة لا يُسترد مقابل العمل المنجز.",
      faq8q:"كيف أرسل الملفات والصور؟", faq8a:"الموقع ثابت ولا يستقبل ملفات على خادم. أرسل الصور والملفات عبر واتساب بعد التواصل.",
      faq9q:"هل توجد حسابات عملاء ولوحة إدارة؟", faq9a:"لا تتوفر حالياً حسابات عملاء أو لوحة إدارة. هذه الوظائف تحتاج إلى خادم وقاعدة بيانات.",
      faq10q:"كيف يعمل زر البريد؟", faq10a:"يفتح تطبيق البريد في جهازك برسالة مجهزة، ولا يرسل الرسالة تلقائياً من الموقع.",
      aiLabel:"🤖 مساعد الأسئلة", aiTitle:"لديك سؤال؟ اختر من الأسئلة", aiQ1:"كم السعر؟", aiQ2:"كم يستغرق؟", aiQ3:"كيف أدفع؟", aiQ4:"كيف أدفع عبر باينانس؟", aiQ5:"ما سياسة الاسترجاع؟", aiHint:"اختر سؤالاً لعرض الإجابة.", aiNote:"هذا المساعد يعرض إجابات جاهزة للأسئلة الشائعة، وليس خدمة ذكاء اصطناعي مباشرة.",
      contactLabel:"ابدأ الآن", contactTitle:"تواصل لمناقشة مشروعك", contactDesc:"أرسل تفاصيلك وسأراجع الطلب وأرد عليك عند التمكن.", contactDirect:"تواصل معي مباشرة", contactWA:"📱 واتساب", contactMail:"📧 البريد", contactWorld:"🌍 استقبال الطلبات", worldAll:"من دول مختلفة", contactPay:"💳 طرق الدفع", contactPayMethods:"Binance Pay / USDT • Western Union • MoneyGram • تحويل بنكي (بعد التأكيد)", contactBinance:"🟡 باينانس", contactBinanceNote:"اطلب تفاصيل الدفع عبر واتساب بعد التأكيد",
      contactName:"اسمك / اسم المشروع *", contactEmail:"بريدك (اختياري)", contactService:"ما الخدمة التي تريدها؟", cOpt1:"موقع شركة - 50$", cOpt2:"صفحة هبوط - 30$", cOpt3:"متجر - 80$", cOpt4:"موقع شخصي - 25$", cOpt5:"موقع ثنائي اللغة (صفحة واحدة) - 65$", cOpt6:"تحسين سرعة موقع - 20$", contactMsg:"اشرح مشروعك",
      footerDesc:"نحو حضور رقمي واضح لمشروعك.", fromPrice:"الأسعار تبدأ من",
      metaDesc:"إنشاء صفحات ويب متنوعة وعالمية: موقع شركة 50$، صفحة هبوط 30$، متجر 80$، موقع شخصي 25$، موقع ثنائي اللغة صفحة واحدة 65$، تحسين سرعة موقع 20$.",
      ogDesc:"أصمم لك موقعاً سريعاً ومتنوعاً وعالمياً، يشتغل على كل الأجهزة، بأسعار واضحة تبدأ من 20$.", ogTitle:"إنشاء صفحات ويب متنوعة وعالمية - أواب", ariaWA:"التواصل عبر واتساب"
    },
    en: {
      skipLink:"Skip menu and go to content", loading:"Loading a global experience...", offer:"🔥 Opening offer: from only $20 • Requests from different countries • Confirm payment on WhatsApp before any transfer", orderNow:"Order now →",
      home:"Home", work:"My Work", pricing:"Pricing", calc:"Calculator", order:"Order Project", services:"Services", refundNav:"Refund Policy", faq:"FAQ", contactBtn:"Order Your Website",
      dotsTitle:"Menu", settingsTitle:"⚙️ Site Settings", langLabel:"🌐 Language", themeLabel:"🌙 Theme", themeDark:"Dark", themeLight:"Light", themeAuto:"Auto", fontLabel:"🔤 Font Size", sizeSmall:"Small", sizeMedium:"Medium", sizeLarge:"Large", colorLabel:"🎨 Site Color", settingsNote:"Your choices are saved automatically on your device.", morePages:"📄 More Pages",
      aboutLink:"About Me", privacy:"Privacy Policy", terms:"Terms of Use", mySites:"My Other Websites", report:"Report a Problem",
      badge:"Your website is the face of your project", heroTitle:"Creating Diverse and Global Web Pages",
      heroDesc:'I\'m <b>Awab</b>, I design a fast, diverse and global website for you, from only <b data-price="20">$20</b>. A website that works on mobile, desktop and tablet, with lightweight code, consistent colors, and helps your clients contact you easily, from any country.',
      calcBtn:"🧮 Calculate your website price →", seeWork:"See my work", from:"Prices start", delivery:"Delivery by project size", world:"Requests from different countries", pay:"Two payments per agreement", payTitle:"Payment methods to discuss:", bank:"Bank transfer", payConfirm:"⚠️ Confirm with me on WhatsApp that the payment method is actually available before any transfer.", review:"Clean, fast, easy-to-use design - this is what I focus on in every project.", float1:"⚡ Fast loading - lightweight code", float2:"📱 Responsive on all screens",
      altHero:"Visual example of a website design", altCafe:"Illustrative image of a cafe", altPersonal:"Illustrative image of a workspace", altStore:"Illustrative image of a clothing store",
      serve:"We accept requests for different project types", cat1:"🍽️ Restaurants", cat2:"🛒 Stores", cat3:"💈 Salons", cat4:"🎓 Schools", cat5:"🏥 Clinics", cat6:"👤 Individuals", cat7:"🏢 Companies",
      servicesLabel:"My Services", servicesTitle:"What can I design for you?", servicesDesc:"Design services for different project needs.",
      s1t:"Company Website", s1d:"Shows your services and lets clients contact you via WhatsApp.", s2t:"Landing Page", s2d:"One focused page to present your offer and encourage visitors to contact you.", s3t:"Online Store Front", s3d:"Show up to 10 products with images and prices, with WhatsApp ordering.", s4t:"Personal Website / CV", s4d:"Show your skills, work and contact links.", s5t:"Bilingual Website - One Page", s5d:"One page in Arabic and English. Adding a second language costs +$15 per scope.", s6t:"Website Speed Improvement", s6d:"Review images and code and try to improve performance. Result depends on current site condition.", popular:"Most Requested", orderThis:"Order it →",
      workLabel:"Portfolio", workTitle:"Demo Design Samples", workDesc:"You can open the available previews and try them on mobile and desktop.", all:"All", cafe:"Restaurants", personal:"Personal", store:"Stores", demoBadge:"Demo Sample", livePreview:"Live Preview",
      p1t:"Cafe Website", p1d:"Product menu and WhatsApp contact or booking button.", p2t:"Personal Website", p2d:"CV, portfolio and contact links.", p3t:"Store Front", p3d:"Product display with WhatsApp ordering.", orderSame:"Order like this", storeRequest:"Request a similar preview", disclaimer:"Note: These are demo samples to show design style, not real client projects.",
      pricingLabel:"Clear Pricing", pricingTitle:"Choose the Right Package", pricingDesc:"50% upfront and 50% per agreed work stages and written agreement.",
      pack1:"Basic - One Page", pack1f1:"✓ One page - one language", pack1f2:"✓ WhatsApp button", pack1f3:"✓ Delivery date by project size",
      pack2:"Professional - Company Website", pack2f1:"✓ Up to 3 pages - one language", pack2f2:"✓ WhatsApp + email links", pack2f3:"✓ 2 revisions per terms", pack2f4:"✓ 14 days support",
      payNotePrefix:"First payment", payNoteSuffix:", rest per agreed work stages.",
      pack3:"Online Store Front", pack3f1:"✓ Up to 10 products - one language", pack3f2:"✓ Orders via WhatsApp", pack3f3:"✓ 1 month support", orderPack:"Order it", orderPackNow:"Order it now",
      pricingNoteTitle:"💡 Bilingual Pricing Note:", pricingNoteDesc1:"One page in two languages costs", pricingNoteDesc2:". Adding a second language costs", pricingNoteDesc3:", final price confirmed in writing before start.",
      calcLabel:"🧮 Price Calculator", calcTitle:"Calculate Estimated Price", calcDesc:"Choose options for an initial estimate. Final price after reviewing your request details.",
      calcType:"Website Type", calcPersonal:"Personal website - $25", calcLanding:"Landing page - $30", calcCompany:"Company website - $50", calcStore:"Store - $80", calcBilingual:"Bilingual website (one page) - $65", calcSpeedService:"Improve existing site speed - $20",
      calcPages:"Pages", calcP1:"One page", calcP2:"2-3 pages +$10", calcP3:"4-6 pages +$25",
      calcLang:"Languages", calcL1:"One language", calcL2:"Arabic + English +$15",
      calcDeliverySpeedLabel:"Delivery Speed", calcS1:"Normal - by project size", calcS2:"Urgent per agreement +$15", calcTotalLabel:"Estimated Price:", calcOrder:"Order at this price →",
      orderLabel:"📝 Website Design Order", orderTitle:"Send Your Project Details", orderDesc:"Fill the form, then send the order summary via WhatsApp or email. No order is saved on a server.",
      orderName:"Your Name / Project Name *", orderCountry:"Country", orderType:"Website Type *", oType1:"Company website - $50", oType2:"Landing page - $30", oType3:"Store - $80", oType4:"Personal website - $25", oType5:"Bilingual website (one page) - $65", oType6:"Improve site speed - $20",
      orderPages:"Pages", oPages1:"One page", oPages2:"2-3 pages", oPages3:"4-6 pages",
      orderLangs:"Required Languages", oLangs1:"Arabic only", oLangs2:"English only", oLangs3:"Arabic + English (+$15)",
      orderBudget:"Your Budget", oBudget1:"$20 - $30", oBudget2:"$30 - $50", oBudget3:"$50 - $80", oBudget4:"$80 or more",
      orderDate:"Required Delivery Date", orderDateNote:"Final date is set after agreement on project details.", orderColor:"Preferred Colors", orderDetails:"Project Details *",
      phName:"Example: My restaurant or my store", phCountry:"Example: Yemen or Saudi Arabia", phColor:"Example: Green and white", phDetails:"Describe your project...", phMsg:"Describe your project...",
      fileTitle:"📎 Your files & images:", fileDesc:"Current site is static and does not upload files to a server. After sending the order, send images and files directly via WhatsApp.", fileBtn:"Send files via WhatsApp →",
      summaryTitle:"📋 Your Order Summary:", sendWA:"Send via WhatsApp", copyOrder:"Copy Order", sendEmail:"Send via Email", formNote:"Email button opens your device mail app, it does not send automatically from a server.",
      expectLabel:"What to Expect?", expectTitle:"Clear Agreement & Direct Communication", expect1t:"Clear Price Before Start", expect1d:"I send you price, scope and date in writing before payment.", expect2t:"Review Design Before Final Payment", expect2d:"50% upfront, and you review the design stage per agreed terms.", expect3t:"Contact via WhatsApp", expect3d:"Follow-up is via WhatsApp. No client accounts or admin panel yet.", expectNote:"I do not show fake client reviews. Real reviews can be added later after owner approval.",
      aboutLabel:"About Me", aboutTitle:"Awab — Web Design Focused on Simplicity", aboutHi:"Hello, I'm Awab Waleed Al-Salihy",
      aboutDesc:"I focus on <b>speed</b>, <b>content clarity</b> and <b>easy contact</b> in website design, with good display on different screens.",
      aboutP2:"✓ Arabic & English per project scope", aboutP3:"✓ Support after delivery per agreement", aboutP4:"✓ Requests from different countries",
      payMethodsLabel:"💳 Payment Methods", payMethodsTitle:"Payment Methods Must Be Confirmed Before Transfer", payMethodsDesc:"First payment 50%, second payment per agreed work stage.",
      payBinanceDesc:"We can discuss USDT or Binance Pay after confirming receipt possibility, network and account details.", payMost:"After Confirmation", payBinanceBtn:"Ask about payment →", payWUDesc:"Western Union option can be discussed, depending on service availability in sender and receiver country.", payTrusted:"Requires Confirmation", payMGDesc:"MoneyGram option can be discussed after confirming service availability and receipt possibility.", payBankTitle:"Bank Transfer", payBankDesc:"Transfer possibility, bank and details are set after agreement on WhatsApp.", payBankNote:"After Confirmation", payWarning:"⚠️ Do not send any amount before contacting on WhatsApp and confirming payment method availability. Never share your password or verification codes.",
      refundLabel:"🔄 Refund Policy", refundTitle:"First Payment Refund Terms", refundDesc:"Review terms and agree in writing before payment.",
      refund1Badge:"✅ Case 1: Before Work Starts", refund1t:"100% Refund of First Payment", refund1d:"If you paid and I have not started project work or sent the first design, you can request a full refund of the first payment.", refund1exPrefix:"Example: You paid", refund1exSuffix:", refund is $25.",
      refund2Badge:"⚠️ Case 2: After First Design Sent", refund2t:"50% Refund of First Payment", refund2d:"If I sent the first design, and the two free agreed revisions were used, then you decide to stop the project, refund is 50% of the first payment.", refund2exPrefix:"Example: You paid", refund2exSuffix:", refund is $12.5.",
      refund3Badge:"❌ Case 3: After Approval and Final Work Started", refund3t:"No Refund for Completed Work", refund3d:"After your written approval of the design and start of final stage, the amount for completed work is not refunded.", refund3ex:"This does not cancel your right if I did not deliver what we agreed.",
      refundRulesTitle:"📋 Refund Request Rules:", refundRule1:"1. Send refund request via WhatsApp within 7 days of first payment date, with project name.", refundRule2:"2. Refund goes to original payment method when possible, within 3 to 7 working days after confirming amount.", refundRule3:"3. No fees are deducted except actual non-refundable transfer fees.", refundRule4:"4. No refund for work delivered and approved in writing.", refundRule5:"5. If delay exceeds agreed delivery date by more than 7 days without acceptable excuse, you can request full refund of first payment.", refundAsk:"Ask about refund via WhatsApp →",
      faqLabel:"FAQ", faqTitle:"Answers Before Ordering",
      faq1q:"Do you accept requests from other countries?", faq1a:"Yes, requests can be sent from different countries, but payment and receipt method must be confirmed before final agreement.",
      faq2q:"How do I pay from another country?", faq2a:"We can discuss Binance Pay, USDT, Western Union, MoneyGram or bank transfer, per availability. Do not transfer before WhatsApp confirmation.",
      faq3q:"How do I pay via Binance?", faq3a:"Contact me first on WhatsApp to confirm receipt method and correct details.",
      faq4q:"Will the website appear on Google?", faq4a:"Basic SEO like page title, description and proper structure can be set. Appearance and ranking are not guaranteed.",
      faq5q:"How long does a website take?", faq5a:"Duration is estimated and depends on project size and speed of providing content. Delivery date is set in writing before work starts.",
      faq6q:"What is the difference between bilingual site and packages?", faq6a:"$65 service is one page in two languages. Packages are in one language, adding a second language costs +$15.",
      faq7q:"What is the refund policy?", faq7a:"Before start 100%, after first design 50%, after approval no refund for completed work.",
      faq8q:"How do I send files and images?", faq8a:"Site is static and does not receive files on a server. Send images and files via WhatsApp after contact.",
      faq9q:"Are there client accounts and admin panel?", faq9a:"No client accounts or admin panel yet. These need a server, database and extra development.",
      faq10q:"How does the email button work?", faq10a:"It opens your device mail app with a prepared message, and does not send automatically from the site.",
      aiLabel:"🤖 Questions Assistant", aiTitle:"Have a Question? Choose from Questions", aiQ1:"How much?", aiQ2:"How long?", aiQ3:"How do I pay?", aiQ4:"How to pay via Binance?", aiQ5:"What is refund policy?", aiHint:"Choose a question to show the answer.", aiNote:"This assistant shows ready answers for common questions, not live AI service.",
      contactLabel:"Start Now", contactTitle:"Contact to Discuss Your Project", contactDesc:"Send your details and I will review the request and reply when possible.", contactDirect:"Contact Me Directly", contactWA:"📱 WhatsApp", contactMail:"📧 Email", contactWorld:"🌍 Requests", worldAll:"From different countries", contactPay:"💳 Payment", contactPayMethods:"Binance Pay / USDT • Western Union • MoneyGram • Bank transfer (after confirmation)", contactBinance:"🟡 Binance", contactBinanceNote:"Ask for payment details via WhatsApp after confirmation",
      contactName:"Your Name / Project Name *", contactEmail:"Your Email (optional)", contactService:"What service do you want?", cOpt1:"Company website - $50", cOpt2:"Landing page - $30", cOpt3:"Store - $80", cOpt4:"Personal website - $25", cOpt5:"Bilingual website (one page) - $65", cOpt6:"Improve site speed - $20", contactMsg:"Describe your project",
      footerDesc:"Toward a clear digital presence for your project.", fromPrice:"Prices start from",
      metaDesc:"Creating diverse and global web pages: Company $50, Landing $30, Store $80, Personal $25, Bilingual one page $65, Speed improvement $20.",
      ogDesc:"I design a fast, diverse and global website for you, working on all devices, with clear prices from $20.", ogTitle:"Creating Diverse and Global Web Pages - Awab", ariaWA:"Contact via WhatsApp"
    },
    fr: {
      skipLink:"Passer le menu et aller au contenu", loading:"Chargement d'une expérience mondiale...", offer:"🔥 Offre d'ouverture : à partir de 20$ seulement • Demandes de différents pays • Confirmez le paiement sur WhatsApp avant tout transfert", orderNow:"Commander →",
      home:"Accueil", work:"Mes Travaux", pricing:"Tarifs", calc:"Calculatrice", order:"Commander un Projet", services:"Services", refundNav:"Politique de Remboursement", faq:"FAQ", contactBtn:"Commandez Votre Site",
      dotsTitle:"Menu", settingsTitle:"⚙️ Paramètres du Site", langLabel:"🌐 Langue", themeLabel:"🌙 Thème", themeDark:"Nuit", themeLight:"Clair", themeAuto:"Auto", fontLabel:"🔤 Taille de Police", sizeSmall:"Petit", sizeMedium:"Moyen", sizeLarge:"Grand", colorLabel:"🎨 Couleur du Site", settingsNote:"Vos choix sont enregistrés automatiquement sur votre appareil.", morePages:"📄 Autres Pages",
      aboutLink:"À Propos", privacy:"Politique de Confidentialité", terms:"Conditions d'Utilisation", mySites:"Mes Autres Sites", report:"Signaler un Problème",
      badge:"Votre site est le visage de votre projet", heroTitle:"Création de Pages Web Diverses et Mondiales",
      heroDesc:"Je suis <b>Awab</b>, je crée pour vous un site rapide, divers et mondial, à partir de <b data-price=\"20\">20$</b> seulement. Un site qui fonctionne sur mobile, ordinateur et tablette, avec un code léger, des couleurs harmonieuses, et aide vos clients à vous contacter facilement, depuis n'importe quel pays.",
      calcBtn:"🧮 Calculez le prix de votre site →", seeWork:"Voir mes travaux", from:"Prix à partir de", delivery:"Livraison selon la taille du projet", world:"Demandes de différents pays", pay:"Deux paiements selon l'accord", payTitle:"Modes de paiement à discuter :", bank:"Virement bancaire", payConfirm:"⚠️ Confirmez avec moi sur WhatsApp que le mode de paiement est réellement disponible avant tout transfert.", review:"Design propre, rapide et facile à utiliser - c'est ce sur quoi je me concentre dans chaque projet.", float1:"⚡ Chargement rapide - code léger", float2:"📱 Adapté à tous les écrans",
      altHero:"Exemple visuel d'un design de site web", altCafe:"Image illustrative d'un café", altPersonal:"Image illustrative d'un espace de travail", altStore:"Image illustrative d'un magasin de vêtements",
      serve:"Nous acceptons des demandes pour différents types de projets", cat1:"🍽️ Restaurants", cat2:"🛒 Magasins", cat3:"💈 Salons", cat4:"🎓 Écoles", cat5:"🏥 Cliniques", cat6:"👤 Particuliers", cat7:"🏢 Entreprises",
      servicesLabel:"Mes Services", servicesTitle:"Que puis-je créer pour vous ?", servicesDesc:"Services de conception adaptés aux différents besoins des projets.",
      s1t:"Site d'Entreprise", s1d:"Présente vos services et permet à vos clients de vous contacter via WhatsApp.", s2t:"Page de Destination", s2d:"Une page ciblée pour présenter votre offre et encourager le visiteur à vous contacter.", s3t:"Vitrine de Boutique en Ligne", s3d:"Présentez jusqu'à 10 produits avec images et prix, avec commande via WhatsApp.", s4t:"Site Personnel / CV", s4d:"Présentez vos compétences, vos travaux et vos liens de contact.", s5t:"Site Bilingue - Une Page", s5d:"Une page en arabe et en anglais. L'ajout d'une deuxième langue coûte +15$ selon le périmètre.", s6t:"Amélioration de Vitesse", s6d:"Examen des images et du code et tentative d'amélioration des performances. Le résultat dépend de l'état actuel du site.", popular:"Le Plus Demandé", orderThis:"Commander →",
      workLabel:"Portfolio", workTitle:"Exemples de Designs Démo", workDesc:"Vous pouvez ouvrir les aperçus disponibles et les essayer sur mobile et ordinateur.", all:"Tous", cafe:"Restaurants", personal:"Personnel", store:"Magasins", demoBadge:"Exemple Démo", livePreview:"Aperçu en Direct",
      p1t:"Site de Café", p1d:"Menu de produits et bouton de contact ou réservation via WhatsApp.", p2t:"Site Personnel", p2d:"CV, portfolio et liens de contact.", p3t:"Vitrine de Magasin", p3d:"Affichage de produits avec commande via WhatsApp.", orderSame:"Commander comme ça", storeRequest:"Demander un aperçu similaire", disclaimer:"Remarque : Ce sont des exemples démo pour montrer le style de conception, pas de vrais projets clients.",
      pricingLabel:"Tarifs Clairs", pricingTitle:"Choisissez le Forfait Adapté", pricingDesc:"50% à l'avance et 50% selon les étapes de travail convenues et l'accord écrit.",
      pack1:"Basique - Une Page", pack1f1:"✓ Une page - une langue", pack1f2:"✓ Bouton WhatsApp", pack1f3:"✓ Date de livraison selon la taille du projet",
      pack2:"Professionnel - Site d'Entreprise", pack2f1:"✓ Jusqu'à 3 pages - une langue", pack2f2:"✓ Liens WhatsApp + email", pack2f3:"✓ 2 révisions selon les conditions", pack2f4:"✓ 14 jours de support",
      payNotePrefix:"Premier paiement", payNoteSuffix:", le reste selon les étapes convenues.",
      pack3:"Vitrine de Boutique en Ligne", pack3f1:"✓ Jusqu'à 10 produits - une langue", pack3f2:"✓ Commandes via WhatsApp", pack3f3:"✓ 1 mois de support", orderPack:"Commander", orderPackNow:"Commander Maintenant",
      pricingNoteTitle:"💡 Note sur les Tarifs Bilingues :", pricingNoteDesc1:"Le service d'une page en deux langues coûte", pricingNoteDesc2:". L'ajout d'une deuxième langue coûte", pricingNoteDesc3:", le prix final est confirmé par écrit avant le début.",
      calcLabel:"🧮 Calculatrice de Prix", calcTitle:"Calculez le Prix Estimé", calcDesc:"Choisissez les options pour une estimation initiale. Le prix final est fixé après examen des détails de votre demande.",
      calcType:"Type de Site", calcPersonal:"Site personnel - 25$", calcLanding:"Page de destination - 30$", calcCompany:"Site d'entreprise - 50$", calcStore:"Magasin - 80$", calcBilingual:"Site bilingue (une page) - 65$", calcSpeedService:"Améliorer la vitesse d'un site existant - 20$",
      calcPages:"Pages", calcP1:"Une page", calcP2:"2-3 pages +10$", calcP3:"4-6 pages +25$",
      calcLang:"Langues", calcL1:"Une langue", calcL2:"Arabe + Anglais +15$",
      calcDeliverySpeedLabel:"Vitesse de Livraison", calcS1:"Normal - selon la taille du projet", calcS2:"Urgent selon l'accord +15$", calcTotalLabel:"Prix Estimé :", calcOrder:"Commander à ce prix →",
      orderLabel:"📝 Commande de Création de Site", orderTitle:"Envoyez les Détails de Votre Projet", orderDesc:"Remplissez le formulaire, puis envoyez le résumé de la commande via WhatsApp ou email. Aucune commande n'est enregistrée sur un serveur.",
      orderName:"Votre Nom / Nom du Projet *", orderCountry:"Pays", orderType:"Type de Site *", oType1:"Site d'entreprise - 50$", oType2:"Page de destination - 30$", oType3:"Magasin - 80$", oType4:"Site personnel - 25$", oType5:"Site bilingue (une page) - 65$", oType6:"Améliorer la vitesse du site - 20$",
      orderPages:"Pages", oPages1:"Une page", oPages2:"2-3 pages", oPages3:"4-6 pages",
      orderLangs:"Langues Demandées", oLangs1:"Arabe seulement", oLangs2:"Anglais seulement", oLangs3:"Arabe + Anglais (+15$)",
      orderBudget:"Votre Budget", oBudget1:"20$ - 30$", oBudget2:"30$ - 50$", oBudget3:"50$ - 80$", oBudget4:"80$ ou plus",
      orderDate:"Date de Livraison Demandée", orderDateNote:"La date finale est fixée après accord sur les détails du projet.", orderColor:"Couleurs Préférées", orderDetails:"Détails du Projet *",
      phName:"Exemple : Mon restaurant ou ma boutique", phCountry:"Exemple : Yémen ou Arabie Saoudite", phColor:"Exemple : Vert et blanc", phDetails:"Décrivez votre projet...", phMsg:"Décrivez votre projet...",
      fileTitle:"📎 Vos fichiers & images :", fileDesc:"Le site actuel est statique et ne télécharge pas de fichiers vers un serveur. Après l'envoi de la commande, envoyez les images et fichiers directement via WhatsApp.", fileBtn:"Envoyer les fichiers via WhatsApp →",
      summaryTitle:"📋 Résumé de Votre Commande :", sendWA:"Envoyer via WhatsApp", copyOrder:"Copier la Commande", sendEmail:"Envoyer par Email", formNote:"Le bouton email ouvre l'application mail de votre appareil, il n'envoie pas automatiquement depuis un serveur.",
      expectLabel:"Que Attendre ?", expectTitle:"Accord Clair & Communication Directe", expect1t:"Prix Clair Avant le Début", expect1d:"Je vous envoie le prix, le périmètre et la date par écrit avant le paiement.", expect2t:"Révision du Design Avant le Paiement Final", expect2d:"50% à l'avance, et vous révisez l'étape de conception selon les conditions convenues.", expect3t:"Contact via WhatsApp", expect3d:"Le suivi se fait via WhatsApp. Pas de comptes clients ni de panneau d'administration pour le moment.", expectNote:"Je ne montre pas de faux avis clients. De vrais avis peuvent être ajoutés plus tard après approbation.",
      aboutLabel:"À Propos", aboutTitle:"Awab — Conception Web Axée sur la Simplicité", aboutHi:"Bonjour, je suis Awab Waleed Al-Salihy",
      aboutDesc:"Je me concentre sur la <b>vitesse</b>, la <b>clarté du contenu</b> et la <b>facilité de contact</b> dans la conception de sites web, avec un bon affichage sur différents écrans.",
      aboutP2:"✓ Arabe & Anglais selon le périmètre du projet", aboutP3:"✓ Support après livraison selon l'accord", aboutP4:"✓ Demandes de différents pays",
      payMethodsLabel:"💳 Modes de Paiement", payMethodsTitle:"Les Modes de Paiement Doivent Être Confirmés Avant le Transfert", payMethodsDesc:"Premier paiement 50%, deuxième paiement selon l'étape de travail convenue.",
      payBinanceDesc:"Nous pouvons discuter USDT ou Binance Pay après confirmation de la possibilité de réception, du réseau et des détails du compte.", payMost:"Après Confirmation", payBinanceBtn:"Demander le paiement →", payWUDesc:"L'option Western Union peut être discutée, selon la disponibilité du service dans le pays de l'expéditeur et du destinataire.", payTrusted:"Nécessite Confirmation", payMGDesc:"L'option MoneyGram peut être discutée après confirmation de la disponibilité du service et de la possibilité de réception.", payBankTitle:"Virement Bancaire", payBankDesc:"La possibilité de transfert, la banque et les détails sont fixés après accord sur WhatsApp.", payBankNote:"Après Confirmation", payWarning:"⚠️ N'envoyez aucun montant avant de contacter sur WhatsApp et de confirmer la disponibilité du mode de paiement. Ne partagez jamais votre mot de passe ou vos codes de vérification.",
      refundLabel:"🔄 Politique de Remboursement", refundTitle:"Conditions de Remboursement du Premier Paiement", refundDesc:"Examinez les conditions et acceptez par écrit avant le paiement.",
      refund1Badge:"✅ Cas 1 : Avant le Début du Travail", refund1t:"Remboursement 100% du Premier Paiement", refund1d:"Si vous avez payé et que je n'ai pas commencé le travail du projet ni envoyé le premier design, vous pouvez demander un remboursement complet du premier paiement.", refund1exPrefix:"Exemple : Vous avez payé", refund1exSuffix:", le remboursement est de 25$.",
      refund2Badge:"⚠️ Cas 2 : Après l'Envoi du Premier Design", refund2t:"Remboursement 50% du Premier Paiement", refund2d:"Si j'ai envoyé le premier design, et que les deux révisions gratuites convenues ont été utilisées, puis vous décidez d'arrêter le projet, le remboursement est de 50% du premier paiement.", refund2exPrefix:"Exemple : Vous avez payé", refund2exSuffix:", le remboursement est de 12.5$.",
      refund3Badge:"❌ Cas 3 : Après Approbation et Début du Travail Final", refund3t:"Aucun Remboursement pour le Travail Terminé", refund3d:"Après votre approbation écrite du design et le début de l'étape finale, le montant du travail terminé n'est pas remboursé.", refund3ex:"Cela n'annule pas votre droit si je n'ai pas livré ce que nous avons convenu.",
      refundRulesTitle:"📋 Règles de Demande de Remboursement :", refundRule1:"1. Envoyez la demande de remboursement via WhatsApp dans les 7 jours suivant la date du premier paiement, avec le nom du projet.", refundRule2:"2. Le remboursement va au mode de paiement d'origine lorsque possible, dans les 3 à 7 jours ouvrables après confirmation du montant.", refundRule3:"3. Aucun frais n'est déduit sauf les frais de transfert réels non remboursables.", refundRule4:"4. Aucun remboursement pour le travail livré et approuvé par écrit.", refundRule5:"5. Si le retard dépasse la date de livraison convenue de plus de 7 jours sans excuse acceptable, vous pouvez demander un remboursement complet du premier paiement.", refundAsk:"Demander le remboursement via WhatsApp →",
      faqLabel:"FAQ", faqTitle:"Réponses Avant de Commander",
      faq1q:"Acceptez-vous des demandes d'autres pays ?", faq1a:"Oui, les demandes peuvent être envoyées depuis différents pays, mais le mode de paiement et de réception doit être confirmé avant l'accord final.",
      faq2q:"Comment payer depuis un autre pays ?", faq2a:"Nous pouvons discuter Binance Pay, USDT, Western Union, MoneyGram ou virement bancaire, selon la disponibilité. Ne transférez pas avant confirmation WhatsApp.",
      faq3q:"Comment payer via Binance ?", faq3a:"Contactez-moi d'abord sur WhatsApp pour confirmer la méthode de réception et les bonnes coordonnées.",
      faq4q:"Le site apparaîtra-t-il sur Google ?", faq4a:"Les bases du SEO comme le titre de la page, la description et la structure appropriée peuvent être définies. L'apparition et le classement ne sont pas garantis.",
      faq5q:"Combien de temps prend un site ?", faq5a:"La durée est estimée et dépend de la taille du projet et de la rapidité de fourniture du contenu. La date de livraison est fixée par écrit avant le début du travail.",
      faq6q:"Quelle est la différence entre le site bilingue et les forfaits ?", faq6a:"Le service 65$ est une page en deux langues. Les forfaits sont en une langue, l'ajout d'une deuxième langue coûte +15$.",
      faq7q:"Quelle est la politique de remboursement ?", faq7a:"Avant le début 100%, après le premier design 50%, après approbation aucun remboursement pour le travail terminé.",
      faq8q:"Comment envoyer les fichiers et images ?", faq8a:"Le site est statique et ne reçoit pas de fichiers sur un serveur. Envoyez les images et fichiers via WhatsApp après contact.",
      faq9q:"Y a-t-il des comptes clients et un panneau d'administration ?", faq9a:"Pas de comptes clients ni de panneau d'administration pour le moment. Ceux-ci nécessitent un serveur, une base de données et un développement supplémentaire.",
      faq10q:"Comment fonctionne le bouton email ?", faq10a:"Il ouvre l'application mail de votre appareil avec un message préparé, et n'envoie pas automatiquement depuis le site.",
      aiLabel:"🤖 Assistant de Questions", aiTitle:"Vous Avez une Question ? Choisissez parmi les Questions", aiQ1:"Combien ça coûte ?", aiQ2:"Combien de temps ?", aiQ3:"Comment payer ?", aiQ4:"Comment payer via Binance ?", aiQ5:"Quelle est la politique de remboursement ?", aiHint:"Choisissez une question pour afficher la réponse.", aiNote:"Cet assistant affiche des réponses prêtes pour les questions courantes, pas un service d'IA en direct.",
      contactLabel:"Commencez Maintenant", contactTitle:"Contactez pour Discuter de Votre Projet", contactDesc:"Envoyez vos détails et j'examinerai la demande et vous répondrai quand possible.", contactDirect:"Contactez-moi Directement", contactWA:"📱 WhatsApp", contactMail:"📧 Email", contactWorld:"🌍 Demandes", worldAll:"De différents pays", contactPay:"💳 Paiement", contactPayMethods:"Binance Pay / USDT • Western Union • MoneyGram • Virement bancaire (après confirmation)", contactBinance:"🟡 Binance", contactBinanceNote:"Demandez les détails de paiement via WhatsApp après confirmation",
      contactName:"Votre Nom / Nom du Projet *", contactEmail:"Votre Email (optionnel)", contactService:"Quel service voulez-vous ?", cOpt1:"Site d'entreprise - 50$", cOpt2:"Page de destination - 30$", cOpt3:"Magasin - 80$", cOpt4:"Site personnel - 25$", cOpt5:"Site bilingue (une page) - 65$", cOpt6:"Améliorer la vitesse du site - 20$", contactMsg:"Décrivez votre projet",
      footerDesc:"Vers une présence numérique claire pour votre projet.", fromPrice:"Prix à partir de",
      metaDesc:"Création de pages web diverses et mondiales : Entreprise 50$, Destination 30$, Magasin 80$, Personnel 25$, Bilingue une page 65$, Amélioration de vitesse 20$.",
      ogDesc:"Je crée pour vous un site rapide, divers et mondial, fonctionnant sur tous les appareils, avec des prix clairs à partir de 20$.", ogTitle:"Création de Pages Web Diverses et Mondiales - Awab", ariaWA:"Contacter via WhatsApp"
    }
  };
  const boldKeys = new Set(['heroDesc','aboutDesc']);
  let currentLang = 'ar', lastAiQ = null;
  function getSavedLang(){
    try{
      const u = new URLSearchParams(window.location.search).get('lang');
      if(u==='en'||u==='ar'||u==='fr') return u;
      return localStorage.getItem('awab_lang') || 'ar';
    }catch(e){ return 'ar'; }
  }
  function formatPrice(n, lang){
    const v = String(n);
    return (lang==='ar') ? v+'$' : '$'+v;
  }
  function formatPriceEl(el, lang){
    const n = el.getAttribute('data-price');
    if(n===null) return;
    const plus = (el.dataset.plus==='1' || el.textContent.trim().startsWith('+')) ? '+' : '';
    if(el.textContent.trim().startsWith('+')) el.dataset.plus='1';
    if(plus){
      el.textContent = (lang==='ar') ? '+'+n+'$' : '+$'+n;
    } else {
      el.textContent = formatPrice(n, lang);
    }
  }
  function applyLang(lang){
    currentLang = lang;
    const t = dict[lang] || dict.ar;
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const k = el.getAttribute('data-i18n');
      if(!t[k]) return;
      if(boldKeys.has(k)) el.innerHTML = t[k];
      else el.textContent = t[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
      const k = el.getAttribute('data-i18n-placeholder');
      if(t[k]) el.setAttribute('placeholder', t[k]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el=>{
      const k = el.getAttribute('data-i18n-alt');
      if(t[k]) el.setAttribute('alt', t[k]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el=>{
      const k = el.getAttribute('data-i18n-aria');
      if(t[k]) el.setAttribute('aria-label', t[k]);
    });
    document.querySelectorAll('[data-price]').forEach(el=>formatPriceEl(el, lang));
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang==='ar') ? 'rtl' : 'ltr';
    document.title = (lang==='en') ? 'Awab | Creating Diverse and Global Web Pages - from $20' : (lang==='fr') ? 'Awab | Création de Pages Web Diverses et Mondiales - dès 20$' : 'أواب | إنشاء صفحات ويب متنوعة وعالمية - من 20$';
    const md = document.querySelector('meta[name="description"]'); if(md && t.metaDesc) md.setAttribute('content', t.metaDesc);
    const ogd = document.querySelector('meta[property="og:description"]'); if(ogd && t.ogDesc) ogd.setAttribute('content', t.ogDesc);
    const twd = document.querySelector('meta[name="twitter:description"]'); if(twd && t.ogDesc) twd.setAttribute('content', t.ogDesc);
    const ogt = document.querySelector('meta[property="og:title"]'); if(ogt && t.ogTitle) ogt.setAttribute('content', t.ogTitle);
    const ogL = document.querySelector('meta[property="og:locale"]'); if(ogL) ogL.setAttribute('content', lang==='en' ? 'en_US' : lang==='fr' ? 'fr_FR' : 'ar_AR');
    const twt = document.querySelector('meta[name="twitter:title"]'); if(twt) twt.setAttribute('content', t.ogTitle || '');
    try{ localStorage.setItem('awab_lang', lang); }catch(e){}
    document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active', b.getAttribute('data-lang')===lang));
    document.querySelectorAll('.wa-link').forEach(a=>{
      let txt = a.getAttribute('data-wa-ar');
      if(lang==='en') txt = a.getAttribute('data-wa-en') || txt;
      if(lang==='fr') txt = a.getAttribute('data-wa-fr') || a.getAttribute('data-wa-en') || txt;
      if(txt) a.href = 'https://wa.me/967783530295?text=' + encodeURIComponent(txt);
    });
    updateSummary(); updateCalc();
    if(lastAiQ) showAiAnswer(lastAiQ);
    else { const ans = document.getElementById('aiAnswer'); if(ans) ans.textContent = t.aiHint; }
  }
  function applySetting(type, value){
    try{ localStorage.setItem('awab_'+type, value); }catch(e){}
    document.body.setAttribute('data-'+type, value);
    document.documentElement.setAttribute('data-'+type, value);
    document.querySelectorAll('[data-'+type+']').forEach(b=>{
      if(b.hasAttribute('data-lang')) return;
      b.classList.toggle('active', b.getAttribute('data-'+type)===value);
    });
    if(type==='color') document.querySelectorAll('.color-btn').forEach(b=>b.classList.toggle('active', b.getAttribute('data-color')===value));
  }
  function loadSettings(){
    let theme = 'dark', size = 'medium', color = 'green';
    try{ theme = localStorage.getItem('awab_theme') || 'dark'; size = localStorage.getItem('awab_size') || 'medium'; color = localStorage.getItem('awab_color') || 'green'; }catch(e){}
    document.body.setAttribute('data-theme', theme);
    document.body.setAttribute('data-size', size);
    document.body.setAttribute('data-color', color);
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-size', size);
    document.documentElement.setAttribute('data-color', color);
    document.querySelectorAll('[data-theme]').forEach(b=>b.classList.toggle('active', b.getAttribute('data-theme')===theme));
    document.querySelectorAll('[data-size]').forEach(b=>b.classList.toggle('active', b.getAttribute('data-size')===size));
    document.querySelectorAll('.color-btn').forEach(b=>b.classList.toggle('active', b.getAttribute('data-color')===color));
  }
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click', ()=>{
    applyLang(b.getAttribute('data-lang'));
    try{ const u = new URL(window.location.href); u.searchParams.set('lang', b.getAttribute('data-lang')); window.history.replaceState({}, '', u); }catch(e){}
  }));
  document.querySelectorAll('[data-theme]').forEach(b=>b.addEventListener('click', ()=>applySetting('theme', b.getAttribute('data-theme'))));
  document.querySelectorAll('[data-size]').forEach(b=>b.addEventListener('click', ()=>applySetting('size', b.getAttribute('data-size'))));
  document.querySelectorAll('.color-btn').forEach(b=>b.addEventListener('click', ()=>applySetting('color', b.getAttribute('data-color'))));
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projects = document.querySelectorAll('.project');
  filterBtns.forEach(btn=>btn.addEventListener('click', ()=>{
    filterBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.getAttribute('data-filter');
    projects.forEach(p=>{ p.style.display = (f==='all' || p.getAttribute('data-cat')===f) ? '' : 'none'; });
  }));
  const calcType = document.getElementById('calcType');
  const calcPages = document.getElementById('calcPages');
  const calcLang = document.getElementById('calcLang');
  const calcSpeed = document.getElementById('calcSpeed');
  const calcTotal = document.getElementById('calcTotal');
  function updateCalc(){
    if(!calcTotal) return;
    const t = calcType ? parseFloat(calcType.value||0) : 0;
    const p = calcPages ? parseFloat(calcPages.value||0) : 0;
    const l = calcLang ? parseFloat(calcLang.value||0) : 0;
    const s = calcSpeed ? parseFloat(calcSpeed.value||0) : 0;
    let langAdd = l;
    if(calcType && calcType.value==='65') langAdd = 0;
    const total = t + p + langAdd + s;
    calcTotal.textContent = currentLang==='ar' ? total+'$' : '$'+total;
  }
  [calcType, calcPages, calcLang, calcSpeed].forEach(el=>{ if(el) el.addEventListener('change', updateCalc); });
  const oName = document.getElementById('oName');
  const oCountry = document.getElementById('oCountry');
  const oType = document.getElementById('oType');
  const oPages = document.getElementById('oPages');
  const oLangs = document.getElementById('oLangs');
  const oBudget = document.getElementById('oBudget');
  const oDate = document.getElementById('oDate');
  const oColor = document.getElementById('oColor');
  const oMessage = document.getElementById('oMessage');
  const summaryText = document.getElementById('summaryText');
  const summaryPrice = document.getElementById('summaryPrice');
  if(oDate){ try{ oDate.min = new Date().toISOString().split('T')[0]; }catch(e){} }
  function updateSummary(){
    if(!summaryText) return;
    const name = oName ? oName.value.trim() : '';
    const typeText = oType ? oType.options[oType.selectedIndex]?.text : '';
    const base = oType ? parseFloat(oType.value||0) : 0;
    let extra = oLangs ? parseFloat(oLangs.value||0) : 0;
    if(base===65) extra = 0;
    const total = base + extra;
    const isAr = currentLang==='ar';
    if(!name && !oMessage?.value.trim()){
      summaryText.textContent = isAr ? 'سيظهر ملخص الطلب هنا بعد تعبئة النموذج.' : currentLang==='fr' ? 'Le résumé de la commande apparaîtra ici après avoir rempli le formulaire.' : 'Order summary will appear here after filling the form.';
      if(summaryPrice) summaryPrice.textContent = '—';
      return;
    }
    const label = isAr ? 'المشروع: ' : currentLang==='fr' ? 'Projet : ' : 'Project: ';
    summaryText.textContent = label + (name || '—') + ' | ' + typeText + (oCountry?.value ? ' | '+oCountry.value : '') + (oPages?.value ? ' | '+oPages.value : '') + (oLangs?.value ? ' | '+(oLangs.options[oLangs.selectedIndex]?.text || '') : '');
    if(summaryPrice){
      const est = isAr ? 'السعر التقديري: ' : currentLang==='fr' ? 'Prix estimé : ' : 'Estimated: ';
      summaryPrice.textContent = est + (isAr ? total+'$' : '$'+total);
    }
  }
  [oName, oCountry, oType, oPages, oLangs, oBudget, oDate, oColor, oMessage].forEach(el=>{ if(el){ el.addEventListener('input', updateSummary); el.addEventListener('change', updateSummary); } });
  function copyText(text, statusEl, okMsg, failMsg){
    const done = ()=>{ if(statusEl) statusEl.textContent = okMsg; };
    const fail = ()=>{ if(statusEl) statusEl.textContent = failMsg; };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done).catch(fail);
    } else {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      try{ document.execCommand('copy'); done(); }catch(e){ fail(); }
      ta.remove();
    }
  }
  const orderForm = document.getElementById('orderForm');
  const orderEmailBtn = document.getElementById('orderEmailBtn');
  const orderStatus = document.getElementById('orderStatus');
  const copyOrderBtn = document.getElementById('copyOrderBtn');
  function buildOrderText(){
    const isAr = currentLang==='ar'; const isFr = currentLang==='fr';
    const L = [];
    L.push(isAr ? 'طلب تصميم موقع جديد - Awab Web' : isFr ? 'Nouvelle Commande de Site Web - Awab Web' : 'New Website Order - Awab Web');
    L.push('-------------------------');
    L.push((isAr ? 'الاسم / المشروع: ' : isFr ? 'Nom / Projet : ' : 'Name/Project: ') + (oName?.value || '—'));
    L.push((isAr ? 'الدولة: ' : isFr ? 'Pays : ' : 'Country: ') + (oCountry?.value || '—'));
    L.push((isAr ? 'النوع: ' : isFr ? 'Type : ' : 'Type: ') + (oType?.options[oType.selectedIndex]?.text || '—'));
    L.push((isAr ? 'الصفحات: ' : isFr ? 'Pages : ' : 'Pages: ') + (oPages?.value || '—'));
    L.push((isAr ? 'اللغات: ' : isFr ? 'Langues : ' : 'Languages: ') + (oLangs?.options[oLangs.selectedIndex]?.text || '—'));
    L.push((isAr ? 'الميزانية: ' : isFr ? 'Budget : ' : 'Budget: ') + (oBudget?.value || '—'));
    L.push((isAr ? 'الموعد: ' : isFr ? 'Date : ' : 'Date: ') + (oDate?.value || '—'));
    L.push((isAr ? 'الألوان: ' : isFr ? 'Couleurs : ' : 'Colors: ') + (oColor?.value || '—'));
    L.push((isAr ? 'التفاصيل: ' : isFr ? 'Détails : ' : 'Details: ') + (oMessage?.value || '—'));
    if(summaryPrice) L.push(summaryPrice.textContent);
    return L.join('\n');
  }
  if(orderForm) orderForm.addEventListener('submit', e=>{
    e.preventDefault();
    if(!oName?.value.trim() || !oMessage?.value.trim()){
      if(orderStatus) orderStatus.textContent = currentLang==='ar' ? 'فضلاً عبّي الاسم وتفاصيل المشروع.' : currentLang==='fr' ? 'Veuillez remplir le nom et les détails du projet.' : 'Please fill name and project details.';
      return;
    }
    window.open('https://wa.me/967783530295?text=' + encodeURIComponent(buildOrderText()), '_blank');
    if(orderStatus) orderStatus.textContent = currentLang==='ar' ? 'تم فتح واتساب. أرسل الرسالة لإكمال طلبك.' : currentLang==='fr' ? 'WhatsApp ouvert. Envoyez le message pour terminer votre commande.' : 'WhatsApp opened. Send the message to complete your order.';
  });
  if(copyOrderBtn) copyOrderBtn.addEventListener('click', ()=>copyText(buildOrderText(), orderStatus, currentLang==='ar' ? 'تم نسخ الطلب.' : currentLang==='fr' ? 'Commande copiée.' : 'Order copied.', currentLang==='ar' ? 'فشل النسخ.' : 'Échec de la copie.'));
  if(orderEmailBtn) orderEmailBtn.addEventListener('click', ()=>{
    const subject = encodeURIComponent(currentLang==='ar' ? 'طلب تصميم موقع - Awab Web' : currentLang==='fr' ? 'Commande de site web - Awab Web' : 'Website Order - Awab Web');
    window.location.href = 'mailto:awapwaleedalsalihy@gmail.com?subject=' + subject + '&body=' + encodeURIComponent(buildOrderText());
  });
  const contactForm = document.getElementById('contactForm');
  const emailBtn = document.getElementById('emailBtn');
  const contactStatus = document.getElementById('contactStatus');
  const copyContactBtn = document.getElementById('copyContactBtn');
  function buildContactText(){
    const name = document.getElementById('name')?.value || '—';
    const email = document.getElementById('email')?.value || '—';
    const service = document.getElementById('service')?.options[document.getElementById('service')?.selectedIndex]?.text || '—';
    const message = document.getElementById('message')?.value || '—';
    const isAr = currentLang==='ar'; const isFr = currentLang==='fr';
    return (isAr ? 'تواصل جديد - Awab Web\n' : isFr ? 'Nouveau Contact - Awab Web\n' : 'New Contact - Awab Web\n') + (isAr ? 'الاسم: ' : isFr ? 'Nom : ' : 'Name: ') + name + '\n' + (isAr ? 'البريد: ' : isFr ? 'Email : ' : 'Email: ') + email + '\n' + (isAr ? 'الخدمة: ' : isFr ? 'Service : ' : 'Service: ') + service + '\n' + (isAr ? 'الرسالة: ' : isFr ? 'Message : ' : 'Message: ') + message;
  }
  if(contactForm) contactForm.addEventListener('submit', e=>{
    e.preventDefault();
    const name = document.getElementById('name')?.value.trim();
    const message = document.getElementById('message')?.value.trim();
    if(!name || !message){ if(contactStatus) contactStatus.textContent = currentLang==='ar' ? 'فضلاً عبّي الاسم والرسالة.' : currentLang==='fr' ? 'Veuillez remplir le nom et le message.' : 'Please fill name and message.'; return; }
    window.open('https://wa.me/967783530295?text=' + encodeURIComponent(buildContactText()), '_blank');
    if(contactStatus) contactStatus.textContent = currentLang==='ar' ? 'تم فتح واتساب.' : currentLang==='fr' ? 'WhatsApp ouvert.' : 'WhatsApp opened.';
  });
  if(copyContactBtn) copyContactBtn.addEventListener('click', ()=>copyText(buildContactText(), contactStatus, currentLang==='ar' ? 'تم نسخ الرسالة.' : currentLang==='fr' ? 'Message copié.' : 'Message copied.', currentLang==='ar' ? 'فشل النسخ.' : 'Échec de la copie.'));
  if(emailBtn) emailBtn.addEventListener('click', ()=>{
    const subject = encodeURIComponent(currentLang==='ar' ? 'تواصل - Awab Web' : currentLang==='fr' ? 'Contact - Awab Web' : 'Contact - Awab Web');
    window.location.href = 'mailto:awapwaleedalsalihy@gmail.com?subject=' + subject + '&body=' + encodeURIComponent(buildContactText());
  });
  const aiAnswers = {
    ar:{ price:"الأسعار: موقع شخصي 25$، صفحة هبوط 30$، موقع شركة 50$، متجر 80$، ثنائي اللغة صفحة واحدة 65$، تحسين سرعة 20$. السعر النهائي يُؤكد كتابةً قبل البدء.", time:"المدة تقديرية وتعتمد على حجم المشروع. يُحدد موعد التسليم كتابةً قبل بدء العمل.", pay:"يمكن مناقشة Binance Pay / USDT أو ويسترن يونيون أو موني جرام أو تحويل بنكي. لا تحوّل قبل التأكيد عبر واتساب.", binance:"تواصل معي أولاً عبر واتساب لتأكيد طريقة الاستلام والبيانات الصحيحة. لا ترسل أموالاً قبل التأكد مباشرة.", refund:"قبل البدء: 100% من الدفعة الأولى. بعد التصميم الأول واستنفاد التعديلين: 50%. بعد الموافقة: لا يُسترد مقابل العمل المنجز." },
    en:{ price:"Prices: Personal $25, Landing $30, Company $50, Store $80, Bilingual one page $65, Speed improvement $20. Final price confirmed in writing before start.", time:"Duration is estimated and depends on project size. Delivery date is set in writing before work starts.", pay:"We can discuss Binance Pay / USDT, Western Union, MoneyGram or bank transfer. Do not transfer before WhatsApp confirmation.", binance:"Contact me first on WhatsApp to confirm receipt method and correct details. Do not send money before direct confirmation.", refund:"Before start: 100% of first payment. After first design and used revisions: 50%. After approval: no refund for completed work." },
    fr:{ price:"Tarifs : Personnel 25$, Destination 30$, Entreprise 50$, Magasin 80$, Bilingue une page 65$, Amélioration de vitesse 20$. Le prix final est confirmé par écrit avant le début.", time:"La durée est estimée et dépend de la taille du projet. La date de livraison est fixée par écrit avant le début du travail.", pay:"Nous pouvons discuter Binance Pay / USDT, Western Union, MoneyGram ou virement bancaire. Ne transférez pas avant confirmation WhatsApp.", binance:"Contactez-moi d'abord sur WhatsApp pour confirmer la méthode de réception et les bonnes coordonnées. N'envoyez pas d'argent avant confirmation directe.", refund:"Avant le début : 100% du premier paiement. Après le premier design et révisions utilisées : 50%. Après approbation : aucun remboursement pour le travail terminé." }
  };
  const aiBtns = document.querySelectorAll('.ai-q');
  const aiAnswer = document.getElementById('aiAnswer');
  function showAiAnswer(q){ lastAiQ = q; if(aiAnswer && aiAnswers[currentLang] && aiAnswers[currentLang][q]) aiAnswer.textContent = aiAnswers[currentLang][q]; }
  aiBtns.forEach(btn=>btn.addEventListener('click', ()=>{ aiBtns.forEach(b=>b.classList.remove('active')); btn.classList.add('active'); showAiAnswer(btn.getAttribute('data-q')); }));
  loadSettings();
  currentLang = getSavedLang();
  applyLang(currentLang);
  updateCalc();
  updateSummary();
});