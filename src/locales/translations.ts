export type Language = 'ka' | 'en' | 'ru';

export interface Translations {
  // Navigation & Common
  nav: {
    brand: string;
    home: string;
    browse: string;
    explore: string;
    leaderboard: string;
    portals: string;
    portalsSubtitle: string;
    hikerRole: string;
    operatorRole: string;
    businessRole: string;
    businessDashboard: string;
    myBookings: string;
    operatorDashboard: string;
    guestBookings: string;
    partners: string;
    ledger: string;
    businessConnect: string;
    guideStudio: string;
    touristMarket: string;
    forHikers: string;
    forOperators: string;
    registerAsOperator: string;
    signIn: string;
    join: string;
    signOut: string;
    switchPortal: string;
    signOutConfirmMessage: string;
    operatorLedgerDesc: string;
  };
  // Three Main Hubs
  sections: {
    businessHubTitle: string;
    businessHubDesc: string;
    guideStudioTitle: string;
    guideStudioDesc: string;
    touristMarketTitle: string;
    touristMarketDesc: string;
  };
  // Business Connect Page
  businessPage: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    submitProposal: string;
    explorePartners: string;
    whyPartnerTitle: string;
    whyPartnerSubtitle: string;
    benefit1Title: string;
    benefit1Desc: string;
    benefit2Title: string;
    benefit2Desc: string;
    benefit3Title: string;
    benefit3Desc: string;
    formTitle: string;
    formSubtitle: string;
    companyName: string;
    category: string;
    contactPerson: string;
    phone: string;
    email: string;
    region: string;
    commission: string;
    pricingNote: string;
    description: string;
    submitBtn: string;
    submitting: string;
    successAlert: string;
    activePartnersTitle: string;
    activePartnersSubtitle: string;
    verifiedBadge: string;
    contactPartner: string;
    types: {
      winery: string;
      transport: string;
      accommodation: string;
      dining: string;
      gear: string;
      other: string;
    };
  };
  // Guide Studio & Portfolio
  guideStudioPage: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    certifications: string;
    experienceYears: string;
    completedExpeditions: string;
    hikerRating: string;
    aboutGuide: string;
    portfolioTitle: string;
    portfolioSubtitle: string;
    tourBuilderTitle: string;
    tourBuilderSubtitle: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    tourTitle: string;
    tourRegion: string;
    tourType: string;
    difficulty: string;
    durationDays: string;
    maxHikers: string;
    baseGuideFee: string;
    selectPartnersTitle: string;
    selectPartnersHelp: string;
    selectedComponentsTitle: string;
    componentName: string;
    componentCost: string;
    financialSummary: string;
    guideEarnings: string;
    partnerCosts: string;
    platformFee: string;
    totalGuestPrice: string;
    escrowNote: string;
    publishTourBtn: string;
    publishing: string;
    tourPublishedSuccess: string;
  };
  // Tourist Market & Checkout
  touristMarketPage: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    filterAll: string;
    filterWine: string;
    filterHiking: string;
    filter4x4: string;
    filterLodge: string;
    perPerson: string;
    allInclusiveBadge: string;
    certifiedGuideBadge: string;
    escrowBadge: string;
    whatsIncludedTitle: string;
    viewDetails: string;
    bookInstantPass: string;
    checkoutTitle: string;
    departureDate: string;
    hikersCount: string;
    subtotal: string;
    taxesEscrow: string;
    totalToPay: string;
    payWithCard: string;
    instantPassNotice: string;
    noToursFound: string;
    verifiedPass: string;
    downloadPass: string;
  };
  // General & Home
  home: {
    heroTitle: string;
    heroHighlight: string;
    heroDesc: string;
    exploreBtn: string;
    joinOperatorBtn: string;
    statsOperators: string;
    statsTrails: string;
    statsSuccess: string;
    popularToursTitle: string;
    popularToursDesc: string;
    viewAllTours: string;
    ecosystemTitle: string;
    ecosystemDesc: string;
    escrowProtected: string;
    kazbegiAlt: string;
    satisfaction: string;
    hikesCount: string;
    locationTag: string;
    altihutTag: string;
    elev: string;
    guaranteedDepartures: string;
    startingFrom: string;
    perPerson: string;
    viewTour: string;
    specializedPortals: string;
    ecosystemPortalsTitle: string;
    ecosystemSubtitle: string;
    openMarket: string;
    partnerPortal: string;
    guideStudioBtn: string;
    popular: string;
    mapEyebrow: string;
    mapTitle: string;
    mapDesc: string;
    mapHint: string;
    spotsLeft: string;
    spotsOpen: string;
    nextDeparture: string;
    dayToday: string;
    quizEyebrow: string;
    quizTitle: string;
    quizDesc: string;
    quizQ1: string;
    quizQ2: string;
    quizQ3: string;
    quizDay1: string;
    quizDay2: string;
    quizDayLong: string;
    quizRestart: string;
    quizNoMatch: string;
    quizMatch: string;
    wallEyebrow: string;
    wallTitle: string;
    wallDesc: string;
    howEyebrow: string;
    howTitle: string;
    howDesc: string;
    howS1T: string;
    howS1D: string;
    howS2T: string;
    howS2D: string;
    howS3T: string;
    howS3D: string;
    cancelFree: string;
    faqT: string;
    faqD: string;
    faqQ1: string;
    faqA1: string;
    faqQ2: string;
    faqA2: string;
    faqQ3: string;
    faqA3: string;
    faqQ4: string;
    faqA4: string;
    faqQ5: string;
    faqA5: string;
    faqCta: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutDesc: string;
    aboutCta: string;
  };
  // Tours Catalog Page
  toursPage: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCountries: string;
    allCategories: string;
    allDifficulties: string;
    reset: string;
    experiencesCount: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortDurationAsc: string;
    noToursFound: string;
    clearFilters: string;
  };
  // Leaderboard Page
  leaderboardPage: {
    title: string;
    subtitle: string;
    confirmedOnly: string;
    rankCol: string;
    hikerCol: string;
    completedCol: string;
    statusCol: string;
    youRanked: string;
    completionsVerified: string;
    notRankedTitle: string;
    notRankedDesc: string;
    browseToursBtn: string;
    youBadge: string;
    verifiedHiker: string;
  };
  // Footer
  footer: {
    allRightsReserved: string;
    stripeSecured: string;
    guideVerified: string;
    escrowProtected: string;
  };
  // Common UI
  common: {
    loading: string;
    error: string;
    save: string;
    cancel: string;
    delete: string;
    confirm: string;
    back: string;
    days: string;
    people: string;
    currency: string;
    search: string;
    searchPlaceholder: string;
  };
}

