export type Language = 'ar' | 'fr';

export type PageRoute = 'home' | 'specialties' | 'appointment' | 'contact';

export type SpecialtyId =
  | 'general'
  | 'pediatrics'
  | 'orthopedics'
  | 'dental'
  | 'surgery';

export interface SpecialtyItem {
  id: SpecialtyId;
  image: string;
  altAr: string;
  altFr: string;
  icon: string;
  arTitle: string;
  frTitle: string;
  homeDescAr: string;
  homeDescFr: string;
  detailDescAr: string;
  detailDescFr: string;
}

export const CLINIC_LOGO =
  '/assets/aistudio/476837653_122096273678767817_2098259308541866664_n_96263191.jpg';

export const CLINIC_IMAGES = {
  heroReception: '/src/assets/images/hero_clinic_reception_1797115974082.jpg',
  aboutLounge: CLINIC_LOGO,
};

export const CLINIC_CONTACT = {
  phoneDisplay: '0550 09 34 02',
  phoneHref: 'tel:0550093402',
  addressFull: '126 Avenue Kritli Mokhtar, Montpensier, Blida, Algeria',
  addressShort: '126 Avenue Kritli Mokhtar, Montpensier, Blida',
  mapsUrl: 'https://maps.google.com/?q=126+Avenue+Kritli+Mokhtar,+Blida,+Algeria',
  facebookUrl:
    'https://www.facebook.com/p/Clinique-NIEMA-%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9-%D9%86%D8%B9%D9%85%D8%A9-61573037458023/',
  instagramUrl: 'https://www.instagram.com/clinique_niema_blida/',
};

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'general',
    image: '/src/assets/images/specialty_general_medicine_1797115973611.jpg',
    altAr: 'الطب العام — Médecine générale',
    altFr: 'Médecine générale — الطب العام',
    icon: 'stethoscope',
    arTitle: 'الطب العام',
    frTitle: 'Médecine générale',
    homeDescAr: 'فحوصات طبية أولية، متابعة صحية عامة، وتوجيه نحو التخصصات المناسبة.',
    homeDescFr: 'Consultations de premier recours, suivi de santé général et orientation médicale.',
    detailDescAr:
      'استشارات طبية عامة للكشف الأولي، المتابعة الصحية اليومية، وتوجيه المرضى نحو التخصصات الطبية المناسبة عند الحاجة.',
    detailDescFr:
      "Consultations de médecine générale pour le bilan initial, le suivi de santé courant et l'orientation médicale adaptée.",
  },
  {
    id: 'pediatrics',
    image: '/src/assets/images/specialty_pediatrics_1797115974182.jpg',
    altAr: 'طب الأطفال — Pédiatrie',
    altFr: 'Pédiatrie — طب الأطفال',
    icon: 'child_care',
    arTitle: 'طب الأطفال',
    frTitle: 'Pédiatrie',
    homeDescAr: 'رعاية ومتابعة صحة الرضع والأطفال في بيئة هادئة ومطمئنة.',
    homeDescFr: 'Suivi et accompagnement de la santé des nourrissons et des enfants dans un cadre rassurant.',
    detailDescAr:
      'متابعة صحة الرضع والأطفال، الفحوصات الدورية للنمو، ومرافقة الأولياء في الرعاية الصحية اليومية لأطفالهم.',
    detailDescFr:
      'Suivi de la santé des nourrissons et des enfants, bilans de croissance réguliers et accompagnement des parents.',
  },
  {
    id: 'orthopedics',
    image: '/src/assets/images/specialty_orthopedics_1797115974328.jpg',
    altAr: 'جراحة العظام — Orthopédie',
    altFr: 'Orthopédie — جراحة العظام',
    icon: 'orthopedics',
    arTitle: 'جراحة العظام',
    frTitle: 'Orthopédie',
    homeDescAr: 'استشارات ومتابعة مشكلات العظام والمفاصل والجهاز الحركي.',
    homeDescFr: "Consultations et suivi des troubles des os, des articulations et de l'appareil locomoteur.",
    detailDescAr:
      'استشارات طبية متعلقة بصحة العظام والمفاصل والعضلات، وتقييم الإصابات الحركية ومتابعتها.',
    detailDescFr:
      "Consultations concernant la santé des os, des articulations et des muscles, ainsi que l'évaluation des troubles locomoteurs.",
  },
  {
    id: 'dental',
    image: '/src/assets/images/specialty_dental_1797115974674.jpg',
    altAr: 'طب الأسنان — Médecine dentaire',
    altFr: 'Médecine dentaire — طب الأسنان',
    icon: 'dentistry',
    arTitle: 'طب الأسنان',
    frTitle: 'Médecine dentaire',
    homeDescAr: 'العناية بصحة الفم والأسنان والفحوصات الدورية للبالغين والأطفال.',
    homeDescFr: 'Soins bucco-dentaires et bilans réguliers pour adultes et enfants.',
    detailDescAr:
      'الفحص الدوري لصحة الفم والأسنان، الوقاية والعناية الأساسية للبالغين والأطفال في أجواء مريحة.',
    detailDescFr:
      'Bilans bucco-dentaires réguliers, prévention et soins dentaires courants pour adultes et enfants dans un cadre apaisant.',
  },
  {
    id: 'surgery',
    image: '/src/assets/images/specialty_surgery_1797115975010.jpg',
    altAr: 'الجراحة العامة — Chirurgie générale',
    altFr: 'Chirurgie générale — الجراحة العامة',
    icon: 'medical_services',
    arTitle: 'الجراحة العامة',
    frTitle: 'Chirurgie générale',
    homeDescAr: 'استشارات جراحية أولية ومتابعة الحالات التي تستدعي تقييماً جراحياً.',
    homeDescFr: 'Consultations chirurgicales initiales et évaluation des situations nécessitant un avis spécialisé.',
    detailDescAr:
      'استشارات طبية متخصصة لتقييم الحالات الجراحية وتوجيه المرضى نحو الإجراءات المناسبة.',
    detailDescFr:
      "Consultations spécialisées pour l'évaluation des situations chirurgicales et l'orientation adaptée du patient.",
  },
];

