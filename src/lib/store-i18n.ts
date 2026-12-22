import { StoreConfig } from '@/types/store';

export type StoreLocale = 'ko' | 'en' | 'ja';

export interface StoreUiText {
  navProducts: string;
  navUsp: string;
  navAbout: string;
  navPhotoReviews: string;
  navCommunity: string;
  login: string;
  signup: string;
  editProfile: string;
  logout: string;
  loggedOutToast: string;
  regularBenefitBtn: string;
  allCategory: string;
  searchPlaceholder: string;
  clearSearch: string;
  sortRecommended: string;
  sortPriceAsc: string;
  sortDiscountDesc: string;
  onlyInStock: string;
  emptyProducts: string;
  addToCart: string;
  buyNow: string;
  soldOut: string;
  soldOutShort: string;
  originalPriceLabel: string;
  currencyUnit: string;
  customerCenter: string;
  companyNameLabel: string;
  ceoLabel: string;
  businessNoLabel: string;
}

export const STORE_UI_TEXT: Record<StoreLocale, StoreUiText> = {
  ko: {
    navProducts: '쇼핑몰',
    navUsp: '브랜드 특징',
    navAbout: '회사 소개',
    navPhotoReviews: '포토리뷰',
    navCommunity: '커뮤니티',
    login: '로그인',
    signup: '회원가입',
    editProfile: '정보수정',
    logout: '로그아웃',
    loggedOutToast: '로그아웃되었습니다.',
    regularBenefitBtn: '단골 혜택 알림받기',
    allCategory: '전체',
    searchPlaceholder: '상품명, 설명, 키워드 검색...',
    clearSearch: '검색어 지우기',
    sortRecommended: '추천순',
    sortPriceAsc: '낮은가격순',
    sortDiscountDesc: '할인율순',
    onlyInStock: '품절제외',
    emptyProducts: '조건에 맞는 상품이 없습니다.',
    addToCart: '장바구니',
    buyNow: '바로 구매하기',
    soldOut: '일시품절',
    soldOutShort: '품절',
    originalPriceLabel: '정상가',
    currencyUnit: '원',
    customerCenter: '고객센터 / 주문문의',
    companyNameLabel: '상호명',
    ceoLabel: '대표자',
    businessNoLabel: '사업자등록번호',
  },
  en: {
    navProducts: 'Menu',
    navUsp: 'Features',
    navAbout: 'Our Story',
    navPhotoReviews: 'Reviews',
    navCommunity: 'Community',
    login: 'Log in',
    signup: 'Sign up',
    editProfile: 'Profile',
    logout: 'Log out',
    loggedOutToast: 'You have been logged out.',
    regularBenefitBtn: 'Get Member Perks',
    allCategory: 'All',
    searchPlaceholder: 'Search menu, description...',
    clearSearch: 'Clear search',
    sortRecommended: 'Featured',
    sortPriceAsc: 'Price: Low to High',
    sortDiscountDesc: 'Discount',
    onlyInStock: 'In stock only',
    emptyProducts: 'No menu items match your search.',
    addToCart: 'Cart',
    buyNow: 'Order Now',
    soldOut: 'Sold Out',
    soldOutShort: 'Sold Out',
    originalPriceLabel: 'Regular',
    currencyUnit: ' KRW',
    customerCenter: 'Customer Center / Orders',
    companyNameLabel: 'Business',
    ceoLabel: 'Owner',
    businessNoLabel: 'License No.',
  },
  ja: {
    navProducts: 'メニュー',
    navUsp: '特徴',
    navAbout: 'お店紹介',
    navPhotoReviews: '写真レビュー',
    navCommunity: 'コミュニティ',
    login: 'ログイン',
    signup: '会員登録',
    editProfile: '情報修正',
    logout: 'ログアウト',
    loggedOutToast: 'ログアウトしました。',
    regularBenefitBtn: '常連特典を受け取る',
    allCategory: 'すべて',
    searchPlaceholder: 'メニュー名・キーワード検索...',
    clearSearch: '検索をクリア',
    sortRecommended: 'おすすめ順',
    sortPriceAsc: '価格の安い順',
    sortDiscountDesc: '割引率順',
    onlyInStock: '在庫ありのみ',
    emptyProducts: '条件に一致するメニューがありません。',
    addToCart: 'カート',
    buyNow: '今すぐ注文',
    soldOut: '売り切れ',
    soldOutShort: '売切',
    originalPriceLabel: '定価',
    currencyUnit: 'ウォン',
    customerCenter: 'お問い合わせ / ご注文',
    companyNameLabel: '商号',
    ceoLabel: '代表',
    businessNoLabel: '事業者登録番号',
  },
};

