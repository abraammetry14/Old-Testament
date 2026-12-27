// Old Testament Master Survey — Interactive Application Logic
(function () {
  const D = window.OT_DATA;
  const AR = window.OT_AR;
  const ARD = window.OT_AR_DETAILS || { nodes: {}, books: {}, judges: [], kingsIsrael: [], kingsJudah: [], prophets: {} };
  let currentZoom = 1;
  let showDeutero = true;
  let seedHighlight = false;
  let typesHighlight = false;
  let darkMode = false;
  let lang = "en";
  let activeEra = "all";
  let maximizeEra = false;
  let lastDrawerOpener = null;
  let tourIndex = -1;

  const TYPE_OF_CHRIST_BOOKS = new Set([
    "genesis", "exodus", "leviticus", "numbers", "joshua", "ruth",
    "1samuel", "psalms", "songofsongs", "isaiah", "jonah", "zechariah", "malachi", "wisdom"
  ]);

  const TOUR_STEPS = [
    {
      era: "origins",
      enTitle: "1. Origins & Patriarchs (~2000 BC)",
      arTitle: "١. البدايات والآباء (~٢٠٠٠ ق.م)",
      enText: "From Creation and the Fall (Gen 3:15), God launches the Messianic Seed Line. He calls Abraham with a threefold covenant: Land, Nation, and Blessing to all nations—leading through Isaac, Jacob (12 tribes), and Joseph into Egypt.",
      arText: "من الخليقة والسقوط (تك ٣: ١٥) يبدأ الله خط نسل الموعد، ويدعو إبراهيم بعهد الإيمان (الأرض والأمة والبركة لكل الأمم)، مروراً بإسحق ويعقوب (الأسباط الـ ١٢) ويوسف في مصر."
    },
    {
      era: "exodus",
      enTitle: "2. Exodus & Torah (1446 – 1406 BC)",
      arTitle: "٢. الخروج والشريعة (١٤٤٦ – ١٤٠٦ ق.م)",
      enText: "God delivers Israel through Moses, the 10 Plagues, the Passover Lamb (Type of Christ), and the Red Sea. At Mt. Sinai He gives the Mosaic Covenant, Tabernacle, and Leviticus—before 40 years of wilderness testing and Moses's farewell in Deuteronomy.",
      arText: "يحرّر الله شعبه بيد موسى عبر الضربات العشر وخروف الفصح والبحر الأحمر، ويعطي العهد وخيمة الاجتماع واللاويين عند سيناء، تليها ٤٠ سنة في البرية ثم تلاوة الشريعة ووداع موسى على جبل نبو."
    },
    {
      era: "judges",
      enTitle: "3. Possessing the Land & Judges (1406 – 1050 BC)",
      arTitle: "٣. امتلاك الأرض والقضاة (١٤٠٦ – ١٠٥٠ ق.م)",
      enText: "Joshua ('Yahweh saves') leads Israel across the Jordan to possess Canaan. Then follow 330 years of the Judges Cycle—sin, oppression, repentance, deliverance—brightened by Ruth and Boaz (Kinsman-Redeemer) in the Messianic lineage.",
      arText: "يقود يشوع («يهوه يخلّص») الشعب عبر الأردن لامتلاك أرض الموعد. ثم تتكرر دورة القضاة لـ ٣٣٠ سنة، وتشرق وسطها قصة راعوث وبوعز (الوليّ الفادي) في نسب المسيح."
    },
    {
      era: "united",
      enTitle: "4. The United Kingdom (1050 – 930 BC)",
      arTitle: "٤. المملكة المتحدة (١٠٥٠ – ٩٣٠ ق.م)",
      enText: "Israel demands a king: Saul begins well but falls; David (man after God's heart) unites the nation, takes Zion, and writes the Psalms; Solomon builds the First Temple and authors Proverbs, Ecclesiastes, and Song of Songs.",
      arText: "يطلب الشعب ملكاً: يبدأ شاول حسناً ثم يسقط؛ ويوحّد داود المملكة ويأخذ حصن صهيون ويكتب المزامير؛ ويبني سليمان الهيكل الأول ويكتب الأمثال والجامعة ونشيد الأنشاد."
    },
    {
      era: "divided",
      enTitle: "5. The Divided Kingdom (930 – 586 BC)",
      arTitle: "٥. المملكة المنقسمة (٩٣٠ – ٥٨٦ ق.م)",
      enText: "In 930 BC the kingdom splits: North (Israel, 10 tribes, all 19 kings evil) falls to Assyria in 722 BC. South (Judah, 2 tribes, 8 good kings including wholehearted Hezekiah & Josiah) carries the Seed Line while God sends the Prophets to call them back.",
      arText: "في ٩٣٠ ق.م تنقسم المملكة: الشمال (إسرائيل، ١٠ أسباط، ١٩ ملكاً أشراراً) يسقط بيد آشور ٧٢٢ ق.م؛ والجنوب (يهوذا، سبطان، ٨ ملوك صالحين أبرزهم حزقيا ويوشيا) يحفظ نسل الموعد وسط رسائل الأنبياء."
    },
    {
      era: "exile",
      enTitle: "6. 70-Year Exile & 3 Return Waves (606 – 430 BC)",
      arTitle: "٦. السبي (٧٠ سنة) و٣ موجات عودة (٦٠٦ – ٤٣٠ ق.م)",
      enText: "Judah enters Babylon in 3 waves (606, 597, 586 BC) for 70 years to repay 490 years of missed Land Sabbaths. Persia conquers Babylon (539), Cyrus issues the decree (536), and the nation returns as ONE LINE in 3 waves: Zerubbabel (Temple), Ezra (Law), Nehemiah (Walls).",
      arText: "تُسبى يهوذا لبابل على ٣ مراحل لـ ٧٠ سنة تعويضاً عن سبوت الأرض. وتستولي فارس على بابل (٥٣٩)، وبمرسوم كورش (٥٣٦) يعود الشعب كخط واحد على ٣ موجات: زربابل (الهيكل)، عزرا (الشريعة)، نحميا (الأسوار)."
    },
    {
      era: "silent",
      enTitle: "7. 400 Silent Years → Birth of Christ (430 – 4 BC)",
      arTitle: "٧. ٤٠٠ سنة صمت ← ميلاد المسيح (٤٣٠ – ٤ ق.م)",
      enText: "After Malachi foretells John the Baptist, empires shift (Greece -> Maccabees -> Rome), the Greek Septuagint (LXX) is translated in Alexandria, and the 4 Jewish Sects form—preparing the fullness of time for Jesus Christ, the Cross, and the Church!",
      arText: "بعد نبوة ملاخي بيوحنا المعمدان تتعاقب الإمبراطوريات (اليونان ← المكابيون ← روما)، وتُترجم السبعينية بالإسكندرية وتتشكل الفرق الأربع—تهيئةً لملء الزمان بميلاد السيد المسيح والصليب والكنيسة!"
    }
  ];

  const EN_UI = {
    appTitle: "Old Testament Master Survey",
    appSubtitle: "Interactive Chart & Course Explorer (OT 1–5 + Master Timeline)",
    navChart: "Master Chart",
    navFoundations: "Foundations & Covenants",
    navEmpires: "Empires Succession",
    navDirectory: "Kings, Judges & Prophets",
    navGallery: "Maps & Visuals",
    navMedia: "Media",
    navStudy: "Study & Quiz",
    navKatamaros: "Katamaros",
    searchPlaceholder: "Search king, book, prophet, event...",
    jumpToEra: "Focus Era:",
    allEras: "All Eras",
    focusEra: "🔍 Maximize Era",
    exitFocus: "↩ Show All Eras",
    traceSeed: "✨ Trace Seed Line",
    deuteroToggle: "+7 Deuterocanonical",
    viewOriginal: "View Master.bmp",
    hideBars: "▲ Hide Bars",
    showControls: "☰ Show Controls",
    fitZoom: "Fit",
    tourBtn: "▶ Story Tour",
    typesBtn: "✝ Types of Christ",
    darkBtn: "🌙",
    lightBtn: "☀️",
    chartHint: "💡 Click any book, event, judge, king, prophet, or border for details + maps + audio. Hover any author (✍) to highlight all books they wrote! Click an Era pill above to highlight or maximize it.",
    chartTitle: "OLD TESTAMENT CHRONOLOGICAL MASTER TIMELINE",
    eternityBefore: "GOD IN ETERNITY BEFORE TIME PLANNED IT ALL (EPH 1:3-14)",
    eternityAfter: "ETERNITY WHEN TIME SHALL BE NO MORE",
    catLaw: "Law",
    catHistory: "History",
    catPoetry: "Poetry & Wisdom",
    catMajor: "Major Prophets",
    catMinor: "Minor Prophets",
    catDeutero: "Deuterocanonical",
    eraOrigins: "Origins & Patriarchs",
    eraExodus: "Exodus & Torah",
    eraJudges: "Conquest & Judges",
    eraUnited: "United Kingdom",
    eraDivided: "Divided Kingdom",
    eraExile: "Exile & Return",
    eraSilent: "400 Silent Years & Christ",
    characters: "Characters",
    keyEvents: "Key Events",
    writtenBy: "By",
    tabLiteral: "📜 Literal / Historical",
    tabMoral: "🧭 Moral / Application",
    tabTypological: "✝ Typological (Christ)",
    courseKeyPoints: "Course Key Points",
    booksWrittenBy: "✍ Books Written by",
    relatedAudio: "🎧 Related Course Audio",
    listenBtn: "▶ Listen",
    visualAid: "🗺️ Course Visuals",
    clickToZoom: "Click to zoom",
    noMatches: "No matches found",
    northLabel: "NORTH (Israel)",
    southLabel: "SOUTH (Judah)",
    foreignLabel: "FOREIGN",
    captivityLabel: "CAPTIVITY",
    postExilicLabel: "POST-EXILIC",
    finalVoiceLabel: "FINAL VOICE",
    exile70: "70 YEARS EXILE",
    silent400: "400 SILENT YEARS",
    christLabel: "CHRIST",
    churchLabel: "The Church"
  };

  function t(key) {
    return lang === "ar" ? (AR.ui[key] || EN_UI[key] || key) : (EN_UI[key] || key);
  }

  function bookName(id) {
    if (lang === "ar" && AR.books[id]) return AR.books[id];
    const b = D.books.find(x => x.id === id);
    return b ? b.name : id;
  }

  function authorName(key) {
    if (lang === "ar" && AR.authors[key]) return AR.authors[key];
    return AUTHOR_BOOKS[key] ? AUTHOR_BOOKS[key].name : key;
  }

  // Multi-Media Visual Aids (Maps + Infographics) for Detail Drawer tabs (1 of N, 2 of N...)
  const NODE_VISUALS = {
    "eternity-before": [
      { label: "TaNaKh Chart", file: "app/assets/tanakh-chart.jpeg", title: "The Books of TaNaKh (Torah, Nevi'im, Ketuvim)" },
      { label: "Master Chart", file: "Master.bmp", title: "Original Master Survey Chart (Tom Elliott)" }
    ],
    "creation-fall": [
      { label: "OT World Map", file: "Picture1.png", title: "The World of the Old Testament" }
    ],
    "abraham-covenant": [
      { label: "Abram's Journey", file: "canvas.png", title: "Abram's Journey to the Promised Land" },
      { label: "Near East Map", file: "03 The Near East During the Time of the Patriarchs.png", title: "The Near East During the Time of the Patriarchs" }
    ],
    "isaac-jacob-egypt": [
      { label: "Joseph to Egypt", file: "Picture3.png", title: "Joseph Betrayed into Egypt" },
      { label: "Jacob to Haran", file: "Picture2.png", title: "Jacob's Journey to Haran" }
    ],
    "exodus-passover": [
      { label: "Passover Type", file: "app/assets/passover-assignment.png", title: "Passover Lamb as a Type of Christ" },
      { label: "Exodus Map", file: "app/assets/exodus-conquest-map.jpg", title: "The Exodus and the Conquest of Canaan (Map)" }
    ],
    "sinai-leviticus": [
      { label: "Tabernacle Camp", file: "app/assets/sinai-tabernacle.jpg", title: "Tabernacle & Pillar of Fire at Mt. Sinai" }
    ],
    "wilderness-deut": [
      { label: "12 Spies Infographic", file: "app/assets/12-spies.jpeg", title: "12 Spies Sent to Scout Canaan" },
      { label: "Exodus Route Map", file: "Moab Amon and Edom.png", title: "Route of Exodus, Moab, Ammon & Edom" },
      { label: "Tabernacle Camp", file: "app/assets/sinai-tabernacle.jpg", title: "Tabernacle & Pillar of Fire in the Wilderness" }
    ],
    "conquest-joshua": [
      { label: "Canaan Map", file: "Gemini_Generated_Image_uwa6hduwa6hduwa6.png", title: "Canaan Before the Conquest of Joshua" },
      { label: "Conquest Routes", file: "app/assets/exodus-conquest-map.jpg", title: "The Exodus and the Conquest of Canaan" }
    ],
    "judges-period": [
      { label: "Judges Cycle", file: "app/assets/judges-cycle.png", title: "The Cycle of the Book of Judges" },
      { label: "Grace & Mercy", file: "app/assets/judges-grace.png", title: "God's Compassion Amid the Judges Cycle (Micah 7:19)" }
    ],
    "united-saul": [
      { label: "Kingdom Map", file: "Gemini_Generated_Image_spfv69spfv69spfv.png", title: "The United Kingdom (Saul, David, Solomon)" }
    ],
    "united-david": [
      { label: "Kingdom Map", file: "Gemini_Generated_Image_spfv69spfv69spfv.png", title: "The United Kingdom (Saul, David, Solomon)" },
      { label: "Repentance (Ps 51)", file: "app/assets/david-repentance.jpeg", title: "The Repentance of King David (Psalm 51)" },
      { label: "Heart Warning", file: "app/assets/david-hardened-heart.jpeg", title: "How Sin Hardens the Heart: A Warning from King David" },
      { label: "Psalm 151 Type", file: "app/assets/david-assignment.png", title: "David as a Type of Christ (Psalm 151)" }
    ],
    "united-solomon": [
      { label: "4 Phases Infographic", file: "app/assets/solomon-journey.png", title: "The Wise King's Journey: Solomon's 4 Phases" },
      { label: "Kingdom Map", file: "Gemini_Generated_Image_spfv69spfv69spfv.png", title: "Solomon's Economic Rule & United Kingdom Map" }
    ],
    "divided-kingdom-split": [
      { label: "Split Overview", file: "Gemini_Generated_Image_zfotj8zfotj8zfot.png", title: "Northern Kingdom (Israel) vs Southern Kingdom (Judah)" },
      { label: "Geography Map", file: "app/assets/divided-kingdom-map.jpeg", title: "Kingdoms of Israel and Judah (Dan & Bethel Sanctuaries)" },
      { label: "19 vs 20 Kings", file: "app/assets/divided-kingdom-prophets.jpeg", title: "The Divided Kingdom & Rise of the Prophets" }
    ],
    "assyrian-captivity": [
      { label: "Deportation Map", file: "app/assets/assyrian-exile-map.jpeg", title: "Assyrian Exile & Resettlement of Samaria Map" },
      { label: "Lost Tribes", file: "app/assets/remnant-return.jpeg", title: "The Lost 10 Tribes vs. The Returning Remnant" }
    ],
    "hezekiah-sennacherib": [
      { label: "Siege of Jerusalem", file: "app/assets/sennacherib-siege.png", title: "Sennacherib's Rabshakeh at Jerusalem's Walls" },
      { label: "Wholehearted Kings", file: "app/assets/kings-assignment.png", title: "Almost Obedient vs Wholehearted Kings" }
    ],
    "babylonian-exile-70": [
      { label: "3 Deportations", file: "Gemini_Generated_Image_g5255qg5255qg525.png", title: "The Three Babylonian Deportations (605, 597, 586 BC)" },
      { label: "ACJPIR Prayer", file: "app/assets/deuteronomic-prayer.png", title: "The Deuteronomic Prayer Pattern of the Exile" }
    ],
    "persia-cyrus-return": [
      { label: "3 Return Waves", file: "app/assets/three-return-waves.jpeg", title: "Restoring Jerusalem: Three Leaders, Three Missions" },
      { label: "Who Returned?", file: "app/assets/remnant-return.jpeg", title: "The Remnant of the Return (Judah, Benjamin, Levites)" },
      { label: "Haggai & Zechariah", file: "app/assets/haggai-zechariah.jpeg", title: "Whose House First? Rebuilding the Temple" }
    ],
    "esther-ezra-nehemiah": [
      { label: "3 Return Waves", file: "app/assets/three-return-waves.jpeg", title: "Wave 1 Zerubbabel • Wave 2 Ezra • Wave 3 Nehemiah" },
      { label: "ACJPIR Prayer", file: "app/assets/deuteronomic-prayer.png", title: "The Deuteronomic Prayer Pattern (Ezra 9 & Neh 1)" }
    ],
    "malachi-silent-years": [
      { label: "Bridge of Empires", file: "app/assets/400-silent-years.jpeg", title: "The 400 Silent Years: A Bridge of Empires" },
      { label: "4 Jewish Sects", file: "app/assets/four-jewish-sects.png", title: "Pharisees, Sadducees, Essenes & Zealots" }
    ],
    "christ-cross-church": [
      { label: "Master Chart", file: "Master.bmp", title: "Fulfillment of the Seed Line in Christ & The Church" }
    ],
    // Book-specific visuals
    "genesis": [
      { label: "Patriarchs Map", file: "03 The Near East During the Time of the Patriarchs.png", title: "The Near East During the Time of the Patriarchs" },
      { label: "Abram's Journey", file: "canvas.png", title: "Abram's Journey to Canaan" },
      { label: "Joseph to Egypt", file: "Picture3.png", title: "Joseph Betrayed into Egypt" }
    ],
    "exodus": [
      { label: "Passover Type", file: "app/assets/passover-assignment.png", title: "Passover Lamb as a Type of Christ" },
      { label: "Exodus Map", file: "app/assets/exodus-conquest-map.jpg", title: "Route of the Exodus" }
    ],
    "leviticus": [
      { label: "Tabernacle Camp", file: "app/assets/sinai-tabernacle.jpg", title: "The Tabernacle at Mount Sinai" }
    ],
    "numbers": [
      { label: "12 Spies", file: "app/assets/12-spies.jpeg", title: "12 Spies Sent to Scout Canaan" },
      { label: "Moab/Ammon/Edom", file: "Moab Amon and Edom.png", title: "Wilderness Route Around Edom, Moab & Ammon" }
    ],
    "deuteronomy": [
      { label: "Plains of Moab Map", file: "Moab Amon and Edom.png", title: "Plains of Moab & Mt. Nebo Before Entering Canaan" },
      { label: "Deuteronomic Prayer", file: "app/assets/deuteronomic-prayer.png", title: "Deuteronomy 28–30 Covenant Theology (ACJPIR)" }
    ],
    "joshua": [
      { label: "Canaan Map", file: "Gemini_Generated_Image_uwa6hduwa6hduwa6.png", title: "Canaan Before the Conquest of Joshua" }
    ],
    "judges": [
      { label: "Judges Cycle", file: "app/assets/judges-cycle.png", title: "The Cycle of the Book of Judges" }
    ],
    "ruth": [
      { label: "Ruth Infographic", file: "app/assets/ruth-story.jpeg", title: "Ruth: Loyalty, Redemption & Royal Lineage" }
    ],
    "2samuel": [
      { label: "David's Repentance", file: "app/assets/david-repentance.jpeg", title: "The Repentance of King David (Psalm 51)" },
      { label: "Heart Warning", file: "app/assets/david-hardened-heart.jpeg", title: "How Sin Hardens the Heart" }
    ],
    "psalms": [
      { label: "Psalm 151 Type", file: "app/assets/david-assignment.png", title: "David & Psalm 151 in Coptic Liturgy" },
      { label: "Psalm 51 Story", file: "app/assets/david-repentance.jpeg", title: "David's Repentance Behind Psalm 51" }
    ],
    "proverbs": [
      { label: "Solomon's 4 Phases", file: "app/assets/solomon-journey.png", title: "The Wise King's Journey: Proverbs & Temple" }
    ],
    "ecclesiastes": [
      { label: "Solomon's 4 Phases", file: "app/assets/solomon-journey.png", title: "Solomon's Late-Life Repentance in Ecclesiastes" }
    ],
    "songofsongs": [
      { label: "Solomon's 4 Phases", file: "app/assets/solomon-journey.png", title: "Solomon Composes Song of Songs" }
    ],
    "1kings": [
      { label: "Divided Kingdom Map", file: "app/assets/divided-kingdom-map.jpeg", title: "Kingdoms of Israel and Judah (1 Kings 12)" },
      { label: "Solomon's 4 Phases", file: "app/assets/solomon-journey.png", title: "1 Kings Ch. 1–11: Solomon's Reign" }
    ],
    "2kings": [
      { label: "19 vs 20 Kings", file: "app/assets/divided-kingdom-prophets.jpeg", title: "Divided Kingdom Decline & Prophets" },
      { label: "Assyrian Exile Map", file: "app/assets/assyrian-exile-map.jpeg", title: "722 BC Assyrian Captivity Map" },
      { label: "3 Deportations", file: "Gemini_Generated_Image_g5255qg5255qg525.png", title: "The Three Babylonian Deportations" }
    ],
    "haggai": [
      { label: "Whose House First?", file: "app/assets/haggai-zechariah.jpeg", title: "Haggai & Zechariah: Rebuild the Temple" }
    ],
    "zechariah": [
      { label: "Whose House First?", file: "app/assets/haggai-zechariah.jpeg", title: "Haggai & Zechariah: Rebuild the Temple" }
    ],
    "ezra": [
      { label: "3 Return Waves", file: "app/assets/three-return-waves.jpeg", title: "Wave 1 Zerubbabel & Wave 2 Ezra" },
      { label: "ACJPIR Prayer", file: "app/assets/deuteronomic-prayer.png", title: "Ezra 9:6–15 Deuteronomic Prayer" }
    ],
    "nehemiah": [
      { label: "3 Return Waves", file: "app/assets/three-return-waves.jpeg", title: "Wave 3 Nehemiah Rebuilds the Walls" },
      { label: "ACJPIR Prayer", file: "app/assets/deuteronomic-prayer.png", title: "Nehemiah 1:5–11 Deuteronomic Prayer" }
    ],
    "daniel": [
      { label: "3 Deportations", file: "Gemini_Generated_Image_g5255qg5255qg525.png", title: "Wave 1 (605 BC): Daniel Taken to Babylon" },
      { label: "ACJPIR Prayer", file: "app/assets/deuteronomic-prayer.png", title: "Daniel 9:4–19 Deuteronomic Prayer" }
    ]
  };

  // Author <-> Book Visual Linking Map (Strictly aligned with Coptic Orthodox Tradition)
  const AUTHOR_BOOKS = {
    moses: { name: "Moses", books: ["genesis", "exodus", "leviticus", "numbers", "deuteronomy"] },
    joshua: { name: "Joshua", books: ["joshua"] },
    samuel: { name: "Samuel", books: ["judges", "ruth", "1samuel"] },
    david: { name: "King David", books: ["psalms"] },
    solomon: { name: "King Solomon", books: ["proverbs", "ecclesiastes", "songofsongs"] },
    jeremiah: { name: "Jeremiah", books: ["jeremiah", "lamentations"] },
    ezra: { name: "Ezra", books: ["ezra", "1chronicles", "2chronicles"] },
    nehemiah: { name: "Nehemiah", books: ["nehemiah"] },
    daniel: { name: "Daniel", books: ["daniel"] },
    ezekiel: { name: "Ezekiel", books: ["ezekiel"] },
    isaiah: { name: "Isaiah", books: ["isaiah"] },
    malachi: { name: "Malachi", books: ["malachi"] }
  };

  // BibleProject Old Testament Book Overview Videos (skipping TaNaK video as requested)
  const BIBLE_PROJECT = {
    genesis: [
      { label: "Genesis 1–11", url: "https://bibleproject.com/videos/genesis-1-11/" },
      { label: "Genesis 12–50", url: "https://bibleproject.com/videos/genesis-12-50/" }
    ],
    exodus: [
      { label: "Exodus 1–18", url: "https://bibleproject.com/videos/exodus-1-18/" },
      { label: "Exodus 19–40", url: "https://bibleproject.com/videos/exodus-19-40/" }
    ],
    leviticus: [{ label: "Leviticus", url: "https://bibleproject.com/videos/leviticus/" }],
    numbers: [{ label: "Numbers", url: "https://bibleproject.com/videos/numbers/" }],
    deuteronomy: [{ label: "Deuteronomy", url: "https://bibleproject.com/videos/deuteronomy/" }],
    joshua: [{ label: "Joshua", url: "https://bibleproject.com/videos/joshua/" }],
    judges: [{ label: "Judges", url: "https://bibleproject.com/videos/judges/" }],
    ruth: [{ label: "Ruth", url: "https://bibleproject.com/videos/ruth/" }],
    "1samuel": [{ label: "1 Samuel", url: "https://bibleproject.com/videos/1-samuel/" }],
    "2samuel": [{ label: "2 Samuel", url: "https://bibleproject.com/videos/2-samuel/" }],
    "1kings": [{ label: "1–2 Kings", url: "https://bibleproject.com/videos/kings/" }],
    "2kings": [{ label: "1–2 Kings", url: "https://bibleproject.com/videos/kings/" }],
    "1chronicles": [{ label: "1–2 Chronicles", url: "https://bibleproject.com/videos/chronicles/" }],
    "2chronicles": [{ label: "1–2 Chronicles", url: "https://bibleproject.com/videos/chronicles/" }],
    ezra: [{ label: "Ezra–Nehemiah", url: "https://bibleproject.com/videos/ezra-nehemiah/" }],
    nehemiah: [{ label: "Ezra–Nehemiah", url: "https://bibleproject.com/videos/ezra-nehemiah/" }],
    esther: [{ label: "Esther", url: "https://bibleproject.com/videos/esther/" }],
    job: [{ label: "Job", url: "https://bibleproject.com/videos/job/" }],
    psalms: [{ label: "Psalms", url: "https://bibleproject.com/videos/psalms/" }],
    proverbs: [{ label: "Proverbs", url: "https://bibleproject.com/videos/proverbs/" }],
    ecclesiastes: [{ label: "Ecclesiastes", url: "https://bibleproject.com/videos/ecclesiastes/" }],
    songofsongs: [{ label: "Song of Songs", url: "https://bibleproject.com/videos/song-of-songs/" }],
    isaiah: [
      { label: "Isaiah 1–39", url: "https://bibleproject.com/videos/isaiah-1-39/" },
      { label: "Isaiah 40–66", url: "https://bibleproject.com/videos/isaiah-40-66/" }
    ],
    jeremiah: [{ label: "Jeremiah", url: "https://bibleproject.com/videos/jeremiah/" }],
    lamentations: [{ label: "Lamentations", url: "https://bibleproject.com/videos/lamentations/" }],
    ezekiel: [
      { label: "Ezekiel 1–33", url: "https://bibleproject.com/videos/ezekiel-1-33/" },
      { label: "Ezekiel 34–48", url: "https://bibleproject.com/videos/ezekiel-34-48/" }
    ],
    daniel: [{ label: "Daniel", url: "https://bibleproject.com/videos/daniel/" }],
    hosea: [{ label: "Hosea", url: "https://bibleproject.com/videos/hosea/" }],
    joel: [{ label: "Joel", url: "https://bibleproject.com/videos/joel/" }],
    amos: [{ label: "Amos", url: "https://bibleproject.com/videos/amos/" }],
    obadiah: [{ label: "Obadiah", url: "https://bibleproject.com/videos/obadiah/" }],
    jonah: [{ label: "Jonah", url: "https://bibleproject.com/videos/jonah/" }],
    micah: [{ label: "Micah", url: "https://bibleproject.com/videos/micah/" }],
    nahum: [{ label: "Nahum", url: "https://bibleproject.com/videos/nahum/" }],
    habakkuk: [{ label: "Habakkuk", url: "https://bibleproject.com/videos/habakkuk/" }],
    zephaniah: [{ label: "Zephaniah", url: "https://bibleproject.com/videos/zephaniah/" }],
    haggai: [{ label: "Haggai", url: "https://bibleproject.com/videos/haggai/" }],
    zechariah: [{ label: "Zechariah", url: "https://bibleproject.com/videos/zechariah/" }],
    malachi: [{ label: "Malachi", url: "https://bibleproject.com/videos/malachi/" }]
  };

  // Verified Direct Coptic Orthodox Commentary & Study PDFs (from ukmidcopts.org/resources/bookstore/bible-study/)
  const FR_TADROS_DIRECT_PDF = {
    genesis: [
      { label: "Commentary on Genesis (PDF)", url: "https://ukmidcopts.org/download/55/" },
      { label: "Christ in Genesis (PDF)", url: "https://ukmidcopts.org/download/331/" }
    ],
    exodus: [
      { label: "Commentary on Exodus (PDF)", url: "https://ukmidcopts.org/download/54/" },
      { label: "Christ in Exodus (PDF)", url: "https://ukmidcopts.org/download/332/" },
      { label: "Ten Commandments Vol. 1", url: "https://ukmidcopts.org/download/6/" },
      { label: "Vol. 2", url: "https://ukmidcopts.org/download/7/" },
      { label: "Vol. 3", url: "https://ukmidcopts.org/download/8/" },
      { label: "Vol. 4", url: "https://ukmidcopts.org/download/9/" }
    ],
    leviticus: [
      { label: "Commentary on Leviticus (PDF)", url: "https://ukmidcopts.org/download/193/" },
      { label: "Christ in Leviticus (PDF)", url: "https://ukmidcopts.org/download/333/" }
    ],
    numbers: [
      { label: "Commentary on Numbers (PDF)", url: "https://ukmidcopts.org/download/245/" },
      { label: "Christ in Numbers (PDF)", url: "https://ukmidcopts.org/download/334/" }
    ],
    deuteronomy: [
      { label: "Commentary on Deuteronomy (PDF)", url: "https://ukmidcopts.org/download/125/" },
      { label: "Christ in Deuteronomy (PDF)", url: "https://ukmidcopts.org/download/335/" }
    ],
    joshua: [
      { label: "Commentary on Joshua (PDF)", url: "https://ukmidcopts.org/download/57/" }
    ],
    judges: [
      { label: "Commentary on Judges (PDF)", url: "https://ukmidcopts.org/download/246/" },
      { label: "Contemplations on Gideon's Life (PDF)", url: "https://ukmidcopts.org/download/347/" }
    ],
    ruth: [
      { label: "Commentary on Ruth (PDF)", url: "https://ukmidcopts.org/download/200/" }
    ],
    "1samuel": [
      { label: "Commentary on 1 Samuel (PDF)", url: "https://ukmidcopts.org/download/51/" }
    ],
    "2samuel": [
      { label: "Commentary on 2 Samuel (PDF)", url: "https://ukmidcopts.org/download/52/" },
      { label: "Christ in 2 Samuel (PDF)", url: "https://ukmidcopts.org/download/336/" }
    ],
    "1kings": [
      { label: "Commentary on 1 Kings (PDF)", url: "https://ukmidcopts.org/download/247/" }
    ],
    "2kings": [
      { label: "Commentary on 2 Kings (PDF)", url: "https://ukmidcopts.org/download/248/" }
    ],
    "1chronicles": [
      { label: "Commentary on 1 Chronicles (PDF)", url: "https://ukmidcopts.org/download/249/" },
      { label: "The Prayer of Jabez (PDF)", url: "https://ukmidcopts.org/download/340/" }
    ],
    "2chronicles": [
      { label: "Commentary on 2 Chronicles (PDF)", url: "https://ukmidcopts.org/download/250/" }
    ],
    ezra: [
      { label: "Commentary on Ezra (PDF)", url: "https://ukmidcopts.org/download/251/" }
    ],
    nehemiah: [
      { label: "Commentary on Nehemiah (PDF)", url: "https://ukmidcopts.org/download/252/" },
      { label: "Contemplations on Nehemiah (PDF)", url: "https://ukmidcopts.org/download/348/" }
    ],
    esther: [
      { label: "Commentary on Esther (PDF)", url: "https://ukmidcopts.org/download/253/" },
      { label: "The Prayer of Queen Esther (PDF)", url: "https://ukmidcopts.org/download/337/" }
    ],
    job: [
      { label: "Commentary on Job (PDF)", url: "https://ukmidcopts.org/download/254/" }
    ],
    psalms: [
      { label: "Commentary on Psalms Part 1 (PDF)", url: "https://ukmidcopts.org/download/255/" },
      { label: "Commentary on Psalms Part 2 (PDF)", url: "https://ukmidcopts.org/download/256/" },
      { label: "Contemplations on Psalm 3 (PDF)", url: "https://ukmidcopts.org/download/18/" },
      { label: "Contemplations on Psalm 19 (20) (PDF)", url: "https://ukmidcopts.org/download/160/" },
      { label: "Compline Psalms Contemplations (PDF)", url: "https://ukmidcopts.org/download/161/" }
    ],
    proverbs: [
      { label: "Commentary on Proverbs (PDF)", url: "https://ukmidcopts.org/download/257/" }
    ],
    ecclesiastes: [
      { label: "Commentary on Ecclesiastes (PDF)", url: "https://ukmidcopts.org/download/258/" }
    ],
    songofsongs: [
      { label: "Commentary on Song of Solomon (PDF)", url: "https://ukmidcopts.org/download/59/" }
    ],
    isaiah: [
      { label: "Commentary on Isaiah (PDF)", url: "https://ukmidcopts.org/download/56/" },
      { label: "Delightful Journey with Isaiah (PDF)", url: "https://ukmidcopts.org/download/338/" }
    ],
    jeremiah: [
      { label: "Commentary on Jeremiah (PDF)", url: "https://ukmidcopts.org/download/259/" }
    ],
    lamentations: [
      { label: "Commentary on Lamentations (PDF)", url: "https://ukmidcopts.org/download/260/" }
    ],
    ezekiel: [
      { label: "Commentary on Ezekiel (PDF)", url: "https://ukmidcopts.org/download/186/" }
    ],
    daniel: [
      { label: "Commentary on Daniel (PDF)", url: "https://ukmidcopts.org/download/53/" },
      { label: "Daniel the Beloved Man (PDF)", url: "https://ukmidcopts.org/download/349/" }
    ],
    hosea: [
      { label: "Commentary on Hosea (PDF)", url: "https://ukmidcopts.org/download/190/" }
    ],
    joel: [
      { label: "Commentary on Joel (PDF)", url: "https://ukmidcopts.org/download/191/" }
    ],
    amos: [
      { label: "Commentary on Amos (PDF)", url: "https://ukmidcopts.org/download/261/" }
    ],
    obadiah: [
      { label: "Commentary on Obadiah (PDF)", url: "https://ukmidcopts.org/download/197/" }
    ],
    jonah: [
      { label: "Commentary on Jonah (PDF)", url: "https://ukmidcopts.org/download/192/" },
      { label: "Christ in Jonah (PDF)", url: "https://ukmidcopts.org/download/339/" },
      { label: "Contemplations on Jonah (PDF)", url: "https://ukmidcopts.org/download/3/" }
    ],
    micah: [
      { label: "Commentary on Micah (PDF)", url: "https://ukmidcopts.org/download/195/" }
    ],
    nahum: [
      { label: "Commentary on Nahum (PDF)", url: "https://ukmidcopts.org/download/196/" }
    ],
    habakkuk: [
      { label: "Commentary on Habakkuk (PDF)", url: "https://ukmidcopts.org/download/262/" }
    ],
    zephaniah: [
      { label: "Commentary on Zephaniah (PDF)", url: "https://ukmidcopts.org/download/202/" }
    ],
    malachi: [
      { label: "Commentary on Malachi (PDF)", url: "https://ukmidcopts.org/download/194/" }
    ]
  };

  // Saint Peter & Saint Andrew Coptic Orthodox Church (spsa.church/bible/) — ALL 46 OT Books!
  const SPSA_LINKS = {
    genesis: "https://spsa.church/bible/genesis/",
    exodus: "https://spsa.church/bible/exodus/",
    leviticus: "https://spsa.church/bible/leviticus/",
    numbers: "https://spsa.church/bible/numbers/",
    deuteronomy: "https://spsa.church/bible/deuteronomy/",
    joshua: "https://spsa.church/bible/joshua/",
    judges: "https://spsa.church/bible/judges/",
    ruth: "https://spsa.church/bible/ruth/",
    "1samuel": "https://spsa.church/bible/1-samuel/",
    "2samuel": "https://spsa.church/bible/2-samuel/",
    "1kings": "https://spsa.church/bible/1-kings/",
    "2kings": "https://spsa.church/bible/2-kings/",
    "1chronicles": "https://spsa.church/bible/1-chronicles/",
    "2chronicles": "https://spsa.church/bible/2-chronicles/",
    ezra: "https://spsa.church/bible/ezra/",
    nehemiah: "https://spsa.church/bible/nehemiah/",
    esther: "https://spsa.church/bible/esther/",
    job: "https://spsa.church/bible/job/",
    psalms: "https://spsa.church/bible/psalms/",
    proverbs: "https://spsa.church/bible/proverbs/",
    ecclesiastes: "https://spsa.church/bible/ecclesiastes/",
    songofsongs: "https://spsa.church/bible/song-of-solomon/",
    isaiah: "https://spsa.church/bible/isaiah/",
    jeremiah: "https://spsa.church/bible/jeremiah/",
    lamentations: "https://spsa.church/bible/lamentations/",
    ezekiel: "https://spsa.church/bible/ezekiel/",
    daniel: "https://spsa.church/bible/daniel/",
    hosea: "https://spsa.church/bible/hosea/",
    joel: "https://spsa.church/bible/joel/",
    amos: "https://spsa.church/bible/amos/",
    obadiah: "https://spsa.church/bible/obadiah/",
    jonah: "https://spsa.church/bible/jonah/",
    micah: "https://spsa.church/bible/micah/",
    nahum: "https://spsa.church/bible/nahum/",
    habakkuk: "https://spsa.church/bible/habakkuk/",
    zephaniah: "https://spsa.church/bible/zephaniah/",
    haggai: "https://spsa.church/bible/haggai/",
    zechariah: "https://spsa.church/bible/zechariah/",
    malachi: "https://spsa.church/bible/malachi/",
    tobit: "https://spsa.church/bible/tobit/",
    judith: "https://spsa.church/bible/judith/",
    wisdom: "https://spsa.church/bible/wisdom/",
    sirach: "https://spsa.church/bible/sirach/",
    baruch: "https://spsa.church/bible/baruch/",
    "1maccabees": "https://spsa.church/bible/1-maccabees/",
    "2maccabees": "https://spsa.church/bible/2-maccabees/"
  };

  // Coptic Orthodox Patristic Commentary Links (Catena Bible book-specific slugs)
  const CATENA_SLUG = {
    genesis: "gn", exodus: "ex", leviticus: "lv", numbers: "nm", deuteronomy: "dt",
    joshua: "jos", judges: "jgs", ruth: "ru", "1samuel": "1sm", "2samuel": "2sm",
    "1kings": "1kgs", "2kings": "2kgs", "1chronicles": "1chr", "2chronicles": "2chr",
    ezra: "ezr", nehemiah: "neh", esther: "est", job: "jb", psalms: "ps",
    proverbs: "prv", ecclesiastes: "eccl", songofsongs: "sg", isaiah: "is",
    jeremiah: "jer", lamentations: "lam", ezekiel: "ez", daniel: "dn",
    hosea: "hos", joel: "jl", amos: "am", obadiah: "ob", jonah: "jon",
    micah: "mi", nahum: "na", habakkuk: "hb", zephaniah: "zep",
    haggai: "hg", zechariah: "zec", malachi: "mal",
    tobit: "tb", judith: "jdt", wisdom: "wis", sirach: "sir", baruch: "bar",
    "1maccabees": "1mc", "2maccabees": "2mc"
  };

  // Coptic Orthodox Liturgical Usage (When each book is read/prayed in the Church)
  const COPTIC_LITURGY = {
    genesis: { en: "Great Fast Prophecies • Holy Pascha Week • Nativity & Epiphany Paramoun", ar: "نبوات الصوم الكبير • أسبوع البصخة المقدسة • برمون الميلاد والغطاس" },
    exodus: { en: "Midnight Praises (1st Hoos — Ex 15) • Great Fast • Holy Pascha & Covenant Thursday", ar: "التسبحة (الهوس الأول — خر ١٥) • الصوم الكبير • البصخة وخميس العهد" },
    leviticus: { en: "Holy Pascha Week (Covenant Thursday & Good Friday) • Great Fast", ar: "أسبوع البصخة المقدسة (خميس العهد والجمعة العظيمة) • الصوم الكبير" },
    numbers: { en: "Holy Pascha Week • Great Fast • Feast of the Cross", ar: "أسبوع البصخة المقدسة • الصوم الكبير • عيد الصليب" },
    deuteronomy: { en: "Great Fast Prophecies • Holy Pascha Week • Bright Saturday (Apocalypse Night)", ar: "نبوات الصوم الكبير • أسبوع البصخة • سبت الفرح (ليلة أبوغالمسيس)" },
    joshua: { en: "Great Fast Prophecies • Holy Pascha Week", ar: "نبوات الصوم الكبير • أسبوع البصخة المقدسة" },
    judges: { en: "Kiahk & Theotokia (Gideon's Fleece Typology) • Feast of the Cross", ar: "كيهك والثيؤطوكيات (جزة جدعون) • عيد الصليب" },
    ruth: { en: "Kiahk & Nativity Season (Messianic Genealogy)", ar: "شهر كيهك وموسم الميلاد (نسب السيد المسيح)" },
    "1samuel": { en: "Bright Saturday (Hannah's Prayer — 1 Sam 2) • Great Fast • Pascha Week", ar: "سبت الفرح (صلاة حنة — ١صم ٢) • الصوم الكبير • البصخة" },
    "2samuel": { en: "Great Fast • Holy Pascha Week • Davidic Canticles", ar: "الصوم الكبير • أسبوع البصخة المقدسة • تسبحة داود" },
    "1kings": { en: "Great Fast Prophecies • Feast of the Cross • Pascha Week", ar: "نبوات الصوم الكبير • عيد الصليب • أسبوع البصخة" },
    "2kings": { en: "Great Fast Prophecies • Holy Pascha Week", ar: "نبوات الصوم الكبير • أسبوع البصخة المقدسة" },
    "1chronicles": { en: "Temple Worship & Liturgical Praise Heritage", ar: "تراث تسبيح الهيكل والليتورجيا" },
    "2chronicles": { en: "Great Fast Prophecies • Bright Saturday (Prayer of Manasseh)", ar: "نبوات الصوم الكبير • سبت الفرح (صلاة منسى)" },
    ezra: { en: "Great Fast & Repentance / Restoration Readings", ar: "قراءات الصوم الكبير والتوبة والتجديد" },
    nehemiah: { en: "Great Fast & Repentance / Intercession Readings", ar: "قراءات الصوم الكبير والتوبة والشفاعة" },
    esther: { en: "Fast of Nineveh & Great Fast (Deliverance & Fasting)", ar: "صوم يونان والصوم الكبير (الصوم والنجاة)" },
    job: { en: "Great Fast Prophecies (Daily!) • Holy Pascha Week (Job Wednesday)", ar: "نبوات الصوم الكبير (يومياً!) • أسبوع البصخة (أربعاء أيوب)" },
    psalms: { en: "Daily Agpeya (7 Hours) • Every Liturgy • Tasbeha (2nd & 4th Hoos) • Bright Saturday (Ps 151)", ar: "الأجبية اليومية (٧ صلوات) • كل قداس • التسبحة (الهوس ٢ و٤) • سبت الفرح (مز ١٥١)" },
    proverbs: { en: "Great Fast Prophecies (Daily!) • Holy Pascha Week", ar: "نبوات الصوم الكبير (يومياً!) • أسبوع البصخة المقدسة" },
    ecclesiastes: { en: "Great Fast & Repentance Contemplations", ar: "تأملات الصوم الكبير والتوبة" },
    songofsongs: { en: "Kiahk (Theotokia Typology of St. Mary) • Holy Pascha Week", ar: "تسابيح كيهك (رموز العذراء مريم) • أسبوع البصخة" },
    isaiah: { en: "Great Fast (Daily!) • Holy Pascha (Every Hour!) • Bright Saturday (Isa 26) • Nativity", ar: "الصوم الكبير (يومياً!) • البصخة (كل ساعة!) • سبت الفرح • الميلاد" },
    jeremiah: { en: "Holy Pascha Week (Covenant Thursday & Good Friday) • Great Fast", ar: "أسبوع البصخة المقدسة (خميس العهد والجمعة العظيمة) • الصوم الكبير" },
    lamentations: { en: "Holy Pascha Week (Good Friday 9th, 11th & 12th Hours)", ar: "أسبوع البصخة المقدسة (الجمعة العظيمة الساعات ٩ و١١ و١٢)" },
    ezekiel: { en: "Kiahk (Closed Eastern Gate — Ezek 44) • Bright Saturday (Dry Bones) • Pascha Week", ar: "كيهك (الباب الشرقي المغلق — حز ٤٤) • سبت الفرح • البصخة" },
    daniel: { en: "Midnight Praises (3rd Hoos — Three Youths!) • Bright Saturday • Pascha & Great Fast", ar: "التسبحة (الهوس الثالث — الثلاثة فتية!) • سبت الفرح • البصخة والصوم الكبير" },
    hosea: { en: "Holy Pascha Week (Hos 6 Resurrection Prophecy) • Great Fast", ar: "أسبوع البصخة (نبوة القيامة هو ٦) • الصوم الكبير" },
    joel: { en: "Great Fast Prophecies (Joel 2) • Pentecost (Joel 2:28) • Pascha Week", ar: "نبوات الصوم الكبير (يوئيل ٢) • عيد العنصرة • أسبوع البصخة" },
    amos: { en: "Holy Pascha Week (Good Friday — Amos 8:9 Darkness at Noon) • Great Fast", ar: "أسبوع البصخة (الجمعة العظيمة — ظلمة الظهر عا ٨: ٩) • الصوم الكبير" },
    obadiah: { en: "Holy Pascha Week & Prophetic Warnings", ar: "أسبوع البصخة المقدسة والنبوات" },
    jonah: { en: "Jonah's Fast (Read in Full!) • Bright Saturday (Jonah's Prayer) • Pascha Week", ar: "صوم يونان (يُقرأ كاملاً!) • سبت الفرح (صلاة يونان) • البصخة" },
    micah: { en: "Nativity Season (Mic 5:2 Bethlehem) • Holy Pascha Week • Great Fast", ar: "موسم الميلاد (نبوة بيت لحم مي ٥: ٢) • البصخة • الصوم الكبير" },
    nahum: { en: "Holy Pascha Week • Great Fast Prophecies", ar: "أسبوع البصخة المقدسة • نبوات الصوم الكبير" },
    habakkuk: { en: "Bright Saturday (Habakkuk's Prayer — Hab 3) • Holy Pascha Week", ar: "سبت الفرح (صلاة حبقوق — حب ٣) • أسبوع البصخة" },
    zephaniah: { en: "Holy Pascha Week (Palm Sunday & Good Friday) • Great Fast", ar: "أسبوع البصخة (أحد الشعانين والجمعة العظيمة) • الصوم الكبير" },
    haggai: { en: "Nativity & Presentation Season (Hag 2:7) • Holy Pascha Week", ar: "موسم الميلاد ودخول الهيكل (حج ٢: ٧) • أسبوع البصخة" },
    zechariah: { en: "Holy Pascha Week (Palm Sunday Zech 9:9; Good Friday Zech 11–12) • Great Fast", ar: "أسبوع البصخة (أحد الشعانين زك ٩: ٩ والجمعة العظيمة زك ١١–١٢) • الصوم الكبير" },
    malachi: { en: "Nativity & Epiphany (Mal 3:1) • Great Fast • Holy Pascha Week", ar: "الميلاد والغطاس (ملا ٣: ١) • الصوم الكبير • أسبوع البصخة" },
    tobit: { en: "Great Fast & Coptic Crowning / Family Devotion", ar: "الصوم الكبير وصلوات الإكليل والتقوى الأسرية" },
    judith: { en: "Kiahk & Theotokos Typology ('Blessed among women')", ar: "كيهك ورموز السيدة العذراء («مباركة أنتِ بين النساء»)" },
    wisdom: { en: "Holy Pascha Week (Wis 2:12–20 Passion Prophecy!) • Great Fast", ar: "أسبوع البصخة المقدسة (نبوة الآلام حك ٢: ١٢-٢٠!) • الصوم الكبير" },
    sirach: { en: "Holy Pascha Week (Tuesday Eve & Day!) • Great Fast Prophecies", ar: "أسبوع البصخة المقدسة (ليلة ويوم الثلاثاء!) • نبوات الصوم الكبير" },
    baruch: { en: "Nativity & Epiphany Paramoun (Bar 3:37 Incarnation!) • Pascha Week", ar: "برمون الميلاد والغطاس (نبوة التجسد با ٣: ٣٧!) • البصخة" },
    "1maccabees": { en: "Feast of Temple Dedication & Intertestamental Heritage", ar: "عيد تجديد الهيكل وتراث ما بين العهدين" },
    "2maccabees": { en: "Synaxarium (Maccabean Martyrs) & Liturgical Commemoration of the Departed", ar: "السنكسار (شهداء المكابيين) والصلاة لأجل الراقدين" }
  };

  function ch(key, enFallback) {
    return (lang === "ar" && AR.chart && AR.chart[key]) ? AR.chart[key] : enFallback;
  }

  const BOOK_TO_AUTHOR = {};
  Object.entries(AUTHOR_BOOKS).forEach(([key, val]) => {
    val.books.forEach(bid => { BOOK_TO_AUTHOR[bid] = key; });
  });

  // Wire newly uploaded OT4 Main Podcast ("Solomon's Failure and the 70-Year Debt") for Divided Kingdom events!
  const ERA_AUDIO = {
    "origins": D.mediaLessons.find(m => m.session === "OT 1" && m.type === "audio"),
    "exodus": D.mediaLessons.find(m => m.session === "OT 2" && m.type === "audio"),
    "judges": D.mediaLessons.find(m => m.session === "OT 3" && m.type === "audio"),
    "united": D.mediaLessons.find(m => m.session === "OT 3" && m.type === "audio"),
    "divided": D.mediaLessons.find(m => m.file.includes("Solomon_s_Failure")),
    "exile": D.mediaLessons.find(m => m.session === "OT 5" && m.type === "audio"),
    "return": D.mediaLessons.find(m => m.session === "OT 5" && m.type === "audio"),
    "silent": D.mediaLessons.find(m => m.session === "OT 5" && m.type === "audio")
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // 1. RENDER THE UNIFIED MASTER CHART (Master 1 + Master 2 + Master 3)
  // =========================================================================
  function bookBtn(id, cls = "") {
    const b = D.books.find(x => x.id === id);
    if (!b) return "";
    if (!showDeutero && b.category === "deutero") return "";
    const authKey = BOOK_TO_AUTHOR[b.id] || "";
    const authBadge = authKey ? `<span class="book-author-badge">✍ ${esc(authorName(authKey))}</span>` : "";
    const authAttr = authKey ? `data-author="${authKey}"` : "";
    const typeCls = TYPE_OF_CHRIST_BOOKS.has(b.id) ? "is-type-christ" : "";
    return `<button class="book-block cat-${b.category} ${cls} ${typeCls}" data-book="${b.id}" ${authAttr} title="${esc(bookName(b.id))} (${b.chapters} ch.) — ${esc(b.author)}">${esc(bookName(b.id))}${authBadge}</button>`;
  }

  function eraAttr(eraKey) {
    const isAct = activeEra !== "all" && activeEra === eraKey;
    return `data-era-col="${eraKey}" class="${isAct ? "era-active" : ""}"`;
  }

  function renderMasterChart() {
    const board = document.getElementById("masterBoard");

    board.innerHTML = `
      <!-- LEFT ORNATE COPTIC CROSS FRAME (Eternity Before Time) -->
      <div class="eternity-banner" data-node="eternity-before" title="${esc(t("eternityBefore"))}">
        <span class="coptic-frame-ao">Α</span>
        <span class="coptic-frame-glyph">☩</span>
        <span class="coptic-frame-glyph">☩</span>
        <span class="coptic-frame-glyph">☩</span>
        <span class="coptic-frame-glyph">☩</span>
        <span class="coptic-frame-ao">Α</span>
      </div>

      <!-- CENTER UNIFIED CANVAS -->
      <div class="board-center">
        <!-- HEADER + 5-12-5-5-12 STRUCTURE LEGEND (Master 3 + OT 2) -->
        <div class="board-header-title">
          <div>
            <h2>${esc(t("chartTitle"))}</h2>
          </div>
          <div class="board-legend">
            <span class="legend-pill cat-law">${esc(t("catLaw"))} <span class="cnt">5</span></span>
            <span class="legend-pill cat-history">${esc(t("catHistory"))} <span class="cnt">12</span></span>
            <span class="legend-pill cat-poetry">${esc(t("catPoetry"))} <span class="cnt">5</span></span>
            <span class="legend-pill cat-major">${esc(t("catMajor"))} <span class="cnt">5</span></span>
            <span class="legend-pill cat-minor">${esc(t("catMinor"))} <span class="cnt">12</span></span>
            ${showDeutero ? `<span class="legend-pill cat-deutero">${esc(t("catDeutero"))} <span class="cnt">+7</span></span>` : ""}
          </div>
        </div>

        <!-- ===============================================================
             BAND 1: OVERLAPPING & CONCURRENT UPPER BOOKS (Master 2 + 3)
             =============================================================== -->
        <div class="chrono-grid band-upper">
          <div class="upper-slot ${activeEra === "origins" ? "era-active" : ""}" data-era-col="origins">
            <div class="group-caption">${lang === "ar" ? "عصر الآباء" : "Time of Patriarchs"}</div>
            ${bookBtn("job", "mini-book")}
            <div class="stem-down"></div>
          </div>
          <div class="upper-slot ${activeEra === "exodus" ? "era-active" : ""}" data-era-col="exodus">
            <div class="group-caption">${lang === "ar" ? "عند جبل سيناء" : "At Mt. Sinai"}</div>
            ${bookBtn("leviticus", "mini-book")}
            <div class="stem-down"></div>
          </div>
          <div class="upper-slot ${activeEra === "exodus" ? "era-active" : ""}" data-era-col="exodus">
            <div class="group-caption">${lang === "ar" ? "سهول موآب" : "Plains of Moab"}</div>
            ${bookBtn("deuteronomy", "mini-book")}
            <div class="stem-down"></div>
          </div>
          <div class="upper-slot ${activeEra === "judges" ? "era-active" : ""}" data-era-col="judges"></div>
          <div class="upper-slot ${activeEra === "judges" ? "era-active" : ""}" data-era-col="judges">
            <div class="group-caption">${lang === "ar" ? "أيام القضاة" : "During Judges"}</div>
            ${bookBtn("ruth", "mini-book")}
            <div class="stem-down"></div>
          </div>
          <div class="upper-slot ${activeEra === "united" ? "era-active" : ""}" data-era-col="united"></div>
          <div class="upper-slot ${activeEra === "united" ? "era-active" : ""}" data-era-col="united">
            <div class="group-caption">${esc(t("writtenBy"))} ${esc(authorName("david"))} ✍</div>
            ${bookBtn("psalms", "mini-book")}
            <div class="stem-down"></div>
          </div>
          <div class="upper-slot ${activeEra === "divided" ? "era-active" : ""}" data-era-col="divided">
            <div class="group-caption">${esc(t("writtenBy"))} ${esc(authorName("solomon"))} ✍</div>
            <div style="display:flex; flex-direction:column; gap:3px; width:100%;">
              ${bookBtn("proverbs", "mini-book")}
              ${bookBtn("ecclesiastes", "mini-book")}
              ${bookBtn("songofsongs", "mini-book")}
            </div>
            <div class="prophet-stack stack-north" style="margin-top:4px;">
              <div class="group-caption" style="color:#0f766e;">${esc(t("northLabel"))}</div>
              ${bookBtn("amos", "mini-book")}
              ${bookBtn("hosea", "mini-book")}
            </div>
            <div class="stem-down"></div>
          </div>
          <div class="upper-slot ${activeEra === "divided" ? "era-active" : ""}" data-era-col="divided">
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:4px; width:100%; align-items:end;">
              <div class="prophet-stack stack-south">
                <div class="group-caption" style="color:#1e3a8a;">${esc(t("southLabel"))}</div>
                ${bookBtn("joel", "mini-book")}
                ${bookBtn("micah", "mini-book")}
                ${bookBtn("isaiah", "mini-book")}
                ${bookBtn("zephaniah", "mini-book")}
                ${bookBtn("habakkuk", "mini-book")}
                ${bookBtn("jeremiah", "mini-book")}
              </div>
              <div class="prophet-stack stack-foreign">
                <div class="group-caption" style="color:#0f766e;">${esc(t("foreignLabel"))}</div>
                ${bookBtn("jonah", "mini-book")}
                ${bookBtn("nahum", "mini-book")}
                ${bookBtn("obadiah", "mini-book")}
              </div>
            </div>
            <div class="stem-down"></div>
          </div>
          <div class="upper-slot ${activeEra === "exile" ? "era-active" : ""}" data-era-col="exile">
            <div class="prophet-stack stack-exile">
              <div class="group-caption" style="color:#1e3a8a;">${esc(t("captivityLabel"))}</div>
              ${bookBtn("daniel", "mini-book")}
              ${bookBtn("ezekiel", "mini-book")}
              ${bookBtn("lamentations", "mini-book")}
              ${bookBtn("baruch", "mini-book")}
            </div>
            <div class="stem-down"></div>
          </div>
          <div class="upper-slot ${activeEra === "exile" ? "era-active" : ""}" data-era-col="exile">
            <div class="prophet-stack stack-post">
              <div class="group-caption" style="color:#0f766e;">${esc(t("postExilicLabel"))}</div>
              ${bookBtn("haggai", "mini-book")}
              ${bookBtn("zechariah", "mini-book")}
            </div>
            <div class="stem-down"></div>
          </div>
          <div class="upper-slot ${activeEra === "exile" ? "era-active" : ""}" data-era-col="exile">
            <div class="prophet-stack stack-post">
              <div class="group-caption" style="color:#0f766e;">${esc(t("finalVoiceLabel"))}</div>
              ${bookBtn("malachi", "mini-book")}
            </div>
            <div class="stem-down"></div>
          </div>
          <div class="upper-slot ${activeEra === "silent" ? "era-active" : ""}" data-era-col="silent">
            ${showDeutero ? `
              <div class="group-caption" style="color:#6d28d9;">${esc(t("catDeutero"))}</div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:3px; width:100%;">
                ${bookBtn("1maccabees", "mini-book")}
                ${bookBtn("2maccabees", "mini-book")}
                ${bookBtn("wisdom", "mini-book")}
                ${bookBtn("sirach", "mini-book")}
                ${bookBtn("tobit", "mini-book")}
                ${bookBtn("judith", "mini-book")}
              </div>
              <div class="stem-down"></div>
            ` : ""}
          </div>
        </div>

        <!-- ===============================================================
             BAND 2: CHRONOLOGICAL 11-BOOK NARRATIVE SPINE (Master 2 + 3)
             =============================================================== -->
        <div class="chrono-grid band-spine">
          <div class="spine-slot ${activeEra === "origins" ? "era-active" : ""}" id="era-origins" data-era-col="origins">
            ${bookBtn("genesis", "spine-book")}
          </div>
          <div class="spine-slot ${activeEra === "exodus" ? "era-active" : ""}" id="era-exodus" data-era-col="exodus">
            ${bookBtn("exodus", "spine-book")}
          </div>
          <div class="spine-slot ${activeEra === "exodus" ? "era-active" : ""}" data-era-col="exodus">
            ${bookBtn("numbers", "spine-book")}
          </div>
          <div class="spine-slot ${activeEra === "judges" ? "era-active" : ""}" id="era-judges" data-era-col="judges">
            ${bookBtn("joshua", "spine-book")}
          </div>
          <div class="spine-slot ${activeEra === "judges" ? "era-active" : ""}" data-era-col="judges">
            ${bookBtn("judges", "spine-book")}
          </div>
          <div class="spine-slot ${activeEra === "united" ? "era-active" : ""}" id="era-united" data-era-col="united">
            ${bookBtn("1samuel", "spine-book")}
          </div>
          <div class="spine-slot ${activeEra === "united" ? "era-active" : ""}" data-era-col="united">
            ${bookBtn("2samuel", "spine-book")}
            <div class="stem-up"></div>
            ${bookBtn("1chronicles", "mini-book")}
          </div>
          <div class="spine-slot ${activeEra === "divided" ? "era-active" : ""}" id="era-divided" data-era-col="divided">
            ${bookBtn("1kings", "spine-book")}
            <div class="stem-up"></div>
            ${bookBtn("2chronicles", "mini-book")}
          </div>
          <div class="spine-slot ${activeEra === "divided" ? "era-active" : ""}" data-era-col="divided">
            ${bookBtn("2kings", "spine-book")}
          </div>
          <div class="spine-slot ${activeEra === "exile" ? "era-active" : ""}" id="era-exile" data-era-col="exile">
            <div class="exile-gap-box" data-node="babylonian-exile-70" title="Click for 70-Year Exile &amp; Land Sabbath details">
              ${esc(t("exile70"))}<br /><span style="font-size:0.65rem; font-weight:600;">606 – 536 BC</span>
            </div>
          </div>
          <div class="spine-slot ${activeEra === "exile" ? "era-active" : ""}" data-era-col="exile">
            ${bookBtn("ezra", "spine-book")}
            <div class="stem-up"></div>
            ${bookBtn("esther", "mini-book")}
          </div>
          <div class="spine-slot ${activeEra === "exile" ? "era-active" : ""}" data-era-col="exile">
            ${bookBtn("nehemiah", "spine-book")}
          </div>
          <div class="spine-slot ${activeEra === "silent" ? "era-active" : ""}" id="era-silent" data-era-col="silent">
            <div class="silent-gap-box" data-node="malachi-silent-years" title="Click for 400 Silent Years &amp; 4 Jewish Sects">
              ${esc(t("silent400"))}<br /><span style="font-size:0.65rem; font-weight:600;">430 – 4 BC → ${esc(t("christLabel"))}</span>
            </div>
          </div>
        </div>

        <!-- ===============================================================
             BAND 3: ICONIC ONE LINE -> SPLIT -> EXILE -> 3 DISTINCT RETURN WAVES -> ONE LINE (Master 1!)
             =============================================================== -->
        <div class="band-flow-wrap">
          <svg class="flow-svg" viewBox="0 0 1884 235" preserveAspectRatio="none" aria-label="One Line to Divided Kingdom to Exile and Return Timeline">
            <defs>
              <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
              </marker>
              <marker id="arrowDark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b" />
              </marker>
              <marker id="arrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c" />
              </marker>
            </defs>

            <!-- Subtle Era Background Bands -->
            <rect x="615" y="4" width="345" height="227" fill="#fefce8" opacity="0.55" rx="6" />
            <rect x="960" y="4" width="280" height="227" fill="#f8fafc" opacity="0.85" rx="6" />
            <rect x="1240" y="4" width="165" height="227" fill="#fef2f2" opacity="0.55" rx="6" />
            <rect x="1405" y="4" width="260" height="227" fill="#f0fdfa" opacity="0.65" rx="6" />
            <rect x="1665" y="4" width="215" height="227" fill="#eff6ff" opacity="0.55" rx="6" />

            <!-- 1. ONE UNIFIED LINE -->
            <path d="M 18 115 L 960 115" stroke="#1e293b" stroke-width="5" fill="none" />
            <path class="seed-svg-path" d="M 18 115 L 960 115" stroke="#d97706" stroke-width="3" stroke-dasharray="11 7" fill="none" />

            <!-- 2. UPPER SPLIT: ISRAEL (NORTH, 10 TRIBES) -->
            <g class="non-seed-dim">
              <path d="M 960 115 L 1005 46 L 1142 46" stroke="#1d4ed8" stroke-width="5" fill="none" />
              <path d="M 1142 46 Q 1205 18 1265 40" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="4 4" fill="none" marker-end="url(#arrowBlue)" />
              <line x1="1142" y1="34" x2="1142" y2="62" stroke="#b91c1c" stroke-width="3" />
              <text x="1064" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">${lang === "ar" ? "إسرائيل (الشمال • ١٠ أسباط)" : "ISRAEL (North • 10 Tribes)"}</text>
              <g class="svg-clickable" data-node="assyrian-captivity">
                <rect x="1110" y="64" width="102" height="22" rx="11" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2" />
                <text x="1161" y="79" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">${esc(ch("assyria722", "722 BC Assyria"))}</text>
              </g>
              <g class="svg-clickable" data-node="nineveh-destroyed">
                <rect x="1225" y="44" width="96" height="20" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1" />
                <text x="1273" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">${esc(ch("nineveh612", "Nineveh 612 BC"))}</text>
              </g>
              <g class="svg-clickable" data-roster="israel">
                <rect x="998" y="56" width="106" height="24" rx="12" fill="#b91c1c" />
                <text x="1051" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${lang === "ar" ? "١٩ ملكاً (كلهم أشرار)" : "19 Kings (All Evil)"}</text>
              </g>
            </g>

            <!-- 3. LOWER SPLIT: JUDAH (SOUTH, 2 TRIBES — CARRIES SEED LINE) -->
            <path d="M 960 115 L 1005 162 L 1230 162" stroke="#1e293b" stroke-width="5" fill="none" />
            <path class="seed-svg-path" d="M 960 115 L 1005 162 L 1230 162" stroke="#d97706" stroke-width="3" stroke-dasharray="11 7" fill="none" />
            <text x="1120" y="150" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">${lang === "ar" ? "يهوذا (الجنوب • سبطان • نسل الموعد)" : "JUDAH (South • 2 Tribes • Seed Line)"}</text>

            <g class="svg-clickable" data-roster="judah">
              <rect x="1005" y="172" width="142" height="24" rx="12" fill="#15803d" />
              <text x="1076" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${lang === "ar" ? "١٩ ملكاً + عثليا (٨ صالحون)" : "19 Kings + Athaliah (8+)"}</text>
            </g>

            <!-- 4. THREE BABYLONIAN DEPORTATIONS (606, 597, 586 BC) -->
            <path d="M 1218 162 Q 1255 198 1318 198" stroke="#b91c1c" stroke-width="2" fill="none" marker-end="url(#arrowRed)" />
            <path d="M 1232 162 Q 1266 198 1318 198" stroke="#b91c1c" stroke-width="2" fill="none" marker-end="url(#arrowRed)" />
            <path class="seed-svg-path" d="M 1244 162 Q 1278 198 1324 198" stroke="#1e293b" stroke-width="4.5" stroke-dasharray="8 5" fill="none" />
            <g class="svg-clickable" data-node="babylonian-exile-70">
              <rect x="1256" y="204" width="136" height="24" rx="12" fill="#991b1b" />
              <text x="1324" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${esc(ch("babylon3", "Babylon (606 • 597 • 586)"))}</text>
            </g>

            <!-- 5. RETURN BACK AS ONE SINGLE LINE -->
            <path d="M 1324 198 Q 1378 198 1412 115 L 1815 115" stroke="#1e293b" stroke-width="5" fill="none" marker-end="url(#arrowDark)" />
            <path class="seed-svg-path" d="M 1324 198 Q 1378 198 1412 115 L 1815 115" stroke="#d97706" stroke-width="3" stroke-dasharray="11 7" fill="none" />

            <!-- KEY MILESTONE NODES ALONG THE SINGLE LINE -->
            <g class="svg-clickable" data-node="creation-fall">
              <circle cx="38" cy="115" r="9" fill="#162d4c" stroke="#f5d061" stroke-width="2.5" />
              <text x="48" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#162d4c">${esc(ch("gen315", "Gen 3:15"))}</text>
            </g>
            <g class="svg-clickable" data-node="abraham-covenant">
              <circle cx="105" cy="115" r="9" fill="#eab308" stroke="#422006" stroke-width="2" />
              <text x="105" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">${esc(ch("abraham2000", "~2000 BC Abraham"))}</text>
            </g>
            <g class="svg-clickable" data-node="exodus-passover">
              <circle cx="195" cy="115" r="9" fill="#15803d" stroke="#ffffff" stroke-width="2" />
              <text x="195" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">${esc(ch("exodus1446", "Exodus 1446"))}</text>
            </g>
            <g class="svg-clickable" data-node="wilderness-deut">
              <circle cx="315" cy="115" r="8" fill="#162d4c" stroke="#ffffff" stroke-width="2" />
              <text x="315" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">${esc(ch("wilderness40", "40 Yrs Wilderness"))}</text>
            </g>
            <g class="svg-clickable" data-node="conquest-joshua">
              <circle cx="432" cy="115" r="8" fill="#162d4c" stroke="#ffffff" stroke-width="2" />
              <text x="432" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#162d4c">${esc(ch("conquest1406", "Conquest 1406"))}</text>
            </g>
            <g class="svg-clickable" data-roster="judges">
              <rect x="502" y="129" width="98" height="23" rx="11.5" fill="#162d4c" />
              <text x="551" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f5d061">${lang === "ar" ? "١٦ قاضياً ▸" : "16 Judges ▸"}</text>
            </g>

            <!-- United Kingdom -->
            <text x="788" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">${lang === "ar" ? "المملكة المتحدة (١٠٥٠ – ٩٣٠ ق.م)" : "UNITED KINGDOM (1050 – 930 BC)"}</text>
            <g class="svg-clickable" data-node="united-saul">
              <rect x="642" y="84" width="76" height="23" rx="11.5" fill="#64748b" />
              <text x="680" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${esc(ch("saul1", "1. Saul"))}</text>
            </g>
            <g class="svg-clickable" data-node="united-david">
              <rect x="768" y="84" width="84" height="23" rx="11.5" fill="#15803d" />
              <text x="810" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${esc(ch("david2", "2. David ★"))}</text>
            </g>
            <g class="svg-clickable" data-node="united-solomon">
              <rect x="866" y="84" width="88" height="23" rx="11.5" fill="#b45309" />
              <text x="910" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${esc(ch("solomon3", "3. Solomon"))}</text>
            </g>
            <g class="svg-clickable" data-node="divided-kingdom-split">
              <circle cx="960" cy="115" r="10" fill="#dc2626" stroke="#ffffff" stroke-width="2.5" />
              <text x="922" y="138" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">${esc(ch("split930", "930 BC Split"))}</text>
            </g>

            <!-- THREE DISTINCT RETURN WAVES (Clear separation of who led each & what they did!) -->
            <text x="1535" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">${lang === "ar" ? "٣ موجات للعودة (خط واحد مجدداً)" : "3 DISTINCT RETURN WAVES (BACK TO ONE LINE)"}</text>

            <!-- Wave 1: Zerubbabel -->
            <g class="svg-clickable" data-node="persia-cyrus-return">
              <circle cx="1432" cy="115" r="7.5" fill="#b45309" stroke="#ffffff" stroke-width="2" />
              <line x1="1432" y1="107" x2="1432" y2="70" stroke="#b45309" stroke-width="1.5" stroke-dasharray="3 2" />
              <rect x="1394" y="34" width="88" height="36" rx="7" fill="#fef3c7" stroke="#b45309" stroke-width="1.4" />
              <text x="1438" y="49" text-anchor="middle" font-size="9.5" font-weight="800" fill="#78350f">${esc(ch("w1Title", "W1: Zerubbabel"))}</text>
              <text x="1438" y="63" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">${esc(ch("w1Sub", "536 • Temple 516"))}</text>
            </g>

            <!-- Wave 2: Ezra -->
            <g class="svg-clickable" data-book="ezra">
              <circle cx="1518" cy="115" r="7.5" fill="#1d4ed8" stroke="#ffffff" stroke-width="2" />
              <line x1="1518" y1="123" x2="1518" y2="152" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="3 2" />
              <rect x="1474" y="152" width="88" height="36" rx="7" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4" />
              <text x="1518" y="167" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">${esc(ch("w2Title", "W2: Ezra"))}</text>
              <text x="1518" y="181" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">${esc(ch("w2Sub", "458 • People/Law"))}</text>
            </g>

            <!-- Wave 3: Nehemiah -->
            <g class="svg-clickable" data-book="nehemiah">
              <circle cx="1604" cy="115" r="7.5" fill="#0d9488" stroke="#ffffff" stroke-width="2" />
              <line x1="1604" y1="107" x2="1604" y2="70" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="3 2" />
              <rect x="1560" y="34" width="88" height="36" rx="7" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.4" />
              <text x="1604" y="49" text-anchor="middle" font-size="9.5" font-weight="800" fill="#115e59">${esc(ch("w3Title", "W3: Nehemiah"))}</text>
              <text x="1604" y="63" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">${esc(ch("w3Sub", "444 • City Walls"))}</text>
            </g>

            <!-- 400 Silent Years -->
            <g class="svg-clickable" data-node="malachi-silent-years">
              <rect x="1676" y="76" width="112" height="24" rx="12" fill="#334155" />
              <text x="1732" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">${esc(ch("greeceRome", "Greece → Rome"))}</text>
              <text x="1732" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">${esc(ch("fourSects", "4 Jewish Sects"))}</text>
            </g>

            <!-- THE CROSS & CHRIST (4 BC) -->
            <g class="svg-clickable" data-node="christ-cross-church">
              <rect x="1802" y="62" width="76" height="108" rx="12" fill="#162d4c" stroke="#f5d061" stroke-width="2.5" />
              <text x="1840" y="102" text-anchor="middle" font-size="34" font-weight="900" fill="#f5d061">✝</text>
              <text x="1840" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${esc(t("christLabel"))}</text>
              <text x="1840" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="#f5d061">${esc(ch("bc4", "4 BC"))}</text>
              <text x="1840" y="159" text-anchor="middle" font-size="9" fill="#cbd5e1">${esc(t("churchLabel"))}</text>
            </g>
          </svg>
        </div>

        <!-- ===============================================================
             BAND 4: STRICT BOOK-SPECIFIC EVENTS, CHARACTERS & DATES (Master 3)
             =============================================================== -->
        <div class="chrono-grid band-bottom">
          <!-- 1. Genesis / Job -->
          <div class="bottom-slot ${activeEra === "origins" ? "era-active" : ""}" data-era-col="origins">
            <span class="date-pill">${esc(ch("dAbraham", "~2000 BC (Abraham)"))}</span>
            <div class="book-sub-divider">${esc(bookName("genesis"))}</div>
            <div class="chip-list">
              <button class="char-chip" data-node="creation-fall">${esc(ch("cAdamEve", "Adam & Eve"))}</button>
              <button class="char-chip" data-node="enoch-noah-flood">${esc(ch("cNoah", "Noah (Flood & Babel)"))}</button>
              <button class="char-chip" data-node="abraham-covenant">${esc(ch("cAbraham", "Abraham (Covenant)"))}</button>
              <button class="char-chip" data-node="isaac-jacob-egypt">${esc(ch("cPatriarchs", "Isaac, Jacob, Joseph"))}</button>
            </div>
            <div class="book-sub-divider">${esc(bookName("job"))}</div>
            <div class="chip-list">
              <button class="event-chip" data-book="job">${esc(ch("eJob", "Righteous Suffering"))}</button>
            </div>
          </div>

          <!-- 2. Exodus / Leviticus -->
          <div class="bottom-slot ${activeEra === "exodus" ? "era-active" : ""}" data-era-col="exodus">
            <span class="date-pill">${esc(ch("d1446", "1446 BC"))}</span>
            <div class="book-sub-divider">${esc(bookName("exodus"))}</div>
            <div class="chip-list">
              <button class="char-chip has-author" data-author="moses" data-node="exodus-passover">${esc(ch("cMosesAaron", "Moses & Aaron"))}</button>
              <button class="event-chip" data-node="exodus-passover">${esc(ch("ePlagues", "10 Plagues & Passover"))}</button>
              <button class="event-chip" data-node="exodus-passover">${esc(ch("eRedSea", "Red Sea & Mt. Sinai"))}</button>
            </div>
            <div class="book-sub-divider">${esc(bookName("leviticus"))}</div>
            <div class="chip-list">
              <button class="event-chip" data-book="leviticus">${esc(ch("eSacrifices", "5 Sacrifices & 7 Feasts"))}</button>
              <button class="event-chip" data-book="leviticus">${esc(ch("eAtonement", "Day of Atonement"))}</button>
            </div>
          </div>

          <!-- 3. Numbers / Deuteronomy (STRICTLY SEPARATED!) -->
          <div class="bottom-slot ${activeEra === "exodus" ? "era-active" : ""}" data-era-col="exodus">
            <span class="date-pill">${esc(ch("d1445", "1445 – 1406"))}</span>
            <div class="book-sub-divider">${esc(bookName("numbers"))}</div>
            <div class="chip-list">
              <button class="char-chip" data-node="wilderness-deut">${esc(ch("cJoshuaCaleb", "Joshua & Caleb"))}</button>
              <button class="event-chip" data-book="numbers">${esc(ch("eSpies", "12 Spies → 40 Yrs"))}</button>
              <button class="event-chip" data-book="numbers">${esc(ch("eSerpent", "Bronze Serpent, Sihon & Og"))}</button>
            </div>
            <div class="book-sub-divider">${esc(bookName("deuteronomy"))}</div>
            <div class="chip-list">
              <button class="event-chip" data-book="deuteronomy">${esc(ch("eShema", "Reciting the Law (Shema)"))}</button>
              <button class="event-chip" data-book="deuteronomy">${esc(ch("eNebo", "Mt. Nebo & Moses' Farewell"))}</button>
            </div>
          </div>

          <!-- 4. Joshua -->
          <div class="bottom-slot ${activeEra === "judges" ? "era-active" : ""}" data-era-col="judges">
            <span class="date-pill">${esc(ch("d1406", "1406 – 1381"))}</span>
            <div class="book-sub-divider">${esc(bookName("joshua"))}</div>
            <div class="chip-list">
              <button class="char-chip has-author" data-author="joshua" data-node="conquest-joshua">${esc(ch("cJoshua", "Joshua (Yeshua)"))}</button>
              <button class="event-chip" data-book="joshua">${esc(ch("eJericho", "Jordan & Jericho"))}</button>
              <button class="event-chip" data-book="joshua">${esc(ch("eLandDiv", "Land Divided (12 Tribes)"))}</button>
            </div>
          </div>

          <!-- 5. Judges / Ruth -->
          <div class="bottom-slot ${activeEra === "judges" ? "era-active" : ""}" data-era-col="judges">
            <span class="date-pill">${esc(ch("d1381", "1381 – 1050"))}</span>
            <div class="book-sub-divider">${esc(bookName("judges"))}</div>
            <div class="chip-list">
              <button class="char-chip" data-roster="judges">${esc(ch("cJudges16", "16 Judges (Deborah, Gideon…)"))}</button>
              <button class="event-chip" data-node="judges-period">${esc(ch("eJudgesCycle", "4-Step Judges Cycle"))}</button>
            </div>
            <div class="book-sub-divider">${esc(bookName("ruth"))}</div>
            <div class="chip-list">
              <button class="char-chip" data-book="ruth">${esc(ch("cRuthBoaz", "Ruth, Naomi & Boaz"))}</button>
              <button class="event-chip" data-book="ruth">${esc(ch("eKinsman", "Kinsman-Redeemer"))}</button>
            </div>
          </div>

          <!-- 6. 1 Samuel -->
          <div class="bottom-slot ${activeEra === "united" ? "era-active" : ""}" data-era-col="united">
            <span class="date-pill">${esc(ch("d1050", "1050 – 1010"))}</span>
            <div class="book-sub-divider">${esc(bookName("1samuel"))}</div>
            <div class="chip-list">
              <button class="char-chip has-author" data-author="samuel" data-judge="15">${esc(ch("cSamuel", "Samuel (Last Judge)"))}</button>
              <button class="char-chip" data-node="united-saul">${esc(ch("cSaul", "King Saul (Gibeah)"))}</button>
              <button class="event-chip" data-book="1samuel">${esc(ch("eDemandKing", "Demand for a King"))}</button>
              <button class="event-chip" data-book="1samuel">${esc(ch("eGoliath", "David & Goliath"))}</button>
            </div>
          </div>

          <!-- 7. 2 Samuel / Psalms / 1 Chronicles -->
          <div class="bottom-slot ${activeEra === "united" ? "era-active" : ""}" data-era-col="united">
            <span class="date-pill">${esc(ch("d1010", "1010 – 970"))}</span>
            <div class="book-sub-divider">${esc(bookName("2samuel"))}</div>
            <div class="chip-list">
              <button class="char-chip has-author" data-author="david" data-node="united-david">${esc(ch("cDavid", "King David"))}</button>
              <button class="event-chip" data-book="2samuel">${esc(ch("eZion", "Capture of Zion"))}</button>
              <button class="event-chip" data-book="2samuel">${esc(ch("ePsalm51", "Nathan & Psalm 51"))}</button>
            </div>
            <div class="book-sub-divider">${esc(bookName("psalms"))}</div>
            <div class="chip-list">
              <button class="event-chip" data-author="david" data-book="psalms">${esc(ch("eAgpeya", "Agpeya & Psalm 151"))}</button>
            </div>
          </div>

          <!-- 8. 1 Kings / Solomon's Wisdom -->
          <div class="bottom-slot ${activeEra === "divided" ? "era-active" : ""}" data-era-col="divided">
            <span class="date-pill">${esc(ch("d970", "970 – 853 BC"))}</span>
            <div class="book-sub-divider">${esc(bookName("1kings"))}</div>
            <div class="chip-list">
              <button class="char-chip has-author" data-author="solomon" data-node="united-solomon">${esc(ch("cSolomon", "King Solomon"))}</button>
              <button class="event-chip" data-node="united-solomon">${esc(ch("eTemple1", "First Temple Built"))}</button>
              <button class="event-chip" data-node="divided-kingdom-split">${esc(ch("eSplit930", "930 BC Split (Rehoboam/Jeroboam)"))}</button>
              <button class="char-chip" data-prophet="elijah">${esc(ch("cElijah", "Elijah (Oral Prophet)"))}</button>
            </div>
          </div>

          <!-- 9. 2 Kings -->
          <div class="bottom-slot ${activeEra === "divided" ? "era-active" : ""}" data-era-col="divided">
            <span class="date-pill">${esc(ch("d853", "853 – 586 BC"))}</span>
            <div class="book-sub-divider">${esc(bookName("2kings"))}</div>
            <div class="chip-list">
              <button class="char-chip" data-prophet="elisha">${esc(ch("cElisha", "Elisha (Oral Prophet)"))}</button>
              <button class="char-chip" data-king-judah="12">${esc(ch("cHezekiah", "★ Hezekiah & Isaiah"))}</button>
              <button class="char-chip" data-king-judah="15">${esc(ch("cJosiah", "★ King Josiah"))}</button>
              <button class="event-chip" data-node="assyrian-captivity">${esc(ch("eIsraelExile", "722 BC Israel Exiled"))}</button>
              <button class="event-chip" data-node="hezekiah-sennacherib">${esc(ch("eAltarPrayer", "701 BC Altar Prayer"))}</button>
            </div>
          </div>

          <!-- 10. 70-Year Exile -->
          <div class="bottom-slot ${activeEra === "exile" ? "era-active" : ""}" data-era-col="exile">
            <span class="date-pill">${esc(ch("d606", "606 – 536 BC"))}</span>
            <div class="book-sub-divider">${lang === "ar" ? "السبي البابلي" : "Babylonian Exile"}</div>
            <div class="chip-list">
              <button class="char-chip has-author" data-author="daniel" data-book="daniel">${esc(ch("cDaniel", "Daniel (Wave 1 • 606)"))}</button>
              <button class="char-chip has-author" data-author="ezekiel" data-book="ezekiel">${esc(ch("cEzekiel", "Ezekiel (Wave 2 • 597)"))}</button>
              <button class="char-chip has-author" data-author="jeremiah" data-book="jeremiah">${esc(ch("cJeremiah", "Jeremiah (586 • Lam.)"))}</button>
              <button class="event-chip" data-node="babylonian-exile-70">${esc(ch("eLandSabbath", "70 Land Sabbaths"))}</button>
            </div>
          </div>

          <!-- 11. Ezra / Esther (Waves 1 & 2 Distinct!) -->
          <div class="bottom-slot ${activeEra === "exile" ? "era-active" : ""}" data-era-col="exile">
            <span class="date-pill">${esc(ch("d536", "536 – 458 BC"))}</span>
            <div class="book-sub-divider">${esc(ch("hWave1", "Wave 1: Zerubbabel (536)"))}</div>
            <div class="chip-list">
              <button class="event-chip" data-node="persia-cyrus-return">${esc(ch("eCyrusTemple", "Cyrus Decree → Temple (516)"))}</button>
            </div>
            <div class="book-sub-divider">${esc(bookName("esther"))} (~478 BC)</div>
            <div class="chip-list">
              <button class="char-chip" data-book="esther">${esc(ch("cEsther", "Queen Esther Saves Jews"))}</button>
            </div>
            <div class="book-sub-divider">${esc(ch("hWave2", "Wave 2: Ezra (458)"))}</div>
            <div class="chip-list">
              <button class="char-chip has-author" data-author="ezra" data-book="ezra">${esc(ch("cEzra", "Ezra Rebuilds People (Law)"))}</button>
            </div>
          </div>

          <!-- 12. Nehemiah / Malachi (Wave 3 Distinct!) -->
          <div class="bottom-slot ${activeEra === "exile" ? "era-active" : ""}" data-era-col="exile">
            <span class="date-pill">${esc(ch("d444", "444 – 430 BC"))}</span>
            <div class="book-sub-divider">${esc(ch("hWave3", "Wave 3: Nehemiah (444)"))}</div>
            <div class="chip-list">
              <button class="char-chip has-author" data-author="nehemiah" data-book="nehemiah">${esc(ch("cNehemiah", "Nehemiah Rebuilds Walls"))}</button>
              <button class="event-chip" data-node="esther-ezra-nehemiah">${esc(ch("eAcjpir", "ACJPIR Prayer Pattern"))}</button>
            </div>
            <div class="book-sub-divider">${esc(bookName("malachi"))} (430)</div>
            <div class="chip-list">
              <button class="char-chip has-author" data-author="malachi" data-book="malachi">${esc(ch("cMalachi", "Malachi (John the Baptist)"))}</button>
            </div>
          </div>

          <!-- 13. 400 Silent Years & Christ -->
          <div class="bottom-slot ${activeEra === "silent" ? "era-active" : ""}" data-era-col="silent">
            <span class="date-pill">${esc(ch("d430", "430 – 4 BC"))}</span>
            <div class="book-sub-divider">${lang === "ar" ? "الإمبراطوريات والفرق" : "Empires &amp; 4 Sects"}</div>
            <div class="chip-list">
              <button class="char-chip" data-node="malachi-silent-years">${esc(ch("cEmpires4", "Greece → Maccabees → Rome"))}</button>
              <button class="char-chip" data-node="malachi-silent-years">${esc(ch("cSects4", "Pharisees, Sadducees, Essenes, Zealots"))}</button>
            </div>
            <div class="book-sub-divider">${lang === "ar" ? "تحقيق الموعد" : "Fulfillment"}</div>
            <div class="chip-list">
              <button class="event-chip" data-node="christ-cross-church" style="background:#fef3c7; border-color:#d97706; color:#422006; font-weight:800;">${esc(ch("eChristNewCov", "✝ Birth of Christ & New Covenant"))}</button>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT ORNATE COPTIC CROSS FRAME (Eternity When Time Shall Be No More) -->
      <div class="eternity-banner" data-node="christ-cross-church" title="${esc(t("eternityAfter"))}">
        <span class="coptic-frame-ao">Ω</span>
        <span class="coptic-frame-glyph">☩</span>
        <span class="coptic-frame-glyph">☩</span>
        <span class="coptic-frame-glyph">☩</span>
        <span class="coptic-frame-glyph">☩</span>
        <span class="coptic-frame-ao">Ω</span>
      </div>
    `;

    board.classList.toggle("seed-highlight", seedHighlight);
    board.classList.toggle("types-highlight", typesHighlight);
    board.classList.toggle("era-highlighted", activeEra !== "all");
    board.classList.toggle("era-maximized", activeEra !== "all" && maximizeEra);
    const effZoom = (activeEra !== "all" && maximizeEra) ? 1 : currentZoom;
    board.style.transform = `scale(${effZoom})`;
    requestAnimationFrame(() => {
      const w = board.offsetWidth;
      const h = board.offsetHeight;
      board.style.marginRight = effZoom < 1 ? `${Math.round(w * (effZoom - 1))}px` : "0px";
      board.style.marginBottom = effZoom < 1 ? `${Math.round(h * (effZoom - 1))}px` : "0px";
    });
  }

  // Interactive Roster Drawer for clicking "19 Kings (Israel)", "19 Kings + Athaliah (Judah)", or "16 Judges"
  function openRosterDrawer(type) {
    lastDrawerOpener = () => openRosterDrawer(type);
    const isAr = lang === "ar";
    let title, subtitle, badges, summary, itemsHtml;
    if (type === "israel") {
      title = isAr ? "المملكة الشمالية (إسرائيل): الملوك الـ ١٩" : "Northern Kingdom (Israel): All 19 Kings";
      subtitle = isAr ? "٩٣١–٧٢٢ ق.م • ١٠ أسباط • العاصمة: السامرة • اضغط على أي ملك للتفاصيل" : "931–722 BC • 10 Tribes • Capital: Samaria • Click any king for details";
      badges = isAr ? ["كلهم أشرار (١٩)", "خطية يربعام", "OT 4"] : ["All 19 Evil", "Sin of Jeroboam", "OT 4"];
      summary = isAr
        ? "سار كل ملوك الشمال في «خطية يربعام» (عجلا الذهب في بيت إيل ودان)، مما أدى إلى السبي الآشوري سنة ٧٢٢ ق.م (٢مل ١٧)."
        : "Every single Northern king walked in 'the sin of Jeroboam' (golden calves at Bethel and Dan), culminating in the 722 BC Assyrian Captivity (2 Kings 17).";
      itemsHtml = `<div class="drawer-roster-grid">${D.kingsIsrael.map((k, i) => {
        const ak = isAr && ARD.kingsIsrael[i] ? ARD.kingsIsrael[i].name : k.name;
        return `<div class="drawer-roster-item status-bad" data-king-israel="${i}">
          <span>${k.num}. ${esc(ak)}</span>
          <small>${esc(k.dates.replace(" BC", ""))}</small>
        </div>`;
      }).join("")}</div>`;
    } else if (type === "judah") {
      title = isAr ? "المملكة الجنوبية (يهوذا): ١٩ ملكاً + عثليا" : "Southern Kingdom (Judah): 19 Kings + Athaliah";
      subtitle = isAr ? "٩٣١–٥٨٦ ق.م • سبطان • العاصمة: أورشليم • اضغط على أي حاكم للتفاصيل" : "931–586 BC • 2 Tribes • Capital: Jerusalem • Click any ruler for details";
      badges = isAr ? ["٨ صالحون (+)", "١١ أشرار (−)", "١ مغتصبة (*)", "OT 4"] : ["8 Good (+)", "11 Bad (−)", "1 Usurper (*)", "OT 4"];
      summary = isAr
        ? "حفظت يهوذا خط نسل داود المسياني. لاحظ مقارنة الكورس (OT 4): الملوك «المطيعون تقريباً» (آسا، يهوشافاط، أمصيا) مقابل الملوك «المخلصون بكل القلب ★» (حزقيا ويوشيا)."
        : "Judah preserved David's Messianic Seed Line. Notice the OT 4 study contrast: 'Almost Obedient' kings (Asa, Jehoshaphat, Amaziah) vs. '★ Wholehearted' kings (Hezekiah & Josiah).";
      itemsHtml = `<div class="drawer-roster-grid">${D.kingsJudah.map((k, i) => {
        const ak = isAr && ARD.kingsJudah[i] ? ARD.kingsJudah[i].name : `${k.tier === "wholehearted" ? "★ " : ""}${k.name}`;
        return `<div class="drawer-roster-item status-${k.status}" data-king-judah="${i}">
          <span>${k.num}. ${esc(ak)}</span>
          <small>${esc(k.dates.replace(" BC", ""))}</small>
        </div>`;
      }).join("")}</div>`;
    } else {
      title = isAr ? "عصر القضاة (١٦ قاضياً)" : "Period of the Judges (16 Judges)";
      subtitle = isAr ? "١٣٨١–١٠٥٠ ق.م • قضاة ٢١: ٢٥ • اضغط على أي قاضٍ للتفاصيل" : "1381–1050 BC • Judges 21:25 • Click any judge for details";
      badges = isAr ? ["دورة القضاة", "OT 3"] : ["Judges Cycle", "OT 3"];
      summary = isAr
        ? "كرّر إسرائيل دوامة هابطة من ٤ مراحل (خطية ← استعباد ← توبة ← خلاص بقاضٍ ← سلام حتى يموت القاضي)."
        : "Israel repeated a 4-step downward spiral (Sin -> Oppression -> Repentance -> Deliverance -> Peace until the judge died).";
      itemsHtml = `<div class="drawer-roster-grid">${D.judges.map((j, i) => {
        const aj = isAr && ARD.judges[i] ? ARD.judges[i].name : j.name;
        return `<div class="drawer-roster-item status-judge" data-judge="${i}">
          <span>${j.num}. ${esc(aj)}</span>
          <small>${esc(j.dates.replace(" BC", ""))}</small>
        </div>`;
      }).join("")}</div>`;
    }

    document.getElementById("drawerTitle").textContent = title;
    document.getElementById("drawerSubtitle").textContent = subtitle;
    document.getElementById("drawerBadges").innerHTML = badges.map(b => `<span class="d-badge">${esc(b)}</span>`).join("");
    document.getElementById("drawerBody").innerHTML = `<div class="drawer-summary">${esc(summary)}</div>${itemsHtml}`;
    document.getElementById("drawerBackdrop").classList.remove("hidden");
    document.getElementById("detailDrawer").classList.remove("hidden");
  }

  // =========================================================================
  // 2. SLIDE-OVER DETAIL DRAWER (With Multi-Media Tabs 1 of N + Author Links + External Study Links)
  // =========================================================================
  function openDrawer({ title, subtitle, badges = [], summary, details = [], scripture, literal, moral, typological, visual, authorKey, bookId, audio }) {
    document.getElementById("drawerTitle").textContent = title;
    document.getElementById("drawerSubtitle").textContent = subtitle || "";
    document.getElementById("drawerBadges").innerHTML = badges.map(b => `<span class="d-badge">${esc(b)}</span>`).join("");

    let html = "";
    if (scripture) {
      html += `<div style="margin-bottom:10px;"><span class="verse-pill">📖 ${esc(scripture)}</span></div>`;
    }
    if (bookId && COPTIC_LITURGY[bookId]) {
      const lit = COPTIC_LITURGY[bookId];
      html += `
        <div class="liturgy-badge-box">
          <span class="liturgy-badge-label">⛪ ${lang === "ar" ? "في الطقس القبطي:" : "Coptic Church Liturgy:"}</span>
          <span class="liturgy-badge-text">${esc(lang === "ar" ? lit.ar : lit.en)}</span>
        </div>
      `;
    }
    if (summary) {
      html += `<div class="drawer-summary">${esc(summary)}</div>`;
    }

    // External Book Resources: ukmidcopts.org Fr. Tadros PDFs + SPSA Church Fathers + Catena Bible + BibleProject Video
    if (bookId) {
      const bpList = BIBLE_PROJECT[bookId] || [];
      const catSlug = CATENA_SLUG[bookId];
      const spsaUrl = SPSA_LINKS[bookId];
      const directPdfs = FR_TADROS_DIRECT_PDF[bookId] || [];
      const bookObj = D.books.find(x => x.id === bookId);
      const qName = encodeURIComponent(`"Tadros Yacoub Malaty" "${bookObj ? bookObj.name : bookId}" commentary pdf`);
      html += `
        <div class="external-study-box">
          <div style="font-size:0.8rem; font-weight:800; color:var(--navy); margin-bottom:7px;">
            ${lang === "ar" ? "📚 مصادر وتفسير قبطي أرثوذكسي وفيديو السفر" : "📚 Coptic Orthodox Commentaries &amp; Book Overview Video"}
          </div>
          <div class="ext-btn-row">
            ${directPdfs.map(p => `
              <a class="ext-link-btn ext-coptic" href="${p.url}" target="_blank" rel="noopener">
                ✝ ${esc(p.label)}
              </a>
            `).join("")}
            ${directPdfs.length === 0 ? `
              <a class="ext-link-btn ext-coptic" href="https://www.google.com/search?q=${qName}" target="_blank" rel="noopener">
                🔎 ${lang === "ar" ? "تفسير القمص تادرس يعقوب ملطي (بحث PDF)" : "Fr. Tadros Yacoub Malaty (PDF Search)"}
              </a>
            ` : ""}
            ${spsaUrl ? `
              <a class="ext-link-btn ext-spsa" href="${spsaUrl}" target="_blank" rel="noopener">
                ⛪ ${lang === "ar" ? "تفسير SPSA (أصحاح بأصحاح)" : "SPSA Commentary (Ch. by Ch.)"}
              </a>
            ` : ""}
            ${catSlug ? `
              <a class="ext-link-btn ext-catena" href="https://catenabible.com/${catSlug}/1" target="_blank" rel="noopener">
                📜 ${lang === "ar" ? "تفاسير الآباء (Catena Bible)" : "Catena Bible (Church Fathers)"}
              </a>
            ` : ""}
            ${bpList.map(bp => `
              <a class="ext-link-btn ext-bp" href="${bp.url}" target="_blank" rel="noopener">
                ▶ BibleProject: ${esc(bp.label)}
              </a>
            `).join("")}
          </div>
        </div>
      `;
    }

    if (literal || moral || typological) {
      html += `
        <div class="lens-tabs" role="tablist">
          <button class="lens-tab active" data-lens="literal">${esc(t("tabLiteral"))}</button>
          <button class="lens-tab" data-lens="moral">${esc(t("tabMoral"))}</button>
          <button class="lens-tab" data-lens="typological">${esc(t("tabTypological"))}</button>
        </div>
        <div class="lens-panel" id="lensPanelContent">${esc(literal || summary)}</div>
      `;
    }

    // Author <-> Books clickable pills inside Detail Drawer
    if (authorKey && AUTHOR_BOOKS[authorKey]) {
      const ab = AUTHOR_BOOKS[authorKey];
      html += `
        <div class="author-books-box">
          <strong style="font-size:0.82rem; color:#78350f;">${esc(t("booksWrittenBy"))} ${esc(authorName(authorKey))}:</strong>
          <div class="author-books-pills">
            ${ab.books.map(bid => {
              const bk = D.books.find(x => x.id === bid);
              return bk ? `<button class="book-block cat-${bk.category} mini-book" style="width:auto; padding:4px 10px;" data-book="${bid}">${esc(bookName(bid))}</button>` : "";
            }).join("")}
          </div>
        </div>
      `;
    }

    if (details.length) {
      html += `<h4 style="margin:12px 0 6px; color:var(--navy);">${esc(t("courseKeyPoints"))}</h4><ul class="detail-list">`;
      details.forEach(d => { html += `<li>${esc(d)}</li>`; });
      html += `</ul>`;
    }

    // Multi-Media Tabs (1 of N, 2 of N...) supporting Maps + Infographics!
    const mediaList = Array.isArray(visual) ? visual : (visual ? [visual] : []);
    if (mediaList.length) {
      html += `
        <div class="drawer-media-box">
          <div class="media-tabs-header">
            <strong style="font-size:0.84rem; color:var(--navy);">${esc(t("visualAid"))} (<span id="mediaIdxCounter">1</span> / ${mediaList.length})</strong>
            <span style="font-size:0.72rem; color:var(--ink-muted);">${esc(t("clickToZoom"))}</span>
          </div>
          ${mediaList.length > 1 ? `
            <div class="media-tab-bar">
              ${mediaList.map((m, idx) => `
                <button class="media-tab-btn ${idx === 0 ? "active" : ""}" data-media-idx="${idx}">
                  ${idx + 1} of ${mediaList.length}: ${esc(m.label || m.title)}
                </button>
              `).join("")}
            </div>
          ` : ""}
          <div id="drawerMediaCaption" style="font-size:0.78rem; color:var(--ink-muted); margin-top:6px;">${esc(mediaList[0].title)}</div>
          <img id="drawerMediaImg" src="${esc(mediaList[0].file)}" alt="${esc(mediaList[0].title)}" class="drawer-zoom-img" />
        </div>
      `;
    }

    if (audio) {
      html += `
        <div class="drawer-media-box" style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
          <div>
            <strong style="font-size:0.84rem; color:var(--navy);">${esc(t("relatedAudio"))} (${esc(audio.session)})</strong>
            <div style="font-size:0.78rem; color:var(--ink-muted);">${esc(audio.title)}</div>
          </div>
          <button class="btn-primary" id="drawerPlayAudioBtn">${esc(t("listenBtn"))}</button>
        </div>
      `;
    }

    const body = document.getElementById("drawerBody");
    body.innerHTML = html;

    // Wire 3-Lens tabs
    const lensMap = { literal, moral, typological };
    body.querySelectorAll(".lens-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        body.querySelectorAll(".lens-tab").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("lensPanelContent").textContent = lensMap[btn.dataset.lens] || "—";
      });
    });

    // Wire Multi-Media Tabs + Lightbox
    let activeMediaIdx = 0;
    const imgEl = document.getElementById("drawerMediaImg");
    if (imgEl && mediaList.length) {
      body.querySelectorAll(".media-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          activeMediaIdx = Number(btn.dataset.mediaIdx);
          const item = mediaList[activeMediaIdx];
          imgEl.src = item.file;
          imgEl.alt = item.title;
          document.getElementById("drawerMediaCaption").textContent = item.title;
          document.getElementById("mediaIdxCounter").textContent = String(activeMediaIdx + 1);
          body.querySelectorAll(".media-tab-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
        });
      });
      imgEl.addEventListener("click", () => {
        const item = mediaList[activeMediaIdx];
        openLightbox(item.file, item.title, "");
      });
    }

    // Wire audio button
    const playBtn = document.getElementById("drawerPlayAudioBtn");
    if (playBtn && audio) {
      playBtn.addEventListener("click", () => playMiniAudio(audio));
    }

    document.getElementById("drawerBackdrop").classList.remove("hidden");
    document.getElementById("detailDrawer").classList.remove("hidden");
  }

  function closeDrawer() {
    lastDrawerOpener = null;
    document.getElementById("drawerBackdrop").classList.add("hidden");
    document.getElementById("detailDrawer").classList.add("hidden");
  }

  function openNodeById(id) {
    const n = D.timelineNodes[id];
    if (!n) return;
    lastDrawerOpener = () => openNodeById(id);
    const isAr = lang === "ar";
    const an = isAr && ARD.nodes[id] ? ARD.nodes[id] : null;
    const nodeAuthorMap = {
      "exodus-passover": "moses",
      "sinai-leviticus": "moses",
      "wilderness-deut": "moses",
      "conquest-joshua": "joshua",
      "united-david": "david",
      "united-solomon": "solomon",
      "esther-ezra-nehemiah": "ezra"
    };
    const baseDetails = an ? an.details : n.details;
    const extraDetails = (id === "malachi-silent-years" && isAr)
      ? [...baseDetails, ...AR.sectsArabic]
      : baseDetails;
    openDrawer({
      title: an ? an.title : n.title,
      subtitle: `${an ? an.date : n.date} • ${isAr ? "محاضرة:" : "Course Session:"} ${n.session}`,
      badges: [an ? an.badge : n.badge, n.session, n.seedLine ? (isAr ? "نسل الموعد" : "Messianic Seed Line") : (isAr ? "حدث تاريخي" : "Historical Milestone")],
      summary: an ? an.summary : n.summary,
      details: extraDetails,
      scripture: n.scripture,
      literal: an ? an.literal : n.literal,
      moral: an ? an.moral : n.moral,
      typological: an ? an.typological : n.typological,
      visual: NODE_VISUALS[id],
      authorKey: nodeAuthorMap[id] || null,
      audio: ERA_AUDIO[n.era]
    });
  }

  function openBookById(id) {
    const b = D.books.find(x => x.id === id);
    if (!b) return;
    lastDrawerOpener = () => openBookById(id);
    const isAr = lang === "ar";
    const ab = isAr && ARD.books[id] ? ARD.books[id] : null;
    const catLabels = { law: t("catLaw"), history: t("catHistory"), poetry: t("catPoetry"), major: t("catMajor"), minor: t("catMinor"), deutero: t("catDeutero") };
    openDrawer({
      title: isAr ? `سفر ${bookName(b.id)}` : `Book of ${b.name}`,
      subtitle: `${b.chapters} ${isAr ? "أصحاح" : "Chapters"} • ${ab ? ab.author : b.author} • ${b.date}`,
      badges: [catLabels[b.category] || b.category, b.session],
      summary: ab ? ab.summary : b.summary,
      scripture: b.keyVerse,
      literal: ab ? ab.literal : b.literal,
      moral: ab ? ab.moral : b.moral,
      typological: ab ? ab.typological : b.typological,
      visual: NODE_VISUALS[b.id] || null,
      authorKey: BOOK_TO_AUTHOR[b.id] || null,
      bookId: b.id,
      audio: ERA_AUDIO[b.era]
    });
  }

  function openJudgeByIdx(idx) {
    const j = D.judges[idx];
    if (!j) return;
    lastDrawerOpener = () => openJudgeByIdx(idx);
    const isAr = lang === "ar";
    const aj = isAr && ARD.judges[idx] ? ARD.judges[idx] : null;
    openDrawer({
      title: isAr ? `القاضي #${j.num}: ${aj ? aj.name : j.name}` : `Judge #${j.num}: ${j.name}`,
      subtitle: isAr ? `الفترة: ${j.dates} • الأعداء: ${aj ? aj.oppressor : j.oppressor}` : `Dates: ${j.dates} • Oppressor: ${j.oppressor}`,
      badges: isAr ? ["عصر القضاة", "OT 3"] : ["Period of the Judges", "OT 3"],
      summary: aj ? aj.notes : j.notes,
      scripture: j.scripture,
      literal: isAr
        ? `خدم ${aj ? aj.name : j.name} في عصر القضاة (${j.dates}) لخلاص إسرائيل من ${aj ? aj.oppressor : j.oppressor}.`
        : `${j.name} served during Israel's tribal confederation (${j.dates}), delivering Israel from ${j.oppressor}.`,
      moral: isAr
        ? "جزء من دورة القضاة: كلما صرخ الشعب بالتوبة أقام الله لهم مخلّصاً بمراحمه (ميخا ٧: ١٩)."
        : "Part of the Judges Cycle: when Israel cried out in repentance, God raised a deliverer out of sheer compassion (Micah 7:19).",
      typological: isAr
        ? "كل قاضٍ أرضي خلّص الشعب مؤقتاً، مشيراً للمسيح الملك والمخلّص الأبدي."
        : "Each earthly judge delivered Israel temporarily, pointing forward to Christ the eternal King and Deliverer.",
      visual: NODE_VISUALS["judges-period"],
      audio: ERA_AUDIO["judges"]
    });
  }

  function openKing(kingdom, idx) {
    const k = kingdom === "israel" ? D.kingsIsrael[idx] : D.kingsJudah[idx];
    if (!k) return;
    lastDrawerOpener = () => openKing(kingdom, idx);
    const isAr = lang === "ar";
    const isIsrael = kingdom === "israel";
    const ak = isAr ? (isIsrael ? ARD.kingsIsrael[idx] : ARD.kingsJudah[idx]) : null;
    const statusLabel = isAr
      ? (k.status === "good" ? (k.tier === "wholehearted" ? "صالح ★ مخلص بكل القلب" : k.tier === "almost" ? "صالح (مطيع تقريباً)" : "صالح (+)") : k.status === "usurper" ? "ملكة مغتصبة (*)" : "شرير (−)")
      : (k.status === "good" ? (k.tier === "wholehearted" ? "GOOD ★ Wholehearted" : k.tier === "almost" ? "GOOD (Almost Obedient)" : "GOOD (+)") : k.status === "usurper" ? "USURPER QUEEN (*)" : "EVIL (−)");

    openDrawer({
      title: isAr ? `${k.status === "usurper" ? "الملكة" : "الملك"} ${ak ? ak.name : k.name}` : `${k.status === "usurper" ? "Queen" : "King"} ${k.name}`,
      subtitle: isAr
        ? `${isIsrael ? "المملكة الشمالية (إسرائيل • السامرة)" : "المملكة الجنوبية (يهوذا • أورشليم)"} • ${k.dates}`
        : `${isIsrael ? "Northern Kingdom (Israel • Samaria)" : "Southern Kingdom (Judah • Jerusalem)"} • ${k.dates}`,
      badges: [`#${k.num}`, statusLabel, "OT 4"],
      summary: ak ? ak.notes : k.notes,
      scripture: k.scripture,
      literal: isAr
        ? `ملك في الفترة ${k.dates} على ${isIsrael ? "المملكة الشمالية لإسرائيل (١٠ أسباط)" : "المملكة الجنوبية ليهوذا (سبطان)"}.`
        : `Reigned ${k.dates} in the ${isIsrael ? "Northern Kingdom of Israel (10 tribes)" : "Southern Kingdom of Judah (2 tribes)"}.`,
      moral: isAr
        ? (k.tier === "almost"
          ? "واجب OT 4 («المطيعون تقريباً»): أطاع الله في أمور كثيرة «إلا أن المرتفعات لم تُنزع». ما المساحة التي ما زلت أحتفظ بها لنفسي؟"
          : k.tier === "wholehearted"
            ? "واجب OT 4 («المخلصون بكل القلب»): سار في الطاعة الكاملة فأزال المرتفعات واتكل على الله تماماً!"
            : isIsrael
              ? "سار في «خطية يربعام» — مما يبرهن أن تطويع العبادة لأهداف سياسية يفسد الأجيال."
              : "أمانة كل ملك كانت تشكّل مباشرة المسار الروحي لشعب العهد.")
        : (k.tier === "almost"
          ? "OT 4 Assignment ('Almost Obedient'): Obeyed in many areas, YET held back one area (the high places). What area am I holding back?"
          : k.tier === "wholehearted"
            ? "OT 4 Assignment ('Wholehearted'): Went all the way in obedience — removing high places and trusting God completely!"
            : isIsrael
              ? "Followed 'the sin of Jeroboam' — proving how compromising worship for political control corrupts every generation."
              : "Every king's faithfulness directly shaped the spiritual trajectory of the covenant people."),
      typological: isAr
        ? (isIsrael
          ? "تدهور ملوك الشمال يبرز حاجتنا لبرّ الملك الأبدي يسوع المسيح."
          : "حفظ الله سراج داود وخط «نسل الموعد» في يهوذا رغم ضعف البشر (تك ٤٩: ١٠).")
        : (isIsrael
          ? "Israel's tragic decline contrasts earthly kingship with the eternal righteousness of Christ."
          : "God preserved David's lamp and the Messianic Seed Line in Judah despite human failure (Gen 49:10)."),
      visual: k.tier ? [{ label: "Wholehearted vs Almost", file: "app/assets/kings-assignment.png", title: "Almost Obedient vs Wholehearted Kings" }] : NODE_VISUALS["divided-kingdom-split"],
      audio: ERA_AUDIO["divided"]
    });
  }

  function openProphetById(id) {
    const p = D.prophets.find(x => x.id === id);
    if (!p) return;
    lastDrawerOpener = () => openProphetById(id);
    const isAr = lang === "ar";
    const ap = isAr && ARD.prophets[id] ? ARD.prophets[id] : null;
    const book = D.books.find(b => b.id === id);
    const ab = isAr && ARD.books[id] ? ARD.books[id] : null;
    openDrawer({
      title: isAr ? `النبي ${ap ? ap.name : p.name}` : `Prophet ${p.name}`,
      subtitle: `${ap ? ap.group : p.group} • ${isAr ? "الموجّه إليهم:" : "Audience:"} ${ap ? ap.audience : p.audience} • ${p.dates}`,
      badges: [ap ? ap.group : p.group, "OT 5"],
      summary: ap ? ap.summary : p.summary,
      scripture: p.keyVerse,
      literal: ab ? ab.literal : (book ? book.literal : (isAr ? `خدم في ${ap ? ap.audience : p.audience} (${p.dates}) داعياً الشعب للتوبة.` : `Ministered to ${p.audience} (${p.dates}) calling the people to repent before covenant judgment fell.`)),
      moral: ab ? ab.moral : (book ? book.moral : (isAr ? "استجب لنداء الله بالتوبة الصادقة والأمانة." : "Heed God's call to wholehearted repentance and faithfulness.")),
      typological: ab ? ab.typological : (book ? book.typological : (isAr ? "أشار الأنبياء لما هو أبعد من الدينونة إلى الفداء الكامل في المسيح." : "Prophets pointed beyond immediate judgment to God's ultimate restoration in Christ.")),
      bookId: book ? book.id : null,
      audio: ERA_AUDIO["exile"]
    });
  }

  // =========================================================================
  // 3. COMPANION VIEWS: FOUNDATIONS, DIRECTORY, GALLERY, MEDIA, STUDY
  // =========================================================================
  function renderFoundations() {
    const f = D.foundations;
    document.getElementById("foundationsContainer").innerHTML = `
      <div class="section-header">
        <h2>Foundations, Divine Inspiration &amp; Covenant Architecture (OT 1 &amp; OT 2)</h2>
        <p>How God inspired Scripture, why the New Covenant fulfills the Old, the 3 approaches to reading the OT, and the Coptic Orthodox Septuagint Canon.</p>
      </div>

      <div class="analogy-box">
        <h3>🧭 What Was "Wrong" With the Old Covenant? (Map vs. Engine Analogy — OT 1)</h3>
        <p><strong>The Law acts like a mirror and a perfect map:</strong> It shows the destination and reveals exactly where we went off-road, but a map cannot give a car gas! The Old Covenant wasn't bad — the rules were perfect. The problem was the <strong>power source (our fallen human nature / broken engine)</strong>.</p>
        <p style="margin-bottom:0;"><strong>The New Covenant fixes the engine:</strong> Animal blood covered the "dirt" outside while the engine stayed broken. The blood of Jesus kills the old broken engine and gives us His own life! Through the Holy Spirit, God writes His law on our hearts — transforming duty into desire (Heb 8:6–13; Gal 3:19–24).</p>
      </div>

      <h3 style="color:var(--navy-deep); margin-bottom:10px;">1. Eight Methods of Divine Inspiration (Coptic Orthodox Theology — OT 1)</h3>
      <div class="card-grid">
        ${f.inspirationMethods.map(m => `
          <div class="card">
            <h3>${m.num}. ${esc(m.title)}</h3>
            <p>${esc(m.desc)}</p>
            <span class="verse-pill">📖 ${esc(m.verses)}</span>
          </div>
        `).join("")}
      </div>

      <h3 style="color:var(--navy-deep); margin-bottom:10px;">2. Abrahamic Covenant (Faith) vs. New Covenant (Christ)</h3>
      <div class="table-wrap">
        <table class="ot-table">
          <thead><tr><th>Category</th><th>Abrahamic Covenant (OT)</th><th>New Covenant (Christ)</th></tr></thead>
          <tbody>
            ${f.covenantsAbrahamic.map(r => `<tr><td><strong>${esc(r.category)}</strong></td><td>${esc(r.old)}</td><td>${esc(r.newC)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>

      <h3 style="color:var(--navy-deep); margin-bottom:10px;">3. Mosaic Covenant (Obey) vs. New Covenant (Christ)</h3>
      <div class="table-wrap">
        <table class="ot-table">
          <thead><tr><th>Category</th><th>Mosaic Covenant (Sinai)</th><th>New Covenant (Christ)</th></tr></thead>
          <tbody>
            ${f.covenantsMosaic.map(r => `<tr><td><strong>${esc(r.category)}</strong></td><td>${esc(r.old)}</td><td>${esc(r.newC)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>

      <h3 style="color:var(--navy-deep); margin-bottom:10px;">4. Three Approaches to Reading the Old Testament (OT 1)</h3>
      <div class="card-grid">
        ${f.approaches.map(a => `
          <div class="card" style="border-top:4px solid ${a.color};">
            <h3>${a.num}. ${esc(a.name)}</h3>
            <p>${esc(a.desc)}</p>
          </div>
        `).join("")}
      </div>

      <h3 style="color:var(--navy-deep); margin-bottom:10px;">5. Old Testament Canons: TaNaKh vs. Septuagint (LXX) vs. Protestant (OT 2)</h3>
      <div class="card-grid">
        ${f.canons.map(c => `
          <div class="card">
            <h3>${esc(c.name)}</h3>
            <p><span class="verse-pill">${esc(c.count)}</span></p>
            <p><strong>Structure:</strong> ${esc(c.order)}</p>
            <p>${esc(c.notes)}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderDirectory(filter = "all") {
    const container = document.getElementById("directoryContainer");
    const filters = [
      { id: "all", label: "All Kings (39)" },
      { id: "good", label: "Good Kings of Judah (8)" },
      { id: "wholehearted", label: "★ Wholehearted (Hezekiah & Josiah)" },
      { id: "almost", label: "Almost Obedient (Asa, Jehoshaphat, Amaziah)" },
      { id: "israel", label: "Northern Kings — Israel (19)" },
      { id: "judah", label: "Southern Kings — Judah (20)" },
      { id: "judges", label: "Judges (16)" },
      { id: "prophets", label: "Prophets (18)" }
    ];

    let cardsHtml = "";
    if (filter === "judges") {
      cardsHtml = D.judges.map((j, idx) => `
        <div class="card" style="cursor:pointer; border-left:4px solid var(--navy);" data-judge="${idx}">
          <h3>#${j.num} ${esc(j.name)}</h3>
          <p><span class="verse-pill">${esc(j.dates)}</span> &nbsp; <small>vs. ${esc(j.oppressor)}</small></p>
          <p>${esc(j.notes)}</p>
        </div>
      `).join("");
    } else if (filter === "prophets") {
      cardsHtml = D.prophets.map(p => `
        <div class="card" style="cursor:pointer; border-left:4px solid var(--prophet-amber);" data-prophet="${p.id}">
          <h3>${esc(p.name)}</h3>
          <p><span class="verse-pill">${esc(p.group)}</span> <small>${esc(p.dates)}</small></p>
          <p><strong>Audience:</strong> ${esc(p.audience)}</p>
          <p>${esc(p.summary)}</p>
        </div>
      `).join("");
    } else {
      const list = [];
      if (filter === "all" || filter === "israel") {
        D.kingsIsrael.forEach((k, idx) => list.push({ ...k, kingdom: "israel", idx }));
      }
      if (filter !== "israel") {
        D.kingsJudah.forEach((k, idx) => {
          if (filter === "good" && k.status !== "good") return;
          if (filter === "wholehearted" && k.tier !== "wholehearted") return;
          if (filter === "almost" && k.tier !== "almost") return;
          list.push({ ...k, kingdom: "judah", idx });
        });
      }
      cardsHtml = list.map(k => {
        const borderCol = k.status === "good" ? "var(--good-green)" : k.status === "usurper" ? "var(--usurper-purple)" : "var(--bad-red)";
        return `
          <div class="card" style="cursor:pointer; border-left:5px solid ${borderCol};" data-king-${k.kingdom}="${k.idx}">
            <h3>${k.num}. ${k.tier === "wholehearted" ? "★ " : ""}${esc(k.name)}</h3>
            <p><span class="verse-pill">${k.kingdom === "israel" ? "ISRAEL (North)" : "JUDAH (South)"} • ${esc(k.dates)}</span></p>
            <p>${esc(k.notes)}</p>
          </div>
        `;
      }).join("");
    }

    container.innerHTML = `
      <div class="section-header">
        <h2>Kings, Judges &amp; Prophets Explorer</h2>
        <p>Filter and click any ruler, judge, or prophet for full course notes, Scripture references, and spiritual applications.</p>
      </div>
      <div class="filter-bar">
        ${filters.map(f => `<button class="filter-btn ${f.id === filter ? "active" : ""}" data-dir-filter="${f.id}">${f.label}</button>`).join("")}
      </div>
      <div class="card-grid">${cardsHtml}</div>
    `;

    container.querySelectorAll("[data-dir-filter]").forEach(btn => {
      btn.addEventListener("click", () => renderDirectory(btn.dataset.dirFilter));
    });
  }

  function renderGallery() {
    const container = document.getElementById("galleryContainer");
    container.innerHTML = `
      <div class="section-header">
        <h2>Course Maps &amp; Visual Infographics</h2>
        <p>Every map, chart, and visual diagram from the course folder and OT 1–5 presentations. Click any visual to inspect fullscreen.</p>
      </div>
      <div class="card-grid">
        ${D.gallery.map((g, i) => `
          <div class="gallery-card" data-gal="${i}">
            <img class="gallery-thumb" src="${esc(g.file)}" alt="${esc(g.title)}" loading="lazy" />
            <div class="gallery-info">
              <span class="verse-pill">${esc(g.era)}</span>
              <h4>${esc(g.title)}</h4>
              <p>${esc(g.desc)}</p>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    container.querySelectorAll("[data-gal]").forEach(card => {
      card.addEventListener("click", () => {
        const g = D.gallery[Number(card.dataset.gal)];
        openLightbox(g.file, g.title, g.desc);
      });
    });
  }

  function renderMedia() {
    const container = document.getElementById("mediaContainer");
    const isAr = lang === "ar";
    const ppts = D.presentations || [];
    container.innerHTML = `
      <div class="section-header">
        <h2>${isAr ? "الصوتيات والفيديو وعروض الكورس (OT 1–5)" : "Course Audio Podcasts, Video Lessons &amp; Presentations (OT 1–5)"}</h2>
        <p>${isAr ? "شغّل الفيديوهات والصوتيات مباشرة عبر Google Drive، أو افتح عروض PowerPoint (OT 1–5)." : "Stream any course video or audio podcast directly via Google Drive, or open the OT 1–5 PowerPoint presentations!"}</p>
      </div>

      ${ppts.length ? `
        <h3 style="color:var(--navy-deep); margin:0 0 12px;">📊 ${isAr ? "عروض PowerPoint للكورس (OT 1–5)" : "Course Slide Presentations (OT 1–5)"}</h3>
        <div class="card-grid" style="margin-bottom:28px;">
          ${ppts.map(p => `
            <div class="media-card" style="border-top:4px solid var(--gold);">
              <span class="verse-pill" style="align-self:flex-start;">${esc(p.session)} • 📊 PowerPoint</span>
              <h3 style="margin:0; font-size:0.98rem; color:var(--navy-deep);">${esc(p.title)}</h3>
              <p style="margin:0; font-size:0.82rem; color:var(--ink-muted);">${esc(p.desc)}</p>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto;">
                <a class="btn-primary" style="text-decoration:none; display:inline-block;" href="https://drive.google.com/file/d/${p.driveId}/view" target="_blank" rel="noopener">
                  ▶ ${isAr ? "عرض الشرائح" : "View Slides"}
                </a>
                <a class="btn-outline" style="text-decoration:none; display:inline-block;" href="https://drive.google.com/uc?export=download&id=${p.driveId}" target="_blank" rel="noopener">
                  ⬇ ${isAr ? "تحميل PPTX" : "Download PPTX"}
                </a>
              </div>
            </div>
          `).join("")}
        </div>
      ` : ""}

      <h3 style="color:var(--navy-deep); margin:0 0 12px;">🎬 ${isAr ? "الفيديوهات والبودكاست الصوتي" : "Video Overviews &amp; Audio Podcasts"}</h3>
      <div class="card-grid">
        ${D.mediaLessons.map((m, i) => `
          <div class="media-card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span class="verse-pill">${esc(m.session)} • ${m.type === "video" ? "🎬 Video" : "🎧 Audio Podcast"}</span>
              ${m.driveId ? `<a href="https://drive.google.com/file/d/${m.driveId}/view" target="_blank" rel="noopener" style="font-size:0.74rem; color:var(--navy); font-weight:700; text-decoration:none;">↗ Drive</a>` : ""}
            </div>
            <h3 style="margin:0; font-size:1rem; color:var(--navy-deep);">${esc(m.title)}</h3>
            <p style="margin:0; font-size:0.83rem; color:var(--ink-muted);">${esc(m.desc)}</p>
            ${m.driveId
              ? (m.type === "video"
                ? `<iframe class="drive-video-frame" src="https://drive.google.com/file/d/${m.driveId}/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>`
                : `<iframe class="drive-audio-frame" src="https://drive.google.com/file/d/${m.driveId}/preview" allow="autoplay" loading="lazy"></iframe>
                   <button class="btn-primary" data-mini-audio="${i}">🎧 ${isAr ? "تشغيل في الشريط السفلي أثناء التصفح" : "Play in Mini-Bar & Browse Chart"}</button>`)
              : (m.type === "video"
                ? `<video controls preload="metadata" src="${esc(m.file)}"></video>`
                : `<audio controls preload="metadata" src="${esc(m.file)}"></audio>
                   <button class="btn-primary" data-mini-audio="${i}">🎧 Play in Mini-Bar &amp; Browse Chart</button>`)
            }
          </div>
        `).join("")}
      </div>
    `;

    container.querySelectorAll("[data-mini-audio]").forEach(btn => {
      btn.addEventListener("click", () => {
        const m = D.mediaLessons[Number(btn.dataset.miniAudio)];
        playMiniAudio(m);
        switchView("chart");
      });
    });
  }

  function renderStudy() {
    const container = document.getElementById("studyContainer");
    container.innerHTML = `
      <div class="section-header">
        <h2>Course Assignments &amp; Interactive Self-Check Quiz</h2>
        <p>Review the four Coptic Orthodox course assignments (Passover Lamb, Psalm 151, Good-but-not-Perfect Kings, ACJPIR Prayer) and test your mastery.</p>
      </div>

      <h3 style="color:var(--navy-deep); margin-bottom:12px;">📝 Course Assignments &amp; Workshops</h3>
      <div class="card-grid">
        ${D.assignments.map((a, i) => `
          <div class="card">
            <h3>${esc(a.title)}</h3>
            <p><span class="verse-pill">📖 ${esc(a.readings)}</span></p>
            <img src="${esc(a.image)}" alt="${esc(a.title)}" style="width:100%; border-radius:8px; margin:8px 0; cursor:pointer; border:1px solid var(--parchment-border);" data-assign-img="${i}" />
            <ul class="detail-list" style="margin-bottom:0;">
              ${a.prompts.map(p => `<li>${esc(p)}</li>`).join("")}
            </ul>
          </div>
        `).join("")}
      </div>

      <h3 style="color:var(--navy-deep); margin:24px 0 12px;">🎯 Course Mastery Self-Check Quiz (<span id="quizScore">0</span> / ${D.quiz.length})</h3>
      <div id="quizList">
        ${D.quiz.map((q, qi) => `
          <div class="quiz-card" data-qi="${qi}">
            <strong>Q${qi + 1}. ${esc(q.q)}</strong>
            <div class="quiz-options">
              ${q.options.map((opt, oi) => `<button class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${esc(opt)}</button>`).join("")}
            </div>
            <div class="quiz-exp hidden" id="qexp-${qi}">${esc(q.exp)}</div>
          </div>
        `).join("")}
      </div>
    `;

    container.querySelectorAll("[data-assign-img]").forEach(img => {
      img.addEventListener("click", () => {
        const a = D.assignments[Number(img.dataset.assignImg)];
        openLightbox(a.image, a.title, a.readings);
      });
    });

    const answered = new Set();
    let score = 0;
    container.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const qi = Number(btn.dataset.qi);
        const oi = Number(btn.dataset.oi);
        if (answered.has(qi)) return;
        answered.add(qi);
        const q = D.quiz[qi];
        const card = container.querySelector(`.quiz-card[data-qi="${qi}"]`);
        card.querySelectorAll(".quiz-opt").forEach((b, idx) => {
          if (idx === q.answer) b.classList.add("correct");
          else if (idx === oi) b.classList.add("wrong");
        });
        if (oi === q.answer) {
          score++;
          document.getElementById("quizScore").textContent = score;
        }
        document.getElementById(`qexp-${qi}`).classList.remove("hidden");
      });
    });
  }

  // =========================================================================
  // 4. LIGHTBOX, MINI AUDIO, NAVIGATION & GLOBAL SEARCH
  // =========================================================================
  function openLightbox(src, title, desc) {
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxTitle").textContent = title || "";
    document.getElementById("lightboxDesc").textContent = desc || "";
    document.getElementById("lightbox").classList.remove("hidden");
  }

  function closeLightbox() {
    document.getElementById("lightbox").classList.add("hidden");
  }

  let currentPlaybackRate = 1;

  function playMiniAudio(mediaObjOrFile, legacyTitle) {
    const bar = document.getElementById("miniAudioBar");
    const body = document.getElementById("miniAudioBody");
    const nativeWrap = document.getElementById("miniNativeWrap");
    const player = document.getElementById("miniAudioPlayer");
    const driveLink = document.getElementById("miniDriveLink");
    let frame = document.getElementById("miniDriveFrame");
    const isObj = typeof mediaObjOrFile === "object" && mediaObjOrFile !== null;
    const title = isObj ? mediaObjOrFile.title : legacyTitle;
    const driveId = isObj ? mediaObjOrFile.driveId : null;
    const file = isObj ? mediaObjOrFile.file : mediaObjOrFile;

    document.getElementById("miniAudioTitle").textContent = title || "Course Audio";
    bar.classList.remove("collapsed");
    const colBtn = document.getElementById("miniAudioCollapse");
    if (colBtn) colBtn.textContent = "−";

    const showDriveIframe = () => {
      player.pause();
      player.onerror = null;
      nativeWrap.classList.add("hidden");
      if (!frame) {
        frame = document.createElement("iframe");
        frame.id = "miniDriveFrame";
        frame.className = "mini-drive-frame";
        frame.allow = "autoplay";
        body.appendChild(frame);
      }
      frame.classList.remove("hidden");
      frame.src = `https://drive.google.com/file/d/${driveId}/preview`;
    };

    if (driveId) {
      if (driveLink) {
        driveLink.href = `https://drive.google.com/file/d/${driveId}/view`;
        driveLink.classList.remove("hidden");
      }
      // Try native HTML5 audio first (enables instant autoplay + 1x-2x speed controls!).
      // If Google Drive blocks direct streaming in the browser, fall back cleanly to Drive's /preview iframe.
      if (frame) {
        frame.src = "";
        frame.classList.add("hidden");
      }
      nativeWrap.classList.remove("hidden");
      const isLocal = location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
      player.onerror = () => {
        if (driveId) showDriveIframe();
      };
      player.src = isLocal && file ? file : `https://docs.google.com/uc?export=open&id=${driveId}`;
      player.playbackRate = currentPlaybackRate;
      const playPromise = player.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {
          // If native direct stream fails to load/play, fallback to Drive preview iframe
          if (!isLocal && player.readyState === 0) {
            setTimeout(() => {
              if (player.readyState === 0 && driveId) showDriveIframe();
            }, 1800);
          }
        });
      }
    } else {
      if (frame) {
        frame.src = "";
        frame.classList.add("hidden");
      }
      if (driveLink) driveLink.classList.add("hidden");
      nativeWrap.classList.remove("hidden");
      player.onerror = null;
      player.src = file;
      player.playbackRate = currentPlaybackRate;
      player.play().catch(() => {});
    }
    bar.classList.remove("hidden");
  }

  function switchView(viewName) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById(`view-${viewName}`).classList.add("active");
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === viewName));
    if (viewName === "katamaros" && !katamarosLoaded) {
      loadKatamaros();
    }
  }

  // =========================================================================
  // 3C. DAILY COPTIC ORTHODOX KATAMAROS (Live via api.katameros.app)
  // =========================================================================
  let katamarosDate = new Date();
  let katamarosLoaded = false;
  let katamarosFilter = "all";

  function formatDateForInput(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function formatDateForApi(d) {
    const day = String(d.getDate()).padStart(2, "0");
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const y = d.getFullYear();
    return `${day}-${m}-${y}`;
  }

  function matchOtBookId(bookLabel) {
    if (!bookLabel) return null;
    const raw = String(bookLabel).replace(/[\u064B-\u065F\u0670]/g, "").trim(); // strip Arabic tashkeel
    const norm = raw.toLowerCase().replace(/\s+/g, "").replace(/^songofsolomon$/, "songofsongs").replace(/^psalm$/, "psalms");
    const arAliases = { "مزمور": "psalms", "المزمور": "psalms", "مزامير": "psalms", "اشعياء": "isaiah", "أشعياء": "isaiah", "ارميا": "jeremiah", "أمثال": "proverbs", "امثال": "proverbs" };
    if (arAliases[raw]) return arAliases[raw];
    for (const b of D.books) {
      if (b.id === norm || b.name.toLowerCase().replace(/\s+/g, "") === norm) return b.id;
      if (AR.books[b.id]) {
        const arClean = AR.books[b.id].replace(/\s+/g, "");
        if (arClean === raw.replace(/\s+/g, "") || arClean.replace(/^ال/, "") === raw.replace(/\s+/g, "").replace(/^ال/, "")) return b.id;
      }
    }
    return null;
  }

  async function loadKatamaros() {
    const container = document.getElementById("katamarosContainer");
    if (!container) return;
    katamarosLoaded = true;
    const isAr = lang === "ar";
    const apiDate = formatDateForApi(katamarosDate);
    const langId = isAr ? 3 : 2;
    const url = `https://api.katameros.app/readings/gregorian/${apiDate}?languageId=${langId}`;

    container.innerHTML = `
      <div class="section-header">
        <h2>${isAr ? "القطمارس اليومي الكنسي (القراءات اليومية)" : "Daily Coptic Orthodox Katamaros"}</h2>
        <p>${isAr ? "القراءات الكنسية اليومية والسنكسار مباشرة حسب التقويم القبطي (ترجمة فان دايك بالتشكيل)." : "Live daily Coptic Orthodox liturgical readings &amp; Synaxarium (NKJV / Arabic Van Dyke), powered by Katameros API."}</p>
      </div>
      <div class="kata-controls">
        <div class="kata-date-nav">
          <button id="kataPrev">${isAr ? "اليوم السابق ←" : "← Prev Day"}</button>
          <input type="date" id="kataDateInput" value="${formatDateForInput(katamarosDate)}" />
          <button id="kataToday">${isAr ? "اليوم" : "Today"}</button>
          <button id="kataNext">${isAr ? "→ اليوم التالي" : "Next Day →"}</button>
        </div>
        <div class="kata-coptic-banner">
          <div class="kata-coptic-date" id="kataCopticDate">${isAr ? "جاري التحميل..." : "Loading Coptic date..."}</div>
          <div class="kata-feast-title" id="kataFeastTitle"></div>
        </div>
      </div>
      <div id="kataFilterBar" class="filter-bar"></div>
      <div id="kataContent" class="kata-loading">${isAr ? "⏳ جاري تحميل قراءات القطمارس اليومي..." : "⏳ Loading today's Coptic Orthodox Katamaros readings..."}</div>
    `;

    document.getElementById("kataPrev").addEventListener("click", () => {
      katamarosDate = new Date(katamarosDate.getTime() - 86400000);
      katamarosFilter = "all";
      loadKatamaros();
    });
    document.getElementById("kataNext").addEventListener("click", () => {
      katamarosDate = new Date(katamarosDate.getTime() + 86400000);
      katamarosFilter = "all";
      loadKatamaros();
    });
    document.getElementById("kataToday").addEventListener("click", () => {
      katamarosDate = new Date();
      katamarosFilter = "all";
      loadKatamaros();
    });
    document.getElementById("kataDateInput").addEventListener("change", (e) => {
      if (!e.target.value) return;
      const [y, m, d] = e.target.value.split("-").map(Number);
      katamarosDate = new Date(y, m - 1, d);
      katamarosFilter = "all";
      loadKatamaros();
    });

    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();

      document.getElementById("kataCopticDate").textContent = data.copticDate || apiDate;
      document.getElementById("kataFeastTitle").textContent = data.title || "";

      const sections = Array.isArray(data.sections) ? data.sections : [];
      if (!sections.length) {
        document.getElementById("kataContent").innerHTML = `<div class="card"><p>${isAr ? "لا توجد قراءات مسجلة لهذا التاريخ." : "No readings returned for this date."}</p></div>`;
        return;
      }

      // Section Filter Pills
      const filterBar = document.getElementById("kataFilterBar");
      const renderSections = () => {
        filterBar.innerHTML = [
          `<button class="filter-btn ${katamarosFilter === "all" ? "active" : ""}" data-kf="all">${isAr ? "الكل" : "All Sections"}</button>`,
          ...sections.map((s, idx) => `<button class="filter-btn ${katamarosFilter === String(idx) ? "active" : ""}" data-kf="${idx}">${esc(s.title || s.name || `Section ${idx + 1}`)}</button>`)
        ].join("");

        filterBar.querySelectorAll("[data-kf]").forEach(btn => {
          btn.addEventListener("click", () => {
            katamarosFilter = btn.dataset.kf;
            renderSections();
          });
        });

        const visible = katamarosFilter === "all" ? sections : [sections[Number(katamarosFilter)]].filter(Boolean);
        const contentEl = document.getElementById("kataContent");
        contentEl.className = "";
        contentEl.innerHTML = visible.map((sec, sIdx) => {
          const subs = Array.isArray(sec.subSections) ? sec.subSections : [];
          const subsHtml = subs.map(sub => {
            const readings = Array.isArray(sub.readings) ? sub.readings : [];
            const intro = sub.introduction ? `<div class="kata-intro">${esc(sub.introduction)}</div>` : "";
            const outro = sub.conclusion ? `<div class="kata-outro">${esc(sub.conclusion)}</div>` : "";

            const readingsHtml = readings.map(r => {
              let out = "";
              if (r.title) out += `<div style="font-weight:700; color:var(--navy); margin:6px 0;">${esc(r.title)}</div>`;
              if (r.introduction) out += `<div class="kata-intro">${esc(r.introduction)}</div>`;

              // Synaxarium or HTML reading
              if (r.html) {
                out += `<div class="kata-synax-html">${r.html}</div>`;
              }

              // Scripture passages
              const passages = Array.isArray(r.passages) ? r.passages : [];
              passages.forEach(p => {
                const bName = p.bookTranslation || p.bookName || "";
                const ref = p.ref || (bName ? `${bName}${p.chapter ? " " + p.chapter : ""}` : "");
                const otId = matchOtBookId(bName);
                out += `
                  <div class="kata-sub-header" style="margin-top:8px;">
                    ${ref ? `<span class="kata-passage-ref">📖 ${esc(ref)}</span>` : ""}
                    ${otId ? `<button class="btn-outline" style="padding:3px 9px; font-size:0.74rem;" data-book="${otId}">✝ ${isAr ? "تفسير وملاحظات السفر" : "Open OT Book Notes & PDF"}</button>` : ""}
                  </div>
                `;
                const verses = Array.isArray(p.verses) ? p.verses : [];
                if (verses.length) {
                  out += `<div class="kata-verses">${verses.map(v => {
                    const num = v.number ?? v.verseNumber ?? "";
                    const txt = v.text ?? v.content ?? "";
                    return `${num ? `<span class="kata-verse-num">${esc(num)}</span>` : ""}${esc(txt)} `;
                  }).join("")}</div>`;
                }
              });

              if (r.conclusion) out += `<div class="kata-outro">${esc(r.conclusion)}</div>`;
              return out;
            }).join("");

            return `
              <div class="kata-subsection">
                <div class="kata-sub-header">
                  <span class="kata-sub-title">${esc(sub.title || sub.name || "")}</span>
                </div>
                ${intro}${readingsHtml}${outro}
              </div>
            `;
          }).join("");

          return `
            <div class="kata-section-card">
              <div class="kata-section-head" data-kata-toggle="${sIdx}">
                <h3>✝ ${esc(sec.title || sec.name || "Readings")}</h3>
                <span style="font-size:0.85rem; color:var(--ink-muted);">▾</span>
              </div>
              <div class="kata-section-body" id="kata-body-${sIdx}">${subsHtml}</div>
            </div>
          `;
        }).join("");

        contentEl.querySelectorAll("[data-kata-toggle]").forEach(head => {
          head.addEventListener("click", () => {
            const body = document.getElementById(`kata-body-${head.dataset.kataToggle}`);
            if (body) body.classList.toggle("hidden");
          });
        });
      };

      renderSections();
    } catch (err) {
      document.getElementById("kataCopticDate").textContent = isAr ? "تعذّر الاتصال" : "Offline / Connection Error";
      document.getElementById("kataContent").innerHTML = `
        <div class="card" style="text-align:center;">
          <p>${isAr ? "تعذّر تحميل القراءات من خدمة القطمارس حالياً. تأكد من اتصالك بالإنترنت أو افتح القطمارس مباشرة:" : "Could not reach api.katameros.app right now. Check your internet connection or open Katameros directly:"}</p>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:10px;">
            <button class="btn-primary" id="kataRetryBtn">${isAr ? "↻ إعادة المحاولة" : "↻ Retry"}</button>
            <a class="btn-outline" style="text-decoration:none;" href="https://katameros.app" target="_blank" rel="noopener">↗ katameros.app</a>
          </div>
        </div>
      `;
      const retry = document.getElementById("kataRetryBtn");
      if (retry) retry.addEventListener("click", () => loadKatamaros());
    }
  }

  function initSearch() {
    const input = document.getElementById("globalSearch");
    const dropdown = document.getElementById("searchResults");

    const index = [];
    D.books.forEach(b => index.push({ label: b.name, sub: `Book • ${b.session}`, action: () => openBookById(b.id) }));
    Object.values(D.timelineNodes).forEach(n => index.push({ label: n.title, sub: `Event • ${n.date}`, action: () => openNodeById(n.id) }));
    D.judges.forEach((j, i) => index.push({ label: j.name, sub: `Judge • ${j.dates}`, action: () => openJudgeByIdx(i) }));
    D.kingsIsrael.forEach((k, i) => index.push({ label: k.name, sub: `King of Israel • ${k.dates}`, action: () => openKing("israel", i) }));
    D.kingsJudah.forEach((k, i) => index.push({ label: k.name, sub: `King of Judah • ${k.dates}`, action: () => openKing("judah", i) }));
    D.prophets.forEach(p => index.push({ label: p.name, sub: `Prophet • ${p.audience}`, action: () => openProphetById(p.id) }));

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.classList.add("hidden");
        return;
      }
      const matches = index.filter(it => it.label.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q)).slice(0, 14);
      if (!matches.length) {
        dropdown.innerHTML = `<div class="search-item"><span>No matches found</span></div>`;
      } else {
        dropdown.innerHTML = matches.map((m, i) => `
          <div class="search-item" data-sr="${i}">
            <strong>${esc(m.label)}</strong>
            <small>${esc(m.sub)}</small>
          </div>
        `).join("");
        dropdown.querySelectorAll("[data-sr]").forEach(el => {
          el.addEventListener("click", () => {
            matches[Number(el.dataset.sr)].action();
            dropdown.classList.add("hidden");
            input.value = "";
          });
        });
      }
      dropdown.classList.remove("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) dropdown.classList.add("hidden");
    });
  }

  // =========================================================================
  // 3B. WORLD EMPIRES SUCCESSION VIEW (Assyria -> Babylon -> Persia -> Greece -> Rome)
  // =========================================================================
  function renderEmpires() {
    const container = document.getElementById("empiresContainer");
    const list = AR.empires;
    const isAr = lang === "ar";
    container.innerHTML = `
      <div class="section-header">
        <h2>${isAr ? "تتابع الإمبراطوريات العالمية في العهد القديم" : "Succession of World Empires in the Old Testament"}</h2>
        <p>${isAr ? "آشور ← بابل ← مادي وفارس ← اليونان والمكابيون ← روما (إعداد العالم لمجيء المسيح)" : "Assyria → Babylon → Medo-Persia → Greece & Maccabees → Rome — how world power shifts shaped Israel's exile, return, and the fullness of time."}</p>
      </div>

      <div class="empire-flow-bar">
        ${list.map((e, i) => `
          <button class="empire-step-pill" data-emp-jump="emp-${e.num}">
            ${e.num}. ${esc(isAr ? e.ar.name : e.en.name)}
          </button>
          ${i < list.length - 1 ? `<span class="empire-arrow">→</span>` : ""}
        `).join("")}
      </div>

      ${list.map(e => {
        const d = isAr ? e.ar : e.en;
        return `
          <div class="empire-card-row" id="emp-${e.num}">
            <div>
              <div style="margin-bottom:6px;">
                <span class="verse-pill">#${e.num} • ${esc(d.dates)} • ${isAr ? "العاصمة:" : "Capital:"} ${esc(d.capital)}</span>
              </div>
              <h3 style="margin:4px 0 8px; color:var(--navy-deep); font-size:1.25rem;">${esc(d.name)}</h3>
              <p style="margin:0 0 8px; font-size:0.9rem;">${esc(d.impact)}</p>
              <p style="margin:0 0 6px; font-size:0.84rem;"><strong>${isAr ? "أهم الملوك:" : "Key Rulers:"}</strong> ${esc(d.kings)}</p>
              <p style="margin:0 0 6px; font-size:0.84rem;"><strong>${isAr ? "الأنبياء المعاصرون:" : "Prophets & Books:"}</strong> ${esc(d.prophets)}</p>
              <p style="margin:0; font-size:0.84rem; color:#991b1b;"><strong>${isAr ? "السقوط / التحول:" : "Fall / Transition:"}</strong> ${esc(d.fall)}</p>
            </div>
            <div>
              <img src="${esc(e.visual)}" alt="${esc(d.name)}" class="emp-zoom-img" data-title="${esc(d.name)}" data-desc="${esc(d.dates)}" />
            </div>
          </div>
        `;
      }).join("")}
    `;

    container.querySelectorAll("[data-emp-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        const el = document.getElementById(btn.dataset.empJump);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    container.querySelectorAll(".emp-zoom-img").forEach(img => {
      img.addEventListener("click", () => openLightbox(img.src, img.dataset.title, img.dataset.desc));
    });
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    // Keep Master Chart horizontal chronological flow LTR so timelines read left->right naturally
    const vp = document.getElementById("chartViewport");
    if (vp) vp.dir = "ltr";

    document.getElementById("appTitle").textContent = t("appTitle");
    document.getElementById("appSubtitle").textContent = t("appSubtitle");
    document.getElementById("nav-chart").textContent = t("navChart");
    document.getElementById("nav-foundations").textContent = t("navFoundations");
    document.getElementById("nav-empires").textContent = t("navEmpires");
    document.getElementById("nav-directory").textContent = t("navDirectory");
    document.getElementById("nav-gallery").textContent = t("navGallery");
    document.getElementById("nav-media").textContent = t("navMedia");
    document.getElementById("nav-study").textContent = t("navStudy");
    const navKata = document.getElementById("nav-katamaros");
    if (navKata) navKata.textContent = t("navKatamaros");
    document.getElementById("globalSearch").placeholder = t("searchPlaceholder");
    document.getElementById("lblJumpEra").textContent = t("jumpToEra");
    document.getElementById("pill-all").textContent = t("allEras");
    document.getElementById("pill-origins").textContent = t("eraOrigins");
    document.getElementById("pill-exodus").textContent = t("eraExodus");
    document.getElementById("pill-judges").textContent = t("eraJudges");
    document.getElementById("pill-united").textContent = t("eraUnited");
    document.getElementById("pill-divided").textContent = t("eraDivided");
    document.getElementById("pill-exile").textContent = t("eraExile");
    document.getElementById("pill-silent").textContent = t("eraSilent");
    document.getElementById("lblSeedLine").textContent = t("traceSeed");
    const typesLbl = document.getElementById("lblTypesChrist");
    if (typesLbl) typesLbl.textContent = t("typesBtn");
    const tourBtn = document.getElementById("startTourBtn");
    if (tourBtn) tourBtn.textContent = t("tourBtn");
    document.getElementById("lblDeutero").textContent = t("deuteroToggle");
    const hideBtn = document.getElementById("toggleFullscreenChart");
    if (hideBtn) hideBtn.textContent = t("hideBars");
    const showBtn = document.getElementById("btnRestoreBars");
    if (showBtn) showBtn.title = t("showControls");
    const fitBtn = document.getElementById("zoomFit");
    if (fitBtn) fitBtn.textContent = t("fitZoom");
    const floatFitBtn = document.getElementById("floatZoomFit");
    if (floatFitBtn) floatFitBtn.textContent = t("fitZoom");
    document.getElementById("chartHintBar").innerHTML = `<span>${esc(t("chartHint"))}</span>`;
    document.getElementById("langToggle").textContent = lang === "ar" ? "🌐 English" : "🌐 عربي";
    const maxBtn = document.getElementById("toggleMaximizeEra");
    if (maxBtn) maxBtn.textContent = maximizeEra ? t("exitFocus") : t("focusEra");

    renderMasterChart();
    renderEmpires();
    renderMedia();
    if (katamarosLoaded) loadKatamaros();
    if (tourIndex >= 0) renderTourStep();
    if (lastDrawerOpener && !document.getElementById("detailDrawer").classList.contains("hidden")) {
      lastDrawerOpener();
    }
  }

  function renderTourStep() {
    const card = document.getElementById("tourCard");
    if (tourIndex < 0 || tourIndex >= TOUR_STEPS.length) {
      card.classList.add("hidden");
      return;
    }
    const step = TOUR_STEPS[tourIndex];
    const isAr = lang === "ar";
    activeEra = step.era;
    maximizeEra = false;
    document.querySelectorAll("[data-era-focus]").forEach(b => b.classList.toggle("active", b.dataset.eraFocus === activeEra));
    const maxBtn = document.getElementById("toggleMaximizeEra");
    if (maxBtn) maxBtn.classList.remove("hidden");
    renderMasterChart();
    const target = document.getElementById(`era-${step.era}`);
    if (target) target.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });

    document.getElementById("tourStepBadge").textContent = isAr ? `خطوة ${tourIndex + 1} من ${TOUR_STEPS.length}` : `Step ${tourIndex + 1} of ${TOUR_STEPS.length}`;
    document.getElementById("tourStepTitle").textContent = isAr ? step.arTitle : step.enTitle;
    document.getElementById("tourStepText").textContent = isAr ? step.arText : step.enText;
    document.getElementById("tourPrevBtn").disabled = tourIndex === 0;
    document.getElementById("tourPrevBtn").textContent = isAr ? "السابق →" : "← Prev";
    document.getElementById("tourNextBtn").textContent = tourIndex === TOUR_STEPS.length - 1
      ? (isAr ? "إنهاء الجولة ✓" : "Finish Tour ✓")
      : (isAr ? "← التالي" : "Next →");
    card.classList.remove("hidden");
  }

  // =========================================================================
  // 5. EVENT DELEGATION & INITIALIZATION
  // =========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    renderMasterChart();
    renderFoundations();
    renderEmpires();
    renderDirectory("all");
    renderGallery();
    renderMedia();
    renderStudy();
    initSearch();

    // Bilingual Toggle (EN / عربي)
    document.getElementById("langToggle").addEventListener("click", () => {
      lang = lang === "en" ? "ar" : "en";
      applyLanguage();
    });

    // Warm Dark Mode Toggle (remembered in localStorage)
    const darkBtn = document.getElementById("darkModeToggle");
    const applyDark = (on) => {
      darkMode = on;
      document.body.classList.toggle("dark-mode", darkMode);
      darkBtn.textContent = darkMode ? "☀️" : "🌙";
      try { localStorage.setItem("ot_dark_mode", darkMode ? "1" : "0"); } catch (_) {}
    };
    try { if (localStorage.getItem("ot_dark_mode") === "1") applyDark(true); } catch (_) {}
    darkBtn.addEventListener("click", () => applyDark(!darkMode));

    // Guided Story Tour Controls
    document.getElementById("startTourBtn").addEventListener("click", () => {
      tourIndex = 0;
      renderTourStep();
    });
    document.getElementById("tourPrevBtn").addEventListener("click", () => {
      if (tourIndex > 0) { tourIndex--; renderTourStep(); }
    });
    document.getElementById("tourNextBtn").addEventListener("click", () => {
      if (tourIndex < TOUR_STEPS.length - 1) { tourIndex++; renderTourStep(); }
      else {
        tourIndex = -1;
        document.getElementById("tourCard").classList.add("hidden");
        activeEra = "all";
        document.querySelectorAll("[data-era-focus]").forEach(b => b.classList.toggle("active", b.dataset.eraFocus === "all"));
        renderMasterChart();
      }
    });
    document.getElementById("tourCloseBtn").addEventListener("click", () => {
      tourIndex = -1;
      document.getElementById("tourCard").classList.add("hidden");
      activeEra = "all";
      document.querySelectorAll("[data-era-focus]").forEach(b => b.classList.toggle("active", b.dataset.eraFocus === "all"));
      renderMasterChart();
    });

    // Types of Christ Highlight Toggle
    document.getElementById("toggleTypesChrist").addEventListener("change", (e) => {
      typesHighlight = e.target.checked;
      document.getElementById("masterBoard").classList.toggle("types-highlight", typesHighlight);
    });

    // Click-and-Drag Pan on Desktop Chart Viewport
    const dragVp = document.getElementById("chartViewport");
    let isDragging = false, dragStartX = 0, dragStartY = 0, scrollStartL = 0, scrollStartT = 0;
    dragVp.addEventListener("mousedown", (e) => {
      if (e.target.closest("button, a, input, .svg-clickable, .eternity-banner, .exile-gap-box, .silent-gap-box")) return;
      isDragging = true;
      dragVp.classList.add("dragging");
      dragStartX = e.pageX;
      dragStartY = e.pageY;
      scrollStartL = dragVp.scrollLeft;
      scrollStartT = dragVp.scrollTop;
    });
    window.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      e.preventDefault();
      dragVp.scrollLeft = scrollStartL - (e.pageX - dragStartX);
      dragVp.scrollTop = scrollStartT - (e.pageY - dragStartY);
    });
    window.addEventListener("mouseup", () => {
      if (!isDragging) return;
      isDragging = false;
      dragVp.classList.remove("dragging");
    });

    // Top Navigation
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Era Highlight & Focus / Maximize Pills
    const maxBtn = document.getElementById("toggleMaximizeEra");
    document.querySelectorAll("[data-era-focus]").forEach(btn => {
      btn.addEventListener("click", () => {
        const era = btn.dataset.eraFocus;
        activeEra = era;
        if (era === "all") {
          maximizeEra = false;
          maxBtn.classList.add("hidden");
          maxBtn.classList.remove("active");
        } else {
          maxBtn.classList.remove("hidden");
        }
        document.querySelectorAll("[data-era-focus]").forEach(b => b.classList.toggle("active", b.dataset.eraFocus === activeEra));
        renderMasterChart();
        if (era !== "all" && !maximizeEra) {
          const target = document.getElementById(`era-${era}`);
          if (target) target.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });
    });

    maxBtn.addEventListener("click", () => {
      maximizeEra = !maximizeEra;
      maxBtn.classList.toggle("active", maximizeEra);
      maxBtn.textContent = maximizeEra ? t("exitFocus") : t("focusEra");
      renderMasterChart();
    });

    // Author <-> Book Hover Visual Link Glow
    const boardEl = document.getElementById("masterBoard");
    boardEl.addEventListener("mouseover", (e) => {
      const authEl = e.target.closest("[data-author]");
      if (!authEl) return;
      const key = authEl.dataset.author;
      boardEl.querySelectorAll(`[data-author="${key}"]`).forEach(el => el.classList.add("author-linked"));
    });
    boardEl.addEventListener("mouseout", (e) => {
      const authEl = e.target.closest("[data-author]");
      if (!authEl) return;
      const key = authEl.dataset.author;
      boardEl.querySelectorAll(`[data-author="${key}"]`).forEach(el => el.classList.remove("author-linked"));
    });

    // Chart Controls
    document.getElementById("toggleSeedLine").addEventListener("change", (e) => {
      seedHighlight = e.target.checked;
      document.getElementById("masterBoard").classList.toggle("seed-highlight", seedHighlight);
    });

    document.getElementById("toggleDeutero").addEventListener("change", (e) => {
      showDeutero = e.target.checked;
      renderMasterChart();
    });

    const updateZoom = (z) => {
      currentZoom = Math.min(1.3, Math.max(0.35, z));
      const board = document.getElementById("masterBoard");
      board.style.transform = `scale(${currentZoom})`;
      const w = board.offsetWidth;
      const h = board.offsetHeight;
      board.style.marginRight = currentZoom < 1 ? `${Math.round(w * (currentZoom - 1))}px` : "0px";
      board.style.marginBottom = currentZoom < 1 ? `${Math.round(h * (currentZoom - 1))}px` : "0px";
      document.getElementById("zoomLevel").textContent = `${Math.round(currentZoom * 100)}%`;
    };
    const fitChartToViewport = () => {
      const vp = document.getElementById("chartViewport");
      const board = document.getElementById("masterBoard");
      if (!vp || !board) return;
      const availH = Math.max(240, vp.clientHeight - 28);
      const naturalH = board.offsetHeight || 860;
      updateZoom(Math.min(1.05, availH / naturalH));
    };
    document.getElementById("zoomIn").addEventListener("click", () => updateZoom(currentZoom + 0.1));
    document.getElementById("zoomOut").addEventListener("click", () => updateZoom(currentZoom - 0.1));
    document.getElementById("zoomFit").addEventListener("click", fitChartToViewport);
    document.getElementById("zoomReset").addEventListener("click", () => updateZoom(1));
    document.getElementById("floatZoomIn").addEventListener("click", () => updateZoom(currentZoom + 0.1));
    document.getElementById("floatZoomOut").addEventListener("click", () => updateZoom(currentZoom - 0.1));
    document.getElementById("floatZoomFit").addEventListener("click", fitChartToViewport);

    // Two-Finger Pinch-to-Zoom (both in AND out down to 35%!) on mobile/tablet touchscreens
    const vpEl = document.getElementById("chartViewport");
    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    vpEl.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        pinchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        pinchStartZoom = currentZoom;
      }
    }, { passive: true });
    vpEl.addEventListener("touchmove", (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        updateZoom(pinchStartZoom * (dist / pinchStartDist));
      }
    }, { passive: false });
    vpEl.addEventListener("touchend", () => { pinchStartDist = 0; }, { passive: true });

    // Collapsible Top Banners (Fullscreen Chart Mode for Mobile Landscape & Presentations)
    const setBarsCollapsed = (collapsed) => {
      document.body.classList.toggle("bars-collapsed", collapsed);
      document.getElementById("floatingShowBars").classList.toggle("hidden", !collapsed);
      if (collapsed && window.innerHeight <= 620) {
        setTimeout(fitChartToViewport, 60);
      }
    };
    document.getElementById("toggleFullscreenChart").addEventListener("click", () => setBarsCollapsed(true));
    document.getElementById("btnRestoreBars").addEventListener("click", () => setBarsCollapsed(false));

    // Global Click Delegation for Master Chart, SVG Pills & Directory Cards
    document.body.addEventListener("click", (e) => {
      const rosterEl = e.target.closest("[data-roster]");
      if (rosterEl) return openRosterDrawer(rosterEl.dataset.roster);

      const bookEl = e.target.closest("[data-book]");
      if (bookEl) return openBookById(bookEl.dataset.book);

      const judgeEl = e.target.closest("[data-judge]");
      if (judgeEl) return openJudgeByIdx(Number(judgeEl.dataset.judge));

      const kiEl = e.target.closest("[data-king-israel]");
      if (kiEl) return openKing("israel", Number(kiEl.dataset.kingIsrael));

      const kjEl = e.target.closest("[data-king-judah]");
      if (kjEl) return openKing("judah", Number(kjEl.dataset.kingJudah));

      const propEl = e.target.closest("[data-prophet]");
      if (propEl) return openProphetById(propEl.dataset.prophet);

      const nodeEl = e.target.closest("[data-node]");
      if (nodeEl) return openNodeById(nodeEl.dataset.node);
    });

    // Drawer, Lightbox & Mini Audio Close Handlers
    document.getElementById("drawerClose").addEventListener("click", closeDrawer);
    document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    // Playback Speed & ±15s Skip Controls for Native Audio Player
    document.querySelectorAll("[data-rate]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentPlaybackRate = Number(btn.dataset.rate);
        const p = document.getElementById("miniAudioPlayer");
        if (p) p.playbackRate = currentPlaybackRate;
        document.querySelectorAll("[data-rate]").forEach(b => b.classList.toggle("active", Number(b.dataset.rate) === currentPlaybackRate));
      });
    });
    document.querySelectorAll("[data-skip]").forEach(btn => {
      btn.addEventListener("click", () => {
        const p = document.getElementById("miniAudioPlayer");
        if (p && !isNaN(p.duration)) {
          p.currentTime = Math.max(0, Math.min(p.duration, p.currentTime + Number(btn.dataset.skip)));
        }
      });
    });

    document.getElementById("miniAudioCollapse").addEventListener("click", () => {
      const bar = document.getElementById("miniAudioBar");
      const btn = document.getElementById("miniAudioCollapse");
      const isCol = bar.classList.toggle("collapsed");
      btn.textContent = isCol ? "+" : "−";
    });

    document.getElementById("miniAudioClose").addEventListener("click", () => {
      const p = document.getElementById("miniAudioPlayer");
      p.pause();
      const f = document.getElementById("miniDriveFrame");
      if (f) f.src = "";
      document.getElementById("miniAudioBar").classList.add("hidden");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        closeLightbox();
      }
    });
  });
})();