export const SHARED_COPY = {
  ar: {
    brandName: 'عيادة نعمة',
    brandSub: 'NIEMA CLINIC • البليدة',
    logoTooltip: 'مساحة مخصصة للشعار الرسمي للعيادة / Emplacement réservé au logo officiel',
    navHome: 'الرئيسية',
    navSpecialties: 'التخصصات',
    navAbout: 'عن العيادة',
    navContact: 'اتصل بنا',
    navCta: 'احجز موعداً',
    menuLabel: 'القائمة',
    footerDesc:
      'تجربة رقمية مخصصة لتسهيل التعرف على تخصصات العيادة وطلب المواعيد الطبية في البليدة.',
    footerNavTitle: 'روابط سريعة',
    footerContactTitle: 'معلومات التواصل',
    footerPrelim: '* بيانات أولية قيد التأكيد',
    footerSocialTitle: 'تابعونا',
    footerCopy: '© 2026 عيادة نعمة — NIEMA CLINIC. جميع الحقوق محفوظة.',
    footerAgency: 'مفهوم تصميمي أولي مقدم مجاناً من BITA Agency',
  },
  fr: {
    brandName: 'NIEMA CLINIC',
    brandSub: 'عيادة نعمة • Blida',
    logoTooltip: 'مساحة مخصصة للشعار الرسمي للعيادة / Emplacement réservé au logo officiel',
    navHome: 'Accueil',
    navSpecialties: 'Spécialités',
    navAbout: 'La clinique',
    navContact: 'Contact',
    navCta: 'Prendre rendez-vous',
    menuLabel: 'Menu',
    footerDesc:
      'Une expérience digitale dédiée à la présentation des spécialités et à la demande de rendez-vous à Blida.',
    footerNavTitle: 'Navigation',
    footerContactTitle: 'Coordonnées',
    footerPrelim: '* Informations préliminaires à confirmer',
    footerSocialTitle: 'Réseaux sociaux',
    footerCopy: '© 2026 NIEMA CLINIC — عيادة نعمة. Tous droits réservés.',
    footerAgency: 'Concept de design gratuit présenté par BITA Agency',
  },
} as const;

