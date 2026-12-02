import type { Language } from './translations';

export interface LegalSection {
  title: string;
  body: string;
}

export interface LegalDoc {
  title: string;
  updated: string;
  sections: LegalSection[];
}

export const legal: Record<Language, { terms: LegalDoc; privacy: LegalDoc; refunds: LegalDoc }> = {
  ka: {
    terms: {
      title: 'წესები და პირობები',
      updated: 'ბოლო განახლება: 2026',
      sections: [
        {
          title: '1. პლატფორმის როლი',
          body: 'Montera არის მარკეტპლეისი და escrow-შუამავალი: მოგზაურებს ვაკავშირებთ დამოუკიდებელ გიდ-ოპერატორებთან და პარტნიორ ბიზნესებთან. თავად მოგზაურობებს ოპერატორები ატარებენ და მათ ხარისხზე პასუხს ისინი აგებენ.',
        },
        {
          title: '2. ჯავშანი და გადახდა',
          body: 'გადახდა მუშავდება Stripe-ით, ფასები მითითებულია USD-ში. თანხა იბლოკება escrow-ში და ოპერატორს მხოლოდ ტურის წარმატებით დასრულების შემდეგ ერიცხება.',
        },
        {
          title: '3. გაუქმება',
          body: 'ჯავშნის დედლაინამდე გაუქმება უფასოა. დედლაინის შემდეგ მოქმედებს ოპერატორის პირობები; გამოუცხადებლობის შემთხვევაში თანხა არ ბრუნდება.',
        },
        {
          title: '4. ოპერატორების ვალდებულებები',
          body: 'ოპერატორები ვალდებულნი არიან ჰქონდეთ შესაბამისი ლიცენზიები, დაიცვან უსაფრთხოების სტანდარტები და განათავსონ ზუსტი ინფორმაცია მარშრუტის, სირთულისა და ჩართული სერვისების შესახებ.',
        },
        {
          title: '5. რისკი და პასუხისმგებლობა',
          body: 'სამთო მოგზაურობა ბუნებრივ რისკებს შეიცავს (ამინდი, რელიეფი, ფორსმაჟორი). ჯავშნით ადასტურებთ, რომ გაეცანით სირთულეს და დაიცავთ გიდის მითითებებს.',
        },
      ],
    },
    privacy: {
      title: 'კონფიდენციალურობა',
      updated: 'ბოლო განახლება: 2026',
      sections: [
        {
          title: '1. რა მონაცემებს ვაგროვებთ',
          body: 'ანგარიშის მონაცემები (სახელი, ელ-ფოსტა), ჯავშნები, გადახდის ტექნიკური მონაცემები (Stripe-ის მეშვეობით — ბარათის ნომრებს არ ვინახავთ) და ანალიტიკური cookies.',
        },
        {
          title: '2. რისთვის ვიყენებთ',
          body: 'სერვისის მიწოდებისთვის, მხარდაჭერისთვის, უსაფრთხოებისთვის და პროდუქტის გასაუმჯობესებლად. მარკეტინგულ შეტყობინებებს მხოლოდ თანხმობით გამოგიგზავნით.',
        },
        {
          title: '3. გაზიარება',
          body: 'ჯავშნისთვის აუცილებელ მონაცემებს ვუზიარებთ შესაბამის ოპერატორს, გადახდებს — Stripe-ს, ხოლო კანონით მოთხოვნის შემთხვევაში — უფლებამოსილ ორგანოებს.',
        },
        {
          title: '4. თქვენი უფლებები',
          body: 'შეგიძლიათ მოითხოვოთ მონაცემების ნახვა, შესწორება ან წაშლა support@montera.com-ზე მომართვით. პასუხს 30 დღეში გაგცემთ.',
        },
        {
          title: '5. შენახვა და უსაფრთხოება',
          body: 'მონაცემებს ვინახავთ მხოლოდ საჭირო ვადით, დაშიფრულ ინფრასტრუქტურაზე (Firebase), წვდომა შეზღუდულია.',
        },
      ],
    },
    refunds: {
      title: 'დაბრუნების პოლიტიკა',
      updated: 'ბოლო განახლება: 2026',
      sections: [
        {
          title: '1. სრული დაბრუნება',
          body: 'თანხა სრულად ბრუნდება, თუ: ტური ოპერატორმა გააუქმა, ტური არ შედგა, ან ჯავშანი დედლაინამდე გააუქმეთ.',
        },
        {
          title: '2. ვადები',
          body: 'დაბრუნება ხდება იმავე გადახდის მეთოდით, 5–10 სამუშაო დღეში.',
        },
        {
          title: '3. ნაწილობრივი ან უარი',
          body: 'დედლაინის შემდეგ გაუქმებისას მოქმედებს ოპერატორის პირობები; გამოუცხადებლობისას დაბრუნება არ ხდება.',
        },
        {
          title: '4. როგორ მოვითხოვო',
          body: 'გააუქმეთ ჯავშანი "ჩემი ჯავშნების" გვერდიდან ან მოგვწერეთ support@montera.com-ზე ჯავშნის ნომრით.',
        },
        {
          title: '5. დავები',
          body: 'პრობლემის შემთხვევაში მოგვმართეთ ტურიდან 7 დღეში — თითოეულ შემთხვევას ინდივიდუალურად განვიხილავთ.',
        },
      ],
    },
  },
  en: {
    terms: {
      title: 'Terms of Service',
      updated: 'Last updated: 2026',
      sections: [
        {
          title: '1. Platform role',
          body: 'Montera is a marketplace and escrow intermediary connecting travelers with independent guide operators and partner businesses. Tours themselves are run by operators, who are responsible for their quality.',
        },
        {
          title: '2. Bookings & payments',
          body: 'Payments are processed by Stripe; prices are shown in USD. Funds are locked in escrow and released to the operator only after the tour completes successfully.',
        },
        {
          title: '3. Cancellations',
          body: 'Cancellation before the booking deadline is free. After the deadline, operator terms apply; no-shows are non-refundable.',
        },
        {
          title: '4. Operator obligations',
          body: 'Operators must hold relevant licenses, follow safety standards, and publish accurate information about routes, difficulty and included services.',
        },
        {
          title: '5. Risk & liability',
          body: 'Mountain travel involves natural risks (weather, terrain, force majeure). By booking you confirm you reviewed the difficulty and will follow guide instructions.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      updated: 'Last updated: 2026',
      sections: [
        {
          title: '1. Data we collect',
          body: 'Account data (name, email), bookings, technical payment data (via Stripe — we never store card numbers) and analytics cookies.',
        },
        {
          title: '2. How we use it',
          body: 'To deliver the service, provide support, ensure safety and improve the product. Marketing messages only with your consent.',
        },
        {
          title: '3. Sharing',
          body: 'Booking-necessary data goes to the relevant operator, payments to Stripe, and to authorities where required by law.',
        },
        {
          title: '4. Your rights',
          body: 'You may request access, correction or deletion of your data at support@montera.com. We respond within 30 days.',
        },
        {
          title: '5. Storage & security',
          body: 'Data is kept only as long as needed, on encrypted infrastructure (Firebase) with restricted access.',
        },
      ],
    },
    refunds: {
      title: 'Refund Policy',
      updated: 'Last updated: 2026',
      sections: [
        {
          title: '1. Full refund',
          body: 'You get a full refund if: the operator cancelled the tour, the tour did not take place, or you cancelled before the deadline.',
        },
        {
          title: '2. Timeline',
          body: 'Refunds go to the original payment method within 5–10 business days.',
        },
        {
          title: '3. Partial or no refund',
          body: 'After-deadline cancellations follow operator terms; no-shows are non-refundable.',
        },
        {
          title: '4. How to request',
          body: 'Cancel from the My Bookings page or write to support@montera.com with your booking ID.',
        },
        {
          title: '5. Disputes',
          body: 'Contact us within 7 days after the tour — every case is reviewed individually.',
        },
      ],
    },
  },
  ru: {
    terms: {
      title: 'Условия использования',
      updated: 'Обновлено: 2026',
      sections: [
        {
          title: '1. Роль платформы',
          body: 'Montera — маркетплейс и эскроу-посредник, соединяющий туристов с независимыми гидами-операторами и партнёрским бизнесом. Туры проводят операторы, они отвечают за их качество.',
        },
        {
          title: '2. Бронирование и оплата',
          body: 'Оплата обрабатывается Stripe, цены указаны в USD. Средства блокируются в эскроу и перечисляются оператору только после успешного завершения тура.',
        },
        {
          title: '3. Отмена',
          body: 'Отмена до дедлайна бронирования — бесплатно. После дедлайна действуют условия оператора; при неявке возврат не производится.',
        },
        {
          title: '4. Обязанности операторов',
          body: 'Операторы обязаны иметь соответствующие лицензии, соблюдать стандарты безопасности и публиковать точную информацию о маршрутах, сложности и включённых услугах.',
        },
        {
          title: '5. Риски и ответственность',
          body: 'Горные путешествия связаны с природными рисками (погода, рельеф, форс-мажор). Бронируя, вы подтверждаете, что ознакомились со сложностью и будете следовать указаниям гида.',
        },
      ],
    },
    privacy: {
      title: 'Политика конфиденциальности',
      updated: 'Обновлено: 2026',
      sections: [
        {
          title: '1. Какие данные мы собираем',
          body: 'Данные аккаунта (имя, email), бронирования, технические данные платежей (через Stripe — номера карт не храним) и аналитические cookies.',
        },
        {
          title: '2. Как используем',
          body: 'Для оказания услуг, поддержки, безопасности и улучшения продукта. Маркетинговые сообщения — только с вашего согласия.',
        },
        {
          title: '3. Передача данных',
          body: 'Необходимые для брони данные — соответствующему оператору, платежи — Stripe, по требованию закона — уполномоченным органам.',
        },
        {
          title: '4. Ваши права',
          body: 'Вы можете запросить доступ, исправление или удаление данных через support@montera.com. Отвечаем в течение 30 дней.',
        },
        {
          title: '5. Хранение и безопасность',
          body: 'Данные хранятся только необходимый срок, на зашифрованной инфраструктуре (Firebase) с ограниченным доступом.',
        },
      ],
    },
    refunds: {
      title: 'Политика возвратов',
      updated: 'Обновлено: 2026',
      sections: [
        {
          title: '1. Полный возврат',
          body: 'Полный возврат, если: оператор отменил тур, тур не состоялся или вы отменили бронь до дедлайна.',
        },
        {
          title: '2. Сроки',
          body: 'Возврат на исходный способ оплаты в течение 5–10 рабочих дней.',
        },
        {
          title: '3. Частичный возврат или отказ',
          body: 'После дедлайна действуют условия оператора; при неявке возврат не производится.',
        },
        {
          title: '4. Как запросить',
          body: 'Отмените бронь на странице «Мои бронирования» или напишите на support@montera.com с номером брони.',
        },
        {
          title: '5. Споры',
          body: 'Обратитесь в течение 7 дней после тура — каждый случай рассматривается индивидуально.',
        },
      ],
    },
  },
};
