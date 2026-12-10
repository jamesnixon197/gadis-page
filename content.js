/*
  ============================================================
  HOW TO EDIT THIS PAGE  (friendly guide)
  ============================================================
  This is the ONLY file you need to change to update the page.

  1. Change the words INSIDE the quotes "like this".
  2. Keep the quotes " " and the commas , exactly where they are.
  3. Most texts come in two languages:
        { id: "Bahasa Indonesia", en: "English" }
     "id" = Indonesian (default), "en" = English. Edit both.
  4. Photos: put your photo in the "images" folder, then change the
     path, e.g.  photo: "images/gadis-hero.jpg"
  5. WhatsApp number: digits only, country code first, no + and no 0.
        0812 3456 7890  becomes  "6281234567890"
  6. Instagram: the name only, without @.
  7. Anything that says "SAMPLE – replace" is placeholder text.
     Replace it with your own before sharing the link.

  RULES TO KEEP (short reminders, details are in README.md):
  - Be clear you are an INDEPENDENT distributor, not Nu Skin itself.
  - No Nu Skin logo or Nu Skin photos. Use your own photos only.
  - No income promises, no earnings figures.
  - No medical or health claims about products.
  ============================================================
*/
window.CONTENT = {
  pageTitle: { id: "Gadis (SAMPLE – replace) – Distributor Independen Nu Skin", en: "Gadis (SAMPLE – replace) – Independent Nu Skin Distributor" },

  name: "Gadis (SAMPLE – replace)",
  whatsappNumber: "6281200000000",   // SAMPLE – replace (digits only, country code first)
  instagram: "sample.replace",        // SAMPLE – replace (without @)

  whatsappMessage: { id: "Halo Kak, saya lihat halaman kamu dan ingin tahu lebih lanjut 😊", en: "Hi! I saw your page and would love to know more 😊" },
  whatsappJoinMessage: { id: "Halo Kak, saya tertarik bergabung dengan tim kamu. Boleh cerita lebih lanjut?", en: "Hi! I'm interested in joining your team. Could you tell me more?" },

  // Small button texts used around the page. Usually no need to change.
  ui: {
    chat: { id: "Chat di WhatsApp", en: "Chat on WhatsApp" },
    chatNow: { id: "Chat sekarang", en: "Chat now" },
    askPrice: { id: "Tanya harga →", en: "Ask for price →" },
    askAbout: { id: "Halo Kak, boleh tanya harga {product}?", en: "Hi! Could I ask the price of {product}?" }
  },

  hero: {
    photo: "images/sample-hero.svg",   // SAMPLE – replace (tall photo, 4:5)
    badge: { id: "Distributor Independen Nu Skin", en: "Independent Nu Skin Distributor" },
    tagline: { id: "Membantu kamu merawat kulit dengan cara yang simpel dan menyenangkan.", en: "Helping you care for your skin in a simple, enjoyable way." }  // SAMPLE – replace
  },

  about: {
    kicker: { id: "Tentang saya", en: "About me" },
    title: { id: "Halo, senang kenal kamu", en: "Hi, lovely to meet you" },
    photo: "images/sample-about.svg",  // SAMPLE – replace (square photo)
    // SAMPLE – replace both paragraphs
    bio: [
      { id: "SAMPLE – replace. Halo! Saya Gadis, distributor independen Nu Skin. Saya suka berbagi rutinitas perawatan kulit yang sederhana dan mudah diikuti.", en: "SAMPLE – replace. Hi! I'm Gadis, an independent Nu Skin distributor. I love sharing simple skincare routines that are easy to follow." },
      { id: "SAMPLE – replace. Saya senang ngobrol santai, jadi tanya apa saja lewat WhatsApp ya.", en: "SAMPLE – replace. I enjoy a relaxed chat, so feel free to ask me anything on WhatsApp." }
    ],
    // SAMPLE – replace
    highlights: [
      { id: "Berbasis di Tangerang / Jakarta", en: "Based in Tangerang / Jakarta" },
      { id: "Ngobrol santai lewat WhatsApp", en: "Relaxed chats over WhatsApp" },
      { id: "Pengiriman ke seluruh Indonesia", en: "Delivery across Indonesia" }
    ]
  },

  // VIDEO (optional): paste a YouTube link or the 11-character ID between the
  // quotes. Leave it "" and the whole video section stays hidden.
  video: {
    kicker: { id: "Kenalan lewat video", en: "Meet me on video" },
    title: { id: "Dengar langsung dari saya", en: "Hear it from me" },
    text: { id: "Video singkat saya memperkenalkan diri.", en: "A short video where I introduce myself." },
    youtubeId: ""
  },

  work: {
    kicker: { id: "Kegiatan saya", en: "My work" },
    title: { id: "Yang saya lakukan", en: "What I do" },
    intro: { id: "SAMPLE – replace. Beberapa hal yang rutin saya lakukan.", en: "SAMPLE – replace. A few things I do regularly." },
    items: [
      { tag: { id: "Acara", en: "Event" }, title: { id: "Sesi perawatan kulit bersama", en: "Group skincare session" }, text: { id: "SAMPLE – replace. Belajar dan mencoba bareng teman-teman.", en: "SAMPLE – replace. Learning and trying things together with friends." }, photo: "images/sample-work-1.svg" },
      { tag: { id: "Konten", en: "Content" }, title: { id: "Tips harian di Instagram", en: "Daily tips on Instagram" }, text: { id: "SAMPLE – replace. Tips singkat yang mudah dipraktikkan.", en: "SAMPLE – replace. Short tips that are easy to try." }, photo: "images/sample-work-2.svg" },
      { tag: { id: "Komunitas", en: "Community" }, title: { id: "Kumpul tim bulanan", en: "Monthly team meet-up" }, text: { id: "SAMPLE – replace. Bertemu, bertukar cerita, saling dukung.", en: "SAMPLE – replace. Meeting up, sharing stories, supporting each other." }, photo: "images/sample-work-3.svg" }
    ]
  },

  // TRIPS RULES: these are HER personal goals only. Never write "you can earn
  // this too" or "join me on this trip". Set show: false to hide the section.
  trips: {
    show: true,
    kicker: { id: "Perjalanan berikutnya", en: "Next trip" },
    title: { id: "Tujuan saya berikutnya", en: "Where I'm heading next" },
    intro: { id: "Dua perjalanan yang sedang saya tuju bersama Nu Skin.", en: "Two Nu Skin trips I'm working towards." },
    items: [
      { place: "Barcelona", label: "Success Trip 2028", image: "images/sample-trip-1.svg" },
      { place: { id: "Venesia", en: "Venice" }, label: "Team Elite Trip 2028", image: "images/sample-trip-2.svg" }
    ],
    note: { id: "Perjalanan ini adalah target pribadi saya, diberikan berdasarkan syarat resmi Nu Skin. Hasil setiap orang berbeda.", en: "These trips are my personal goals, awarded under Nu Skin's official qualification rules. Everyone's results are different." }
  },

  // PRODUCTS RULES: short, descriptive copy only. No medical or health claims
  // (no "cures", "treats", "clinically proven").
  // price: "" shows a green "Ask for price" link that opens WhatsApp.
  products: {
    kicker: { id: "Produk", en: "Products" },
    title: { id: "Produk Nu Skin favorit saya", en: "My favourite Nu Skin products" },
    intro: { id: "Tanya saya lewat WhatsApp untuk harga, stok, dan cara pakai.", en: "Message me on WhatsApp for prices, stock and how to use them." },
    note: { id: "Harga dapat berubah. Hubungi saya untuk info terbaru.", en: "Prices may change. Message me for the latest details." },
    // SAMPLE – replace all four
    items: [
      { name: { id: "Pembersih wajah", en: "Cleanser" }, text: { id: "SAMPLE – replace. Pembersih lembut untuk rutinitas harian.", en: "SAMPLE – replace. A gentle cleanser for a daily routine." }, price: "Rp 000.000 (SAMPLE)", photo: "images/sample-product-1.svg" },
      { name: { id: "Serum", en: "Serum" }, text: { id: "SAMPLE – replace. Serum ringan untuk dipakai setiap hari.", en: "SAMPLE – replace. A light serum for everyday use." }, price: "Rp 000.000 (SAMPLE)", photo: "images/sample-product-2.svg" },
      { name: { id: "Pelembap", en: "Moisturiser" }, text: { id: "SAMPLE – replace. Pelembap dengan tekstur nyaman.", en: "SAMPLE – replace. A moisturiser with a comfortable texture." }, price: "", photo: "images/sample-product-3.svg" },
      { name: { id: "Masker wajah", en: "Face mask" }, text: { id: "SAMPLE – replace. Masker untuk waktu santai di rumah.", en: "SAMPLE – replace. A mask for relaxed time at home." }, price: "", photo: "images/sample-product-4.svg" }
    ]
  },

  // OPPORTUNITY RULES: no income figures, no earnings claims, no "earn",
  // "travel", "financial freedom" or rank/payout numbers. Keep it to the three
  // pillars, what joining involves, and an invite to message her.
  // The Beauty & Health pillar is about habits and routines only, never
  // claims that products improve health.
  opportunity: {
    kicker: { id: "Gabung tim saya", en: "Join my team" },
    title: { id: "Tumbuh dan berkembang bersama tim kami", en: "Grow with our team" },
    intro: { id: "Kalau kamu suka produk ini dan senang berbagi, kita bisa ngobrol tentang bergabung sebagai distributor independen.", en: "If you like these products and enjoy sharing them, we can chat about joining as an independent distributor." },
    // icon options: "sparkle", "people", "flag"
    pillars: [
      { icon: "sparkle", title: { id: "Kecantikan & Kesehatan", en: "Beauty & Health" }, text: { id: "Belajar rutinitas perawatan diri dan kebiasaan sehat bersama tim.", en: "Learn self-care routines and healthy habits together with the team." } },
      { icon: "people", title: { id: "Gaya Hidup", en: "Lifestyle" }, text: { id: "Komunitas yang positif, acara seru, dan teman baru yang saling dukung.", en: "A positive community, fun events and new friends who support each other." } },
      { icon: "flag", title: { id: "Kepemimpinan", en: "Leadership" }, text: { id: "Pelatihan, mentoring, dan rasa percaya diri untuk memimpin dan berbagi.", en: "Training, mentoring and the confidence to lead and share." } }
    ],
    stepsTitle: { id: "Cara mulai", en: "How to start" },
    steps: [
      { title: { id: "Ngobrol santai dulu", en: "Start with a relaxed chat" }, text: { id: "Kita bicara lewat WhatsApp: apa yang kamu cari dan apakah ini cocok untukmu.", en: "We talk on WhatsApp about what you're looking for and whether it suits you." } },
      { title: { id: "Pahami cara kerjanya", en: "Understand how it works" }, text: { id: "Saya jelaskan proses pendaftaran resmi dan aturan Nu Skin Indonesia.", en: "I explain the official sign-up process and Nu Skin Indonesia's rules." } },
      { title: { id: "Mulai dengan dukungan", en: "Start with support" }, text: { id: "Kalau kamu memutuskan bergabung, saya bantu langkah pertamamu.", en: "If you decide to join, I'll help you with your first steps." } }
    ],
    note: { id: "Hasil setiap orang berbeda dan bergantung pada usaha masing-masing. Tidak ada jaminan penghasilan.", en: "Everyone's results are different and depend on their own effort. No income is guaranteed." },
    button: { id: "Tanya tentang bergabung", en: "Ask about joining" }
  },

  contact: {
    kicker: { id: "Kontak", en: "Contact" },
    title: { id: "Yuk, ngobrol", en: "Let's talk" },
    intro: { id: "Cara tercepat menghubungi saya adalah lewat WhatsApp.", en: "The quickest way to reach me is on WhatsApp." }
  },

  // FOOTER RULE: keep this disclaimer. It says this is a personal page, not Nu Skin.
  footer: {
    disclaimer: { id: "Saya adalah Distributor Independen Nu Skin. Ini adalah halaman pribadi saya, bukan situs resmi Nu Skin. Nu Skin adalah merek dagang milik pemiliknya.", en: "I am an Independent Nu Skin Distributor. This is my personal page, not an official Nu Skin website. Nu Skin is a trademark of its respective owner." }
  }
};