export const HOME_COPY = {
  ar: {
    pageTitle: 'عيادة نعمة — NIEMA CLINIC | الرئيسية',
    heroBadge: 'البليدة، الجزائر',
    heroTitle: 'رعايتكم الصحية تبدأ من هنا',
    heroSubtitle:
      'نحرص على تقديم تجربة طبية مريحة، من خلال استقبالكم وتوجيهكم نحو التخصص المناسب لاحتياجاتكم الصحية.',
    heroPrimaryBtn: 'احجز موعداً',
    heroSecondaryBtn: 'اكتشف تخصصاتنا',
    heroImgAlt: 'استقبال عيادة نعمة — NIEMA CLINIC Reception',
    specSectionTitle: 'تخصصاتنا الطبية',
    specSectionSub: 'اكتشف التخصصات والخدمات الطبية المتاحة في عيادة نعمة.',
    draftBadge: 'محتوى أولي قيد التأكيد النهائي من العيادة',
    learnMore: 'اعرف المزيد',
    viewAllSpecTitle: 'استعرض جميع التخصصات',
    viewAllSpecDesc: 'تعرف على تفاصيل كل تخصص واطلب موعدك بسهولة.',
    viewAllSpecBtn: 'صفحة التخصصات',
    whyTitle: 'لماذا تختار عيادة نعمة؟',
    why1Title: 'استقبال ومرافقة المرضى',
    why1Desc: 'نحرص على استقبال كل مريض باهتمام وتوجيهه بسلاسة نحو التخصص المناسب لاحتياجاته.',
    why2Title: 'تنظيم طلبات المواعيد',
    why2Desc: 'نموذج واضح لطلب الموعد يتيح لفريق الاستقبال التواصل معكم وتأكيد التوقيت المناسب.',
    why3Title: 'سهولة الوصول والتواصل',
    why3Desc: 'موقع واضح في البليدة مع قنوات اتصال مباشرة لتسهيل استفساراتكم قبل الزيارة.',
    aboutTitle: 'مرحباً بكم في عيادة نعمة',
    aboutP1:
      'تضع عيادة نعمة راحة المريض في صميم اهتمامها، من خلال بيئة هادئة ومنظمة تساعدكم على الحصول على التوجيه الطبي المناسب بكل طمأنينة.',
    aboutP2:
      'يعمل فريق الاستقبال على مرافقتكم منذ لحظة طلب الموعد وحتى وصولكم إلى العيادة، لتجربة صحية واضحة وميسرة لجميع أفراد العائلة.',
    aboutLink: 'تواصل مع فريق الاستقبال',
    aboutImgAlt: 'قاعة الانتظار في عيادة نعمة — NIEMA CLINIC Lounge',
    ctaTitle: 'هل ترغب في تحديد موعد؟',
    ctaDesc: 'أرسل طلبك وسيتواصل معك فريق الاستقبال لتأكيد التفاصيل.',
    ctaBtn: 'طلب موعد',
    locTitle: 'موقع العيادة',
    locNote: 'عنوان أولي يتطلب التأكيد النهائي من العيادة قبل النشر.',
    locBtn: 'معلومات الاتصال والخريطة',
    mapTitle: 'خريطة تفاعلية — البليدة (Montpensier)',
    mapSub: 'مساحة مخصصة لخريطة Google Maps التفاعلية عند الإطلاق النهائي',
    mapOpen: 'عرض الموقع التقريبي على الخريطة',
  },
  fr: {
    pageTitle: 'NIEMA CLINIC — عيادة نعمة | Accueil',
    heroBadge: 'Blida, Algérie',
    heroTitle: 'Votre santé commence ici.',
    heroSubtitle:
      'Nous vous accompagnons dans votre parcours de soins avec une prise en charge attentive et un environnement accueillant.',
    heroPrimaryBtn: 'Prendre rendez-vous',
    heroSecondaryBtn: 'Découvrir nos spécialités',
    heroImgAlt: 'Accueil de la clinique NIEMA — Blida',
    specSectionTitle: 'Nos spécialités médicales',
    specSectionSub: 'Découvrez les spécialités et services médicaux proposés au sein de la clinique NIEMA.',
    draftBadge: 'Contenu préliminaire en attente de confirmation',
    learnMore: 'En savoir plus',
    viewAllSpecTitle: 'Voir toutes nos spécialités',
    viewAllSpecDesc: 'Consultez le détail de chaque spécialité et demandez un rendez-vous.',
    viewAllSpecBtn: 'Page des spécialités',
    whyTitle: 'Pourquoi choisir NIEMA CLINIC ?',
    why1Title: 'Accueil et accompagnement',
    why1Desc: 'Chaque patient est accueilli avec attention et orienté simplement vers la spécialité adaptée.',
    why2Title: 'Demandes de rendez-vous organisées',
    why2Desc: "Un formulaire clair permettant à l'équipe d'accueil de vous recontacter pour confirmer votre créneau.",
    why3Title: 'Accessibilité et écoute',
    why3Desc: 'Une localisation claire à Blida et des moyens de contact directs pour faciliter vos démarches.',
    aboutTitle: 'Bienvenue à la Clinique NIEMA',
    aboutP1:
      'La clinique NIEMA place le confort du patient au cœur de son approche, dans un espace calme et structuré favorisant un accueil serein.',
    aboutP2:
      "Notre équipe d'accueil vous accompagne dès votre demande de rendez-vous jusqu'à votre arrivée sur place, pour une expérience claire et fluide.",
    aboutLink: "Contacter l'équipe d'accueil",
    aboutImgAlt: "Salle d'attente de la clinique NIEMA",
    ctaTitle: 'Souhaitez-vous prendre rendez-vous ?',
    ctaDesc: "Envoyez votre demande et notre équipe d'accueil vous contactera pour confirmer les détails.",
    ctaBtn: 'Demander un rendez-vous',
    locTitle: 'Localisation de la clinique',
    locNote: 'Adresse préliminaire nécessitant confirmation finale avant publication.',
    locBtn: 'Coordonnées et carte',
    mapTitle: 'Carte interactive — Blida (Montpensier)',
    mapSub: 'Emplacement réservé à la carte Google Maps interactive lors de la mise en ligne',
    mapOpen: "Voir l'emplacement approximatif sur la carte",
  },
} as const;

