/* ==========================================================================
   Proficiency (HK) Limited — theme + language runtime
   - Light / dark theme: persisted in localStorage("pf-theme"), defaulting to
     light; the inline head script sets <html data-theme> before first paint,
     this file wires up every [data-theme-toggle] button.
   - Languages: English (source), Traditional Chinese (zh-HK), Simplified
     Chinese (zh-CN). Static English text in the HTML is the dictionary key;
     translated nodes/attributes remember their English original so switching
     back to English restores the page exactly. Main.js calls PFI18N.t() for
     dynamic strings and registers onChange callbacks to re-render live UI.
   - Legal.html and terms.html keep body copy in English (main[data-i18n-skip]);
     their shared header/footer still translate and a small notice explains it.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var LANG_KEY = "pf-lang";
  var THEME_KEY = "pf-theme";
  var LANGS = ["en", "zh-HK", "zh-CN"];
  var LANG_INFO = {
    en: { code: "EN", htmlLang: "en-HK", name: "English" },
    "zh-HK": { code: "繁中", htmlLang: "zh-HK", name: "繁體中文" },
    "zh-CN": { code: "简中", htmlLang: "zh-CN", name: "简体中文" }
  };

  /* ---------- Dictionaries (English source text -> translation) ---------- */
  var DICT = {
  "zh-HK": {
    "Skip to main content": "跳至主要內容",
    "Proficiency (HK) Limited — home": "Proficiency (HK) Limited — 主頁",
    "Primary": "主導覽",
    "Home": "主頁",
    "About": "關於我們",
    "Services": "服務",
    "Open services menu": "開啟服務選單",
    "Metal scaffolding": "金屬棚架",
    "Crane sales & rental": "起重機銷售及租賃",
    "AI construction equipment": "AI 建築設備",
    "Site consultations": "地盤諮詢",
    "Custom works": "訂製工程",
    "Cranes on sale": "天秤發售",
    "Projects": "項目",
    "Contact": "聯絡我們",
    "Request a quote": "索取報價",
    "Open menu": "開啟選單",
    "Mobile": "手機導覽",
    "Office": "辦公室",
    "Email": "電郵",
    "Request a quotation": "索取報價",
    "Sole Hong Kong agent: SCAFOM-RUX · Wolffkran": "香港獨家代理：SCAFOM-RUX · Wolffkran",
    "Metal scaffolding — sale and rental": "金屬棚架 — 銷售及租賃",
    "Workers assembling a tall steel scaffold tower on a construction site against a clear blue sky": "工人在晴朗藍天下於建築工地搭建高聳的鋼製棚架塔",
    "Dense steel scaffolding grid covering a building facade under renovation": "翻新中的大廈外牆滿佈密集的鋼製棚架網格",
    "Tower crane dealer — Wolffkran, only agent in Hong Kong": "天秤經銷商 — Wolffkran，香港唯一代理",
    "Two red tower cranes rising above a building under construction against a deep blue sky": "晴空下，兩座紅色天秤矗立於興建中的大樓之上",
    "Luffing-jib tower crane reaching across a pale blue sky with clouds": "動臂式天秤伸向帶有白雲的淡藍天空",
    "Professional": "專業",
    "Metal": "金屬",
    "Scaffolding": "棚架",
    "Sale & Rental and": "銷售及租賃，以及",
    "Tower Crane": "天秤",
    "Dealer": "經銷商",
    "View project details: MTR 1635 NOL Ancillary Works": "查看項目詳情：港鐵 1635 北環綫附屬工程",
    "View project details: Tower Façade Maintenance Scaffold": "查看項目詳情：高層外牆保養棚架",
    "View project details: Twin Tower Crane Package": "查看項目詳情：雙天秤工程配套",
    "View project details: Luffing-Jib Crane for Tight Sites": "查看項目詳情：窄場地動臂式天秤",
    "Structural crews erecting a steel access scaffold around a reinforced-concrete building": "工人在鋼筋混凝土建築物四周搭建鋼製通道棚架",
    "High-rise tower wrapped in green safety-netted scaffolding under a dramatic sky": "戲劇性天空下，高層大樓外牆包覆綠色安全網棚架",
    "Two red flat-top tower cranes rising above a high-rise concrete frame": "兩座紅色平頂天秤矗立於高層混凝土框架之上",
    "Orange luffing-jib tower crane rising against a pale blue sky": "橙色動臂式天秤在淡藍天空下高高聳立",
    "Hero projects": "首頁項目",
    "Close project details": "關閉項目詳情",
    "Close": "關閉",
    "Project details": "項目詳情",
    "Project time": "項目工期",
    "Client": "客戶",
    "Service type": "服務類型",
    "Location": "地點",
    "Sector": "行業範疇",
    "Representative project profile": "代表性項目簡介",
    "Project profile": "項目簡介",
    "Next project: {name}": "下一個項目：{name}",
    "MTR 1635 NOL Ancillary Works": "港鐵 1635 北環綫附屬工程",
    "Metal scaffolding · Northern Link": "金屬棚架 · 北環綫",
    "Provision of metal scaffolding, erection and dismantling labour, and Certificate Form 5 inspections for MTR Contract 1635 NOL Ancillary Works, delivered for China Road and Bridge Corporation.": "為港鐵 1635 北環綫附屬工程提供金屬棚架、搭拆勞工及表格五（Certificate Form 5）檢查服務，客戶為中國路橋。",
    "China Road and Bridge Corporation": "中國路橋",
    "Northern Link, Hong Kong": "香港北環綫",
    "Kowloon, Hong Kong": "香港九龍",
    "Hong Kong": "香港",
    "Rail infrastructure": "鐵路基建",
    "Provision of metal scaffolding.": "提供金屬棚架。",
    "Provision of labour for erection and dismantling.": "提供棚架搭設及拆卸勞工。",
    "Provision of inspections — Certificate Form 5.": "提供檢查服務 — 表格五（Certificate Form 5）。",
    "Tower Façade Maintenance Scaffold": "高層外牆保養棚架",
    "Metal scaffolding · Hong Kong Island": "金屬棚架 · 港島",
    "Two full-height scaffold runs, wrapped in green safety netting, gave maintenance teams clean access to a residential tower façade while the building stayed occupied.": "兩組全高棚架包覆綠色安全網，在住戶照常生活的同時，為保養團隊提供暢順的住宅大樓外牆通道。",
    "12–14 weeks": "12–14 週",
    "Metal scaffolding — rental & access": "金屬棚架 — 租賃及通道搭建",
    "Hong Kong Island": "香港島",
    "Residential tower maintenance": "住宅大樓保養",
    "Twin independent scaffold runs with protected access decks and debris netting up the full façade.": "兩組獨立棚架沿整幅外牆而建，設有受保護通道層及防墮物安全網。",
    "Temporary ties and protective fans kept residents, pedestrians and the podium entrance clear.": "臨時拉結及防護棚讓住戶、行人及平台入口保持暢通安全。",
    "Regular inspections and phased dismantling kept the maintenance programme on track.": "定期檢查及分階段拆卸，確保保養工程按計劃推進。",
    "Twin Tower Crane Package": "雙天秤工程配套",
    "Tower cranes · Kowloon": "天秤 · 九龍",
    "Two flat-top tower cranes climbed with a high-rise concrete frame, zoned to share every lift from substructure to roof.": "兩座平頂天秤隨高層混凝土框架逐層爬升，分區協作，由地庫至天台分擔每一吊次的吊運工作。",
    "18 months": "18 個月",
    "Tower crane sales & rental": "天秤銷售及租賃",
    "Residential high-rise": "高層住宅",
    "Two flat-top cranes chosen for their short counter-jib radius and overlap-free working zones.": "兩座平頂天秤採用短平衡臂設計，工作範圍互不重疊。",
    "Erection, climbing and final dismantling planned around the concrete frame programme.": "安裝、爬升及最終拆卸均配合混凝土框架工期編排。",
    "Lift planning and operator support from mobilisation through to top-out.": "由進場到封頂，全程提供吊運規劃及操作支援。",
    "Luffing-Jib Crane for Tight Sites": "窄場地動臂式天秤",
    "Tower cranes · Hong Kong": "天秤 · 香港",
    "A luffing-jib tower crane gave a restricted urban site the reach and clearance to lift heavy loads above its neighbours.": "動臂式天秤為空間受限的市區工地提供足夠幅度與淨空，讓重型吊運在鄰近大樓之間安全進行。",
    "12–14 months": "12–14 個月",
    "Tower crane rental — luffing-jib": "天秤租賃 — 動臂式",
    "Urban high-rise construction": "市區高層建築",
    "Luffing-jib geometry kept the working radius inside the hoarding and clear of adjacent towers.": "動臂式設計讓工作幅度收於圍板之內，並與鄰近大樓保持安全淨空。",
    "Erected by our crane team and climbed with the core as each floor was completed.": "由我們的起重機團隊安裝，並隨核心筒逐層爬升。",
    "Rental package covered inspection, maintenance and responsive spare-parts support.": "租賃配套涵蓋檢查、保養及迅速回應的零件支援。",
    "Clients": "客戶",
    "Trusted by Hong Kong's construction leaders": "香港建造業翹楚信賴之選",
    "Client logos": "客戶標誌",
    "What we do": "服務內容",
    "Our Services": "服務範圍",
    "From the first drawing to the final dismantle — scaffolding, cranes, site safety technology and consultancy, supplied and supported by one team.": "由首張圖紙到拆卸交場，棚架、起重機、工地安全科技及顧問服務，全程由同一團隊供應與跟進。",
    "Custom hanging access platform suspended beneath a walkway": "懸吊於通道下方的訂製吊掛工作平台",
    "Metal scaffolding works": "金屬棚架工程",
    "Sale, rental and design of SCAFOM-RUX metal falsework, formwork, access platforms and noise-barrier scaffolding.": "SCAFOM-RUX 金屬支撐架、模板、工作平台及隔音屏障棚架的銷售、租賃及設計。",
    "View service": "服務詳情",
    "Red Kroll tower cranes at the City of Dreams construction site": "新濠天地工地上的紅色 Kroll 天秤",
    "Tower, crawler, mobile and gantry cranes from Wolffkran and Liebherr — matched to your site and programme.": "Wolffkran 及 Liebherr 的天秤、履帶式、移動式及龍門起重機 — 按您的工地需要及工期配搭。",
    "AI crane hook monitoring device with camera detail views": "配備鏡頭細節畫面的 AI 起重機吊鈎監測裝置",
    "4S-ready safety and green-energy equipment for sale or rental, from tower-crane monitors to pedestrian detection.": "符合 4S 要求的安全與綠色能源設備，可供購買或租用，涵蓋天秤監測系統至行人偵測裝置。",
    "Site team in orange high-visibility vests and hard hats in a safety briefing": "地盤團隊身穿橙色反光背心及安全帽進行安全簡報",
    "Reports and practical advice on crane and scaffolding planning, erection, dismantling and positioning.": "就起重機及棚架的規劃、搭建、拆卸及定位，提供專業報告與實用建議。",
    "Access scaffolding erected around the white tubular steel trusses at Kai Tak Sports Park": "啟德體育園白色管狀鋼桁架四周搭建的通道棚架",
    "Steel structure manufacturing and bespoke construction requests, handled through one direct line to our team.": "鋼結構製造及訂製建築工程，由專人直接跟進。",
    "See all services in detail": "查看全部服務詳情",
    "Selected work": "精選項目",
    "Featured Projects": "焦點項目",
    "Two landmark builds that show the range — a world-class sports venue in Kowloon and an integrated resort in Cotai.": "兩個地標項目，展現我們的服務實力 — 九龍的世界級體育場館與路氹的綜合度假村。",
    "Aerial view of Kai Tak Sports Park under construction, with the stadium bowl, tower cranes and Kowloon skyline behind": "興建中的啟德體育園鳥瞰圖，可見體育館碗形結構、天秤及背後的九龍天際線",
    "Kai Tak, Kowloon · Hong Kong": "香港九龍啟德",
    "Kai Tak Sports Park": "啟德體育園",
    "Close to 200 tonnes of Proficiency scaffolding supported the construction and maintenance of Hong Kong's newest world-class venue — from the initial build through to internal renovations.": "近 200 噸 Proficiency 棚架，支援香港最新世界級場館由興建到內部翻新的建造與保養工程。",
    "What we provided": "我們提供的服務",
    "Access platforms designed for the jacking tower": "為頂升塔度身設計的工作平台",
    "Custom hanging platforms for materials under the walkway": "通道下方運送物料的訂製吊掛平台",
    "Access platforms for the portal gantry": "龍門架工作平台",
    "Access platforms for the assembly of the roof trusses": "屋頂桁架組裝用工作平台",
    "Red Kroll tower cranes on the City of Dreams construction site in Macau": "澳門新濠天地工地上的紅色 Kroll 天秤",
    "Cotai, Macau · Integrated resort": "澳門路氹 · 綜合度假村",
    "City of Dreams, Macau": "澳門新濠天地",
    "The City of Dreams integrated resort was built with Kroll tower cranes supplied by Proficiency — part of our overseas crane work across Macau and Europe.": "新濠天地綜合度假村以 Proficiency 供應的 Kroll 天秤建成 — 這是我們在澳門及歐洲海外起重機工程的一部分。",
    "Kroll tower cranes for the construction of the integrated resort": "用於興建綜合度假村的 Kroll 天秤",
    "Crane supply supporting the Cotai build programme": "支援路氹建設計劃的起重機供應",
    "View the full project gallery": "查看完整項目圖庫",
    "Our agencies": "代理品牌",
    "Our Partners": "合作夥伴",
    "Exclusive agencies for two partners whose equipment sets the standard in scaffolding and lifting.": "我們獨家代理兩個合作品牌，其設備為棚架與吊重行業樹立標準。",
    "Only Hong Kong agent": "香港唯一代理",
    "Tower cranes": "天秤",
    "German-Swiss tower crane manufacturer. As the only agent in Hong Kong for Wolffkran, we sell and rent flat-top, A-top and luffing jib cranes — matched to your site, loads and programme.": "德瑞合資天秤製造商。作為 Wolffkran 在香港的唯一代理，我們銷售及出租平頂式、A 型塔頂及動臂式天秤 — 按您的工地、吊重需要及工期配搭合適型號。",
    "German-Swiss tower crane manufacturer. Flat-top, A-top and luffing jib cranes for sale and rental, matched to your site, loads and programme.": "德瑞合資天秤製造商。提供平頂式、A 型塔頂及動臂式天秤的銷售與租賃，按您的工地、吊重需要及工期配搭合適型號。",
    "Explore crane sales & rental": "了解起重機銷售及租賃",
    "Sole Hong Kong agent": "香港獨家代理",
    "Metal scaffolding systems": "金屬棚架系統",
    "German manufacturer of modular metal scaffolding. As sole Hong Kong agent we supply, rent and design with the full SCAFOM-RUX range — from falsework and formwork to access platforms, noise barriers and propping.": "德國模組化金屬棚架製造商。作為香港獨家代理，我們供應、出租及設計全線 SCAFOM-RUX 產品 — 由支撐架、模板到工作平台、隔音屏障及支撐工程，一應俱全。",
    "German metal scaffolding manufacturer. Falsework, formwork, access platforms, noise barriers and propping — supplied, rented and designed for your site.": "德國金屬棚架製造商。支撐架、模板、工作平台、隔音屏障及支撐工程 — 為您的工地供應、出租及設計。",
    "Explore metal scaffolding": "了解金屬棚架",
    "1 day": "1 天",
    "Red and white Wolffkran tower crane beside a high-rise building under construction at The Parisian Macao": "澳門巴黎人興建中的高層建築旁，紅白相間的 Wolffkran 天秤",
    "Track record": "項目實績",
    "Other project references": "其他項目參考",
    "Hong Kong–Zhuhai–Macao Bridge": "港珠澳大橋",
    "Cross-boundary infrastructure": "跨境基建",
    "Sports venue · Scaffolding & access platforms": "體育場館 · 棚架及通道平台",
    "Central Kowloon Bypass": "中九龍繞道",
    "City of Dreams": "新濠天地",
    "TMCLK North Venture Shaft": "TMCLK North Venture Shaft",
    "Tsing Yi Data Centre": "青衣數據中心",
    "Infrastructure · Gantry crane works": "基建 · 龍門起重機工程",
    "Integrated resort · Kroll cranes": "綜合度假村 · Kroll 天秤",
    "The Parisian Macao": "澳門巴黎人",
    "Integrated resort · Wolffkran cranes": "綜合度假村 · Wolffkran 天秤",
    "MTR Tung Chung East Noise Barriers": "港鐵東涌東噪音屏障",
    "Rail · Noise-barrier scaffolding": "鐵路 · 隔音屏障棚架",
    "We aim to provide the best construction support, tailor-fitted to your enquiries — whilst keeping costs in control.": "我們致力為每位客戶度身訂造最合適的建築支援，同時嚴控成本。",
    "Have a site, a drawing or a deadline?": "有地盤、圖紙或交期？",
    "Send us what you have. You will have a full quotation and method statement within 24 hours.": "把現有資料交給我們，24 小時內即可收到完整報價及施工方法說明書。",
    "WhatsApp us": "透過 WhatsApp 聯絡我們",
    "Scaffolding, cranes and site safety technology for Hong Kong's construction industry since 2004.": "自 2004 年起，為香港建造業提供棚架、起重機及工地安全科技。",
    "Proficiency on LinkedIn": "Proficiency 的 LinkedIn 專頁",
    "Proficiency on Facebook": "Proficiency 的 Facebook 專頁",
    "Company": "公司",
    "About us": "關於我們",
    "Past projects": "過往項目",
    "Contact us": "聯絡我們",
    "Unit B, 17/F, Seabright Plaza,": "Seabright Plaza 17 樓 B 室，",
    "9–23 Shell Street, Causeway Bay,": "銅鑼灣蜆殼街 9–23 號，",
    "Hong Kong Island, Hong Kong": "香港島，香港",
    "Proficiency (HK) Ltd. All rights reserved.": "Proficiency (HK) Ltd. 版權所有。",
    "Legal declaration": "法律聲明",
    "Terms & conditions": "條款及細則",
    "Replay the intro animation": "重播開場動畫",
    "Breadcrumb": "路徑",
    "Two decades of scaffolding and cranes in Hong Kong.": "在香港深耕棚架及起重機二十年。",
    "Proficiency (HK) Limited was established in 2004. Since then we have provided scaffolding and crane services across Hong Kong — and, as the market has changed, added AI construction equipment and site safety consultancy.": "Proficiency (HK) Limited 成立於 2004 年。此後，我們一直在香港提供棚架及起重機服務 — 隨著市場變化，更增設 AI 建築設備銷售及工地安全顧問服務。",
    "Established": "成立",
    "Based": "總部",
    "Causeway Bay, Hong Kong": "香港銅鑼灣",
    "Yard": "貨場",
    "Shek Kong, New Territories": "新界石崗",
    "Our story": "我們的故事",
    "Quick and safe action, since 2004.": "自 2004 年起，一直堅持效率與安全並重。",
    "Proficiency (HK) Limited was first established in 2004, with most of our operations in Hong Kong. We have provided scaffolding and crane services for over 20 years — and as the market has changed, we have added the sale of AI construction products and site safety consultations.": "Proficiency (HK) Limited 於 2004 年成立，業務主要集中於香港。我們提供棚架及起重機服務超過 20 年 — 隨著市場轉變，我們增設 AI 建築產品銷售及工地安全諮詢服務。",
    "Our team of trained professionals has worked in the industry alongside its growth. We are known for affordable scaffolding solutions and crane sales, without ever compromising on the quality of our work.": "我們的專業團隊與行業一同成長。我們以價格相宜的棚架方案及起重機銷售見稱，從不犧牲工程質素。",
    "We believe in quick and safe action, and we work to give every enquiry the best outcome we can offer. Quotations and detailed scaffolding method statements are provided within 24 hours of enquiry, for both small and large-scale projects.": "我們秉持快捷而安全的行動原則，致力為每個查詢爭取最佳結果。無論工程大小，我們均於收到查詢後 24 小時內提供報價及詳細的棚架施工方法說明書。",
    "See what we do": "了解我們的服務",
    "Yellow gantry crane and blue lifting platform at work inside a tunnel on the Central Kowloon Bypass project": "中九龍繞道項目隧道內作業的黃色龍門起重機及藍色升降平台",
    "Gantry crane used in the construction of the Central Kowloon Bypass.": "中九龍繞道建造工程所使用的龍門起重機。",
    "How we work": "我們的工作方式",
    "Three commitments, on every job.": "每項工程，我們都堅守三項承諾。",
    "The principles in our original charter still shape how we quote, plan and deliver work today.": "創立時定下的宗旨，至今仍是我們報價、規劃及施工的準則。",
    "Quick and safe action": "效率與安全並重",
    "Safety leads every decision, from the first method statement to the final dismantle. We move quickly — and we move safely.": "由第一份施工方法說明書到最後拆卸，安全都是每個決定的首要考慮。我們行動迅速，但從不犧牲安全。",
    "Quality without the premium": "優質而不昂貴",
    "Affordable scaffolding solutions and crane sales, without compromising on the quality of work we deliver on site.": "棚架方案及起重機售價相宜，同時絕不犧牲工地施工質素。",
    "Clear, fast answers": "答覆清晰迅速",
    "Quotations and detailed scaffolding method statements within 24 hours of your enquiry — whatever the scale of the project.": "無論項目規模大小，均於查詢後 24 小時內提供報價及詳細的棚架施工方法說明書。",
    "Representing the best in the industry.": "代理業界頂尖品牌。",
    "We are the exclusive Hong Kong agent for two manufacturers whose equipment sets the standard in scaffolding and lifting.": "我們是兩個設備製造商的香港獨家代理，其產品為棚架及吊重行業樹立標準。",
    "Tower cranes · Germany / Switzerland": "天秤 · 德國 / 瑞士",
    "German-Swiss tower crane manufacturer. We are the only agent in Hong Kong for Wolffkran cranes, selling and renting flat-top, A-top and luffing jib cranes for projects across the region.": "德瑞合資天秤製造商。我們是 Wolffkran 天秤在香港的唯一代理，為區內項目銷售及出租平頂式、A 型塔頂及動臂式天秤。",
    "Metal scaffolding systems · Germany": "金屬棚架系統 · 德國",
    "German manufacturer of modular metal scaffolding systems. As sole Hong Kong agent, we supply, rent and design with the full SCAFOM-RUX range — from falsework and formwork to access platforms, noise-barrier scaffolding and item propping.": "德國模組化金屬棚架系統製造商。作為香港獨家代理，我們供應、出租及設計全線 SCAFOM-RUX 產品 — 由支撐架、模板到工作平台、隔音屏障棚架及構件支撐。",
    "Metal scaffolding services": "金屬棚架服務",
    "Leadership": "管理團隊",
    "Meet our main experts.": "認識我們的核心專家。",
    "A small senior team with deep experience in construction, drafting and yard operations.": "一支精幹的資深團隊，在建築、繪圖及貨場營運方面擁有豐富經驗。",
    "Chief Executive Officer": "行政總裁",
    "Having served in the construction industry for over 50 years, Richard leads Proficiency with expertise, vision and integrity. He is the first point of contact for quotations and new enquiries.": "Richard 在建築業服務超過 50 年，憑藉專業、遠見及誠信領導 Proficiency。報價及新項目查詢，均由他親自接洽。",
    "Head Draftsman": "首席繪圖員",
    "Originally trained in architecture, Harry brings a designer's perspective to our team — and the insight that keeps pushing us to new heights. He leads our drawing office and handles WhatsApp enquiries.": "Harry 建築系出身，為團隊注入設計師的視角，並以過人洞察力推動我們精益求精。他主管繪圖部，同時處理 WhatsApp 查詢。",
    "Yard Manager": "貨場經理",
    "John has seen every high and low of the company and has always stayed by our side, making sure all work is managed properly and with care from our Shek Kong yard.": "John 見證公司的起起落落，一直與我們並肩，確保石崗貨場的所有工作均妥善、用心管理。",
    "Proficiency site team in orange high-visibility clothing and hard hats listening to a safety briefing": "Proficiency 地盤團隊身穿橙色反光衣及安全帽聆聽安全簡報",
    "Site safety briefing, Hong Kong.": "香港工地安全簡報。",
    "On site": "工地現場",
    "Briefed before every lift.": "每次吊重前，先做安全簡報。",
    "Site briefings come first: our crews, supervisors and clients align on method and safety before every lift and every erection.": "工地簡報先行：每次吊重及搭建前，我們的團隊、主管及客戶均會就施工方法及安全達成共識。",
    "Method statement with every quotation": "每份報價均附施工方法說明書",
    "Quick and safe action on every job": "每項工程，效率與安全並重",
    "One direct line to the people running the work": "直接聯絡項目負責人，無須輾轉轉接",
    "Scaffolding, crane and construction services in Hong Kong": "香港棚架、起重機及建築服務",
    "Scaffolding, cranes, site safety technology and consultancy — specified, supplied and supported by one team.": "棚架、起重機、工地安全科技及顧問服務 — 由同一團隊負責選型、供應與售後支援。",
    "Quotations": "報價",
    "within 24 hours": "24 小時內",
    "Drawings & method statements": "圖紙及施工方法說明書",
    "included": "已包括",
    "Mobilisation": "進場",
    "from 1 day after confirmation*": "確認後最快 1 天起*",
    "Services sections": "服務章節",
    "On this page": "本頁內容",
    "Cranes": "起重機",
    "AI equipment": "AI 設備",
    "Consultations": "諮詢服務",
    "FAQ": "常見問題",
    "Custom steel hanging platform suspended beside scaffold tubes on a building site": "建築工地棚架管旁懸吊的訂製鋼製吊掛平台",
    "A custom hanging platform, designed and supplied for access beneath a walkway.": "專為通道下方通行而設計及供應的訂製吊掛平台。",
    "As sole Hong Kong agent for German scaffolding manufacturer SCAFOM-RUX, we provide every type of metal scaffolding suited to your needs. Send us what you want to build, and we will provide drawings and quotations as soon as possible — within 24 hours.": "作為德國棚架製造商 SCAFOM-RUX 的香港獨家代理，我們供應各類金屬棚架，切合不同工程需要。只要告訴我們您想搭建甚麼，我們便會盡快提交圖紙及報價，一般於 24 小時內完成。",
    "Sale, rental and design of:": "銷售、租賃及設計：",
    "Metal falsework and formwork scaffolding": "金屬支撐架及模板棚架",
    "Access platforms": "工作平台",
    "Noise-barrier and item-propping scaffolding": "隔音屏障及構件支撐棚架",
    "Any other type suited to your request": "其他切合您需要的類型",
    "See scaffolding projects": "查看棚架項目",
    "Red Kroll tower cranes rising beside the City of Dreams resort under construction in Macau": "澳門興建中的新濠天地度假村旁聳立的紅色 Kroll 天秤",
    "The construction of City of Dreams, Macau, using Kroll cranes provided by Proficiency.": "澳門新濠天地建設工程，使用 Proficiency 提供的 Kroll 起重機。",
    "Tower crane sales & services": "天秤銷售及服務",
    "We are the only agent in Hong Kong for German-Swiss crane manufacturer Wolffkran. We aim to provide the best products at the best prices for your project — with over 30 years of expertise in the sale and use of cranes.": "我們是德瑞天秤製造商 Wolffkran 在香港的唯一代理。憑藉逾 30 年天秤銷售及應用經驗，我們致力以最相宜的價錢，為您的項目提供最合適的產品。",
    "We sell and rent:": "我們銷售及出租：",
    "Flat-top and A-top tower cranes": "平頂式及 A 型塔頂天秤",
    "Luffing jib cranes": "動臂式天秤",
    "Crawler and mobile cranes": "履帶式及移動式起重機",
    "Gantry cranes": "龍門起重機",
    "Other cranes to suit your needs, on enquiry": "其他配合您需要的起重機，歡迎查詢",
    "See cranes on sale": "查看發售中的天秤",
    "Enquire about crane rental": "查詢起重機租賃",
    "In stock · Shek Kong yard": "現貨 · 石崗貨場",
    "Cranes & equipment on sale": "發售中的天秤及設備",
    "Two Liebherr 200 EC-H 10 Litronic tower cranes are in stock at our yard and can be sold to you immediately on enquiry. Rental and other crane types are available on request.": "兩台 Liebherr 200 EC-H 10 Litronic 天秤現正存放於我們石崗貨場，一經查詢即可發售。租賃及其他起重機類型亦可按需要安排。",
    "Liebherr 200 EC-H 10 Litronic tower crane with a white ship in the background at the harbour": "港口背景有一艘白色船隻的 Liebherr 200 EC-H 10 Litronic 天秤",
    "Liebherr 200 EC-H 10 Litronic — 2013 unit, in stock at our yard.": "Liebherr 200 EC-H 10 Litronic — 2013 年機組，現貨存放於石崗貨場。",
    "In stock · Tower crane": "現貨 · 天秤",
    "Manufacturer": "製造商",
    "Year of manufacture": "製造年份",
    "Maximum height": "最大高度",
    "Maximum boom length": "最大臂長",
    "Maximum load (@ 60 m)": "最大負載（@ 60 米）",
    "Enquire pricing": "查詢價格",
    "Download catalogue": "下載目錄",
    "(PDF, 1.1 MB)": "（PDF，1.1 MB）",
    "Yellow Liebherr tower crane against a blue sky with clouds": "藍天白雲下的黃色 Liebherr 天秤",
    "Liebherr 200 EC-H 10 Litronic — 2012 unit, in stock at our yard.": "Liebherr 200 EC-H 10 Litronic — 2012 年機組，現貨存放於石崗貨場。",
    "Compare both units.": "比較兩台機組。",
    "Liebherr 200 EC-H 10 Litronic® — units in stock at Proficiency (HK) Limited": "Liebherr 200 EC-H 10 Litronic® — Proficiency (HK) Limited 石崗貨場現貨",
    "Specification": "規格",
    "Model": "型號",
    "Availability": "供應情況",
    "In stock — immediate sale on enquiry": "現貨 — 查詢即可即時發售",
    "Specifications as published for both units. Download the": "以上規格按兩台機組的原廠公布資料列示。下載",
    "manufacturer catalogue (PDF)": "製造商目錄（PDF）",
    "for full load charts and dimensions.": "查閱完整負載圖表及尺寸。",
    "AI lifting hook monitoring device with camera detail views on a light background": "淺色背景上的 AI 吊鈎監測裝置及鏡頭細節畫面",
    "AI-assisted lifting technology for tower crane operations.": "用於天秤作業的 AI 輔助吊重技術。",
    "Alongside the new 4S regulation that is raising the bar for site safety, we offer AI construction equipment that can help you comply with those safety requirements. Equipment is available for sale or rental, and we can source other products to suit your request.": "配合提升工地安全標準的新 4S 規例，我們提供各類 AI 建築設備，協助您的工地符合相關安全要求。設備可供購買或租用，我們亦可按您的要求搜羅其他產品。",
    "Available for sale and rental:": "可供購買及租用：",
    "AI-Lift Tower Crane 4S Monitor System": "AI-Lift 天秤 4S 監測系統",
    "On-vehicle AI Pedestrian Detection System": "車載 AI 行人偵測系統",
    "Light tower site energy generators": "燈塔式工地能源發電機",
    "Battery and flywheel systems": "電池及飛輪系統",
    "Other equipment suited to your request": "其他切合您需要的設備",
    "Ask about 4S equipment": "查詢 4S 設備",
    "Site team in orange high-visibility clothing and hard hats in a briefing on site": "身穿橙色反光衣及安全帽的地盤團隊在工地進行簡報",
    "Safety briefings and method statements before work starts on site.": "工地開工前的安全簡報及施工方法說明書。",
    "Site consultation services": "地盤諮詢服務",
    "As a long-standing construction company, we have overseen hundreds of projects that used our services. We can offer proper insight and detailed reports on whether your site planning or safety is up to standard, based on our expertise in the field.": "我們扎根建築業多年，經手數百個採用我們服務的項目。憑藉豐富的工地經驗，我們可就您的工地規劃及安全措施是否符合標準，提供專業意見及詳細報告。",
    "We offer consultations on:": "我們提供以下諮詢：",
    "Crane erection, dismantling and positioning with safety in mind": "起重機安裝、拆卸及定位的安全考量",
    "Advice on the type of cranes to be used on your project": "按項目需要建議合適的起重機類型",
    "Scaffolding erection, dismantling, design and positioning": "棚架搭建、拆卸、設計及定位",
    "Book a consultation": "預約諮詢",
    "See our track record": "查看我們的項目實績",
    "Access scaffolding erected around large white tubular steel trusses at Kai Tak Sports Park": "啟德體育園大型白色管狀鋼桁架四周搭建的通道棚架",
    "Access scaffolding provided for the assembly of Truss C, Kai Tak Sports Park.": "為啟德體育園 C 桁架組裝提供的通道棚架。",
    "Custom works & enquiries": "訂製工程及查詢",
    "Aside from the services above, we take on customary works — including steel structure manufacturing — and any other custom request related to construction. If your project needs something that is not listed here, talk to us. One direct line to our team is usually the fastest way to find out what is possible.": "除上述服務外，我們亦承接訂製工程 — 包括鋼結構製造 — 以及各類與建築相關的特別要求。如果您的項目需要這裡未列出的服務，歡迎直接與我們聯絡；直接聯絡我們的團隊，通常是了解可行方案的最快方法。",
    "Typical requests include:": "常見訂製要求包括：",
    "Steel structure manufacturing works": "鋼結構製造工程",
    "Bespoke access and hanging platforms": "訂製通道及吊掛平台",
    "Other construction requests, assessed on enquiry": "其他建築要求（個別評估）",
    "Email rk123@pfitnet.com": "電郵 rk123@pfitnet.com",
    "From enquiry to mobilisation.": "從查詢到進場。",
    "A straightforward process built around fast answers and safe starts.": "流程簡單清晰，重點是快速回覆、安全開工。",
    "Enquiry": "查詢",
    "Send drawings, a scope description or just a question — by form, email, phone or WhatsApp.": "無論是圖紙、工程範圍說明，還是一個簡單問題，都可透過表格、電郵、電話或 WhatsApp 發給我們。",
    "Quotation & method statement": "報價及施工方法說明書",
    "Full quotations and detailed scaffolding method statements within 24 hours of your enquiry.": "於查詢後 24 小時內提供完整報價及詳細的棚架施工方法說明書。",
    "Order confirmation": "訂單確認",
    "We confirm the scope, programme and contract terms in writing before any work begins.": "任何工作開始前，我們以書面確認範圍、工期及合約條款。",
    "Services can be initiated as early as 1 day after order confirmation, subject to contract.": "服務最快可於訂單確認後 1 天開始，須以合約為準。",
    "* Subject to contract.": "* 須以合約為準。",
    "Questions": "常見問題",
    "Answers before you ask.": "先為您解答。",
    "The things clients most often want to know before sending an enquiry.": "客戶在查詢前最常想了解的事項。",
    "Ask us something else": "其他問題，歡迎查詢",
    "How quickly will I receive a quotation?": "我多久會收到報價？",
    "Within 24 hours of your enquiry. For scaffolding projects the quotation comes with a detailed method statement; for crane and equipment enquiries we confirm availability, specification and pricing.": "我們會於收到查詢後 24 小時內回覆。棚架工程報價會附上詳細施工方法說明書；起重機及設備查詢則會一併確認供應情況、規格及價格。",
    "How soon can work start?": "最快何時可以開工？",
    "Services can be initiated as early as 1 day after order confirmation, subject to contract. Tell us your programme with your enquiry and we will confirm the earliest start date in our quotation.": "服務最快可於訂單確認後 1 天開始，須以合約為準。查詢時請告知您的工期，我們會在報價中確認最早開工日期。",
    "Which manufacturers do you represent?": "你們代理哪些製造商？",
    "We are the sole Hong Kong agent for German scaffolding provider SCAFOM-RUX, and the only agent in Hong Kong for crane manufacturer Wolffkran (Germany/Switzerland).": "我們是德國棚架供應商 SCAFOM-RUX 的香港獨家代理，亦是起重機製造商 Wolffkran（德國／瑞士）的香港唯一代理。",
    "What cranes can you supply?": "你們可供應哪些起重機？",
    "Flat-top and A-top tower cranes, luffing jib cranes, crawler and mobile cranes, gantry cranes and other types on request. Two Liebherr 200 EC-H 10 Litronic tower cranes are currently in stock at our yard — see": "平頂式及 A 型塔頂天秤、動臂式天秤、履帶式及移動式起重機、龍門起重機，以及其他可按要求提供的類型。兩台 Liebherr 200 EC-H 10 Litronic 天秤現正存放於我們的石崗貨場 — 請參閱",
    "cranes on sale": "發售中的天秤",
    "Do you help with 4S regulation compliance?": "你們是否協助符合 4S 規例？",
    "Yes. We supply and rent AI construction equipment that helps sites meet the new 4S safety requirements, including tower-crane monitor systems, on-vehicle pedestrian detection, light tower energy generators and battery or flywheel systems.": "是。我們供應及出租協助工地符合新 4S 安全要求的 AI 建築設備，包括天秤監測系統、車載行人偵測、燈塔式能源發電機及電池或飛輪系統。",
    "Where do you work?": "你們的業務覆蓋哪些地區？",
    "Our operations are based in Hong Kong. We have also delivered projects in Macau and Europe, including crane supply for the City of Dreams and The Parisian Macao.": "我們的業務以香港為基地，亦曾在澳門及歐洲交付項目，包括為新濠天地及澳門巴黎人供應起重機。",
    "Scaffolding and crane project gallery in Hong Kong": "香港棚架及起重機項目圖庫",
    "Scaffolding, crane and access works across Hong Kong, Macau and Europe — from Kai Tak Sports Park to the City of Dreams.": "遍及香港、澳門及歐洲的棚架、起重機及通道工程 — 由啟德體育園到新濠天地。",
    "featured photographs": "精選照片",
    "Hong Kong · Macau · Europe": "香港 · 澳門 · 歐洲",
    "Project locations": "項目地點",
    "Scaffolding · Cranes": "棚架 · 起重機",
    "Work shown": "展示工程",
    "Filter projects": "篩選項目",
    "Filter projects by type": "按類型篩選項目",
    "All": "全部",
    "Overseas": "海外",
    "Showing 15 of 15 projects — All projects": "顯示 15 個項目中的 15 個 — 全部項目",
    "View larger: Truss Jacking Tower access scaffold, Kai Tak Sports Park": "查看大圖：啟德體育園桁架頂升塔通道棚架",
    "Truss Jacking Tower access scaffold — Kai Tak Sports Park": "桁架頂升塔通道棚架 — 啟德體育園",
    "Provision of our scaffolding for the Truss Jacking Tower at Kai Tak Sports Park.": "為啟德體育園桁架頂升塔提供棚架。",
    "Steel scaffolding tower built around a temporary jacking structure for roof trusses": "圍繞屋頂桁架臨時頂升結構搭建的鋼製棚架塔",
    "View larger": "查看大圖",
    "Truss Jacking Tower access scaffold": "桁架頂升塔通道棚架",
    "Kai Tak Sports Park · Scaffolding": "啟德體育園 · 棚架",
    "View larger: The Parisian Macao, Wolffkran tower crane": "查看大圖：澳門巴黎人 Wolffkran 天秤",
    "The Parisian Macao — Wolffkran tower crane": "澳門巴黎人 — Wolffkran 天秤",
    "Construction of The Parisian Macao using Wolffkran cranes provided by Proficiency.": "澳門巴黎人建設工程，使用 Proficiency 提供的 Wolffkran 起重機。",
    "Red and white Wolffkran tower crane beside a high-rise building under construction": "興建中的高層建築旁，紅白相間的 Wolffkran 天秤",
    "Cotai, Macau · Cranes": "澳門路氹 · 起重機",
    "View larger: Hanging platform under the walkway, Kai Tak Sports Park": "查看大圖：啟德體育園通道下的吊掛平台",
    "Hanging platform under the walkway — Kai Tak Sports Park": "通道下的吊掛平台 — 啟德體育園",
    "Custom hanging platform for maintenance under the walkway at Kai Tak Sports Park.": "啟德體育園通道下作保養用途的訂製吊掛平台。",
    "Scaffolding and hanging platform installed beneath a steel walkway structure": "安裝於鋼製通道結構下方的棚架及吊掛平台",
    "Hanging platform under the walkway": "通道下的吊掛平台",
    "View larger: City of Dreams, Macau, Kroll cranes": "查看大圖：澳門新濠天地 Kroll 起重機",
    "City of Dreams, Macau — Kroll cranes": "澳門新濠天地 — Kroll 起重機",
    "The construction of the City of Dreams in Macau using Kroll cranes provided by Proficiency.": "澳門新濠天地建設工程，使用 Proficiency 提供的 Kroll 起重機。",
    "View larger: Kai Tak Sports Park under construction, aerial view": "查看大圖：興建中的啟德體育園鳥瞰圖",
    "Kai Tak Sports Park under construction": "興建中的啟德體育園",
    "Close to 200 tonnes of Proficiency scaffolding material was supplied for the construction and maintenance of Kai Tak Sports Park.": "為啟德體育園的建造及保養供應接近 200 噸 Proficiency 棚架材料。",
    "Aerial view of the Kai Tak Sports Park stadium bowl under construction with tower cranes and Kowloon behind": "興建中的啟德體育園體育館碗形結構鳥瞰圖，天秤與九龍景色盡收眼底",
    "Close to 200 tonnes of Proficiency scaffolding material was supplied for the construction and maintenance of the venue.": "為場館的建造及保養供應接近 200 噸 Proficiency 棚架材料。",
    "Kai Tak, Kowloon · Scaffolding": "九龍啟德 · 棚架",
    "View larger: City of Dreams, Kroll tower cranes": "查看大圖：新濠天地 Kroll 天秤",
    "City of Dreams — Kroll tower cranes": "新濠天地 — Kroll 天秤",
    "Kroll tower cranes on the City of Dreams construction site, Cotai, Macau.": "澳門路氹新濠天地工地上的 Kroll 天秤。",
    "Tall red Kroll tower cranes against a blue sky beside the City of Dreams tower": "新濠天地大樓旁，藍天下的高聳紅色 Kroll 天秤",
    "City of Dreams — tower cranes": "新濠天地 — 天秤",
    "Kroll tower cranes on the City of Dreams construction site in Cotai, Macau.": "澳門路氹新濠天地工地上的 Kroll 天秤。",
    "View larger: Gantry crane provided to a sub-contractor": "查看大圖：提供予分判商的龍門起重機",
    "Gantry crane provided to a sub-contractor": "提供予分判商的龍門起重機",
    "Provision of a gantry crane to a sub-contractor on a Hong Kong construction site.": "為香港建築工地的分判商提供龍門起重機。",
    "Aerial view of a large yellow gantry crane spanning a construction site with workers below": "橫跨建築工地的巨型黃色龍門起重機鳥瞰圖，下方有工人",
    "Gantry crane for a sub-contractor": "分判商龍門起重機",
    "Hong Kong · Cranes": "香港 · 起重機",
    "View larger: Tsing Yi Data Centre wall maintenance": "查看大圖：青衣數據中心外牆保養",
    "Tsing Yi Data Centre wall maintenance": "青衣數據中心外牆保養",
    "Scaffolding for wall maintenance works at a data centre building in Tsing Yi.": "青衣一幢數據中心大樓外牆保養工程的棚架。",
    "Multi-level metal scaffolding with green safety netting covering the facade of a building": "多層金屬棚架及綠色安全網覆蓋大廈外牆",
    "Tsing Yi · Scaffolding": "青衣 · 棚架",
    "View larger: Portal Gantry access platform, Kai Tak Sports Park": "查看大圖：啟德體育園龍門架通道平台",
    "Portal Gantry access platform — Kai Tak Sports Park": "龍門架通道平台 — 啟德體育園",
    "Provision of our scaffolding for the Portal Gantry at Kai Tak Sports Park.": "為啟德體育園龍門架提供棚架。",
    "Long yellow-edged access platform suspended beneath roof trusses at Kai Tak Sports Park": "懸吊於啟德體育園屋頂桁架下方的長形黃邊通道平台",
    "Portal Gantry access platform": "龍門架通道平台",
    "View larger: Reproping works": "查看大圖：重新支撐工程",
    "Reproping works": "重新支撐工程",
    "Temporary propping and reproping works using heavy-duty shoring scaffolding.": "使用重型支撐棚架的臨時支撐及重新支撐工程。",
    "Worker in yellow hard hat beside heavy-duty red and grey shoring props and formwork": "戴黃色安全帽的工人站在重型紅灰色支撐柱及模板旁",
    "Reproping": "重新支撐",
    "Hong Kong · Scaffolding": "香港 · 棚架",
    "View larger: Gantry crane used in the construction of the Central Kowloon Bypass": "查看大圖：中九龍繞道建造工程使用的龍門起重機",
    "Central Kowloon Bypass — gantry crane": "中九龍繞道 — 龍門起重機",
    "Yellow gantry crane with a blue mechanical arm working inside a tunnel on the Central Kowloon Bypass": "中九龍繞道隧道內作業的黃色龍門起重機及藍色機械臂",
    "Kowloon · Cranes": "九龍 · 起重機",
    "View larger: Access scaffolding for Truss C assembly, Kai Tak Sports Park": "查看大圖：啟德體育園 C 桁架組裝通道棚架",
    "Access scaffolding for Truss C — Kai Tak Sports Park": "C 桁架通道棚架 — 啟德體育園",
    "Access scaffolding provided for the assembly of Truss C at Kai Tak Sports Park.": "為啟德體育園 C 桁架組裝提供的通道棚架。",
    "Dense steel access scaffolding built around large white tubular trusses during assembly": "組裝期間圍繞大型白色管狀桁架搭建的密集鋼製通道棚架",
    "Access scaffold for Truss C assembly": "C 桁架組裝通道棚架",
    "View larger: MTR Tung Chung East noise barriers": "查看大圖：港鐵東涌東噪音屏障",
    "MTR Tung Chung East noise barriers": "港鐵東涌東噪音屏障",
    "Walkway access and noise-barrier scaffolding for MTR Tung Chung East.": "港鐵東涌東的通道及噪音屏障棚架。",
    "Long steel walkway access scaffold with stairs and a blue sheet along a site hoarding in Tung Chung": "東涌工地圍板旁設有樓梯及藍色圍網的長形鋼製通道棚架",
    "Tung Chung · Scaffolding": "東涌 · 棚架",
    "View larger: Suspended staircase access": "查看大圖：懸掛式樓梯通道",
    "Suspended staircase access": "懸掛式樓梯通道",
    "Suspended staircase access scaffold installed against a building facade.": "安裝於大廈外牆的懸掛式樓梯通道棚架。",
    "Suspended access platform and staircase scaffold fixed to the side of a building": "固定於大廈一側的懸掛式通道平台及樓梯棚架",
    "Suspended staircase": "懸掛式樓梯",
    "View larger: TMCLK North Venture Shaft walkway access scaffold": "查看大圖：TMCLK North Venture Shaft 通道棚架",
    "TMCLK — North Venture Shaft walkway access scaffold": "TMCLK — North Venture Shaft 通道棚架",
    "TMCLK — North Venture Shaft — walkway access scaffold.": "TMCLK — North Venture Shaft — 通道棚架。",
    "Aerial view of a large reinforced-concrete foundation and shaft construction site": "大型鋼筋混凝土基礎及豎井建築工地鳥瞰圖",
    "Walkway access scaffold for the North Venture Shaft works.": "North Venture Shaft 工程的通道棚架。",
    "Planning something similar?": "有類似工程構思？",
    "Tell us about your project. You will have a full quotation and method statement within 24 hours.": "告訴我們您的項目，24 小時內即可收到完整報價及施工方法說明書。",
    "Project image viewer": "項目圖片檢視器",
    "Close image viewer": "關閉圖片檢視器",
    "Previous project": "上一個項目",
    "Next project": "下一個項目",
    "Request a scaffolding or crane quotation in Hong Kong": "在香港索取棚架或起重機報價",
    "We respond to enquiries within 24 hours. Tell us about your site, your drawings or your deadline — by form, phone, email or WhatsApp.": "我們會在 24 小時內回覆。歡迎透過表格、電話、電郵或 WhatsApp，告訴我們您的工地情況、圖紙或交期。",
    "Response time": "回覆時間",
    "Within 24 hours": "24 小時內",
    "Office hours": "辦公時間",
    "Mon–Fri 10:00–18:00 · Sat 10:00–13:00": "週一至五 10:00–18:00 · 週六 10:00–13:00",
    "Request a quotation and contact details": "索取報價及聯絡資料",
    "Fields marked": "標有",
    "are required. Everything else helps us quote faster, but is optional.": "的欄位必須填寫。其他資料有助我們更快報價，屬選填。",
    "Leave this field empty:": "請將此欄留空：",
    "Full name *": "姓名 *",
    "e.g. Chan Tai Man": "例如：陳大文",
    "Please enter your name.": "請輸入您的姓名。",
    "(optional)": "（選填）",
    "Company or organisation": "公司或機構",
    "Phone": "電話",
    "Email *": "電郵 *",
    "Please enter a valid email address.": "請輸入有效的電郵地址。",
    "What do you need? *": "您需要哪項服務？*",
    "Select a service": "請選擇服務",
    "Metal scaffolding — sale, rental or design": "金屬棚架 — 銷售、租賃或設計",
    "Crane purchase": "購買起重機",
    "Crane rental": "租用起重機",
    "AI construction equipment / 4S": "AI 建築設備 / 4S",
    "Site consultation": "地盤諮詢",
    "Custom works / other": "訂製工程 / 其他",
    "Please choose the service you need.": "請選擇您需要的服務。",
    "Required on site": "要求進場時間",
    "Not sure yet": "尚未確定",
    "As soon as possible": "盡快",
    "Within 1 month": "1 個月內",
    "In 1–3 months": "1–3 個月內",
    "Just planning / budgeting": "僅在規劃／預算階段",
    "Subject": "主題",
    "e.g. Liebherr 200 EC-H — 2013 unit": "例如：Liebherr 200 EC-H — 2013 年機組",
    "Project location": "項目地點",
    "District or site address": "地區或工地地址",
    "Your enquiry *": "查詢內容 *",
    "Tell us about the scope, drawings, loads or equipment you need — the more detail, the faster we can quote.": "請簡述工程範圍、圖紙、吊重或所需設備 — 資料越詳細，我們越能快速報價。",
    "Please tell us a little more (at least 10 characters).": "請提供多一點資料（至少 10 個字元）。",
    "I agree that Proficiency (HK) Limited may contact me about this enquiry. My details will not be used for anything else. *": "我同意 Proficiency (HK) Limited 就此查詢與我聯絡。我的個人資料不會作其他用途。*",
    "Please confirm we may contact you about this enquiry.": "請確認我們可就此查詢與您聯絡。",
    "Send enquiry": "提交查詢",
    "We reply within 24 hours. Prefer WhatsApp? Message Harry Kwan on": "我們會在 24 小時內回覆。如偏好 WhatsApp，可聯絡 Harry Kwan：",
    "Your enquiry is ready to send": "查詢已準備就緒",
    "Open email again": "再次開啟電郵",
    "Send via WhatsApp": "透過 WhatsApp 發送",
    "Contact information": "聯絡資料",
    "Call us": "致電我們",
    "General enquiries": "一般查詢",
    "Monday–Friday 10:00–18:00": "星期一至五 10:00–18:00",
    "(lunch break 13:00–14:00)": "（午休 13:00–14:00）",
    "Saturday 10:00–13:00": "星期六 10:00–13:00",
    "Email us": "電郵聯絡",
    "Richard Kwan, Chief Executive Officer": "Richard Kwan，行政總裁",
    "Harry Kwan, Head Draftsman (cc)": "Harry Kwan，首席繪圖員（副本）",
    "Harry Kwan, Head Draftsman": "Harry Kwan，首席繪圖員",
    "Connect": "社交平台",
    "Locations": "地點",
    "Office and yard.": "辦公室與貨場。",
    "Our office is in Causeway Bay, Hong Kong Island. Cranes and scaffolding stock are held at our Shek Kong yard in the New Territories.": "辦公室位於香港島銅鑼灣；起重機及棚架存貨則存放於新界石崗貨場。",
    "Office — Causeway Bay": "辦公室 — 銅鑼灣",
    "Seabright Plaza, 9–23 Shell Street": "Seabright Plaza，蜆殼街 9–23 號",
    "Load map": "載入地圖",
    "Load office map": "載入辦公室地圖",
    "Map showing the Proficiency (HK) Limited office at Seabright Plaza, Causeway Bay": "顯示 Proficiency (HK) Limited 銅鑼灣 Seabright Plaza 辦公室的地圖",
    "Open in Google Maps": "在 Google 地圖開啟",
    "Open office location in Google Maps": "在 Google 地圖開啟辦公室位置",
    "Unit B, 17/F, Seabright Plaza, 9–23 Shell Street, Causeway Bay, Hong Kong Island, Hong Kong.": "香港島銅鑼灣蜆殼街 9–23 號 Seabright Plaza 17 樓 B 室。",
    "Monday–Friday 10:00–18:00 (lunch 13:00–14:00) · Saturday 10:00–13:00.": "星期一至五 10:00–18:00（午休 13:00–14:00）· 星期六 10:00–13:00。",
    "Warehouse — Shek Kong": "貨倉 — 石崗",
    "No. 3 Kam Tin Road, Shek Kong": "石崗錦田公路 3 號",
    "Load warehouse map": "載入貨倉地圖",
    "Map showing the Proficiency (HK) Limited warehouse at Kam Tin Road, Shek Kong": "顯示 Proficiency (HK) Limited 石崗錦田公路貨倉的地圖",
    "Open warehouse location in Google Maps": "在 Google 地圖開啟貨倉位置",
    "No. 3 Kam Tin Road, Shek Kong, New Territories, Hong Kong.": "香港新界石崗錦田公路 3 號。",
    "Working hours: irregular — please call ahead before visiting.": "辦公時間不定 — 到訪前請先致電。",
    "Prefer to talk it through?": "想直接與我們談談？",
    "Call the office or message us on WhatsApp. If we are on site, leave a message and we will call you back.": "歡迎致電辦公室或透過 WhatsApp 留言。如我們正在工地未能接聽，請留下訊息，我們會盡快回覆。",
    "Call +852 2660 6547": "致電 +852 2660 6547",
    "Page not found": "找不到頁面",
    "This page has been dismantled.": "此頁面已被拆卸。",
    "The page you were looking for has moved or no longer exists. Try one of these instead:": "您尋找的頁面已搬遷或不再存在。請改為瀏覽以下頁面：",
    "Back to home": "返回主頁",
    "Our services": "服務範圍",
    "Switch to dark mode": "切換至深色模式",
    "Switch to light mode": "切換至淺色模式",
    "Light": "淺色",
    "Dark": "深色",
    "Appearance": "外觀",
    "Language": "語言",
    "Language: {name}": "語言：{name}",
    "Close menu": "關閉選單",
    "Map": "地圖",
    "This document is available in English only.": "本文件僅提供英文版本。",
    "Showing {shown} of {total} projects — {label}": "顯示 {shown} 個項目中的 {total} 個 — {label}",
    "All projects": "全部項目",
    "Sending enquiry…": "正在發送查詢…",
    "Your email app should now open with your enquiry ready to send to {to} (cc {cc}). If nothing opened, use the buttons below.": "您的電郵應用程式現在應已開啟，並載有準備發送至 {to}（副本 {cc}）的查詢。如未開啟，請使用下方按鈕。",
    "Enquiry prepared — send it from your email app": "查詢已備妥 — 請從您的電郵應用程式發送",
    "Enquiry sent — thank you, {name}.": "查詢已送出 — 多謝 {name}。",
    "Enquiry sent — thank you.": "查詢已送出 — 多謝。",
    "We have received your enquiry and will respond within 24 hours. For anything urgent, call +852 2660 6547 or message us on WhatsApp.": "我們已收到您的查詢，並會於 24 小時內回覆。如有急事，請致電 +852 2660 6547 或透過 WhatsApp 傳送訊息給我們。",
    "Chat on WhatsApp": "透過 WhatsApp 對話",
    "Name:": "姓名：",
    "Company:": "公司：",
    "Email:": "電郵：",
    "Phone:": "電話：",
    "Service needed:": "所需服務：",
    "Subject:": "主題：",
    "Project location:": "項目地點：",
    "Required on site:": "要求進場時間：",
    "Message:": "查詢內容：",
    "— Sent from pfitnet.com contact form": "— 由 pfitnet.com 聯絡表格發送",
    "Hello Proficiency (HK) Ltd.,": "Proficiency (HK) Ltd. 您好：",
    "[Quotation request]": "[報價查詢]",
    "Enquiry about: {crane}": "查詢關於：{crane}",
    "Crane enquiry — {crane}": "起重機查詢 — {crane}",
    "Scaffolding and tower cranes for Hong Kong's builders.": "為香港建築業提供金屬棚架及天秤。",
    "Proficiency (HK) Limited supplies, rents and designs metal scaffolding, sells and rents tower cranes, and provides AI construction equipment and site consultations to contractors and developers across Hong Kong. Established in 2004, we are the sole Hong Kong agent for German scaffolding manufacturer SCAFOM-RUX and the only Hong Kong agent for German-Swiss crane maker Wolffkran.": "Proficiency (HK) Limited 為香港各地承建商及發展商供應、出租及設計金屬棚架，銷售及出租天秤，並提供 AI 建築設備及地盤諮詢服務。我們於 2004 年成立，是德國棚架製造商 SCAFOM-RUX 的香港獨家代理，亦是德瑞天秤製造商 Wolffkran 的香港唯一代理。",
    "Three commitments, from enquiry to dismantle.": "由查詢到拆卸，三項承諾。",
    "A quotation within 24 hours": "24 小時內提供報價",
    "Send a drawing, a site description or a photo. We reply with a priced quotation and a detailed scaffolding method statement within 24 hours — for a single platform or a full façade.": "只需傳送圖紙、地盤簡介或照片。無論是單一工作平台還是整幅外牆，我們均於 24 小時內回覆報價及詳細的棚架施工方法說明書。",
    "Safety planned into every job": "每項工程，安全由規劃開始",
    "Every quotation includes a method statement, so safety measures are priced and planned before work starts — not added on site.": "每份報價均附施工方法說明書，安全措施在動工前已納入報價及規劃，而非到場後才補上。",
    "A direct line to the people in charge": "直接聯絡項目負責人",
    "You deal directly with the people running your job — Richard for quotations, Harry for drawings and John at our Shek Kong yard.": "您直接與負責工程的團隊溝通 — Richard 負責報價，Harry 負責圖紙，John 駐守石崗貨場。",
    "Proof": "實證",
    "Twenty years of work you can check.": "二十年工程，有據可查。",
    "Figures, projects and client names that a buyer can verify before getting in touch.": "買家可在聯絡前查證的數字、項目及客戶名稱。",
    "Experience": "經驗",
    "Quotation turnaround": "報價時間",
    "Exclusive agencies": "獨家代理",
    "SCAFOM-RUX and Wolffkran": "SCAFOM-RUX 及 Wolffkran",
    "in scaffolding and cranes": "棚架及起重機經驗",
    "20+ years": "20+ 年",
    "24 hr": "24 小時",
    "~200 t": "約 200 噸",
    "quotation and method statement": "報價及施工方法說明書",
    "of scaffolding material supplied": "已供應的棚架物料",
    "Selected projects and clients": "精選項目及客戶",
    "Our scaffolding and cranes have supported major builds across Hong Kong and Macau, including Kai Tak Sports Park, the Central Kowloon Bypass, the City of Dreams and The Parisian Macao.": "我們的棚架及起重機曾支援香港及澳門多項大型工程，包括啟德體育園、中九龍繞道、新濠天地及澳門巴黎人。",
    "Clients have included Leighton, Build King, Dragages Hong Kong, Hip Hing, Sun Hung Kai Properties, CRBC and CLP Power.": "客戶包括 Leighton、Build King、Dragages Hong Kong、Hip Hing、新鴻基地產、CRBC 及中電。",
    "See past projects": "查看過往項目",
    "Sole Hong Kong agent for SCAFOM-RUX and Wolffkran.": "SCAFOM-RUX 及 Wolffkran 的香港獨家代理。",
    "People": "團隊",
    "The people you will work with.": "您將會合作的團隊。",
    "A senior team with experience across construction, drafting and yard operations — and the people who answer your calls.": "一支資深團隊，經驗涵蓋建築、繪圖及貨場營運 — 也是接聽您來電的人。",
    "Richard has served in the construction industry for over 50 years. He leads Proficiency and is the first point of contact for quotations and new enquiries.": "Richard 在建築業服務超過 50 年，領導 Proficiency，亦是報價及新項目查詢的第一聯絡人。",
    "Originally trained in architecture, Harry leads our drawing office and handles WhatsApp enquiries.": "Harry 建築系出身，主管我們的繪圖部，並處理 WhatsApp 查詢。",
    "John manages all work from our Shek Kong yard, making sure every job is handled properly and with care.": "John 在我們的石崗貨場統籌所有工作，確保每項工程均妥善、用心處理。",
    "Safety briefings come first on site: our crews, supervisors and clients agree the method and the safety measures before any work starts.": "工地安全簡報先行：任何工作開始前，我們的團隊、主管及客戶均會就施工方法及安全措施達成共識。",
    "Company facts": "公司資料",
    "Company details, in one place.": "公司資料，一目了然。",
    "Legal name": "法定名稱",
    "2004, Hong Kong": "2004 年，香港",
    "No. 3 Kam Tin Road, Shek Kong, New Territories, Hong Kong": "香港新界石崗錦田公路 3 號",
    "Website languages": "網站語言",
    "English · 繁體中文 · 简体中文": "English · 繁體中文 · 简体中文",
    "Talk to Richard Kwan.": "聯絡 Richard Kwan。",
    "Chief Executive Officer · First point of contact for quotations and new enquiries": "行政總裁 · 報價及新項目查詢的第一聯絡人",
    "Partnership": "合作夥伴",
    "Sole Hong Kong agent for Wolffkran.": "Wolffkran 香港獨家代理。",
    "Proficiency (HK) Limited is the sole Hong Kong agent for Wolffkran, the German-Swiss tower crane manufacturer. Buying or renting a Wolffkran crane in Hong Kong starts with us.": "Proficiency (HK) Limited 是德瑞天秤製造商 Wolffkran 的香港獨家代理。在香港購買或租用 Wolffkran 天秤，由我們開始。",
    "Principal": "製造商",
    "Origin": "來源地",
    "Germany / Switzerland": "德國／瑞士",
    "Territory": "代理地區",
    "Range": "產品範圍",
    "Representing Wolffkran in Hong Kong.": "在香港代表 Wolffkran。",
    "Wolffkran is a German-Swiss tower crane manufacturer. As its sole Hong Kong agent, Proficiency (HK) Limited is the direct route for Hong Kong contractors buying or renting Wolffkran tower cranes.": "Wolffkran 是德瑞天秤製造商。作為其香港獨家代理，Proficiency (HK) Limited 是香港承建商購買或租用 Wolffkran 天秤的直接途徑。",
    "As sole Hong Kong agent we sell and rent flat-top, A-top and luffing jib cranes for projects across the region, bringing over 30 years of expertise in the sale and use of cranes to every job.": "作為香港獨家代理，我們為區內項目銷售及出租平頂式、A 型塔頂及動臂式天秤，並將逾 30 年天秤銷售及應用經驗帶到每項工程。",
    "Flat-top, A-top and luffing jib cranes for sale and rental": "平頂式、A 型塔頂及動臂式天秤，可供銷售及租賃",
    "Matched to your site, loads and programme": "按您的工地、吊重需要及工期配搭",
    "Over 30 years of expertise in the sale and use of cranes": "逾 30 年天秤銷售及應用經驗",
    "Sole agency": "獨家代理",
    "What sole agency means for your project.": "獨家代理為您的項目帶來甚麼。",
    "Deal directly with the agent": "直接與代理接洽",
    "As the sole Hong Kong agent for Wolffkran, Proficiency handles crane sales and rental enquiries in Hong Kong itself — you deal with us directly, with no middleman between you and the manufacturer.": "作為 Wolffkran 的香港獨家代理，Proficiency 直接處理香港的天秤銷售及租賃查詢 — 您直接與我們接洽，無須經過中間人。",
    "Flat-top, A-top and luffing jib cranes": "平頂式、A 型塔頂及動臂式天秤",
    "The Wolffkran range covers flat-top and A-top tower cranes and luffing jib cranes, available for sale or rental to suit your project.": "Wolffkran 的產品涵蓋平頂式及 A 型塔頂天秤，以及動臂式天秤，可按您的項目需要選擇銷售或租賃。",
    "Matched to your site": "按您的工地配搭",
    "Tell us the site, the loads and the programme. With over 30 years of expertise in the sale and use of cranes, we match the right Wolffkran crane to the job — aiming for the best products at the best prices.": "告訴我們工地情況、吊重需要及工期。憑藉逾 30 年天秤銷售及應用經驗，我們為工程配搭合適的 Wolffkran 天秤 — 致力以最相宜的價錢提供最合適的產品。",
    "Wolffkran cranes on the record.": "Wolffkran 天秤的項目實績。",
    "The Parisian Macao, an integrated resort on the Cotai Strip, was constructed using Wolffkran cranes provided by Proficiency.": "位於路氹的綜合度假村澳門巴黎人，正是使用 Proficiency 提供的 Wolffkran 天秤興建。",
    "Wolffkran — German-Swiss tower crane manufacturer.": "Wolffkran — 德瑞天秤製造商。",
    "Hong Kong — Proficiency (HK) Limited is the sole agent.": "香港 — Proficiency (HK) Limited 為獨家代理。",
    "Flat-top, A-top and luffing jib cranes, for sale and rental.": "平頂式、A 型塔頂及動臂式天秤，可供銷售及租賃。",
    "Reference": "項目參考",
    "The Parisian Macao, Macau — Wolffkran cranes provided by Proficiency.": "澳門巴黎人 — Proficiency 提供的 Wolffkran 天秤。"
  },
  "zh-CN": {
    "Skip to main content": "跳至主要内容",
    "Proficiency (HK) Limited — home": "Proficiency (HK) Limited — 主页",
    "Primary": "主导航",
    "Home": "主页",
    "About": "关于我们",
    "Services": "服务",
    "Open services menu": "打开服务菜单",
    "Metal scaffolding": "金属脚手架",
    "Crane sales & rental": "起重机销售及租赁",
    "AI construction equipment": "AI 建筑设备",
    "Site consultations": "工地咨询",
    "Custom works": "定制工程",
    "Cranes on sale": "天秤出售",
    "Projects": "项目",
    "Contact": "联系我们",
    "Request a quote": "获取报价",
    "Open menu": "打开菜单",
    "Mobile": "手机导航",
    "Office": "办公室",
    "Email": "电邮",
    "Request a quotation": "获取报价",
    "Sole Hong Kong agent: SCAFOM-RUX · Wolffkran": "香港独家代理：SCAFOM-RUX · Wolffkran",
    "Metal scaffolding — sale and rental": "金属脚手架 — 销售及租赁",
    "Workers assembling a tall steel scaffold tower on a construction site against a clear blue sky": "工人在晴朗蓝天下于建筑工地搭建高耸的钢制脚手架塔",
    "Dense steel scaffolding grid covering a building facade under renovation": "翻新中的建筑外墙布满密集的钢制脚手架网格",
    "Tower crane dealer — Wolffkran, only agent in Hong Kong": "天秤经销商 — Wolffkran，香港唯一代理",
    "Two red tower cranes rising above a building under construction against a deep blue sky": "晴空下，两座红色天秤矗立于在建大楼之上",
    "Luffing-jib tower crane reaching across a pale blue sky with clouds": "动臂式天秤伸向飘着白云的淡蓝天空",
    "Professional": "专业",
    "Metal": "金属",
    "Scaffolding": "脚手架",
    "Sale & Rental and": "销售及租赁，以及",
    "Tower Crane": "天秤",
    "Dealer": "经销商",
    "View project details: MTR 1635 NOL Ancillary Works": "查看项目详情：港铁 1635 北环线附属工程",
    "View project details: Tower Façade Maintenance Scaffold": "查看项目详情：高层外墙维护脚手架",
    "View project details: Twin Tower Crane Package": "查看项目详情：双天秤工程配套",
    "View project details: Luffing-Jib Crane for Tight Sites": "查看项目详情：窄场地动臂式天秤",
    "Structural crews erecting a steel access scaffold around a reinforced-concrete building": "工人在钢筋混凝土建筑四周搭设钢制通道脚手架",
    "High-rise tower wrapped in green safety-netted scaffolding under a dramatic sky": "戏剧性天空下，高层大楼外墙包覆绿色安全网脚手架",
    "Two red flat-top tower cranes rising above a high-rise concrete frame": "两座红色平顶天秤矗立于高层混凝土框架之上",
    "Orange luffing-jib tower crane rising against a pale blue sky": "橙色动臂式天秤在淡蓝天空下高高耸立",
    "Hero projects": "首页项目",
    "Close project details": "关闭项目详情",
    "Close": "关闭",
    "Project details": "项目详情",
    "Project time": "项目工期",
    "Client": "客户",
    "Service type": "服务类型",
    "Location": "地点",
    "Sector": "行业领域",
    "Representative project profile": "代表性项目简介",
    "Project profile": "项目简介",
    "Next project: {name}": "下一个项目：{name}",
    "MTR 1635 NOL Ancillary Works": "港铁 1635 北环线附属工程",
    "Metal scaffolding · Northern Link": "金属脚手架 · 北环线",
    "Provision of metal scaffolding, erection and dismantling labour, and Certificate Form 5 inspections for MTR Contract 1635 NOL Ancillary Works, delivered for China Road and Bridge Corporation.": "为港铁 1635 北环线附属工程提供金属脚手架、搭拆劳务及表格五（Certificate Form 5）检查服务，客户为中国路桥。",
    "China Road and Bridge Corporation": "中国路桥",
    "Northern Link, Hong Kong": "香港北环线",
    "Kowloon, Hong Kong": "香港九龙",
    "Hong Kong": "香港",
    "Rail infrastructure": "铁路基建",
    "Provision of metal scaffolding.": "提供金属脚手架。",
    "Provision of labour for erection and dismantling.": "提供脚手架搭设及拆除劳务。",
    "Provision of inspections — Certificate Form 5.": "提供检查服务 — 表格五（Certificate Form 5）。",
    "Tower Façade Maintenance Scaffold": "高层外墙维护脚手架",
    "Metal scaffolding · Hong Kong Island": "金属脚手架 · 港岛",
    "Two full-height scaffold runs, wrapped in green safety netting, gave maintenance teams clean access to a residential tower façade while the building stayed occupied.": "两组全高脚手架包覆绿色安全网，在住户照常生活的同时，为维护团队提供顺畅的住宅大楼外墙通道。",
    "12–14 weeks": "12–14 周",
    "Metal scaffolding — rental & access": "金属脚手架 — 租赁及通道搭设",
    "Hong Kong Island": "香港岛",
    "Residential tower maintenance": "住宅大楼维护",
    "Twin independent scaffold runs with protected access decks and debris netting up the full façade.": "两组独立脚手架沿整幅外墙搭设，设有受保护通道层及防坠物安全网。",
    "Temporary ties and protective fans kept residents, pedestrians and the podium entrance clear.": "临时拉结及防护棚让住户、行人及平台入口保持畅通安全。",
    "Regular inspections and phased dismantling kept the maintenance programme on track.": "定期检查及分阶段拆除，确保维护工程按计划推进。",
    "Twin Tower Crane Package": "双天秤工程配套",
    "Tower cranes · Kowloon": "天秤 · 九龙",
    "Two flat-top tower cranes climbed with a high-rise concrete frame, zoned to share every lift from substructure to roof.": "两座平顶天秤随高层混凝土框架逐层爬升，分区协作，由地库至天台分担每一吊次的吊运工作。",
    "18 months": "18 个月",
    "Tower crane sales & rental": "天秤销售及租赁",
    "Residential high-rise": "高层住宅",
    "Two flat-top cranes chosen for their short counter-jib radius and overlap-free working zones.": "两座平顶天秤采用短平衡臂设计，工作范围互不重叠。",
    "Erection, climbing and final dismantling planned around the concrete frame programme.": "安装、爬升及最终拆除均配合混凝土框架工期编排。",
    "Lift planning and operator support from mobilisation through to top-out.": "由进场到封顶，全程提供吊运规划及操作支持。",
    "Luffing-Jib Crane for Tight Sites": "窄场地动臂式天秤",
    "Tower cranes · Hong Kong": "天秤 · 香港",
    "A luffing-jib tower crane gave a restricted urban site the reach and clearance to lift heavy loads above its neighbours.": "动臂式天秤为空间受限的市区工地提供足够幅度与净空，让重型吊运在邻近大楼之间安全进行。",
    "12–14 months": "12–14 个月",
    "Tower crane rental — luffing-jib": "天秤租赁 — 动臂式",
    "Urban high-rise construction": "市区高层建筑",
    "Luffing-jib geometry kept the working radius inside the hoarding and clear of adjacent towers.": "动臂式设计让工作幅度收于围挡之内，并与邻近大楼保持安全净空。",
    "Erected by our crane team and climbed with the core as each floor was completed.": "由我们的起重机团队安装，并随核心筒逐层爬升。",
    "Rental package covered inspection, maintenance and responsive spare-parts support.": "租赁配套涵盖检查、保养及快速响应的零件支持。",
    "Clients": "客户",
    "Trusted by Hong Kong's construction leaders": "香港建筑业领军企业信赖之选",
    "Client logos": "客户标志",
    "What we do": "服务内容",
    "Our Services": "服务范围",
    "From the first drawing to the final dismantle — scaffolding, cranes, site safety technology and consultancy, supplied and supported by one team.": "从第一张图纸到最终拆卸，脚手架、起重机、工地安全技术及咨询服务，全程由同一团队供应与跟进。",
    "Custom hanging access platform suspended beneath a walkway": "悬挂于通道下方的定制吊挂工作平台",
    "Metal scaffolding works": "金属脚手架工程",
    "Sale, rental and design of SCAFOM-RUX metal falsework, formwork, access platforms and noise-barrier scaffolding.": "SCAFOM-RUX 金属支撑架、模板、工作平台及隔音屏障脚手架的销售、租赁及设计。",
    "View service": "服务详情",
    "Red Kroll tower cranes at the City of Dreams construction site": "新濠天地工地上的红色 Kroll 天秤",
    "Tower, crawler, mobile and gantry cranes from Wolffkran and Liebherr — matched to your site and programme.": "Wolffkran 及 Liebherr 的天秤、履带式、移动式及龙门起重机 — 按您的工地需求及工期选配。",
    "AI crane hook monitoring device with camera detail views": "配备摄像头细节画面的 AI 起重机吊钩监测装置",
    "4S-ready safety and green-energy equipment for sale or rental, from tower-crane monitors to pedestrian detection.": "符合 4S 要求的安全与绿色能源设备，可供购买或租用，涵盖天秤监测系统至行人检测装置。",
    "Site team in orange high-visibility vests and hard hats in a safety briefing": "工地团队身穿橙色反光背心及安全帽进行安全简报",
    "Reports and practical advice on crane and scaffolding planning, erection, dismantling and positioning.": "就起重机及脚手架的规划、搭建、拆卸及定位，提供专业报告与实用建议。",
    "Access scaffolding erected around the white tubular steel trusses at Kai Tak Sports Park": "启德体育园白色管状钢桁架四周搭建的通道脚手架",
    "Steel structure manufacturing and bespoke construction requests, handled through one direct line to our team.": "钢结构制造及定制建筑工程，由专人直接跟进。",
    "See all services in detail": "查看全部服务详情",
    "Selected work": "精选项目",
    "Featured Projects": "焦点项目",
    "Two landmark builds that show the range — a world-class sports venue in Kowloon and an integrated resort in Cotai.": "两个地标项目，展现我们的服务实力 — 九龙的世界级体育场馆与路氹的综合度假村。",
    "Aerial view of Kai Tak Sports Park under construction, with the stadium bowl, tower cranes and Kowloon skyline behind": "建设中的启德体育园鸟瞰图，可见体育馆碗形结构、天秤及背后的九龙天际线",
    "Kai Tak, Kowloon · Hong Kong": "香港九龙启德",
    "Kai Tak Sports Park": "启德体育园",
    "Close to 200 tonnes of Proficiency scaffolding supported the construction and maintenance of Hong Kong's newest world-class venue — from the initial build through to internal renovations.": "近 200 吨 Proficiency 脚手架，支持香港最新世界级场馆从建造到内部翻新的建设与维护工程。",
    "What we provided": "我们提供的服务",
    "Access platforms designed for the jacking tower": "为顶升塔量身设计的工作平台",
    "Custom hanging platforms for materials under the walkway": "通道下方运送物料的定制吊挂平台",
    "Access platforms for the portal gantry": "龙门架工作平台",
    "Access platforms for the assembly of the roof trusses": "屋顶桁架组装用工作平台",
    "Red Kroll tower cranes on the City of Dreams construction site in Macau": "澳门新濠天地工地上的红色 Kroll 天秤",
    "Cotai, Macau · Integrated resort": "澳门路氹 · 综合度假村",
    "City of Dreams, Macau": "澳门新濠天地",
    "The City of Dreams integrated resort was built with Kroll tower cranes supplied by Proficiency — part of our overseas crane work across Macau and Europe.": "新濠天地综合度假村以 Proficiency 供应的 Kroll 天秤建成 — 这是我们在澳门及欧洲海外起重机工程的一部分。",
    "Kroll tower cranes for the construction of the integrated resort": "用于兴建综合度假村的 Kroll 天秤",
    "Crane supply supporting the Cotai build programme": "支持路氹建设计划的起重机供应",
    "View the full project gallery": "查看完整项目图库",
    "Our agencies": "代理品牌",
    "Our Partners": "合作伙伴",
    "Exclusive agencies for two partners whose equipment sets the standard in scaffolding and lifting.": "我们独家代理两个合作品牌，其设备为脚手架与吊装行业树立标准。",
    "Only Hong Kong agent": "香港唯一代理",
    "Tower cranes": "天秤",
    "German-Swiss tower crane manufacturer. As the only agent in Hong Kong for Wolffkran, we sell and rent flat-top, A-top and luffing jib cranes — matched to your site, loads and programme.": "德瑞合资天秤制造商。作为 Wolffkran 在香港的唯一代理，我们销售及出租平顶式、A 型塔顶及动臂式天秤 — 按您的工地、载荷需求及工期选配合适型号。",
    "German-Swiss tower crane manufacturer. Flat-top, A-top and luffing jib cranes for sale and rental, matched to your site, loads and programme.": "德瑞合资天秤制造商。提供平顶式、A 型塔顶及动臂式天秤的销售与租赁，按您的工地、载荷需求及工期选配合适型号。",
    "Explore crane sales & rental": "了解起重机销售及租赁",
    "Sole Hong Kong agent": "香港独家代理",
    "Metal scaffolding systems": "金属脚手架系统",
    "German manufacturer of modular metal scaffolding. As sole Hong Kong agent we supply, rent and design with the full SCAFOM-RUX range — from falsework and formwork to access platforms, noise barriers and propping.": "德国模块化金属脚手架制造商。作为香港独家代理，我们供应、出租及设计全系列 SCAFOM-RUX 产品 — 从支撑架、模板到工作平台、隔音屏障及支撑工程，一应俱全。",
    "German metal scaffolding manufacturer. Falsework, formwork, access platforms, noise barriers and propping — supplied, rented and designed for your site.": "德国金属脚手架制造商。支撑架、模板、工作平台、隔音屏障及支撑工程 — 为您的工地供应、出租及设计。",
    "Explore metal scaffolding": "了解金属脚手架",
    "1 day": "1 天",
    "Red and white Wolffkran tower crane beside a high-rise building under construction at The Parisian Macao": "澳门巴黎人建设中的高层建筑旁，红白相间的 Wolffkran 天秤",
    "Track record": "项目业绩",
    "Other project references": "其他项目参考",
    "Hong Kong–Zhuhai–Macao Bridge": "港珠澳大桥",
    "Cross-boundary infrastructure": "跨境基建",
    "Sports venue · Scaffolding & access platforms": "体育场馆 · 脚手架及通道平台",
    "Central Kowloon Bypass": "中九龙绕道",
    "City of Dreams": "新濠天地",
    "TMCLK North Venture Shaft": "TMCLK North Venture Shaft",
    "Tsing Yi Data Centre": "青衣数据中心",
    "Infrastructure · Gantry crane works": "基建 · 龙门起重机工程",
    "Integrated resort · Kroll cranes": "综合度假村 · Kroll 天秤",
    "The Parisian Macao": "澳门巴黎人",
    "Integrated resort · Wolffkran cranes": "综合度假村 · Wolffkran 天秤",
    "MTR Tung Chung East Noise Barriers": "港铁东涌东噪音屏障",
    "Rail · Noise-barrier scaffolding": "铁路 · 隔音屏障脚手架",
    "We aim to provide the best construction support, tailor-fitted to your enquiries — whilst keeping costs in control.": "我们致力于为每位客户量身定制最合适的建筑支持，同时严格控制成本。",
    "Have a site, a drawing or a deadline?": "有工地、图纸或交期？",
    "Send us what you have. You will have a full quotation and method statement within 24 hours.": "把现有资料交给我们，24 小时内即可收到完整报价及施工方案。",
    "WhatsApp us": "通过 WhatsApp 联系我们",
    "Scaffolding, cranes and site safety technology for Hong Kong's construction industry since 2004.": "自 2004 年起，为香港建筑业提供脚手架、起重机及工地安全技术。",
    "Proficiency on LinkedIn": "Proficiency 的 LinkedIn 主页",
    "Proficiency on Facebook": "Proficiency 的 Facebook 主页",
    "Company": "公司",
    "About us": "关于我们",
    "Past projects": "过往项目",
    "Contact us": "联系我们",
    "Unit B, 17/F, Seabright Plaza,": "Seabright Plaza 17 楼 B 室，",
    "9–23 Shell Street, Causeway Bay,": "铜锣湾蚬壳街 9–23 号，",
    "Hong Kong Island, Hong Kong": "香港岛，香港",
    "Proficiency (HK) Ltd. All rights reserved.": "Proficiency (HK) Ltd. 版权所有。",
    "Legal declaration": "法律声明",
    "Terms & conditions": "条款及细则",
    "Replay the intro animation": "重播开场动画",
    "Breadcrumb": "路径",
    "Two decades of scaffolding and cranes in Hong Kong.": "在香港深耕脚手架及起重机二十年。",
    "Proficiency (HK) Limited was established in 2004. Since then we have provided scaffolding and crane services across Hong Kong — and, as the market has changed, added AI construction equipment and site safety consultancy.": "Proficiency (HK) Limited 成立于 2004 年。此后，我们一直在香港提供脚手架及起重机服务 — 随着市场变化，更增设 AI 建筑设备销售及工地安全咨询服务。",
    "Established": "成立",
    "Based": "总部",
    "Causeway Bay, Hong Kong": "香港铜锣湾",
    "Yard": "堆场",
    "Shek Kong, New Territories": "新界石岗",
    "Our story": "我们的故事",
    "Quick and safe action, since 2004.": "自 2004 年起，始终坚持效率与安全并重。",
    "Proficiency (HK) Limited was first established in 2004, with most of our operations in Hong Kong. We have provided scaffolding and crane services for over 20 years — and as the market has changed, we have added the sale of AI construction products and site safety consultations.": "Proficiency (HK) Limited 于 2004 年成立，业务主要集中于香港。我们提供脚手架及起重机服务超过 20 年 — 随着市场转变，我们增设 AI 建筑产品销售及工地安全咨询服务。",
    "Our team of trained professionals has worked in the industry alongside its growth. We are known for affordable scaffolding solutions and crane sales, without ever compromising on the quality of our work.": "我们的专业团队与行业一同成长。我们以价格实惠的脚手架方案及起重机销售著称，从不牺牲工程质量。",
    "We believe in quick and safe action, and we work to give every enquiry the best outcome we can offer. Quotations and detailed scaffolding method statements are provided within 24 hours of enquiry, for both small and large-scale projects.": "我们秉持快捷而安全的行动原则，致力于为每个咨询争取最佳结果。无论项目大小，我们均于收到咨询后 24 小时内提供报价及详细的脚手架施工方案。",
    "See what we do": "了解我们的服务",
    "Yellow gantry crane and blue lifting platform at work inside a tunnel on the Central Kowloon Bypass project": "中九龙绕道项目隧道内作业的黄色龙门起重机及蓝色升降平台",
    "Gantry crane used in the construction of the Central Kowloon Bypass.": "中九龙绕道建造工程所使用的龙门起重机。",
    "How we work": "我们的工作方式",
    "Three commitments, on every job.": "每项工程，我们都坚守三项承诺。",
    "The principles in our original charter still shape how we quote, plan and deliver work today.": "创立时定下的宗旨，至今仍是我们报价、规划及施工的准则。",
    "Quick and safe action": "效率与安全并重",
    "Safety leads every decision, from the first method statement to the final dismantle. We move quickly — and we move safely.": "从第一份施工方案到最终拆卸，安全始终是每个决定的首要考量。我们行动迅速，但绝不牺牲安全。",
    "Quality without the premium": "优质而不昂贵",
    "Affordable scaffolding solutions and crane sales, without compromising on the quality of work we deliver on site.": "脚手架方案及起重机售价实惠，同时绝不牺牲工地施工质量。",
    "Clear, fast answers": "回复清晰迅速",
    "Quotations and detailed scaffolding method statements within 24 hours of your enquiry — whatever the scale of the project.": "无论项目规模大小，均于咨询后 24 小时内提供报价及详细的脚手架施工方案。",
    "Representing the best in the industry.": "代理业界顶尖品牌。",
    "We are the exclusive Hong Kong agent for two manufacturers whose equipment sets the standard in scaffolding and lifting.": "我们是两个设备制造商的香港独家代理，其产品为脚手架及吊装行业树立标准。",
    "Tower cranes · Germany / Switzerland": "天秤 · 德国 / 瑞士",
    "German-Swiss tower crane manufacturer. We are the only agent in Hong Kong for Wolffkran cranes, selling and renting flat-top, A-top and luffing jib cranes for projects across the region.": "德瑞合资天秤制造商。我们是 Wolffkran 天秤在香港的唯一代理，为区内项目销售及出租平顶式、A 型塔顶及动臂式天秤。",
    "Metal scaffolding systems · Germany": "金属脚手架系统 · 德国",
    "German manufacturer of modular metal scaffolding systems. As sole Hong Kong agent, we supply, rent and design with the full SCAFOM-RUX range — from falsework and formwork to access platforms, noise-barrier scaffolding and item propping.": "德国模块化金属脚手架系统制造商。作为香港独家代理，我们供应、出租及设计全系列 SCAFOM-RUX 产品 — 从支撑架、模板到工作平台、隔音屏障脚手架及构件支撑。",
    "Metal scaffolding services": "金属脚手架服务",
    "Leadership": "管理团队",
    "Meet our main experts.": "认识我们的核心专家。",
    "A small senior team with deep experience in construction, drafting and yard operations.": "一支精干的资深团队，在建筑、绘图及堆场运营方面拥有丰富经验。",
    "Chief Executive Officer": "首席执行官",
    "Having served in the construction industry for over 50 years, Richard leads Proficiency with expertise, vision and integrity. He is the first point of contact for quotations and new enquiries.": "Richard 在建筑业服务超过 50 年，凭借专业、远见及诚信领导 Proficiency。报价及新项目咨询，均由他亲自接洽。",
    "Head Draftsman": "首席绘图员",
    "Originally trained in architecture, Harry brings a designer's perspective to our team — and the insight that keeps pushing us to new heights. He leads our drawing office and handles WhatsApp enquiries.": "Harry 建筑系出身，为团队注入设计师的视角，并以敏锐洞察力推动我们精益求精。他主管绘图部，同时处理 WhatsApp 咨询。",
    "Yard Manager": "堆场经理",
    "John has seen every high and low of the company and has always stayed by our side, making sure all work is managed properly and with care from our Shek Kong yard.": "John 见证公司的起起落落，一直与我们并肩，确保石岗堆场的所有工作均妥善、用心管理。",
    "Proficiency site team in orange high-visibility clothing and hard hats listening to a safety briefing": "Proficiency 工地团队身穿橙色反光衣及安全帽聆听安全简报",
    "Site safety briefing, Hong Kong.": "香港工地安全简报。",
    "On site": "工地现场",
    "Briefed before every lift.": "每次吊装前，先做安全简报。",
    "Site briefings come first: our crews, supervisors and clients align on method and safety before every lift and every erection.": "工地简报先行：每次吊装及搭建前，我们的团队、主管及客户均会就施工方法及安全达成共识。",
    "Method statement with every quotation": "每份报价均附施工方案",
    "Quick and safe action on every job": "每项工程，效率与安全并重",
    "One direct line to the people running the work": "直接联系项目负责人，无需层层转接",
    "Scaffolding, crane and construction services in Hong Kong": "香港脚手架、起重机及建筑服务",
    "Scaffolding, cranes, site safety technology and consultancy — specified, supplied and supported by one team.": "脚手架、起重机、工地安全技术及咨询服务 — 由同一团队负责选型、供应与售后支持。",
    "Quotations": "报价",
    "within 24 hours": "24 小时内",
    "Drawings & method statements": "图纸及施工方案",
    "included": "已包括",
    "Mobilisation": "进场",
    "from 1 day after confirmation*": "确认后最快 1 天起*",
    "Services sections": "服务章节",
    "On this page": "本页内容",
    "Cranes": "起重机",
    "AI equipment": "AI 设备",
    "Consultations": "咨询服务",
    "FAQ": "常见问题",
    "Custom steel hanging platform suspended beside scaffold tubes on a building site": "建筑工地脚手架管旁悬挂的定制钢制吊挂平台",
    "A custom hanging platform, designed and supplied for access beneath a walkway.": "专为通道下方通行而设计及供应的定制吊挂平台。",
    "As sole Hong Kong agent for German scaffolding manufacturer SCAFOM-RUX, we provide every type of metal scaffolding suited to your needs. Send us what you want to build, and we will provide drawings and quotations as soon as possible — within 24 hours.": "作为德国脚手架制造商 SCAFOM-RUX 的香港独家代理，我们供应各类金属脚手架，满足不同工程需求。只要告诉我们您想搭建什么，我们便会尽快提交图纸及报价，一般于 24 小时内完成。",
    "Sale, rental and design of:": "销售、租赁及设计：",
    "Metal falsework and formwork scaffolding": "金属支撑架及模板脚手架",
    "Access platforms": "工作平台",
    "Noise-barrier and item-propping scaffolding": "隔音屏障及构件支撑脚手架",
    "Any other type suited to your request": "其他符合您需求的类型",
    "See scaffolding projects": "查看脚手架项目",
    "Red Kroll tower cranes rising beside the City of Dreams resort under construction in Macau": "澳门建设中的新濠天地度假村旁耸立的红色 Kroll 天秤",
    "The construction of City of Dreams, Macau, using Kroll cranes provided by Proficiency.": "澳门新濠天地建设工程，使用 Proficiency 提供的 Kroll 起重机。",
    "Tower crane sales & services": "天秤销售及服务",
    "We are the only agent in Hong Kong for German-Swiss crane manufacturer Wolffkran. We aim to provide the best products at the best prices for your project — with over 30 years of expertise in the sale and use of cranes.": "我们是德瑞天秤制造商 Wolffkran 在香港的唯一代理。凭借超过 30 年天秤销售及应用经验，我们致力于以最实惠的价格，为您的项目提供最合适的产品。",
    "We sell and rent:": "我们销售及出租：",
    "Flat-top and A-top tower cranes": "平顶式及 A 型塔顶天秤",
    "Luffing jib cranes": "动臂式天秤",
    "Crawler and mobile cranes": "履带式及移动式起重机",
    "Gantry cranes": "龙门起重机",
    "Other cranes to suit your needs, on enquiry": "其他配合您需要的起重机，欢迎咨询",
    "See cranes on sale": "查看出售中的天秤",
    "Enquire about crane rental": "咨询起重机租赁",
    "In stock · Shek Kong yard": "现货 · 石岗堆场",
    "Cranes & equipment on sale": "出售中的天秤及设备",
    "Two Liebherr 200 EC-H 10 Litronic tower cranes are in stock at our yard and can be sold to you immediately on enquiry. Rental and other crane types are available on request.": "两台 Liebherr 200 EC-H 10 Litronic 天秤现货存放于我们石岗堆场，一经咨询即可出售。租赁及其他起重机类型也可按需安排。",
    "Liebherr 200 EC-H 10 Litronic tower crane with a white ship in the background at the harbour": "港口背景有一艘白色船只的 Liebherr 200 EC-H 10 Litronic 天秤",
    "Liebherr 200 EC-H 10 Litronic — 2013 unit, in stock at our yard.": "Liebherr 200 EC-H 10 Litronic — 2013 年机组，现货存放于石岗堆场。",
    "In stock · Tower crane": "现货 · 天秤",
    "Manufacturer": "制造商",
    "Year of manufacture": "制造年份",
    "Maximum height": "最大高度",
    "Maximum boom length": "最大臂长",
    "Maximum load (@ 60 m)": "最大载荷（@ 60 米）",
    "Enquire pricing": "咨询价格",
    "Download catalogue": "下载目录",
    "(PDF, 1.1 MB)": "（PDF，1.1 MB）",
    "Yellow Liebherr tower crane against a blue sky with clouds": "蓝天白云下的黄色 Liebherr 天秤",
    "Liebherr 200 EC-H 10 Litronic — 2012 unit, in stock at our yard.": "Liebherr 200 EC-H 10 Litronic — 2012 年机组，现货存放于石岗堆场。",
    "Compare both units.": "比较两台机组。",
    "Liebherr 200 EC-H 10 Litronic® — units in stock at Proficiency (HK) Limited": "Liebherr 200 EC-H 10 Litronic® — Proficiency (HK) Limited 石岗堆场现货",
    "Specification": "规格",
    "Model": "型号",
    "Availability": "供货情况",
    "In stock — immediate sale on enquiry": "现货 — 咨询即可即时出售",
    "Specifications as published for both units. Download the": "以上规格按两台机组的原厂公布资料列示。下载",
    "manufacturer catalogue (PDF)": "制造商目录（PDF）",
    "for full load charts and dimensions.": "查阅完整载荷图表及尺寸。",
    "AI lifting hook monitoring device with camera detail views on a light background": "浅色背景上的 AI 吊钩监测装置及摄像头细节画面",
    "AI-assisted lifting technology for tower crane operations.": "用于天秤作业的 AI 辅助吊装技术。",
    "Alongside the new 4S regulation that is raising the bar for site safety, we offer AI construction equipment that can help you comply with those safety requirements. Equipment is available for sale or rental, and we can source other products to suit your request.": "配合提高工地安全标准的新 4S 规定，我们提供各类 AI 建筑设备，协助您的工地符合相关安全要求。设备可供购买或租用，我们也可按您的要求搜寻其他产品。",
    "Available for sale and rental:": "可供购买及租用：",
    "AI-Lift Tower Crane 4S Monitor System": "AI-Lift 天秤 4S 监测系统",
    "On-vehicle AI Pedestrian Detection System": "车载 AI 行人检测系统",
    "Light tower site energy generators": "灯塔式工地能源发电机",
    "Battery and flywheel systems": "电池及飞轮系统",
    "Other equipment suited to your request": "其他符合您需求的设备",
    "Ask about 4S equipment": "咨询 4S 设备",
    "Site team in orange high-visibility clothing and hard hats in a briefing on site": "身穿橙色反光衣及安全帽的工地团队在工地进行简报",
    "Safety briefings and method statements before work starts on site.": "工地开工前的安全简报及施工方案。",
    "Site consultation services": "工地咨询服务",
    "As a long-standing construction company, we have overseen hundreds of projects that used our services. We can offer proper insight and detailed reports on whether your site planning or safety is up to standard, based on our expertise in the field.": "我们深耕建筑行业多年，经手数百个采用我们服务的项目。凭借丰富的工地经验，我们就您的工地规划及安全措施是否符合标准，提供专业意见及详细报告。",
    "We offer consultations on:": "我们提供以下咨询：",
    "Crane erection, dismantling and positioning with safety in mind": "起重机安装、拆卸及定位的安全考量",
    "Advice on the type of cranes to be used on your project": "按项目需要建议合适的起重机类型",
    "Scaffolding erection, dismantling, design and positioning": "脚手架搭建、拆卸、设计及定位",
    "Book a consultation": "预约咨询",
    "See our track record": "查看我们的项目业绩",
    "Access scaffolding erected around large white tubular steel trusses at Kai Tak Sports Park": "启德体育园大型白色管状钢桁架四周搭建的通道脚手架",
    "Access scaffolding provided for the assembly of Truss C, Kai Tak Sports Park.": "为启德体育园 C 桁架组装提供的通道脚手架。",
    "Custom works & enquiries": "定制工程及咨询",
    "Aside from the services above, we take on customary works — including steel structure manufacturing — and any other custom request related to construction. If your project needs something that is not listed here, talk to us. One direct line to our team is usually the fastest way to find out what is possible.": "除上述服务外，我们也承接定制工程 — 包括钢结构制造 — 以及各类与建筑相关的特殊需求。如果您的项目需要这里未列出的服务，欢迎直接与我们联系；直接联系我们的团队，通常是了解可行方案的最快方式。",
    "Typical requests include:": "常见定制需求包括：",
    "Steel structure manufacturing works": "钢结构制造工程",
    "Bespoke access and hanging platforms": "定制通道及吊挂平台",
    "Other construction requests, assessed on enquiry": "其他建筑需求（个别评估）",
    "Email rk123@pfitnet.com": "电邮 rk123@pfitnet.com",
    "From enquiry to mobilisation.": "从咨询到进场。",
    "A straightforward process built around fast answers and safe starts.": "流程简单清晰，重点在于快速回复、安全开工。",
    "Enquiry": "咨询",
    "Send drawings, a scope description or just a question — by form, email, phone or WhatsApp.": "无论是图纸、工程范围说明，还是一个简单问题，都可通过表格、电邮、电话或 WhatsApp 发给我们。",
    "Quotation & method statement": "报价及施工方案",
    "Full quotations and detailed scaffolding method statements within 24 hours of your enquiry.": "于咨询后 24 小时内提供完整报价及详细的脚手架施工方案。",
    "Order confirmation": "订单确认",
    "We confirm the scope, programme and contract terms in writing before any work begins.": "任何工作开始前，我们以书面确认范围、工期及合同条款。",
    "Services can be initiated as early as 1 day after order confirmation, subject to contract.": "服务最快可于订单确认后 1 天开始，须以合同为准。",
    "* Subject to contract.": "* 须以合同为准。",
    "Questions": "常见问题",
    "Answers before you ask.": "先为您解答。",
    "The things clients most often want to know before sending an enquiry.": "客户在咨询前最常想了解的事项。",
    "Ask us something else": "其他问题，欢迎咨询",
    "How quickly will I receive a quotation?": "我多久会收到报价？",
    "Within 24 hours of your enquiry. For scaffolding projects the quotation comes with a detailed method statement; for crane and equipment enquiries we confirm availability, specification and pricing.": "我们会于收到咨询后 24 小时内回复。脚手架工程报价会附上详细施工方案；起重机及设备咨询则会一并确认供货情况、规格及价格。",
    "How soon can work start?": "最快何时可以开工？",
    "Services can be initiated as early as 1 day after order confirmation, subject to contract. Tell us your programme with your enquiry and we will confirm the earliest start date in our quotation.": "服务最快可于订单确认后 1 天开始，须以合同为准。咨询时请告知您的工期，我们会在报价中确认最早开工日期。",
    "Which manufacturers do you represent?": "你们代理哪些制造商？",
    "We are the sole Hong Kong agent for German scaffolding provider SCAFOM-RUX, and the only agent in Hong Kong for crane manufacturer Wolffkran (Germany/Switzerland).": "我们是德国脚手架供应商 SCAFOM-RUX 的香港独家代理，亦是起重机制造商 Wolffkran（德国／瑞士）的香港唯一代理。",
    "What cranes can you supply?": "你们可供应哪些起重机？",
    "Flat-top and A-top tower cranes, luffing jib cranes, crawler and mobile cranes, gantry cranes and other types on request. Two Liebherr 200 EC-H 10 Litronic tower cranes are currently in stock at our yard — see": "平顶式及 A 型塔顶天秤、动臂式天秤、履带式及移动式起重机、龙门起重机，以及其他可按要求提供的类型。两台 Liebherr 200 EC-H 10 Litronic 天秤现正存放于我们的石岗堆场 — 请参阅",
    "cranes on sale": "出售中的天秤",
    "Do you help with 4S regulation compliance?": "你们是否协助符合 4S 规定？",
    "Yes. We supply and rent AI construction equipment that helps sites meet the new 4S safety requirements, including tower-crane monitor systems, on-vehicle pedestrian detection, light tower energy generators and battery or flywheel systems.": "是。我们供应及出租协助工地符合新 4S 安全要求的 AI 建筑设备，包括天秤监测系统、车载行人检测、灯塔式能源发电机及电池或飞轮系统。",
    "Where do you work?": "你们的业务覆盖哪些地区？",
    "Our operations are based in Hong Kong. We have also delivered projects in Macau and Europe, including crane supply for the City of Dreams and The Parisian Macao.": "我们的业务以香港为基地，亦曾在澳门及欧洲交付项目，包括为新濠天地及澳门巴黎人供应起重机。",
    "Scaffolding and crane project gallery in Hong Kong": "香港脚手架及起重机项目图库",
    "Scaffolding, crane and access works across Hong Kong, Macau and Europe — from Kai Tak Sports Park to the City of Dreams.": "遍及香港、澳门及欧洲的脚手架、起重机及通道工程 — 从启德体育园到新濠天地。",
    "featured photographs": "精选照片",
    "Hong Kong · Macau · Europe": "香港 · 澳门 · 欧洲",
    "Project locations": "项目地点",
    "Scaffolding · Cranes": "脚手架 · 起重机",
    "Work shown": "展示工程",
    "Filter projects": "筛选项目",
    "Filter projects by type": "按类型筛选项目",
    "All": "全部",
    "Overseas": "海外",
    "Showing 15 of 15 projects — All projects": "显示 15 个项目中的 15 个 — 全部项目",
    "View larger: Truss Jacking Tower access scaffold, Kai Tak Sports Park": "查看大图：启德体育园桁架顶升塔通道脚手架",
    "Truss Jacking Tower access scaffold — Kai Tak Sports Park": "桁架顶升塔通道脚手架 — 启德体育园",
    "Provision of our scaffolding for the Truss Jacking Tower at Kai Tak Sports Park.": "为启德体育园桁架顶升塔提供脚手架。",
    "Steel scaffolding tower built around a temporary jacking structure for roof trusses": "围绕屋顶桁架临时顶升结构搭建的钢制脚手架塔",
    "View larger": "查看大图",
    "Truss Jacking Tower access scaffold": "桁架顶升塔通道脚手架",
    "Kai Tak Sports Park · Scaffolding": "启德体育园 · 脚手架",
    "View larger: The Parisian Macao, Wolffkran tower crane": "查看大图：澳门巴黎人 Wolffkran 天秤",
    "The Parisian Macao — Wolffkran tower crane": "澳门巴黎人 — Wolffkran 天秤",
    "Construction of The Parisian Macao using Wolffkran cranes provided by Proficiency.": "澳门巴黎人建设工程，使用 Proficiency 提供的 Wolffkran 起重机。",
    "Red and white Wolffkran tower crane beside a high-rise building under construction": "建设中的高层建筑旁，红白相间的 Wolffkran 天秤",
    "Cotai, Macau · Cranes": "澳门路氹 · 起重机",
    "View larger: Hanging platform under the walkway, Kai Tak Sports Park": "查看大图：启德体育园通道下的吊挂平台",
    "Hanging platform under the walkway — Kai Tak Sports Park": "通道下的吊挂平台 — 启德体育园",
    "Custom hanging platform for maintenance under the walkway at Kai Tak Sports Park.": "启德体育园通道下作维护用途的定制吊挂平台。",
    "Scaffolding and hanging platform installed beneath a steel walkway structure": "安装于钢制通道结构下方的脚手架及吊挂平台",
    "Hanging platform under the walkway": "通道下的吊挂平台",
    "View larger: City of Dreams, Macau, Kroll cranes": "查看大图：澳门新濠天地 Kroll 起重机",
    "City of Dreams, Macau — Kroll cranes": "澳门新濠天地 — Kroll 起重机",
    "The construction of the City of Dreams in Macau using Kroll cranes provided by Proficiency.": "澳门新濠天地建设工程，使用 Proficiency 提供的 Kroll 起重机。",
    "View larger: Kai Tak Sports Park under construction, aerial view": "查看大图：建设中的启德体育园鸟瞰图",
    "Kai Tak Sports Park under construction": "建设中的启德体育园",
    "Close to 200 tonnes of Proficiency scaffolding material was supplied for the construction and maintenance of Kai Tak Sports Park.": "为启德体育园的建造及维护供应近 200 吨 Proficiency 脚手架材料。",
    "Aerial view of the Kai Tak Sports Park stadium bowl under construction with tower cranes and Kowloon behind": "建设中的启德体育园体育馆碗形结构鸟瞰图，天秤与九龙景色尽收眼底",
    "Close to 200 tonnes of Proficiency scaffolding material was supplied for the construction and maintenance of the venue.": "为场馆的建造及维护供应近 200 吨 Proficiency 脚手架材料。",
    "Kai Tak, Kowloon · Scaffolding": "九龙启德 · 脚手架",
    "View larger: City of Dreams, Kroll tower cranes": "查看大图：新濠天地 Kroll 天秤",
    "City of Dreams — Kroll tower cranes": "新濠天地 — Kroll 天秤",
    "Kroll tower cranes on the City of Dreams construction site, Cotai, Macau.": "澳门路氹新濠天地工地上的 Kroll 天秤。",
    "Tall red Kroll tower cranes against a blue sky beside the City of Dreams tower": "新濠天地大楼旁，蓝天下的高耸红色 Kroll 天秤",
    "City of Dreams — tower cranes": "新濠天地 — 天秤",
    "Kroll tower cranes on the City of Dreams construction site in Cotai, Macau.": "澳门路氹新濠天地工地上的 Kroll 天秤。",
    "View larger: Gantry crane provided to a sub-contractor": "查看大图：提供给分包商的龙门起重机",
    "Gantry crane provided to a sub-contractor": "提供给分包商的龙门起重机",
    "Provision of a gantry crane to a sub-contractor on a Hong Kong construction site.": "为香港建筑工地的分包商提供龙门起重机。",
    "Aerial view of a large yellow gantry crane spanning a construction site with workers below": "横跨建筑工地的巨型黄色龙门起重机鸟瞰图，下方有工人",
    "Gantry crane for a sub-contractor": "分包商龙门起重机",
    "Hong Kong · Cranes": "香港 · 起重机",
    "View larger: Tsing Yi Data Centre wall maintenance": "查看大图：青衣数据中心外墙维护",
    "Tsing Yi Data Centre wall maintenance": "青衣数据中心外墙维护",
    "Scaffolding for wall maintenance works at a data centre building in Tsing Yi.": "青衣一栋数据中心大楼外墙维护工程的脚手架。",
    "Multi-level metal scaffolding with green safety netting covering the facade of a building": "多层金属脚手架及绿色安全网覆盖建筑外墙",
    "Tsing Yi · Scaffolding": "青衣 · 脚手架",
    "View larger: Portal Gantry access platform, Kai Tak Sports Park": "查看大图：启德体育园龙门架通道平台",
    "Portal Gantry access platform — Kai Tak Sports Park": "龙门架通道平台 — 启德体育园",
    "Provision of our scaffolding for the Portal Gantry at Kai Tak Sports Park.": "为启德体育园龙门架提供脚手架。",
    "Long yellow-edged access platform suspended beneath roof trusses at Kai Tak Sports Park": "悬挂于启德体育园屋顶桁架下方的长形黄边通道平台",
    "Portal Gantry access platform": "龙门架通道平台",
    "View larger: Reproping works": "查看大图：重新支撑工程",
    "Reproping works": "重新支撑工程",
    "Temporary propping and reproping works using heavy-duty shoring scaffolding.": "使用重型支撑脚手架的临时支撑及重新支撑工程。",
    "Worker in yellow hard hat beside heavy-duty red and grey shoring props and formwork": "戴黄色安全帽的工人站在重型红灰色支撑柱及模板旁",
    "Reproping": "重新支撑",
    "Hong Kong · Scaffolding": "香港 · 脚手架",
    "View larger: Gantry crane used in the construction of the Central Kowloon Bypass": "查看大图：中九龙绕道建造工程使用的龙门起重机",
    "Central Kowloon Bypass — gantry crane": "中九龙绕道 — 龙门起重机",
    "Yellow gantry crane with a blue mechanical arm working inside a tunnel on the Central Kowloon Bypass": "中九龙绕道隧道内作业的黄色龙门起重机及蓝色机械臂",
    "Kowloon · Cranes": "九龙 · 起重机",
    "View larger: Access scaffolding for Truss C assembly, Kai Tak Sports Park": "查看大图：启德体育园 C 桁架组装通道脚手架",
    "Access scaffolding for Truss C — Kai Tak Sports Park": "C 桁架通道脚手架 — 启德体育园",
    "Access scaffolding provided for the assembly of Truss C at Kai Tak Sports Park.": "为启德体育园 C 桁架组装提供的通道脚手架。",
    "Dense steel access scaffolding built around large white tubular trusses during assembly": "组装期间围绕大型白色管状桁架搭建的密集钢制通道脚手架",
    "Access scaffold for Truss C assembly": "C 桁架组装通道脚手架",
    "View larger: MTR Tung Chung East noise barriers": "查看大图：港铁东涌东噪音屏障",
    "MTR Tung Chung East noise barriers": "港铁东涌东噪音屏障",
    "Walkway access and noise-barrier scaffolding for MTR Tung Chung East.": "港铁东涌东的通道及噪音屏障脚手架。",
    "Long steel walkway access scaffold with stairs and a blue sheet along a site hoarding in Tung Chung": "东涌工地围挡旁设有楼梯及蓝色围网的长形钢制通道脚手架",
    "Tung Chung · Scaffolding": "东涌 · 脚手架",
    "View larger: Suspended staircase access": "查看大图：悬挂式楼梯通道",
    "Suspended staircase access": "悬挂式楼梯通道",
    "Suspended staircase access scaffold installed against a building facade.": "安装于建筑外墙的悬挂式楼梯通道脚手架。",
    "Suspended access platform and staircase scaffold fixed to the side of a building": "固定于建筑一侧的悬挂式通道平台及楼梯脚手架",
    "Suspended staircase": "悬挂式楼梯",
    "View larger: TMCLK North Venture Shaft walkway access scaffold": "查看大图：TMCLK North Venture Shaft 通道脚手架",
    "TMCLK — North Venture Shaft walkway access scaffold": "TMCLK — North Venture Shaft 通道脚手架",
    "TMCLK — North Venture Shaft — walkway access scaffold.": "TMCLK — North Venture Shaft — 通道脚手架。",
    "Aerial view of a large reinforced-concrete foundation and shaft construction site": "大型钢筋混凝土基础及竖井建筑工地鸟瞰图",
    "Walkway access scaffold for the North Venture Shaft works.": "North Venture Shaft 工程的通道脚手架。",
    "Planning something similar?": "有类似项目构想？",
    "Tell us about your project. You will have a full quotation and method statement within 24 hours.": "告诉我们您的项目，24 小时内即可收到完整报价及施工方案。",
    "Project image viewer": "项目图片查看器",
    "Close image viewer": "关闭图片查看器",
    "Previous project": "上一个项目",
    "Next project": "下一个项目",
    "Request a scaffolding or crane quotation in Hong Kong": "在香港获取脚手架或起重机报价",
    "We respond to enquiries within 24 hours. Tell us about your site, your drawings or your deadline — by form, phone, email or WhatsApp.": "我们会在 24 小时内回复。欢迎通过表格、电话、电邮或 WhatsApp，告诉我们您的工地情况、图纸或交期。",
    "Response time": "回复时间",
    "Within 24 hours": "24 小时内",
    "Office hours": "办公时间",
    "Mon–Fri 10:00–18:00 · Sat 10:00–13:00": "周一至五 10:00–18:00 · 周六 10:00–13:00",
    "Request a quotation and contact details": "获取报价及联系资料",
    "Fields marked": "标有",
    "are required. Everything else helps us quote faster, but is optional.": "的字段为必填项。其他资料有助于我们更快报价，属选填。",
    "Leave this field empty:": "请将此栏留空：",
    "Full name *": "姓名 *",
    "e.g. Chan Tai Man": "例如：陈大文",
    "Please enter your name.": "请输入您的姓名。",
    "(optional)": "（选填）",
    "Company or organisation": "公司或机构",
    "Phone": "电话",
    "Email *": "电邮 *",
    "Please enter a valid email address.": "请输入有效的电邮地址。",
    "What do you need? *": "您需要哪项服务？*",
    "Select a service": "请选择服务",
    "Metal scaffolding — sale, rental or design": "金属脚手架 — 销售、租赁或设计",
    "Crane purchase": "购买起重机",
    "Crane rental": "租用起重机",
    "AI construction equipment / 4S": "AI 建筑设备 / 4S",
    "Site consultation": "工地咨询",
    "Custom works / other": "定制工程 / 其他",
    "Please choose the service you need.": "请选择您需要的服务。",
    "Required on site": "要求进场时间",
    "Not sure yet": "尚未确定",
    "As soon as possible": "尽快",
    "Within 1 month": "1 个月内",
    "In 1–3 months": "1–3 个月内",
    "Just planning / budgeting": "仅在规划／预算阶段",
    "Subject": "主题",
    "e.g. Liebherr 200 EC-H — 2013 unit": "例如：Liebherr 200 EC-H — 2013 年机组",
    "Project location": "项目地点",
    "District or site address": "地区或工地地址",
    "Your enquiry *": "咨询内容 *",
    "Tell us about the scope, drawings, loads or equipment you need — the more detail, the faster we can quote.": "请简述工程范围、图纸、载荷或所需设备 — 资料越详细，我们越能快速报价。",
    "Please tell us a little more (at least 10 characters).": "请提供更多资料（至少 10 个字符）。",
    "I agree that Proficiency (HK) Limited may contact me about this enquiry. My details will not be used for anything else. *": "我同意 Proficiency (HK) Limited 就此咨询与我联系。我的个人资料不会作其他用途。*",
    "Please confirm we may contact you about this enquiry.": "请确认我们可就此次咨询与您联系。",
    "Send enquiry": "提交咨询",
    "We reply within 24 hours. Prefer WhatsApp? Message Harry Kwan on": "我们会在 24 小时内回复。如偏好 WhatsApp，可联系 Harry Kwan：",
    "Your enquiry is ready to send": "咨询已准备就绪",
    "Open email again": "再次打开电邮",
    "Send via WhatsApp": "通过 WhatsApp 发送",
    "Contact information": "联系资料",
    "Call us": "致电我们",
    "General enquiries": "一般咨询",
    "Monday–Friday 10:00–18:00": "星期一至五 10:00–18:00",
    "(lunch break 13:00–14:00)": "（午休 13:00–14:00）",
    "Saturday 10:00–13:00": "星期六 10:00–13:00",
    "Email us": "电邮联系",
    "Richard Kwan, Chief Executive Officer": "Richard Kwan，首席执行官",
    "Harry Kwan, Head Draftsman (cc)": "Harry Kwan，首席绘图员（抄送）",
    "Harry Kwan, Head Draftsman": "Harry Kwan，首席绘图员",
    "Connect": "社交媒体",
    "Locations": "地点",
    "Office and yard.": "办公室与堆场。",
    "Our office is in Causeway Bay, Hong Kong Island. Cranes and scaffolding stock are held at our Shek Kong yard in the New Territories.": "办公室位于香港岛铜锣湾；起重机及脚手架存货则存放于新界石岗堆场。",
    "Office — Causeway Bay": "办公室 — 铜锣湾",
    "Seabright Plaza, 9–23 Shell Street": "Seabright Plaza，蚬壳街 9–23 号",
    "Load map": "加载地图",
    "Load office map": "加载办公室地图",
    "Map showing the Proficiency (HK) Limited office at Seabright Plaza, Causeway Bay": "显示 Proficiency (HK) Limited 铜锣湾 Seabright Plaza 办公室的地图",
    "Open in Google Maps": "在 Google 地图打开",
    "Open office location in Google Maps": "在 Google 地图打开办公室位置",
    "Unit B, 17/F, Seabright Plaza, 9–23 Shell Street, Causeway Bay, Hong Kong Island, Hong Kong.": "香港岛铜锣湾蚬壳街 9–23 号 Seabright Plaza 17 楼 B 室。",
    "Monday–Friday 10:00–18:00 (lunch 13:00–14:00) · Saturday 10:00–13:00.": "星期一至五 10:00–18:00（午休 13:00–14:00）· 星期六 10:00–13:00。",
    "Warehouse — Shek Kong": "仓库 — 石岗",
    "No. 3 Kam Tin Road, Shek Kong": "石岗锦田公路 3 号",
    "Load warehouse map": "加载仓库地图",
    "Map showing the Proficiency (HK) Limited warehouse at Kam Tin Road, Shek Kong": "显示 Proficiency (HK) Limited 石岗锦田公路仓库的地图",
    "Open warehouse location in Google Maps": "在 Google 地图打开仓库位置",
    "No. 3 Kam Tin Road, Shek Kong, New Territories, Hong Kong.": "香港新界石岗锦田公路 3 号。",
    "Working hours: irregular — please call ahead before visiting.": "办公时间不定 — 到访前请先致电。",
    "Prefer to talk it through?": "想直接和我们聊聊？",
    "Call the office or message us on WhatsApp. If we are on site, leave a message and we will call you back.": "欢迎致电办公室或通过 WhatsApp 留言。如我们正在工地未能接听，请留下信息，我们会尽快回复。",
    "Call +852 2660 6547": "致电 +852 2660 6547",
    "Page not found": "找不到页面",
    "This page has been dismantled.": "此页面已被拆卸。",
    "The page you were looking for has moved or no longer exists. Try one of these instead:": "您寻找的页面已迁移或不再存在。请改为浏览以下页面：",
    "Back to home": "返回主页",
    "Our services": "服务范围",
    "Switch to dark mode": "切换至深色模式",
    "Switch to light mode": "切换至浅色模式",
    "Light": "浅色",
    "Dark": "深色",
    "Appearance": "外观",
    "Language": "语言",
    "Language: {name}": "语言：{name}",
    "Close menu": "关闭菜单",
    "Map": "地图",
    "This document is available in English only.": "本文件仅提供英文版本。",
    "Showing {shown} of {total} projects — {label}": "显示 {shown} 个项目中的 {total} 个 — {label}",
    "All projects": "全部项目",
    "Sending enquiry…": "正在发送咨询…",
    "Your email app should now open with your enquiry ready to send to {to} (cc {cc}). If nothing opened, use the buttons below.": "您的电邮应用现在应已打开，并载有准备发送至 {to}（抄送 {cc}）的咨询。如未打开，请使用下方按钮。",
    "Enquiry prepared — send it from your email app": "咨询已准备好 — 请从您的电邮应用发送",
    "Enquiry sent — thank you, {name}.": "咨询已发送 — 感谢 {name}。",
    "Enquiry sent — thank you.": "咨询已发送 — 感谢。",
    "We have received your enquiry and will respond within 24 hours. For anything urgent, call +852 2660 6547 or message us on WhatsApp.": "我们已收到您的咨询，并会于 24 小时内回复。如有急事，请致电 +852 2660 6547 或通过 WhatsApp 发送消息给我们。",
    "Chat on WhatsApp": "通过 WhatsApp 聊天",
    "Name:": "姓名：",
    "Company:": "公司：",
    "Email:": "电邮：",
    "Phone:": "电话：",
    "Service needed:": "所需服务：",
    "Subject:": "主题：",
    "Project location:": "项目地点：",
    "Required on site:": "要求进场时间：",
    "Message:": "咨询内容：",
    "— Sent from pfitnet.com contact form": "— 由 pfitnet.com 联系表单发送",
    "Hello Proficiency (HK) Ltd.,": "Proficiency (HK) Ltd. 您好：",
    "[Quotation request]": "[报价咨询]",
    "Enquiry about: {crane}": "咨询关于：{crane}",
    "Crane enquiry — {crane}": "起重机咨询 — {crane}",
    "Scaffolding and tower cranes for Hong Kong's builders.": "为香港建筑业提供金属脚手架及起重机。",
    "Proficiency (HK) Limited supplies, rents and designs metal scaffolding, sells and rents tower cranes, and provides AI construction equipment and site consultations to contractors and developers across Hong Kong. Established in 2004, we are the sole Hong Kong agent for German scaffolding manufacturer SCAFOM-RUX and the only Hong Kong agent for German-Swiss crane maker Wolffkran.": "Proficiency (HK) Limited 为香港各地承建商及开发商供应、出租及设计金属脚手架，销售及出租起重机，并提供 AI 建筑设备及工地咨询服务。我们于 2004 年成立，是德国脚手架制造商 SCAFOM-RUX 的香港独家代理，亦是德瑞起重机制造商 Wolffkran 的香港唯一代理。",
    "Three commitments, from enquiry to dismantle.": "从咨询到拆卸，三项承诺。",
    "A quotation within 24 hours": "24 小时内提供报价",
    "Send a drawing, a site description or a photo. We reply with a priced quotation and a detailed scaffolding method statement within 24 hours — for a single platform or a full façade.": "只需发送图纸、工地简介或照片。无论是单一工作平台还是整幅外墙，我们均于 24 小时内回复报价及详细的脚手架施工方案。",
    "Safety planned into every job": "每项工程，安全由规划开始",
    "Every quotation includes a method statement, so safety measures are priced and planned before work starts — not added on site.": "每份报价均附施工方案，安全措施在动工前已纳入报价及规划，而非到场后才补上。",
    "A direct line to the people in charge": "直接联系项目负责人",
    "You deal directly with the people running your job — Richard for quotations, Harry for drawings and John at our Shek Kong yard.": "您直接与负责工程的团队沟通 — Richard 负责报价，Harry 负责图纸，John 驻守石岗堆场。",
    "Proof": "实证",
    "Twenty years of work you can check.": "二十年工程，有据可查。",
    "Figures, projects and client names that a buyer can verify before getting in touch.": "买家可在联系前核实的数字、项目及客户名称。",
    "Experience": "经验",
    "Quotation turnaround": "报价时间",
    "Exclusive agencies": "独家代理",
    "SCAFOM-RUX and Wolffkran": "SCAFOM-RUX 及 Wolffkran",
    "in scaffolding and cranes": "脚手架及起重机经验",
    "20+ years": "20+ 年",
    "24 hr": "24 小时",
    "~200 t": "约 200 吨",
    "quotation and method statement": "报价及施工方案",
    "of scaffolding material supplied": "已供应的脚手架材料",
    "Selected projects and clients": "精选项目及客户",
    "Our scaffolding and cranes have supported major builds across Hong Kong and Macau, including Kai Tak Sports Park, the Central Kowloon Bypass, the City of Dreams and The Parisian Macao.": "我们的脚手架及起重机曾支持香港及澳门多项大型工程，包括启德体育园、中九龙绕道、新濠天地及澳门巴黎人。",
    "Clients have included Leighton, Build King, Dragages Hong Kong, Hip Hing, Sun Hung Kai Properties, CRBC and CLP Power.": "客户包括 Leighton、Build King、Dragages Hong Kong、Hip Hing、新鸿基地产、CRBC 及中电。",
    "See past projects": "查看过往项目",
    "Sole Hong Kong agent for SCAFOM-RUX and Wolffkran.": "SCAFOM-RUX 及 Wolffkran 的香港独家代理。",
    "People": "团队",
    "The people you will work with.": "您将会合作的团队。",
    "A senior team with experience across construction, drafting and yard operations — and the people who answer your calls.": "一支资深团队，经验涵盖建筑、绘图及堆场运营 — 也是接听您来电的人。",
    "Richard has served in the construction industry for over 50 years. He leads Proficiency and is the first point of contact for quotations and new enquiries.": "Richard 在建筑业服务超过 50 年，领导 Proficiency，亦是报价及新项目咨询的第一联系人。",
    "Originally trained in architecture, Harry leads our drawing office and handles WhatsApp enquiries.": "Harry 建筑系出身，主管我们的绘图部，并处理 WhatsApp 咨询。",
    "John manages all work from our Shek Kong yard, making sure every job is handled properly and with care.": "John 在我们的石岗堆场统筹所有工作，确保每项工程均妥善、用心处理。",
    "Safety briefings come first on site: our crews, supervisors and clients agree the method and the safety measures before any work starts.": "工地安全简报先行：任何工作开始前，我们的团队、主管及客户均会就施工方案及安全措施达成共识。",
    "Company facts": "公司资料",
    "Company details, in one place.": "公司资料，一目了然。",
    "Legal name": "法定名称",
    "2004, Hong Kong": "2004 年，香港",
    "No. 3 Kam Tin Road, Shek Kong, New Territories, Hong Kong": "香港新界石岗锦田公路 3 号",
    "Website languages": "网站语言",
    "English · 繁體中文 · 简体中文": "English · 繁體中文 · 简体中文",
    "Talk to Richard Kwan.": "联系 Richard Kwan。",
    "Chief Executive Officer · First point of contact for quotations and new enquiries": "首席执行官 · 报价及新项目咨询的第一联系人",
    "Partnership": "合作伙伴",
    "Sole Hong Kong agent for Wolffkran.": "Wolffkran 香港独家代理。",
    "Proficiency (HK) Limited is the sole Hong Kong agent for Wolffkran, the German-Swiss tower crane manufacturer. Buying or renting a Wolffkran crane in Hong Kong starts with us.": "Proficiency (HK) Limited 是德瑞天秤制造商 Wolffkran 的香港独家代理。在香港购买或租用 Wolffkran 天秤，从我们开始。",
    "Principal": "制造商",
    "Origin": "产地",
    "Germany / Switzerland": "德国／瑞士",
    "Territory": "代理地区",
    "Range": "产品范围",
    "Representing Wolffkran in Hong Kong.": "在香港代表 Wolffkran。",
    "Wolffkran is a German-Swiss tower crane manufacturer. As its sole Hong Kong agent, Proficiency (HK) Limited is the direct route for Hong Kong contractors buying or renting Wolffkran tower cranes.": "Wolffkran 是德瑞天秤制造商。作为其香港独家代理，Proficiency (HK) Limited 是香港承建商购买或租用 Wolffkran 天秤的直接途径。",
    "As sole Hong Kong agent we sell and rent flat-top, A-top and luffing jib cranes for projects across the region, bringing over 30 years of expertise in the sale and use of cranes to every job.": "作为香港独家代理，我们为区内项目销售及出租平顶式、A 型塔顶及动臂式天秤，并将超过 30 年天秤销售及应用经验带到每项工程。",
    "Flat-top, A-top and luffing jib cranes for sale and rental": "平顶式、A 型塔顶及动臂式天秤，可供销售及租赁",
    "Matched to your site, loads and programme": "按您的工地、载荷需求及工期选配",
    "Over 30 years of expertise in the sale and use of cranes": "超过 30 年天秤销售及应用经验",
    "Sole agency": "独家代理",
    "What sole agency means for your project.": "独家代理为您的项目带来什么。",
    "Deal directly with the agent": "直接与代理接洽",
    "As the sole Hong Kong agent for Wolffkran, Proficiency handles crane sales and rental enquiries in Hong Kong itself — you deal with us directly, with no middleman between you and the manufacturer.": "作为 Wolffkran 的香港独家代理，Proficiency 直接处理香港的天秤销售及租赁查询 — 您直接与我们接洽，无须经过中间人。",
    "Flat-top, A-top and luffing jib cranes": "平顶式、A 型塔顶及动臂式天秤",
    "The Wolffkran range covers flat-top and A-top tower cranes and luffing jib cranes, available for sale or rental to suit your project.": "Wolffkran 的产品涵盖平顶式及 A 型塔顶天秤，以及动臂式天秤，可按您的项目需要选择销售或租赁。",
    "Matched to your site": "按您的工地选配",
    "Tell us the site, the loads and the programme. With over 30 years of expertise in the sale and use of cranes, we match the right Wolffkran crane to the job — aiming for the best products at the best prices.": "告诉我们工地情况、载荷需求及工期。凭借超过 30 年天秤销售及应用经验，我们为工程选配合适的 Wolffkran 天秤 — 致力于以最实惠的价格提供最合适的产品。",
    "Wolffkran cranes on the record.": "Wolffkran 天秤的项目实绩。",
    "The Parisian Macao, an integrated resort on the Cotai Strip, was constructed using Wolffkran cranes provided by Proficiency.": "位于路氹的综合度假村澳门巴黎人，正是使用 Proficiency 提供的 Wolffkran 天秤建设。",
    "Wolffkran — German-Swiss tower crane manufacturer.": "Wolffkran — 德瑞天秤制造商。",
    "Hong Kong — Proficiency (HK) Limited is the sole agent.": "香港 — Proficiency (HK) Limited 为独家代理。",
    "Flat-top, A-top and luffing jib cranes, for sale and rental.": "平顶式、A 型塔顶及动臂式天秤，可供销售及租赁。",
    "Reference": "项目参考",
    "The Parisian Macao, Macau — Wolffkran cranes provided by Proficiency.": "澳门巴黎人 — Proficiency 提供的 Wolffkran 天秤。"
  }
};

  /* ---------- Per-page titles and meta descriptions ---------- */
  var PAGE_META = {
  "home": {
    "zh-HK": {
      "title": "香港棚架及起重機銷售 | Proficiency (HK)",
      "description": "香港金屬棚架銷售及租賃與起重機經銷商。24 小時內提供報價及施工方法說明書。SCAFOM-RUX 及 Wolffkran 代理。"
    },
    "zh-CN": {
      "title": "香港脚手架及起重机销售 | Proficiency (HK)",
      "description": "香港金属脚手架销售及租赁与起重机经销商。24 小时内提供报价及施工方案。SCAFOM-RUX 及 Wolffkran 代理。"
    }
  },
  "about": {
    "zh-HK": {
      "title": "關於 Proficiency (HK) | 自 2004 年提供棚架及起重機服務",
      "description": "Proficiency (HK) Limited 成立於 2004 年，在香港提供金屬棚架、起重機銷售及租賃、AI 建築設備及工地諮詢服務。"
    },
    "zh-CN": {
      "title": "关于 Proficiency (HK) | 自 2004 年提供脚手架及起重机服务",
      "description": "Proficiency (HK) Limited 成立于 2004 年，在香港提供金属脚手架、起重机销售及租赁、AI 建筑设备及工地咨询服务。"
    }
  },
  "services": {
    "zh-HK": {
      "title": "香港棚架、起重機及工地服務 | Proficiency",
      "description": "香港金屬棚架、天秤銷售及租賃、符合 4S 的 AI 設備、工地諮詢及訂製工程。24 小時內報價。"
    },
    "zh-CN": {
      "title": "香港脚手架、起重机及工地服务 | Proficiency",
      "description": "香港金属脚手架、天秤销售及租赁、符合 4S 的 AI 设备、工地咨询及定制工程。24 小时内报价。"
    }
  },
  "projects": {
    "zh-HK": {
      "title": "香港棚架及起重機項目圖庫 | Proficiency",
      "description": "Proficiency (HK) Limited 在香港、澳門及歐洲的棚架、通道及起重機項目 — 啟德體育園、新濠天地、澳門巴黎人。"
    },
    "zh-CN": {
      "title": "香港脚手架及起重机项目图库 | Proficiency",
      "description": "Proficiency (HK) Limited 在香港、澳门及欧洲的脚手架、通道及起重机项目 — 启德体育园、新濠天地、澳门巴黎人。"
    }
  },
  "contact": {
    "zh-HK": {
      "title": "聯絡我們 — 索取報價 | Proficiency (HK) Limited",
      "description": "聯絡 Proficiency (HK) Limited 查詢棚架、起重機銷售及租賃、AI 設備或工地諮詢。銅鑼灣辦公室、石崗貨場。24 小時回覆。"
    },
    "zh-CN": {
      "title": "联系我们 — 获取报价 | Proficiency (HK) Limited",
      "description": "联系 Proficiency (HK) Limited 咨询脚手架、起重机销售及租赁、AI 设备或工地咨询。铜锣湾办公室、石岗堆场。24 小时回复。"
    }
  },
  "partnership": {
    "zh-HK": {
      "title": "Wolffkran 香港獨家代理 | Proficiency (HK) Limited",
      "description": "Proficiency (HK) Limited 是 Wolffkran 的香港獨家代理 — 平頂式、A 型塔頂及動臂式天秤，銷售及租賃，按您的工地、吊重需要及工期配搭。"
    },
    "zh-CN": {
      "title": "Wolffkran 香港独家代理 | Proficiency (HK) Limited",
      "description": "Proficiency (HK) Limited 是 Wolffkran 的香港独家代理 — 平顶式、A 型塔顶及动臂式天秤，销售及租赁，按您的工地、载荷需求及工期选配。"
    }
  },
  "404": {
    "zh-HK": {
      "title": "找不到頁面 — Proficiency (HK) Limited",
      "description": "您尋找的頁面已搬遷或不再存在。歡迎瀏覽 Proficiency (HK) Limited 的香港棚架、起重機銷售及租賃服務。"
    },
    "zh-CN": {
      "title": "找不到页面 — Proficiency (HK) Limited",
      "description": "您寻找的页面已迁移或不再存在。欢迎浏览 Proficiency (HK) Limited 的香港脚手架、起重机销售及租赁服务。"
    }
  }
};

  var currentLang = root.getAttribute("data-lang");
  if (LANGS.indexOf(currentLang) === -1) currentLang = "en";
  var currentTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  var listeners = [];

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function trimNorm(s) { return String(s).replace(/\s+/g, " ").trim(); }

  function tr(key, vars) {
    var dict = DICT[currentLang];
    var out = dict && Object.prototype.hasOwnProperty.call(dict, key) && dict[key] != null ? dict[key] : key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        out = out.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return out;
  }

  /* ---------- DOM translation with original-text memory ---------- */
  var textStore = typeof WeakMap === "function" ? new WeakMap() : null;
  var attrStore = typeof WeakMap === "function" ? new WeakMap() : null;
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, CODE: 1, PRE: 1, SVG: 1 };
  var ATTRS = ["alt", "aria-label", "placeholder", "title", "data-title", "data-caption"];

  function translateText(node) {
    if (!textStore) return;
    var rec = textStore.get(node);
    if (!rec) {
      var orig = node.nodeValue;
      var key = trimNorm(orig);
      rec = { orig: orig, key: key };
      textStore.set(node, rec);
    }
    if (!rec.key) return;
    if (currentLang === "en") {
      if (node.nodeValue !== rec.orig) node.nodeValue = rec.orig;
      return;
    }
    var dict = DICT[currentLang];
    if (!dict || !Object.prototype.hasOwnProperty.call(dict, rec.key) || dict[rec.key] == null) {
      if (node.nodeValue !== rec.orig) node.nodeValue = rec.orig;
      return;
    }
    var m = rec.orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
    node.nodeValue = (m ? m[1] : "") + dict[rec.key] + (m ? m[3] : "");
  }

  function translateAttr(el, attr) {
    if (!attrStore) return;
    var map = attrStore.get(el);
    if (!map) { map = {}; attrStore.set(el, map); }
    if (!Object.prototype.hasOwnProperty.call(map, attr)) map[attr] = el.getAttribute(attr);
    var orig = map[attr];
    if (orig == null) return;
    var key = trimNorm(orig);
    var out = orig;
    if (currentLang !== "en") {
      var dict = DICT[currentLang];
      if (dict && Object.prototype.hasOwnProperty.call(dict, key) && dict[key] != null) out = dict[key];
    }
    if (el.getAttribute(attr) !== out) el.setAttribute(attr, out);
  }

  function walk(node) {
    if (node.nodeType === 3) {
      var p = node.parentNode;
      if (!p || p.nodeType !== 1) return;
      if (p.getAttribute("aria-hidden") === "true") return;
      translateText(node);
      return;
    }
    if (node.nodeType !== 1) return;
    if (SKIP_TAGS[node.tagName]) return;
    if (node.hasAttribute("data-i18n-skip") || node.hasAttribute("data-i18n-dynamic")) return;
    if (node.getAttribute("aria-hidden") === "true") return;
    for (var i = 0; i < ATTRS.length; i++) {
      if (node.hasAttribute(ATTRS[i])) translateAttr(node, ATTRS[i]);
    }
    for (var child = node.firstChild; child; child = child.nextSibling) walk(child);
  }

  /* ---------- Page title / description ---------- */
  var origTitle = document.title;
  var descEl = $('meta[name="description"]');
  var origDesc = descEl ? descEl.getAttribute("content") : "";
  var pageId = document.body ? document.body.getAttribute("data-page") || "" : "";

  function applyPageMeta() {
    var meta = PAGE_META[pageId] && PAGE_META[pageId][currentLang];
    document.title = meta && meta.title ? meta.title : origTitle;
    if (descEl) descEl.setAttribute("content", meta && meta.description ? meta.description : origDesc);
  }

  /* ---------- Theme ---------- */
  var themeColorMeta = $('meta[name="theme-color"]');
  function syncThemeControls() {
    root.setAttribute("data-theme", currentTheme);
    root.style.backgroundColor = currentTheme === "dark" ? "#0e1013" : "#ffffff";
    root.style.colorScheme = currentTheme;
    if (themeColorMeta) themeColorMeta.setAttribute("content", currentTheme === "dark" ? "#0e1013" : "#ffffff");
    var label = tr(currentTheme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    $$("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-label", label);
    });
    var state = tr(currentTheme === "dark" ? "Dark" : "Light");
    $$("[data-theme-label]").forEach(function (el) { el.textContent = state; });
  }

  function setTheme(theme, persist) {
    currentTheme = theme === "dark" ? "dark" : "light";
    if (persist) {
      try { localStorage.setItem(THEME_KEY, currentTheme); } catch (e) {}
    }
    syncThemeControls();
  }

  $$("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setTheme(currentTheme === "dark" ? "light" : "dark", true);
    });
  });

  /* ---------- Language UI ---------- */
  function syncLangControls() {
    root.setAttribute("data-lang", currentLang);
    root.setAttribute("lang", LANG_INFO[currentLang].htmlLang);
    var code = LANG_INFO[currentLang].code;
    $$("[data-lang-code]").forEach(function (el) { el.textContent = code; });
    $$("[data-lang-option]").forEach(function (btn) {
      var on = btn.getAttribute("data-lang-option") === currentLang;
      if (btn.getAttribute("role") === "menuitemradio") btn.setAttribute("aria-checked", String(on));
      if (btn.hasAttribute("aria-pressed")) btn.setAttribute("aria-pressed", String(on));
    });
    $$(".lang-switch__btn").forEach(function (btn) {
      btn.setAttribute("aria-label", tr("Language: {name}", { name: LANG_INFO[currentLang].name }));
    });
    $$("[data-lang-note]").forEach(function (el) {
      el.textContent = tr("This document is available in English only.");
      el.hidden = currentLang === "en";
    });
  }

  function applyLanguage() {
    walk(document.body);
    applyPageMeta();
    syncLangControls();
    syncThemeControls();
    listeners.forEach(function (fn) {
      try { fn(currentLang); } catch (err) {}
    });
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1 || lang === currentLang) return;
    currentLang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyLanguage();
  }

  $$("[data-lang-option]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-lang-option"));
      var wrap = btn.closest ? btn.closest("[data-lang-switch]") : null;
      if (wrap) {
        wrap.classList.remove("is-open");
        var trigger = $(".lang-switch__btn", wrap);
        if (trigger) {
          trigger.setAttribute("aria-expanded", "false");
          trigger.focus();
        }
      }
    });
  });

  /* Header language dropdown: click / hover / keyboard, mirroring Services. */
  $$("[data-lang-switch]").forEach(function (wrap) {
    var trigger = $(".lang-switch__btn", wrap);
    var menu = $(".lang-switch__menu", wrap);
    if (!trigger || !menu) return;
    var items = $$("[data-lang-option]", menu);
    var closeTimer = null;
    var openedByHover = false;
    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    var open = function () {
      window.clearTimeout(closeTimer);
      wrap.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    };
    var close = function (returnFocus) {
      window.clearTimeout(closeTimer);
      openedByHover = false;
      wrap.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      if (returnFocus) trigger.focus();
    };
    wrap.addEventListener("mouseenter", function () {
      if (canHover.matches) {
        openedByHover = true;
        open();
      }
    });
    wrap.addEventListener("mouseleave", function () {
      if (canHover.matches) closeTimer = window.setTimeout(function () { close(false); }, 160);
    });
    trigger.addEventListener("click", function () {
      if (wrap.classList.contains("is-open")) {
        // A click that follows a hover-open keeps the menu open.
        if (openedByHover) { openedByHover = false; return; }
        close(false);
      } else {
        open();
      }
    });
    document.addEventListener("click", function (e) {
      if (!wrap.contains(e.target)) close(false);
    });
    wrap.addEventListener("keydown", function (e) {
      var active = document.activeElement;
      var idx = items.indexOf(active);
      if (e.key === "Escape") {
        if (wrap.classList.contains("is-open")) { e.preventDefault(); close(true); }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (idx === -1) { open(); if (items[0]) items[0].focus(); }
        else items[(idx + 1) % items.length].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (idx > 0) items[idx - 1].focus();
        else if (idx === 0) trigger.focus();
      } else if (e.key === "Home" && idx !== -1) {
        e.preventDefault();
        items[0].focus();
      } else if (e.key === "End" && idx !== -1) {
        e.preventDefault();
        items[items.length - 1].focus();
      }
    });
    wrap.addEventListener("focusout", function () {
      window.setTimeout(function () {
        if (!wrap.contains(document.activeElement)) close(false);
      }, 0);
    });
  });

  /* ---------- Boot ---------- */
  applyLanguage();

  window.PFI18N = {
    t: tr,
    getLang: function () { return currentLang; },
    setLang: setLang,
    onChange: function (fn) { if (typeof fn === "function") listeners.push(fn); },
    apply: applyLanguage
  };
})();
