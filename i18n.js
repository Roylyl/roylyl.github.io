(() => {
  const STORAGE_KEY = 'roylyl.site.language';
  // The shell changes its URL while this document remains the home page.
  const pageKey = (pathname) => pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  const documentPage = pageKey(location.pathname);
  const normalize = (value) => String(value || '').replace(/\s+/g, ' ').trim();

  const cn = {
    'Open menu': '打开菜单', 'Close menu': '关闭菜单',
    '个人主页': '个人主页',
    '背景音乐仅用于个人非商业展示 · 音乐版权归原权利人所有': '背景音乐仅用于个人非商业展示 · 音乐版权归原权利人所有',
    '学生工程实践者 · 音频产品探索者 · Desk Park乐队吉他手': '学生工程实践者 · 音频产品探索者 · Desk Park乐队吉他手',
    '通过音响展调研，我开始更系统地思考音频产品、技术融合和真实使用场景。': '通过音响展调研，我开始更系统地思考音频产品、技术融合和真实使用场景。',
    '欢迎交流硬件、音频产品和早期项目实践。': '欢迎交流硬件、音频产品和早期项目实践。',
    'About': '关于', 'Experience': '经历', 'Projects': '项目', 'Skills': '技能', 'Philosophy': '理念', 'Music': '音乐', 'Social': '社交媒体', 'Contact': '联系', 'Resume': '简历',
    'Intro': '介绍', 'Value': '产品价值', 'Scenes': '场景', 'Ultrasonic': '定向声', 'Home': '主页',
    'Overview': '概览', 'Engineering': '工程', 'Gallery': '画面', 'SoundShare': '音享贴',
    'Product': '产品', 'Fusion': '技术融合', 'Startup': '创业', 'Future': '未来',
    'HARDWARE · EMBEDDED · ENGINEERING PORTFOLIO': '硬件 · 嵌入式 · 工程作品集',
    'CURRENT FOCUS': '当前重点', 'SECONDARY IDENTITY': '第二身份', 'ABOUT': '关于', 'FEATURED PROJECTS': '精选项目', 'SKILLS': '技能',
    'PRODUCT & ENTREPRENEURSHIP PHILOSOPHY': '产品与创业理念', 'PRODUCT PHILOSOPHY': '产品理念', 'ENTREPRENEURSHIP': '创业理念', 'MY WORKING PRINCIPLE': '我的工作原则',
    'MUSIC · SECONDARY': '音乐 · 第二主线', 'SOCIAL': '社交媒体', 'WECHAT': 'WECHAT', 'DOUYIN': 'DOUYIN', 'WHATSAPP': 'WHATSAPP', 'CONTACT': '联系方式',
    'Embedded': '嵌入式', 'Hardware': '硬件', 'Project Delivery': '项目交付', 'Audio Awareness': '音频感知',
    'VALUE': '产品价值', 'UI SHOWCASE': '界面展示', 'SCENES': '使用场景', 'OVERVIEW': '项目概览', 'ENGINEERING': '工程实现', 'GALLERY': '项目画面',
    'SHORT TERM': '短期', 'MID TERM': '中期', 'LONG TERM': '长期', 'WORKING PRINCIPLE': '工作原则',
    'CURRENT EXPERIENCE': '当前经历', 'INTERNSHIP EXPERIENCE': '实习经历', 'HARDWARE & MARKET RESEARCH': '硬件与市场调研', 'MARKET RESEARCH INTERNSHIP': '市场调研实习', 'HARDWARE INTERNSHIP': '硬件部实习', 'AI AUDIO ALGORITHM INTERNSHIP': 'AI音频算法实习', 'FIRST PCB VALIDATED': '首版PCB已验证',
    'ENGINEERING STATUS': '工程状态', 'VERIFIED': '已验证', 'IMPLEMENTED': '已实现', 'DEVELOPED': '已开发', 'DESIGNED': '已完成设计',
    'Prototype Status': '原型状态', 'CONCEPT FORM · ENGINEERING PROJECT BELOW': '概念形态 · 工程过程见下文',
    '01 · BUILD': '01 · 搭建', '02 · DEBUG': '02 · 调试', '03 · VALIDATE': '03 · 验证'
  };

  const tw = {
    'Open menu': '開啟選單', 'Close menu': '關閉選單',
    '个人主页': '個人首頁',
    '背景音乐仅用于个人非商业展示 · 音乐版权归原权利人所有': '背景音樂僅用於個人非商業展示 · 音樂版權歸原權利人所有',
    '学生工程实践者 · 音频产品探索者 · Desk Park乐队吉他手': '學生工程實踐者 · 音頻產品探索者 · Desk Park樂隊吉他手',
    '通过音响展调研，我开始更系统地思考音频产品、技术融合和真实使用场景。': '透過音響展調研，我開始更系統地思考音頻產品、技術融合和真實使用場景。',
    '欢迎交流硬件、音频产品和早期项目实践。': '歡迎交流硬件、音頻產品和早期項目實踐。',
    '罗宇伦Roy Luo': '羅宇倫Roy Luo',
    '← 罗宇伦Roy Luo': '← 羅宇倫Roy Luo',
    'About': '關於', 'Experience': '經歷', 'Projects': '項目', 'Skills': '技能', 'Philosophy': '理念', 'Music': '音樂', 'Social': '社交媒體', 'Contact': '聯絡', 'Resume': '履歷',
    'Intro': '介紹', 'Value': '產品價值', 'Scenes': '場景', 'Ultrasonic': '定向聲', 'Home': '首頁', 'Overview': '概覽', 'Engineering': '工程', 'Gallery': '畫面', 'SoundShare': '音享貼', 'Product': '產品', 'Fusion': '技術融合', 'Startup': '創業', 'Future': '未來',
    'HARDWARE · EMBEDDED · ENGINEERING PORTFOLIO': '硬件 · 嵌入式 · 工程作品集', 'CURRENT FOCUS': '目前重點', 'SECONDARY IDENTITY': '第二身份', 'ABOUT': '關於', 'FEATURED PROJECTS': '精選項目', 'SKILLS': '技能',
    'PRODUCT & ENTREPRENEURSHIP PHILOSOPHY': '產品與創業理念', 'PRODUCT PHILOSOPHY': '產品理念', 'ENTREPRENEURSHIP': '創業理念', 'MY WORKING PRINCIPLE': '我的工作原則',
    'MUSIC · SECONDARY': '音樂 · 第二主線', 'SOCIAL': '社群媒體', 'WECHAT': 'WECHAT', 'DOUYIN': 'DOUYIN', 'WHATSAPP': 'WHATSAPP', 'CONTACT': '聯絡方式', 'Embedded': '嵌入式', 'Hardware': '硬件', 'Project Delivery': '項目交付', 'Audio Awareness': '音頻感知',
    'VALUE': '產品價值', 'UI SHOWCASE': '介面展示', 'SCENES': '使用場景', 'OVERVIEW': '項目概覽', 'ENGINEERING': '工程實現', 'GALLERY': '項目畫面', 'SHORT TERM': '短期', 'MID TERM': '中期', 'LONG TERM': '長期', 'WORKING PRINCIPLE': '工作原則',
    '查看项目': '查看項目', '联系我': '聯絡我', '硬件/嵌入式': '硬件/嵌入式', '音乐QA': '音樂QA', '简体 · 繁體 · English': '簡體 · 繁體 · English',
    '以工程能力为主线，': '以工程能力為主線，', '把想法做成样机。': '把想法做成樣機。',
    '我是罗宇伦，湖南农业大学卓越工程师学院本科生。当前重点方向是硬件开发、嵌入式系统、样机实现与工程验证。 长期的音乐与音频实践，也让我在延迟、底噪、动态响应和交互体验上保持更敏锐的感知。': '我是羅宇倫，湖南農業大學卓越工程師學院本科生。目前重點方向是硬件開發、嵌入式系統、樣機實現與工程驗證。長期的音樂與音頻實踐，也讓我在延遲、底噪、動態響應和互動體驗上保持更敏銳的感知。',
    '硬件调试、样机搭建、基础PCB设计与系统联调。': '硬件調試、樣機搭建、基礎PCB設計與系統聯調。',
    'DP音乐工作室主理人 · Desk Park乐队吉他手': 'DP音樂工作室主理人 · Desk Park樂隊吉他手',
    '长期乐队演出与音频设备实践，让我能从真实使用场景理解音频产品。': '長期樂隊演出與音頻設備實踐，讓我能從真實使用場景理解音頻產品。',
    '我目前最核心的能力结构。': '我目前最核心的能力結構。',
    '嵌入式开发': '嵌入式開發', '硬件实现': '硬件實現', '项目推进': '項目推進', '音频体验辅助': '音頻體驗輔助',
    '以ESP32为主，进行蓝牙音频、基础控制逻辑与原型功能验证。': '以ESP32為主，進行藍牙音頻、基礎控制邏輯與原型功能驗證。',
    '样机搭建、功放电路实验、硬件调试、系统联调与现场展示。': '樣機搭建、功放電路實驗、硬件調試、系統聯調與現場展示。',
    '能够在学生项目中承担负责人角色，推进分工、验证与展示落地。': '能夠在學生項目中承擔負責人角色，推進分工、驗證與展示落地。',
    '长期乐队演出与设备使用，让我对延迟、底噪、动态响应等更敏感。': '長期樂隊演出與設備使用，讓我對延遲、底噪、動態響應等更敏感。',
    '从功能原型，到可验证的工程项目。': '從功能原型，到可驗證的工程項目。',
    '超声波定向扬声器': '超聲波定向揚聲器',
    '基于ESP32平台推进的定向音频项目，围绕蓝牙音频接收、样机搭建、基础硬件系统与工程验证展开。': '基於ESP32平台推進的定向音頻項目，圍繞藍牙音頻接收、樣機搭建、基礎硬件系統與工程驗證展開。',
    '了解更多': '瞭解更多',
    '音享贴 · LENGHE SoundShare': '音享貼 · LENGHE SoundShare',
    '面向多人蓝牙音频共享场景的轻量化中继设备概念，重点展示产品结构、控制逻辑与多端UI设计。': '面向多人藍牙音頻共享場景的輕量化中繼設備概念，重點展示產品結構、控制邏輯與多端UI設計。',
    '面向工程岗位的能力展示。': '面向工程職位的能力展示。',
    'ESP32、Arduino、ESP-IDF学习实践，进行原型功能验证与基础嵌入式开发。': 'ESP32、Arduino、ESP-IDF學習實踐，進行原型功能驗證與基礎嵌入式開發。',
    '基础PCB设计、硬件调试、样机搭建、功放联调、现场功能验证与展示。': '基礎PCB設計、硬件調試、樣機搭建、功放聯調、現場功能驗證與展示。',
    '嘉立创EDA': '嘉立創EDA',
    '从概念、分工到原型展示的完整推进能力，能在学生项目中承担负责人角色。': '從概念、分工到原型展示的完整推進能力，能在學生項目中承擔負責人角色。',
    '音乐与音频设备实践让我能从用戶视角理解延迟、底噪、动态响应与交互体验。': '音樂與音頻設備實踐讓我能從用戶視角理解延遲、底噪、動態響應與互動體驗。',
    '不为了创新而创新。': '不為了創新而創新。',
    '从真实场景和用户痛点出发，再决定技术方案': '從真實場景和用戶痛點出發，再決定技術方案',
    '避免无意义的参数堆叠和功能堆砌': '避免無意義的參數堆疊和功能堆砌',
    '尊重用户已有设备，尽量创造增量价值而非强制替代': '尊重用戶已有設備，盡量創造增量價值而非強制替代',
    '让多个成熟功能形成协同，而不是简单做功能加法': '讓多個成熟功能形成協同，而不是簡單做功能加法',
    '务实的理想主义。': '務實的理想主義。',
    '先做出用户愿意使用、愿意付费的产品': '先做出用戶願意使用、願意付費的產品',
    '用现金流换取研发自由与更长的技术周期': '用現金流換取研發自由與更長的技術週期',
    '选择巨头动力不足、但足以支撑小团队的细分市场': '選擇巨頭動力不足、但足以支撐小團隊的細分市場',
    '短期务实落地，长期继续探索定向声与空间音频': '短期務實落地，長期繼續探索定向聲與空間音頻',
    '阅读全文 →': '閱讀全文 →',
    '音乐是第二主线，但依然能说明我与音频产品的关系。': '音樂是第二主線，但依然能說明我與音頻產品的關係。',
    '乐队演出/基础音频制作/音色实践': '樂隊演出/基礎音頻製作/音色實踐',
    '我长期进行乐队排练与现场演出，熟悉电吉他、效果器、监听系统和DAW工作流。这些实践也持续反哺我对音频产品、设备交互和真实使用体验的理解。': '我長期進行樂隊排練與現場演出，熟悉電吉他、效果器、監聽系統和DAW工作流。這些實踐也持續反饋我對音頻產品、設備互動和真實使用體驗的理解。',
    '更多联系方式与社交媒体。': '更多聯絡方式與社群媒體。',
    '微信': '微信', '微信号：Roylyl06': '微信號：Roylyl06',
    '用户ID：ROYLYL06': '用戶ID：ROYLYL06',
    '抖音': '抖音', '@Roylyl · 抖音号：luoyulun': '@Roylyl · 抖音號：luoyulun',
    '如果你在寻找硬件/嵌入式方向的实习生，欢迎联系我。': '如果你正在尋找硬件/嵌入式方向的實習生，歡迎聯絡我。',
    '也可以查看我的GitHub、简历与两个项目的完整介绍。': '也可以查看我的GitHub、履歷與兩個項目的完整介紹。',
    '发邮件': '寄送郵件', '下载简历': '下載履歷', '下载简历 ↗': '下載履歷 ↗', '下载三语简历': '下載三語履歷', '下载三语简历 ↗': '下載三語履歷 ↗',
    '角色：项目负责人': '角色：項目負責人', '平台：ESP32': '平台：ESP32', '阶段：第一代Demo': '階段：第一代Demo',
    '角色：产品与交互设计': '角色：產品與互動設計', '形态：蓝牙中继': '形態：藍牙中繼', '阶段：产品概念': '階段：產品概念',
    '产品与交互设计': '產品與互動設計', '蓝牙中继': '藍牙中繼', '产品概念': '產品概念',
    '查看二维码': '查看QR Code', '关闭二维码': '關閉QR Code', '社交媒体二维码': '社群媒體QR Code', '点击播放视频': '點擊播放影片',

    '音享贴': '音享貼', '返回主页': '返回首頁', '查看多端UI': '查看多端UI',
    '一个面向跨生态多人蓝牙音频共享的轻量化中继设备概念。核心目标是让用户在不更换现有蓝牙设备的前提下，低成本完成多人同步听音与可视化控制。': '一個面向跨生態多人藍牙音頻共享的輕量化中繼設備概念。核心目標是讓用戶在不更換現有藍牙設備的前提下，以較低成本完成多人同步聽音與視覺化控制。',
    '它不是替代现有设备，而是打通设备之间的壁垒。': '它不是取代現有設備，而是打通設備之間的壁壘。',
    '跨生态共享': '跨生態共享', '连接手机或平板作为音源，再同步分发到多台蓝牙耳机或音箱。': '連接手機或平板作為音源，再同步分發到多台藍牙耳機或音箱。',
    '磁吸轻量形态': '磁吸輕量形態', '以轻量化硬件中继的思路切入，强调便携、低门槛与快速落地。': '以輕量化硬件中繼的思路切入，強調便攜、低門檻與快速落地。',
    '手动毫秒级校准': '手動毫秒級校準', '通过可视化延迟调节解决不同设备的固有播放时差，适配民用场景。': '透過視覺化延遲調節解決不同設備的固有播放時差，適配日常使用場景。',
    '多端可视化控制': '多端視覺化控制', '支持iPad、iPhone、Android、微信小程序与Apple Watch等交互形态。': '支援iPad、iPhone、Android、微信小程式與Apple Watch等互動形態。',
    '多终端控制界面。': '多終端控制介面。',
    '在这个项目里，UI不是装饰，而是产品逻辑的一部分：设备连接、同步校准、音量控制、状态确认都需要更直观的交互来承载。': '在這個項目裡，UI不是裝飾，而是產品邏輯的一部分：設備連接、同步校準、音量控制、狀態確認都需要更直觀的互動來承載。',
    '大屏控制总览': '大螢幕控制總覽', '适合在更大视图下查看多设备状态与高级设置。': '適合在更大視圖下查看多設備狀態與進階設定。',
    'iOS控制应用': 'iOS控制應用', '基于iOS开发设备连接、音量控制与播放状态管理功能。': '基於iOS開發設備連接、音量控制與播放狀態管理功能。',
    'Android控制应用': 'Android控制應用', '基于Android开发设备连接、音量控制与播放状态管理功能。': '基於Android開發設備連接、音量控制與播放狀態管理功能。',
    '微信小程序UI': '微信小程式UI', '轻量化跨端控制入口': '輕量化跨端控制入口', '适合作为更低门槛的设备控制入口，方便用户快速连接与管理。': '適合作為更低門檻的設備控制入口，方便用戶快速連接與管理。',
    '节点音量控制': '節點音量控制', '在腕上查看与微调不同节点设备的音量状态。': '在手腕上查看與微調不同節點設備的音量狀態。',
    '延迟与同步提示': '延遲與同步提示', '在更轻量的场景里查看双设备同步状态与延迟信息。': '在更輕量的場景裡查看雙設備同步狀態與延遲信息。',
    '围绕真实场景来定义产品价值。': '圍繞真實場景來定義產品價值。',
    '情侣/朋友影音共享': '情侶/朋友影音共享', '多人使用各自耳机同步观影或听音，兼顾私密性与陪伴感。': '多人使用各自耳機同步觀影或聽音，兼顧私密性與陪伴感。',
    '居家/聚会K歌': '居家/聚會K歌', '同时连接耳机与音箱，在监听与氛围之间找到更轻量的平衡。': '同時連接耳機與音箱，在監聽與氛圍之間找到更輕量的平衡。',
    '户外多音箱组网': '戶外多音箱組網', '在露营、团建、骑行等活动中临时搭建同步音响系统。': '在露營、團建、騎行等活動中臨時搭建同步音響系統。',
    '从概念、交互到落地路径，继续打磨。': '從概念、互動到落地路徑，持續打磨。',
    '这个页面展示的是音享贴的产品概念、界面体系与场景逻辑。它与我的工程主页保持连接，但把更完整的产品表达放到了二级页面中。': '這個頁面展示的是音享貼的產品概念、介面體系與場景邏輯。它與我的工程首頁保持連結，但把更完整的產品表達放到了二級頁面中。',
    '查看超声波项目': '查看超聲波項目',

    '项目概览': '項目概覽', '项目定位': '項目定位', '定向音频原型验证': '定向音頻原型驗證',
    '一个围绕定向音频传播展开的工程项目。我在项目中承担负责人角色，关注硬件系统搭建、ESP32功能验证、样机调试与整体推进。': '一個圍繞定向音頻傳播展開的工程項目。我在項目中承擔負責人角色，關注硬件系統搭建、ESP32功能驗證、樣機調試與整體推進。',
    '查看工程细节': '查看工程細節', '通过超声波阵列与相关音频链路，探索“声音更有方向”的实现路径，面向公共展示与个人音频体验场景。': '透過超聲波陣列與相關音頻鏈路，探索「聲音更有方向」的實現路徑，面向公共展示與個人音頻體驗場景。',
    '我的角色': '我的角色', '项目负责人': '項目負責人', '负责整体推进、任务分工与展示沟通，同时参与硬件系统搭建、蓝牙音频功能验证与样机调试。': '負責整體推進、任務分工與展示溝通，同時參與硬件系統搭建、藍牙音頻功能驗證與樣機調試。',
    '当前阶段': '目前階段', '第一代Demo': '第一代Demo', '已完成基础样机开发，实现蓝牙音频接收与基础定向发声，并完成展示与联调验证。': '已完成基礎樣機開發，實現藍牙音頻接收與基礎定向發聲，並完成展示與聯調驗證。',
    '我在工程层面做了什么。': '我在工程層面做了什麼。', '系统与样机': '系統與樣機', '参与超声波定向扬声器系统搭建': '參與超聲波定向揚聲器系統搭建', '进行样机组装、功能验证与现场联调': '進行樣機組裝、功能驗證與現場聯調', '围绕真实展示场景推进可运行Demo': '圍繞真實展示場景推進可運行Demo',
    '嵌入式与控制': '嵌入式與控制', '基于ESP32进行基础功能验证': '基於ESP32進行基礎功能驗證', '围绕蓝牙音频接收进行调试': '圍繞藍牙音頻接收進行調試', '持续学习ESP-IDF与嵌入式开发流程': '持續學習ESP-IDF與嵌入式開發流程',
    '硬件与电路': '硬件與電路', '参与功放电路搭建与基础优化': '參與功放電路搭建與基礎優化', '进行硬件调试与系统联调': '進行硬件調試與系統聯調', '使用嘉立创EDA、KiCad进行基础PCB设计': '使用嘉立創EDA、KiCad進行基礎PCB設計',
    '推进与展示': '推進與展示', '负责项目推进、分工协作与沟通展示': '負責項目推進、分工協作與溝通展示', '完成项目展板、现场展示与答辩支持': '完成項目展板、現場展示與答辯支援', '让项目从概念走向可见的工程样机': '讓項目從概念走向可見的工程樣機',
    '项目相关画面': '項目相關畫面', '项目展板': '項目展板', '团队与样机': '團隊與樣機', '概念形态图': '概念形態圖',

    '做能落地的产品，': '做能落地的產品，', '保留改变未来的野心。': '保留改變未來的野心。',
    '开始阅读': '開始閱讀', '产品不是参数表，而是一个问题被更聪明地解决。': '產品不是參數表，而是一個問題被更聰明地解決。',
    '初创者更适合横向重组，而不是一开始就纵向挑战巨头。': '初創者更適合橫向重組，而不是一開始就縱向挑戰巨頭。',
    '成熟技术重新组合': '成熟技術重新組合',
    '不是简单功能相加': '不是簡單功能相加',
    '从细分场景切入': '從細分場景切入',
    '我更认同一种务实的理想主义。': '我更認同一種務實的理想主義。',
    '短期落地，中期积累，长期押注真正值得探索的方向。': '短期落地，中期積累，長期押注真正值得探索的方向。',
    '把产品做出来': '把產品做出來',
    '把工程能力做深': '把工程能力做深',
    '继续探索前沿音频': '繼續探索前沿音頻',
    'PCB设计、板级验证、硬件调试与系统联调。': 'PCB設計、板級驗證、硬件調試與系統聯調。',
    '以ESP32为主，围绕BLE/A2DP、嵌入式控制与原型功能验证。': '以ESP32為主，圍繞BLE/A2DP、嵌入式控制與原型功能驗證。',
    '硬件与验证': '硬件與驗證', 'PCB设计、样机组装、硬件调试、功能测试与系统联调。': 'PCB設計、樣機組裝、硬件調試、功能測試與系統聯調。',
    '产品与调研': '產品與調研', '结合竞品调研、用户场景分析、多端交互与产品验证推进方案。': '結合競品調研、用戶場景分析、多端互動與產品驗證推進方案。',
    '把工程判断放进真实行业场景。': '把工程判斷放進真實行業場景。', '雷鸟创新': '雷鳥創新', '深圳科创学院': '深圳科創學院', '湖南康通电子股份有限公司': '湖南康通電子股份有限公司',
    'AI AUDIO ALGORITHM INTERNSHIP': 'AI音頻算法實習', 'AI音频算法实习生': 'AI音頻算法實習生', '职能部门调研实习生': '職能部門調研實習生', '硬件部实习': '硬件部實習', '音视频行业 · 硬件实践': '音視頻行業 · 硬件實踐',
    '2026.09 — 2026.12': '2026.09 — 2026.12', '2026.01 — 2026.02': '2026.01 — 2026.02', '2026.06 — 2026.09': '2026.06 — 2026.09',
    '参与智能眼镜音频方向的算法与技术方案研究，围绕AI音频、语音处理及智能穿戴音频场景开展资料调研、技术分析与方案整理；结合实际产品需求，对相关音频算法、开源方案及实现路径进行研究，为后续技术验证与产品方案评估提供支持。': '參與智能眼鏡音頻方向的算法及技術方案研究，圍繞AI音頻、語音處理及智能穿戴音頻場景開展資料調研、技術分析及方案整理；結合實際產品需求，研究相關音頻算法、開源方案及實現路徑，為後續技術驗證及產品方案評估提供支持。',
    '参与消费级新产品前期定义，结合竞品、市场与用户需求开展功能及技术方案调研；对音视频及智能硬件进行拆解、逆向与方案分析，梳理关键器件、功能模块及技术路径；协助测试团队开展算法与产品功能测试，完成数据记录、异常场景复现及问题跟踪。': '參與消費級新產品前期定義，結合競品、市場及使用者需要開展功能及技術方案調研；對音視頻及智能硬件進行拆解、逆向及方案分析，梳理關鍵器件、功能模組及技術路徑；協助測試團隊開展算法及產品功能測試，完成數據記錄、異常情境復現及問題跟進。',
    '同步开展竞品、市场与用户需求分析，参与某新型消费级产品定义；对音视频及智能硬件进行硬件逆向与分析，拆解关键器件、功能模块及技术路径；协助测试部开展算法测试，记录数据、复现异常并跟进问题闭环。': '同步開展競品、市場與用戶需求分析，參與某新型消費級產品定義；對音視頻及智能硬件進行硬件逆向與分析，拆解關鍵器件、功能模組及技術路徑；協助測試部開展演算法測試，記錄數據、復現異常並跟進問題閉環。',
    '围绕音视频产品与智能硬件开展技术和市场调研，把应用场景、硬件参数、技术方案与产品定位放进同一套分析框架。': '圍繞音視頻產品與智能硬件開展技術和市場調研，把應用場景、硬件參數、技術方案與產品定位放進同一套分析框架。',
    '梳理竞品功能、硬件参数与应用场景，形成结构化对比和阶段性结论。': '梳理競品功能、硬件參數與應用場景，形成結構化對比和階段性結論。',
    '记录技术方案与产品定位差异，为后续讨论、方案判断和调研复盘提供依据。': '記錄技術方案與產品定位差異，為後續討論、方案判斷和調研複盤提供依據。',
    '角色：硬件原型/嵌入式与产品设计': '角色：硬件原型/嵌入式及產品設計', '形态：蓝牙音频中继': '形態：藍牙音頻中繼', '阶段：首版PCB已验证': '階段：首版PCB已驗證',
    '跨生态多人蓝牙音频共享硬件原型；已完成首版PCB与板级功能验证，并实现双A2DP、多设备同步及延迟调节。': '跨生態多人藍牙音頻共享硬件原型；已完成首版PCB與板級功能驗證，並實現雙A2DP、多裝置同步及延遲調節。',

    '面向跨生态多人蓝牙音频共享的轻量化硬件中继。首版PCB已完成并通过板级功能验证，硬件原型可稳定与移动设备建立连接。': '面向跨生態多人藍牙音頻共享的輕量化硬件中繼。首版PCB已完成並通過板級功能驗證，硬件原型可穩定與流動裝置建立連接。',
    '硬件原型/嵌入式与产品设计': '硬件原型/嵌入式及產品設計', '首版PCB已验证': '首版PCB已驗證', '双A2DP · 多设备同步': '雙A2DP · 多裝置同步',
    '查看工程验证': '查看工程驗證',
    '以手机或平板作为音源，将音频分发到两台独立蓝牙播放设备。': '以手機或平板作為音源，將音頻分發到兩台獨立藍牙播放裝置。',
    '可视化延迟校准': '可視化延遲校準', '通过独立音量、声道与延迟调节，应对不同播放设备之间的状态与时差。': '透過獨立音量、聲道與延遲調節，處理不同播放裝置之間的狀態與時差。',
    '完成iPad、iPhone、Android、微信小程序与Apple Watch的交互方案。': '完成iPad、iPhone、Android、微信小程式與Apple Watch的互動方案。',
    '从产品设想到可验证的硬件原型。': '從產品設想到可驗證的硬件原型。',
    'PCB与板级验证': 'PCB與板級驗證', '完成首版PCB设计、打样、焊接调试及板级功能验证，硬件原型可稳定连接移动设备。': '完成首版PCB設計、打樣、焊接調試及板級功能驗證，硬件原型可穩定連接流動裝置。',
    '双路音频与同步': '雙路音頻與同步', '完成双A2DP、多设备同步及延迟调节，并将独立音量与声道控制纳入系统逻辑。': '完成雙A2DP、多裝置同步及延遲調節，並將獨立音量與聲道控制納入系統邏輯。',
    'iOS与Android控制应用': 'iOS與Android控制應用', '面向当前硬件原型开发iOS与Android App，围绕BLE设备发现、连接控制、状态展示与配置建立移动端控制体系。': '面向目前硬件原型開發iOS與Android App，圍繞BLE裝置發現、連接控制、狀態展示與配置建立流動端控制體系。',
    '五端交互体系': '五端互動體系', '完成iPhone、iPad、Android、微信小程序与Apple Watch交互设计，覆盖连接、校准、异常反馈与配置。': '完成iPhone、iPad、Android、微信小程式與Apple Watch互動設計，涵蓋連接、校準、異常反饋與配置。',
    '工程状态说明：': '工程狀態說明：', '本页区分已验证硬件、已实现功能与已完成交互设计；其他平台仍需持续进行真机覆盖和长期稳定性测试。': '本頁區分已驗證硬件、已實現功能與已完成互動設計；其他平台仍需持續進行真機覆蓋和長期穩定性測試。',
    '从硬件原型到更完整的产品验证，继续推进。': '從硬件原型到更完整的產品驗證，繼續推進。',

    '负责整体推进、任务分工与展示沟通，并协同完成硬件系统搭建、蓝牙音频功能验证与样机调试。': '負責整體推進、任務分工與展示溝通，並協同完成硬件系統搭建、藍牙音頻功能驗證與樣機調試。',
    '统筹超声波定向扬声器系统搭建与样机实现': '統籌超聲波定向揚聲器系統搭建與樣機實現', '完成样机组装、功能测试与现场联调': '完成樣機組裝、功能測試與現場聯調',
    '基于ESP32搭建并验证蓝牙音频接收与定向发声链路': '基於ESP32搭建並驗證藍牙音頻接收與定向發聲鏈路', '使用Arduino IDE完成功能验证与问题排查': '使用Arduino IDE完成功能驗證與問題排查', '结合ESP-IDF推进嵌入式调试与系统联调': '結合ESP-IDF推進嵌入式調試與系統聯調',
    '协同完成功放电路搭建与信号链检查': '協同完成功放電路搭建與信號鏈檢查', '完成硬件调试、功能测试与系统联调': '完成硬件調試、功能測試與系統聯調', '使用KiCad、嘉立创EDA完成基础PCB设计': '使用KiCad、嘉立創EDA完成基礎PCB設計',
    '搭建': '搭建', '围绕ESP32、蓝牙音频接收、功放与定向发声链路完成样机组装。': '圍繞ESP32、藍牙音頻接收、功放與定向發聲鏈路完成樣機組裝。',
    '调试': '調試', '检查信号链与硬件连接，完成嵌入式功能验证、问题排查和系统联调。': '檢查信號鏈與硬件連接，完成嵌入式功能驗證、問題排查和系統聯調。',
    '验证': '驗證', '面向真实展示场景完成功能测试、现场联调并交付第一代可运行Demo。': '面向真實展示場景完成功能測試、現場聯調並交付第一代可運行Demo。',
    'CURRENT EXPERIENCE': '目前經歷', 'INTERNSHIP EXPERIENCE': '實習經歷', 'HARDWARE & MARKET RESEARCH': '硬件與市場調研', 'MARKET RESEARCH INTERNSHIP': '市場調研實習', 'HARDWARE INTERNSHIP': '硬件部實習', 'FIRST PCB VALIDATED': '首版PCB已驗證',
    'ENGINEERING STATUS': '工程狀態', 'VERIFIED': '已驗證', 'IMPLEMENTED': '已實現', 'DEVELOPED': '已開發', 'DESIGNED': '已完成設計',
    'Prototype Status': '原型狀態', 'CONCEPT FORM · ENGINEERING PROJECT BELOW': '概念形態 · 工程過程見下文',
    '01 · BUILD': '01 · 搭建', '02 · DEBUG': '02 · 調試', '03 · VALIDATE': '03 · 驗證',
    '罗宇伦证件照头像': '羅宇倫證件照頭像', '核心技术': '核心技術', '罗宇伦个人照片': '羅宇倫個人照片',
    '超声波定向扬声器概念图': '超聲波定向揚聲器概念圖', '音享贴应用图标': '音享貼應用圖標',
    'Desk Park音乐工作室标识': 'Desk Park音樂工作室標識', 'Desk Park舞台演出照片': 'Desk Park舞台演出照片', '罗宇伦舞台吉他演出照片': '羅宇倫舞台結他演出照片',
    '忧书Cover黄贯中': '憂書Cover黃貫中', '《梦幻丽莎发廊》Cover五条人': '《夢幻麗莎髮廊》Cover五條人',
    '上一组二维码': '上一組二維碼', '下一组二维码': '下一組二維碼', '微信二维码': '微信二維碼', 'Instagram二维码': 'Instagram二維碼', '抖音二维码': '抖音二維碼', 'WhatsApp二维码': 'WhatsApp二維碼',
    '音享贴图标': '音享貼圖標',
    '音享贴iPad UI': '音享貼iPad UI', '音享贴iPhone UI': '音享貼iPhone UI', '音享贴Android UI': '音享貼Android UI', '音享贴微信小程序UI': '音享貼微信小程式UI',
    '音享贴Apple Watch音量界面': '音享貼Apple Watch音量介面', '音享贴Apple Watch延迟界面': '音享貼Apple Watch延遲介面',
    '超声波定向扬声器图标': '超聲波定向揚聲器圖標', '超声波定向扬声器工程闭环': '超聲波定向揚聲器工程閉環',
    '超声波定向扬声器项目展板': '超聲波定向揚聲器項目展板', '项目团队与样机': '項目團隊與樣機',
    '返回主页': '返回首頁', '超声波项目': '超聲波項目'
  };

  const en = {
    '个人主页': 'Home',
    '背景音乐仅用于个人非商业展示 · 音乐版权归原权利人所有': 'Background music is used only for this non-commercial personal portfolio · Rights belong to the respective rights holders',
    '学生工程实践者 · 音频产品探索者 · Desk Park乐队吉他手': 'Engineering student · Audio product development · Desk Park guitarist',
    '通过音响展调研，我开始更系统地思考音频产品、技术融合和真实使用场景。': 'Visiting audio trade shows led me to think more systematically about audio products, technology integration, and real-world use cases.',
    '欢迎交流硬件、音频产品和早期项目实践。': 'I am open to conversations about hardware, audio products, and early-stage projects.',
    '罗宇伦Roy Luo': 'Roy Luo', '← 罗宇伦Roy Luo': '← Roy Luo',
    'About': 'About', 'Projects': 'Projects', 'Skills': 'Skills', 'Philosophy': 'Philosophy', 'Music': 'Music', 'Contact': 'Contact',
    '以工程能力为主线，': 'Engineering first, ', '把想法做成样机。': 'turn ideas into working prototypes.',
    '我是罗宇伦，湖南农业大学卓越工程师学院本科生。当前重点方向是硬件开发、嵌入式系统、样机实现与工程验证。 长期的音乐与音频实践，也让我在延迟、底噪、动态响应和交互体验上保持更敏锐的感知。': 'I am Roy Luo, an undergraduate at the College of Excellent Engineers, Hunan Agricultural University. My current focus is hardware development, embedded systems, prototyping, and engineering validation. Long-term practice in music and audio also gives me a sharper sense of latency, noise floor, dynamic response, and interaction design.',
    '查看项目': 'View projects', '联系我': 'Contact me', '硬件/嵌入式': 'Hardware/Embedded', '音乐QA': 'Music QA', '简体 · 繁體 · English': 'Simplified · Traditional · English',
    '硬件调试、样机搭建、基础PCB设计与系统联调。': 'Hardware debugging, prototype assembly, basic PCB design, and system integration.',
    'DP音乐工作室主理人 · Desk Park乐队吉他手': 'DP Music Studio lead · Desk Park guitarist',
    '长期乐队演出与音频设备实践，让我能从真实使用场景理解音频产品。': 'Performing in a band and working with audio equipment help me understand how audio products are used in practice.',
    '我目前最核心的能力结构。': 'What I work with.',
    '嵌入式开发': 'Embedded Development', '硬件实现': 'Hardware Implementation', '项目推进': 'Project Delivery', '音频体验辅助': 'Audio Awareness',
    '以ESP32为主，进行蓝牙音频、基础控制逻辑与原型功能验证。': 'ESP32-centered work on Bluetooth audio, control logic, and prototype validation.',
    '样机搭建、功放电路实验、硬件调试、系统联调与现场展示。': 'Prototype assembly, amplifier experiments, hardware debugging, system integration, and live demonstrations.',
    '能够在学生项目中承担负责人角色，推进分工、验证与展示落地。': 'Able to lead student projects from task allocation and validation through to a working demonstration.',
    '长期乐队演出与设备使用，让我对延迟、底噪、动态响应等更敏感。': 'Live performance and equipment use make me more sensitive to latency, noise floor, and dynamic response.',
    '从功能原型，到可验证的工程项目。': 'From working prototypes to tested systems.',
    '超声波定向扬声器': 'Ultrasonic Directional Speaker',
    '基于ESP32平台推进的定向音频项目，围绕蓝牙音频接收、样机搭建、基础硬件系统与工程验证展开。': 'A directional-audio project built around ESP32, covering Bluetooth audio reception, prototype assembly, hardware systems, and engineering validation.',
    '了解更多': 'Learn more',
    '音享贴 · LENGHE SoundShare': 'LENGHE SoundShare',
    '面向多人蓝牙音频共享场景的轻量化中继设备概念，重点展示产品结构、控制逻辑与多端UI设计。': 'A lightweight Bluetooth audio relay concept for multi-user listening, emphasizing product architecture, control logic, and cross-device UI design.',
    '面向工程岗位的能力展示。': 'Capabilities relevant to engineering roles.',
    'ESP32、Arduino、ESP-IDF学习实践，进行原型功能验证与基础嵌入式开发。': 'Hands-on learning with ESP32, Arduino, and ESP-IDF for prototype validation and foundational embedded development.',
    '嘉立创EDA': 'JLC EDA',
    '基础PCB设计、硬件调试、样机搭建、功放联调、现场功能验证与展示。': 'Basic PCB design, hardware debugging, prototype assembly, amplifier integration, on-site validation, and demonstrations.',
    '从概念、分工到原型展示的完整推进能力，能在学生项目中承担负责人角色。': 'End-to-end project execution from concept and task breakdown to prototype demonstration, including team leadership responsibilities.',
    '音乐与音频设备实践让我能从使用者视角理解延迟、底噪、动态响应与交互体验。': 'Music and audio-equipment practice helps me evaluate latency, noise floor, dynamic response, and UX from the user perspective.',
    '不为了创新而创新。': 'Innovation should serve the problem.',
    '从真实场景和用户痛点出发，再决定技术方案': 'Start with real scenarios and user pain points, then choose the technology',
    '避免无意义的参数堆叠和功能堆砌': 'Avoid meaningless specification and feature stacking',
    '尊重用户已有设备，尽量创造增量价值而非强制替代': 'Respect devices users already own and create incremental value instead of forced replacement',
    '让多个成熟功能形成协同，而不是简单做功能加法': 'Make mature functions work together rather than simply adding features',
    '务实的理想主义。': 'Pragmatic idealism.',
    '先做出用户愿意使用、愿意付费的产品': 'Build something users are willing to use and pay for',
    '用现金流换取研发自由与更长的技术周期': 'Use cash flow to buy R&D freedom and longer development cycles',
    '选择巨头动力不足、但足以支撑小团队的细分市场': 'Choose niches too small for giants but large enough to sustain a focused team',
    '短期务实落地，长期继续探索定向声与空间音频': 'Execute pragmatically in the short term while continuing to explore directional and spatial audio',
    '阅读全文 →': 'Read my approach →',
    '音乐是第二主线，但依然能说明我与音频产品的关系。': 'Music shapes how I approach audio products.',
    '乐队演出/基础音频制作/音色实践': 'Live performance/basic production/tone exploration',
    '我长期进行乐队排练与现场演出，熟悉电吉他、效果器、监听系统和DAW工作流。这些实践也持续反哺我对音频产品、设备交互和真实使用体验的理解。': 'Through band rehearsals and live performances, I have gained hands-on experience with electric guitars, effects, monitoring systems and DAW workflows. That experience informs how I approach audio products and the way people use them.',
    '更多联系方式与社交媒体。': 'More ways to connect.', '微信': 'WeChat', '微信号：Roylyl06': 'WeChat ID: Roylyl06', '用户ID：ROYLYL06': 'User ID: ROYLYL06', '抖音': 'Douyin', '@Roylyl · 抖音号：luoyulun': '@Roylyl · Douyin ID: luoyulun', 'WHATSAPP': 'WHATSAPP',
    '如果你在寻找硬件/嵌入式方向的实习生，欢迎联系我。': 'If you are looking for a hardware or embedded-systems intern, feel free to contact me.',
    '也可以查看我的GitHub、简历与两个项目的完整介绍。': 'You can also review my GitHub, résumé, and full project pages.', '发邮件': 'Email me', '下载简历': 'Download résumé', '下载简历 ↗': 'Download résumé ↗', '下载三语简历': 'Download trilingual résumé', '下载三语简历 ↗': 'Download trilingual résumé ↗',
    '角色：项目负责人': 'Role: Project lead', '平台：ESP32': 'Platform: ESP32', '阶段：第一代Demo': 'Stage: First demo',
    '角色：产品与交互设计': 'Role: Product & interaction', '形态：蓝牙中继': 'Form: Bluetooth relay', '阶段：产品概念': 'Stage: Product concept',
    '产品与交互设计': 'Product & interaction', '蓝牙中继': 'Bluetooth relay', '产品概念': 'Product concept',
    '查看二维码': 'View QR code', '关闭二维码': 'Close QR code', '社交媒体二维码': 'Social QR code', '点击播放视频': 'Click to play',

    '音享贴': 'LENGHE SoundShare', '一个面向跨生态多人蓝牙音频共享的轻量化中继设备概念。核心目标是让用户在不更换现有蓝牙设备的前提下，低成本完成多人同步听音与可视化控制。': 'A lightweight relay concept for cross-ecosystem multi-user Bluetooth audio sharing. The goal is to enable synchronized listening and visual control without forcing users to replace their existing Bluetooth devices.',
    '查看多端UI': 'Explore multi-device UI', '返回主页': 'Back to home',
    '它不是替代现有设备，而是打通设备之间的壁垒。': 'Helping the devices you already own work together.',
    '跨生态共享': 'Cross-ecosystem sharing', '连接手机或平板作为音源，再同步分发到多台蓝牙耳机或音箱。': 'Use a phone or tablet as the source and distribute audio to multiple Bluetooth headphones or speakers.',
    '磁吸轻量形态': 'Lightweight magnetic design', '以轻量化硬件中继的思路切入，强调便携、低门槛与快速落地。': 'A lightweight hardware relay concept focused on portability, low friction, and rapid deployment.',
    '手动毫秒级校准': 'Millisecond-level timing adjustment', '通过可视化延迟调节解决不同设备的固有播放时差，适配民用场景。': 'Visual delay adjustment compensates for the inherent playback differences between consumer devices.',
    '多端可视化控制': 'Multi-device visual control', '支持iPad、iPhone、Android、微信小程序与Apple Watch等交互形态。': 'Designed for iPad, iPhone, Android, WeChat Mini Program, and Apple Watch interfaces.',
    '多终端控制界面。': 'Control interfaces across devices.',
    '在这个项目里，UI不是装饰，而是产品逻辑的一部分：设备连接、同步校准、音量控制、状态确认都需要更直观的交互来承载。': 'In this project, UI is part of the product logic rather than decoration: connection, synchronization, volume control, and status confirmation all need clear interaction design.',
    '大屏控制总览': 'Large-screen control overview', '适合在更大视图下查看多设备状态与高级设置。': 'A larger workspace for multi-device status and advanced settings.',
    'iOS控制应用': 'iOS control app', '基于iOS开发设备连接、音量控制与播放状态管理功能。': 'Developed on iOS for device connection, volume control, and playback-status management.',
    'Android控制应用': 'Android control app', '基于Android开发设备连接、音量控制与播放状态管理功能。': 'Developed on Android for device connection, volume control, and playback-status management.',
    '微信小程序UI': 'WeChat Mini Program UI', '轻量化跨端控制入口': 'Quick access to device controls', '适合作为更低门槛的设备控制入口，方便用户快速连接与管理。': 'A simple way to connect and manage devices without installing a dedicated app.',
    '节点音量控制': 'Per-device volume control', '在腕上查看与微调不同节点设备的音量状态。': 'Check and adjust each device’s volume from your wrist.',
    '延迟与同步提示': 'Latency and sync status', '在更轻量的场景里查看双设备同步状态与延迟信息。': 'Check two-device sync state and latency information in a lightweight interface.',
    '围绕真实场景来定义产品价值。': 'Define product value around real scenarios.',
    '情侣/朋友影音共享': 'Shared listening with a partner or friend', '多人使用各自耳机同步观影或听音，兼顾私密性与陪伴感。': 'Multiple people can use their own headphones for synchronized viewing or listening while keeping the experience private and shared.',
    '居家/聚会K歌': 'Home/party karaoke', '同时连接耳机与音箱，在监听与氛围之间找到更轻量的平衡。': 'Connect headphones and speakers at the same time to balance monitoring and room ambience.',
    '户外多音箱组网': 'Outdoor multi-speaker setup', '在露营、团建、骑行等活动中临时搭建同步音响系统。': 'Create a temporary synchronized speaker setup for camping, group events, cycling, and similar activities.',
    '从概念、交互到落地路径，继续打磨。': 'Refining the path from concept and interaction to implementation.',
    '这个页面展示的是音享贴的产品概念、界面体系与场景逻辑。它与我的工程主页保持连接，但把更完整的产品表达放到了二级页面中。': 'This page presents the product concept, interface system, and scenario logic of SoundShare. It remains connected to the engineering portfolio while giving the product a dedicated space for fuller expression.',
    '查看超声波项目': 'View ultrasonic project',

    '一个围绕定向音频传播展开的工程项目。我在项目中承担负责人角色，关注硬件系统搭建、ESP32功能验证、样机调试与整体推进。': 'An engineering project exploring directional audio propagation. I serve as project lead, focusing on hardware-system construction, ESP32 validation, prototype debugging, and overall project execution.',
    '查看工程细节': 'View engineering details', '项目概览': 'Project overview', '项目定位': 'Positioning', '定向音频原型验证': 'Directional-audio prototype validation',
    '通过超声波阵列与相关音频链路，探索“声音更有方向”的实现路径，面向公共展示与个人音频体验场景。': 'Explore ways to make sound more directional through ultrasonic arrays and the associated audio chain, targeting public displays and personal audio scenarios.',
    '我的角色': 'My role', '项目负责人': 'Project lead', '负责整体推进、任务分工与展示沟通，同时参与硬件系统搭建、蓝牙音频功能验证与样机调试。': 'Led project planning, task coordination and presentations, and contributed to hardware assembly, Bluetooth audio testing and prototype debugging.',
    '当前阶段': 'Current stage', '第一代Demo': 'First-generation demo', '已完成基础样机开发，实现蓝牙音频接收与基础定向发声，并完成展示与联调验证。': 'Built and demonstrated a first prototype with Bluetooth audio reception and basic directional output, and completed system integration testing.',
    '我在工程层面做了什么。': 'My engineering contributions.', '系统与样机': 'System & prototype', '参与超声波定向扬声器系统搭建': 'Participated in ultrasonic directional speaker system assembly', '进行样机组装、功能验证与现场联调': 'Prototype assembly, functional validation, and on-site integration', '围绕真实展示场景推进可运行Demo': 'Built a working prototype for live demonstrations',
    '嵌入式与控制': 'Embedded & control', '基于ESP32进行基础功能验证': 'Validated foundational functions on ESP32', '围绕蓝牙音频接收进行调试': 'Debugged Bluetooth audio reception', '持续学习ESP-IDF与嵌入式开发流程': 'Continuing to learn ESP-IDF and embedded development workflows',
    '硬件与电路': 'Hardware & circuits', '参与功放电路搭建与基础优化': 'Participated in amplifier circuit construction and basic optimization', '进行硬件调试与系统联调': 'Hardware debugging and system integration', '使用嘉立创EDA、KiCad进行基础PCB设计': 'Basic PCB design using JLC EDA and KiCad',
    '推进与展示': 'Execution & presentation', '负责项目推进、分工协作与沟通展示': 'Led project execution, team coordination, and presentation', '完成项目展板、现场展示与答辩支持': 'Prepared project boards, live demonstrations, and presentation support', '让项目从概念走向可见的工程样机': 'Took the project from concept to a working prototype',
    '项目相关画面': 'Project gallery', '项目展板': 'Project board', '团队与样机': 'Team & prototype', '概念形态图': 'Concept render',

    '做能落地的产品，': 'Build products that can ship,', '保留改变未来的野心。': 'keep the ambition to change what comes next.',
    '开始阅读': 'Start reading', '产品不是参数表，而是一个问题被更聪明地解决。': 'A product is not a specification sheet; it is a problem solved more intelligently.',
    '初创者更适合横向重组，而不是一开始就纵向挑战巨头。': 'Early-stage teams are often better suited to horizontal recombination than immediately challenging giants vertically.',
    '成熟技术重新组合': 'Recombine mature technologies',
    '不是简单功能相加': 'More than feature addition',
    '从细分场景切入': 'Enter through a focused niche',
    '我更认同一种务实的理想主义。': 'I believe in pragmatic idealism.',
    '短期落地，中期积累，长期押注真正值得探索的方向。': 'Ship in the short term, build capability in the medium term, and invest long-term in directions worth exploring.',
    '把产品做出来': 'Build the product',
    '把工程能力做深': 'Deepen engineering capability',
    '继续探索前沿音频': 'Keep exploring frontier audio',
    'PCB设计、板级验证、硬件调试与系统联调。': 'PCB design, board-level validation, hardware debugging, and system integration.',
    '以ESP32为主，围绕BLE/A2DP、嵌入式控制与原型功能验证。': 'ESP32-based development covering BLE/A2DP, embedded control, and prototype validation.',
    '硬件与验证': 'Hardware & validation', 'PCB设计、样机组装、硬件调试、功能测试与系统联调。': 'PCB design, prototype assembly, hardware debugging, functional testing, and system integration.',
    '产品与调研': 'Product & research', '结合竞品调研、用户场景分析、多端交互与产品验证推进方案。': 'Advance product decisions through competitor research, user-scenario analysis, multi-platform interaction, and product validation.',
    '把工程判断放进真实行业场景。': 'Engineering experience in industry.', '雷鸟创新': 'RayNeo', '深圳科创学院': 'Shenzhen Innox Academy', '湖南康通电子股份有限公司': 'Hunan Comtom Electronic Co., Ltd.',
    'AI AUDIO ALGORITHM INTERNSHIP': 'AI AUDIO ALGORITHM INTERNSHIP', 'AI音频算法实习生': 'AI Audio Algorithm Intern', '职能部门调研实习生': 'Research Intern, Corporate Functions', '硬件部实习': 'Hardware Engineering Intern', '音视频行业 · 硬件实践': 'Audiovisual Industry · Hardware Practice',
    '2026.09 — 2026.12': 'Sep 2026 — Dec 2026', '2026.01 — 2026.02': 'Jan 2026 — Feb 2026', '2026.06 — 2026.09': 'Jun 2026 — Sep 2026',
    '参与智能眼镜音频方向的算法与技术方案研究，围绕AI音频、语音处理及智能穿戴音频场景开展资料调研、技术分析与方案整理；结合实际产品需求，对相关音频算法、开源方案及实现路径进行研究，为后续技术验证与产品方案评估提供支持。': 'Participate in algorithm and technical-solution research for smart-glasses audio, focusing on AI audio, speech processing and wearable-audio scenarios. Conduct technical research on relevant audio algorithms, open-source solutions and implementation approaches based on product requirements, supporting subsequent technical validation and product-solution evaluation.',
    '参与消费级新产品前期定义，结合竞品、市场与用户需求开展功能及技术方案调研；对音视频及智能硬件进行拆解、逆向与方案分析，梳理关键器件、功能模块及技术路径；协助测试团队开展算法与产品功能测试，完成数据记录、异常场景复现及问题跟踪。': 'Helped define a new consumer product through competitor analysis, market research and user-needs assessment. Disassembled and analyzed audiovisual and smart hardware to understand key components and system design. Supported algorithm and functional testing by recording results, reproducing faults and tracking issues.',
    '同步开展竞品、市场与用户需求分析，参与某新型消费级产品定义；对音视频及智能硬件进行硬件逆向与分析，拆解关键器件、功能模块及技术路径；协助测试部开展算法测试，记录数据、复现异常并跟进问题闭环。': 'Conducted competitor, market, and user-needs analysis and contributed to defining a new consumer product; reverse-engineered and analyzed audiovisual and smart hardware, breaking down key components, functional modules, and technical approaches; assisted the test team with algorithm testing, recorded data, reproduced anomalies, and followed issues through closure.',
    '围绕音视频产品与智能硬件开展技术和市场调研，把应用场景、硬件参数、技术方案与产品定位放进同一套分析框架。': 'Conduct technical and market research on audio-video products and smart hardware, evaluating use cases, hardware specifications, technical approaches, and product positioning within one framework.',
    '梳理竞品功能、硬件参数与应用场景，形成结构化对比和阶段性结论。': 'Structured competitor features, hardware specifications, and use cases into comparative analyses and interim findings.',
    '记录技术方案与产品定位差异，为后续讨论、方案判断和调研复盘提供依据。': 'Documented differences in technical approaches and product positioning to support design discussions, option reviews, and research retrospectives.',
    '角色：硬件原型/嵌入式与产品设计': 'Role: Hardware prototype/Embedded & product design', '形态：蓝牙音频中继': 'Form: Bluetooth audio relay', '阶段：首版PCB已验证': 'Stage: First PCB validated',
    '跨生态多人蓝牙音频共享硬件原型；已完成首版PCB与板级功能验证，并实现双A2DP、多设备同步及延迟调节。': 'A hardware prototype for cross-ecosystem multi-user Bluetooth audio sharing; the first PCB passed board-level functional validation, with dual A2DP, multi-device synchronization, and delay adjustment implemented.',

    '面向跨生态多人蓝牙音频共享的轻量化硬件中继。首版PCB已完成并通过板级功能验证，硬件原型可稳定与移动设备建立连接。': 'A lightweight hardware relay for cross-ecosystem multi-user Bluetooth audio sharing. The first PCB has passed board-level functional validation, with stable mobile-device connectivity demonstrated during bring-up.',
    '硬件原型/嵌入式与产品设计': 'Hardware Prototype/Embedded & Product Design', '首版PCB已验证': 'First PCB validated', '双A2DP · 多设备同步': 'Dual A2DP · Multi-device sync',
    '查看工程验证': 'View engineering validation',
    '以手机或平板作为音源，将音频分发到两台独立蓝牙播放设备。': 'Use a phone or tablet as the source and distribute audio to two independent Bluetooth playback devices.',
    '可视化延迟校准': 'Visual delay calibration', '通过独立音量、声道与延迟调节，应对不同播放设备之间的状态与时差。': 'Independent volume, channel, and delay controls address status and timing differences between playback devices.',
    '完成iPad、iPhone、Android、微信小程序与Apple Watch的交互方案。': 'Designed interaction flows for iPad, iPhone, Android, WeChat Mini Program, and Apple Watch.',
    '从产品设想到可验证的硬件原型。': 'From product idea to a validated hardware prototype.',
    'PCB与板级验证': 'PCB & board-level validation', '完成首版PCB设计、打样、焊接调试及板级功能验证，硬件原型可稳定连接移动设备。': 'Designed, fabricated, assembled, debugged, and validated the first PCB, with stable connectivity to mobile devices demonstrated during hardware bring-up.',
    '双路音频与同步': 'Dual-path audio & sync', '完成双A2DP、多设备同步及延迟调节，并将独立音量与声道控制纳入系统逻辑。': 'Implemented dual A2DP, multi-device synchronization, and delay adjustment, with independent volume and channel control integrated into the system logic.',
    'iOS与Android控制应用': 'iOS & Android control apps', '面向当前硬件原型开发iOS与Android App，围绕BLE设备发现、连接控制、状态展示与配置建立移动端控制体系。': 'Developed iOS and Android apps for the current hardware prototype, establishing a BLE-based mobile control system for device discovery, connection control, status display, and configuration.',
    '五端交互体系': 'Five-platform interaction system', '完成iPhone、iPad、Android、微信小程序与Apple Watch交互设计，覆盖连接、校准、异常反馈与配置。': 'Designed iPhone, iPad, Android, WeChat Mini Program, and Apple Watch interfaces covering connection, calibration, exception feedback, and configuration.',
    '工程状态说明：': 'Engineering status:', '本页区分已验证硬件、已实现功能与已完成交互设计；其他平台仍需持续进行真机覆盖和长期稳定性测试。': 'This page distinguishes validated hardware, implemented functions, and completed interaction design. Additional platforms still require broader device coverage and long-duration stability testing.',
    '从硬件原型到更完整的产品验证，继续推进。': 'Advancing from hardware prototype to broader product validation.',

    '负责整体推进、任务分工与展示沟通，并协同完成硬件系统搭建、蓝牙音频功能验证与样机调试。': 'Led overall execution, task allocation, and presentations, while coordinating hardware-system construction, Bluetooth audio validation, and prototype debugging.',
    '统筹超声波定向扬声器系统搭建与样机实现': 'Coordinated ultrasonic directional speaker system integration and prototype implementation', '完成样机组装、功能测试与现场联调': 'Assembled the prototype and completed functional testing and on-site integration',
    '基于ESP32搭建并验证蓝牙音频接收与定向发声链路': 'Built and validated the ESP32-based Bluetooth audio reception and directional-output chain', '使用Arduino IDE完成功能验证与问题排查': 'Used Arduino IDE for functional validation and troubleshooting', '结合ESP-IDF推进嵌入式调试与系统联调': 'Applied ESP-IDF in embedded debugging and system integration',
    '协同完成功放电路搭建与信号链检查': 'Coordinated amplifier-circuit assembly and signal-chain inspection', '完成硬件调试、功能测试与系统联调': 'Completed hardware debugging, functional testing, and system integration', '使用KiCad、嘉立创EDA完成基础PCB设计': 'Completed foundational PCB design using KiCad and JLCEDA',
    '搭建': 'Build', '围绕ESP32、蓝牙音频接收、功放与定向发声链路完成样机组装。': 'Assembled the prototype around the ESP32, Bluetooth audio receiver, amplifier, and directional-output chain.',
    '调试': 'Debug', '检查信号链与硬件连接，完成嵌入式功能验证、问题排查和系统联调。': 'Inspected the signal chain and hardware connections, then completed embedded validation, troubleshooting, and system integration.',
    '验证': 'Validate', '面向真实展示场景完成功能测试、现场联调并交付第一代可运行Demo。': 'Completed functional testing and on-site integration for a real presentation scenario, delivering a working first-generation demo.',
    'Prototype Status': 'Prototype', '罗宇伦证件照头像': 'Roy Luo portrait', '核心技术': 'Core technologies', '罗宇伦个人照片': 'Portrait of Roy Luo',
    '超声波定向扬声器概念图': 'Ultrasonic directional speaker concept render', '音享贴应用图标': 'LENGHE SoundShare app icon',
    'Desk Park音乐工作室标识': 'DP Music Studio mark', 'Desk Park舞台演出照片': 'Desk Park live performance', '罗宇伦舞台吉他演出照片': 'Roy Luo performing guitar on stage',
    '忧书Cover黄贯中': 'You Shu · Paul Wong cover', '《梦幻丽莎发廊》Cover五条人': 'Menghuan Lisha Falang · Wu Tiao Ren cover',
    '上一组二维码': 'Previous social QR codes', '下一组二维码': 'Next social QR codes', '微信二维码': 'WeChat QR code', 'Instagram二维码': 'Instagram QR code', '抖音二维码': 'Douyin QR code', 'WhatsApp二维码': 'WhatsApp QR code',
    '音享贴图标': 'LENGHE SoundShare icon',
    '音享贴iPad UI': 'SoundShare iPad interface', '音享贴iPhone UI': 'SoundShare iPhone interface', '音享贴Android UI': 'SoundShare Android interface', '音享贴微信小程序UI': 'SoundShare WeChat Mini Program interface',
    '音享贴Apple Watch音量界面': 'SoundShare Apple Watch volume interface', '音享贴Apple Watch延迟界面': 'SoundShare Apple Watch delay interface',
    '超声波定向扬声器图标': 'Ultrasonic directional speaker icon', '超声波定向扬声器工程闭环': 'Ultrasonic directional speaker engineering loop',
    '超声波定向扬声器项目展板': 'Ultrasonic directional speaker project board', '项目团队与样机': 'Project team and prototype',
    '返回主页': 'Back to home', '音享贴': 'SoundShare', '超声波项目': 'Ultrasonic project'
  };

  // Approved project additions: keep the original text-node translation flow.
  Object.assign(cn, {
  "PROJECT 03 · WEB EXTENSION": "项目03 · 浏览器扩展",
  "在原来的页面里，继续阅读。": "在原来的页面里，继续阅读。",
  "浏览器扩展": "浏览器扩展",
  "原位翻译 · 双语切换": "原位翻译 · 双语切换",
  "我围绕网页原位阅读构建翻译扩展，接入可配置的模型服务，让译文进入当前页面，并提供原文与双语切换。工程重点包括保留原有节点和交互、按阅读范围安排请求，以及在停止、恢复和网页更新时维护一致的状态。": "我围绕网页原位阅读构建翻译扩展，接入可配置的模型服务，让译文进入当前页面，并提供原文与双语切换。工程重点包括保留原有节点和交互、按阅读范围安排请求，以及在停止、恢复和网页更新时维护一致的状态。",
  "翻译之外，怎样保留阅读体验": "翻译之外，怎样保留阅读体验",
  "翻译能力之外，产品还要保留阅读任务、页面状态和用户的控制权。": "翻译能力之外，产品还要保留阅读任务、页面状态和用户的控制权。",
  "阅读：优先处理可见内容，保留原有链接和页面操作。": "阅读：优先处理可见内容，保留原有链接和页面操作。",
  "停止：取消当前任务，隔离迟到的翻译结果。": "停止：取消当前任务，隔离迟到的翻译结果。",
  "恢复：切回原文时，避免覆盖网页自身的新内容。": "恢复：切回原文时，避免覆盖网页自身的新内容。",
  "设计参考KISS Translator与TWP，翻译由所配置的模型服务提供。": "设计参考KISS Translator与TWP，翻译由所配置的模型服务提供。",
  "查看状态回归用例 ↗": "查看状态回归用例 ↗",
  "查看翻译扩展源码 ↗": "查看翻译扩展源码 ↗",
  "PROJECT 04 · macOS EXPERIMENT": "项目04 · macOS实验",
  "从铰链动作，到屏幕反馈。": "从铰链动作，到屏幕反馈。",
  "macOS视觉实验": "macOS视觉实验",
  "基于MacBook-Duo改进": "基于MacBook-Duo改进",
  "MacDuo是基于MacBook-Duo改进的macOS视觉实验，将兼容设备的铰链角度与桌面效果关联。我围绕菜单栏控制、自定义快捷键、独立设置以及捕获和渲染状态恢复继续完善体验，探索物理动作与屏幕反馈之间的关系。": "MacDuo是基于MacBook-Duo改进的macOS视觉实验，将兼容设备的铰链角度与桌面效果关联。我围绕菜单栏控制、自定义快捷键、独立设置以及捕获和渲染状态恢复继续完善体验，探索物理动作与屏幕反馈之间的关系。",
  "动作、控制与恢复": "动作、控制与恢复",
  "物理动作可以成为输入维度；完整体验也需要可控的进入、停止与恢复。": "物理动作可以成为输入维度；完整体验也需要可控的进入、停止与恢复。",
  "用菜单栏和自定义快捷键提供明确的控制入口。": "用菜单栏和自定义快捷键提供明确的控制入口。",
  "通过独立设置调整效果，保留手动预览方式。": "通过独立设置调整效果，保留手动预览方式。",
  "处理捕获与渲染生命周期，改善暂停和恢复行为。": "处理捕获与渲染生命周期，改善暂停和恢复行为。",
  "桌面捕获、铰链读取和玻璃效果的基础来自上游。这是软件视觉实验，实际体验取决于兼容机型与桌面环境。": "桌面捕获、铰链读取和玻璃效果的基础来自上游。这是软件视觉实验，实际体验取决于兼容机型与桌面环境。",
  "查看上游与引用说明 ↗": "查看上游与引用说明 ↗",
  "查看MacDuo源码 ↗": "查看MacDuo源码 ↗",
  "晚渡": "晚渡",
  "单独打开音频": "单独打开音频",
  "编曲": "编曲",
  "九声部MIDI · 88 BPM · E小调": "九声部MIDI · 88 BPM · E小调",
  "浏览MIDI素材": "浏览MIDI素材",
  "也可以查看我的GitHub、简历与项目的完整介绍。": "也可以查看我的GitHub、简历与项目的完整介绍。",
  "ASTRA COMPUTER USE TEST": "Astra电脑操作测试",
  "《晚渡》完全由Codex GPT-6 Astra模型操作MacBook上的FL Studio完成。这不是我的个人作品，而是一次Astra Computer Use测试；此处保留试听、工程与MIDI，供查看测试产物。": "《晚渡》完全由Codex GPT-6 Astra模型操作MacBook上的FL Studio完成。这不是我的个人作品，而是一次Astra Computer Use测试；此处保留试听、工程与MIDI，供查看测试产物。",
  "测试产物试听 · 约4分28秒": "测试产物试听 · 约4分28秒",
  "测试方式": "测试方式",
  "Codex GPT-6 Astra · MacBook · FL Studio": "Codex GPT-6 Astra · MacBook · FL Studio",
  "公开产物": "公开产物",
  "FL Studio工程 · MIDI · 生成源文件": "FL Studio工程 · MIDI · 生成源文件",
  "这次测试留下了什么": "这次测试留下了什么",
  "本案例用于展示模型操作桌面音乐软件后留下的文件与音频，不作为个人作曲、编曲或演奏能力的证明。": "本案例用于展示模型操作桌面音乐软件后留下的文件与音频，不作为个人作曲、编曲或演奏能力的证明。",
  "小号承担主旋律，乐器由MIDI驱动音源演奏，没有真实乐手或人声录音。生成脚本负责MIDI与曲目清单，FL Studio工程和试听音频分别保留。": "小号承担主旋律，乐器由MIDI驱动音源演奏，没有真实乐手或人声录音。生成脚本负责MIDI与曲目清单，FL Studio工程和试听音频分别保留。",
  "测试说明与工程": "测试说明与工程"
});
  Object.assign(tw, {
  "PROJECT 03 · WEB EXTENSION": "項目03 · 瀏覽器擴充功能",
  "在原来的页面里，继续阅读。": "在原來的頁面裡，繼續閱讀。",
  "浏览器扩展": "瀏覽器擴充功能",
  "原位翻译 · 双语切换": "原位翻譯 · 雙語切換",
  "我围绕网页原位阅读构建翻译扩展，接入可配置的模型服务，让译文进入当前页面，并提供原文与双语切换。工程重点包括保留原有节点和交互、按阅读范围安排请求，以及在停止、恢复和网页更新时维护一致的状态。": "我圍繞網頁原位閱讀建立翻譯擴充功能，接入可設定的模型服務，讓譯文進入目前頁面，並提供原文與雙語切換。工程重點包括保留原有節點和互動、按閱讀範圍安排請求，以及在停止、還原和網頁更新時維持一致的狀態。",
  "翻译之外，怎样保留阅读体验": "翻譯之外，怎樣保留閱讀體驗",
  "翻译能力之外，产品还要保留阅读任务、页面状态和用户的控制权。": "翻譯能力之外，產品還要保留閱讀任務、頁面狀態和用戶的控制權。",
  "阅读：优先处理可见内容，保留原有链接和页面操作。": "閱讀：優先處理可見內容，保留原有連結和頁面操作。",
  "停止：取消当前任务，隔离迟到的翻译结果。": "停止：取消目前任務，隔離延遲返回的翻譯結果。",
  "恢复：切回原文时，避免覆盖网页自身的新内容。": "還原：切回原文時，避免覆蓋網頁自身的新內容。",
  "设计参考KISS Translator与TWP，翻译由所配置的模型服务提供。": "設計參考KISS Translator與TWP，翻譯由所設定的模型服務提供。",
  "查看状态回归用例 ↗": "查看狀態回歸測試 ↗",
  "查看翻译扩展源码 ↗": "查看翻譯擴充功能原始碼 ↗",
  "PROJECT 04 · macOS EXPERIMENT": "項目04 · macOS實驗",
  "从铰链动作，到屏幕反馈。": "從鉸鏈動作，到螢幕回饋。",
  "macOS视觉实验": "macOS視覺實驗",
  "基于MacBook-Duo改进": "基於MacBook-Duo改進",
  "MacDuo是基于MacBook-Duo改进的macOS视觉实验，将兼容设备的铰链角度与桌面效果关联。我围绕菜单栏控制、自定义快捷键、独立设置以及捕获和渲染状态恢复继续完善体验，探索物理动作与屏幕反馈之间的关系。": "MacDuo是基於MacBook-Duo改進的macOS視覺實驗，將相容設備的鉸鏈角度與桌面效果連結。我圍繞選單列控制、自訂快捷鍵、獨立設定，以及擷取和渲染狀態恢復持續完善體驗，探索物理動作與螢幕回饋之間的關係。",
  "动作、控制与恢复": "動作、控制與恢復",
  "物理动作可以成为输入维度；完整体验也需要可控的进入、停止与恢复。": "物理動作可以成為輸入維度；完整體驗也需要可控的啟動、停止與恢復。",
  "用菜单栏和自定义快捷键提供明确的控制入口。": "用選單列和自訂快捷鍵提供明確的控制入口。",
  "通过独立设置调整效果，保留手动预览方式。": "透過獨立設定調整效果，保留手動預覽方式。",
  "处理捕获与渲染生命周期，改善暂停和恢复行为。": "處理擷取與渲染生命週期，改善暫停和恢復行為。",
  "桌面捕获、铰链读取和玻璃效果的基础来自上游。这是软件视觉实验，实际体验取决于兼容机型与桌面环境。": "桌面擷取、鉸鏈讀取和玻璃效果的基礎來自上游。這是軟件視覺實驗，實際體驗取決於相容機型與桌面環境。",
  "查看上游与引用说明 ↗": "查看上游與引用說明 ↗",
  "查看MacDuo源码 ↗": "查看MacDuo原始碼 ↗",
  "晚渡": "晚渡",
  "单独打开音频": "單獨開啟音訊",
  "编曲": "編曲",
  "九声部MIDI · 88 BPM · E小调": "九聲部MIDI · 88 BPM · E小調",
  "浏览MIDI素材": "瀏覽MIDI素材",
  "也可以查看我的GitHub、简历与项目的完整介绍。": "也可以查看我的GitHub、履歷與項目的完整介紹。",
  "ASTRA COMPUTER USE TEST": "Astra電腦操作測試",
  "《晚渡》完全由Codex GPT-6 Astra模型操作MacBook上的FL Studio完成。这不是我的个人作品，而是一次Astra Computer Use测试；此处保留试听、工程与MIDI，供查看测试产物。": "《晚渡》完全由Codex GPT-6 Astra模型操作MacBook上的FL Studio完成。這不是我的個人作品，而是一次Astra Computer Use測試；此處保留試聽、工程與MIDI，供查看測試產物。",
  "测试产物试听 · 约4分28秒": "測試產物試聽 · 約4分28秒",
  "测试方式": "測試方式",
  "Codex GPT-6 Astra · MacBook · FL Studio": "Codex GPT-6 Astra · MacBook · FL Studio",
  "公开产物": "公開產物",
  "FL Studio工程 · MIDI · 生成源文件": "FL Studio工程 · MIDI · 生成原始碼",
  "这次测试留下了什么": "這次測試留下了什麼",
  "本案例用于展示模型操作桌面音乐软件后留下的文件与音频，不作为个人作曲、编曲或演奏能力的证明。": "本案例用於展示模型操作桌面音樂軟件後留下的檔案與音訊，不作為個人作曲、編曲或演奏能力的證明。",
  "小号承担主旋律，乐器由MIDI驱动音源演奏，没有真实乐手或人声录音。生成脚本负责MIDI与曲目清单，FL Studio工程和试听音频分别保留。": "小號承擔主旋律，樂器由MIDI驅動音源演奏，沒有真實樂手或人聲錄音。生成腳本負責MIDI與曲目清單，FL Studio工程和試聽音訊分別保留。",
  "测试说明与工程": "測試說明與工程",
  "两个人已经各自拥有耳机，却不一定能方便地一起听同一段内容。我希望用轻量中继改善设备之间的协作，并保留各自的音量与控制选择。音享贴由此展开硬件、音频链路和多端交互的设计，先把共同收听这一段体验说明白。": "兩個人已經各自擁有耳機，卻不一定能方便地一起聽同一段內容。我希望用輕量中繼改善設備之間的協作，並保留各自的音量與控制選擇。音享貼由此展開硬件、音頻鏈路和多端互動的設計，先把共同收聽這一段體驗說明白。",
  "从一个音源、两台播放设备的任务出发，让已有耳机获得共同收听的新用途。": "從一個音源、兩台播放設備的任務出發，讓已有耳機獲得共同收聽的新用途。",
  "新增的携带与设置负担，应小于它消除的麻烦。磁吸与轻量形态仍需结合结构、功耗继续打磨。": "新增的攜帶與設定負擔，應小於它消除的麻煩。磁吸與輕量形態仍需結合結構、功耗繼續打磨。",
  "共同收听不等于相同音量。独立调节之外，还要让人看清参数作用于哪一路、当前处于什么状态。": "共同收聽不等於相同音量。獨立調節之外，還要讓人看清參數作用於哪一路、目前處於什麼狀態。",
  "手机承担连接与日常控制，手表适合快速微调，平板提供总览，小程序提供轻量入口。": "手機承擔連線與日常控制，手錶適合快速微調，平板提供總覽，小程式提供輕量入口。",
  "预期使用流程": "預期使用流程",
  "从一起开始，到各自离开。": "從一起開始，到各自離開。",
  "以下流程用于明确设计目标，不代表所有设备组合都已完成验证。": "以下流程用於明確設計目標，不代表所有設備組合都已完成驗證。",
  "一起开始": "一起開始",
  "选择同一音源，确认两路播放设备与连接状态，再进入共同收听。": "選擇同一音源，確認兩路播放設備與連線狀態，再進入共同收聽。",
  "各自调整": "各自調整",
  "分别调整音量与延迟，让每次操作对应清楚的设备与参数。": "分別調整音量與延遲，讓每次操作對應清楚的設備與參數。",
  "暂时离开": "暫時離開",
  "一方断开或重新加入时，怎样保留另一方的播放与各自设置，是后续要验证的体验。": "一方斷開或重新加入時，怎樣保留另一方的播放與各自設定，是後續要驗證的體驗。",
  "共同收听是当前核心任务；K歌与户外使用保留为拓展设想，仍需各自的验证条件。": "共同收聽是目前核心任務；K歌與戶外使用保留為拓展設想，仍需各自的驗證條件。",
  "耳机与音箱共同使用的拓展设想。监听延迟与两路播放时差需要分别验证，不能由同步功能直接推定。": "耳機與音箱共同使用的拓展設想。監聽延遲與兩路播放時差需要分別驗證，不能由同步功能直接推定。",
  "户外连接、同步与持续使用仍需验证；当前双路原型不代表更多节点的组网效果已成立。": "戶外連線、同步與持續使用仍需驗證；目前雙路原型不代表更多節點的組網效果已成立。",
  "声音与空间": "聲音與空間",
  "发出声音之后，还要看它在哪里被听见。": "發出聲音之後，還要看它在哪裡被聽見。",
  "我关注声音在空间中的分配：讲解应该在哪里被听见，邻近区域受到多少影响，人移动后体验怎样变化。第一代Demo让基础链路成立，下一步希望把问题放进明确的位置、内容与使用条件中。": "我關注聲音在空間中的分配：講解應該在哪裡被聽見，鄰近區域受到多少影響，人移動後體驗怎樣變化。第一代Demo讓基礎鏈路成立，下一步希望把問題放進明確的位置、內容與使用條件中。",
  "空间关系设想": "空間關係設想",
  "以一个展项、一段讲解为起点": "以一個展項、一段講解為起點",
  "墙面、背景声与空间条件": "牆面、背景聲與空間條件",
  "声源与内容": "聲源與內容",
  "固定位置 · 同一段讲解": "固定位置 · 同一段講解",
  "关注的收听位置": "關注的收聽位置",
  "走近 · 停留 · 移动": "走近 · 停留 · 移動",
  "邻近区域": "鄰近區域",
  "观察对旁人的影响": "觀察對旁人的影響",
  "场景设想示意，未按比例绘制；不表示实测声束角、传播距离或隔音边界。": "場景設想示意，未按比例繪製；不表示實測聲束角、傳播距離或隔音邊界。",
  "下一步研究问题": "下一步研究問題",
  "先让一个边界清楚的场景成立。": "先讓一個邊界清楚的場景成立。",
  "位置与移动": "位置與移動",
  "固定声源和内容，再比较站位、角度与移动过程，记录讲解在哪些条件下清楚可听。": "固定聲源和內容，再比較站位、角度與移動過程，記錄講解在哪些條件下清楚可聽。",
  "邻区与内容": "鄰區與內容",
  "观察邻近区域与背景声的影响，比较不同讲解内容，不用单个最佳位置代替完整使用过程。": "觀察鄰近區域與背景聲的影響，比較不同講解內容，不用單個最佳位置代替完整使用過程。",
  "结构与持续工作": "結構與持續工作",
  "继续研究阵列、功耗、结构与持续工作表现，并补充DSP与声场仿真的研究，让改进有可解释的依据。": "繼續研究陣列、功耗、結構與持續工作表現，並補充DSP與聲場模擬的研究，讓改進有可解釋的依據。"
});
  Object.assign(en, {
  "PROJECT 03 · WEB EXTENSION": "PROJECT 03 · WEB EXTENSION",
  "在原来的页面里，继续阅读。": "Keep reading on the same page.",
  "浏览器扩展": "Browser extension",
  "原位翻译 · 双语切换": "In-page translation · Bilingual view",
  "我围绕网页原位阅读构建翻译扩展，接入可配置的模型服务，让译文进入当前页面，并提供原文与双语切换。工程重点包括保留原有节点和交互、按阅读范围安排请求，以及在停止、恢复和网页更新时维护一致的状态。": "I built a browser extension for reading translations within the original page, with configurable model services and options to switch between the original text and a bilingual view. The engineering work focuses on preserving page elements and interactions, scheduling requests around the reading area, and keeping state consistent when stopping, restoring content, or handling page updates.",
  "翻译之外，怎样保留阅读体验": "Preserving the reading experience",
  "翻译能力之外，产品还要保留阅读任务、页面状态和用户的控制权。": "Beyond translating text, the product needs to preserve the reading task, page state, and the user's control.",
  "阅读：优先处理可见内容，保留原有链接和页面操作。": "Read: prioritize visible content while preserving existing links and page interactions.",
  "停止：取消当前任务，隔离迟到的翻译结果。": "Stop: cancel the current task and prevent late translation results from changing the page.",
  "恢复：切回原文时，避免覆盖网页自身的新内容。": "Restore: return to the original text without overwriting new content added by the page.",
  "设计参考KISS Translator与TWP，翻译由所配置的模型服务提供。": "The design draws on KISS Translator and TWP. Translations are provided by the configured model service.",
  "查看状态回归用例 ↗": "View state regression tests ↗",
  "查看翻译扩展源码 ↗": "View extension source ↗",
  "PROJECT 04 · macOS EXPERIMENT": "PROJECT 04 · macOS EXPERIMENT",
  "从铰链动作，到屏幕反馈。": "From hinge movement to screen feedback.",
  "macOS视觉实验": "macOS visual experiment",
  "基于MacBook-Duo改进": "Built on MacBook-Duo",
  "MacDuo是基于MacBook-Duo改进的macOS视觉实验，将兼容设备的铰链角度与桌面效果关联。我围绕菜单栏控制、自定义快捷键、独立设置以及捕获和渲染状态恢复继续完善体验，探索物理动作与屏幕反馈之间的关系。": "MacDuo is a macOS visual experiment built on MacBook-Duo, linking hinge angles on compatible devices to desktop effects. I have continued refining menu bar controls, custom shortcuts, dedicated settings, and recovery of capture and rendering state to explore the relationship between physical movement and screen feedback.",
  "动作、控制与恢复": "Movement, control, and recovery",
  "物理动作可以成为输入维度；完整体验也需要可控的进入、停止与恢复。": "Physical movement can serve as an input. A complete experience also needs clear control over starting, stopping, and resuming.",
  "用菜单栏和自定义快捷键提供明确的控制入口。": "Provide clear controls through the menu bar and custom shortcuts.",
  "通过独立设置调整效果，保留手动预览方式。": "Adjust effects through dedicated settings and retain a manual preview option.",
  "处理捕获与渲染生命周期，改善暂停和恢复行为。": "Manage capture and rendering lifecycles to improve pause and resume behavior.",
  "桌面捕获、铰链读取和玻璃效果的基础来自上游。这是软件视觉实验，实际体验取决于兼容机型与桌面环境。": "The foundations for desktop capture, hinge readings, and glass effects come from the upstream project. This is a software visual experiment; the experience depends on compatible hardware and the desktop environment.",
  "查看上游与引用说明 ↗": "View upstream sources and credits ↗",
  "查看MacDuo源码 ↗": "View MacDuo source ↗",
  "晚渡": "WANDU",
  "单独打开音频": "Open audio separately",
  "编曲": "Arrangement",
  "九声部MIDI · 88 BPM · E小调": "Nine-part MIDI · 88 BPM · E minor",
  "浏览MIDI素材": "Browse MIDI files",
  "也可以查看我的GitHub、简历与项目的完整介绍。": "You can also explore my GitHub, résumé, and full project descriptions.",
  "ASTRA COMPUTER USE TEST": "ASTRA COMPUTER USE TEST",
  "《晚渡》完全由Codex GPT-6 Astra模型操作MacBook上的FL Studio完成。这不是我的个人作品，而是一次Astra Computer Use测试；此处保留试听、工程与MIDI，供查看测试产物。": "Wandu was created entirely by the Codex GPT-6 Astra model operating FL Studio on a MacBook. It is not my own musical work, but an Astra Computer Use test. The audio preview, project, and MIDI files are provided here to show the test outputs.",
  "测试产物试听 · 约4分28秒": "Listen to the test output · About 4 min 28 sec",
  "测试方式": "Test setup",
  "Codex GPT-6 Astra · MacBook · FL Studio": "Codex GPT-6 Astra · MacBook · FL Studio",
  "公开产物": "Public outputs",
  "FL Studio工程 · MIDI · 生成源文件": "FL Studio project · MIDI · Generation source code",
  "这次测试留下了什么": "What the test produced",
  "本案例用于展示模型操作桌面音乐软件后留下的文件与音频，不作为个人作曲、编曲或演奏能力的证明。": "This case shows the files and audio produced by a model operating desktop music software. It is not evidence of my personal composition, arrangement, or performance skills.",
  "小号承担主旋律，乐器由MIDI驱动音源演奏，没有真实乐手或人声录音。生成脚本负责MIDI与曲目清单，FL Studio工程和试听音频分别保留。": "Trumpet carries the main melody, with instruments played through MIDI-driven sound sources. There are no live musician or vocal recordings. The generation script produces MIDI and the score manifest; the FL Studio project and audio preview are retained separately.",
  "测试说明与工程": "Test notes and project",
  "两个人已经各自拥有耳机，却不一定能方便地一起听同一段内容。我希望用轻量中继改善设备之间的协作，并保留各自的音量与控制选择。音享贴由此展开硬件、音频链路和多端交互的设计，先把共同收听这一段体验说明白。": "Two people may each own headphones yet still struggle to listen together. I want a lightweight relay to help their devices work together while keeping individual volume and control. This shared listening task guides SoundShare's hardware, audio path and interfaces.",
  "从一个音源、两台播放设备的任务出发，让已有耳机获得共同收听的新用途。": "Start with one source and two playback devices, giving existing headphones a new way to be used together.",
  "新增的携带与设置负担，应小于它消除的麻烦。磁吸与轻量形态仍需结合结构、功耗继续打磨。": "The relay should add less carrying and setup effort than it removes. The magnetic, lightweight form still needs refinement alongside structure and power use.",
  "共同收听不等于相同音量。独立调节之外，还要让人看清参数作用于哪一路、当前处于什么状态。": "Listening together need not mean matching volume. Alongside independent controls, each setting should clearly identify its output and current state.",
  "手机承担连接与日常控制，手表适合快速微调，平板提供总览，小程序提供轻量入口。": "Phones handle connection and everyday control, watches offer quick adjustments, tablets provide an overview, and the mini program offers a lightweight entry point.",
  "预期使用流程": "INTENDED USE",
  "从一起开始，到各自离开。": "Start together. Leave independently.",
  "以下流程用于明确设计目标，不代表所有设备组合都已完成验证。": "This flow describes the intended experience; it does not mean every device combination has been validated.",
  "一起开始": "Start together",
  "选择同一音源，确认两路播放设备与连接状态，再进入共同收听。": "Choose one source, confirm both playback devices and their connections, then start listening together.",
  "各自调整": "Adjust individually",
  "分别调整音量与延迟，让每次操作对应清楚的设备与参数。": "Adjust volume and delay separately, with a clear device and setting attached to each action.",
  "暂时离开": "Step away",
  "一方断开或重新加入时，怎样保留另一方的播放与各自设置，是后续要验证的体验。": "How one listener can disconnect and rejoin while preserving the other output and each person's settings remains to be tested.",
  "共同收听是当前核心任务；K歌与户外使用保留为拓展设想，仍需各自的验证条件。": "Shared listening is the current core task. Karaoke and outdoor use remain possible extensions, each requiring its own validation.",
  "耳机与音箱共同使用的拓展设想。监听延迟与两路播放时差需要分别验证，不能由同步功能直接推定。": "A possible extension using headphones and speakers together. Monitoring latency and the timing difference between outputs need separate validation; synchronization alone does not establish both.",
  "户外连接、同步与持续使用仍需验证；当前双路原型不代表更多节点的组网效果已成立。": "Outdoor connections, synchronization and sustained use still need testing. The current two-output prototype does not establish performance with more nodes.",
  "声音与空间": "SOUND IN SPACE",
  "发出声音之后，还要看它在哪里被听见。": "Understanding where sound is heard.",
  "我关注声音在空间中的分配：讲解应该在哪里被听见，邻近区域受到多少影响，人移动后体验怎样变化。第一代Demo让基础链路成立，下一步希望把问题放进明确的位置、内容与使用条件中。": "I am interested in where narration should be heard, how it affects nearby areas, and what changes as people move. The first-generation demo established the basic signal path. Next, I want to study these questions with defined positions, content and conditions of use.",
  "空间关系设想": "SPATIAL CONCEPT",
  "以一个展项、一段讲解为起点": "Start with one exhibit and one piece of narration",
  "墙面、背景声与空间条件": "Walls, background sound and room conditions",
  "声源与内容": "Source and content",
  "固定位置 · 同一段讲解": "Fixed position · Same narration",
  "关注的收听位置": "Listening position of interest",
  "走近 · 停留 · 移动": "Approach · Stay · Move",
  "邻近区域": "Nearby areas",
  "观察对旁人的影响": "Observe the effect on other people",
  "场景设想示意，未按比例绘制；不表示实测声束角、传播距离或隔音边界。": "Concept illustration, not to scale. It does not represent measured beam angles, sound range or acoustic isolation.",
  "下一步研究问题": "NEXT QUESTIONS",
  "先让一个边界清楚的场景成立。": "Start with one clearly defined setting.",
  "位置与移动": "Position and movement",
  "固定声源和内容，再比较站位、角度与移动过程，记录讲解在哪些条件下清楚可听。": "Fix the source and content, then compare positions, angles and movement. Record the conditions in which narration remains clear.",
  "邻区与内容": "Nearby areas and content",
  "观察邻近区域与背景声的影响，比较不同讲解内容，不用单个最佳位置代替完整使用过程。": "Observe nearby areas and background sound, and compare narration content. One ideal listening position cannot stand in for the whole experience.",
  "结构与持续工作": "Structure and sustained operation",
  "继续研究阵列、功耗、结构与持续工作表现，并补充DSP与声场仿真的研究，让改进有可解释的依据。": "Continue evaluating the array, power consumption, mechanical design and long-term operation. Use DSP research and sound-field simulation to understand and guide improvements."
});

  // Keep the reviewed philosophy copy together so all three languages share exact source keys.
  const philosophyCopy = [
    [
      '我怎样做产品与选择方向',
      '我怎樣做產品與選擇方向',
      'How I approach product development'
    ],
    [
      '我关注声音、设备与人之间的关系，尝试用新的组合和交互改善体验，也在探索怎样通过可持续经营，为长期研究留下时间与资源。',
      '我關注聲音、設備與人之間的關係，嘗試用新的組合和互動改善體驗，也在探索怎樣透過可持續經營，為長期研究留下時間與資源。',
      'I explore how people use sound and devices, and how new combinations and interactions can improve that experience. I also consider how a sustainable business can support long-term research.'
    ],
    [
      '产品与创业理念',
      '產品與創業理念',
      'Product development and entrepreneurship'
    ],
    [
      '我希望做出带有自己判断的产品：它可以提出新的使用方式，也应在真实使用中不断修正。音乐、硬件项目和展会观察，让我持续关注设备怎样协作、交互怎样保留控制，以及怎样为长期研究创造条件。以下是我当前的判断，其中仍有需要用原型和实验回答的问题。',
      '我希望做出帶有自己判斷的產品：它可以提出新的使用方式，也應在真實使用中不斷修正。音樂、硬件項目和展會觀察，讓我持續關注設備怎樣協作、互動怎樣保留控制，以及怎樣為長期研究創造條件。以下是我目前的判斷，其中仍有需要用原型和實驗回答的問題。',
      'I want to build products with a clear point of view, introduce new ways to use them and refine them through real-world testing. Music, hardware projects and trade shows have shaped my interest in device compatibility, user control and sustainable research. These are my current views; some questions still need to be tested through prototypes and experiments.'
    ],
    [
      '主动提出新的使用方式',
      '主動提出新的使用方式',
      'Explore new ways to use a product'
    ],
    [
      '我会从自己的使用经验和具体场景发现问题，也愿意先提出一种尚未被清楚表达的用法。用户能够描述麻烦，却未必能提前说出一种从未体验过的交互。设计者需要把想法做成可以亲手操作的原型，再看人是否理解、学会以后是否仍愿意使用。',
      '我會從自己的使用經驗和具體場景發現問題，也願意先提出一種尚未被清楚表達的用法。用戶能夠描述麻煩，卻未必能提前說出一種從未體驗過的互動。設計者需要把想法做成可以親手操作的原型，再看人是否理解、學會以後是否仍願意使用。',
      'I look for problems in my own experience and in specific situations, and I am willing to propose a way of using a product that nobody has clearly articulated yet. People can describe a frustration without being able to imagine an interaction they have never experienced. Designers need to turn ideas into hands-on prototypes, then see whether people understand them and still want to use them after learning how.'
    ],
    [
      '技术指标的意义，要放回任务中判断。延迟影响演奏反馈、底噪妨碍聆听时，改善参数就有直接价值。当继续提升某项规格已经很难改变体验，我更想研究设备之间的配合，以及人能否以更自然的方式完成原来的活动。',
      '技術指標的意義，要放回任務中判斷。延遲影響演奏回饋、底噪妨礙聆聽時，改善參數就有直接價值。當繼續提升某項規格已經很難改變體驗，我更想研究設備之間的配合，以及人能否以更自然的方式完成原來的活動。',
      'A specification matters in the context of a task. When latency disrupts performance feedback or noise interferes with listening, improving those measurements has direct value. When further gains in a specification make little difference to the experience, I would rather investigate how devices work together and whether people can carry out the same activity more naturally.'
    ],
    [
      '让学习换来更好的控制',
      '讓學習換來更好的控制',
      'Make the learning curve worthwhile'
    ],
    [
      '我希望工具能让人放心试探：临时看看或听听另一种选择时，原来的内容和位置仍然保留；决定采用以后，再正式改变结果。以声音比较为例，我想探索一种可以临时预听、返回原选择、再明确确认的方式，让注意力留在声音的差别上。',
      '我希望工具能讓人放心試探：臨時看看或聽聽另一種選擇時，原來的內容和位置仍然保留；決定採用以後，再正式改變結果。以聲音比較為例，我想探索一種可以臨時預聽、返回原選擇、再明確確認的方式，讓注意力留在聲音的差別上。',
      'I want tools to make exploration feel safe: when someone briefly looks at or listens to another option, the original content and position should remain intact. The result should change only when they decide to use that option. For sound comparisons, I want to explore a way to preview an option, return to the original and explicitly confirm a choice, keeping attention on the differences in sound.'
    ],
    [
      '我接受有回报的学习。入口应该让人找得到，基本动作应该讲得清；熟练以后，工具还可以提供更细的控制。压力、键盘和按钮都可以承载这种关系。如果学会以后仍然没有收益，或经常误触，就应调整实现。连续交互的价值，也要体现在状态和返回路径上。',
      '我接受有回報的學習。入口應該讓人找得到，基本動作應該講得清；熟練以後，工具還可以提供更細的控制。壓力、鍵盤和按鈕都可以承載這種關係。如果學會以後仍然沒有收益，或經常誤觸，就應調整實現。連續互動的價值，也要體現在狀態和返回路徑上。',
      'A learning curve is worthwhile when it gives people more control. Basic actions should be easy to find and understand, with finer controls available as users gain experience. Pressure-sensitive input, keyboards and buttons can all support this progression. If practice brings little benefit or mistakes remain common, the design needs to change. Users should always understand the current state and how to return to a previous one.'
    ],
    [
      '让成熟技术形成协同',
      '讓成熟技術形成協同',
      'Make established technologies work together'
    ],
    [
      '在当前的资源和能力条件下，我会优先评估成熟技术的组合机会。广州展会上，键盘与声卡结合的产品让我注意到，把原本分散的操作组织起来，也可能形成有价值的新体验。真正要解决的工作包括状态、控制、供电和结构怎样配合。',
      '在目前的資源和能力條件下，我會優先評估成熟技術的組合機會。廣州展會上，鍵盤與聲卡結合的產品讓我注意到，把原本分散的操作組織起來，也可能形成有價值的新體驗。真正要解決的工作包括狀態、控制、供電和結構怎樣配合。',
      'With my current resources and experience, I look first for useful ways to combine established technologies. At a trade show in Guangzhou, a keyboard with an integrated audio interface showed me how bringing separate functions together could improve an everyday workflow. Making that work requires careful integration of device states, controls, power and mechanical design.'
    ],
    [
      '整合还要计算升级和维护的代价。少一个盒子、少几根线，如果换来整机更换或额外设置，收益就未必成立。音享贴让我持续思考同一件事：两个人已经有各自的耳机，新增的中继应该让共同收听更方便，并把额外的携带与设置负担控制得更小。成熟方案帮助我开始，深入理解关键链路则决定我能继续改进什么。',
      '整合還要計算升級和維護的代價。少一個盒子、少幾根線，如果換來整機更換或額外設定，收益就未必成立。音享貼讓我持續思考同一件事：兩個人已經有各自的耳機，新增的中繼應該讓共同收聽更方便，並把額外的攜帶與設定負擔控制得更小。成熟方案幫助我開始，深入理解關鍵鏈路則決定我能繼續改進什麼。',
      'Integration also has to account for the cost of upgrades and maintenance. One fewer box and a few fewer cables may not be a gain if they mean replacing the whole device or adding more setup. SoundShare keeps me thinking about the same issue: when two people already have their own headphones, an added relay should make shared listening easier while minimizing what they have to carry and configure. Established solutions help me get started; a deeper understanding of the critical parts of the system determines what I can improve next.'
    ],
    [
      '把一次完整使用验证清楚',
      '把一次完整使用驗證清楚',
      'Test the complete user experience'
    ],
    [
      '我希望每一次验证都对应一个明确的问题。音频产品除了能否出声，还要看人怎样开始、独立调整、暂时离开、重新加入和结束。原型在我准备好的顺序里运行，只说明了那组条件；其他人换一种顺序操作，仍可能遇到需要重新设计的地方。',
      '我希望每一次驗證都對應一個明確的問題。音頻產品除了能否出聲，還要看人怎樣開始、獨立調整、暫時離開、重新加入和結束。原型在我準備好的順序裡運行，只說明了那組條件；其他人換一種順序操作，仍可能遇到需要重新設計的地方。',
      'Each test should answer a specific question. For an audio product, producing sound is only the beginning. I also need to test how people connect, adjust settings, step away, reconnect and finish. A successful demonstration proves only that the prepared sequence works. Someone using the same prototype in a different order may reveal problems that require a redesign.'
    ],
    [
      '对于定向声音，我想进一步比较同一空间中的目标位置、邻近位置和移动路径，理解声音与空间的关系。展示位置听起来合适，还不足以说明整个场景成立。我会把设备、环境与观察结果一起记录，让结论对应实际检查过的范围，再决定继续扩展还是先缩小问题。',
      '對於定向聲音，我想進一步比較同一空間中的目標位置、鄰近位置和移動路徑，理解聲音與空間的關係。展示位置聽起來合適，還不足以說明整個場景成立。我會把設備、環境與觀察結果一起記錄，讓結論對應實際檢查過的範圍，再決定繼續擴展還是先縮小問題。',
      'For directional sound, I want to compare intended listening positions, nearby positions and paths of movement within the same space to understand the relationship between sound and space. Good results at the demonstration spot alone do not establish that the whole setting works. I would record the equipment, environment and observations together, keep conclusions within the scope actually checked, and then decide whether to expand the work or first narrow the question.'
    ],
    [
      '用经营支持持续研究',
      '用經營支持持續研究',
      'Build a business that supports continued research'
    ],
    [
      '我希望做出用户愿意使用和付费的产品，逐步积累制造、交付和经营经验，为定向声、空间音频等长期方向争取资源。我会从需求具体、自己能够认真完成的范围开始；一个市场被大公司忽略，并不能直接说明它值得做。',
      '我希望做出用戶願意使用和付費的產品，逐步積累製造、交付和經營經驗，為定向聲、空間音頻等長期方向爭取資源。我會從需求具體、自己能夠認真完成的範圍開始；一個市場被大公司忽略，並不能直接說明它值得做。',
      'I want to build products that people are willing to use and pay for, gradually gaining experience in manufacturing, delivery and running a business while securing resources for long-term interests such as directional sound and spatial audio. I would start with a specific need and a scope I can give proper attention to. A market being overlooked by large companies does not, by itself, make it worth pursuing.'
    ],
    [
      '带来收入的业务，也可能占满研究时间。考虑一项业务时，我需要把安装说明、兼容处理、返修和持续支持一起算进去。只有兑现交付以后，仍能留下时间与资金投入研究，经营才真正支持了下一步。我更愿意选择范围清楚、已有工作能够复用的产品，并在需求不断扩张时重新评估投入。',
      '帶來收入的業務，也可能佔滿研究時間。考慮一項業務時，我需要把安裝說明、相容處理、返修和持續支援一起算進去。只有兌現交付以後，仍能留下時間與資金投入研究，經營才真正支持了下一步。我更願意選擇範圍清楚、已有工作能夠複用的產品，並在需求不斷擴張時重新評估投入。',
      'A business that generates revenue can also consume all the time intended for research. When considering an opportunity, I need to account for setup instructions, compatibility issues, repairs and ongoing support. It supports the next step only if time and money remain for research after delivery commitments are met. I would favor products with a clear scope that can reuse existing work, and reassess the investment when requirements keep expanding.'
    ],
    [
      '用户付费获得什么，应当说得明白。当前能提供的能力、使用条件与仍在探索的方向需要分开介绍。我希望收入来自清楚且值得的交换，也会保留为表达和探索而做的作品，不要求每项尝试都成为生意。',
      '用戶付費獲得什麼，應當說得明白。目前能提供的能力、使用條件與仍在探索的方向需要分開介紹。我希望收入來自清楚且值得的交換，也會保留為表達和探索而做的作品，不要求每項嘗試都成為生意。',
      'People should know clearly what they receive when they pay. What a product can currently do, its conditions of use and directions still being explored should be explained separately. I want income to come from a clear, worthwhile exchange. I also want room for work made for expression and exploration, without requiring every experiment to become a business.'
    ],
    [
      '继续研究声音与空间的关系',
      '繼續研究聲音與空間的關係',
      'Keep exploring the relationship between sound and space'
    ],
    [
      '我想继续深入定向声音、空间音频和新的声音交互。对我有吸引力的问题是：声音怎样与位置、内容和人的行动配合；录制与回放怎样保留现场的空间感；人在比较和调整声音时，怎样始终理解自己正在控制什么。',
      '我想繼續深入定向聲音、空間音頻和新的聲音互動。對我有吸引力的問題是：聲音怎樣與位置、內容和人的行動配合；錄製與回放怎樣保留現場的空間感；人在比較和調整聲音時，怎樣始終理解自己正在控制什麼。',
      'I want to keep exploring directional sound, spatial audio and new ways to interact with sound. I am interested in how audio responds to location, content and movement; how recording and playback preserve a live event’s sense of space; and how controls help people understand what they are changing as they compare and adjust sound.'
    ],
    [
      '我重视原生空间录制，也对算法和AI能把声音做到什么程度保持兴趣。两者让我留下一个还没想清楚的问题：当生成的听感已经足够接近，真实事件的记录、空间定位和创作者的控制，分别还有什么价值？我愿意围绕具体任务比较这些路径，让后续的原型和实验继续改变判断。',
      '我重視原生空間錄製，也對算法和AI能把聲音做到什麼程度保持興趣。兩者讓我留下一個還沒想清楚的問題：當生成的聽感已經足夠接近，真實事件的記錄、空間定位和創作者的控制，分別還有什麼價值？我願意圍繞具體任務比較這些路徑，讓後續的原型和實驗繼續改變判斷。',
      'I value capturing spatial sound directly, and I remain curious about what algorithms and AI can achieve with sound. Together, they leave me with a question I have not resolved: when a generated listening experience is close enough, what value remains in a record of a real event, spatial positioning and the control available to its creator? I am willing to compare these approaches for specific tasks and let future prototypes and experiments continue to change my views.'
    ],
    ['产品判断', '產品判斷', 'Product decisions'],
    ['交互与学习', '互動與學習', 'Interaction and learning'],
    ['技术融合', '技術融合', 'Technology integration'],
    ['使用验证', '使用驗證', 'User testing'],
    ['经营与研究', '經營與研究', 'Business and research'],
    ['长期方向', '長期方向', 'Long-term direction'],
    ['本页目录', '本頁目錄', 'On this page'],
    ['返回主页', '返回首頁', 'Back to home'],
    ['查看音享贴项目', '查看音享貼項目', 'View the SoundShare project'],
    ['查看超声波定向扬声器项目', '查看超聲波定向揚聲器項目', 'View the ultrasonic directional speaker project'],
    ['阅读完整理念', '閱讀完整理念', 'Read my approach'],
    [
      '罗宇伦关于产品判断、交互设计、技术融合、工程验证与长期研究的思考。',
      '羅宇倫關於產品判斷、互動設計、技術融合、工程驗證與長期研究的思考。',
      'Roy Luo’s reflections on product decisions, interaction design, technology integration, engineering validation and long-term research.'
    ]
  ];
  philosophyCopy.forEach(([source, traditional, english]) => {
    cn[source] = source;
    tw[source] = traditional;
    en[source] = english;
  });

  [
  [
    "其他项目",
    "其他項目",
    "Other projects"
  ],
  [
    "SOFTWARE & INTERACTION",
    "軟件與互動",
    "Software & interaction"
  ],
  [
    "查看其他项目",
    "查看其他項目",
    "Explore other projects"
  ],
  [
    "DeerWebTranslator与MacDuo：从网页阅读到桌面交互，记录两个开源项目的实现与设计思考。",
    "DeerWebTranslator與MacDuo：從網頁閱讀到桌面互動，記錄兩個開源項目的實現與設計思考。",
    "DeerWebTranslator and MacDuo: implementation and design ideas across web reading and desktop interaction."
  ],
  [
    "DeerWebTranslator与MacDuo的项目介绍、设计思考与源码入口。",
    "DeerWebTranslator與MacDuo的項目介紹、設計思考與原始碼入口。",
    "Project overviews, design ideas and source code for DeerWebTranslator and MacDuo."
  ]
].forEach(([source, traditional, english]) => { cn[source] = source; tw[source] = traditional; en[source] = english; });
  cn['SOFTWARE & INTERACTION'] = '软件与交互';

  [["PRODUCT JUDGMENT", "产品判断", "產品判斷", "Product"], ["INTERACTION & LEARNING", "交互与学习", "互動與學習", "Interaction"], ["TECHNOLOGY FUSION", "技术融合", "技術融合", "Technology"], ["USE VALIDATION", "使用验证", "使用驗證", "Validation"], ["BUSINESS & RESEARCH", "经营与研究", "經營與研究", "Business"], ["LONG-TERM DIRECTION", "长期方向", "長期方向", "Direction"]].forEach(([source, simplified, traditional, english]) => { cn[source] = simplified; tw[source] = traditional; en[source] = english; });

  [["DeerWebTranslator、MacDuo与《晚渡》：浏览器扩展、桌面交互实验，以及Astra Computer Use音乐制作测试。", "DeerWebTranslator、MacDuo與《晚渡》：瀏覽器擴充功能、桌面互動實驗，以及Astra Computer Use音樂製作測試。", "DeerWebTranslator, MacDuo and Wandu: a browser extension, a desktop interaction experiment, and an Astra Computer Use music production test."], ["DeerWebTranslator、MacDuo与晚渡的项目介绍、设计思考和Astra Computer Use测试产物。", "DeerWebTranslator、MacDuo與晚渡的項目介紹、設計思考和Astra Computer Use測試產物。", "Project overviews, design ideas and Astra Computer Use test outputs from DeerWebTranslator, MacDuo and Wandu."]].forEach(([source, traditional, english]) => { cn[source] = source; tw[source] = traditional; en[source] = english; });

[
  [
    "DeerWebTranslator、MacDuo、《晚渡》与READMEWriter：浏览器扩展、桌面交互、Astra Computer Use音乐制作测试与基于证据的文档工具。",
    "DeerWebTranslator、MacDuo、《晚渡》與READMEWriter：瀏覽器擴充功能、桌面互動、Astra Computer Use音樂製作測試與以證據為基礎的文件工具。",
    "DeerWebTranslator, MacDuo, WANDU and READMEWriter: web translation, desktop interaction, an Astra Computer Use music production test, and evidence-based documentation tools."
  ],
  [
    "DeerWebTranslator、MacDuo、晚渡与READMEWriter的项目介绍、设计思考和Astra Computer Use测试产物。",
    "DeerWebTranslator、MacDuo、晚渡與READMEWriter的項目介紹、設計思考和Astra Computer Use測試產物。",
    "Project overviews, design ideas and Astra Computer Use test outputs from DeerWebTranslator, MacDuo, WANDU and READMEWriter."
  ],
  [
    "项目05 · Codex技能",
    "項目05 · Codex技能",
    "PROJECT 05 · CODEX SKILL"
  ],
  [
    "从仓库证据出发，让项目说明可追溯、可检查。",
    "從儲存庫證據出發，讓項目說明可追溯、可檢查。",
    "Traceable, checkable documentation grounded in repository evidence."
  ],
  [
    "Codex文档技能",
    "Codex文件技能",
    "Codex documentation skill"
  ],
  [
    "声明与证据 · 离线校验",
    "聲明與證據 · 離線校驗",
    "Claims & evidence · Offline lint"
  ],
  [
    "READMEWriter是面向Codex的文档技能，将项目分类、证据收集、README编写、视觉规范与离线校验串成完整流程。它提供15类项目规范，将关键声明关联到配置、源码或验证记录，并检查链接、图片、锚点、占位符、徽章归属与证据完整性。写作指令无需编译；离线校验器使用Python 3.9+ 标准库，不联网，也不执行README中的命令。",
    "READMEWriter是面向Codex的文件技能，將項目分類、證據收集、README撰寫、視覺規範與離線校驗串成完整流程。它提供15類項目規範，將關鍵聲明關聯到設定、原始碼或驗證記錄，並檢查連結、圖片、錨點、預留文字、徽章歸屬與證據完整性。寫作指令無需編譯；離線校驗器使用Python 3.9+ 標準函式庫，不連網，也不執行README中的命令。",
    "READMEWriter is a Codex documentation skill connecting project classification, evidence collection, README writing, visual standards and offline lint. It provides 15 project profiles, links key claims to configuration, source code or verification records, and checks links, images, anchors, placeholders, badge ownership and evidence integrity. Writing instructions need no compilation; the offline validator uses the Python 3.9+ standard library, without network access or executing README commands."
  ],
  [
    "文档质量，从事实到验证",
    "文件品質，從事實到驗證",
    "Documentation quality, from evidence to review"
  ],
  [
    "读者需要知道项目能做什么，也需要知道这些结论依据什么。READMEWriter将文档质量拆成可追溯的声明、可自动检查的结构，以及需要进一步判断的语义准确性。",
    "讀者需要知道項目能做什麼，也需要知道這些結論依據什麼。READMEWriter將文件品質拆成可追溯的聲明、可自動檢查的結構，以及需要進一步判斷的語義準確性。",
    "Readers need to understand both what a project does and what supports its claims. READMEWriter separates documentation quality into traceable claims, mechanically checkable structure and semantic accuracy that requires further review."
  ],
  [
    "按项目分类：针对应用、工具、软硬件与研究原型等15类项目，明确文档应回答的问题与验证目标。",
    "按項目分類：針對應用程式、工具、軟硬體與研究原型等15類項目，明確文件應回答的問題與驗證目標。",
    "Classify the project: define documentation questions and verification targets for 15 profiles, including apps, tools, hardware/software systems and research prototypes."
  ],
  [
    "让声明可追溯：用证据记录关联原句、来源与摘录，可选哈希检测来源变化，区分配置、实现、测试和发布状态。",
    "讓聲明可追溯：用證據記錄關聯原句、來源與摘錄，可選雜湊檢測來源變化，區分設定、實現、測試和發佈狀態。",
    "Make claims traceable: link statements, sources and excerpts in evidence records, optionally hash sources to detect changes, and distinguish configuration, implementation, tests and releases."
  ],
  [
    "分开检查与评审：离线校验支持严格模式与CI；七类合成工程用于评估完整性。自动通过不代表事实正确，也不代表真实Agent的跨项目写作成功率，语义仍需单独复核。",
    "分開檢查與評審：離線校驗支援嚴格模式與CI；七類合成工程用於評估完整性。自動通過不代表事實正確，也不代表真實Agent的跨項目寫作成功率，語義仍需單獨複核。",
    "Separate checks from review: offline lint supports strict mode and CI, with seven synthetic project types for integrity evaluation. Passing checks proves neither factual accuracy nor real-agent writing success across projects; semantic review remains separate."
  ],
  [
    "READMEWriter详情 · 源码 ↗",
    "READMEWriter詳情 · 原始碼 ↗",
    "READMEWriter details · Source ↗"
  ]
].forEach(([source, traditional, english]) => { cn[source] = source; tw[source] = traditional; en[source] = english; });


  // Resume-aligned portfolio copy; HTML remains the Simplified Chinese source.
  [
  [
    "我是罗宇伦，湖南农业大学卓越工程师学院智能科学与技术本科生。重点关注消费电子硬件、嵌入式系统与音频产品，项目实践覆盖PCB设计、蓝牙音频链路、软硬件原型、多端交互与工程验证；同时参与智能眼镜AI音频相关的模型接入与测试工作。",
    "我是羅宇倫，湖南農業大學卓越工程師學院智能科學與技術本科生。重點關注消費電子硬件、嵌入式系統與音頻產品，項目實踐涵蓋PCB設計、藍牙音頻鏈路、軟硬件原型、多端互動與工程驗證；同時參與智能眼鏡AI音頻相關的模型接入與測試工作。",
    "I’m Roy Luo, an Intelligent Science and Technology undergraduate at Hunan Agricultural University’s College of Excellent Engineers. I work on consumer electronics, embedded systems and audio products, from PCB design and Bluetooth audio to hardware and software prototypes, cross-platform controls and system testing. I also help integrate and evaluate AI audio models for smart glasses."
  ],
  [
    "罗宇伦Roy Luo的工程作品集，聚焦消费电子硬件、嵌入式系统、音频产品与工程验证，展示PCB、蓝牙音频、软硬件原型、多端交互及相关工程工具。",
    "羅宇倫Roy Luo的工程作品集，聚焦消費電子硬件、嵌入式系統、音頻產品與工程驗證，展示PCB、藍牙音頻、軟硬件原型、多端互動及相關工程工具。",
    "Roy Luo’s engineering portfolio: consumer electronics hardware, embedded systems, audio products and engineering validation, featuring PCB design, Bluetooth audio, hardware/software prototypes, multi-platform controls and engineering tools."
  ],
  [
    "PCB、嵌入式音频、产品原型与工程验证。",
    "PCB、嵌入式音頻、產品原型與工程驗證。",
    "PCB design, embedded audio, product prototypes and engineering validation."
  ],
  [
    "硬件与PCB",
    "硬件與PCB",
    "Hardware & PCB"
  ],
  [
    "PCB原理图与Layout、打样、焊接、Bring-up、硬件调试。",
    "PCB原理圖與Layout、打樣、焊接、Bring-up、硬件調試。",
    "PCB schematics and layout, fabrication, soldering, bring-up and hardware debugging."
  ],
  [
    "嵌入式与音频",
    "嵌入式與音頻",
    "Embedded & Audio"
  ],
  [
    "围绕ESP32、BLE/A2DP、PCM与音频链路进行功能实现和系统联调。",
    "圍繞ESP32、BLE/A2DP、PCM與音頻鏈路進行功能實現和系統聯調。",
    "Implementing and integrating ESP32, BLE/A2DP, PCM and audio signal paths."
  ],
  [
    "工程验证",
    "工程驗證",
    "Engineering Validation"
  ],
  [
    "从板级功能、信号链到软件日志进行测试、异常复现和问题定位。",
    "從板級功能、信號鏈到軟件日誌進行測試、異常重現和問題定位。",
    "Testing board functions and signal paths, reproducing failures and diagnosing issues with software logs."
  ],
  [
    "软件与产品原型",
    "軟件與產品原型",
    "Software & Product Prototypes"
  ],
  [
    "开发移动端、浏览器及测试工具，并将硬件状态、参数配置和多端交互连接起来。",
    "開發流動端、瀏覽器及測試工具，並將硬件狀態、參數設定和多端互動連接起來。",
    "Building mobile apps, browser extensions and test tools for device monitoring, configuration and control across platforms."
  ],
  [
    "围绕智能眼镜音频场景开展声音事件、环境场景与语音识别模型的方案研究、接入与测试验证；搭建统一音频测试工具，支持模型比较、批量测试、日志记录和问题定位。",
    "圍繞智能眼鏡音頻場景開展聲音事件、環境場景與語音識別模型的方案研究、接入與測試驗證；搭建統一音頻測試工具，支援模型比較、批量測試、日誌記錄和問題定位。",
    "Research, integrate and evaluate sound-event detection, acoustic-scene classification and speech-recognition models for smart glasses. Build shared testing tools for model comparison, batch testing, logging and troubleshooting."
  ],
  [
    "长沙市印梦科技有限公司",
    "長沙市印夢科技有限公司",
    "Changsha Yinmeng Technology Co., Ltd."
  ],
  [
    "设备调试与测试实习",
    "設備調試與測試實習",
    "Equipment Testing Intern"
  ],
  [
    "基于ESP32搭建蓝牙PCM接收、实时缓存、40 kHz超声调制、功放与换能器阵列发声链路，完成第一代工程样机验证。",
    "基於ESP32搭建藍牙PCM接收、即時緩存、40 kHz超聲調制、功放與換能器陣列發聲鏈路，完成第一代工程樣機驗證。",
    "Built and validated a first-generation ESP32 prototype spanning Bluetooth PCM reception, real-time buffering, 40 kHz modulation, amplification and an ultrasonic transducer array."
  ],
  [
    "如果你在寻找消费电子、硬件、嵌入式或音频方向的实习生，欢迎联系我。",
    "如果你正在尋找消費電子、硬件、嵌入式或音頻方向的實習生，歡迎聯絡我。",
    "Looking for an intern in consumer electronics, hardware, embedded systems or audio? Let’s talk."
  ],
  [
    "SoundTest、ASRtest、DeerWebTranslator、MacDuo与READMEWriter：覆盖音频模型测试、多Runtime集成、浏览器扩展、macOS交互与工程文档工具。",
    "SoundTest、ASRtest、DeerWebTranslator、MacDuo與READMEWriter：涵蓋音頻模型測試、多Runtime整合、瀏覽器擴充功能、macOS互動與工程文件工具。",
    "SoundTest, ASRtest, DeerWebTranslator, MacDuo and READMEWriter: audio model testing, multi-runtime integration, browser extensions, macOS interaction and engineering documentation tools."
  ],
  [
    "工程工具与软件项目",
    "工程工具與軟件項目",
    "Engineering Tools & Software"
  ],
  [
    "SoundTest、ASRtest、DeerWebTranslator、MacDuo与READMEWriter：覆盖音频模型测试、多Runtime集成、浏览器扩展、macOS交互与工程文档工具。",
    "SoundTest、ASRtest、DeerWebTranslator、MacDuo與READMEWriter：涵蓋音頻模型測試、多Runtime整合、瀏覽器擴充功能、macOS互動與工程文件工具。",
    "SoundTest, ASRtest, DeerWebTranslator, MacDuo and READMEWriter: audio model testing, multi-runtime integration, browser extensions, macOS interaction and engineering documentation tools."
  ],
  [
    "工程工具与软件项目",
    "工程工具與軟件項目",
    "Engineering Tools & Software"
  ],
  [
    "独立完成iPhone、iPad、Android、微信小程序与Apple Watch控制端开发及联调，覆盖设备发现、连接状态、参数配置、同步校准与异常反馈。",
    "獨立完成iPhone、iPad、Android、微信小程式與Apple Watch控制端開發及聯調，涵蓋設備發現、連接狀態、參數設定、同步校準與異常回饋。",
    "Independently developed and integrated controls for iPhone, iPad, Android, WeChat Mini Program and Apple Watch, covering discovery, connection status, configuration, sync calibration and error feedback."
  ],
  [
    "硬件原型、嵌入式音频链路及多端控制已完成首轮验证；后续继续扩展设备覆盖与长期稳定性测试。",
    "硬件原型、嵌入式音頻鏈路及多端控制已完成首輪驗證；後續繼續擴展設備覆蓋與長期穩定性測試。",
    "Initial testing of the hardware prototype, embedded audio pipeline and cross-platform controls is complete. Next steps are broader device compatibility testing and long-term stability testing."
  ],
  [
    "基于ESP32的定向音频工程项目，围绕蓝牙PCM音频接收、实时缓存、40 kHz超声调制、功率放大与换能器阵列建立完整发声链路，并完成第一代工程样机验证。",
    "基於ESP32的定向音頻工程項目，圍繞藍牙PCM音頻接收、即時緩存、40 kHz超聲調制、功率放大與換能器陣列建立完整發聲鏈路，並完成第一代工程樣機驗證。",
    "An ESP32-based directional speaker with Bluetooth PCM input, real-time audio buffering, 40 kHz ultrasonic modulation, power amplification and a transducer array. The first-generation prototype has been built and tested."
  ],
  [
    "蓝牙PCM音频接收",
    "藍牙PCM音頻接收",
    "Bluetooth PCM audio reception"
  ],
  [
    "实时音频缓存与更新",
    "即時音頻緩存與更新",
    "Real-time audio buffering and updates"
  ],
  [
    "PWM/40 kHz超声调制",
    "PWM/40 kHz超聲調制",
    "PWM/40 kHz ultrasonic modulation"
  ],
  [
    "系统联调与异常排查",
    "系統聯調與異常排查",
    "System integration and troubleshooting"
  ],
  [
    "功放与信号链搭建",
    "功放與信號鏈搭建",
    "Amplifier and signal-path assembly"
  ],
  [
    "换能器阵列集成",
    "換能器陣列整合",
    "Transducer-array integration"
  ],
  [
    "原理图/PCB设计与打样",
    "原理圖/PCB設計與打樣",
    "Schematics/PCB design and fabrication"
  ],
  [
    "输出与系统状态测试",
    "輸出與系統狀態測試",
    "Output and system-state testing"
  ],
  [
    "实验",
    "實驗",
    "Experiments"
  ],
  [
    "移动端音频模型测试与验证工具",
    "流動端音頻模型測試與驗證工具",
    "Mobile audio model testing and validation"
  ],
  [
    "在iPhone/iPad统一接入6组声音事件与环境场景模型，覆盖sherpa-onnx/ONNX Runtime、TensorFlow Lite等推理路径，并建立录音、批量WAV、重采样、滑动分窗、日志及事件时间线流程。",
    "在iPhone/iPad統一接入6組聲音事件與環境場景模型，涵蓋sherpa-onnx/ONNX Runtime、TensorFlow Lite等推理路徑，並建立錄音、批量WAV、重新取樣、滑動分窗、日誌及事件時間線流程。",
    "Integrated six groups of sound-event and acoustic-scene models on iPhone/iPad through sherpa-onnx/ONNX Runtime and TensorFlow Lite, with recording, batch WAV tests, resampling, sliding windows, logging and event timelines."
  ],
  [
    "针对猫叫、狗叫、咳嗽、笑声和鼓掌，在iPhone模拟器完成EfficientAT 500条统一样本批测，并完成ONNX适配、Accelerate前处理与Golden Fixture数值核对。",
    "針對貓叫、狗叫、咳嗽、笑聲和鼓掌，在iPhone模擬器完成EfficientAT 500條統一樣本批測，並完成ONNX適配、Accelerate前處理與Golden Fixture數值核對。",
    "Ran a unified 500-sample EfficientAT batch test on an iPhone simulator for cat and dog sounds, coughing, laughter and applause; completed ONNX adaptation, Accelerate preprocessing and numerical checks against golden fixtures."
  ],
  [
    "多Runtime本地语音识别测试工具",
    "多Runtime本地語音識別測試工具",
    "Multi-runtime local speech-recognition test tool"
  ],
  [
    "在iPhone/iPad统一集成Zipformer、Whisper、Vosk、SenseVoice、Paraformer与Fun-ASR-Nano等8组模型，覆盖流式与非流式识别。",
    "在iPhone/iPad統一整合Zipformer、Whisper、Vosk、SenseVoice、Paraformer與Fun-ASR-Nano等8組模型，涵蓋串流與非串流識別。",
    "Integrated eight model groups on iPhone/iPad, including Zipformer, Whisper, Vosk, SenseVoice, Paraformer and Fun-ASR-Nano, covering streaming and non-streaming recognition."
  ],
  [
    "整合sherpa-onnx/ONNX Runtime、whisper.cpp、Vosk、llama.cpp/GGML，支持最多100个WAV批测及约1.86 GB模型资源的Manifest/SHA256管理。",
    "整合sherpa-onnx/ONNX Runtime、whisper.cpp、Vosk、llama.cpp/GGML，支援最多100個WAV批測及約1.86 GB模型資源的Manifest/SHA256管理。",
    "Unified sherpa-onnx/ONNX Runtime, whisper.cpp, Vosk and llama.cpp/GGML; supports batches of up to 100 WAV files and Manifest/SHA256 management of approximately 1.86 GB of model assets."
  ],
  [
    "工具05 · Codex技能",
    "工具05 · Codex技能",
    "TOOL 05 · Codex Skill"
  ],
  [
    "深圳科创学院",
    "深圳科創學院",
    "Shenzhen InnoX Academy"
  ],
  [
    "Audio signal path",
    "音頻信號鏈路",
    "Audio signal path"
  ],
  [
    "ENGINEERING TOOLS & SOFTWARE",
    "工程工具與軟件",
    "ENGINEERING TOOLS & SOFTWARE"
  ]
].forEach(([source, traditional, english]) => { cn[source] = source; tw[source] = traditional; en[source] = english; });

  [
  [
    "SoundTest、ASRtest、DeerWebTranslator、MacDuo与READMEWriter：音频测试、工程工具与软件项目，另附Computer Use实验。",
    "SoundTest、ASRtest、DeerWebTranslator、MacDuo與READMEWriter：音頻測試、工程工具與軟件項目，另附Computer Use實驗。",
    "SoundTest, ASRtest, DeerWebTranslator, MacDuo and READMEWriter: audio testing, engineering tools and software projects, plus a separate Computer Use experiment."
  ],
  [
    "个人独立完成从PCB、嵌入式蓝牙音频链路到多端控制的软硬件产品原型。以轻量中继连接音源与多个播放终端，支持独立音量、声道分配及同步校准，已完成首轮验证。",
    "個人獨立完成從PCB、嵌入式藍牙音頻鏈路到多端控制的軟硬件產品原型。以輕量中繼連接音源與多個播放終端，支援獨立音量、聲道分配及同步校準，已完成首輪驗證。",
    "Independently built a hardware/software prototype from PCB design and embedded Bluetooth audio to multi-platform controls. A lightweight relay connects an audio source to multiple playback devices, with independent volume, channel assignment and sync calibration; initial validation is complete."
  ],
  [
    "独立完成首版PCB原理图/Layout、打样、焊接、Bring-up与板级功能验证，实现硬件原型与移动终端稳定连接。",
    "獨立完成首版PCB原理圖/Layout、打樣、焊接、Bring-up與板級功能驗證，實現硬件原型與流動終端穩定連接。",
    "Independently completed PCB schematics and layout, fabrication, soldering, bring-up and board-level validation, establishing stable connections between the prototype and mobile devices."
  ],
  [
    "Consumer Electronics · Embedded Audio",
    "消费电子 · 嵌入式音频",
    "消費電子 · 嵌入式音頻"
  ],
  [
    "EQUIPMENT TESTING INTERNSHIP",
    "设备调试与测试实习",
    "設備調試與測試實習"
  ],
  [
    "Embedded Audio",
    "嵌入式音频",
    "嵌入式音頻"
  ],
  [
    "Prototype",
    "原型开发",
    "原型開發"
  ],
  [
    "Validation",
    "工程验证",
    "工程驗證"
  ],
  [
    "Bring-up",
    "上电调试",
    "上電調試"
  ],
  [
    "Audio",
    "音频",
    "音頻"
  ],
  [
    "Debugging",
    "调试排障",
    "調試排障"
  ],
  [
    "Logging",
    "日志记录",
    "日誌記錄"
  ],
  [
    "Integration",
    "系统集成",
    "系統整合"
  ],
  [
    "Web",
    "网页开发",
    "網頁開發"
  ],
  [
    "AI Audio",
    "AI音频",
    "AI音頻"
  ],
  [
    "PROJECT 01",
    "项目01",
    "項目01"
  ],
  [
    "PROJECT 02",
    "项目02",
    "項目02"
  ],
  [
    "ENGINEERING TOOLS & SOFTWARE",
    "工程工具与软件",
    "工程工具與軟件"
  ],
  [
    "Built for GitHub Pages · Engineering first",
    "基于GitHub Pages · 以工程为先",
    "基於GitHub Pages · 以工程為先"
  ],
  [
    "PCB · Bring-up",
    "PCB · 上电调试",
    "PCB · 上電調試"
  ],
  [
    "Embedded Bluetooth Audio",
    "嵌入式蓝牙音频",
    "嵌入式藍牙音頻"
  ],
  [
    "First PCB · Hardware Bring-up",
    "首版PCB · 硬件上电调试",
    "首版PCB · 硬件上電調試"
  ],
  [
    "Independent Volume",
    "独立音量",
    "獨立音量"
  ],
  [
    "Channel",
    "声道",
    "聲道"
  ],
  [
    "Sync & Delay",
    "同步与延迟",
    "同步與延遲"
  ],
  [
    "iOS APP",
    "iOS应用",
    "iOS應用"
  ],
  [
    "ANDROID APP",
    "Android应用",
    "Android應用"
  ],
  [
    "UI",
    "界面",
    "介面"
  ],
  [
    "Apple Watch UI",
    "Apple Watch界面",
    "Apple Watch介面"
  ],
  [
    "iPad UI",
    "iPad界面",
    "iPad介面"
  ],
  [
    "SoundShare project page",
    "SoundShare项目介绍",
    "SoundShare項目介紹"
  ],
  [
    "designed by Roy",
    "由Roy设计",
    "由Roy設計"
  ],
  [
    "Bluetooth Audio",
    "蓝牙音频",
    "藍牙音頻"
  ],
  [
    "Buffer",
    "音频缓存",
    "音頻緩存"
  ],
  [
    "40 kHz Modulation/PWM",
    "40 kHz调制/PWM",
    "40 kHz調制/PWM"
  ],
  [
    "Amplifier",
    "功率放大",
    "功率放大"
  ],
  [
    "Ultrasonic Array",
    "超声换能器阵列",
    "超聲換能器陣列"
  ],
  [
    "Audio signal path",
    "音频信号链路",
    "音頻信號鏈路"
  ],
  [
    "Ultrasonic Directional Speaker",
    "超声波定向扬声器",
    "超聲波定向揚聲器"
  ],
  [
    "TOOL 01 · AUDIO VALIDATION",
    "工具01 · 音频验证",
    "工具01 · 音頻驗證"
  ],
  [
    "TOOL 02 · AUDIO VALIDATION",
    "工具02 · 音频验证",
    "工具02 · 音頻驗證"
  ],
  [
    "TOOL 03 · WEB EXTENSION",
    "工具03 · 浏览器扩展",
    "工具03 · 瀏覽器擴充功能"
  ],
  [
    "TOOL 04 · macOS",
    "工具04 · macOS",
    "工具04 · macOS"
  ],
  [
    "EXPERIMENTS",
    "实验",
    "實驗"
  ],
  [
    "WANDU · Astra Computer Use/FL Studio",
    "晚渡 · Astra计算机操作实验/FL Studio",
    "晚渡 · Astra電腦操作實驗/FL Studio"
  ],
  [
    "Product · Technology · Entrepreneurship",
    "产品 · 技术 · 创业",
    "產品 · 技術 · 創業"
  ]
].forEach(([source, simplified, traditional]) => { cn[source] = simplified; tw[source] = traditional; en[source] = source; });


  [
  [
    "移动端声音模型测试",
    "行動端聲音模型測試",
    "Mobile sound model testing"
  ],
  [
    "在iPhone/iPad测试声音事件与环境场景模型，支持录音、批量WAV测试和事件时间线。",
    "在iPhone/iPad測試聲音事件與環境場景模型，支援錄音、批次WAV測試和事件時間軸。",
    "Test sound-event detection and acoustic-scene classification models on iPhone/iPad, with audio recording, batch WAV tests and event timelines."
  ],
  [
    "端侧语音识别测试与转写",
    "端側語音識別測試與轉寫",
    "On-device speech recognition testing and transcription"
  ],
  [
    "在iPhone/iPad对比多种语音识别模型，支持流式识别、文件转写和批量WAV测试。",
    "在iPhone/iPad對比多種語音識別模型，支援串流識別、檔案轉寫和批次WAV測試。",
    "Compare speech-recognition models on iPhone/iPad using live audio, file transcription and batch WAV tests."
  ],
  [
    "Mac上的CarPlay接收端",
    "Mac上的CarPlay接收端",
    "CarPlay receiver for Mac"
  ],
  [
    "在Mac上使用CarPlay，通过USB或同一Wi-Fi网络连接iPhone。可切换音频输出设备、调整画面分辨率，并用系统媒体控件管理播放。",
    "在Mac上使用CarPlay，透過USB或同一Wi-Fi網路連接iPhone。可切換音訊輸出裝置、調整畫面解析度，並用系統媒體控制項管理播放。",
    "Use CarPlay on your Mac by connecting your iPhone over USB or the same Wi-Fi network. Switch audio output devices, adjust the display resolution, and manage playback with system media controls."
  ],
  [
    "Windows上的无线CarPlay接收端",
    "Windows上的無線CarPlay接收端",
    "Wireless CarPlay receiver for Windows"
  ],
  [
    "在Windows上使用iPhone的CarPlay。支持USB直连、电脑热点和局域网连接，可在独立窗口用鼠标或触控板操作，并通过系统媒体控件管理播放。",
    "在Windows上使用iPhone的CarPlay。支援USB直連、電腦熱點和區域網路連線，可在獨立視窗用滑鼠或觸控板操作，並透過系統媒體控制項管理播放。",
    "Use your iPhone’s CarPlay in a dedicated window on Windows over USB, a PC hotspot, or a local network. Navigate with a mouse or trackpad and manage playback with system media controls."
  ],
  [
    "网页原位翻译扩展",
    "網頁原位翻譯擴充功能",
    "In-page web translation"
  ],
  [
    "在当前网页阅读译文，支持原文与双语切换及可配置的模型服务，设计参考KISS Translator与TWP。",
    "在目前網頁閱讀譯文，支援原文與雙語切換及可設定的模型服務，設計參考KISS Translator與TWP。",
    "Translate text directly on a webpage and switch between the original and bilingual views. Supports configurable model services, with design references from KISS Translator and TWP."
  ],
  [
    "铰链驱动的桌面视觉实验",
    "鉸鏈驅動的桌面視覺實驗",
    "Hinge-driven desktop visual experiment"
  ],
  [
    "基于MacBook-Duo改进，用兼容MacBook的铰链角度控制桌面效果，支持菜单栏、快捷键与独立设置。",
    "基於MacBook-Duo改進，用相容MacBook的鉸鏈角度控制桌面效果，支援選單列、快捷鍵與獨立設定。",
    "Control desktop visual effects with the lid angle of a compatible MacBook. Built on MacBook-Duo, with menu bar controls, keyboard shortcuts and dedicated settings."
  ],
  [
    "README写作与检查技能",
    "README寫作與檢查技能",
    "README writing and validation skill"
  ],
  [
    "面向Codex整理项目介绍、功能与使用步骤，提供视觉规范、证据记录与离线文档校验。",
    "面向Codex整理項目介紹、功能與使用步驟，提供視覺規範、證據記錄與離線文件校驗。",
    "A Codex skill for writing project overviews, feature descriptions and setup instructions, with formatting guidelines, evidence tracking and offline documentation checks."
  ],
  [
    "音频测试、网页翻译、桌面交互与README工具，另附Astra电脑操作实验。",
    "音頻測試、網頁翻譯、桌面互動與README工具，另附Astra電腦操作實驗。",
    "Audio testing, web translation, desktop interaction and README tools, plus an Astra Computer Use experiment."
  ],
  [
    "详情·源码",
    "詳情·原始碼",
    "Details · Source"
  ],
  [
    "工具04 · Codex技能",
    "工具04 · Codex技能",
    "TOOL 04 · CODEX SKILL"
  ],
  [
    "《晚渡》完全由Codex GPT-6 Astra模型操作MacBook上的FL Studio完成，是Astra Computer Use测试，并非个人作品。可试听音频、查看工程与MIDI。",
    "《晚渡》完全由Codex GPT-6 Astra模型操作MacBook上的FL Studio完成，是Astra Computer Use測試，並非個人作品。可試聽音訊、查看工程與MIDI。",
    "WANDU was created entirely by Codex GPT-6 Astra operating FL Studio on a MacBook as a Computer Use test. It is not my own musical work. Listen to the result or explore the project and MIDI files."
  ],
  [
    "TOOL 04 · macOS",
    "工具04 · macOS",
    "TOOL 04 · macOS"
  ],
  [
    "TOOL 03 · WINDOWS",
    "工具03 · Windows",
    "TOOL 03 · WINDOWS"
  ],
  [
    "TOOL 05 · WEB EXTENSION",
    "工具05 · 瀏覽器擴充功能",
    "TOOL 05 · WEB EXTENSION"
  ],
  [
    "TOOL 03 · macOS",
    "工具03 · macOS",
    "TOOL 03 · macOS"
  ]
].forEach(([source, traditional, english]) => { cn[source] = source; tw[source] = traditional; en[source] = english; });
  [["TOOL 04 · macOS", "工具04 · macOS"], ["TOOL 03 · WINDOWS", "工具03 · Windows"], ["TOOL 05 · WEB EXTENSION", "工具05 · 浏览器扩展"], ["TOOL 03 · macOS", "工具03 · macOS"]].forEach(([source, simplified]) => { cn[source] = simplified; });

  [["MacPlay发行附件累计下载量", "MacPlay發行附件累計下載量", "MacPlay total release asset downloads"], ["MacPlay的GitHub Star数", "MacPlay的GitHub Star數", "MacPlay GitHub stars"], ["WinPlay发行附件累计下载量", "WinPlay發行附件累計下載量", "WinPlay total release asset downloads"], ["WinPlay的GitHub Star数", "WinPlay的GitHub Star數", "WinPlay GitHub stars"]].forEach(([source, traditional, english]) => { cn[source] = source; tw[source] = traditional; en[source] = english; });

  [["MacDuo发行附件累计下载量", "MacDuo發行附件累計下載量", "MacDuo total release asset downloads"], ["MacDuo的GitHub Star数", "MacDuo的GitHub Star數", "MacDuo GitHub stars"]].forEach(([source, traditional, english]) => { cn[source] = source; tw[source] = traditional; en[source] = english; });

  // Resume-aligned facts, October 2026.
  [
  [
    "雷鸟创新技术（深圳）有限公司",
    "雷鳥創新技術（深圳）有限公司",
    "RayNeo Innovation Technology (Shenzhen) Co., Ltd."
  ],
  [
    "与ASRtest共同构成端侧音频测试平台，集成6组声音事件/场景模型。支持录音、WAV批测与日志，完成EfficientAT的ONNX适配、Accelerate前处理及与PyTorch参考实现的一致性校验。",
    "與ASRtest共同構成端側音頻測試平台，整合6組聲音事件/場景模型。支援錄音、WAV批測與日誌，完成EfficientAT的ONNX適配、Accelerate前處理及與PyTorch參考實現的一致性校驗。",
    "Part of an on-device audio testing platform with ASRtest, integrating six groups of sound-event and acoustic-scene models. Supports recording, batch WAV tests and logging, with EfficientAT adapted to ONNX, Accelerate preprocessing and consistency checks against the PyTorch reference."
  ],
  [
    "ASRtest在iPhone、iPad和Apple Watch上离线测试8组语音识别模型，支持流式识别和WAV批测。ASRtestII在Android上实时转写中英文录音，支持热词和说话人区分，可选用云端模型校对并生成摘要。",
    "ASRtest在iPhone、iPad和Apple Watch上離線測試8組語音辨識模型，支援串流辨識和WAV批次測試。ASRtestII在Android上即時轉錄中英文錄音，支援熱詞和說話者區分，可選用雲端模型校對並產生摘要。",
    "ASRtest benchmarks eight groups of speech recognition models offline on iPhone, iPad and Apple Watch, with streaming recognition and batch WAV tests. ASRtestII transcribes Mandarin and English in real time on Android, supports custom vocabulary and speaker labels, and can use a cloud model to proofread and summarize transcripts."
  ],
  [
    "Chrome双语翻译扩展，支持多供应商API与Ollama，处理动态网页、缓存去重与失败重试。设计参考KISS Translator与TWP。",
    "Chrome雙語翻譯擴充功能，支援多供應商API與Ollama，處理動態網頁、緩存去重與失敗重試。設計參考KISS Translator與TWP。",
    "A bilingual translation extension for Chrome supporting multiple API providers and Ollama, with dynamic-page handling, cache deduplication and retries. Design references include KISS Translator and TWP."
  ],
  [
    "可复用的Codex文档技能与Python校验工具，整理项目介绍、功能与使用步骤，并检查链接、锚点、徽标及证据引用。",
    "可重用的Codex文件技能與Python校驗工具，整理項目介紹、功能與使用步驟，並檢查連結、錨點、徽標及證據引用。",
    "A reusable Codex documentation skill with Python validation tools for project overviews, features and setup instructions. Checks links, anchors, badges and supporting references."
  ]
].forEach(([source, traditional, english]) => { cn[source] = source; tw[source] = traditional; en[source] = english; });

  en['2025.06 — 2025.09'] = 'Jun 2025 — Sep 2025';

  [
    ['平台：Windows', '平台：Windows', 'Platform: Windows'],
    ['平台：macOS', '平台：macOS', 'Platform: macOS'],
    ['连接：USB/热点/局域网', '連線：USB/熱點/區域網路', 'Connection: USB/Hotspot/LAN'],
    ['连接：USB/Wi-Fi', '連線：USB/Wi-Fi', 'Connection: USB/Wi-Fi'],
    ['WinPlay应用图标', 'WinPlay應用程式圖示', 'WinPlay app icon'],
    ['MacPlay应用图标', 'MacPlay應用程式圖示', 'MacPlay app icon']
  ].forEach(([source, traditional, english]) => { cn[source] = source; tw[source] = traditional; en[source] = english; });

  // Internship summaries for the home page.
  [
    ["在智能眼镜实机跑通多路音频采集、重采样和端侧语音转写，开发Windows配套测试工具。将多路并行推理改为同步录音、一路实时转写、其余通道录后处理。真实佩戴测试中，实时转写在录音结束时追上采集进度。", "在智能眼鏡實機跑通多路音頻擷取、重新取樣和端側語音轉寫，開發Windows配套測試工具。將多路並行推論改為同步錄音、一路即時轉寫、其餘通道錄後處理。實際佩戴測試中，即時轉寫在錄音結束時追上擷取進度。", "Built and tested multichannel audio capture, resampling, and on-device transcription on smart glasses, along with a Windows test tool. Replaced parallel inference with synchronized recording, live transcription on one channel, and post-processing on the others. In wear tests, live transcription caught up with audio capture by the end of the recording."],
    ["搭建支持断点续测和结果导出的眼镜端声音事件识别批测流程。用同一批500条音频对比5种模型，获得2500项实测结果，比较目标命中、处理耗时和内存占用。", "搭建支援斷點續測和結果匯出的眼鏡端聲音事件辨識批次測試流程。用同一批500條音頻對比5種模型，取得2500項實測結果，比較目標命中、處理耗時和記憶體用量。", "Built a resumable batch testing workflow for sound event detection on the glasses, with result export. Ran five models on the same 500 audio clips and used the 2,500 on-device results to compare target detection, processing time, and memory use."],
    ["对656条去重录音运行3组ASR配置，共完成1968次识别。定位短录音空转写和尾字丢失的原因，修复流式识别的尾部刷新与解码收尾流程，并对问题样本和静音对照进行复测。", "對656條去重錄音執行3組ASR設定，共完成1968次辨識。找出短錄音空白轉寫和尾字遺失的原因，修復串流辨識的尾部刷新與解碼收尾流程，並對問題樣本和靜音對照進行複測。", "Ran 1,968 recognition tests across three ASR configurations on 656 unique recordings. Traced empty transcripts and missing final words on short recordings to end-of-input handling, fixed buffer flushing and decoder finalization, and retested affected clips and silent controls."],
    ["参与儿童智能运动陪伴机器人的竞品与技术可行性调研，整理需求清单、功能优先级和MVP验收要求，为方案讨论提供依据。", "參與兒童智能運動陪伴機械人的競品與技術可行性調研，整理需求清單、功能優先級和MVP驗收要求，為方案討論提供依據。", "Researched competing products and assessed technical feasibility for a children’s exercise companion robot. Documented requirements, feature priorities, and MVP acceptance criteria to support product planning."],
    ["设计设备与App的交互、状态同步和异常反馈，制作可点击原型和联动演示。参与音视频及智能硬件拆解、功能测试和问题复现。", "設計設備與App的互動、狀態同步和異常回饋，製作可點擊原型和聯動演示。參與音視頻及智能硬件拆解、功能測試和問題重現。", "Designed device-to-app interactions, state synchronization, and error feedback. Built clickable prototypes and integration demos, and helped tear down audiovisual and smart hardware, test features, and reproduce faults."],
    ["调研不同消费电子产品及其应用场景，对比关键参数、核心功能、用户需求和产品定位，将多来源资料整理成结构化调研记录与阶段性结论。", "調研不同消費電子產品及其應用場景，比較關鍵參數、核心功能、用戶需求和產品定位，將多來源資料整理成結構化調研記錄與階段性結論。", "Researched competing consumer electronics products and their use cases. Compared specifications, features, user needs, and market positioning, then consolidated findings from multiple sources into research notes and interim conclusions."],
    ["参与超声波刀设备调试与性能测试，调整工作频率和驱动参数，记录设备运行状态，对比不同参数组合下的表现。", "參與超聲波刀設備調試與性能測試，調整工作頻率和驅動參數，記錄設備運行狀態，比較不同參數組合下的表現。", "Helped tune and test ultrasonic cutting equipment by adjusting operating frequencies and drive parameters, monitoring operation, and comparing performance across settings."],
    ["协助样机调试和异常复现，整理测试数据并反馈问题，积累超声换能器与驱动系统的调试经验。", "協助樣機調試和異常重現，整理測試數據並回報問題，累積超聲換能器與驅動系統的調試經驗。", "Helped debug prototypes, reproduce faults, organize test data, and report issues while gaining hands-on experience with ultrasonic transducers and drive systems."]
  ].forEach(([source, traditional, english]) => { cn[source] = source; tw[source] = traditional; en[source] = english; });

  // SoundShare public product page and home card.
  [
    ["音享贴是一款跨品牌蓝牙音频共享配件。一部手机或电脑连接两副耳机或两台音箱，支持独立音量与播放时差调节。", "音享貼是一款跨品牌藍牙音訊共享配件。一部手機或電腦連接兩副耳機或兩台喇叭，支援獨立音量與播放時差調節。", "SoundShare lets two pairs of headphones or two speakers from different brands share audio from one phone or computer, with separate volume and timing controls."],
    ["双路控制", "雙路控制", "Controls"],
    ["原型验证", "原型驗證", "Prototype"],
    ["一起听，各自调。", "一起聽，各自調。", "Listen together."],
    ["音享贴把手机或电脑的声音传到两副蓝牙耳机，或两台不同品牌的蓝牙音箱。", "音享貼把手機或電腦的聲音傳到兩副藍牙耳機，或兩台不同品牌的藍牙喇叭。", "Share audio from one phone or computer with two pairs of Bluetooth headphones or two Bluetooth speakers, even across brands."],
    ["试试双路控制", "試試雙路控制", "Try the controls"],
    ["查看使用场景", "查看使用場景", "See it in use"],
    ["白色音享贴蓝牙音频共享配件", "白色音享貼藍牙音訊共享配件", "White SoundShare Bluetooth audio accessory"],
    ["产品外观概念图", "產品外觀概念圖", "Product concept render"],
    ["用手边的设备一起听。", "用手邊的裝置一起聽。", "Listen together with the gear you own."],
    ["两个人看一块屏幕，各自听到完整的立体声。换到户外，两台音箱也能播同一首歌。", "兩個人看一塊螢幕，各自聽到完整的立體聲。換到戶外，兩台喇叭也能播同一首歌。", "Watch together and hear the full stereo mix on both pairs of headphones. Outdoors, bring two speakers and share a playlist."],
    ["深夜看球", "深夜看球", "A late-night match"],
    ["室友已经睡了。笔记本上的比赛还在继续，两个人戴上各自的耳机，都能听到解说。", "室友已經睡了。筆電上的比賽還在繼續，兩個人戴上各自的耳機，都能聽到解說。", "Watch on one laptop with two pairs of headphones. You both hear the commentary without waking your roommates."],
    ["散步听歌", "散步聽歌", "A shared playlist"],
    ["一个人喜欢把鼓点听得更清楚，另一个人想留意周围的声音。调低自己的音量，对方那边照旧。", "一個人喜歡把鼓點聽得更清楚，另一個人想留意周圍的聲音。調低自己的音量，對方那邊照舊。", "One of you likes a louder beat. The other wants to hear the street. Turn your own volume down without changing theirs."],
    ["露营放歌", "露營播歌", "Music at camp"],
    ["朋友各带来一台音箱，品牌也不同。把两台音箱分别放在餐桌和帐篷旁，播放同一份歌单。", "朋友各帶來一台喇叭，品牌也不同。把兩台喇叭分別放在餐桌和帳篷旁，播放同一份歌單。", "Connect two speakers from different brands and play the same playlist by the picnic table and the tent."],
    ["双路控制", "雙路控制", "Controls"],
    ["音量可以分开调。", "音量可以分開調。", "Your volume, your call."],
    ["先试着只调低一副耳机的音量。再打开音量同步，拖动任意一条滑块，两边就会一起变化。两台音箱联播时，还可以在应用里微调出声时差。", "先試著只調低一副耳機的音量。再開啟音量同步，拖動任一滑桿，兩邊就會一起變化。兩台喇叭聯播時，還可以在應用程式裡微調出聲時差。", "Turn down one pair of headphones. Then link the controls and move either slider to adjust both. For speakers, the companion app also lets you fine-tune the timing."],
    ["音量示意", "音量示意", "Volume demo"],
    ["音量同步", "音量同步", "Link volumes"],
    ["设备1", "裝置1", "Device 1"],
    ["设备2", "裝置2", "Device 2"],
    ["仅作交互演示，不会改变设备音量。", "僅作互動示範，不會改變裝置音量。", "This demo won’t change your device volume."],
    ["独立全栈开发", "獨立全端開發", "Solo full-stack development"],
    ["从第一块电路板到双路播放", "從第一塊電路板到雙路播放", "From the first board to two audio outputs"],
    ["我独立完成了音享贴的硬件设计、嵌入式固件和多端控制应用开发。从首版电路板的设计、焊接与调试，到两台蓝牙设备同时播放立体声，我逐步完成了软硬件联调和实机验证。", "我獨立完成了音享貼的硬體設計、嵌入式韌體和多端控制應用程式開發。從首版電路板的設計、焊接與除錯，到兩台藍牙裝置同時播放立體聲，我逐步完成了軟硬體整合與實機驗證。", "I built SoundShare independently, from the hardware and embedded firmware to the companion apps. I designed, soldered and tested the first circuit board, then verified that the prototype could stream stereo audio to two Bluetooth devices at once."],
    ["设备兼容性", "裝置相容性", "Compatibility"],
    ["从入耳式耳机到蓝牙音箱", "從入耳式耳機到藍牙喇叭", "From earbuds to speakers"],
    ["已用多个品牌的真无线耳机、头戴式耳机和蓝牙音箱验证连接与播放。不同型号的组合仍需逐一测试。", "已用多個品牌的真無線耳機、頭戴式耳機和藍牙喇叭驗證連接與播放。不同型號的組合仍需逐一測試。", "I tested pairing and playback with wireless earbuds, over-ear headphones and speakers from several brands. Compatibility still depends on the specific pairing."],
    ["播放校准", "播放校準", "Timing"],
    ["让两台音箱的鼓点对齐", "讓兩台喇叭的鼓點對齊", "Matching the beat"],
    ["同一声鼓点，听起来可能有两下。原型支持按0.5ms的步长微调两路播放时差。看视频时，声音和画面是否对齐还需单独验证。", "同一聲鼓點，聽起來可能有兩下。原型支援以0.5ms為單位微調兩路播放時差。看影片時，聲音和畫面是否對齊還需單獨驗證。", "When a single beat sounds like two, you can adjust the relative timing in 0.5 ms steps. Lip sync with video is a separate test."],
    ["每台设备，单独控制。", "每台裝置，單獨控制。", "A control for each device."],
    ["手机和平板上能看到两台设备的连接状态，抬腕就能调节音量。Windows客户端也支持设备连接和音量同步。", "手機和平板上能看到兩台裝置的連接狀態，抬腕就能調節音量。Windows用戶端也支援裝置連接和音量同步。", "Check both connections on a phone or tablet and adjust volume from your wrist. The Windows app also supports pairing and linked volume controls."],
    ["微信小程序", "微信小程式", "WeChat Mini Program"],
    ["连接设备", "連接裝置", "Pair devices"],
    ["查看附近的音享贴，选择要连接的设备。", "查看附近的音享貼，選擇要連接的裝置。", "Find a nearby SoundShare and select it to connect."],
    ["调节音量", "調節音量", "Adjust volume"],
    ["拖动滑块快速调节，或用加减键微调。", "拖動滑桿快速調節，或用加減鍵微調。", "Drag the slider or use the plus and minus buttons for small changes."],
    ["在微信里连接", "在微信裡連接", "Connect in WeChat"],
    ["通过小程序查找设备、管理连接和调节音量，无需另外安装应用。", "透過小程式尋找裝置、管理連接和調節音量，無需另外安裝應用程式。", "Find devices, manage connections and adjust volume without installing a separate app."],
    ["腕上调音", "腕上調音", "Wrist controls"],
    ["在手表上分别查看和调节两路音量。", "在手錶上分別查看和調節兩路音量。", "Check and adjust each volume from your wrist."],
    ["同步设置", "同步設定", "Sync settings"],
    ["开启音量同步后，查看两路的延迟设置。", "開啟音量同步後，查看兩路的延遲設定。", "Link the volumes and check the timing offset."],
    ["两台设备并排看", "兩台裝置並排看", "Side-by-side controls"],
    ["在同一屏幕查看两台设备的连接状态和音量，直接选择要调整的那一台。", "在同一螢幕查看兩台裝置的連接狀態和音量，直接選擇要調整的那一台。", "See both connections and volume levels at once, then select the device you want to adjust."],
    ["你想把哪两台设备连在一起？", "你想把哪兩台裝置連在一起？", "Which devices would you pair?"],
    ["如果你也遇到过两副耳机或两台音箱没法一起播放的情况，欢迎告诉我设备型号和当时的使用场景。", "如果你也遇到過兩副耳機或兩台喇叭沒法一起播放的情況，歡迎告訴我裝置型號和當時的使用場景。", "If you’ve had trouble sharing audio, tell me which headphones or speakers you used and what you wanted to do."],
    ["角色：独立全栈开发", "角色：獨立全端開發", "Role: Solo full-stack developer"],
    ["跨品牌蓝牙音频共享", "跨品牌藍牙音訊共享", "Cross-brand Bluetooth audio"],
    ["一部手机或电脑连接两副蓝牙耳机，各自调节音量。也可以让两台不同品牌的音箱一起放歌，微调出声时差。已完成硬件原型和多端控制应用的联调。", "一部手機或電腦連接兩副藍牙耳機，各自調節音量。也可以讓兩台不同品牌的喇叭一起播歌，微調出聲時差。已完成硬體原型和多端控制應用程式的聯調。", "Share audio from one phone or computer with two pairs of headphones, each with its own volume. Pair speakers from different brands and fine-tune their timing. I built and tested the prototype with its companion apps."]
  ].forEach(([source, traditional, english]) => { tw[source] = traditional; en[source] = english; });

  const pageTitles = {
    'other-projects': { 'zh-CN': '工程工具与软件项目 · 罗宇伦Roy Luo', 'zh-TW': '工程工具與軟件項目 · 羅宇倫Roy Luo', en: 'Engineering Tools & Software · Roy Luo' },
    'index': { 'zh-CN': '罗宇伦Roy Luo', 'zh-TW': '羅宇倫Roy Luo', en: 'Roy Luo · Engineering Portfolio' },
    'soundshare': { 'zh-CN': '音享贴 · LENGHE SoundShare', 'zh-TW': '音享貼 · LENGHE SoundShare', en: 'LENGHE SoundShare · Roy Luo' },
    'ultrasonic': { 'zh-CN': '超声波定向扬声器 · Roy Luo', 'zh-TW': '超聲波定向揚聲器 · Roy Luo', en: 'Ultrasonic Directional Speaker · Roy Luo' },
    'philosophy': { 'zh-CN': '产品与创业理念 · 罗宇伦Roy Luo', 'zh-TW': '產品與創業理念 · 羅宇倫Roy Luo', en: 'Product Development & Entrepreneurship · Roy Luo' }
  };

  const labels = {
    'zh-CN': { current: '简体中文', button: '语言', aria: '选择语言' },
    'zh-TW': { current: '繁體中文', button: '語言', aria: '選擇語言' },
    en: { current: 'English', button: 'Language', aria: 'Choose language' }
  };

  const resumeAssets = {
    'zh-CN': 'assets/罗宇伦_简历.pdf?v=20261216-1',
    'zh-TW': 'assets/羅宇倫_履歷.pdf?v=20261216-1',
    en: 'assets/Roy Luo_Resume.pdf?v=20261216-1'
  };

  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  let currentLanguage;
  const isLanguage = (lang) => Object.prototype.hasOwnProperty.call(labels, lang);

  function detectLanguage() {
    let saved = '';
    try { saved = localStorage.getItem(STORAGE_KEY) || ''; } catch (_) {}
    if (isLanguage(saved)) return saved;
    const candidates = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
    for (const raw of candidates) {
      const parts = String(raw).toLowerCase().split('-');
      if (parts[0] === 'en') return 'en';
      if (parts[0] === 'zh') {
        if (parts.includes('hans')) return 'zh-CN';
        if (parts.some((part) => ['tw', 'hk', 'mo', 'hant'].includes(part))) return 'zh-TW';
        return 'zh-CN';
      }
    }
    return 'en';
  }

  function pageTitle(page = documentPage, lang = currentLanguage || detectLanguage()) {
    let key = documentPage;
    try { key = pageKey(new URL(page, location.href).pathname); } catch (_) {}
    const titles = pageTitles[key] || pageTitles['index'];
    return titles[lang] || titles['zh-CN'];
  }

  function translateValue(original, lang) {
    const key = normalize(original);
    if (!key) return original;
    const dict = lang === 'zh-CN' ? cn : (lang === 'zh-TW' ? tw : en);
    return dict[key] || original;
  }

  function collectTextNodes() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!normalize(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
        if (parent.closest('[data-i18n-ui],[data-i18n-static]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => { if (!originalText.has(node)) originalText.set(node, node.nodeValue); });
    return nodes;
  }

  function translateAttributes(lang) {
    document.querySelectorAll('[alt],[title],[aria-label],meta[name="description"]').forEach((el) => {
      if (el.closest('[data-i18n-ui],[data-i18n-static]')) return;
      if (!originalAttrs.has(el)) {
        originalAttrs.set(el, {
          alt: el.hasAttribute('alt') ? el.getAttribute('alt') : null,
          title: el.hasAttribute('title') ? el.getAttribute('title') : null,
          aria: el.hasAttribute('aria-label') ? el.getAttribute('aria-label') : null,
          description: el.matches('meta[name="description"]') ? el.getAttribute('content') : null
        });
      }
      const attrs = originalAttrs.get(el);
      if (attrs.alt !== null) el.setAttribute('alt', translateValue(attrs.alt, lang));
      if (attrs.title !== null) el.setAttribute('title', translateValue(attrs.title, lang));
      if (attrs.aria !== null) el.setAttribute('aria-label', translateValue(attrs.aria, lang));
      if (attrs.description !== null) el.setAttribute('content', translateValue(attrs.description, lang));
    });
  }

  function updateResumeLinks(lang) {
    const asset = resumeAssets[lang] || resumeAssets['zh-CN'];
    document.querySelectorAll('[data-resume-link]').forEach((el) => {
      el.setAttribute('href', asset);
    });
  }

  function renderLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang;
    collectTextNodes().forEach((node) => {
      const original = originalText.get(node);
      const leading = original.match(/^\s*/)?.[0] || '';
      const trailing = original.match(/\s*$/)?.[0] || '';
      node.nodeValue = leading + translateValue(original, lang) + trailing;
    });
    translateAttributes(lang);
    document.title = pageTitle(documentPage, lang);
    updateResumeLinks(lang);
    document.querySelectorAll('[data-lang-current]').forEach((el) => { el.textContent = labels[lang].current; });
    document.querySelectorAll('[data-lang-toggle]').forEach((el) => {
      el.setAttribute('aria-label', labels[lang].aria);
      el.setAttribute('title', labels[lang].aria);
    });
    document.querySelectorAll('[data-lang-option]').forEach((el) => {
      el.classList.toggle('active', el.dataset.langOption === lang);
      el.setAttribute('aria-checked', el.dataset.langOption === lang ? 'true' : 'false');
    });
    window.dispatchEvent(new CustomEvent('site-language-change', { detail: { lang, page: documentPage } }));
  }

  function sendLanguage(target) {
    target?.postMessage({ type: 'site:language-change', lang: currentLanguage }, location.origin);
  }

  function setLanguage(lang, { persist = true, broadcast = true } = {}) {
    if (!isLanguage(lang)) return false;
    if (lang !== currentLanguage) renderLanguage(lang);
    if (persist) { try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {} }
    if (broadcast) {
      if (window.parent !== window) sendLanguage(window.parent);
      sendLanguage(document.querySelector('.detail-shell-frame')?.contentWindow);
    }
    return true;
  }

  function createSwitcher() {
    if (document.querySelector('[data-i18n-ui]')) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'lang-switcher';
    wrapper.dataset.i18nUi = 'true';
    wrapper.innerHTML = `
      <button class="lang-toggle" id="siteLanguageToggle" type="button" data-lang-toggle aria-haspopup="menu" aria-expanded="false" aria-controls="siteLanguageMenu">
        <span class="lang-glyph" aria-hidden="true">文</span>
        <span data-lang-current>简体中文</span>
        <span class="lang-chevron" aria-hidden="true">⌄</span>
      </button>
      <div class="lang-menu" id="siteLanguageMenu" role="menu" aria-labelledby="siteLanguageToggle" hidden>
        <button type="button" role="menuitemradio" tabindex="-1" data-lang-option="zh-CN">简体中文</button>
        <button type="button" role="menuitemradio" tabindex="-1" data-lang-option="zh-TW">繁體中文</button>
        <button type="button" role="menuitemradio" tabindex="-1" data-lang-option="en">English</button>
      </div>`;

    const indexHeader = document.querySelector('.site-header');
    if (indexHeader) {
      const cta = indexHeader.querySelector('.header-cta');
      indexHeader.insertBefore(wrapper, cta || null);
    } else {
      const header = document.querySelector('.ss-nav, .detail-nav, .p-nav');
      header?.appendChild(wrapper);
    }

    const toggle = wrapper.querySelector('[data-lang-toggle]');
    const menu = wrapper.querySelector('.lang-menu');
    const options = [...wrapper.querySelectorAll('[data-lang-option]')];
    const focusOption = (index) => {
      const selected = (index + options.length) % options.length;
      options.forEach((option, i) => { option.tabIndex = i === selected ? 0 : -1; });
      options[selected].focus({ preventScroll: true });
    };
    const close = (restoreFocus = false) => {
      const wasOpen = wrapper.classList.contains('open');
      wrapper.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
      options.forEach((option) => { option.tabIndex = -1; });
      if (wasOpen && restoreFocus) toggle.focus({ preventScroll: true });
    };
    const open = (index = options.findIndex((option) => option.dataset.langOption === currentLanguage)) => {
      window.dispatchEvent(new Event('site:close-menu'));
      menu.hidden = false;
      wrapper.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      focusOption(index < 0 ? 0 : index);
    };
    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      if (wrapper.classList.contains('open')) close(true);
      else open();
    });
    toggle.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      open(event.key === 'ArrowUp' ? options.length - 1 : 0);
    });
    menu.addEventListener('keydown', (event) => {
      const index = options.indexOf(document.activeElement);
      const destinations = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: options.length - 1 };
      if (Object.prototype.hasOwnProperty.call(destinations, event.key)) {
        event.preventDefault();
        focusOption(destinations[event.key]);
      } else if (event.key === 'Tab') {
        // Let the browser move from the trigger to the next/previous control.
        close(true);
      }
    });
    options.forEach((button) => {
      button.addEventListener('click', () => {
        setLanguage(button.dataset.langOption);
        close(true);
      });
    });
    wrapper.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && wrapper.classList.contains('open')) {
        event.preventDefault();
        event.stopPropagation();
        close(true);
      }
    });
    document.addEventListener('focusin', (event) => {
      const target = event.target;
      if (target instanceof Element && target !== document.body && target !== document.documentElement && !wrapper.contains(target)) close();
    });
    document.addEventListener('click', (event) => { if (!wrapper.contains(event.target)) close(); });
  }

  window.siteLanguage = {
    get: () => currentLanguage || detectLanguage(),
    set: setLanguage,
    pageTitle
  };

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      setLanguage(isLanguage(event.newValue) ? event.newValue : detectLanguage(), { persist: false });
    }
  });
  window.addEventListener('message', (event) => {
    if (event.origin !== location.origin) return;
    const fromParent = window.parent !== window && event.source === window.parent;
    const fromDetail = event.source === document.querySelector('.detail-shell-frame')?.contentWindow;
    if (!event.source || (!fromParent && !fromDetail)) return;
    if (event.data?.type === 'site:language-change') {
      setLanguage(event.data.lang, { persist: false, broadcast: false });
    } else if (event.data?.type === 'site:language-request') {
      sendLanguage(event.source);
    }
  });

  function init() {
    createSwitcher();
    renderLanguage(currentLanguage || detectLanguage());
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'site:language-request' }, location.origin);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