export const SPECIALTIES_COPY = {
  ar: {
    pageTitle: 'عيادة نعمة — NIEMA CLINIC | التخصصات الطبية',
    pageEyebrow: 'عيادة نعمة — البليدة',
    heading: 'التخصصات الطبية',
    intro:
      'نقدم لكم نظرة عامة على التخصصات الطبية المقترحة ضمن عيادة نعمة. يمكنكم اختيار التخصص المناسب لإرسال طلب موعد مبدئي.',
    draftNotice: 'قائمة التخصصات أولية وقابلة للتعديل والتأكيد النهائي من طرف إدارة العيادة.',
    bookBtn: 'طلب موعد',
  },
  fr: {
    pageTitle: 'NIEMA CLINIC — عيادة نعمة | Nos spécialités',
    pageEyebrow: 'NIEMA CLINIC — Blida',
    heading: 'Nos spécialités médicales',
    intro:
      'Voici un aperçu des spécialités médicales proposées à titre indicatif. Sélectionnez une spécialité pour effectuer une demande de rendez-vous.',
    draftNotice: 'Liste préliminaire en attente de confirmation finale par la direction de la clinique.',
    bookBtn: 'Demander un rendez-vous',
  },
} as const;

export const APPOINTMENT_COPY = {
  ar: {
    pageTitle: 'عيادة نعمة — NIEMA CLINIC | طلب موعد طبي',
    pageEyebrow: 'نموذج أولي تفاعلي — Prototype',
    heading: 'طلب موعد طبي',
    intro: 'املأ المعلومات التالية، وسيتواصل معك فريق العيادة لتأكيد تفاصيل الموعد.',
    labelName: 'الاسم الكامل',
    placeholderName: 'مثال: أمين بن علي',
    labelPhone: 'رقم الهاتف',
    labelSpecialty: 'التخصص الطبي',
    labelDate: 'التاريخ المفضل',
    labelPeriod: 'الفترة المناسبة',
    periodMorning: 'صباحاً',
    periodAfternoon: 'مساءً',
    labelMessage: 'رسالة إضافية (اختياري)',
    placeholderMessage: 'يمكنك إضافة أي ملاحظة تنظيمية حول التوقيت المناسب...',
    messageHint: 'يرجى عدم إرسال أي معلومات طبية حساسة أو تشخيصات عبر هذا النموذج.',
    privacyNote: 'سيتم استخدام المعلومات المقدمة للتواصل معك بخصوص طلب الموعد فقط.',
    submitBtn: 'إرسال طلب الموعد',
    submittingBtn: 'جاري إرسال الطلب...',
    optSelect: 'اختر التخصص الطبي...',
    successTitle: 'تم استلام طلب الموعد',
    successMsg: 'تم إرسال طلبك بنجاح. سيتواصل معك فريق العيادة لتأكيد الموعد.',
    newRequestBtn: 'تقديم طلب آخر',
    errorBannerTitle: 'تعذر إرسال الطلب',
    errorBannerDesc: 'يرجى التحقق من الحقول المحددة باللون الأحمر والمحاولة مرة أخرى.',
    errNameRequired: 'يرجى إدخال الاسم الكامل.',
    errPhoneRequired: 'يرجى إدخال رقم الهاتف.',
    errPhoneInvalid: 'يرجى إدخال رقم هاتف جزائري صحيح (مثال: 0550093402 أو +213550093402).',
    errSpecRequired: 'يرجى اختيار التخصص الطبي.',
    errDateRequired: 'يرجى تحديد التاريخ المفضل.',
    side1Title: 'كيف يتم تأكيد الموعد؟',
    side1Desc:
      'هذا النموذج يرسل طلب موعد مبدئي. يقوم فريق الاستقبال بمراجعة الطلب والاتصال بكم هاتفياً لتأكيد الموعد النهائي حسب التوافر.',
    side2Title: 'التواصل الهاتفي المباشر',
    side2Desc: 'يمكنكم أيضاً التواصل مع الاستقبال عبر الرقم الأولي:',
  },
  fr: {
    pageTitle: 'NIEMA CLINIC — عيادة نعمة | Prendre rendez-vous',
    pageEyebrow: 'Prototype interactif',
    heading: 'Demande de rendez-vous',
    intro:
      "Remplissez les informations suivantes et l'équipe de la clinique vous contactera pour confirmer les détails du rendez-vous.",
    labelName: 'Nom complet',
    placeholderName: 'Ex : Amine Benali',
    labelPhone: 'Numéro de téléphone',
    labelSpecialty: 'Spécialité médicale',
    labelDate: 'Date souhaitée',
    labelPeriod: 'Créneau souhaité',
    periodMorning: 'Matin',
    periodAfternoon: 'Après-midi',
    labelMessage: 'Message complémentaire (optionnel)',
    placeholderMessage: 'Vous pouvez ajouter une précision utile concernant vos disponibilités...',
    messageHint:
      "Merci de ne pas transmettre d'informations médicales sensibles ou de diagnostics via ce formulaire.",
    privacyNote:
      'Les informations fournies seront utilisées uniquement pour vous contacter au sujet de votre demande de rendez-vous.',
    submitBtn: 'Envoyer la demande',
    submittingBtn: 'Envoi en cours...',
    optSelect: 'Sélectionnez une spécialité...',
    successTitle: 'Demande enregistrée',
    successMsg:
      "Votre demande a été envoyée. L'équipe de la clinique vous contactera pour confirmer votre rendez-vous.",
    newRequestBtn: 'Faire une autre demande',
    errorBannerTitle: 'Envoi impossible',
    errorBannerDesc: 'Veuillez vérifier les champs indiqués en rouge et réessayer.',
    errNameRequired: 'Veuillez saisir votre nom complet.',
    errPhoneRequired: 'Veuillez saisir votre numéro de téléphone.',
    errPhoneInvalid: 'Veuillez saisir un numéro algérien valide (ex : 0550093402 ou +213550093402).',
    errSpecRequired: 'Veuillez choisir une spécialité médicale.',
    errDateRequired: 'Veuillez sélectionner une date souhaitée.',
    side1Title: 'Comment est confirmé le rendez-vous ?',
    side1Desc:
      "Ce formulaire transmet une demande préliminaire. L'équipe d'accueil vous contactera par téléphone pour confirmer le créneau final.",
    side2Title: 'Contact téléphonique direct',
    side2Desc: "Vous pouvez également joindre l'accueil au numéro préliminaire :",
  },
} as const;