export const translations: Record<Language, Translations> = {
  ka: {
    nav: {
      brand: 'Montera',
      home: 'მთავარი',
      browse: 'ტურები',
      explore: 'ტურების კატალოგი',
      leaderboard: 'ლიდერბორდი',
      portals: 'პორტალები',
      portalsSubtitle: 'მარკეტი, B2B და სტუდია',
      hikerRole: 'მოგზაური',
      operatorRole: 'ოპერატორი',
      businessRole: 'ბიზნესი',
      businessDashboard: 'ბიზნეს დაშბორდი',
      myBookings: 'ჩემი ჯავშნები',
      operatorDashboard: 'ოპერატორის პანელი',
      guestBookings: 'სტუმრების ჯავშნები',
      partners: 'პარტნიორები',
      ledger: 'ფინანსური რეესტრი',
      businessConnect: 'ბიზნეს პარტნიორობა',
      guideStudio: 'გიდის სტუდია',
      touristMarket: 'ტურისტული მარკეტი',
      forHikers: 'მოგზაურებისთვის',
      forOperators: 'ოპერატორებისთვის',
      registerAsOperator: 'ოპერატორად რეგისტრაცია',
      signIn: 'შესვლა',
      join: 'რეგისტრაცია',
      signOut: 'გასვლა',
      switchPortal: 'პორტალის შეცვლა',
      signOutConfirmMessage: 'დარწმუნებული ხართ, რომ გსურთ Montera-ის სესიის დასრულება?',
      operatorLedgerDesc: 'აუდიტის რეესტრი, განაწილება და ესქროუ სტატუსი',
    },
    sections: {
      businessHubTitle: 'ბიზნესების პარტნიორობა',
      businessHubDesc: 'დააკავშირეთ თქვენი მარანი, ტრანსპორტი ან სასტუმრო სერტიფიცირებულ სამთო გიდებთან და მიიღეთ მუდმივი ტურისტული ნაკადი.',
      guideStudioTitle: 'გიდის პორტფოლიო და ტურების სტუდია',
      guideStudioDesc: 'სამთო გიდების პროფესიული სივრცე: შექმენით მრავალკომპონენტიანი ტურები ადგილობრივი პარტნიორების ინტეგრაციით.',
      touristMarketTitle: 'ტურისტული მარკეტი — ყველაფერი ჩართულია',
      touristMarketDesc: 'დაჯავშნეთ სრული პაკეტები გარანტირებული ესქროუ დაცვით: გიდი, ტრანსფერი, დეგუსტაცია და მთის კოტეჯები.',
    },
    businessPage: {
      heroBadge: 'ბიზნეს პარტნიორობის პორტალი',
      heroTitle: 'დაუკავშირდით Montera-ს და გახდით ოფიციალური პარტნიორი',
      heroSubtitle: 'თუ ფლობთ ღვინის მარანს, მაღალი გამავლობის ტრანსპორტს, მთის ჰოსტელს, საცხენოსნო ბაზას ან ტურისტულ ობიექტს — შემოგვიერთდით და მიაწოდეთ თქვენი სერვისი სერტიფიცირებულ სამთო გიდებს.',
      submitProposal: 'პარტნიორობის განაცხადი',
      explorePartners: 'აქტიური პარტნიორები',
      whyPartnerTitle: 'რატომ უნდა ითანამშრომლოთ Montera-თან?',
      whyPartnerSubtitle: 'გარანტირებული შემოსავალი, პირდაპირი ჯავშნები და საერთაშორისო ტურისტების ნაკადი',
      benefit1Title: 'მუდმივი ტურისტული ნაკადი',
      benefit1Desc: 'ჩვენი გიდები თქვენს ლოკაციებს პირდაპირ აერთიანებენ ოფიციალურ ტურისტულ მარშრუტებში.',
      benefit2Title: 'ესქროუ გარანტირებული ანაზღაურება',
      benefit2Desc: 'თანხა დაცულია წინასწარ საბანკო ესქროუ სისტემით. მომსახურების გაწევისთანავე იღებთ სრულ თანხას.',
      benefit3Title: 'გამჭვირვალე 5% საკომისიო',
      benefit3Desc: 'არანაირი ფარული გადასახადი. თქვენ თავად ადგენთ ფასებს და პირობებს.',
      formTitle: 'შეავსეთ პარტნიორობის განაცხადი',
      formSubtitle: 'ჩვენი გუნდი განიხილავს თქვენს მონაცემებს 24 საათში და დაგამატებთ გიდების საძიებო ბაზაში.',
      companyName: 'კომპანიის / ობიექტის დასახელება',
      category: 'საქმიანობის კატეგორია',
      contactPerson: 'საკონტაქტო პირი',
      phone: 'ტელეფონის ნომერი',
      email: 'ელ-ფოსტა',
      region: 'რეგიონი / მდებარეობა (მაგ. ყაზბეგი, კახეთი, სვანეთი)',
      commission: 'სავარაუდო საკომისიო (%)',
      pricingNote: 'სერვისის საშუალო ღირებულება ($)',
      description: 'მოკლე აღწერა და რა სერვისს სთავაზობთ გიდებსა და ტურისტებს',
      submitBtn: 'განაცხადის გაგზავნა',
      submitting: 'იგზავნება...',
      successAlert: 'თქვენი განაცხადი მიღებულია! Montera-ის პარტნიორობის მენეჯერი დაგიკავშირდებათ 24 საათში.',
      activePartnersTitle: 'აქტიური პარტნიორები და ლოკაციები',
      activePartnersSubtitle: 'ადგილობრივი მეურნეობები და სერვისები, რომლებიც უკვე თანამშრომლობენ Montera-თან',
      verifiedBadge: 'ვერიფიცირებული პარტნიორი',
      contactPartner: 'დაკავშირება',
      types: {
        winery: 'ღვინის მარანი',
        transport: 'ტრანსპორტი',
        accommodation: 'სასტუმრო / კოტეჯი',
        dining: 'კვება და გასტრონომია',
        gear: 'აღჭურვილობა და გაქირავება',
        other: 'სხვა ტურისტული სერვისი',
      },
    },
    guideStudioPage: {
      heroBadge: 'სამთო გიდების პროფესიული სტუდია',
      heroTitle: 'შექმენით მოგზაურობები და დააკავშირეთ ადგილობრივი ბიზნესი',
      heroSubtitle: 'აქციეთ თქვენი სამთო გამოცდილება სრულფასოვან ტურისტულ პროდუქტად: შეარჩიეთ მარშრუტი, დაამატეთ გადამზიდები, მარნები და ღამისთევები.',
      certifications: 'სერტიფიკატები & აკრედიტაცია',
      experienceYears: 'წლიანი სამთო გამოცდილება',
      completedExpeditions: 'ჩატარებული მოგზაურობა',
      hikerRating: 'მოგზაურთა რეიტინგი',
      aboutGuide: 'გიდის შესახებ და გამოცდილება',
      portfolioTitle: 'ჩემი მოგზაურობების პორტფოლიო',
      portfolioSubtitle: 'თქვენ მიერ შექმნილი და დამტკიცებული აქტიური ტურები',
      tourBuilderTitle: 'ტურების კონსტრუქტორი (Tour Builder Studio)',
      tourBuilderSubtitle: 'დააკომპლექტეთ ტური 4 მარტივ ნაბიჯში',
      step1: '1. ძირითადი პარამეტრები',
      step2: '2. პარტნიორების ინტეგრაცია',
      step3: '3. ხარჯების კალკულაცია',
      step4: '4. გამოქვეყნება & ესქროუ',
      tourTitle: 'ტურის დასახელება',
      tourRegion: 'რეგიონი',
      tourType: 'ტურის ტიპი',
      difficulty: 'სირთულე',
      durationDays: 'ხანგრძლივობა (დღეები)',
      maxHikers: 'მაქს. მოგზაურთა რაოდენობა',
      baseGuideFee: 'გიდის ბაზისური ჰონორარი ($)',
      selectPartnersTitle: 'დაამატეთ ადგილობრივი პარტნიორები თქვენს ტურს',
      selectPartnersHelp: 'მონიშნეთ ის ობიექტები, რომელთა სერვისიც ავტომატურად ჩაერთვება ტურისტის საგზურში:',
      selectedComponentsTitle: 'შერჩეული კომპონენტები და ღირებულება',
      componentName: 'კომპონენტი / სერვისი',
      componentCost: 'ღირებულება ($)',
      financialSummary: 'ფინანსური განაწილება და ესქროუ ბიუჯეტი',
      guideEarnings: 'გიდის შემოსავალი (თქვენი წილი):',
      partnerCosts: 'პარტნიორების ჯამური ხარჯი:',
      platformFee: 'Montera პლატფორმის საკომისიო (5%):',
      totalGuestPrice: 'ტურისტის საგზურის საბოლოო ფასი (ერთ პერსონაზე):',
      escrowNote: 'თანხა დაცულია საბანკო ესქროუში და ავტომატურად გაიცემა ტურის დასრულებისთანავე.',
      publishTourBtn: 'ტურის გამოქვეყნება მარკეტში',
      publishing: 'ქვეყნდება...',
      tourPublishedSuccess: 'ტური წარმატებით გამოქვეყნდა და უკვე ხელმისაწვდომია ტურისტებისთვის!',
    },
    touristMarketPage: {
      heroBadge: 'ტურისტული მარკეტი — ყველაფერი ჩართულია',
      heroTitle: 'გარანტირებული სამთო თავგადასავლები ფარული ხარჯების გარეშე',
      heroSubtitle: 'არანაირი გაურკვევლობა: სერტიფიცირებული გიდი, ტრანსფერი, ღვინის დეგუსტაცია და მაღალმთიანი კოტეჯები უკვე ჩართულია თქვენს საგზურში.',
      filterAll: 'ყველა ტური',
      filterWine: 'ღვინო და გასტრონომია',
      filterHiking: 'საფეხმავლო ტრეკინგი',
      filter4x4: 'ჯიპ-ტურები',
      filterLodge: 'მთის კოტეჯები & ალპიჰატი',
      perPerson: '/ ადამიანზე',
      allInclusiveBadge: 'ყველაფერი ჩართულია',
      certifiedGuideBadge: 'სერტიფიცირებული გიდი',
      escrowBadge: 'ესქროუ დაცვა',
      whatsIncludedTitle: 'რა შედის თქვენს საგზურში:',
      viewDetails: 'დეტალურად',
      bookInstantPass: 'საგზურის დაჯავშნა',
      checkoutTitle: 'მოგზაურობის საგზურის გაფორმება',
      departureDate: 'გასვლის თარიღი',
      hikersCount: 'მოგზაურთა რაოდენობა',
      subtotal: 'ტურის საფასური',
      taxesEscrow: 'ესქროუ გარანტია და დაზღვევა',
      totalToPay: 'სულ გადასახდელი',
      payWithCard: 'ბარათით გადახდა (Stripe Escrow)',
      instantPassNotice: 'გადახდის დადასტურებისთანავე მიიღებთ ციფრულ საგზურს QR კოდით და გიდის პირდაპირ კონტაქტს.',
      noToursFound: 'შერჩეულ კატეგორიაში ტურები ვერ მოიძებნა.',
      verifiedPass: 'ვერიფიცირებული საგზური',
      downloadPass: 'საგზურის ჩამოტვირთვა',
    },
    home: {
      heroTitle: 'შენი მოგზაურობა',
      heroHighlight: 'იწყება აქ',
      heroDesc: 'ყაზბეგი, სვანეთი, თუშეთი — გამოცდილი ადგილობრივი გიდების თანხლებით, დაცული ჯავშნით და გამჭვირვალე ფასებით.',
      exploreBtn: 'ტურების დათვალიერება',
      joinOperatorBtn: 'პარტნიორებისა და გიდებისთვის',
      statsOperators: 'სერტიფიცირებული გიდი',
      statsTrails: 'უნიკალური მარშრუტი',
      statsSuccess: 'წარმატებული მოგზაურობა',
      popularToursTitle: 'პოპულარული მოგზაურობები',
      popularToursDesc: 'სერტიფიცირებული სამთო ლიდერებისა და საოჯახო მარნების მიერ შექმნილი საუკეთესო მარშრუტები',
      viewAllTours: 'ყველა ტურის ნახვა',
      ecosystemTitle: 'Montera-ის სამმხრივი ეკოსისტემა',
      ecosystemDesc: 'პირდაპირი კავშირი ადგილობრივ ბიზნესს, პროფესიონალ გიდებსა და მოგზაურებს შორის',
      escrowProtected: '100% ესქროუ დაცვა',
      kazbegiAlt: '5,047მ ყაზბეგის მწვერვალი',
      satisfaction: '4.9 / 5.0 კმაყოფილება',
      hikesCount: 'ლაშქრობა',
      locationTag: 'სტეფანწმინდა · ყაზბეგი',
      altihutTag: 'გერგეტის მყინვარი & ალტიჰატი',
      elev: 'სიმაღლე',
      guaranteedDepartures: 'გარანტირებული გასვლები',
      startingFrom: 'ფასიდან',
      perPerson: '/ ადამიანი',
      viewTour: 'ტურის ნახვა',
      specializedPortals: 'სპეციალიზებული პორტალები და პრო-ჰაბი',
      ecosystemPortalsTitle: 'ეკოსისტემის პორტალები მოგზაურებისთვის, ოპერატორებისა და პარტნიორებისთვის',
      ecosystemSubtitle: 'გადადით მარკეტის ტურისტულ პაკეტებზე, B2B მომწოდებელთა ქსელსა და გიდების სტუდიაზე პირდაპირ ჰედერიდან ან ქვემოთ მოცემული ბარათებიდან.',
      openMarket: 'მარკეტის გახსნა',
      partnerPortal: 'პარტნიორთა სივრცე',
      guideStudioBtn: 'გიდის სტუდია',
      popular: 'პოპულარული:',
      mapEyebrow: 'ინტერაქტიული რუკა',
      mapTitle: 'აირჩიე მწვერვალი რუკაზე',
      mapDesc: 'დააჭირე წერტილს და ნახე, რომელი მოგზაურობა იწყება იქ.',
      mapHint: 'დააჭირე ნარინჯისფერ წერტილს რუკაზე',
      spotsLeft: 'მაღალი მოთხოვნა · დარჩა {n}',
      spotsOpen: 'თავისუფალია · {n}',
      nextDeparture: 'უახლოესი გასვლა',
      dayToday: 'დღეს',
      quizEyebrow: 'შენი მოგზაურობა',
      quizTitle: 'იპოვე შენი მოგზაურობა',
      quizDesc: '3 კითხვა — 20 წამი. შევარჩევთ ტურს შენი ტემპით.',
      quizQ1: 'როგორი ტემპი გინდა?',
      quizQ2: 'რა ტიპის თავგადასავალი?',
      quizQ3: 'რამდენი დღე გაქვს?',
      quizDay1: '1 დღე',
      quizDay2: '2–3 დღე',
      quizDayLong: '4+ დღე',
      quizRestart: 'თავიდან დაწყება',
      quizNoMatch: 'ზუსტი დამთხვევა ვერ ვიპოვეთ — ეს ყველაზე ახლოსაა:',
      quizMatch: 'შენი მოგზაურობა:',
      wallEyebrow: 'მოგზაურები ყვებიან',
      wallTitle: 'ვერიფიცირებული შთაბეჭდილებები',
      wallDesc: 'რეალური შეფასებები დასრულებული მოგზაურობებიდან.',
      howEyebrow: 'როგორ მუშაობს',
      howTitle: 'სამი ნაბიჯი მწვერვალამდე',
      howDesc: 'ჯავშნიდან ბილიკამდე — ყველაფერი დაცულია.',
      howS1T: 'აირჩიე ტური',
      howS1D: 'კატალოგი, რუკა ან 20-წამიანი ქვიზი — იპოვე შენი ტემპი.',
      howS2T: 'გადაიხადე უსაფრთხოდ',
      howS2D: 'თანხა იბლოკება escrow-ში და გიდს მხოლოდ ტურის შემდეგ ერიცხება.',
      howS3T: 'იარე და შეაფასე',
      howS3D: 'შეხვდი გიდს, გაიარე მარშრუტი და დატოვე ვერიფიცირებული შეფასება.',
      cancelFree: 'უფასო გაუქმება',
      faqT: 'დახმარება',
      faqD: 'პასუხები ხშირ კითხვებზე — გადახდა, გაუქმება, უსაფრთხოება.',
      faqQ1: 'როგორ მუშაობს escrow დაცვა?',
      faqA1: 'გადახდისას თანხა იბლოკება და გიდს მხოლოდ ტურის წარმატებით დასრულების შემდეგ ერიცხება. ტური რომ არ შედგეს — თანხა სრულად გიბრუნდება.',
      faqQ2: 'შემიძლია ჯავშნის გაუქმება?',
      faqA2: 'დიახ — გასვლის დედლაინამდე უფასოდ. დაბრუნება Stripe-ით, 5–10 სამუშაო დღეში.',
      faqQ3: 'გიდები ვერიფიცირებულები არიან?',
      faqA3: 'დიახ. ოპერატორები სერტიფიკატს უთითებენ რეგისტრაციისას, ხოლო შეფასებების დაწერა მხოლოდ დასრულებული ტურის შემდეგ შეიძლება.',
      faqQ4: 'რა შედის ტურის ფასში?',
      faqA4: 'გიდი, ტრანსფერი, ღამისთევა და პროგრამაში ჩამოთვლილი სერვისები — ყველაფერი ტურის გვერდის "რა შედის" ბლოკში წერია.',
      faqQ5: 'როგორ დაგიკავშირდეთ?',
      faqA5: 'მოგვწერეთ support@montera.com-ზე — ვპასუხობთ 24 საათში.',
      faqCta: 'მოგვწერეთ',
      aboutEyebrow: 'ჩვენი მისია',
      aboutTitle: 'მთები ყველასია — გზას ჩვენ გიჩვენებთ',
      aboutDesc: 'Montera მარტივი იდეით დაიწყო: კავკასიონი საუკეთესოდ ადგილობრივებმა იციან. ვაერთიანებთ გიდებს, მარნებსა და საოჯახო სასტუმროებს ერთ დაცულ პლატფორმაზე.',
      aboutCta: 'გახდი პარტნიორი',
    },
    toursPage: {
      title: 'აღმოაჩინეთ თავგადასავლები',
      subtitle: 'იპოვეთ და დაჯავშნეთ ვერიფიცირებული გასვლები კავკასიონის 10 გამორჩეულ კატეგორიაში.',
      searchPlaceholder: 'ძებნა სათაურით, რეგიონით, მწვერვალით ან აღწერით...',
      allCountries: 'ყველა ქვეყანა',
      allCategories: 'ყველა კატეგორია',
      allDifficulties: 'ყველა სირთულე',
      reset: 'გასუფთავება',
      experiencesCount: 'ტურისტული შეთავაზება',
      sortPriceAsc: 'ფასი: დაბლიდან მაღლისკენ',
      sortPriceDesc: 'ფასი: მაღლიდან დაბლისკენ',
      sortDurationAsc: 'ხანგრძლივობა: მოკლედან გრძელისკენ',
      noToursFound: 'მითითებული ფილტრებით ტურები ვერ მოიძებნა.',
      clearFilters: 'ფილტრების გასუფთავება',
    },
    leaderboardPage: {
      title: 'მოგზაურთა ლიდერბორდი',
      subtitle: 'რეიტინგი ითვლება მხოლოდ ოფიციალური სერტიფიცირებული გიდების მიერ დადასტურებული მოგზაურობებით.',
      confirmedOnly: 'მხოლოდ ოპერატორის მიერ დადასტურებული',
      rankCol: 'ადგილი',
      hikerCol: 'მოგზაური',
      completedCol: 'დასრულებული ტურები',
      statusCol: 'ვერიფიკაციის სტატუსი',
      youRanked: 'თქვენი მიმდინარე ადგილია',
      completionsVerified: 'დამოწმებული ტური წარმატებით დასრულდა',
      notRankedTitle: 'თქვენ ჯერ არ ხართ რეიტინგში.',
      notRankedDesc: 'დაჯავშნეთ და წარმატებით გაიარეთ თქვენი პირველი ტური, რათა გამოჩნდეთ ოფიციალურ ლიდერბორდში.',
      browseToursBtn: 'ტურების კატალოგი',
      youBadge: 'თქვენ',
      verifiedHiker: 'ვერიფიცირებული მოგზაური',
    },
    footer: {
      allRightsReserved: 'ყველა უფლება დაცულია.',
      stripeSecured: 'Stripe დაცული გადახდა',
      guideVerified: 'UIAA / GMGA სერტიფიცირებული გიდები',
      escrowProtected: 'ესქროუ გარანტირებული',
    },
    common: {
      loading: 'იტვირთება...',
      error: 'დაფიქსირდა შეცდომა',
      save: 'შენახვა',
      cancel: 'გაუქმება',
      delete: 'წაშლა',
      confirm: 'დადასტურება',
      back: 'უკან',
      days: 'დღე',
      people: 'მოგზაური',
      currency: 'USD ($)',
      search: 'ძებნა',
      searchPlaceholder: 'მოძებნეთ რეგიონი, მწვერვალი ან ტურის ტიპი...',
    },
  },
  en: {
    nav: {
      brand: 'Montera',
      home: 'Home',
      browse: 'Browse',
      explore: 'Explore Tours',
      leaderboard: 'Leaderboard',
      portals: 'Portals',
      portalsSubtitle: 'Market, B2B & Studio',
      hikerRole: 'Hiker',
      operatorRole: 'Operator',
      businessRole: 'Business',
      businessDashboard: 'Business Dashboard',
      myBookings: 'My Bookings',
      operatorDashboard: 'Operator Console',
      guestBookings: 'Guest Bookings',
      partners: 'Partners',
      ledger: 'Audit Ledger',
      businessConnect: 'Business Hub',
      guideStudio: 'Guide Studio',
      touristMarket: 'Tourist Market',
      forHikers: 'For Hikers',
      forOperators: 'For Operators',
      registerAsOperator: 'Register as Operator',
      signIn: 'Sign In',
      join: 'Join',
      signOut: 'Sign Out',
      switchPortal: 'Switch Portal',
      signOutConfirmMessage: 'Are you sure you want to end your Montera session?',
      operatorLedgerDesc: 'Audit ledger, payout splits & escrow status',
    },
    sections: {
      businessHubTitle: 'Business Partnership Hub',
      businessHubDesc: 'Connect your winery, transport fleet, or mountain lodge with certified guides and tap into a constant stream of adventurers.',
      guideStudioTitle: 'Guide Portfolio & Tour Builder Studio',
      guideStudioDesc: 'Workspace for mountain guides: bundle local partner businesses directly into all-inclusive expeditions.',
      touristMarketTitle: 'Tourist Market — All-Inclusive Adventures',
      touristMarketDesc: 'Book bundled Caucasus experiences with bank-grade escrow protection: guide, transfers, tastings & mountain lodges included.',
    },
    businessPage: {
      heroBadge: 'Business Partnership Portal',
      heroTitle: 'Partner with Montera & Grow Your Tourism Business',
      heroSubtitle: 'If you own a family winery, off-road transport fleet, mountain chalet, horseback ranch, or outdoor equipment rental — join Montera and supply your services directly to licensed guides.',
      submitProposal: 'Submit Partnership Application',
      explorePartners: 'Active Partners Directory',
      whyPartnerTitle: 'Why Partner with Montera?',
      whyPartnerSubtitle: 'Guaranteed revenue, direct bookings from mountain guides, and steady international traveler arrivals',
      benefit1Title: 'Direct Guide Integration',
      benefit1Desc: 'Certified mountain leaders include your lodge, transport, or wine cellar right into official Caucasus itineraries.',
      benefit2Title: 'Bank-Grade Escrow Guarantee',
      benefit2Desc: 'Payments are locked in escrow prior to tour departure and released automatically upon successful check-in.',
      benefit3Title: 'Fair 5% Commission',
      benefit3Desc: 'No hidden listing fees or subscriptions. You set your own rates and earn directly.',
      formTitle: 'Submit Partnership Application',
      formSubtitle: 'Our team evaluates all submissions within 24 hours to integrate verified providers into the guide catalog.',
      companyName: 'Business / Property Name',
      category: 'Service Category',
      contactPerson: 'Contact Person',
      phone: 'Phone Number',
      email: 'Email Address',
      region: 'Region / Location (e.g. Kazbegi, Kakheti, Svaneti)',
      commission: 'Estimated Partner Commission (%)',
      pricingNote: 'Average Service Price per Person ($)',
      description: 'Brief overview of your property and what you offer to guides and hikers',
      submitBtn: 'Submit Application',
      submitting: 'Submitting...',
      successAlert: 'Your partnership application has been received! Our Caucasus vendor manager will contact you within 24 hours.',
      activePartnersTitle: 'Active Verified Partners',
      activePartnersSubtitle: 'Local wineries, drivers, and mountain chalets already working with licensed Montera guides',
      verifiedBadge: 'Verified Partner',
      contactPartner: 'Contact',
      types: {
        winery: 'Winery & Tasting Cellar',
        transport: 'Transport',
        accommodation: 'Mountain Lodge / Chalet',
        dining: 'Dining & Mountain Cuisine',
        gear: 'Gear Rental & Outfitter',
        other: 'Other Tourism Service',
      },
    },
    guideStudioPage: {
      heroBadge: 'Guide Studio & Expedition Studio',
      heroTitle: 'Build Curated Caucasus Expeditions with Local Partners',
      heroSubtitle: 'Turn your mountain knowledge into bundled adventure packages: select routes, incorporate local transport, wine tastings, and mountain lodges with automatic escrow payouts.',
      certifications: 'Licenses & Certifications',
      experienceYears: 'Years Guiding',
      completedExpeditions: 'Completed Expeditions',
      hikerRating: 'Hiker Satisfaction',
      aboutGuide: 'About the Mountain Leader',
      portfolioTitle: 'My Expedition Portfolio',
      portfolioSubtitle: 'Active departures crafted and led by this certified guide',
      tourBuilderTitle: 'Expedition Builder Studio',
      tourBuilderSubtitle: 'Create bundled all-inclusive departures in 4 steps',
      step1: '1. Basic Info',
      step2: '2. Integrate Partners',
      step3: '3. Financial Breakdown',
      step4: '4. Publish to Market',
      tourTitle: 'Tour Title',
      tourRegion: 'Region',
      tourType: 'Tour Type',
      difficulty: 'Difficulty',
      durationDays: 'Duration (Days)',
      maxHikers: 'Max Hikers',
      baseGuideFee: 'Base Guide Fee ($)',
      selectPartnersTitle: 'Select Local Partners for This Expedition',
      selectPartnersHelp: 'Select verified partner services to bundle directly into each guest ticket:',
      selectedComponentsTitle: 'Selected Components & Cost',
      componentName: 'Component / Service',
      componentCost: 'Cost ($)',
      financialSummary: 'Financial Breakdown & Escrow Split',
      guideEarnings: 'Guide Earnings (Your Take-Home):',
      partnerCosts: 'Partner Subcontract Costs:',
      platformFee: 'Montera Platform Fee (5%):',
      totalGuestPrice: 'Final All-Inclusive Guest Price (per Person):',
      escrowNote: 'All funds remain securely held in Stripe Escrow until the expedition concludes successfully.',
      publishTourBtn: 'Publish Expedition to Market',
      publishing: 'Publishing...',
      tourPublishedSuccess: 'Tour successfully published and now live for travelers to book!',
    },
    touristMarketPage: {
      heroBadge: 'Tourist Market — All-Inclusive Caucasus Adventures',
      heroTitle: 'Curated Mountain Escapes with Zero Hassle',
      heroSubtitle: 'Certified guide, transfers, wine tastings, and mountain huts all bundled in one ticket with bank-grade escrow protection.',
      filterAll: 'All Tours',
      filterWine: 'Wine & Food',
      filterHiking: 'Hiking & Trekking',
      filter4x4: 'Jeep Tours',
      filterLodge: 'Mountain Lodges',
      perPerson: '/ person',
      allInclusiveBadge: 'All-Inclusive',
      certifiedGuideBadge: 'Certified Guide',
      escrowBadge: 'Escrow Protected',
      whatsIncludedTitle: "What's included in your ticket:",
      viewDetails: 'View Details',
      bookInstantPass: 'Book Experience Pass',
      checkoutTitle: 'Complete Expedition Checkout',
      departureDate: 'Departure Date',
      hikersCount: 'Number of Hikers',
      subtotal: 'Tour Price',
      taxesEscrow: 'Escrow Protection & Insurance',
      totalToPay: 'Total to Pay',
      payWithCard: 'Pay with Card (Stripe Escrow)',
      instantPassNotice: 'Upon payment confirmation, you will receive an instant digital boarding pass with a QR code and guide emergency contacts.',
      noToursFound: 'No tours found in this category.',
      verifiedPass: 'Verified Boarding Pass',
      downloadPass: 'Download Pass',
    },
    home: {
      heroTitle: 'Your expedition',
      heroHighlight: 'starts here',
      heroDesc: 'Kazbegi, Svaneti, Tusheti — led by seasoned local guides, with secure booking and transparent pricing.',
      exploreBtn: 'Explore Tours',
      joinOperatorBtn: 'For Operators & Partners',
      statsOperators: 'Certified Mountain Guides',
      statsTrails: 'Verified Trails',
      statsSuccess: 'Completed Expeditions',
      popularToursTitle: 'Curated Expeditions',
      popularToursDesc: 'Handcrafted itineraries by certified alpine leaders and local family wineries',
      viewAllTours: 'Browse All Tours',
      ecosystemTitle: 'The Montera Ecosystem',
      ecosystemDesc: 'Direct connections between local businesses, certified guides, and adventurers',
      escrowProtected: '100% Escrow Protected',
      kazbegiAlt: '5,047m Kazbegi Peak Alt',
      satisfaction: '4.9 / 5.0 Guest Satisfaction',
      hikesCount: 'hikes',
      locationTag: 'Stepantsminda · Kazbegi',
      altihutTag: 'Gergeti Glacier & Altihut',
      elev: 'Elev.',
      guaranteedDepartures: 'Guaranteed Departures',
      startingFrom: 'Starting from',
      perPerson: '/ person',
      viewTour: 'View Tour',
      specializedPortals: 'Specialized Portals & Pro Hub',
      ecosystemPortalsTitle: 'Ecosystem Portals for Travelers, Operators & Partners',
      ecosystemSubtitle: 'Access curated marketplace packages, B2B supplier networks, and mountain leader studios directly from the header or below.',
      openMarket: 'Open Market',
      partnerPortal: 'Partner Portal',
      guideStudioBtn: 'Guide Studio',
      popular: 'Popular:',
      mapEyebrow: 'Interactive map',
      mapTitle: 'Pick a peak on the map',
      mapDesc: 'Tap a marker to see which expedition starts there.',
      mapHint: 'Tap an orange marker on the map',
      spotsLeft: 'High demand · {n} left',
      spotsOpen: '{n} open',
      nextDeparture: 'Next departure',
      dayToday: 'today',
      quizEyebrow: 'Your expedition',
      quizTitle: 'Find your expedition',
      quizDesc: '3 questions — 20 seconds. We will match a tour to your pace.',
      quizQ1: 'What pace do you want?',
      quizQ2: 'What kind of adventure?',
      quizQ3: 'How many days do you have?',
      quizDay1: '1 day',
      quizDay2: '2–3 days',
      quizDayLong: '4+ days',
      quizRestart: 'Start over',
      quizNoMatch: 'No exact match — closest we found:',
      quizMatch: 'Your expedition:',
      wallEyebrow: 'Travelers talk',
      wallTitle: 'Verified impressions',
      wallDesc: 'Real ratings from completed expeditions.',
      howEyebrow: 'How it works',
      howTitle: 'Three steps to the summit',
      howDesc: 'From booking to trail — everything protected.',
      howS1T: 'Pick your tour',
      howS1D: 'Catalog, map or the 20-second quiz — find your pace.',
      howS2T: 'Pay securely',
      howS2D: 'Money is locked in escrow and released to the guide only after the tour.',
      howS3T: 'Hike and review',
      howS3D: 'Meet your guide, walk the trail and leave a verified review.',
      cancelFree: 'Free cancellation',
      faqT: 'Help',
      faqD: 'Answers to frequent questions — payments, cancellation, safety.',
      faqQ1: 'How does escrow protection work?',
      faqA1: 'Your payment is locked and released to the guide only after the tour completes successfully. If the tour is cancelled — you get a full refund.',
      faqQ2: 'Can I cancel my booking?',
      faqA2: 'Yes — free of charge before the booking deadline. Refunds go back via Stripe within 5–10 business days.',
      faqQ3: 'Are the guides verified?',
      faqA3: 'Yes. Operators provide certification at registration, and reviews can only be written after a completed tour.',
      faqQ4: "What's included in the tour price?",
      faqA4: 'Guide, transfers, stays and every service listed in the "What is included" block on the tour page.',
      faqQ5: 'How do I contact you?',
      faqA5: 'Write to support@montera.com — we reply within 24 hours.',
      faqCta: 'Write to us',
      aboutEyebrow: 'Our mission',
      aboutTitle: 'Mountains belong to everyone — we show the way',
      aboutDesc: 'Montera started with a simple idea: locals know the Caucasus best. We bring guides, wineries and family guesthouses together on one protected platform.',
      aboutCta: 'Become a partner',
    },
    toursPage: {
      title: 'Discover Experiences',
      subtitle: 'Find and book verified departures across 10 distinct adventure and cultural categories.',
      searchPlaceholder: 'Search by title, region, country, or description...',
      allCountries: 'All Countries',
      allCategories: 'All Categories',
      allDifficulties: 'All Difficulties',
      reset: 'Reset',
      experiencesCount: 'experiences',
      sortPriceAsc: 'Sort by Price: Low to High',
      sortPriceDesc: 'Sort by Price: High to Low',
      sortDurationAsc: 'Sort by Duration: Short to Long',
      noToursFound: 'No experiences match your active filters.',
      clearFilters: 'Clear All Filters',
    },
    leaderboardPage: {
      title: 'Hiker Leaderboard',
      subtitle: 'Rankings are calculated strictly from expeditions confirmed by certified mountain operators.',
      confirmedOnly: 'Operator-Confirmed Completions Only',
      rankCol: 'Rank',
      hikerCol: 'Hiker',
      completedCol: 'Completed Tours',
      statusCol: 'Verified Status',
      youRanked: 'You are currently ranked',
      completionsVerified: 'certified tour completions verified',
      notRankedTitle: 'You are not ranked yet.',
      notRankedDesc: 'Book and complete your first guided departure to appear on the official leaderboard.',
      browseToursBtn: 'Browse Tours',
      youBadge: 'YOU',
      verifiedHiker: 'Verified Hiker',
    },
    footer: {
      allRightsReserved: 'All rights reserved.',
      stripeSecured: 'Stripe Secured',
      guideVerified: 'UIAA / GMGA Guide Verified',
      escrowProtected: 'Escrow Protected',
    },
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      confirm: 'Confirm',
      back: 'Back',
      days: 'Days',
      people: 'Hikers',
      currency: 'USD ($)',
      search: 'Search',
      searchPlaceholder: 'Search region, summit, or activity type...',
    },
  },
  ru: {
    nav: {
      brand: 'Montera',
      home: 'Главная',
      browse: 'Туры',
      explore: 'Каталог туров',
      leaderboard: 'Рейтинг хайкеров',
      portals: 'Порталы',
      portalsSubtitle: 'Маркет, B2B и студия',
      hikerRole: 'Хайкер',
      operatorRole: 'Оператор',
      businessRole: 'Бизнес',
      businessDashboard: 'Панель бизнеса',
      myBookings: 'Мои бронирования',
      operatorDashboard: 'Панель гида',
      guestBookings: 'Брони гостей',
      partners: 'Партнёры',
      ledger: 'Эскроу-реестр',
      businessConnect: 'Бизнес-партнёрство',
      guideStudio: 'Студия гида',
      touristMarket: 'Туристический маркет',
      forHikers: 'Для туристов',
      forOperators: 'Для операторов',
      registerAsOperator: 'Регистрация гида / оператора',
      signIn: 'Войти',
      join: 'Регистрация',
      signOut: 'Выйти',
      switchPortal: 'Сменить портал',
      signOutConfirmMessage: 'Вы уверены, что хотите завершить сеанс Montera?',
      operatorLedgerDesc: 'Реестр аудита, выплаты и статус эскроу',
    },
    sections: {
      businessHubTitle: 'Партнёрский центр для бизнеса',
      businessHubDesc: 'Подключите вашу винодельню, джипы или горный отель к сертифицированным гидам и получайте стабильный поток туристов.',
      guideStudioTitle: 'Портфолио гида и студия создания туров',
      guideStudioDesc: 'Профессиональное пространство гида: объединяйте локальных партнёров в комплексные экспедиции «всё включено».',
      touristMarketTitle: 'Туристический маркет — всё включено',
      touristMarketDesc: 'Бронируйте готовые туры с гарантией эскроу: сертифицированный гид, трансферы, дегустации и проживание уже включены.',
    },
    businessPage: {
      heroBadge: 'Портал бизнес-партнёрства',
      heroTitle: 'Станьте официальным партнёром Montera на Кавказе',
      heroSubtitle: 'Если вы владеете винодельней, джипами, горным шале или прокатом снаряжения — присоединяйтесь к Montera и поставляйте свои услуги лицензированным гидам.',
      submitProposal: 'Подать заявку на партнёрство',
      explorePartners: 'Каталог активных партнёров',
      whyPartnerTitle: 'Почему выгодно работать с Montera?',
      whyPartnerSubtitle: 'Гарантированная оплата через эскроу, прямые заказы от гидов и поток международных туристов',
      benefit1Title: 'Прямые включения в туры',
      benefit1Desc: 'Гиды включают ваши объекты в официальные туристические программы.',
      benefit2Title: 'Банковская защита эскроу',
      benefit2Desc: 'Средства бронируются заранее на специальном счёте и выплачиваются вам сразу после оказания услуг.',
      benefit3Title: 'Прозрачная комиссия 5%',
      benefit3Desc: 'Никаких скрытых платежей или платных подписок. Вы сами устанавливаете свои цены.',
      formTitle: 'Форма заявки на партнёрство',
      formSubtitle: 'Наша команда рассмотрит данные в течение 24 часов и добавит ваш объект в базу гидов.',
      companyName: 'Название компании / объекта',
      category: 'Категория услуг',
      contactPerson: 'Контактное лицо',
      phone: 'Телефон',
      email: 'Эл. почта',
      region: 'Регион / Локация (например, Казбеги, Кахети, Сванетия)',
      commission: 'Предполагаемая комиссия (%)',
      pricingNote: 'Средняя стоимость услуги ($)',
      description: 'Краткое описание вашего объекта и услуг для гидов и туристов',
      submitBtn: 'Отправить заявку',
      submitting: 'Отправка...',
      successAlert: 'Заявка успешно принята! Наш менеджер свяжется с вами в течение 24 часов.',
      activePartnersTitle: 'Активные партнёры',
      activePartnersSubtitle: 'Проверенные винодельни, водители и горные отели, уже сотрудничающие с Montera',
      verifiedBadge: 'Проверенный партнёр',
      contactPartner: 'Связаться',
      types: {
        winery: 'Винодельня / Погреб',
        transport: 'Транспорт',
        accommodation: 'Отель / Шале в горах',
        dining: 'Питание и дегустации',
        gear: 'Прокат снаряжения',
        other: 'Другие туристические услуги',
      },
    },
    guideStudioPage: {
      heroBadge: 'Студия горных гидов',
      heroTitle: 'Создавайте экспедиции и объединяйте локальный бизнес',
      heroSubtitle: 'Превратите опыт восхождений в готовый турпакет: выбирайте маршруты, добавляйте проверенный транспорт, дегустации и проживание.',
      certifications: 'Сертификаты и лицензии',
      experienceYears: 'Лет опыта в горах',
      completedExpeditions: 'Проведённых экспедиций',
      hikerRating: 'Оценка туристов',
      aboutGuide: 'О горном гиде',
      portfolioTitle: 'Портфолио экспедиций',
      portfolioSubtitle: 'Активные туры, созданные данным гидом',
      tourBuilderTitle: 'Конструктор туров (Tour Builder Studio)',
      tourBuilderSubtitle: 'Соберите авторский тур за 4 шага',
      step1: '1. Основные параметры',
      step2: '2. Выбор партнёров',
      step3: '3. Калькуляция затрат',
      step4: '4. Публикация и эскроу',
      tourTitle: 'Название тура',
      tourRegion: 'Регион',
      tourType: 'Тип тура',
      difficulty: 'Сложность',
      durationDays: 'Длительность (дни)',
      maxHikers: 'Макс. число участников',
      baseGuideFee: 'Базовый гонорар гида ($)',
      selectPartnersTitle: 'Выберите партнёров для тура',
      selectPartnersHelp: 'Отметьте объекты, услуги которых будут автоматически включены в билет туриста:',
      selectedComponentsTitle: 'Выбранные компоненты и стоимость',
      componentName: 'Компонент / Услуга',
      componentCost: 'Стоимость ($)',
      financialSummary: 'Финансовое распределение эскроу',
      guideEarnings: 'Доход гида (чистыми):',
      partnerCosts: 'Оплата партнёрам:',
      platformFee: 'Комиссия платформы Montera (5%):',
      totalGuestPrice: 'Итоговая цена для туриста (с человека):',
      escrowNote: 'Средства хранятся в эскроу Stripe и выплачиваются автоматически по завершении тура.',
      publishTourBtn: 'Опубликовать тур на маркете',
      publishing: 'Публикация...',
      tourPublishedSuccess: 'Тур успешно опубликован и доступен туристам для бронирования!',
    },
    touristMarketPage: {
      heroBadge: 'Туристический маркет — всё включено',
      heroTitle: 'Готовые горные приключения без скрытых доплат',
      heroSubtitle: 'Никаких хлопот: сертифицированный гид, трансферы, винные дегустации и проверенные горные шале уже включены в каждый билет.',
      filterAll: 'Все туры',
      filterWine: 'Вино и гастрономия',
      filterHiking: 'Горный трекинг',
      filter4x4: 'Джип-туры',
      filterLodge: 'Шале и ночлег в горах',
      perPerson: '/ с человека',
      allInclusiveBadge: 'Всё включено',
      certifiedGuideBadge: 'Сертифицированный гид',
      escrowBadge: 'Эскроу защита',
      whatsIncludedTitle: 'Что включено в ваш билет:',
      viewDetails: 'Подробнее',
      bookInstantPass: 'Забронировать тур',
      checkoutTitle: 'Оформление экспедиционного билета',
      departureDate: 'Дата выезда',
      hikersCount: 'Количество участников',
      subtotal: 'Стоимость тура',
      taxesEscrow: 'Эскроу-гарантия и страховка',
      totalToPay: 'Итого к оплате',
      payWithCard: 'Оплатить картой (Stripe Escrow)',
      instantPassNotice: 'После подтверждения оплаты вы мгновенно получите цифровой посадочный талон с QR-кодом.',
      noToursFound: 'Туров в данной категории не найдено.',
      verifiedPass: 'Подтверждённый посадочный талон',
      downloadPass: 'Скачать билет',
    },
    home: {
      heroTitle: 'Ваша экспедиция',
      heroHighlight: 'начинается здесь',
      heroDesc: 'Казбеги, Сванетия, Тушети — в сопровождении опытных местных гидов, с безопасным бронированием и прозрачными ценами.',
      exploreBtn: 'Смотреть туры',
      joinOperatorBtn: 'Для партнёров и гидов',
      statsOperators: 'Сертифицированных гида',
      statsTrails: 'Уникальных маршрута',
      statsSuccess: 'Успешных экспедиций',
      popularToursTitle: 'Популярные экспедиции',
      popularToursDesc: 'Лучшие маршруты, составленные сертифицированными гидами и семейными винодельнями',
      viewAllTours: 'Все туры',
      ecosystemTitle: 'Трёхсторонняя экосистема Montera',
      ecosystemDesc: 'Прямая связь между локальным бизнесом, профессиональными гидами и туристами',
      escrowProtected: '100% защита эскроу',
      kazbegiAlt: '5,047м пик Казбек',
      satisfaction: '4.9 / 5.0 удовлетворённость',
      hikesCount: 'походов',
      locationTag: 'Степанцминда · Казбеги',
      altihutTag: 'Ледник Гергети и Алтихат',
      elev: 'Высота',
      guaranteedDepartures: 'Гарантированные выезды',
      startingFrom: 'От',
      perPerson: '/ человек',
      viewTour: 'Подробнее о туре',
      specializedPortals: 'Специализированные порталы и про-хаб',
      ecosystemPortalsTitle: 'Порталы экосистемы для туристов, гидов и партнёров',
      ecosystemSubtitle: 'Пакеты туристического маркета, B2B сеть поставщиков и студия гидов доступны в шапке или в карточках ниже.',
      openMarket: 'Открыть маркет',
      partnerPortal: 'Портал партнёров',
      guideStudioBtn: 'Студия гида',
      popular: 'Популярное:',
      mapEyebrow: 'Интерактивная карта',
      mapTitle: 'Выберите вершину на карте',
      mapDesc: 'Нажмите на маркер, чтобы увидеть, какая экспедиция там начинается.',
      mapHint: 'Нажмите на оранжевый маркер на карте',
      spotsLeft: 'Высокий спрос · осталось {n}',
      spotsOpen: 'Свободно · {n}',
      nextDeparture: 'Ближайший выезд',
      dayToday: 'сегодня',
      quizEyebrow: 'Ваша экспедиция',
      quizTitle: 'Найдите свою экспедицию',
      quizDesc: '3 вопроса — 20 секунд. Подберём тур под ваш темп.',
      quizQ1: 'Какой темп вам нужен?',
      quizQ2: 'Какой тип приключения?',
      quizQ3: 'Сколько дней у вас есть?',
      quizDay1: '1 день',
      quizDay2: '2–3 дня',
      quizDayLong: '4+ дней',
      quizRestart: 'Начать заново',
      quizNoMatch: 'Точного совпадения нет — ближайшее:',
      quizMatch: 'Ваша экспедиция:',
      wallEyebrow: 'Говорят туристы',
      wallTitle: 'Проверенные впечатления',
      wallDesc: 'Реальные оценки завершённых экспедиций.',
      howEyebrow: 'Как это работает',
      howTitle: 'Три шага до вершины',
      howDesc: 'От бронирования до тропы — всё под защитой.',
      howS1T: 'Выберите тур',
      howS1D: 'Каталог, карта или 20-секундный квиз — найдите свой темп.',
      howS2T: 'Оплатите безопасно',
      howS2D: 'Средства блокируются в эскроу и перечисляются гиду только после тура.',
      howS3T: 'Идите и оцените',
      howS3D: 'Встретьтесь с гидом, пройдите маршрут и оставьте проверенный отзыв.',
      cancelFree: 'Бесплатная отмена',
      faqT: 'Помощь',
      faqD: 'Ответы на частые вопросы — оплата, отмена, безопасность.',
      faqQ1: 'Как работает эскроу-защита?',
      faqA1: 'Оплата блокируется и перечисляется гиду только после успешного завершения тура. Если тур не состоялся — полный возврат.',
      faqQ2: 'Можно ли отменить бронирование?',
      faqA2: 'Да — бесплатно до дедлайна бронирования. Возврат через Stripe в течение 5–10 рабочих дней.',
      faqQ3: 'Гиды проверены?',
      faqA3: 'Да. Операторы указывают сертификат при регистрации, а отзывы можно оставить только после завершённого тура.',
      faqQ4: 'Что входит в цену тура?',
      faqA4: 'Гид, трансферы, ночлег и все услуги из блока «Что включено» на странице тура.',
      faqQ5: 'Как с вами связаться?',
      faqA5: 'Напишите на support@montera.com — отвечаем в течение 24 часов.',
      faqCta: 'Написать нам',
      aboutEyebrow: 'Наша миссия',
      aboutTitle: 'Горы принадлежат всем — мы показываем путь',
      aboutDesc: 'Montera началась с простой идеи: Кавказ лучше всех знают местные. Мы объединяем гидов, винодельни и семейные гостевые дома на одной защищённой платформе.',
      aboutCta: 'Стать партнёром',
    },
    toursPage: {
      title: 'Каталог экспедиций',
      subtitle: 'Находите и бронируйте проверенные туры в 10 категориях активного и культурного отдыха.',
      searchPlaceholder: 'Поиск по названию, региону, вершине или описанию...',
      allCountries: 'Все страны',
      allCategories: 'Все категории',
      allDifficulties: 'Любая сложность',
      reset: 'Сбросить',
      experiencesCount: 'предложений',
      sortPriceAsc: 'Сначала доступные по цене',
      sortPriceDesc: 'Сначала премиальные',
      sortDurationAsc: 'По длительности: от коротких к длинным',
      noToursFound: 'Туров по заданным фильтрам не найдено.',
      clearFilters: 'Сбросить фильтры',
    },
    leaderboardPage: {
      title: 'Рейтинг хайкеров',
      subtitle: 'Рейтинг формируется исключительно на основе туров, подтверждённых сертифицированными гидами.',
      confirmedOnly: 'Только подтверждённые гидами восхождения',
      rankCol: 'Место',
      hikerCol: 'Хайкер',
      completedCol: 'Пройденных туров',
      statusCol: 'Статус верификации',
      youRanked: 'Ваше текущее место:',
      completionsVerified: 'подтверждённых восхождений',
      notRankedTitle: 'Вы пока не в рейтинге.',
      notRankedDesc: 'Забронируйте и завершите ваш первый поход с сертифицированным гидом, чтобы войти в официальный рейтинг.',
      browseToursBtn: 'Каталог туров',
      youBadge: 'ВЫ',
      verifiedHiker: 'Верифицированный хайкер',
    },
    footer: {
      allRightsReserved: 'Все права защищены.',
      stripeSecured: 'Защищено Stripe',
      guideVerified: 'Сертифицировано UIAA / GMGA',
      escrowProtected: 'Эскроу защита',
    },
    common: {
      loading: 'Загрузка...',
      error: 'Произошла ошибка',
      save: 'Сохранить',
      cancel: 'Отмена',
      delete: 'Удалить',
      confirm: 'Подтвердить',
      back: 'Назад',
      days: 'Дней',
      people: 'Участников',
      currency: 'USD ($)',
      search: 'Поиск',
      searchPlaceholder: 'Поиск региона, вершины или типа активности...',
    },
  },
};