export function localizeStoreConfig(baseConfig: StoreConfig, locale: StoreLocale): StoreConfig {
  if (locale === 'ko') return baseConfig;

  if (locale === 'en') {
    const productTranslations: Record<
      string,
      { badge: string; categoryTag: string; name: string; summary: string; description: string }
    > = {
      'prod-tiger-1': {
        badge: 'Signature',
        categoryTag: 'Handmade Gukbap',
        name: 'Handmade Rich Pork Soup (Dwaeji Gukbap)',
        summary: '24-hour milky pork bone broth + handmade domestic pork, chives & spicy dadaegi',
        description:
          'Prepared fresh every morning by simmering domestic pork bones for 24 hours for a deep, clean flavor. Served with handmade chili paste (dadaegi) and seasoned chives. (Sundae, offal & lean pork soup also 9,000 KRW)',
      },
      'prod-tiger-2': {
        badge: 'Best Seller',
        categoryTag: 'Herbal Suyuk',
        name: 'Herbal Handmade Boiled Pork Set (Suyuk Baekban)',
        summary: 'Tender herbal-simmered pork slices + rich bone broth + handmade geotjeori & salted shrimp',
        description:
          'Simmered gently with aromatic herbs for zero gamey odor and melt-in-your-mouth texture. Paired with hot bone broth, crisp handmade napa kimchi, and salted shrimp for a wholesome table.',
      },
      'prod-tiger-3': {
        badge: 'Top Reorder',
        categoryTag: 'Stone-Plate Hot Pot',
        name: 'Spicy Stone-Plate Tripe Hot Pot (Small)',
        summary: 'Hand-cleaned chewy gopchang simmered with secret chili sauce, glass noodles & fresh veggies',
        description:
          'Our beloved dinner signature alongside pork soup! Rich, thick, spicy broth loaded with glass noodles and tender tripe — and unforgettable fried rice at the end. (Large size: 43,000 KRW)',
      },
    };

    const reviewTranslations: Record<string, { author: string; tag: string; content: string }> = {
      'rev-tiger-1': {
        author: 'Kim *ho (Regular)',
        tag: 'Handmade Pork Soup',
        content:
          'The broth is so rich and milky with zero smell! Add the handmade dadaegi and fresh chives and you really are missing out if you skip this place.',
      },
      'rev-tiger-2': {
        author: 'Park *sun',
        tag: 'Herbal Suyuk Set',
        content:
          'The boiled pork is wonderfully tender with a delicate herbal aroma. My parents loved it so much we ordered another set to enjoy at home.',
      },
      'rev-tiger-3': {
        author: 'Lee *woo (VIP)',
        tag: 'Stone-Plate Gopchang',
        content:
          'Incredible hot pot for a gukbap restaurant! Thick spicy broth, chewy tripe, glass noodles, and fried rice at the finish — total perfection.',
      },
    };

    const photoReviewTranslations: Record<
      string,
      { author: string; productName: string; content: string }
    > = {
      'pr-tiger-1': {
        author: 'Kim *ho (Regular)',
        productName: 'Handmade Rich Pork Soup (Dwaeji Gukbap)',
        content: 'Generous pork portions and amazing broth richness. Nothing beats this for a hearty meal!',
      },
      'pr-tiger-2': {
        author: 'Park *sun',
        productName: 'Herbal Handmade Boiled Pork Set (Suyuk Baekban)',
        content: 'Soft juicy suyuk with salted shrimp and fresh kimchi is simply divine. Zero odor guaranteed!',
      },
      'pr-tiger-3': {
        author: 'Lee *woo (VIP)',
        productName: 'Spicy Stone-Plate Tripe Hot Pot (Small)',
        content: 'So cleanly prepped and flavorful — awesome both as a family meal and with drinks in the evening.',
      },
      'pr-tiger-4': {
        author: 'Jung *jin (Regular)',
        productName: 'Handmade Rich Pork Soup (Dwaeji Gukbap)',
        content: 'You can tell every side dish is handmade. Great taste and healthy food just like the owner promises!',
      },
    };

    const faqTranslations: Record<string, { question: string; answer: string }> = {
      'faq-tiger-1': {
        question: 'Are all menu items and side dishes really handmade?',
        answer:
          'Yes! From our 24-hour simmered bone broth and herbal boiled pork to cleaned tripe, chili paste (dadaegi), fresh kimchi, and chive salad, everything is crafted in-house every day.',
      },
      'faq-tiger-2': {
        question: 'Does the delivery kit taste just like dining in?',
        answer:
          'We vacuum-pack freshly cooked broth, meat, and secret sauce with ice packs on the same day. Simply heat in a pot for 5–8 minutes to enjoy the authentic restaurant flavor at home.',
      },
      'faq-tiger-3': {
        question: 'What are your opening hours and holidays?',
        answer:
          'We are open Wednesday through Monday from 08:30 to 22:00, and closed every Tuesday. Feel free to call ahead for group seating or inquiries.',
      },
    };

    return {
      ...baseConfig,
      brand: {
        ...baseConfig.brand,
        name: 'Happy Tiger Gukbap',
        slogan: "You're Missing Out If You Don't Eat Here",
        category: '100% Handmade Pork Soup · Suyuk · Hot Pot',
        heroBadge: 'Everything Handmade · Dine-in & Nationwide Delivery',
        heroTitle: "You're Missing Out If You Don't Eat Here,\nRich Handmade Pork Soup Boiled Daily",
        heroSubtitle:
          'From broth and boiled pork to kimchi and chili paste, everything is handmade! We serve honest flavor and health to every guest who visits.',
        ctaText: 'Explore Signature Menu',
        productSectionBadge: 'HANDMADE SIGNATURE MENU',
        productSectionTitle: 'Happy Tiger Gukbap Top 3 Signatures',
        productSectionSubtitle:
          'Deep milky pork soup, aromatic herbal suyuk set, and spicy stone-plate tripe hot pot — crafted just like in our restaurant.',
        navLabels: {
          products: STORE_UI_TEXT.en.navProducts,
          usp: STORE_UI_TEXT.en.navUsp,
          about: STORE_UI_TEXT.en.navAbout,
          photoReviews: STORE_UI_TEXT.en.navPhotoReviews,
          community: STORE_UI_TEXT.en.navCommunity,
        },
      },
      products: baseConfig.products.map((prod) => {
        const t = productTranslations[prod.id];
        return t ? { ...prod, ...t } : prod;
      }),
      sections: {
        ...baseConfig.sections,
        about: {
          ...baseConfig.sections.about,
          badge: '100% Handmade · Owner Philosophy',
          title: 'Flavor and Health\nfor Every Guest Who Visits..',
          description:
            "At Happy Tiger Gukbap, we never rely on ready-made shortcuts. Every drop of broth, slice of pork, kimchi, and seasoning paste is prepared by hand every morning.\nWith our confidence that you're missing out if you don't try it, we promise heartfelt taste and nourishing health to every visitor.",
          stats: [
            { label: 'Daily Bone Broth', value: '24 hrs' },
            { label: 'Zero Pre-made', value: '100%' },
            { label: 'Regular Return Rate', value: '91.4%' },
          ],
        },
        usp: {
          ...baseConfig.sections.usp,
          title: '3 Reasons Happy Tiger Gukbap Stands Out',
          subtitle: "Traditional Gimhae local expertise combined with our 'everything handmade' promise.",
          items: [
            {
              icon: baseConfig.sections.usp.items[0]?.icon || 'Sparkles',
              title: '100% Handmade from Broth to Kimchi',
              desc: 'We make our pork bone broth, spicy dadaegi paste, fresh kimchi, and seasoned chives in-house every day with zero pre-made mixes.',
            },
            {
              icon: baseConfig.sections.usp.items[1]?.icon || 'ShieldCheck',
              title: 'Odor-Free Herbal Suyuk & Daily Prep',
              desc: 'Selected domestic pork is freshly trimmed daily and simmered with gentle herbs so both seniors and kids can enjoy it comfortably.',
            },
            {
              icon: baseConfig.sections.usp.items[2]?.icon || 'HeartHandshake',
              title: 'From Hearty Lunch Soup to Evening Hot Pot',
              desc: 'Whether stopping in for comforting pork soup or gathering over spicy stone-plate tripe hot pot, every bowl is made with care.',
            },
          ],
        },
        reviews: {
          ...baseConfig.sections.reviews,
          title: 'Real Reviews from Our Regulars',
          subtitle: 'Honest feedback from guests who visit our dining room and reorder delivery sets.',
          items: baseConfig.sections.reviews.items.map((rev) => {
            const t = reviewTranslations[rev.id];
            return t ? { ...rev, ...t } : rev;
          }),
        },
        photoReviews: baseConfig.sections.photoReviews
          ? {
              ...baseConfig.sections.photoReviews,
              title: 'Happy Tiger Gukbap Photo Reviews',
              subtitle: 'Warm, mouth-watering snapshots shared directly by our guests.',
              items: baseConfig.sections.photoReviews.items.map((item) => {
                const t = photoReviewTranslations[item.id];
                return t ? { ...item, ...t } : item;
              }),
            }
          : undefined,
        community: baseConfig.sections.community
          ? {
              ...baseConfig.sections.community,
              title: 'Regular News · Reservations & Inquiries',
              subtitle: "Check today's broth updates, opening hours, group reservations, and takeout inquiries.",
            }
          : undefined,
        faq: {
          ...baseConfig.sections.faq,
          title: 'Dining & Handmade Meal Kit FAQ',
          items: baseConfig.sections.faq.items.map((faq) => {
            const t = faqTranslations[faq.id];
            return t ? { ...faq, ...t } : faq;
          }),
        },
      },
      company: {
        ...baseConfig.company,
        companyName: 'Happy Tiger Gukbap',
        ceoName: 'Tiger Owner',
        address: 'Saman-ro area, Gimhae-si, Gyeongsangnam-do, Korea',
        hours: 'Wed–Mon 08:30 – 22:00 (Closed Tuesdays)',
      },
    };
  }

  // locale === 'ja'
  const productTranslationsJa: Record<
    string,
    { badge: string; categoryTag: string; name: string; summary: string; description: string }
  > = {
    'prod-tiger-1': {
      badge: '看板メニュー',
      categoryTag: '手作りクッパ',
      name: '手作り濃厚テジクッパ（豚スープご飯）',
      summary: '臭みなく24時間煮込んだ白濁豚骨スープ＋国産手作りお肉・ニラ・特製タデギ付き',
      description:
        '毎朝丁寧に下処理した国産豚骨を24時間じっくり煮込み、奥深くすっきりとした旨味に仕上げました。既製品を使わない手作りタデギとニラ和えで、心も体も温まる一杯です。（スンデ・ホルモン・赤身クッパも同じ9,000ウォン）',
    },
    'prod-tiger-2': {
      badge: '人気No.1',
      categoryTag: '漢方スユク',
      name: '漢方手作りスユク白飯定食（茹で豚定食）',
      summary: 'ほのかな漢方の香りで臭みを抑えた柔らかスユク＋濃厚スープ＋手作り浅漬けキムチ・アミの塩辛',
      description:
        '漢方素材を加えて丁寧に茹で上げ、厚切りなのに口の中でとろける柔らかさです。熱々の濃厚スープ、シャキシャキの手作り浅漬けキムチ、アミの塩辛とともにヘルシーな一膳をお楽しみください。',
    },
    'prod-tiger-3': {
      badge: 'リピートNo.1',
      categoryTag: '石焼鍋',
      name: '旨辛石焼手作りコプチャンチョンゴル（小）',
      summary: '毎日手洗いしたプリプリのホルモンと特製辛口ダレ、春雨・野菜が絡む濃厚チョンゴル鍋',
      description:
        'クッパ店でありながら鍋の名店としても評判の隠れ看板メニュー！とろみのある旨辛スープに春雨とホルモンがたっぷり。シメの石焼チャーハンまで絶品です。（大サイズ：43,000ウォン）',
    },
  };

  const reviewTranslationsJa: Record<string, { author: string; tag: string; content: string }> = {
    'rev-tiger-1': {
      author: 'キム・*ホ 様（常連）',
      tag: '手作りテジクッパ',
      content:
        'スープが本当に濃厚で白濁しているのに臭みがゼロ！手作りタデギとニラをたっぷり入れれば、まさにここで食べなきゃ損の味です。',
    },
    'rev-tiger-2': {
      author: 'パク・*ソン 様',
      tag: '漢方スユク白飯',
      content:
        'スユクからほのかに漢方の香りがして、とても柔らかくジューシーでした。両親も大喜びで、家でも食べたくてまた注文しました。',
    },
    'rev-tiger-3': {
      author: 'イ・*ウ 様（VIP）',
      tag: '石焼コプチャン鍋',
      content:
        'クッパ屋さんなのにコプチャン鍋が最高すぎます！濃厚な旨辛スープに春雨とホルモン、最後のチャーハンまで完璧でした。',
    },
  };

  const photoReviewTranslationsJa: Record<
    string,
    { author: string; productName: string; content: string }
  > = {
    'pr-tiger-1': {
      author: 'キム・*ホ 様（常連）',
      productName: '手作り濃厚テジクッパ（豚スープご飯）',
      content: 'お肉もたっぷりでスープの濃度が絶妙です。体も温まり最高の一杯でした！',
    },
    'pr-tiger-2': {
      author: 'パク・*ソン 様',
      productName: '漢方手作りスユク白飯定食（茹で豚定食）',
      content: 'とろとろのスユクにアミの塩辛と浅漬けキムチを合わせると絶品。臭みゼロ認定です！',
    },
    'pr-tiger-3': {
      author: 'イ・*ウ 様（VIP）',
      productName: '旨辛石焼手作りコプチャンチョンゴル（小）',
      content: 'ホルモンの下処理が丁寧で噛みやすく、家族の食事にもお酒のお供にもぴったりです。',
    },
    'pr-tiger-4': {
      author: 'チョン・*ジン 様（常連）',
      productName: '手作り濃厚テジクッパ（豚スープご飯）',
      content: 'おかず一つひとつから手作りの温かさが伝わります。美味しさと健康どちらも大満足！',
    },
  };

  const faqTranslationsJa: Record<string, { question: string; answer: string }> = {
    'faq-tiger-1': {
      question: '本当にメニューもおかずもすべて手作りですか？',
      answer:
        'はい！24時間煮込む豚骨スープから漢方スユク、ホルモンの下処理、特製タデギ、浅漬けキムチ、ニラ和えまで、すべて店内で毎日手作りしています。',
    },
    'faq-tiger-2': {
      question: 'お取り寄せでもお店の味そのまま楽しめますか？',
      answer:
        '当日調理した濃厚スープとお肉、特製タレを衛生的に真空パックし、保冷剤と一緒に発送します。鍋で5〜8分温めるだけでお店の味そのままお楽しみいただけます。',
    },
    'faq-tiger-3': {
      question: '営業時間と定休日はいつですか？',
      answer:
        '午前8時30分から夜10時まで営業しており、毎週火曜日が定休日です。団体予約やお問い合わせはお気軽にお電話ください。',
    },
  };

  return {
    ...baseConfig,
    brand: {
      ...baseConfig.brand,
      name: '幸せなトラのクッパ',
      slogan: 'ここで食べなきゃ損！',
      category: '100%手作りテジクッパ・スユク・コプチャン鍋',
      heroBadge: 'すべて手作り · 店内飲食＆全国配送',
      heroTitle: 'ここで食べなきゃ損！\n毎日じっくり煮込む手作り濃厚スープの一杯',
      heroSubtitle:
        'スープからスユク、キムチ、タデギまですべて手作り！ご来店くださるすべてのお客様に美味しさと健康を込めてお作りします。',
      ctaText: '看板手作りメニューを見る',
      productSectionBadge: 'HANDMADE SIGNATURE MENU',
      productSectionTitle: '幸せなトラのクッパ 看板メニュー3選',
      productSectionSubtitle:
        '臭みのない濃厚テジクッパ、香り高い漢方スユク白飯、旨辛石焼コプチャンチョンゴルまでお店の味そのままご用意しました。',
      navLabels: {
        products: STORE_UI_TEXT.ja.navProducts,
        usp: STORE_UI_TEXT.ja.navUsp,
        about: STORE_UI_TEXT.ja.navAbout,
        photoReviews: STORE_UI_TEXT.ja.navPhotoReviews,
        community: STORE_UI_TEXT.ja.navCommunity,
      },
    },
    products: baseConfig.products.map((prod) => {
      const t = productTranslationsJa[prod.id];
      return t ? { ...prod, ...t } : prod;
    }),
    sections: {
      ...baseConfig.sections,
      about: {
        ...baseConfig.sections.about,
        badge: 'すべて手作り · 店主の哲学',
        title: 'ご来店くださるすべてのお客様に\n美味しさと健康を…',
        description:
          '幸せなトラのクッパでは、スープの一滴、スユクの一切れ、キムチやタデギに至るまで既製品を一切使わず、毎朝丁寧に下処理して仕込んでいます。\n「ここで食べなきゃ損！」という自信を胸に、真心こめた美味しさと安心できる健康をお届けします。',
        stats: [
          { label: '毎日の手作りスープ', value: '24時間' },
          { label: '既製品ゼロ', value: '100%' },
          { label: '常連リピート率', value: '91.4%' },
        ],
      },
      usp: {
        ...baseConfig.sections.usp,
        title: '幸せなトラのクッパが選ばれる3つの理由',
        subtitle: '金海の名店の技に「すべて手作り」のこだわりを加えました。',
        items: [
          {
            icon: baseConfig.sections.usp.items[0]?.icon || 'Sparkles',
            title: 'スープからキムチまで100%手作り',
            desc: '豚骨スープはもちろん、手作りタデギ、浅漬けキムチ、ニラ和えまで既製品を使わず毎日店内で仕込んでいます。',
          },
          {
            icon: baseConfig.sections.usp.items[1]?.icon || 'ShieldCheck',
            title: '臭みゼロ漢方スユク＆丁寧な下処理',
            desc: '厳選した国産豚肉を当日仕込み、ほのかな漢方素材で茹で上げるので、ご年配の方からお子様まで安心です。',
          },
          {
            icon: baseConfig.sections.usp.items[2]?.icon || 'HeartHandshake',
            title: '食事にも晩酌の鍋にもぴったりの一膳',
            desc: '朝・昼の温かいテジクッパから夜の集まりに人気の石焼コプチャン鍋まで、真心込めてお出しします。',
          },
        ],
      },
      reviews: {
        ...baseConfig.sections.reviews,
        title: '常連のお客様からのリアルな口コミ',
        subtitle: 'ご来店後にお取り寄せでもリピートしてくださるお客様の声です。',
        items: baseConfig.sections.reviews.items.map((rev) => {
          const t = reviewTranslationsJa[rev.id];
          return t ? { ...rev, ...t } : rev;
        }),
      },
      photoReviews: baseConfig.sections.photoReviews
        ? {
            ...baseConfig.sections.photoReviews,
            title: '幸せなトラのクッパ 写真レビュー',
            subtitle: 'お客様が投稿してくださった美味しそうな一枚です。',
            items: baseConfig.sections.photoReviews.items.map((item) => {
              const t = photoReviewTranslationsJa[item.id];
              return t ? { ...item, ...t } : item;
            }),
          }
        : undefined,
      community: baseConfig.sections.community
        ? {
            ...baseConfig.sections.community,
            title: '常連だより · ご予約・お問い合わせ',
            subtitle: '本日のスープ状況、営業案内、団体予約・テイクアウトのお問い合わせはこちらへ。',
          }
        : undefined,
      faq: {
        ...baseConfig.sections.faq,
        title: '店舗利用・手作りミールキット FAQ',
        items: baseConfig.sections.faq.items.map((faq) => {
          const t = faqTranslationsJa[faq.id];
          return t ? { ...faq, ...t } : faq;
        }),
      },
    },
    company: {
      ...baseConfig.company,
      companyName: '幸せなトラのクッパ',
      ceoName: 'トラ店主',
      address: '韓国慶尚南道金海市三安路エリア',
      hours: '水〜月 08:30 – 22:00（毎週火曜定休）',
    },
  };
}