export const CONTACT_COPY = {
  ar: {
    pageTitle: 'عيادة نعمة — NIEMA CLINIC | اتصل بنا',
    pageEyebrow: 'عيادة نعمة — البليدة',
    heading: 'اتصل بنا',
    intro: 'نرحب بتواصلكم للاستفسار أو طلب التوجيه. تجدون أدناه بيانات الاتصال الأولية الخاصة بالعيادة.',
    phoneTitle: 'الهاتف',
    phoneNote: 'رقم أولي قابل للتعديل والتأكيد النهائي من طرف العيادة.',
    addressTitle: 'العنوان',
    addressNote: 'عنوان أولي يتطلب التأكيد النهائي قبل النشر.',
    socialTitle: 'صفحات التواصل الاجتماعي',
    socialDesc: 'تابعوا مستجدات عيادة نعمة عبر الصفحات الرسمية:',
    mapTitle: 'خريطة Google Maps — عيادة نعمة',
    mapSub: 'مساحة مخصصة لتضمين خريطة الموقع المؤكد في البليدة',
    mapOpen: 'فتح في خرائط جوجل',
    ctaTitle: 'هل تفضل إرسال طلب موعد إلكترونياً؟',
    ctaDesc: 'اختر التخصص المناسب واملأ استمارة طلب الموعد، وسيتصل بك فريق الاستقبال لتأكيد التفاصيل.',
    ctaBtn: 'طلب موعد',
  },
  fr: {
    pageTitle: 'NIEMA CLINIC — عيادة نعمة | Contact',
    pageEyebrow: 'NIEMA CLINIC — Blida',
    heading: 'Contact',
    intro:
      "Nous restons à votre écoute pour toute demande d'information ou d'orientation. Retrouvez ci-dessous les coordonnées préliminaires de la clinique.",
    phoneTitle: 'Téléphone',
    phoneNote: 'Numéro préliminaire modifiable et en attente de confirmation finale.',
    addressTitle: 'Adresse',
    addressNote: 'Adresse préliminaire nécessitant confirmation avant publication.',
    socialTitle: 'Réseaux sociaux',
    socialDesc: "Suivez l'actualité de la clinique sur nos pages officielles :",
    mapTitle: 'Carte Google Maps — NIEMA CLINIC',
    mapSub: "Emplacement réservé pour l'intégration de la carte définitive à Blida",
    mapOpen: 'Ouvrir dans Google Maps',
    ctaTitle: 'Vous préférez demander un rendez-vous en ligne ?',
    ctaDesc:
      'Sélectionnez la spécialité souhaitée et complétez le formulaire ; notre accueil vous contactera pour confirmer.',
    ctaBtn: 'Demander un rendez-vous',
  },
} as const;
