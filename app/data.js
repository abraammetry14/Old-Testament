// Comprehensive Old Testament Survey Dataset
// Synthesized from Master.bmp (Tom Elliott) + OT 1–5 Course Presentations & Media

window.OT_DATA = {
  // =========================================================================
  // 1. ALL BOOKS OF THE OLD TESTAMENT (39 + 7 Deuterocanonical)
  // =========================================================================
  books: [
    // Torah / Law (5)
    { id: "genesis", name: "Genesis", category: "law", era: "origins", session: "OT 2", chapters: 50, author: "Moses", date: "~1446–1406 BC",
      summary: "Book of Beginnings: Creation, Fall, Flood, Tower of Babel (Ch. 1–11), and the Patriarchs — Abraham, Isaac, Jacob (Israel), and Joseph (Ch. 12–50).",
      keyVerse: "Gen 3:15; Gen 12:1–3",
      literal: "Traces humanity from Creation through the Flood and Babel to God's covenant with Abraham (2000 BC) and Israel's descent into Egypt under Joseph.",
      moral: "Faithful obedience like Abraham, forgiveness like Joseph, and trusting God's providence even in famine and betrayal.",
      typological: "Protoevangelium (Gen 3:15) promises the Seed who crushes the serpent; Melchizedek (Gen 14) foreshadows Christ's eternal priesthood; Isaac's near-sacrifice (Gen 22) and Joseph's betrayal/exaltation foreshadow Christ."
    },
    { id: "job", name: "Job", category: "poetry", era: "origins", session: "OT 2", chapters: 42, author: "Unknown (Patriarchal era setting)", date: "Patriarchal era",
      summary: "Placed historically during the Patriarchal era; explores righteous suffering, divine sovereignty, and trusting God beyond human understanding.",
      keyVerse: "Job 19:25 — 'For I know that my Redeemer lives.'",
      literal: "A righteous man of Uz loses wealth, family, and health, debates his friends, and encounters God in the whirlwind.",
      moral: "Perseverance in suffering and humility before God's infinite wisdom.",
      typological: "Job's innocent suffering and intercession for his friends foreshadow Christ the righteous sufferer and living Redeemer."
    },
    { id: "exodus", name: "Exodus", category: "law", era: "exodus", session: "OT 2", chapters: 40, author: "Moses", date: "~1446 BC",
      summary: "Israel's deliverance from Egyptian slavery through Moses, the 10 Plagues, Passover, Red Sea crossing, Mount Sinai Covenant, Ten Commandments, and the Tabernacle.",
      keyVerse: "Ex 12:13; Ex 19:5–6; Ex 31:13",
      literal: "God raises Moses (burning bush), judges Egypt with 10 plagues, parts the Red Sea, and establishes the Mosaic Covenant and Tabernacle at Mt. Sinai.",
      moral: "Deliverance leads to worship and covenant obedience; beware the golden calf of impatience and idolatry.",
      typological: "The Passover Lamb (Ex 12) directly foreshadows Christ our true Passover (1 Cor 5:7; Fr. Tadros Yacoub Malaty); Red Sea = Baptism; Manna = Eucharist; Tabernacle = Christ dwelling among us."
    },
    { id: "leviticus", name: "Leviticus", category: "law", era: "exodus", session: "OT 2", chapters: 27, author: "Moses", date: "~1445 BC",
      summary: "Explains how a sinful people can live in proximity to a holy God through 5 sacrifices, 7 annual feasts, Aaronic priesthood, purity laws, and the Day of Atonement.",
      keyVerse: "Lev 16:1–34; Lev 25:1–7",
      literal: "Given during Israel's one-year stay at Mt. Sinai; defines burnt/grain (thanksgiving) and peace/sin/guilt (atonement) offerings, purity laws, and the Land Sabbath (7th year rest).",
      moral: "Holiness touches every part of daily life — ritual purity and moral purity (caring for the poor, integrity, justice).",
      typological: "Day of Atonement's two goats (one slain to cleanse the sanctuary, one scapegoat bearing sins into the wilderness) foreshadow Christ's once-for-all sacrifice on the Cross."
    },
    { id: "numbers", name: "Numbers", category: "law", era: "exodus", session: "OT 3", chapters: 36, author: "Moses", date: "~1445–1406 BC",
      summary: "Takes place entirely in the wilderness: two censuses, Tabernacle camp arrangement, 12 spies at Kadesh-Barnea, 40 years of wandering, bronze serpent, Sihon & Og, and Balaam.",
      keyVerse: "Num 14:34; Num 21:8–9",
      literal: "An 11-day walk from Sinai to Kadesh-Barnea becomes 40 years of wandering after 10 spies bring an unbelieving report; only Joshua and Caleb of the older generation enter.",
      moral: "Unbelief turns an 11-day journey into 40 years; grumbling and compromise (Moabite seduction) bring judgment.",
      typological: "The Bronze Serpent lifted up on a pole (Num 21) directly foreshadows Christ lifted up on the Cross so whoever looks to Him lives (John 3:14–15)."
    },
    { id: "deuteronomy", name: "Deuteronomy", category: "law", era: "exodus", session: "OT 3", chapters: 34, author: "Moses", date: "~1406 BC",
      summary: "'Second Law' — Moses' final re-presentation of God's covenant to the new generation before entering Canaan. Centered on the Shema (Hear & Obey) and ends on Mt. Nebo.",
      keyVerse: "Deut 6:4–5 (The Shema); Deut 28–30",
      literal: "Moses renews the covenant on the plains of Moab, transfers leadership to Joshua, views Canaan from Mt. Nebo, and dies, closing the Torah.",
      moral: "Shema means listen + respond = obey out of love for God with all heart, soul, and strength.",
      typological: "Deut 28–30 establishes the Deuteronomic theology of exile and restoration (later the template for Ezra, Nehemiah, and Daniel's prayers); Moses foretells the Prophet like himself (Christ)."
    },
    // History (12)
    { id: "joshua", name: "Joshua", category: "history", era: "judges", session: "OT 3", chapters: 24, author: "Joshua", date: "~1406–1381 BC",
      summary: "Conquest and division of the Promised Land: crossing the Jordan, fall of Jericho, initial fulfillment of God's land promise to Abraham.",
      keyVerse: "Josh 1:9; Josh 24:15",
      literal: "Joshua leads Israel across the parted Jordan, fulfills the 2.5 eastern tribes' pact, conquers Canaanite strongholds, and apportions tribal inheritances.",
      moral: "'The battle belongs to the Lord' — victory comes from God's presence and faithfulness, not human strength.",
      typological: "Joshua (Yeshua = 'Yahweh saves') shares the exact name of Jesus; as Moses (the Law) could not bring Israel into the land, Joshua (Jesus) leads God's people into their eternal inheritance."
    },
    { id: "judges", name: "Judges", category: "history", era: "judges", session: "OT 3", chapters: 21, author: "Samuel (trad.)", date: "~1381–1050 BC",
      summary: "A downward spiral of repeated cycles: Sin & Idolatry -> Oppression -> Repentance -> Deliverance by Judges -> Peace until the judge dies. 'Everyone did what was right in his own eyes.'",
      keyVerse: "Judg 21:25; Micah 7:19 (Course reflection)",
      literal: "Covers ~330 years of tribal confederation under charismatic deliverers (Othniel, Ehud, Deborah, Gideon, Jephthah, Samson, etc.) against surrounding oppressors.",
      moral: "Without wholehearted devotion to God as King, each generation slides deeper into moral chaos — yet God's compassion repeatedly breaks the chains of sin when we cry out.",
      typological: "The imperfect judges point to the need for a true, eternal King and Deliverer who saves permanently rather than temporarily."
    },
    { id: "ruth", name: "Ruth", category: "history", era: "judges", session: "OT 3", chapters: 4, author: "Samuel (trad.)", date: "Time of the Judges",
      summary: "A radiant story of loyalty, redemption, and royal lineage during the dark era of the Judges: Ruth the Moabite clings to Naomi and is redeemed by Boaz.",
      keyVerse: "Ruth 1:16; Ruth 4:14–17",
      literal: "After tragedy in Moab, Ruth returns to Bethlehem with Naomi, gleans in Boaz's field, and through kinsman-redemption becomes the great-grandmother of King David.",
      moral: "Unshakable covenant loyalty (hesed) and faith transform bitterness into blessing.",
      typological: "Boaz the Kinsman-Redeemer directly foreshadows Christ our Redeemer; Ruth the Moabite foreigner grafted into the Messianic line foreshadows the Gentiles' inclusion in Christ."
    },
    { id: "1samuel", name: "1 Samuel", category: "history", era: "united", session: "OT 3", chapters: 31, author: "Samuel / Nathan / Gad", date: "~1071–1010 BC",
      summary: "Transition from Judges to Kings: Samuel's birth and ministry, Israel's demand for a king (rejecting Theocracy), Saul's rise and tragic fall, David's anointing and victory over Goliath.",
      keyVerse: "1 Sam 8:5; 1 Sam 13:14; 1 Sam 17:45",
      literal: "Samuel serves as prophet and last judge; anoints tall, handsome Saul who disobeys at Gilgal; then anoints young shepherd David who waits faithfully while fleeing Saul's jealousy.",
      moral: "God looks at the heart, not outward appearance; wait faithfully for God's timing rather than seizing authority.",
      typological: "David defeating Goliath (and LXX Psalm 151) is a classic Coptic Orthodox type of Christ defeating Satan with humble weapons (the Cross) and His own enemy's sword (death)."
    },
    { id: "2samuel", name: "2 Samuel", category: "history", era: "united", session: "OT 3", chapters: 24, author: "Nathan / Gad", date: "~1010–970 BC",
      summary: "King David's 40-year reign: Lament over Saul & Jonathan, capture of Zion (Jerusalem), Davidic Covenant, tragic sin with Bathsheba & Uriah, Nathan's rebuke & Psalm 51, family turmoil.",
      keyVerse: "2 Sam 5:7; 2 Sam 11:25; 2 Sam 12:13",
      literal: "David unites Israel, makes Jerusalem (Zion) the political and religious capital, purchases the future Temple threshing floor, yet suffers lifelong family consequences after his sin.",
      moral: "Sin can numb even the most devoted heart ('the sword devours one as well as another'), yet immediate, sincere confession brings God's mercy.",
      typological: "Zion expands from fortress -> City of David -> Temple Mount -> Church / Heavenly Jerusalem; God's eternal throne promise to David is fulfilled in Christ."
    },
    { id: "psalms", name: "Psalms", category: "poetry", era: "united", session: "OT 3", chapters: 150, author: "King David & others (+Ps 151 in LXX)", date: "~1000–450 BC",
      summary: "The Church's ancient prayer book — 'the mirror of the soul' (St. Athanasius) and backbone of the Coptic Orthodox Agpeya, expressing every human emotion before God.",
      keyVerse: "Ps 51; Ps 22; Ps 110; Ps 151 (LXX)",
      literal: "150 hymns, laments, royal songs, and thanksgivings (many born from David's exile and repentance), plus LXX Psalm 151 celebrating David and Goliath.",
      moral: "A spiritual school teaching us to pray with David's repentance, hope with the prophets, and praise with the angels daily.",
      typological: "Called by the Fathers 'the summary of the whole Bible' and 'the voice of Christ speaking in His Church' — foretelling the Incarnation, Passion, Resurrection, and Kingdom."
    },
    { id: "proverbs", name: "Proverbs", category: "poetry", era: "united", session: "OT 4", chapters: 31, author: "King Solomon (primarily)", date: "~950 BC",
      summary: "A treasury of practical and spiritual wisdom written during Solomon's Golden Era, teaching how to walk in the fear of the Lord.",
      keyVerse: "Prov 1:7 — 'The fear of the LORD is the beginning of knowledge.'",
      literal: "Collected sayings of Solomon after God granted his humble prayer for wisdom rather than wealth or power.",
      moral: "True wisdom is lived daily in speech, integrity, humility, and reverence for God.",
      typological: "Personified Divine Wisdom (Prov 8) is understood by the Church Fathers as Christ, the Wisdom and Logos of God."
    },
    { id: "ecclesiastes", name: "Ecclesiastes", category: "poetry", era: "united", session: "OT 4", chapters: 12, author: "King Solomon (late life)", date: "~935 BC",
      summary: "Solomon's later-life reflection of repentance on the emptiness ('vanity and grasping for the wind') of purely worldly pursuits 'under the sun.'",
      keyVerse: "Eccl 2:10–11; Eccl 12:13",
      literal: "After his tragic turn to foreign wives and idolatry, Solomon looks back on all his pleasure and labor and finds no lasting profit apart from God.",
      moral: "Nothing 'under the sun' satisfies the human heart; fear God and keep His commandments.",
      typological: "Exposes the futility of fallen creation without the One who comes from above the sun — Jesus Christ."
    },
    { id: "songofsongs", name: "Song of Songs", category: "poetry", era: "united", session: "OT 4", chapters: 8, author: "King Solomon", date: "~935 BC",
      summary: "A deeply poetic portrait of covenant love, traditionally understood in Coptic Orthodox patristic reading as God the Divine Bridegroom and the human soul / Church as His beloved bride.",
      keyVerse: "Song 2:16 — 'My beloved is mine, and I am his.'",
      literal: "Lyric dialogue celebrating tenderness, longing, and faithfulness in love.",
      moral: "Cultivate wholehearted devotion and longing for communion with God.",
      typological: "Christ is the Heavenly Bridegroom and the Church (and each faithful soul) is His Bride."
    },
    { id: "1kings", name: "1 Kings", category: "history", era: "divided", session: "OT 4", chapters: 22, author: "Unnamed Prophet (Jeremiah trad.)", date: "~970–853 BC",
      summary: "First half (11 chapters): Solomon's reign, Temple, and fall. Second half: Division of the Kingdom (930 BC), Rehoboam & Jeroboam's golden calves, Elijah's ministry under Ahab.",
      keyVerse: "1 Kings 12:10–11; 1 Kings 12:28",
      literal: "Records the peak of the United Kingdom under Solomon, the catastrophic 930 BC schism into Israel (10 tribes) and Judah (2 tribes), and early divided-kingdom kings.",
      moral: "Even great wisdom cannot protect a divided heart; harsh leadership (Rehoboam) and political religion (Jeroboam's calves) destroy nations.",
      typological: "Solomon's Temple foreshadows Christ's Body and the Church; Elijah foreshadows John the Baptist preparing the way."
    },
    { id: "2kings", name: "2 Kings", category: "history", era: "divided", session: "OT 4", chapters: 25, author: "Unnamed Prophet (Jeremiah trad.)", date: "~853–586 BC",
      summary: "Elisha's miracles, the decline of both kingdoms, Israel's fall to Assyria (722 BC, Ch. 17), Hezekiah's deliverance from Sennacherib (Ch. 19), Josiah's reforms, and Judah's fall to Babylon (586 BC, Ch. 25).",
      keyVerse: "2 Kings 17:7–23; 2 Kings 19:20–22; 2 Kings 25",
      literal: "Tracks all remaining kings of Israel (all evil) and Judah (mostly evil, 8 good) until covenant judgment brings both kingdoms into exile.",
      moral: "Judah failed to learn from Israel's fate; partial obedience ('Almost Obedient' kings) is not enough — God calls for wholehearted devotion like Hezekiah and Josiah.",
      typological: "Hezekiah spreading Sennacherib's letter on the altar inspires the Coptic Orthodox practice of placing written prayers on the holy altar before Christ who hears and sees."
    },
    { id: "1chronicles", name: "1 Chronicles", category: "history", era: "united", session: "OT 3", chapters: 29, author: "Ezra (trad.)", date: "Post-Exilic (~450 BC)",
      summary: "Written for the post-exilic community: 9 chapters of genealogies highlighting Royal (Judah->David) and Priestly (Levi->Aaron) lines, then presents David as the ideal prototype of the Messianic King.",
      keyVerse: "1 Chr 17:11–14",
      literal: "Intentionally omits David's sins (Bathsheba/Uriah) to focus the returning exiles on worship, the priesthood, and Temple preparations.",
      moral: "True restoration begins with worship, covenant faithfulness, and preparing a dwelling for God.",
      typological: "Portrays David as the royal prototype of Christ the eternal Messianic King whose kingdom centers on worship and God's presence."
    },
    { id: "2chronicles", name: "2 Chronicles", category: "history", era: "divided", session: "OT 4", chapters: 36, author: "Ezra (trad.)", date: "Post-Exilic (~450 BC)",
      summary: "Focuses exclusively on Solomon's Temple and the Southern Kingdom of Judah (David's line), ending with the 70-year Land Sabbath explanation and Cyrus's decree to return.",
      keyVerse: "2 Chr 7:14; 2 Chr 36:21–23",
      literal: "Retells Judah's history from Solomon to the Babylonian Exile, explicitly linking the 70-year exile to the 490 years of neglected Land Sabbaths (Lev 25).",
      moral: "Humbling ourselves, praying, and turning from wicked ways invites God's healing and restoration.",
      typological: "Preserves the unbroken Davidic Seed Line through Judah all the way to Cyrus's decree and ultimately to Christ."
    },
    // Major Prophets (5)
    { id: "isaiah", name: "Isaiah", category: "major", era: "divided", session: "OT 4–5", chapters: 66, author: "Isaiah", date: "740–690 BC",
      summary: "Prophesied to Judah during the Assyrian crisis (alongside King Hezekiah). Foretells both judgment and glorious Messianic redemption, and even names King Cyrus 150 years in advance!",
      keyVerse: "Isa 6:1; Isa 37:21–23; Isa 44:28; Isa 45:1–4; Isa 53",
      literal: "Ministered in Jerusalem under Uzziah, Jotham, Ahaz, and Hezekiah; comforted Judah during Sennacherib's siege and prophesied the return from Babylon under Cyrus.",
      moral: "Trust the Holy One of Israel rather than foreign political alliances; answer God's call ('Here am I, send me').",
      typological: "Known as the 'Fifth Gospel': Virgin birth (Isa 7:14), Suffering Servant (Isa 53), and Cyrus as a type of the Anointed Deliverer."
    },
    { id: "jeremiah", name: "Jeremiah", category: "major", era: "divided", session: "OT 5", chapters: 52, author: "Jeremiah", date: "626–586 BC",
      summary: "The 'Weeping Prophet' who warned Judah before the Babylonian exile, used vivid symbolic acts (wooden yoke, potter and clay), lived through Jerusalem's fall, and prophesied the New Covenant.",
      keyVerse: "Jer 18:1–6; Jer 27; Jer 31:31–34",
      literal: "Prophesied during Judah's final decades (Josiah through Zedekiah), remained in the ruined land after 586 BC, and proclaimed the exact 70-year duration of the exile.",
      moral: "Faithfulness to God's truth even when rejected and weeping over a broken world.",
      typological: "Jeremiah 31:31–34 (quoted in Heb 8) foretells the New Covenant where God writes His law on human hearts by the Spirit."
    },
    { id: "lamentations", name: "Lamentations", category: "major", era: "exile", session: "OT 5", chapters: 5, author: "Jeremiah", date: "586 BC",
      summary: "Five poetic funeral dirges written by Jeremiah amid the smoking ruins of Jerusalem after the 3rd Babylonian deportation (586 BC).",
      keyVerse: "Lam 3:22–23 — 'Through the LORD's mercies we are not consumed.'",
      literal: "Grieves the destruction of Jerusalem and the Temple while acknowledging God's justice and clinging to His steadfast mercy.",
      moral: "Honest grief before God leads back to hope in His unfailing faithfulness.",
      typological: "Foreshadows Christ weeping over Jerusalem and bearing the sorrow of His people's sin."
    },
    { id: "ezekiel", name: "Ezekiel", category: "major", era: "exile", session: "OT 5", chapters: 48, author: "Ezekiel", date: "595–571 BC",
      summary: "Taken in the 2nd Babylonian deportation (597 BC with Jehoiachin); prophesied among the exiles by the River Chebar about God's glory, a new heart, and the Valley of Dry Bones.",
      keyVerse: "Ezek 36:26; Ezek 37",
      literal: "Priest-prophet in Babylon assuring exiles that God's presence is not confined to Jerusalem's ruins and that Israel will be spiritually resurrected.",
      moral: "Personal responsibility before God and repentance that opens the heart to renewal.",
      typological: "A new heart and new Spirit (Ezek 36:26), the Good Shepherd (Ezek 34), and living water flowing from the new Temple (Ezek 47) all point to Christ and Pentecost."
    },
    { id: "daniel", name: "Daniel", category: "major", era: "exile", session: "OT 5", chapters: 12, author: "Daniel", date: "606–536 BC",
      summary: "Taken in the 1st Babylonian deportation (606/605 BC); prophesied from the royal courts of Babylon and Persia, prayed the Deuteronomic Prayer (Ch. 9), and showed Cyrus Isaiah's prophecy.",
      keyVerse: "Dan 1:1–6; Dan 5; Dan 7:1; Dan 9:4–19",
      literal: "Faithful statesman under Nebuchadnezzar, Belshazzar (fall of Babylon 539 BC), Darius, and Cyrus; received apocalyptic visions of four world empires (Babylon, Persia, Greece, Rome).",
      moral: "Uncompromising faithfulness in a pagan culture and humble intercessory prayer (ACJPIR pattern in Dan 9).",
      typological: "The 'Son of Man' coming on the clouds (Dan 7:13), the Stone cut without hands (Dan 2), and deliverance from the lions' den foreshadow Christ's Kingdom and Resurrection."
    },
    // Minor Prophets (12)
    { id: "hosea", name: "Hosea", category: "minor", era: "divided", session: "OT 1, 5", chapters: 14, author: "Hosea", date: "750–735 BC",
      summary: "Prophesied to the Northern Kingdom (Israel). Married unfaithful Gomer as a living symbolic act of Israel's spiritual adultery and God's relentless, redeeming love.",
      keyVerse: "Hos 1–3; Hos 6:6",
      literal: "Final prophet to the Northern Kingdom before the 722 BC Assyrian exile.",
      moral: "God desires steadfast love and knowledge of Him more than empty ritual.",
      typological: "Hosea buying back his unfaithful wife foreshadows Christ purchasing His Bride with His own blood."
    },
    { id: "joel", name: "Joel", category: "minor", era: "divided", session: "OT 5", chapters: 3, author: "Joel", date: "~830 BC",
      summary: "Prophesied to the Southern Kingdom (Judah) using a devastating locust plague as a warning of the coming 'Day of the Lord' and a call to rend hearts, not garments.",
      keyVerse: "Joel 2:12–13; Joel 2:28",
      literal: "Early Southern prophet calling Judah to fasting, repentance, and hope of restoration.",
      moral: "True repentance is inward ('rend your heart and not your garments').",
      typological: "Joel 2:28 ('I will pour out My Spirit on all flesh') is directly fulfilled at Pentecost (Acts 2)."
    },
    { id: "amos", name: "Amos", category: "minor", era: "divided", session: "OT 5", chapters: 9, author: "Amos", date: "~780 BC",
      summary: "Shepherd from Tekoa sent north to prophesy to the Northern Kingdom (Israel) during Jeroboam II's prosperous reign, condemning injustice, greed, and empty worship.",
      keyVerse: "Amos 5:24 — 'Let justice run down like water.'",
      literal: "Confronted wealthy, idolatrous Israel at Bethel, warning that prosperity does not equal God's approval.",
      moral: "Worship without justice and care for the poor is rejected by God.",
      typological: "Promises the restoration of 'the tabernacle of David which has fallen down' (Amos 9:11, quoted in Acts 15 for Gentile inclusion)."
    },
    { id: "obadiah", name: "Obadiah", category: "minor", era: "divided", session: "OT 5", chapters: 1, author: "Obadiah", date: "~845 BC (or 586 BC)",
      summary: "Shortest OT book; prophesied to a foreign nation — Edom (descendants of Esau) — condemning their pride and betrayal for gloating over and helping Babylon against their brother Judah.",
      keyVerse: "Obad 1:15",
      literal: "Declares divine justice against Edom's violence toward Jacob's descendants.",
      moral: "Pride deceives the heart; never gloat over a brother's calamity.",
      typological: "Ends with 'and the kingdom shall be the LORD's' (v. 21), pointing to Christ's universal reign."
    },
    { id: "jonah", name: "Jonah", category: "minor", era: "divided", session: "OT 5", chapters: 4, author: "Jonah", date: "~725–760 BC",
      summary: "Prophesied to a foreign nation — Nineveh (capital of Assyria). Reluctant prophet swallowed by a great fish whose preaching leads the entire pagan city to repent.",
      keyVerse: "Jonah 2:9; Jonah 4:2",
      literal: "Demonstrates God's compassion even for Israel's fiercest enemy, Assyria, when they repent.",
      moral: "God's mercy is wider than our prejudices; obey His call to love even enemies.",
      typological: "Three days and three nights in the belly of the fish is the 'Sign of Jonah' — Christ's own chosen type of His Burial and Resurrection (Matt 12:40), celebrated in the Coptic Jonah's Fast!"
    },
    { id: "micah", name: "Micah", category: "minor", era: "divided", session: "OT 5", chapters: 7, author: "Micah", date: "735–700 BC",
      summary: "Prophesied to the Southern Kingdom (Judah) alongside Isaiah; rebuked corrupt leaders, foretold Bethlehem as the Messiah's birthplace, and celebrated God casting sins into the sea.",
      keyVerse: "Mic 5:2; Mic 6:8; Mic 7:19",
      literal: "Countryside contemporary of Isaiah warning both Samaria and Jerusalem of coming judgment.",
      moral: "'Do justly, love mercy, and walk humbly with your God' (Mic 6:8); trust God's compassion (Mic 7:19).",
      typological: "Explicitly names Bethlehem Ephrathah as the birthplace of the eternal Ruler (Mic 5:2)."
    },
    { id: "nahum", name: "Nahum", category: "minor", era: "divided", session: "OT 5", chapters: 3, author: "Nahum", date: "630–612 BC",
      summary: "Prophesied to a foreign nation — Nineveh (Assyria) — a century after Jonah. Nineveh had returned to brutal cruelty and fell to Babylon in 612 BC just as Nahum foretold.",
      keyVerse: "Nah 1:7",
      literal: "Comforts Judah ('Nahum' = comfort) by announcing the final judgment on the ruthless Assyrian Empire.",
      moral: "God is slow to anger, yet He will not leave unrepentant cruelty unpunished forever.",
      typological: "The Lord is a stronghold in the day of trouble who brings good tidings of peace (Nah 1:15)."
    },
    { id: "habakkuk", name: "Habakkuk", category: "minor", era: "divided", session: "OT 5", chapters: 3, author: "Habakkuk", date: "612–606 BC",
      summary: "Prophesied to Judah on the eve of the Babylonian invasion, wrestling honestly with God: 'Why do You use wicked Babylon to judge Judah?' Ends in pure joy and faith.",
      keyVerse: "Hab 2:4 — 'The just shall live by his faith.'",
      literal: "Dialogue between prophet and God right before the 606/605 BC first Babylonian deportation.",
      moral: "Bring honest doubts to God and choose to rejoice in Him even when the fig tree does not blossom (Hab 3:17–18).",
      typological: "'The just shall live by faith' (Hab 2:4) becomes a cornerstone of New Testament salvation theology (Rom 1:17; Gal 3:11)."
    },
    { id: "zephaniah", name: "Zephaniah", category: "minor", era: "divided", session: "OT 5", chapters: 3, author: "Zephaniah", date: "~625 BC",
      summary: "Prophesied to Judah during King Josiah's reign, warning of the sweeping 'Day of the Lord' while promising that God rejoices over His restored remnant with singing.",
      keyVerse: "Zeph 3:17",
      literal: "Supported Josiah's great spiritual reforms before Babylon's rise.",
      moral: "Seek the Lord, seek righteousness, seek humility before judgment falls.",
      typological: "Foreshadows the gathering of all nations to call on the name of the Lord with one purified tongue."
    },
    // Post-Exilic History & Prophets
    { id: "ezra", name: "Ezra", category: "history", era: "return", session: "OT 5", chapters: 10, author: "Ezra", date: "536–458 BC",
      summary: "Records Cyrus's decree (536 BC), Wave 1 under Zerubbabel (rebuilding the Temple, completed 516 BC), and Wave 2 under Ezra the priest-scribe (458 BC, rebuilding the people spiritually).",
      keyVerse: "Ezra 1:1–3; Ezra 7:6–10; Ezra 9:6–15",
      literal: "Covers the first two waves of return from Babylon and Ezra's passionate Deuteronomic prayer of confession (Ch. 9).",
      moral: "Rebuilding stone walls is meaningless without rebuilding hearts through God's Word and repentance.",
      typological: "The restored Temple and faithful remnant prepare the stage for the Messiah to enter His house."
    },
    { id: "nehemiah", name: "Nehemiah", category: "history", era: "return", session: "OT 5", chapters: 13, author: "Nehemiah", date: "444 BC",
      summary: "Wave 3 of the Return: Nehemiah, cupbearer to Persian King Artaxerxes I, prays the Deuteronomic Prayer (Ch. 1) and returns to rebuild Jerusalem's walls in 52 days despite opposition.",
      keyVerse: "Neh 1:5–11; Neh 2:17–18; Neh 8:10",
      literal: "Restores Jerusalem's physical security (walls) and joins Ezra in renewing covenant obedience.",
      moral: "Combine fervent prayer with courageous action — 'the joy of the LORD is your strength.'",
      typological: "Nehemiah's intercession and restoration of the Holy City point to Christ building and guarding His Church."
    },
    { id: "esther", name: "Esther", category: "history", era: "return", session: "OT 5", chapters: 10, author: "Mordecai (trad.)", date: "~483–473 BC",
      summary: "Takes place between Wave 1 (Zerubbabel) and Wave 2 (Ezra) under Persian King Ahasuerus (Xerxes I). God providentially saves the Jewish people from Haman's genocide plot through Queen Esther.",
      keyVerse: "Esth 4:14 — 'Yet who knows whether you have come to the kingdom for such a time as this?'",
      literal: "Protects the diaspora Jews in Persia (including the Messianic Seed Line!) from total annihilation.",
      moral: "Courageous self-sacrifice and fasting in crisis; God is at work even when unseen.",
      typological: "Esther risking her life before the King to intercede for her condemned people foreshadows Christ's self-offering and the intercession of the Church."
    },
    { id: "haggai", name: "Haggai", category: "minor", era: "return", session: "OT 5", chapters: 2, author: "Haggai", date: "520 BC",
      summary: "Post-exilic prophet sent when returned exiles prioritized their own paneled houses while God's Temple lay in ruins; stirred Zerubbabel and Joshua to finish the Temple (516 BC).",
      keyVerse: "Hag 1:4 — 'Is it time for you yourselves to dwell in your paneled houses, while this house lies in ruins?'",
      literal: "Four dated sermons in 520 BC reigniting the stalled Temple reconstruction.",
      moral: "Put God's kingdom and house first before personal comfort.",
      typological: "'The Desire of All Nations shall come, and I will fill this temple with glory' (Hag 2:7–9) — fulfilled when Christ entered the Second Temple!"
    },
    { id: "zechariah", name: "Zechariah", category: "minor", era: "return", session: "OT 5", chapters: 14, author: "Zechariah", date: "520–516 BC",
      summary: "Post-exilic partner of Haggai encouraging the Temple builders through night visions and packed with explicit Messianic prophecies (King on a donkey, 30 pieces of silver, pierced One).",
      keyVerse: "Zech 1:16; Zech 4:6; Zech 9:9; Zech 12:10",
      literal: "Encouraged the small, discouraged remnant that God's work succeeds 'not by might nor by power, but by My Spirit.'",
      moral: "Do not despise the day of small beginnings when God is in it.",
      typological: "Foretells Palm Sunday (Zech 9:9), Judas's 30 pieces of silver (Zech 11:12), and looking on Him whom they pierced (Zech 12:10)."
    },
    { id: "malachi", name: "Malachi", category: "minor", era: "return", session: "OT 5", chapters: 4, author: "Malachi", date: "445–430 BC",
      summary: "The final voice of the Old Testament (~430 BC). Calls Israel back from half-hearted worship and foretells the coming Messenger (John the Baptist) who will prepare the way for the Lord.",
      keyVerse: "Mal 3:1 — 'Behold, I send My messenger, and he will prepare the way before Me.'",
      literal: "Confronts cynical priests, blemished offerings, and broken covenants before the 400 Silent Years begin.",
      moral: "Give God your best, not leftovers; stay faithful in marriage, tithing, and reverence.",
      typological: "Explicitly bridges the Old and New Testaments: Elijah/Messenger = St. John the Baptist; 'the Lord whom you seek will suddenly come to His temple' = Jesus Christ."
    },
    // 7 Deuterocanonical Books (Septuagint / Coptic Orthodox Canon)
    { id: "tobit", name: "Tobit", category: "deutero", era: "exile", session: "OT 2", chapters: 14, author: "Unknown (LXX)", date: "Assyrian Exile setting",
      summary: "Deuterocanonical book in the Coptic Orthodox Septuagint canon: faithful Tobit in Nineveh, Archangel Raphael's guidance, almsgiving, and family devotion.",
      keyVerse: "Tobit 12:8–9",
      literal: "Set among the northern Israelite exiles in Nineveh, highlighting fidelity to God's law in a pagan empire.",
      moral: "Prayer with fasting, almsgiving, and righteousness bring healing and divine protection.",
      typological: "Archangel Raphael ('God heals') accompanying Tobias foreshadows Christ guiding and healing humanity."
    },
    { id: "judith", name: "Judith", category: "deutero", era: "exile", session: "OT 2", chapters: 16, author: "Unknown (LXX)", date: "Post-Exilic",
      summary: "Deuterocanonical book celebrating courageous faith: the devout widow Judith delivers Bethulia from the Assyrian general Holofernes through prayer and bravery.",
      keyVerse: "Judith 13:18",
      literal: "A dramatic narrative of God using the weak and faithful to confound arrogant military might.",
      moral: "God delivers not by numbers or weapons, but through humble, prayerful courage.",
      typological: "Judith's blessing ('Blessed are you above all women') is echoed in St. Elizabeth's greeting to the Virgin Mary (Theotokos)."
    },
    { id: "wisdom", name: "Wisdom of Solomon", category: "deutero", era: "silent", session: "OT 2", chapters: 19, author: "Alexandrian Jewish sage (LXX)", date: "~100–50 BC",
      summary: "Deuterocanonical wisdom masterpiece written in Greek in Alexandria, reflecting on immortality, divine Wisdom, and the righteous man persecuted by the wicked.",
      keyVerse: "Wis 2:12–20",
      literal: "Bridges Hebrew wisdom and Hellenistic Jewish life in Alexandria during the Intertestamental period.",
      moral: "Righteousness is immortal; seek Wisdom above all earthly treasures.",
      typological: "Wisdom 2:12–20 is one of the clearest prophecies of Christ's Passion ('Let us condemn Him to a shameful death... He calls Himself the Son of God'), read in Coptic Holy Week!"
    },
    { id: "sirach", name: "Sirach (Ecclesiasticus)", category: "deutero", era: "silent", session: "OT 2", chapters: 51, author: "Jesus ben Sirach", date: "~180 BC",
      summary: "Deuterocanonical treasury of practical ethics, friendship, humility, worship, and 'Praise of Famous Men' (Ch. 44–50).",
      keyVerse: "Sir 2:1 — 'My son, if you come to serve the Lord, prepare your soul for temptation.'",
      literal: "Written in Hebrew by Ben Sirach in Jerusalem and translated into Greek in Alexandria by his grandson.",
      moral: "Rich practical guidance on speech, humility, honoring parents, physicians, and steadfast endurance in trials.",
      typological: "Wisdom dwelling in Zion (Ch. 24) foreshadows the Incarnation of the Logos."
    },
    { id: "baruch", name: "Baruch", category: "deutero", era: "exile", session: "OT 2", chapters: 6, author: "Baruch (Jeremiah's scribe)", date: "Exilic / Post-Exilic",
      summary: "Deuterocanonical prophetic book of confession, wisdom, and comfort addressed to the exiles in Babylon (includes the Letter of Jeremiah).",
      keyVerse: "Bar 3:37 — 'Afterward He appeared upon earth and lived among men.'",
      literal: "Calls exiles to repent, reject Babylonian idols, and hope in Jerusalem's restoration.",
      moral: "True wisdom is found in God's covenant law, not human pride.",
      typological: "Baruch 3:37 is a beloved patristic proof-text of the Incarnation of Christ!"
    },
    { id: "1maccabees", name: "1 Maccabees", category: "deutero", era: "silent", session: "OT 2, 5", chapters: 16, author: "Jewish historian (LXX)", date: "~100 BC",
      summary: "Deuterocanonical history of the Maccabean Revolt (167–134 BC) against Seleucid Greek king Antiochus IV Epiphanes, culminating in the rededication of the Temple (Hanukkah).",
      keyVerse: "1 Macc 4:52–59",
      literal: "Essential historical bridge in the 400 Silent Years explaining how Judea won temporary independence under Mattathias and Judas Maccabeus.",
      moral: "Refusing to compromise faith under intense cultural and political persecution.",
      typological: "The cleansing and rededication of the Temple (Feast of Dedication, John 10:22) points to Christ cleansing His Father's house."
    },
    { id: "2maccabees", name: "2 Maccabees", category: "deutero", era: "silent", session: "OT 2, 5", chapters: 15, author: "Jason of Cyrene (abridged)", date: "~124 BC",
      summary: "Deuterocanonical theological account of the Maccabean martyrs (including the mother and her 7 sons), prayers for the departed, and belief in bodily resurrection.",
      keyVerse: "2 Macc 7:9; 2 Macc 12:46",
      literal: "Highlights the spiritual cost of faithfulness during Greek Seleucid oppression.",
      moral: "Martyrdom and faithfulness to God are worth more than earthly life because of the Resurrection.",
      typological: "The 7 Maccabean martyrs and their mother are venerated as pre-Christian martyrs of the Resurrection."
    }
  ],

  // =========================================================================
  // 2. MASTER TIMELINE EVENTS & NODES (modeled directly on Master.bmp)
  // =========================================================================
  timelineNodes: {
    "eternity-before": {
      id: "eternity-before", era: "origins", session: "OT 1",
      title: "God in Eternity Before Time Planned It All",
      date: "Before Time", badge: "Eternal Plan", seedLine: true,
      scripture: "Eph 1:3–14; 2 Tim 3:16; 2 Pet 1:21",
      summary: "Before the foundation of the world, God planned the entire story of salvation. The Old and New Testaments are one unified book with one Author — the Holy Spirit.",
      details: [
        "St. Cyril of Alexandria: 'The inspired Scripture is one book. All of Scripture is one because it was spoken through the one and same Holy Spirit.'",
        "St. Augustine: 'The New Testament is concealed in the Old; the Old Testament is revealed in the New.'",
        "To truly understand salvation (the solution), we must first confront the problem it answers in the Old Testament."
      ],
      literal: "Sets the cosmic frame of Tom Elliott's Master Survey Chart: history is not random, but unfolds inside God's eternal redemptive plan.",
      moral: "Approach Scripture with reverence as God's trustworthy, living Word written for our salvation.",
      typological: "Christ is the eternal Lamb slain from the foundation of the world and the mediator uniting both Testaments."
    },
    "creation-fall": {
      id: "creation-fall", era: "origins", session: "OT 2",
      title: "Creation, The Fall & First Promise of a Savior",
      date: "In the Beginning", badge: "Seed Line Starts", seedLine: true,
      scripture: "Gen 1:1; Gen 3:15",
      summary: "God creates the universe good; humanity falls into sin; immediately God gives the first promise of a Savior (the Seed of the woman who will crush the serpent's head).",
      details: [
        "Genesis 1–11 covers 'The Origins': Creation, Fall, Noah's Flood, and the Tower of Babel.",
        "Genesis 3:15 is the starting point of the Messianic Seed Line traced across the entire Master Chart."
      ],
      literal: "Adam and Eve's disobedience brings sin and death into creation, initiating humanity's need for redemption.",
      moral: "Sin always begins with doubting God's goodness and word; yet God's mercy pursues the fallen immediately.",
      typological: "Gen 3:15 (Protoevangelium): The Seed of the woman is Christ born of the Virgin Mary, crushing Satan on the Cross."
    },
    "enoch-noah-flood": {
      id: "enoch-noah-flood", era: "origins", session: "OT 2",
      title: "Enoch, Noah, The Flood & Tower of Babel",
      date: "Primeval Era", badge: "Judgment & Grace", seedLine: true,
      scripture: "Gen 5:24; Gen 6–11; Heb 11:5, 7",
      summary: "Enoch and Noah walked with God amid universal corruption. The population was destroyed because of sin (Gen 6:5), yet God preserved humanity through Noah's Ark and traced the Seed through Shem -> Eber -> Terah.",
      details: [
        "Enoch walked with God (Gen 5:24; Heb 11:5); Noah walked with God (Gen 6:9; Heb 11:7).",
        "Noah's three sons: Shem, Ham, Japheth. From Shem comes Eber (origin of the name 'Hebrews'), leading to Terah (father of Abram, Nahor, Haran).",
        "Tower of Babel (Gen 11): Humanity's prideful rebellion results in scattered languages and nations."
      ],
      literal: "Explains the origin of nations and narrows the focus from all humanity to one chosen family line (Shem -> Terah -> Abram).",
      moral: "Walk faithfully with God even when the entire surrounding culture is corrupt.",
      typological: "Noah's Ark floating through the waters of judgment is a classic type of the Church and Holy Baptism (1 Pet 3:20–21)."
    },
    "abraham-covenant": {
      id: "abraham-covenant", era: "origins", session: "OT 1 & OT 2",
      title: "Abrahamic Covenant: Land, Nation & Blessing",
      date: "~2000 BC (Chart: 1876 BC)", badge: "Covenant of Faith", seedLine: true,
      scripture: "Gen 12:1–3; Gen 14:18–20; Gen 15:9–17; Gen 17:4–14; Gen 22:18",
      summary: "God calls Abram out of Ur/Haran to Canaan and establishes the Abrahamic Covenant (Faith) with three grand promises: Land, a Great Nation, and Blessing to all nations through his Seed.",
      details: [
        "Covenant Framework — Promise: Land of Canaan, countless descendants, blessing to all nations through his Seed.",
        "Sacrifice: Animals cut in two; God Himself passed between them, sealing His unconditional promise (Gen 15).",
        "Priest: Melchizedek, king of Salem & priest of God Most High, blessed Abraham (Gen 14:18–20).",
        "Sign: Circumcision as the physical mark of belonging to God's people (Gen 17:9–14).",
        "Family Branch: Lot's escape from Sodom leads to Moab (Moabites) and Ben-Ammi (Ammonites); Hagar bears Ishmael; Sarah miraculously bears Isaac when Abraham is 100."
      ],
      literal: "Terah moves from Ur of the Chaldeans to Haran; Abram enters Canaan (Shechem, Bethel), journeys to Egypt in famine, and settles in Canaan while Lot settles near Sodom.",
      moral: "Step out in radical faith when God calls, even without seeing the full destination.",
      typological: "Melchizedek foreshadows Christ's eternal priesthood; Circumcision foreshadows Baptism; Abraham's 'Seed' (singular, Gal 3:16) is Jesus Christ."
    },
    "isaac-jacob-egypt": {
      id: "isaac-jacob-egypt", era: "origins", session: "OT 2",
      title: "Isaac, Jacob (Israel), Esau (Edom) & Descent into Egypt",
      date: "1661 BC (430 yrs in Egypt/Canaan)", badge: "12 Tribes Formed", seedLine: true,
      scripture: "Gen 25–50; Ex 12:40; Gal 3:17",
      summary: "Isaac and Rebekah bear twins: Esau (Edom = 'red', sold his birthright for stew) and Jacob ('heel-holder', transformed into Israel = 'wrestled with God'). Jacob's 12 sons become the tribes of Israel; Joseph's betrayal brings Israel to Egypt.",
      details: [
        "Jacob flees to Uncle Laban in Haran, serves 20 years, marries Leah & Rachel (+ Bilhah & Zilpah), fathering 12 sons.",
        "Regional Neighbors formed from Patriarchal relatives: Moab & Ammon (from Lot) and Edom (from Esau) — nations God later forbids Israel to attack.",
        "Joseph is betrayed by his brothers into Egypt, rises to power, and saves the family during famine.",
        "Jacob adopts Joseph's two Egyptian-born sons, Ephraim and Manasseh, giving them full tribal inheritances."
      ],
      literal: "Abraham's seed enters Egypt (1661 BC on Master Chart), beginning the 430-year sojourn (Ex 12:40; Gal 3:17).",
      moral: "God transforms flawed 'supplanters' like Jacob into covenant patriarchs, and turns betrayal (Joseph) into salvation for many.",
      typological: "Joseph — beloved son, betrayed for silver, falsely condemned, exalted to save the world with bread — is one of the richest OT types of Christ."
    },
    "exodus-passover": {
      id: "exodus-passover", era: "exodus", session: "OT 2",
      title: "The Exodus, 10 Plagues & Passover Lamb",
      date: "1446 BC (~1500 BC)", badge: "Redemption", seedLine: true,
      scripture: "Ex 3–15; 1 Cor 5:7",
      summary: "A new Pharaoh enslaves Israel. God raises Moses from the burning bush, judges Egypt with 10 plagues, institutes the Passover Lamb, parts the Red Sea, and delivers His people.",
      details: [
        "Moses: Spared at birth, raised in Pharaoh's palace, fled to wilderness for 40 years, called at the burning bush with Aaron.",
        "Passover (Ex 12): Blood of an unblemished lamb on the two side posts and lintel spares Israel's firstborn from death.",
        "Red Sea: God parts the sea for Israel to pass on dry ground and destroys Pharaoh's pursuing army."
      ],
      literal: "Israel's birth as a free nation delivered from 400+ years of bondage in Egypt.",
      moral: "God hears the cry of the oppressed and delivers His people at His appointed time.",
      typological: "Course Assignment (Fr. Tadros Yacoub Malaty): The Passover Lamb (unblemished, male, blood applied in the sign of the Cross on the doorframe, no bones broken, eaten in haste) directly foreshadows Jesus Christ, our True Passover."
    },
    "sinai-leviticus": {
      id: "sinai-leviticus", era: "exodus", session: "OT 1 & OT 2",
      title: "Mount Sinai: Mosaic Covenant, Tabernacle & Leviticus",
      date: "1446–1445 BC (1-Year Stay)", badge: "Covenant of Law", seedLine: false,
      scripture: "Ex 19–40; Lev 1–27",
      summary: "At Mount Sinai, God establishes the Mosaic Covenant ('Obey'), gives the Ten Commandments and Tabernacle blueprint, pardons the Golden Calf after Moses intercedes, and reveals Leviticus's worship system.",
      details: [
        "Mosaic Covenant Framework: Conditional obedience ('kingdom of priests, holy nation'); Repeated animal sacrifices; Aaronic priesthood; Signs = Sabbath, sacrifices, Tabernacle.",
        "Leviticus — 5 Main Sacrifices: 2 Thanksgiving (Burnt, Grain) + 3 Atonement (Peace, Sin, Guilt).",
        "7 Annual Feasts: Passover, Unleavened Bread, Firstfruits, Weeks (Pentecost), Trumpets, Day of Atonement, Tabernacles.",
        "Day of Atonement (Lev 16–17): Central ritual! High Priest enters Holy of Holies once a year with 2 Goats — Goat #1 slain to cleanse sanctuary; Goat #2 (Scapegoat) carries Israel's confessed sins into the wilderness.",
        "Purity Laws: Both Ritual Purity (food, disease, contact) and Moral Purity (poor, sexual integrity, justice)."
      ],
      literal: "Israel camps at Sinai for ~1 year, receiving the legal, priestly, and liturgical constitution of the nation.",
      moral: "The Law is a 'perfect map' and 'mirror' (OT 1) — it reveals holiness and exposes sin, though our fallen nature needs the New Covenant 'engine' (the Holy Spirit) to fulfill it.",
      typological: "Every piece of the Tabernacle, the Aaronic High Priest, and the Day of Atonement Scapegoat foreshadow Christ's once-for-all heavenly priesthood and sacrifice (Heb 8–10)."
    },
    "wilderness-deut": {
      id: "wilderness-deut", era: "exodus", session: "OT 3",
      title: "40 Years in the Wilderness (Numbers) & Deuteronomy",
      date: "1445–1406 BC", badge: "Testing & Renewal", seedLine: false,
      scripture: "Num 1–36; Deut 6:4–5; Deut 34",
      summary: "An 11-day walk from Sinai to Kadesh-Barnea becomes 40 years of wandering after 10 spies rebel. Israel defeats Sihon & Og, survives Balaam's plot, and hears Moses' 'Second Law' (Deuteronomy) before Moses dies on Mt. Nebo.",
      details: [
        "Tribes camp around the Tabernacle; Levites receive no land because the LORD is their portion.",
        "12 Spies at Kadesh-Barnea: 10 feel 'like grasshoppers'; only Joshua & Caleb trust God. 40 days of spying -> 40 years of wandering.",
        "Moses strikes the rock in anger -> barred from entering Canaan. Bronze Serpent on a pole heals those bitten by serpents.",
        "Detour around relatives (Edom, Moab, Ammon forbidden by God) forces Israel through Amorite territory -> defeats King Sihon and King Og of Bashan.",
        "Balaam cannot curse Israel, so Moab/Midian seduce Israel into idolatry & immorality -> plague -> 2nd Census for the new generation.",
        "Deuteronomy ('Second Law'): Centered on the Shema ('Hear, O Israel' = listen + respond = obey out of love). Moses passes leadership to Joshua and dies on Mt. Nebo, ending the Torah."
      ],
      literal: "The unbelieving generation dies in the wilderness while a new generation is prepared on the plains of Moab to enter Canaan.",
      moral: "Disobedience delays God's promises; beware when the enemy switches from external attack (Balaam) to internal seduction.",
      typological: "Bronze Serpent = Christ lifted on the Cross (John 3:14); Moses dying outside the land shows the Law leads us to the border, while Joshua (Jesus) brings us in."
    },
    "conquest-joshua": {
      id: "conquest-joshua", era: "judges", session: "OT 3",
      title: "Conquest of the Land (Joshua)",
      date: "1406–1381 BC", badge: "Land Promise Fulfilled", seedLine: true,
      scripture: "Josh 1–24",
      summary: "Joshua ('Yahweh saves' — same name as Jesus/Yeshua) leads Israel across the parted Jordan River, conquers Jericho and Canaan, and divides the land among the 12 tribes.",
      details: [
        "Joshua is a 'new Moses': sends spies, parts the Jordan River just as Moses parted the Red Sea.",
        "2.5 Eastern Tribes (Reuben, Gad, half of Manasseh) settle east of the Jordan only after first fighting alongside their brothers west of the Jordan.",
        "Miraculous fall of Jericho proves 'the battle belongs to the Lord.'",
        "Division of tribal inheritances marks the initial fulfillment of God's land promise to Abraham, Isaac, and Jacob."
      ],
      literal: "Military conquest and tribal allotment of Canaan over ~25 years (1406–1381 BC).",
      moral: "Victory in spiritual warfare comes through obedience and God's presence, never self-reliance.",
      typological: "Joshua (Yeshua) directly foreshadows Jesus Christ leading believers through the waters into our eternal heavenly inheritance."
    },
    "judges-period": {
      id: "judges-period", era: "judges", session: "OT 3",
      title: "Period of the Judges & Book of Ruth",
      date: "1381–1050 BC", badge: "15 Judges • Cycle of Sin", seedLine: true,
      scripture: "Judg 2:11–19; Judg 21:25; Ruth 1–4; 1 Sam 8:5",
      summary: "For ~330 years without a king, Israel repeats a downward spiral: Sin -> Oppression -> Repentance -> Deliverance -> Peace until the judge dies. Amid this darkness shines Ruth's loyalty and Boaz's redemption.",
      details: [
        "The 4-Step Judges Cycle: (1) Israel falls into sin & idolatry -> (2) Oppression by surrounding nations (Mesopotamians, Moabites, Canaanites, Midianites, Ammonites, Philistines) -> (3) Repentance & crying out -> (4) Deliverance by Judges (Othniel, Ehud, Deborah, Gideon, Jephthah, Samson, etc.) -> Peace & Rest until the judge dies (with deeper moral decline each cycle).",
        "Judges 21:25 summarizes the era: 'In those days there was no king in Israel; everyone did what was right in his own eyes.'",
        "Book of Ruth: Set in this era! Ruth the Moabite's vow to Naomi, Boaz as Kinsman-Redeemer, placing a Gentile woman directly into King David's and Christ's royal lineage.",
        "Ends with Samuel (prophet & last judge) when the people cry for a king 'like all the other nations' (1 Sam 8:5), rejecting Theocracy."
      ],
      literal: "Click any of the 15 Judges in the Judges Table on the Master Chart to inspect their exact dates and story.",
      moral: "Even when we repeatedly fall ('And the children of Israel again did evil...'), Micah 7:19 reminds us God casts our sins into the depths of the sea when we return to Him.",
      typological: "Boaz foreshadows Christ the Kinsman-Redeemer; Ruth foreshadows the Gentile Church grafted into the Messianic royal tree."
    },
    "united-saul": {
      id: "united-saul", era: "united", session: "OT 3",
      title: "King Saul — First King of the United Kingdom",
      date: "1050–1010 BC", badge: "United Kingdom #1", seedLine: false,
      scripture: "1 Sam 9–31",
      summary: "Israel demands a king 'like all the other nations,' rejecting God's direct rule (Theocracy). God grants tall, handsome Saul (capital: Gibeah), who starts with the Spirit but falls into disobedience and jealousy.",
      details: [
        "Capital: Gibeah (Tribe of Benjamin).",
        "At first 'the Spirit of the LORD came upon him' (1 Sam 10:10), but after repeated disobedience (Gilgal, Amalekites), 'the Spirit of the LORD departed from Saul' (1 Sam 16:14).",
        "Samuel declares: 'The LORD has sought for Himself a man after His own heart' (1 Sam 13:14).",
        "Consumed by jealousy against David; dies tragically in battle against the Philistines on Mount Gilboa."
      ],
      literal: "40-year reign (1050–1010 BC) establishing Israel's monarchy militarily but failing spiritually.",
      moral: "Outward charisma and strong beginnings mean nothing without humble, lasting obedience.",
      typological: "Contrasts human kingship chosen by outward appearance with God's anointed King chosen by the heart."
    },
    "united-david": {
      id: "united-david", era: "united", session: "OT 3",
      title: "King David — Man After God's Heart",
      date: "1010–970 BC", badge: "United Kingdom #2 • Seed Line", seedLine: true,
      scripture: "1 Sam 16–31; 2 Sam 1–24; 1 Chr 1–29; Psalms",
      summary: "Young shepherd of Bethlehem (Tribe of Judah) anointed by Samuel, defeats Goliath, waits faithfully while fleeing Saul, unites Israel, captures Zion (Jerusalem), writes the Psalms, repents deeply after Bathsheba, and prepares for the Temple.",
      details: [
        "Capital: Hebron (7.5 yrs over Judah), then captures the fortress of Zion (Jerusalem) as political & religious capital of all Israel.",
        "Evolution of 'Zion': Fortress -> City of David -> Temple Mount -> Poetic name for all Jerusalem.",
        "Darkest Chapter: Sin with Bathsheba & Uriah ('the sword devours one as well as another' — warning of a numbed conscience). Nathan's parable -> immediate confession -> Psalm 51! Forgiven, yet 'the sword shall never depart from your house.'",
        "Book of Psalms: Backbone of the Coptic Agpeya; St. Athanasius calls it 'a mirror of the soul.'",
        "1 Chronicles portrays David as the ideal prototype of the Messianic King, highlighting Royal (Judah->David) and Priestly (Levi->Aaron) lines."
      ],
      literal: "40-year reign (1010–970 BC) expanding Israel's borders and anchoring the Davidic dynasty in Jerusalem.",
      moral: "True greatness is not perfection, but brokenhearted repentance (Psalm 51) and honoring God's anointed.",
      typological: "Course Assignment (Psalm 151 & 1 Sam 17): David defeating Goliath is a Coptic Orthodox type of Christ defeating Satan; David's eternal throne is fulfilled in Jesus, 'Son of David.'"
    },
    "united-solomon": {
      id: "united-solomon", era: "united", session: "OT 4",
      title: "King Solomon — Wisdom, Temple, Fall & Repentance",
      date: "970–930 BC", badge: "United Kingdom #3", seedLine: true,
      scripture: "1 Kings 1–11; 2 Chr 1–9; Proverbs; Ecclesiastes; Song of Songs",
      summary: "David's son rules Israel's Golden Age (half of 1 Kings — 11 of 22 chapters!). Four phases: (1) Wise beginning, (2) Building the Temple & writing Proverbs, (3) Tragic turn to idolatry via foreign wives, (4) Late-life repentance in Ecclesiastes & Song of Songs.",
      details: [
        "Phase 1 (Wise Beginning): Humbly asks for wisdom rather than wealth or power; God grants unmatched wisdom.",
        "Phase 2 (Golden Era): Builds the permanent Temple in Jerusalem; expands economic rule from Egypt to Tiphsah/Euphrates; authors Proverbs.",
        "Phase 3 (Tragic Turn): Political alliances via many foreign wives turn his heart to idolatry — a 'divided heart.'",
        "Phase 4 (Repentance & Reflection): Writes Ecclesiastes ('all was vanity and grasping for the wind') and Song of Songs (covenant love of Divine Bridegroom and soul)."
      ],
      literal: "40-year reign (970–930 BC) marking the zenith of Israel's wealth and territory, yet sowing the seeds of division through heavy labor and idolatry.",
      moral: "Even extraordinary wisdom cannot insulate a heart that compromises its devotion to God.",
      typological: "Solomon ('Peaceful') building the Temple foreshadows Christ, the Prince of Peace, who is 'greater than Solomon' (Matt 12:42)."
    },
    "divided-kingdom-split": {
      id: "divided-kingdom-split", era: "divided", session: "OT 4",
      title: "Division of the Kingdom (930 BC)",
      date: "930 BC", badge: "Major Turning Point", seedLine: true,
      scripture: "1 Kings 12",
      summary: "Solomon's son Rehoboam rejects the elders' compassionate advice and threatens a heavier yoke. Ten northern tribes revolt under Jeroboam, splitting the nation into Israel (North) and Judah (South).",
      details: [
        "Rehoboam's Harsh Words: 'My little finger shall be thicker than my father's waist... I will add to your yoke.'",
        "Northern Kingdom (ISRAEL): 10 Tribes | Capital: Samaria | First King: Jeroboam | 19 Kings — ALL 19 judged EVIL!",
        "Southern Kingdom (JUDAH): 2 Tribes (Judah & Benjamin) | Capital: Jerusalem | First King: Rehoboam | 19 Kings + 1 Queen (Athaliah) — 8 Good, 12 Bad.",
        "The 'Sin of Jeroboam': Fearing the people would return to Jerusalem to worship, Jeroboam sets up two golden calves at Bethel (south) and Dan (north) — establishing a pattern of idolatry every single northern king followed.",
        "Era of the Prophets begins in direct response to this spiritual decline: 'Repent, or judgment will come.'"
      ],
      literal: "Political and religious schism in 930 BC that lasts until Israel falls to Assyria (722 BC) and Judah falls to Babylon (586 BC).",
      moral: "Arrogant leadership fractures communities; bending worship to serve political control ('Sin of Jeroboam') leads to national ruin.",
      typological: "Despite the split, God preserves the Messianic Seed Line faithfully in the Southern Kingdom of Judah (Gen 49:10)."
    },
    "assyrian-captivity": {
      id: "assyrian-captivity", era: "divided", session: "OT 4",
      title: "Assyrian Captivity of Israel (722 BC) & Samaritan Syncretism",
      date: "722 BC", badge: "Northern Kingdom Falls", seedLine: false,
      scripture: "2 Kings 17",
      summary: "Because of relentless idolatry from Jeroboam through Hoshea, God's covenant judgment falls on the Northern Kingdom. Assyria conquers Samaria (722 BC), exiles the 10 tribes ('Lost Tribes'), and resettles pagan foreigners in Samaria.",
      details: [
        "King Hoshea (19th king of Israel) is the last northern ruler; Samaria falls in 722 BC.",
        "Assyrian Policy of Population Exchange (Sargon II): Deported Israelite elites to Nineveh/Assyria and imported distinct foreign pagan groups into Samaria.",
        "Syncretism: Poor Israelite farmers left behind intermarried with foreign settlers, creating a hybrid religion (worshipping YHWH alongside pagan gods) — the historical origin of the Samaritans!",
        "The 10 Northern Tribes largely assimilated into exile cultures and became known as the 'Lost Tribes.'"
      ],
      literal: "Ends the Northern Kingdom of Israel after ~208 years of existence (930–722 BC).",
      moral: "Persistent refusal to heed God's prophetic warnings eventually brings covenant consequences.",
      typological: "Sets the stage for Christ's radical mercy centuries later toward the Samaritan woman at the well (John 4), healing a 700-year rift!"
    },
    "nineveh-destroyed": {
      id: "nineveh-destroyed", era: "divided", session: "OT 4 & OT 5",
      title: "Nineveh Destroyed by Babylon (612 BC)",
      date: "612 BC", badge: "Power Shift: Assyria -> Babylon", seedLine: false,
      scripture: "Nahum 1–3",
      summary: "Just as Nahum prophesied a century after Jonah, the brutal Assyrian capital Nineveh falls to the rising Babylonian Empire in 612 BC. Exiled Israelites simply wake up under Babylonian governors through territorial inheritance.",
      details: [
        "Transfer of Power (Assyria -> Babylon): The exiled Israelites didn't move; they simply began paying taxes to a Babylonian governor instead of an Assyrian one.",
        "Fulfills Nahum's prophecy against Nineveh's cruelty."
      ],
      literal: "Marks the collapse of Assyria and the rise of Neo-Babylonia as the dominant Near Eastern superpower.",
      moral: "God holds even pagan superpowers accountable for pride and cruelty.",
      typological: "Earthly empires rise and fall, while God's Kingdom endures forever."
    },
    "hezekiah-sennacherib": {
      id: "hezekiah-sennacherib", era: "divided", session: "OT 4",
      title: "Hezekiah, Isaiah & the Assyrian Threat",
      date: "701 BC", badge: "Miraculous Deliverance", seedLine: true,
      scripture: "2 Kings 18–19; Isa 37:21–23",
      summary: "When Assyrian King Sennacherib surrounds Jerusalem and mocks the living God, righteous King Hezekiah spreads the threatening letter before the Lord on the altar. That night God's angel strikes down 185,000 Assyrian soldiers!",
      details: [
        "Sennacherib's messenger (the Rabshakeh) taunted Judah: 'Has any of the gods of the nations delivered his land from Assyria?'",
        "Hezekiah laid the letter in the House of the Lord and prayed: 'Incline Your ear, O LORD, and hear; open Your eyes, O LORD, and see.'",
        "Isaiah delivered God's answer; 185,000 Assyrians fell in one night, and Sennacherib retreated in shame.",
        "Coptic Orthodox Liturgical Connection: Just as Hezekiah laid the written threat on the altar, Coptic believers write prayers, petitions, and tears on paper and place them upon the holy altar before Christ who hears and sees!"
      ],
      literal: "Judah escapes Assyria's invasion in 701 BC because of a wholehearted king (Hezekiah) and a faithful prophet (Isaiah).",
      moral: "Lay every fear, threat, and burden directly on God's altar in total surrender and faith.",
      typological: "The holy altar is the place of divine presence where Christ hears, sees, and transforms distress into salvation."
    },
    "babylonian-exile-70": {
      id: "babylonian-exile-70", era: "exile", session: "OT 4 & OT 5",
      title: "70-Year Babylonian Exile & The Land Sabbath",
      date: "606–536 BC", badge: "Three Deportations • Land Rest", seedLine: true,
      scripture: "2 Kings 24–25; 2 Chr 36:21; Lev 25:1–7; Dan 1:1–6",
      summary: "Judah did not learn from Israel's fate. Babylon conquered Judah in three waves (606/605, 597, 586 BC). The exile lasted exactly 70 years to repay 490 years of violated Land Sabbaths!",
      details: [
        "Why 70 Years? (Lev 25:1–7): God commanded the land to rest every 7th year (promising a triple harvest in year 6). Israel ignored this for 490 years out of greed/lack of trust (490 / 7 = 70 missed Sabbaths). Because they wouldn't let the land rest voluntarily, God evicted them so it rested involuntarily for 70 years!",
        "Wave 1 — 606/605 BC (King Jehoiakim): First Babylonian invasion; Daniel and the three young men taken captive to Babylon.",
        "Wave 2 — 597 BC (King Jehoiachin): Second invasion; Ezekiel taken captive; Nebuchadnezzar installs Zedekiah as vassal king.",
        "Wave 3 — 586 BC (King Zedekiah): Final invasion; Jerusalem destroyed, Solomon's Temple burned; Jeremiah remains in the land and writes Lamentations."
      ],
      literal: "Three progressive deportations dismantle the Southern Kingdom, yet God preserves the Seed Line in Babylon.",
      moral: "Refusing to trust God with our provision (greed) costs far more than obedience ever would.",
      typological: "Even in judgment, God limits exile to 70 years and keeps His covenant promise alive for a faithful remnant."
    },
    "persia-cyrus-return": {
      id: "persia-cyrus-return", era: "return", session: "OT 5",
      title: "Persia Conquers Babylon (539 BC) & Wave 1: Zerubbabel (536 BC)",
      date: "539–516 BC", badge: "Return Wave 1 • Temple Rebuilt", seedLine: true,
      scripture: "Dan 5; Ezra 1–6; Isa 44:28–45:4; Hag 1:4; Zech 1:16",
      summary: "Medo-Persia conquers Babylon (539 BC). King Cyrus issues the decree (536 BC) allowing exiles to return after Daniel shows him Isaiah's 150-year-old prophecy naming Cyrus! Zerubbabel leads Wave 1 and completes the Second Temple (516 BC).",
      details: [
        "Four Persian Kings in Scripture: Cyrus, Darius I, Ahasuerus (Xerxes I), Artaxerxes I.",
        "Isaiah 44:28 & 45:1–4 named Cyrus 150 years before his birth! Tradition (Josephus) records Daniel showing this scroll to Cyrus.",
        "Who Returned? Primarily Judah, Benjamin, and Levites (the 10 Northern tribes remained assimilated).",
        "Evolution of the term 'Jew': (1) Tribal Name (descendants of Judah) -> (2) Political Name (Southern Kingdom citizens) -> (3) Identity Name (any post-exilic worshipper of Yahweh who returned).",
        "Post-Exilic Prophets Haggai (520 BC) & Zechariah (520–516 BC) rebuke the people for building paneled houses while God's house lay in ruins -> Temple completed in 516 BC!"
      ],
      literal: "Ends the 70-year exile (606–536 BC) and re-establishes Temple worship in Jerusalem under Persian rule.",
      moral: "God keeps His exact promises down to the year and name; keep God's house above personal comfort.",
      typological: "Cyrus ('His anointed' / shepherd) foreshadows Christ the ultimate Deliverer who sets captives free to rebuild God's dwelling."
    },
    "esther-ezra-nehemiah": {
      id: "esther-ezra-nehemiah", era: "return", session: "OT 5",
      title: "Esther, Wave 2: Ezra (458 BC) & Wave 3: Nehemiah (444 BC)",
      date: "483–444 BC", badge: "Return Waves 2 & 3", seedLine: true,
      scripture: "Esther 1–10; Ezra 7–10; Neh 1–13",
      summary: "Between Wave 1 and Wave 2, Queen Esther saves the Jews under King Ahasuerus (Xerxes I). Then under Artaxerxes I, Ezra returns (458 BC) to rebuild the people spiritually, and Nehemiah returns (444 BC) to rebuild Jerusalem's walls.",
      details: [
        "Queen Esther (under Ahasuerus/Xerxes I): Thwarts Haman's plot to exterminate all Jews across the Persian Empire.",
        "Wave 2 — Ezra (458 BC, under Artaxerxes I): Priest and scribe who returns to teach the Law and rebuild the people's spiritual identity.",
        "Wave 3 — Nehemiah (444 BC, under Artaxerxes I): Royal cupbearer who returns to rebuild Jerusalem's broken walls.",
        "The Deuteronomic Prayer Pattern (ACJPIR): Used by Daniel (9:4–19), Ezra (9:6–15), and Nehemiah (1:5–11) — [A] Attributes of God, [C] Confession ('We'), [J] 'You Are Just', [P] Promises, [I] Intercession for God's Name, [R] Request."
      ],
      literal: "Notice the symmetry: 3 Waves of Exile (606, 597, 586) answered by 3 Waves of Return (Zerubbabel = Temple, Ezra = People/Law, Nehemiah = Walls).",
      moral: "True renewal requires all three: worship (Temple), spiritual formation (Word/Ezra), and protective boundaries (Walls/Nehemiah), fueled by humble ACJPIR prayer.",
      typological: "Restores Jerusalem and the covenant community so the Messiah can be born into Israel."
    },
    "malachi-silent-years": {
      id: "malachi-silent-years", era: "silent", session: "OT 5",
      title: "Malachi (430 BC) & The 400 Silent Years",
      date: "430–4 BC", badge: "Intertestamental Period", seedLine: true,
      scripture: "Mal 3:1; 1–2 Maccabees",
      summary: "Malachi closes the Old Testament canon (~430 BC) foretelling the coming Messenger (John the Baptist). For 400 years no canonical Hebrew prophet writes, while empires shift (Greece -> Egypt -> Syria -> Maccabees -> Rome) and the Four Jewish Sects emerge.",
      details: [
        "Malachi 3:1: 'Behold, I send My messenger, and he will prepare the way before Me' — fulfilled in St. John the Baptist.",
        "Empires of the 400 Silent Years (from Master.bmp & OT 5): Greek/Macedonian Empire (Alexander the Great, 332–323 BC) -> Egyptian/Ptolemaic (323–195 BC; Greek Septuagint translated in Alexandria ~250 BC!) -> Syrian/Seleucid (193–167 BC) -> Maccabean Revolt & Independence (167–63 BC, recorded in Deuterocanonical 1–2 Maccabees) -> Roman Empire takes Judea (63 BC).",
        "Four Jewish Sects Formed: (1) Pharisees — strict Law + oral tradition, middle-class teachers, believed in resurrection & angels; (2) Sadducees — wealthy priestly aristocracy controlling Temple/Sanhedrin, Torah-only, denied resurrection & angels, collaborated with Rome; (3) Essenes — strict ascetic separatists (Qumran/Dead Sea Scrolls) who viewed Temple priesthood as corrupt; (4) Zealots — armed nationalist revolutionaries ('God alone is King', Sicarii, sparked 66–70 AD revolt; Simon the Zealot was Christ's disciple)."
      ],
      literal: "Explains the exact political, linguistic (Greek Septuagint), and religious (Pharisees/Sadducees/Rome) world into which Jesus Christ is born!",
      moral: "Even during 'silent' seasons when God seems quiet, He is providentially preparing the fullness of time.",
      typological: "Greek language (universal speech), Roman roads (universal travel), and Messianic expectation prepared the world for the Gospel."
    },
    "christ-cross-church": {
      id: "christ-cross-church", era: "silent", session: "OT 1 & Master",
      title: "Birth of Christ (4 BC), The Cross & The Church",
      date: "4 BC – Present", badge: "Covenant Fulfilled!", seedLine: true,
      scripture: "Gen 3:15; Gen 49:10; Gal 3:7–14, 26–29; Gal 4:4; Matt 1:2–13; Heb 7:14; Heb 8:6–13; Eph 1:3–14; Eph 3:1–11; Luke 1:67–79; Acts 3:11–26",
      summary: "In the fullness of time, God fulfills the promised 'Blessing' to all nations through Abraham's Seed — Jesus Christ! Traced through Judah, Christ becomes our High Priest and once-for-all Sacrifice, establishing the New Covenant and the Church.",
      details: [
        "Seed Line Fulfilled: Traced through the tribe of Judah (Gen 49:10; Matt 1:2–13; Heb 7:14) to the Birth of Christ (4 BC, Gal 4:4).",
        "The New Covenant (OT 1): Christ fixes the 'broken engine' (our fallen human nature), offers Himself once for all on the Cross (extended in the Eucharist), mediates eternally after the order of Melchizedek, and pours out the Holy Spirit to write God's law on our hearts.",
        "Abraham's Seed by Faith — Not by Genealogy (Gal 3:7–14, 26–29): Through faith, Baptism, and holiness, all nations become heirs according to the Promise in The Church (Eph 1:3–14; 3:1–11).",
        "Right Border of Master.bmp: 'ETERNITY WHEN TIME SHALL BE NO MORE' — dwelling forever in the Heavenly Jerusalem!"
      ],
      literal: "The climax of the entire Old Testament story: every covenant, sacrifice, prophet, king, and timeline arrow converges at the Cross.",
      moral: "Believe (Abraham), be baptized, and walk in holiness by the Spirit (Moses fulfilled in Christ) as living members of His Church.",
      typological: "The Antitype of every Old Testament type — True Passover Lamb, True High Priest, True Davidic King, True Temple, True Kinsman-Redeemer."
    }
  },

  // =========================================================================
  // 3. PERIOD OF THE JUDGES (Exact list & dates from Master.bmp)
  // =========================================================================
  judges: [
    { num: 1, name: "Othniel", dates: "1381–1341 BC", oppressor: "Mesopotamians", scripture: "Judg 3:7–11", notes: "Caleb's nephew; first judge; the Spirit of the LORD came upon him and the land had rest 40 years." },
    { num: 2, name: "Ehud", dates: "1323–1243 BC", oppressor: "Moabites", scripture: "Judg 3:12–30", notes: "Left-handed deliverer from Benjamin who defeated King Eglon of Moab; 80 years of rest." },
    { num: 3, name: "Shamgar", dates: "1260 BC", oppressor: "Philistines", scripture: "Judg 3:31", notes: "Struck down 600 Philistines with an ox goad and delivered Israel." },
    { num: 4, name: "Deborah", dates: "1223–1183 BC", oppressor: "Canaanites (Sisera)", scripture: "Judg 4–5", notes: "Prophetess and judge who rallied Barak to defeat Sisera's iron chariots; sang the Song of Deborah." },
    { num: 5, name: "Barak", dates: "1223–1183 BC", oppressor: "Canaanites (Sisera)", scripture: "Judg 4–5", notes: "Military commander alongside Deborah (listed in Heb 11:32 hall of faith)." },
    { num: 6, name: "Gideon", dates: "1176–1136 BC", oppressor: "Midianites", scripture: "Judg 6–8", notes: "Tested God with the fleece; defeated vast Midianite army with just 300 men holding trumpets and torches." },
    { num: 7, name: "Abimelech", dates: "1136–1133 BC", oppressor: "Internal (Usurper)", scripture: "Judg 9", notes: "Gideon's son who murdered his 70 brothers to seize kingship at Shechem; illustrates Judges' moral decline." },
    { num: 8, name: "Tola", dates: "1133–1110 BC", oppressor: "—", scripture: "Judg 10:1–2", notes: "Minor judge from Issachar who judged Israel 23 years." },
    { num: 9, name: "Jair", dates: "1133–1110 BC", oppressor: "—", scripture: "Judg 10:3–5", notes: "Minor judge from Gilead who judged Israel 22 years." },
    { num: 10, name: "Jephthah", dates: "1102–1096 BC", oppressor: "Ammonites", scripture: "Judg 11–12", notes: "Outcast warrior from Gilead who delivered Israel from Ammon, marred by a tragic rash vow." },
    { num: 11, name: "Ibzan", dates: "1096–1071 BC", oppressor: "—", scripture: "Judg 12:8–10", notes: "Minor judge from Bethlehem who judged Israel 7 years." },
    { num: 12, name: "Elon", dates: "1096–1071 BC", oppressor: "—", scripture: "Judg 12:11–12", notes: "Minor judge from Zebulun who judged Israel 10 years." },
    { num: 13, name: "Abdon", dates: "1096–1071 BC", oppressor: "—", scripture: "Judg 12:13–15", notes: "Minor judge from Ephraim who judged Israel 8 years." },
    { num: 14, name: "Samson", dates: "1090–1070 BC", oppressor: "Philistines", scripture: "Judg 13–16", notes: "Nazirite of supernatural strength; fell through compromise with Delilah, yet defeated more Philistines in his death than in his life." },
    { num: 15, name: "Eli", dates: "1110–1070 BC", oppressor: "Philistines", scripture: "1 Sam 1–4", notes: "High Priest and judge at Shiloh who raised young Samuel; died when the Ark was captured." },
    { num: 16, name: "Samuel", dates: "1071–1050 BC", oppressor: "Philistines", scripture: "1 Sam 1–25", notes: "Born to Hannah; prophet, last judge, and spiritual leader who anointed both Saul and David." }
  ],

  // =========================================================================
  // 4. ALL 19 KINGS OF ISRAEL (NORTH — ALL EVIL, exact dates from Master.bmp)
  // =========================================================================
  kingsIsrael: [
    { num: 1, name: "Jeroboam I", dates: "931–910 BC", status: "bad", scripture: "1 Kings 12–14", notes: "First king of the 10 Northern Tribes. Set up two golden calves at Bethel and Dan ('the sin of Jeroboam who made Israel to sin')." },
    { num: 2, name: "Nadab", dates: "910–909 BC", status: "bad", scripture: "1 Kings 15:25–31", notes: "Son of Jeroboam; walked in his father's sin; assassinated by Baasha." },
    { num: 3, name: "Baasha", dates: "909–886 BC", status: "bad", scripture: "1 Kings 15:33–16:7", notes: "Wiped out Jeroboam's house yet continued Jeroboam's calf-worship." },
    { num: 4, name: "Elah", dates: "886–885 BC", status: "bad", scripture: "1 Kings 16:8–14", notes: "Assassinated while drunk by his chariot commander Zimri." },
    { num: 5, name: "Zimri", dates: "885 BC", status: "bad", scripture: "1 Kings 16:15–20", notes: "Reigned only 7 days before burning the palace down on himself when Omri besieged Tirzah." },
    { num: 6, name: "Omri", dates: "885–874 BC", status: "bad", scripture: "1 Kings 16:21–28", notes: "Built Samaria as the permanent capital of the Northern Kingdom; did worse than all before him." },
    { num: 7, name: "Ahab", dates: "874–853 BC", status: "bad", scripture: "1 Kings 16:29–22:40", notes: "Married Jezebel, institutionalized Baal worship; confronted by Prophet Elijah on Mount Carmel." },
    { num: 8, name: "Ahaziah", dates: "853–852 BC", status: "bad", scripture: "1 Kings 22:51–2 Kings 1", notes: "Son of Ahab & Jezebel; sought Baal-Zebub instead of God after a fall; rebuked by Elijah." },
    { num: 9, name: "Jehoram (Joram)", dates: "852–841 BC", status: "bad", scripture: "2 Kings 3–9", notes: "Son of Ahab; witnessed Elisha's ministry; killed by Jehu." },
    { num: 10, name: "Jehu", dates: "841–814 BC", status: "bad", scripture: "2 Kings 9–10", notes: "Anointed to destroy Ahab's house and Baal worship, yet kept Jeroboam's golden calves." },
    { num: 11, name: "Jehoahaz", dates: "814–798 BC", status: "bad", scripture: "2 Kings 13:1–9", notes: "Oppressed by Syria; continued in Jeroboam's sins." },
    { num: 12, name: "Jehoash (Joash)", dates: "798–782 BC", status: "bad", scripture: "2 Kings 13:10–14:16", notes: "Visited dying prophet Elisha; won 3 victories over Syria but remained idolatrous." },
    { num: 13, name: "Jeroboam II", dates: "782–753 BC", status: "bad", scripture: "2 Kings 14:23–29", notes: "Peak of Northern material prosperity, yet deep spiritual rot — confronted by Amos, Hosea, and Jonah." },
    { num: 14, name: "Zechariah", dates: "753–752 BC", status: "bad", scripture: "2 Kings 15:8–12", notes: "Reigned 6 months; last of Jehu's dynasty; assassinated by Shallum." },
    { num: 15, name: "Shallum", dates: "752 BC", status: "bad", scripture: "2 Kings 15:13–15", notes: "Reigned 1 month; assassinated by Menahem." },
    { num: 16, name: "Menahem", dates: "752–742 BC", status: "bad", scripture: "2 Kings 15:16–22", notes: "Brutal ruler who paid heavy tribute to Assyria (Pul/Tiglath-Pileser)." },
    { num: 17, name: "Pekahiah", dates: "742–741 BC", status: "bad", scripture: "2 Kings 15:23–26", notes: "Reigned 2 years; assassinated by his captain Pekah." },
    { num: 18, name: "Pekah", dates: "741–732 BC", status: "bad", scripture: "2 Kings 15:27–31", notes: "Allied with Syria against Judah; Assyria began deporting northern tribes during his reign." },
    { num: 19, name: "Hoshea", dates: "732–722 BC", status: "bad", scripture: "2 Kings 17", notes: "Final king of Israel! Rebelled against Assyria; Samaria fell in 722 BC and the 10 tribes went into Assyrian Captivity." }
  ],

  // =========================================================================
  // 5. ALL 19 KINGS + QUEEN ATHALIAH OF JUDAH (SOUTH — exact dates from Master.bmp)
  // =========================================================================
  kingsJudah: [
    { num: 1, name: "Rehoboam", dates: "931–913 BC", status: "bad", scripture: "1 Kings 12–14", notes: "Solomon's son; rejected elders' counsel and triggered the 930 BC split of the kingdom." },
    { num: 2, name: "Abijah", dates: "913–911 BC", status: "bad", scripture: "1 Kings 15:1–8; 2 Chr 13", notes: "Reigned 3 years; walked in Rehoboam's sins, though God preserved David's lamp in Jerusalem." },
    { num: 3, name: "Asa", dates: "911–870 BC", status: "good", tier: "almost", scripture: "1 Kings 15:9–24; 2 Chr 14–16", notes: "GOOD ('Almost Obedient' Course Study): Removed idols and did right — 'BUT the high places were not removed' (1 Kings 15:14) and later relied on Syria instead of God." },
    { num: 4, name: "Jehoshaphat", dates: "873–848 BC", status: "good", tier: "almost", scripture: "1 Kings 22; 2 Chr 17–20", notes: "GOOD ('Almost Obedient' Course Study): Walked in God's ways and taught the Law — 'NEVERTHELESS the high places were not taken away' (1 Kings 22:43) and allied with wicked Ahab." },
    { num: 5, name: "Jehoram", dates: "848–841 BC", status: "bad", scripture: "2 Kings 8:16–24", notes: "Married Ahab's daughter Athaliah; murdered his brothers and brought Baal worship to Judah." },
    { num: 6, name: "Ahaziah", dates: "841 BC", status: "bad", scripture: "2 Kings 8:25–9:29", notes: "Reigned 1 year; influenced by his wicked mother Athaliah; killed by Jehu." },
    { num: "*", name: "Athaliah", dates: "841–835 BC", status: "usurper", scripture: "2 Kings 11", notes: "USURPER QUEEN (daughter of Ahab & Jezebel): Tried to wipe out the entire Davidic Seed Line! Only baby Joash was hidden in the Temple for 6 years." },
    { num: 7, name: "Joash", dates: "835–796 BC", status: "good", scripture: "2 Kings 12; 2 Chr 24", notes: "GOOD (while priest Jehoiada lived): Crowned at age 7, repaired the Temple, though he sadly turned away after Jehoiada's death." },
    { num: 8, name: "Amaziah", dates: "796–767 BC", status: "good", tier: "almost", scripture: "2 Kings 14; 2 Chr 25", notes: "GOOD ('Almost Obedient' Course Study): Did right, 'YET not like his father David... the high places were not taken away' (2 Kings 14:3–4)." },
    { num: 9, name: "Uzziah (Azariah)", dates: "790–739 BC", status: "good", scripture: "2 Kings 15; 2 Chr 26; Isa 6:1", notes: "GOOD: Prosperous 52-year reign; ended in leprosy after pridefully burning incense in the Temple. Isaiah's throne vision occurred the year Uzziah died." },
    { num: 10, name: "Jotham", dates: "751–736 BC", status: "good", scripture: "2 Kings 15:32–38", notes: "GOOD: Walked uprightly and fortified Jerusalem, though the people still sacrificed on high places." },
    { num: 11, name: "Ahaz", dates: "743–728 BC", status: "bad", scripture: "2 Kings 16; Isa 7", notes: "WICKED: Practiced child sacrifice, closed the Temple, and asked Assyria for help; refused Isaiah's sign (Virgin Birth prophecy, Isa 7:14)." },
    { num: 12, name: "Hezekiah", dates: "728–695 BC", status: "good", tier: "wholehearted", scripture: "2 Kings 18–20; Isa 36–39", notes: "GOOD ('Wholehearted' Course Study!): Removed the high places, trusted the LORD completely; laid Sennacherib's letter on the altar -> 185,000 Assyrians struck down!" },
    { num: 13, name: "Manasseh", dates: "695–642 BC", status: "bad", scripture: "2 Kings 21; 2 Chr 33", notes: "Longest (55 yrs) and most wicked reign; filled Jerusalem with blood and idolatry (though 2 Chr 33 records his late personal repentance in Babylon)." },
    { num: 14, name: "Amon", dates: "642–640 BC", status: "bad", scripture: "2 Kings 21:19–26", notes: "Walked in all of Manasseh's idolatry; assassinated after 2 years." },
    { num: 15, name: "Josiah", dates: "640–609 BC", status: "good", tier: "wholehearted", scripture: "2 Kings 22–23; 2 Chr 34–35", notes: "GOOD ('Wholehearted' Course Study!): Crowned at age 8; rediscovered the Book of the Law, led Judah's greatest Passover & revival — 'Before him there was no king like him who turned to the LORD with all his heart, soul, and might' (2 Kings 23:25)." },
    { num: 16, name: "Jehoahaz", dates: "609 BC", status: "bad", scripture: "2 Kings 23:31–34", notes: "Reigned 3 months; deposed and taken to Egypt by Pharaoh Necho." },
    { num: 17, name: "Jehoiakim", dates: "609–597 BC", status: "bad", scripture: "2 Kings 23:36–24:7; Jer 36", notes: "Burned Jeremiah's scroll; 1st Babylonian Deportation (606/605 BC) occurred during his reign (Daniel taken)." },
    { num: 18, name: "Jehoiachin", dates: "597 BC", status: "bad", scripture: "2 Kings 24:8–17", notes: "Reigned 3 months; surrendered to Nebuchadnezzar in the 2nd Babylonian Deportation (597 BC, Ezekiel taken)." },
    { num: 19, name: "Zedekiah", dates: "597–586 BC", status: "bad", scripture: "2 Kings 24:18–25:7", notes: "Final king of Judah! Installed as Nebuchadnezzar's vassal, rebelled against Jeremiah's warning -> 3rd Deportation (586 BC): Jerusalem & Temple destroyed." }
  ],

  // =========================================================================
  // 6. PROPHETS DIRECTORY (Organized per OT 5 Slides 2–5, 12–13 + Master.bmp)
  // =========================================================================
  prophets: [
    // Oral (Non-Writing)
    { id: "elijah", name: "Elijah", group: "Oral (Non-Writing)", audience: "Northern Kingdom (Israel)", dates: "~860 BC", track: "north",
      summary: "Mighty miracle-working prophet confronting Ahab, Jezebel, and Baal worship on Mt. Carmel without leaving a written book; taken up in a whirlwind.", keyVerse: "1 Kings 18:21" },
    { id: "elisha", name: "Elisha", group: "Oral (Non-Writing)", audience: "Northern Kingdom (Israel)", dates: "~860–800 BC", track: "north",
      summary: "Elijah's successor with a double portion of his spirit; performed miracles of healing (Naaman) and provision across the Northern Kingdom.", keyVerse: "2 Kings 2:9" },
    // Major Prophets
    { id: "isaiah", name: "Isaiah", group: "Major Prophet", audience: "Southern Kingdom (Judah)", dates: "740–690 BC", track: "south",
      summary: "Ministered alongside King Hezekiah during the Assyrian threat; foretold Christ's birth/passion and named Cyrus 150 years in advance.", keyVerse: "Isa 6:1; Isa 44:28" },
    { id: "jeremiah", name: "Jeremiah", group: "Major Prophet", audience: "Southern Kingdom (Judah)", dates: "626–586 BC", track: "south",
      summary: "The 'Weeping Prophet' who warned of Babylon, used symbolic acts (yoke, potter), lived through 586 BC, and wrote Lamentations.", keyVerse: "Jer 18:1–6; Jer 31:31" },
    { id: "daniel", name: "Daniel", group: "Major Prophet", audience: "Exiles / Royal Courts (Babylon & Persia)", dates: "606–536 BC", track: "exile",
      summary: "Taken in Wave 1 (606/605 BC); prophesied from Babylon's royal court, prayed the ACJPIR prayer (Dan 9), and showed Cyrus Isaiah's scroll.", keyVerse: "Dan 7:13; Dan 9:4–19" },
    { id: "ezekiel", name: "Ezekiel", group: "Major Prophet", audience: "Exiles by River Chebar (Babylon)", dates: "595–571 BC", track: "exile",
      summary: "Taken in Wave 2 (597 BC); prophesied among the exiles of God's glory, a new heart, and the Valley of Dry Bones.", keyVerse: "Ezek 36:26; Ezek 37" },
    // Minor Prophets — Northern Kingdom
    { id: "amos", name: "Amos", group: "Minor Prophet (Pre-Exilic)", audience: "Northern Kingdom (Israel)", dates: "780 BC", track: "north",
      summary: "Shepherd sent north to condemn Israel's social injustice, greed, and hypocritical worship.", keyVerse: "Amos 5:24" },
    { id: "hosea", name: "Hosea", group: "Minor Prophet (Pre-Exilic)", audience: "Northern Kingdom (Israel)", dates: "750–735 BC", track: "north",
      summary: "Married unfaithful Gomer as a living symbolic act of Israel's spiritual adultery and God's enduring love.", keyVerse: "Hos 1–3" },
    // Minor Prophets — Foreign Nations
    { id: "jonah", name: "Jonah", group: "Minor Prophet (Foreign Nations)", audience: "Nineveh (Assyria)", dates: "725 BC", track: "north",
      summary: "Sent to Israel's enemy Nineveh; the city repented! Three days in the fish is Christ's own sign of the Resurrection.", keyVerse: "Jonah 2:9; Matt 12:40" },
    { id: "nahum", name: "Nahum", group: "Minor Prophet (Foreign Nations)", audience: "Nineveh (Assyria)", dates: "630–612 BC", track: "south",
      summary: "Prophesied to Nineveh a century after Jonah, announcing its final fall to Babylon (612 BC).", keyVerse: "Nah 1:7" },
    { id: "obadiah", name: "Obadiah", group: "Minor Prophet (Foreign Nations)", audience: "Edom", dates: "845 BC", track: "south",
      summary: "Condemned Edom (Esau's descendants) for pride and helping Babylon against their brother Judah.", keyVerse: "Obad 1:15" },
    // Minor Prophets — Southern Kingdom
    { id: "joel", name: "Joel", group: "Minor Prophet (Pre-Exilic)", audience: "Southern Kingdom (Judah)", dates: "830 BC", track: "south",
      summary: "Called Judah to heartfelt repentance after a locust plague and foretold the outpouring of the Spirit at Pentecost.", keyVerse: "Joel 2:28" },
    { id: "micah", name: "Micah", group: "Minor Prophet (Pre-Exilic)", audience: "Southern Kingdom (Judah)", dates: "735–700 BC", track: "south",
      summary: "Foretold Bethlehem as the Messiah's birthplace and celebrated God casting sins into the depths of the sea.", keyVerse: "Mic 5:2; Mic 7:19" },
    { id: "zephaniah", name: "Zephaniah", group: "Minor Prophet (Pre-Exilic)", audience: "Southern Kingdom (Judah)", dates: "625 BC", track: "south",
      summary: "Warned of the Day of the Lord during Josiah's reign and promised God's joy over His restored remnant.", keyVerse: "Zeph 3:17" },
    { id: "habakkuk", name: "Habakkuk", group: "Minor Prophet (Pre-Exilic)", audience: "Southern Kingdom (Judah)", dates: "612–606 BC", track: "south",
      summary: "Wrestled with why God used Babylon to judge Judah; received the great truth: 'The just shall live by his faith.'", keyVerse: "Hab 2:4" },
    // Post-Exilic Minor Prophets
    { id: "haggai", name: "Haggai", group: "Minor Prophet (Post-Exilic)", audience: "Returned Remnant (Jerusalem)", dates: "520 BC", track: "return",
      summary: "Urged returned exiles to stop neglecting God's ruined Temple for their own paneled houses.", keyVerse: "Hag 1:4" },
    { id: "zechariah", name: "Zechariah", group: "Minor Prophet (Post-Exilic)", audience: "Returned Remnant (Jerusalem)", dates: "520–516 BC", track: "return",
      summary: "Partner of Haggai; encouraged Temple builders with visions and rich Messianic prophecies.", keyVerse: "Zech 1:16; Zech 9:9" },
    { id: "malachi", name: "Malachi", group: "Minor Prophet (Post-Exilic)", audience: "Returned Remnant (Jerusalem)", dates: "445–430 BC", track: "return",
      summary: "Final voice of the OT (~430 BC); foretold the Messenger (John the Baptist) preparing the way for the Lord.", keyVerse: "Mal 3:1" }
  ],

  // =========================================================================
  // 7. FOUNDATIONS & COVENANTS (OT 1 & OT 2)
  // =========================================================================
  foundations: {
    inspirationMethods: [
      { num: 1, title: "Direct Speech (Audible Revelation)", desc: "God spoke directly to His messengers.", verses: "1 Sam 3:10 ('Samuel, Samuel'); Lev 1:1 (from the tabernacle)" },
      { num: 2, title: "Face to Face (Visual Appearance)", desc: "Intimate personal revelation.", verses: "Ex 33:11 (Moses as a friend); Gen 17:1 (Lord appeared to Abram)" },
      { num: 3, title: "Visions", desc: "Prophetic spiritual sight revealing heavenly realities.", verses: "Dan 10:7; Isa 6:1 (Throne vision); Acts 10:11 (Peter); Book of Revelation" },
      { num: 4, title: "Dreams", desc: "Divine messages revealed during sleep.", verses: "Gen 28:12 (Jacob's ladder); Dan 7:1" },
      { num: 5, title: "Angelic Visits", desc: "Heavenly messengers delivering God's word.", verses: "Luke 1:26 (Archangel Gabriel to Virgin Mary)" },
      { num: 6, title: "Nature, Elements & Animals", desc: "God speaking through creation itself.", verses: "Ex 3:2–6 (Burning Bush); Ex 13:21 (Pillars of Cloud & Fire); Num 22:28–30 (Balaam's donkey)" },
      { num: 7, title: "Inner Spiritual Prompting", desc: "Direct inward guidance of the Holy Spirit.", verses: "Acts 20:22 ('compelled by the Spirit'); Acts 16:6" },
      { num: 8, title: "Symbolic Acts", desc: "Enacted parables embodying God's message.", verses: "Jer 27 (Wooden yoke); Isa 20 (Barefoot 3 yrs); Hos 1–3 (Marriage to Gomer); Jer 18 (Potter & clay); Mark 11 (Fig tree)" }
    ],
    covenantsAbrahamic: [
      { category: "Covenant", old: "Promise of Faith: Father of many nations, Land of Canaan, blessing to all nations in his seed (Gen 12, 17, 22).", newC: "Salvation by Christ, the true 'Seed' of Abraham (Gal 3:16)." },
      { category: "Sacrifice", old: "Animals cut in two; God Himself passed between them sealing the promise (Gen 15:9–10, 17).", newC: "Christ's one perfect sacrifice on the Cross, and the Eucharist (extension of the Cross)." },
      { category: "Priest", old: "Melchizedek, king of Salem & priest of God Most High, blesses Abraham (Gen 14:18–20).", newC: "Christ is the eternal High Priest, mediating directly with God." },
      { category: "Sign", old: "Circumcision as the physical mark of belonging to God's people (Gen 17:9–14).", newC: "Baptism as the spiritual sign of belonging to Christ." },
      { category: "Promise", old: "Land of Canaan, countless descendants, and blessing to all nations.", newC: "Heavenly Jerusalem, adoption as children of God, and eternal blessing to all nations." }
    ],
    covenantsMosaic: [
      { category: "Covenant", old: "Conditional covenant at Sinai: Israel must obey the Law to remain in blessing (Ex 19:5–6).", newC: "Salvation by Christ the Mediator — 'This cup is the new covenant in My blood.'" },
      { category: "Sacrifice", old: "Repeated animal sacrifices for sin and purification (Lev 4–5, 16).", newC: "One perfect sacrifice of Christ on the Cross, 'once for all,' extended in the Eucharist." },
      { category: "Law", old: "Written on tablets of stone; external commandments.", newC: "Written on hearts by the Holy Spirit; fulfilled and deepened in Christ (Matt 5; Heb 8)." },
      { category: "Priest", old: "Aaronic priesthood; many mortal priests offering daily sacrifices (Ex 28–29).", newC: "Christ as eternal High Priest 'after the order of Melchizedek.'" },
      { category: "Sign", old: "Sabbath (Ex 31:13), sacrifices, and Tabernacle rituals.", newC: "Baptism, Eucharist, and the indwelling of the Holy Spirit." },
      { category: "Promise", old: "God's holy nation and earthly covenant blessings.", newC: "Eternal life, forgiveness of sins, and new creation in Christ." }
    ],
    approaches: [
      { num: 1, name: "Literal Approach", color: "#1d4ed8", desc: "Focuses on the plain narrative, historical, cultural, and geographical details — the grand scheme from Creation to Exile and Temple reconstruction." },
      { num: 2, name: "Moral Approach", color: "#047857", desc: "Personal application in our daily lives: following faithful examples, obeying God's commandments, heeding prophetic calls to repentance, and learning worship." },
      { num: 3, name: "Typological Approach", color: "#b45309", desc: "Looking at Old Testament images, events, and persons ('types') that foreshadow New Testament realities in Christ ('antitypes'). 'The New is concealed in the Old; the Old is revealed in the New' (St. Augustine)." }
    ],
    canons: [
      { name: "Hebrew TaNaKh (Masoretic)", count: "24 Books (same content as 39)", order: "Torah (Law) • Nevi'im (Prophets) • Ketuvim (Writings)", notes: "Finalized around 90–100 CE by Jewish rabbis. Acronym from T-N-K. The Masoretic Text is the specific Hebrew textual tradition." },
      { name: "Greek Septuagint (LXX) — Coptic Orthodox", count: "39 + 7 Deuterocanonical = 46 Books", order: "5 Law • 12 History • 5 Poetry/Wisdom • 5 Major • 12 Minor (+7 Deuterocanonical)", notes: "Translated ~250 BC in Alexandria under Ptolemy II Philadelphus by 72 scholars (6 per tribe) for the Greek-speaking diaspora. Quoted by Christ, the NT writers, and Apostolic Fathers — retained as the authoritative OT canon of the Coptic Orthodox Church." },
      { name: "Protestant Old Testament", count: "39 Books", order: "5 Law • 12 History • 5 Poetry • 5 Major • 12 Minor (Septuagint Order!)", notes: "Reads the Hebrew canon (Masoretic Text — excluding the 7 Deuterocanonical books) arranged in the Greek Septuagint order. Memory trick: 39 OT (33+6) & 27 NT (33-6) = 66 (33×2), plus 7 Deuterocanonical." }
    ]
  },

  // =========================================================================
  // 8. COURSE AUDIO, VIDEO & PRESENTATIONS (Streamed via Google Drive!)
  // =========================================================================
  presentations: [
    { session: "OT 1", title: "OT 1 Presentation — Inspiration, Covenants & 3 Approaches", driveId: "1TjM_QVNyje3QItmz74IH6lDPuk0dEB1M", desc: "27 slides covering Divine Inspiration (8 methods), Abrahamic/Mosaic/New Covenants, Map vs Engine, and Genesis 22 Assignment." },
    { session: "OT 2", title: "OT 2 Presentation — Canon (LXX), Patriarchs, Exodus & Leviticus", driveId: "1S0q5jdGPJK1q-dOJRVuGFTw9BOJqsIk4", desc: "33 slides covering TaNaKh vs Septuagint, 39+7 Books, Genesis 1–50, Moses & Passover, and Leviticus (Day of Atonement)." },
    { session: "OT 3", title: "OT 3 Presentation — Numbers, Joshua, Judges, Ruth, Samuel & David", driveId: "1MDdZ8fxW5EluPR07VVQPwhapLkJjRjKL", desc: "36 slides covering 40 Years in the Wilderness, Deuteronomy, Conquest, Judges Cycle, Ruth, Saul, David, Psalms, and 1 Chronicles." },
    { session: "OT 4", title: "OT 4 Presentation — Solomon, Divided Kingdom, Assyria & 70-Year Exile", driveId: "1A2JApfwhJfnR_oAnCzLUn3Q1Toc71Zp_", desc: "28 slides covering Solomon's 4 Phases, 930 BC Split, 19 vs 20 Rulers, Hezekiah & Sennacherib, Land Sabbath, and 3 Deportations." },
    { session: "OT 5", title: "OT 5 Presentation — Prophets, Return Waves, 400 Silent Years & 4 Sects", driveId: "1Zl-YGX69TCSVCZxJNmuDfXQtWJBmDGJT", desc: "18 slides covering Oral/Major/Minor Prophets, Persia & Cyrus, 3 Return Waves, Esther, Malachi, 400 Silent Years, 4 Sects & ACJPIR Prayer." }
  ],

  mediaLessons: [
    { session: "OT 1", type: "audio", title: "Decoding the Bible's Covenant Architecture (Intro & OT 1)", file: "Decoding_the_Bible_s_Covenant_Architecture intro & OT1.m4a", driveId: "1q5D_g7WkYpmhK4Taxa1ZEQUBS8j2vmjt", desc: "Deep-dive audio discussion on Divine Inspiration, Abrahamic/Mosaic/New Covenants, and reading the OT through Christ." },
    { session: "OT 1", type: "video", title: "The Bible: One Story (Intro & OT 1)", file: "The_Bible__One_Story intro & OT1.mp4", driveId: "1ztyE3n7oABpxrwIy2yCkiUAlJSemceUT", desc: "Video overview of the unified story of Scripture from Creation to the New Covenant." },
    { session: "OT 2", type: "audio", title: "From Mount Sinai to Sihon and Og (OT 2)", file: "From mount Sainai to Sihon and Og OT2.m4a", driveId: "1tPCEmjeLIGZIVgTnhzmxYGKtpPN41dDd", desc: "Audio walkthrough of Exodus, Leviticus, Numbers, and Israel's journey through the wilderness." },
    { session: "OT 2", type: "video", title: "Old Testament Guide: Canon, Patriarchs & Torah (OT 2)", file: "Old_Testament_Guide__OT2.mp4", driveId: "1OhhFRlHHHIZ9q-GOEhDYp7rMesCw7u6p", desc: "Video guide covering Septuagint vs TaNaKh, Genesis 1–50, Exodus, and Leviticus." },
    { session: "OT 3", type: "audio", title: "Israel's 500-Year Journey to King David (OT 3)", file: "Israel_s_500-Year_Journey_to_King_David (OT3).m4a", driveId: "1ivawEB_oGuUk07GdYYV6cIM9Ov--jqK6", desc: "Audio exploration from Numbers & Joshua through Judges, Ruth, Samuel, and King David." },
    { session: "OT 3", type: "video", title: "Promise to Kingdom (OT 3)", file: "Promise_to_Kingdom (OT3).mp4", driveId: "11mR2F7S5pdi6-ZLYV7aLe6Gj49uLbuGw", desc: "Video overview tracing the Conquest, Judges Cycle, Ruth, Saul, David, and the Psalms." },
    { session: "OT 4", type: "audio", title: "Solomon's Failure and the 70-Year Debt (OT 4 — Main Podcast)", file: "Solomon_s_Failure_and_the_70_Year_Debt (OT4).m4a", driveId: "1_GbuIKcR7bc34i_Z47ylbKnu8-B6qQlU", desc: "Main OT 4 audio walkthrough covering Solomon's reign, the Divided Kingdom, Assyrian & Babylonian exiles, and the 70-year Land Sabbath debt." },
    { session: "OT 4", type: "video", title: "Kingdom: Golden Age to Exile (OT 4)", file: "Kingdom__Golden_Age_to_Exile (OT4).mp4", driveId: "11UpM4aKSuK4jwOUWGgMHR5bOuEMAPaPJ", desc: "Video overview of Solomon's Golden Age, the 930 BC Division, Northern & Southern Kings, Hezekiah, and Exile." },
    { session: "OT 4", type: "audio", title: "Debate: Land Sabbath or Jeroboam's Sin? (OT 4 Debate)", file: "Land_Sabbath_or_Jeroboam_s_Sin debate (OT4).m4a", driveId: "1as3_CJ0dLzzOxeqj-p4eJnEXrdg2jJWD", desc: "Lively theological debate examining the root causes of the Assyrian and 70-Year Babylonian Exiles." },
    { session: "OT 5", type: "video", title: "Exile and Return (OT 5)", file: "Exile_and_Return OT 5.mp4", driveId: "1UMJlfxxK4t0uXqRprriVOunPJyGhLbJH", desc: "Video walkthrough of the Prophets, Assyria->Babylon->Persia shifts, Cyrus, 3 Return Waves, and the 400 Silent Years." },
    { session: "OT 5", type: "audio", title: "Prophets, Exile, and the Silent Years (OT 5)", file: "Prophets,_Exile,_and_the_Silent_Years OT 5.m4a", driveId: "1atkOiCkSP0mKJDNoR20rNKozPJkSagjv", desc: "Audio overview of Major/Minor Prophets, Esther, Ezra, Nehemiah, Malachi, and the Four Jewish Sects." }
  ],

  // =========================================================================
  // 9. MAPS & VISUAL INFOGRAPHICS GALLERY
  // =========================================================================
  gallery: [
    { title: "Original Master 1: Survey Chart (Tom Elliott)", era: "Overview", file: "Master.bmp", desc: "The original comprehensive Old Testament Survey Chart/Timeline showing the one line -> split -> return." },
    { title: "Master 2: Chronological Relationships of OT Books", era: "Overview", file: "master 2.gif", desc: "Shows the chronological spine of narrative books and which Poetry/Prophecy books overlap in time." },
    { title: "Master 3: Old Testament Structure & Timeline", era: "Overview", file: "master 3.jpg", desc: "Shawn Handran's clean visual mapping of History, Poetry, and Prophecy books, characters, and eras." },
    { title: "The World of the Old Testament", era: "Origins & Patriarchs", file: "Picture1.png", desc: "Full Near East geographical overview from Ur and Haran to Canaan and Egypt." },
    { title: "The Near East During the Time of the Patriarchs", era: "Origins & Patriarchs", file: "03 The Near East During the Time of the Patriarchs.png", desc: "Major powers (Egypt, Hittites, Mari, Assyria, Babylonia, Elam) during Genesis 12–50." },
    { title: "Abram's Journey to the Promised Land", era: "Origins & Patriarchs", file: "canvas.png", desc: "Abram's call from Haran to Shechem and Bethel (Gen 12:6–8)." },
    { title: "Jacob's Journey to Haran", era: "Origins & Patriarchs", file: "Picture2.png", desc: "Jacob fleeing Esau from Beersheba/Bethel to Laban's home in Paddan-Aram." },
    { title: "Joseph Betrayed into Egypt", era: "Origins & Patriarchs", file: "Picture3.png", desc: "From Dothan and Hebron down to Goshen in Egypt (Gen 37)." },
    { title: "Canaan Before the Conquest of Joshua", era: "Exodus & Conquest", file: "Gemini_Generated_Image_uwa6hduwa6hduwa6.png", desc: "Map of Canaanite peoples, Kadesh-Barnea, King's Highway, Edom, Moab, Ammon, Sihon & Og." },
    { title: "Route of Exodus & Conquest (Moab, Ammon, Edom)", era: "Exodus & Conquest", file: "Moab Amon and Edom.png", desc: "Israel's detour around Edom/Moab/Ammon, battles with Sihon & Og, and Joshua's conquest routes." },
    { title: "The Cycle of the Book of Judges", era: "Judges & Ruth", file: "app/assets/judges-cycle.png", desc: "4-stage downward spiral: Sin -> Oppression -> Repentance -> Deliverance -> Peace until the judge dies." },
    { title: "Ruth: Loyalty, Redemption & Royal Lineage", era: "Judges & Ruth", file: "app/assets/ruth-story.jpeg", desc: "Naomi, Ruth, Boaz as Kinsman-Redeemer foreshadowing Christ, and the royal tree to King David." },
    { title: "The United Kingdom (Saul, David, Solomon)", era: "United Kingdom", file: "Gemini_Generated_Image_spfv69spfv69spfv.png", desc: "Territorial expansion from Saul (Gibeah) to David (Jerusalem) to Solomon's economic rule to Tiphsah." },
    { title: "The Wise King's Journey: Solomon's 4 Phases", era: "United Kingdom", file: "app/assets/solomon-journey.png", desc: "Rise, Temple & Proverbs, tragic turn to idolatry, and late-life repentance in Ecclesiastes & Song of Songs." },
    { title: "Northern Kingdom (Israel) vs Southern Kingdom (Judah)", era: "Divided Kingdom", file: "Gemini_Generated_Image_zfotj8zfotj8zfot.png", desc: "930 BC schism: 10 Tribes/Samaria/Jeroboam vs 2 Tribes/Jerusalem/Rehoboam." },
    { title: "The Three Babylonian Deportations", era: "Exile & Return", file: "Gemini_Generated_Image_g5255qg5255qg525.png", desc: "605 BC (Jehoiakim/Daniel), 597 BC (Jehoiachin/Ezekiel), and 586 BC (Zedekiah/Jerusalem destroyed/Jeremiah)." },
    { title: "The Books of TaNaKh (Torah, Nevi'im, Ketuvim)", era: "Overview", file: "app/assets/tanakh-chart.jpeg", desc: "Visual breakdown of the Hebrew TaNaKh structure from OT 2." },
    { title: "Tabernacle & Pillar of Fire at Mt. Sinai", era: "Exodus & Conquest", file: "app/assets/sinai-tabernacle.jpg", desc: "Israel camping around the Tabernacle guided by God's Pillar of Fire (Numbers 1–2)." },
    { title: "12 Spies Sent to Scout Canaan", era: "Exodus & Conquest", file: "app/assets/12-spies.jpeg", desc: "Majority fear report vs. Joshua & Caleb's faith report leading to 40 years in the wilderness." },
    { title: "The Exodus and the Conquest of Canaan (Map)", era: "Exodus & Conquest", file: "app/assets/exodus-conquest-map.jpg", desc: "Full geographical route from Egypt through Sinai, Kadesh-Barnea, Edom/Moab, and into Canaan." },
    { title: "How Sin Hardens the Heart: King David", era: "United Kingdom", file: "app/assets/david-hardened-heart.jpeg", desc: "OT 3 visual reflection on Bathsheba, Uriah, and how sin numbs even a devoted conscience." },
    { title: "The Repentance of King David (Psalm 51)", era: "United Kingdom", file: "app/assets/david-repentance.jpeg", desc: "Nathan's confrontation, David's immediate confession, forgiveness, and lasting consequences." },
    { title: "Kingdoms of Israel and Judah (Map — 1 Kings 12)", era: "Divided Kingdom", file: "app/assets/divided-kingdom-map.jpeg", desc: "Geographical map showing Samaria, Jerusalem, and Jeroboam's golden-calf sanctuaries at Dan & Bethel." },
    { title: "Divided Kingdom: 19 Kings vs. 20 Rulers & Prophets", era: "Divided Kingdom", file: "app/assets/divided-kingdom-prophets.jpeg", desc: "Visual comparison of Israel (100% evil) vs. Judah (8 righteous) and why God raised the Prophets." },
    { title: "Assyrian Deportation & Resettlement Map", era: "Divided Kingdom", file: "app/assets/assyrian-exile-map.jpeg", desc: "722 BC exile of the 10 northern tribes to Assyria/Media and resettlement of foreign peoples in Samaria." },
    { title: "Sennacherib's Threat at Jerusalem's Walls", era: "Divided Kingdom", file: "app/assets/sennacherib-siege.png", desc: "The Rabshakeh intimidating Judah before Hezekiah laid the letter on the altar (2 Kings 18–19)." },
    { title: "The Remnant of the Return: Who Came Back?", era: "Exile & Return", file: "app/assets/remnant-return.jpeg", desc: "Contrasts the assimilated Northern 'Lost Tribes' with the returning Judah, Benjamin, and Levites." },
    { title: "Restoring Jerusalem: Three Leaders, Three Missions", era: "Exile & Return", file: "app/assets/three-return-waves.jpeg", desc: "Wave 1 Zerubbabel (Temple), Wave 2 Ezra (Spiritual Renewal/Law), Wave 3 Nehemiah (Walls)." },
    { title: "Whose House First? (Haggai & Zechariah)", era: "Exile & Return", file: "app/assets/haggai-zechariah.jpeg", desc: "Post-exilic prophetic call to prioritize rebuilding God's Temple over paneled personal houses." },
    { title: "The 400 Silent Years: A Bridge of Empires", era: "400 Silent Years", file: "app/assets/400-silent-years.jpeg", desc: "Persia -> Greece (330 BC) -> Maccabean Revolt -> Rome (63 BC) setting the stage for Christ." },
    { title: "The Four Jewish Sects Emerge", era: "400 Silent Years", file: "app/assets/four-jewish-sects.png", desc: "Pharisees, Sadducees, Essenes, and Zealots formed during the Intertestamental period." },
    { title: "The Deuteronomic Prayer Pattern (ACJPIR)", era: "Exile & Return", file: "app/assets/deuteronomic-prayer.png", desc: "Liturgical prayer template of the Exile applied to Ezra 9, Nehemiah 1, and Daniel 9." }
  ],

  // =========================================================================
  // 10. COURSE ASSIGNMENTS & SELF-CHECK QUIZ
  // =========================================================================
  assignments: [
    {
      title: "OT 1 Assignment: Genesis 22:1–19 — The Binding of Isaac",
      image: "app/assets/isaac-assignment.png",
      readings: "Genesis 22:1–19 (Applying the 3 Approaches from OT 1: Literal, Moral & Typological)",
      prompts: [
        "1. Literal Approach: Read carefully, divide the text into distinct narrative sections with clear headers, and summarize each section in your own words.",
        "2. Moral Approach: Reflect on the ethical and spiritual lessons (faith, obedience, surrender) and how to apply them personally.",
        "3. Typological Approach: Identify symbolic elements foreshadowing Christ (Isaac carrying the wood = Cross, Mount Moriah, the ram substitute, 'third day' resurrection) and note their NT fulfillment."
      ]
    },
    {
      title: "OT 2 Assignment: The Passover Lamb as a Type of Christ",
      image: "app/assets/passover-assignment.png",
      readings: "Exodus 12 + Fr. Tadros Yacoub Malaty's Commentary ('From the earthly Passover to the heavenly Passover')",
      prompts: [
        "Identify the similarities between the Passover Lamb (unblemished male, blood on doorposts forming a cross, no bones broken, eaten in haste) and Jesus Christ.",
        "Reflect on how the Passover transitions from deliverance out of Egypt to eternal deliverance from sin and death."
      ]
    },
    {
      title: "OT 3 Assignment: David as a Type of Christ (Psalm 151)",
      image: "app/assets/david-assignment.png",
      readings: "1 Samuel 17 (David & Goliath) + LXX Psalm 151 with commentary by Fr. Tadros Yacoub Malaty",
      prompts: [
        "Typology: Explain how Psalm 151 presents David (the youngest shepherd defeating the giant with his own sword) as a prophetic type of Christ defeating Satan by death.",
        "Liturgy: Describe how the Coptic Orthodox Church uses Psalm 151 in its liturgical life (Bright Saturday / Apocalypse Night!) and why."
      ]
    },
    {
      title: "OT 4 Assignment: The Good... But Not Perfect Kings",
      image: "app/assets/kings-assignment.png",
      readings: "'Almost Obedient' Kings (Asa: 1 Kgs 15, Jehoshaphat: 1 Kgs 22, Amaziah: 2 Kgs 14) vs. 'Wholehearted' Kings (Hezekiah: 2 Kgs 18, Josiah: 2 Kgs 23)",
      prompts: [
        "Spot the repeated 'But...' / 'Nevertheless...' flaw in Asa, Jehoshaphat, and Amaziah (the high places were not removed!).",
        "Compare them with Hezekiah and Josiah's wholehearted devotion, and reflect: What area is hardest for a servant today to surrender fully?"
      ]
    },
    {
      title: "OT 5 Workshop: The Deuteronomic Prayer Pattern (ACJPIR)",
      image: "app/assets/deuteronomic-prayer.png",
      readings: "Deuteronomy 28–30; Ezra 9:6–15 (Priest); Nehemiah 1:5–11 (Governor); Daniel 9:4–19 (Prophet)",
      prompts: [
        "Trace the 6 elements: [A] Attributes of God, [C] Confession ('We' not 'They'), [J] 'You Are Just', [P] Reminder of Promises, [I] Intercession for God's Name, [R] The Request.",
        "Apply the ACJPIR pattern to your own personal or communal prayer during times of trial."
      ]
    }
  ],

  quiz: [
    { q: "Which Old Testament canon does the Coptic Orthodox Church retain as authoritative?", options: ["Masoretic Text only", "The Greek Septuagint (LXX, 39 + 7 Deuterocanonical)", "Latin Vulgate only", "Samaritan Pentateuch"], answer: 1, exp: "Translated in Alexandria (~250 BC) by 72 scholars, the Septuagint was quoted by Christ, the NT writers, and the Apostolic Fathers." },
    { q: "In the course's 'Map vs. Engine' analogy for the Old and New Covenants, what is the Law?", options: ["A broken map", "A perfect map that shows the destination, while the New Covenant fixes the engine (new heart by the Spirit)", "An obsolete engine", "A temporary roadblock"], answer: 1, exp: "OT 1: The Law is a perfect map and mirror; the problem was our corrupted human nature ('broken engine'), which Christ fixes by giving us the Holy Spirit." },
    { q: "How long was the walking distance from Mt. Sinai to Kadesh-Barnea before Israel's unbelief turned it into 40 years?", options: ["3 days", "11 days", "40 days", "6 months"], answer: 1, exp: "OT 3 (Numbers): Only 11 days! One year of wandering was assigned for each of the 40 days the spies scouted Canaan." },
    { q: "Why were Israel forbidden to attack Edom, Moab, and Ammon on their way to Canaan?", options: ["They were too strong", "They were relatives (descendants of Esau and Lot)", "They had signed a peace treaty", "They worshipped at the Tabernacle"], answer: 1, exp: "OT 2 & OT 3: Edom came from Esau, and Moab & Ammon came from Lot — so Israel detoured around them and fought Amorite kings Sihon and Og instead." },
    { q: "How many of the 19 kings of the Northern Kingdom (Israel) were judged as good?", options: ["8", "3", "1 (Jehu)", "0 — all 19 were judged evil"], answer: 3, exp: "Master.bmp & OT 4: Every single king of Israel followed 'the sin of Jeroboam' (golden calves at Dan and Bethel)." },
    { q: "Why did the Babylonian Exile last specifically 70 years?", options: ["Nebuchadnezzar's lifespan", "To fulfill 70 missed Land Sabbaths across 490 years (Lev 25)", "70 elders rebelled", "70 miles to Babylon"], answer: 1, exp: "OT 4: Israel ignored the 7th-year Land Sabbath for 490 years (490 ÷ 7 = 70), so the land rested involuntarily while they were in Babylon." },
    { q: "Which two post-exilic prophets stirred the returned exiles to stop building paneled houses and finish the Temple?", options: ["Elijah & Elisha", "Haggai & Zechariah", "Amos & Hosea", "Jonah & Nahum"], answer: 1, exp: "OT 5: Haggai (520 BC) and Zechariah (520–516 BC) encouraged Zerubbabel and the remnant to finish the Second Temple in 516 BC." },
    { q: "What do the letters ACJPIR stand for in the Deuteronomic Prayer Pattern?", options: ["Adoration, Creed, Justice, Praise, Incense, Rest", "Attributes, Confession, 'You Are Just', Promises, Intercession, Request", "Altar, Covenant, Judah, Prophets, Israel, Return", "Atonement, Circumcision, Jubilee, Passover, Incarnation, Redemption"], answer: 1, exp: "OT 5: Used by Daniel (Ch. 9), Ezra (Ch. 9), and Nehemiah (Ch. 1) following Deuteronomy 28–30." }
  ]
};
