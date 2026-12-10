/* ==========================================================================
   WEDDING DATA — Single source of truth
   --------------------------------------------------------------------------
   Change ONLY this file to adapt the invitation for another couple.
   Every section (hero, countdown, story, schedule, venue, gallery, RSVP…)
   is rendered from this object.
   ========================================================================== */

const WEDDING_DATA = {
  /* ---- General ---------------------------------------------------------- */
  meta: {
    siteTitle: "សិរីមង្គលអាពាហ៍ពិពាហ៍ | ធា សុខនៅ & ផាន់ សុផានណា",
    description:
      "លិខិតអញ្ជើញអេឡិចត្រូនិច — ពិធីមង្គលការរបស់លោក ធា សុខនៅ និងកញ្ញា ផាន់ សុផានណា ថ្ងៃចន្ទ ទី១១ ខែមករា ឆ្នាំ២០២៧ នៅភូមិអង្គ្រង២ ឃុំក្រញូង ស្រុកកំចាយមារ ខេត្តព្រៃវែង។",
  },

  /* ---- Personalized guest links -----------------------------------------
     Map short English slugs to full Khmer guest names for clean URLs:
       https://your-domain.com/to/sok-ratana        (pretty URL via vercel.json)
       https://your-domain.com/?to=sok-ratana       (works on every host)
     Direct names via ?to=ឈ្មោះភ្ញៀវ still work as a fallback for unmapped guests.
     The resolved name is shown on the invitation and pre-filled in RSVP. */
  guest: {
    enabled: true,
    param: "to",            /* query parameter name  */
    pathPrefix: "to",       /* pretty-URL path segment  /to/slug  */
    label: "សូមគោរពអញ្ជើញ",
    inviteeLabel: "ជូនចំពោះ",
    maxLength: 60,
    /* Short ASCII slug (case-insensitive) -> full display name */
    list: {
      "hang-kimheur": "បងប្រុស ហង្ស គឹមហឺ នឹង មនុស្សពិសេស",
      "hun-daravithya": "បងប្រុស ហ៊ុន ដារ៉ាវិទ្យានិង សោជាពិសេស",
      "kmouy-nai": "ក្មួយណៃ និង មនុស្សពិសេស",
      "hin-hour": "លោក ហុីនហួរ និង ភរិយា",
      "at-soknai": "កញ្ញា អាតសុខណៃ និង មនុស្សពិសេស",
      "reaksmey-sreyret": "លោកស្រី រស្មី ស្រីរ៉េត និង ស្វាមី",
      "lin-leakhena": "លោកស្រី លីន លក្ខិណា នឹង ស្វាមី",
      "soe-chaiya": "លោកស្រី សឺ ឆៃយ៉ា និង ស្វាមី",
      "kan-channy": "លោកស្រី កាន់ ចាន់នី និង ស្វាមី",
      "long-sophea": "លោកឡុង សុភា នឹង មនុស្សពិសេស",
      "chan-sreynith": "កញ្ញា ចាន់ ស្រីនិត នឹង មនុស្សពិសេស",
      "seng-laihouy": "កញ្ញា សេង ឡៃហួយ និង មនុស្សពិសេស",
      "song-pisey": "កញ្ញា សុង ពិសី និង មនុស្សពិសេស",
      "sak-vanny": "កញ្ញា សាក់ វណ្ណី នឹង សង្សា",
      "that-thyleu": "លោកស្រី ថាត ធីលឹ នឹង ស្វាមី",
      "lim-panha": "បងប្រុស លឹម បញ្ញា នឹង មនុស្សពិសេស",
      "loch-sreyleak": "លោកស្រី ឡុច ស្រីលក័្ខ នឹង ស្វាមី",
      "ven-sophanith": "ប្អូនស្រី វិន សុផានិត នឹង គូដណ្តឹង",
      "hun-sopanha": "ប្អូនប្រុស ហ៊ុន សុបញ្ញា នឹង មនុស្សពិសេស",
      "ren-rotha": "ប្អូនប្រុស រ៉ែន រដ្ធា នឹង មនុស្សពិសេស",
      "hun-chantra": "ប្អូនប្រុស ហ៊ុន ចន្ត្រា នឹង មនុស្សពិសេស",
      "hang-kimhin": "បងប្រុស ហង់្ស គីមហុីន នឹង ភរិយា",
      "hang-saroun": "បងស្រី ហង់្ស សារួន នឹង ស្វាមី",
      "thy-bunthai": "លោក ធី ប៊ុនថៃ នឹង មនុស្សពិសេស",
      "pak-chengkong": "លោក ប៉ាក់ ឆេងគ័ង នឹង មនុស្សពិសេស",
      "siek-ponleu": "លោក សៀក ពន្លឺ នឹង គូដណ្តឹង",
      "sum-chanpov": "បងស្រី ស៊ុម ចាន់ពៅ និង ស្វាមី",
      "run-socheata": "បងស្រី រុន សុជាតា នឹង ស្វាមី",
      "doeun-kunthea": "បងស្រី ឌឿន គន្ធា នឹង ស្វាមី",
      "doeun-chanthou": "បងស្រី ឌឿន ចន្ធូរ នឹង ស្វាមី",
      "doeun-vanny": "បងស្រី ឌឿន វ៉ាន់នី នឹង មនុស្សពិសេស",
      "leang-kolab": "ប្អូនស្រី លាង កូលាប នឹង ស្វាមី",
      "than-sokun": "ក្មួយស្រី ថាន់ សុគន្ធ នឹង គូដណ្តឹង",
      "roeun-dathi": "ប្អូនប្រុស រើន ដាទិ នឹង មនុស្សពិសេស",
      "hang-vonthor": "ប្អូនប្រុស ហង់្ស វន័្តរ នឹង មនុស្សពិសេស",
      "thou-yura": "លោកស្រី ធូ យូរ៉ា និងស្វាមី",
      "voeun-sokha": "កញ្ញា វឿន សុខា និងគូដណ្ណឹង",
      "doeun-sokroeun": "លោក ឌឿន សុខរឿន និងមនុស្សពិសេស",
      "pho-theara": "លោកស្រី ផូ ធារ៉ានិងស្វាមី",
      "sum-vathana": "បងប្រុស ស៊ុម វឌ្ឍនា និង សោជាពិសេស",
      "la-bopha": "កញ្ញា ឡា បុប្ផា និងមនុស្សពិសេស",
      "houn-vy": "កញ្ញា ហួន វី និងមនុស្សពិសេស",
    },
  },

  /* ---- Couple ----------------------------------------------------------- */
  couple: {
    groom: {
      name: "ធា សុខនៅ",
      nameLatin: "Thea Sokhanov",
      role: "កូនកំលោះ",
      roleEn: "The Groom",
      phone: "012 791 543",
      phoneLatin: "012791543",
      initial: "S",
    },
    bride: {
      name: "វិន សុផាន់ណា",
      nameLatin: "Ven Sophanna",
      role: "កូនក្រមុំ",
      roleEn: "The Bride",
      phone: "098 765 432",
      phoneLatin: "0883366887",
      initial: "N",
    },
  },

  /* ---- Date ------------------------------------------------------------- */
  date: {
    /* ISO string — the countdown ends at the first ceremony (06:00 Cambodia time) */
    iso: "2027-01-11T06:00:00+07:00",
    display: "ថ្ងៃចន្ទ ទី១១ ខែមករា ឆ្នាំ២០២៧",
    displayEn: "Monday · January 11, 2027",
    buddhistEra: "ព.ស.២៥៧០",
  },

  /* ---- Hero ------------------------------------------------------------- */
  hero: {
    blessing: "សិរីមង្គលអាពាហ៍ពិពាហ៍",
    groomPrefix: "លោក",
    bridePrefix: "កញ្ញា",
    ampersand: "&",
    invitation: [
      "សូមគោរពអញ្ជើញ",
      "លោកអ្នកអញ្ជើញចូលរួមជាអធិបតី",
      "ក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ",
    ],
    cta: "បើកលិខិតអញ្ជើញ 💌",
    ctaTarget: "#invitation",
    photo: "images/1.jpg",
    photoAlt: "រូបថតគូស្វាមីភរិយាក្នុងឈុតបុរាណខ្មែរ",
  },

  /* ---- Countdown -------------------------------------------------------- */
  countdown: {
    title: "រាប់ថយក្រោយទៅកាន់ថ្ងៃមង្គលការ",
    titleEn: "Counting Down To Our Big Day",
    labels: {
      days: "ថ្ងៃ",
      hours: "ម៉ោង",
      minutes: "នាទី",
      seconds: "វិនាទី",
    },
    labelsEn: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
    },
    finished: "ថ្ងៃមង្គលការបានមកដល់ហើយ! 🎉",
  },

  /* ---- Couple story ----------------------------------------------------- */
  story: {
    title: "រឿងរ៉ាវស្នេហារបស់យើង",
    titleEn: "Our Love Story",
    items: [
      {
        icon: "🌸",
        year: "២០២៦",
        yearEn: "2026",
        title: "ជំនួបដំបូង",
        titleEn: "First Meeting",
        text: "យើងបានជួបគ្នាដំបូងនៅក្នុងពិធីខួបកំណើតមិត្តភក្តិរួមគ្នា ដោយចៃដន្យដ៏ផ្អែមល្ហែមមួយ។ ស្នាមញញឹមដំបូងនោះ បានក្លាយជាដើមចំណុចនៃរឿងរ៉ាវស្នេហារបស់យើងខ្ញុំ។",
        image: "images/2.jpg",
      },
      {
        icon: "🍽️",
        year: "២០២៦",
        yearEn: "2026",
        title: "កាលបរិច្ឆេទដំបូង",
        titleEn: "First Date",
        text: "លើកដំបូងដែលយើងបានទៅញ៉ាំអាហារជុំគ្នាតែពីរនាក់ នៅភោជនីយដ្ឋានតូចមួយជាប់មាត់ទន្លេ។ ចាប់ពីថ្ងៃនោះមក យើងដឹងថាចង់ចំណាយពេលវេលាជាមួយគ្នាកាន់តែច្រើន។",
        image: "images/3.jpg",
      },
      {
        icon: "💍",
        year: "០៤-៥-២០២៦",
        yearEn: "04-05-2026",
        title: "ពិធីភ្ជាប់ពាក្យ",
        titleEn: "Engagement",
        text: "នៅចំពោះមុខឪពុកម្តាយ និងសាច់ញាតិទាំងសងខាង យើងបានភ្ជាប់ពាក្យជាផ្លូវការ ដោយមានចិត្តរីករាយ និងសេចក្តីស្រឡាញ់យ៉ាងជ្រាលជ្រៅ។",
        image: "images/4.jpg",
      },
      {
        icon: "🤍",
        year: "២០២៧",
        yearEn: "2027",
        title: "ថ្ងៃមង្គលការ",
        titleEn: "Wedding Day",
        text: "ថ្ងៃដ៏ពិសេសបំផុតក្នុងជីវិតរបស់យើង ដែលយើងនឹងចាប់ផ្តើមដំណើរជីវិតថ្មីជាមួយគ្នា ក្រោមពរជ័យពីមនុស្សជាទីស្រឡាញ់ទាំងអស់គ្នា។",
        image: "images/5.jpg",
      },
    ],
  },

  /* ---- Ceremony schedule ------------------------------------------------ */
  schedule: {
    title: "កម្មវិធីមង្គលការ",
    titleEn: "Wedding Ceremony",
    groups: [
      {
        icon: "🌅",
        label: "ពេលព្រឹក",
        labelEn: "Morning",
        events: [
          {
            time: "06:00",
            title: "ពិធីហែជំនូន",
            text: "កូនកំលោះដង្ហែជំនូនទៅកាន់ផ្ទះកូនក្រមុំ តាមប្រពៃណីខ្មែរ",
            icon: "🎁",
          },
          {
            time: "07:00",
            title: "ពិធីក្រុងពាលី",
            text: "បួងសួងគោរពដល់ទេវតារក្សា និងបុព្វការីជន សុំសិរីសួស្តី",
            icon: "🕯️",
          },
          {
            time: "08:00",
            title: "ពិធីសូត្រមន្ត",
            text: "ព្រះសង្ឃសូត្រមន្តជូនពរ និងប្រោះស្រោចទឹកមន្ត",
            icon: "📿",
          },
        ],
      },
      {
        icon: "🌸",
        label: "ពេលរសៀល",
        labelEn: "Afternoon",
        events: [
          {
            time: "14:00",
            title: "ពិធីសែនព្រេន",
            text: "គោរពឪពុកម្តាយ និងញាតិជាន់ខ្ពស់ទាំងសងខាង តាមប្រពៃណី",
            icon: "🙏",
          },
          {
            time: "15:00",
            title: "ពិធីចងដៃ",
            text: "ប្រទានពរ និងចងអំបោះហស្សនាវាស៍ជូនគូស្វាមីភរិយាថ្មី",
            icon: "🎀",
          },
        ],
      },
      {
        icon: "🌙",
        label: "ពេលល្ងាច",
        labelEn: "Evening",
        events: [
          {
            time: "17:30",
            title: "ទទួលភ្ញៀវ",
            text: "សូមគោរពទទួលភ្ញៀវកិត្តិយសទាំងអស់ នៅមុខសាល",
            icon: "🤝",
          },
          {
            time: "18:30",
            title: "ពិធីហូបភោជនាហារ",
            text: "ភោជនាហាររួមគ្នាក្នុងបរិយាកាសរីករាយ និងកក់ក្តៅ",
            icon: "🍽️",
          },
          {
            time: "19:00",
            title: "ពិធីជប់លៀង",
            text: "រាំសប្បាយ និងអបអរសាទរជាមួយគូស្វាមីភរិយាថ្មី",
            icon: "🎉",
          },
        ],
      },
    ],
  },

  /* ---- Venue ------------------------------------------------------------ */
  venue: {
    title: "ទីតាំងរៀបចំពិធី",
    titleEn: "The Venue",
    name: "ទីតាំងពិធីមង្គលការ",
    nameEn: "Wedding Location",
    address: [
      "ភូមិអង្គ្រងទី២ ឃុំក្រញូង",
      "ស្រុកកំចាយមារ",
      "ខេត្តព្រៃវែង ប្រទេសកម្ពុជា",
    ],
    latitude: 11.5921944,
    longitude: 105.6881667,
    notes: [
      { icon: "📍", text: "សូមបើក Google Maps ដើម្បីមើលផ្លូវ" },
    ],
    mapLink: "https://maps.app.goo.gl/qadkgZ3A37qPWLKG8",
    mapButton: "បើក Google Maps 📍",
  },

  /* ---- Gallery ---------------------------------------------------------- */
  gallery: {
    title: "អនុស្សាវរីយ៍របស់យើង",
    titleEn: "Our Moments",
    photos: [
      { src: "images/1.jpg", alt: "រូបថតមង្គលការ 1", caption: "រូបភាព 1" },
      { src: "images/2.jpg", alt: "រូបថតមង្គលការ 2", caption: "រូបភាព 2" },
      { src: "images/3.jpg", alt: "រូបថតមង្គលការ 3", caption: "រូបភាព 3" },
      { src: "images/4.jpg", alt: "រូបថតមង្គលការ 4", caption: "រូបភាព 4" },
      { src: "images/5.jpg", alt: "រូបថតមង្គលការ 5", caption: "រូបភាព 5" },
      { src: "images/7.jpg", alt: "រូបថតមង្គលការ 7", caption: "រូបភាព 7" },
      { src: "images/8.jpg", alt: "រូបថតមង្គលការ 8", caption: "រូបភាព 8" },
      { src: "images/9.jpg", alt: "រូបថតមង្គលការ 9", caption: "រូបភាព 9" },
      { src: "images/10.jpg", alt: "រូបថតមង្គលការ 10", caption: "រូបភាព 10" },
      { src: "images/11.jpg", alt: "រូបថតមង្គលការ 11", caption: "រូបភាព 11" },
      { src: "images/12.jpg", alt: "រូបថតមង្គលការ 12", caption: "រូបភាព 12" },
    ],
  },

  /* ---- Invitation card -------------------------------------------------- */
  invitation: {
    title: "លិខិតអញ្ជើញ",
    titleEn: "The Invitation",
    lines: [
      "យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ",
      "លោកអ្នក និងក្រុមគ្រួសារ",
      "ចូលរួមជាភ្ញៀវកិត្តិយសក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ",
      "ដើម្បីចែករំលែកនូវសេចក្តីស្រឡាញ់",
      "និងអនុស្សាវរីយ៍ដ៏មានតម្លៃជាមួយយើងខ្ញុំ។",
    ],
    signOff: "សូមអរគុណចំពោះកិត្តិយសរបស់លោកអ្នក",
  },

  /* ---- RSVP ------------------------------------------------------------- */
  rsvp: {
    title: "សូមបញ្ជាក់ការចូលរួម",
    titleEn: "RSVP",
    intro: "សូមលោកអ្នកមេត្តាបំពេញទម្រង់ខាងក្រោម ដើម្បីយើងខ្ញុំអាចរៀបចំកន្លែងអង្គុយបានសមរម្យ។",
    fields: {
      name: "ឈ្មោះ",
      namePlaceholder: "សូមបំពេញឈ្មោះរបស់លោកអ្នក",
      phone: "លេខទូរស័ព្ទ",
      phonePlaceholder: "0XX XXX XXXX",
      guests: "ចំនួនភ្ញៀវ",
      guestsPlaceholder: "ចំនួនអ្នកចូលរួម",
      attend: "តើលោកអ្នកអាចចូលរួមបានទេ?",
      attendYes: "✓ ចូលរួម",
      attendNo: "✓ មិនអាចចូលរួម",
    },
    submit: "បញ្ជូនការឆ្លើយតប",
    successTitle: "សូមអរគុណចំពោះការឆ្លើយតប! 🙏",
    successText: "យើងខ្ញុំរំភើបរីករាយណាស់ដែលបានឮដំណឹងពីលោកអ្នក។ សូមជួបគ្នាក្នុងថ្ងៃមង្គលការ!",
    successAgain: "បំពេញម្តងទៀត",
  },

  /* ---- Wishes / Guestbook ---------------------------------------------- */
  wishes: {
    title: "សារជូនពរ",
    titleEn: "Blessings & Wishes",
    intro: "សូមទុកសារជូនពរដល់គូស្វាមីភរិយាថ្មី នៅក្នុងទំព័រនេះ។",
    namePlaceholder: "ឈ្មោះរបស់លោកអ្នក",
    messagePlaceholder: "សូមសរសេរសារជូនពរ...",
    submit: "ផ្ញើរសារជូនពរ",
    empty: "មិនទាន់មានសារជូនពរនៅឡើយទេ — សូមក្លាយជាដំបូង!",
    seed: [
      {
        name: "លោក សុវណ្ណ ភារម្យ",
        message:
          "សូមជូនពរឲ្យគូស្វាមីភរិយាថ្មីមានសេចក្តីសុខ សេចក្តីចម្រើន និងស្នេហាផ្អែមល្ហែមអស់មួយជីវិត! 🙏🌸",
        time: "២ ថ្ងៃមុន",
      },
      {
        name: "អ្នកស្រី ចន្ទ្រា សុខា",
        message:
          "ជូនពរឲ្យប្តីប្រពន្ធថ្មីស្រឡាញ់គ្នារហូតចាស់កោងខ្នង មានសុភមង្គលគ្រប់ពេលវេលា! 💍❤️",
        time: "១ ថ្ងៃមុន",
      },
      {
        name: "លោក ដារ៉ា ប៊ុនធឿន",
        message:
          "សូមឲ្យថ្ងៃមង្គលការនេះ ជាដើមចំណុចនៃជីវិតដ៏ស្រស់បំព្រងរបស់អ្នកទាំងពីរ។ សូមអបអរសាទរ! 🥂✨",
        time: "១២ ម៉ោងមុន",
      },
    ],
  },

  /* ---- Contact ---------------------------------------------------------- */
  contact: {
    title: "ទំនាក់ទំនង",
    titleEn: "Contact Us",
    intro: "សម្រាប់ព័ត៌មានបន្ថែម សូមទាក់ទងមកយើងខ្ញុំផ្ទាល់។",
    callButton: "ហៅទូរស័ព្ទ 📞",
  },

  /* ---- Music ------------------------------------------------------------ */
  music: {
    src: "audio/wedding.wav",
    volume: 0.42,
    labelPlay: "បើកតន្ត្រី",
    labelPause: "បញ្ឈប់តន្ត្រី",
  },

  /* ---- Navigation ------------------------------------------------------- */
  nav: [
    { href: "#home", icon: "🏠", label: "ទំព័រដើម" },
    { href: "#couple", icon: "❤️", label: "គូស្នេហ៍" },
    { href: "#schedule", icon: "📅", label: "កម្មវិធី" },
    { href: "#venue", icon: "📍", label: "ទីតាំង" },
    { href: "#gallery", icon: "📸", label: "រូបភាព" },
    { href: "#rsvp", icon: "💌", label: "RSVP" },
  ],

  /* ---- Footer ----------------------------------------------------------- */
  footer: {
    thanks: "សូមអរគុណសម្រាប់វត្តមាន",
    thanks2: "និងក្តីស្រឡាញ់របស់លោកអ្នក",
    withLove: "With Love ❤️",
      copyright: "© ២០២៧ · សិរីមង្គលអាពាហ៍ពិពាហ៍",
  },
};

/* Expose globally so the app (and console) can read the config */
if (typeof window !== "undefined") window.WEDDING_DATA = WEDDING_DATA;
