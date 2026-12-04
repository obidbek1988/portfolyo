// ============================================================================
// PORTFOLYO SOZLAMALARI (O'zingizning ma'lumotlaringizni shu yerdan o'zgartiring)
// ============================================================================

const PORTFOLIO_CONFIG = {
  // 1. Shaxsiy ma'lumotlar
  profile: {
    name: "Obidbek Qobilov",
    role: "Informatika O'qituvchisi • AI & Bot Dasturchi",
    badge: "Buyurtmalar uchun ochiq",
    avatarText: "OQ",
    avatarUrl: "",
    telegramUsername: "Obidbek1988",
    portfolioChannelUrl: "https://t.me/informatika_proo",
    bio: "AI loyihalar, ta'lim botlari, informatika taqdimotlari va halol ovoz yig'ish xizmati."
  },

  // 2. Yaratgan mashhur loyihalaringiz (6 ta)
  projects: [
    {
      id: 1,
      title: "Sino Robot (Jarayonda)",
      description: "Sun'iy intellekt va robototexnika bo'yicha innovatsion loyiha. Yaratuvchilar: Boxodir Karimov, Sherzod Karimov (Hashim School direktori) va Obidjon Qobilov (AI innovator).",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
      url: "",
      btnLabel: "⏳ Jarayonda (Tez kunda)",
      tags: ["Jarayonda", "AI Innovatsiya", "Robototexnika"]
    },
    {
      id: 2,
      title: "5 Million Prompter Agent",
      description: "Sun'iy intellekt va prompt muhandisligi bo'yicha aqlli Telegram yordamchi bot.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
      url: "https://t.me/Beshmillionagent2bot",
      btnLabel: "🤖 Botni ochish",
      postUrl: "https://t.me/informatika_proo/597",
      tags: ["Telegram Bot", "AI Agent", "Prompt"]
    },
    {
      id: 2,
      title: "Navoiy-AI.uz",
      description: "O'zbek tilidagi zamonaviy sun'iy intellekt platformasi va @navoiyaibot ekotizimi.",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
      url: "https://navoiy-ai.uz/",
      btnLabel: "🌐 Saytni ochish",
      postUrl: "https://t.me/informatika_proo/377",
      tags: ["Web Sayt", "AI Platforma", "@navoiyaibot"]
    },
    {
      id: 3,
      title: "QuizAI.uz",
      description: "O'quvchilar va ustozlar uchun AI yordamida tezkor test va viktorina tuzish tizimi.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
      url: "https://quizai.uz/",
      btnLabel: "🌐 Saytni ochish",
      postUrl: "https://t.me/informatika_proo/509",
      tags: ["Web Sayt", "Ta'lim", "@quizaiuzbot"]
    },
    {
      id: 4,
      title: "Sertifikat Agent Bot",
      description: "Milliy sertifikat va malaka testlariga tayyorlanish hamda tahlil qilish boti.",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      url: "https://t.me/Sertifikatagentbot",
      btnLabel: "🤖 Botni ochish",
      postUrl: "https://t.me/informatika_proo/535",
      tags: ["Telegram Bot", "Sertifikat", "AI"]
    },
    {
      id: 5,
      title: "BSB & CHSB Agent Bot",
      description: "Maktab o'quvchilari uchun BSB va CHSB nazorat ishlariga tayyorlovchi aqlli bot.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
      url: "https://t.me/bsbchsbagentbot",
      btnLabel: "🤖 Botni ochish",
      postUrl: "https://t.me/informatika_proo/582",
      tags: ["Telegram Bot", "BSB / CHSB", "Maktab"]
    }
  ],

  // 3. Kanallar va Taqdimotlar (Ta'lim bo'limi)
  education: [
    {
      icon: "🎓",
      title: "Kelajak IT To'garagi Kanali",
      subtitle: "O'quvchilar loyihalari, darslar va natijalar (@kelajakittogarakloyiha)",
      buttonText: "Kanalga kirish",
      url: "https://t.me/kelajakittogarakloyiha",
      accent: "#38bdf8"
    },
    {
      icon: "💬",
      title: "Kelajak IT To'garagi Guruhi",
      subtitle: "Savol-javob, muhokama va dars jarayonlari (@kelajakittogarak)",
      buttonText: "Guruhga qo'shilish",
      url: "https://t.me/kelajakittogarak",
      accent: "#10b981"
    },
    {
      icon: "📚",
      title: "Darslik va Loyihalar Kanalim",
      subtitle: "Foydali darsliklar, qo'llanmalar va shaxsiy loyihalar (@obidbek24)",
      buttonText: "Kanalga kirish",
      url: "https://t.me/obidbek24",
      accent: "#818cf8"
    },
    {
      icon: "▶️",
      title: "YouTube Kanalim",
      subtitle: "Informatika va dasturlash bo'yicha bepul video darsliklar",
      buttonText: "YouTube'da ko'rish",
      url: "https://youtube.com/@obidbekqobilovfargonashahar",
      accent: "#ef4444"
    },
    {
      icon: "📊",
      title: "5–11 Sinf Informatika: Yillik Reja & Taqdimotlar",
      subtitle: "Maktab dasturi asosida 5–11 sinflar uchun yillik reja va taqdimotlar",
      buttonText: "Saytda ochish",
      url: "https://navoiy-ai.uz/yillik-reja",
      accent: "#a855f7"
    },
    {
      icon: "💡",
      title: "Kelajak IT To'garagi: Reja, Taqdimot & Davomat",
      subtitle: "To'garak rejasi, amaliy taqdimotlar va elektron davomat tizimi",
      buttonText: "Saytda ochish",
      url: "https://navoiy-ai.uz/togarak",
      accent: "#f59e0b"
    }
  ],

  // 4. Ovoz yig'ib berish xizmati
  votingService: {
    title: "Halol Ovoz Yig'ib Berish Xizmati",
    description: "Open Budget, rasmiy tanlovlar, saytlar va halol Telegram botlarga tez va ishonchli ovoz yig'ib beramiz.",
    ruleTitle: "Qat'iy tamoyilimiz:",
    ruleText: "Qimor, bukmekerlik, yolg'on va shubhali bot/saytlarga mutlaqo ovoz berilmaydi! Faqat halol loyihalar qabul qilinadi.",
    categories: [
      "Open Budget",
      "Telegram Bot (Halol)",
      "Rasmiy Sayt / Tanlov",
      "Boshqa halol loyiha"
    ],
    resultsChannelUrl: "https://t.me/informatika_proo"
  }
};
