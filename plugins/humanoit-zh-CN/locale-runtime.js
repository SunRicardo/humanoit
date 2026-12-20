// Shared locale lookup used by the browser extension and the built-in translator.
(() => {
  const zhCN = Object.freeze({
    ...(globalThis.HUMANOIT_ZH_CN || {}),
    ...(globalThis.HUMANOIT_ZH_CN_EXTRA || {}),
    ...(globalThis.HUMANOIT_ZH_CN_UI || {}),
    ...(globalThis.HUMANOIT_ZH_CN_GLOBAL || {})
  });
  const dictionaries = Object.freeze({
    en: Object.freeze({}),
    "zh-CN": zhCN,
    get "zh-TW"() { return globalThis.HUMANOIT_LOCALES?.["zh-TW"] || Object.freeze({}); },
    get ja() { return globalThis.HUMANOIT_LOCALES?.ja || Object.freeze({}); },
    get ko() { return globalThis.HUMANOIT_LOCALES?.ko || Object.freeze({}); }
  });
  const supported = new Set(Object.keys(dictionaries));
  const dynamicPrefixes = {
    "zh-CN": [
      ["Could not update ", "无法更新"], ["Could not restore ", "无法恢复"], ["Could not read ", "无法读取"],
      ["Could not open ", "无法打开"], ["Could not load ", "无法加载"], ["Saved as ", "已保存为"],
      ["Preparing ", "正在准备"], ["Applying ", "正在应用"], ["Generating ", "正在生成"],
      ["Installing ", "正在安装"], ["Checking ", "正在检查"], ["Reading ", "正在读取"],
      ["Loading ", "正在加载"], ["Opening ", "正在打开"], ["Saving ", "正在保存"],
      ["Fitting ", "正在拟合"], ["Growing ", "正在生成"], ["Baking ", "正在烘焙"],
      ["Settling ", "正在稳定"], ["Removing ", "正在移除"], ["Replacing ", "正在替换"],
      ["Switch to ", "切换到"], ["Turn off ", "关闭"], ["Turn on ", "开启"], ["Copy to ", "复制到"],
      ["Set up ", "设置"], ["Choose ", "选择"], ["Review ", "检查"], ["Replace ", "替换"],
      ["Connect ", "连接"], ["Restore ", "恢复"], ["Select ", "选择"], ["Remove ", "移除"],
      ["Focus ", "聚焦"], ["Frame ", "取景"], ["Reset ", "重置"], ["Close ", "关闭"],
      ["Pick ", "选择"], ["Copy ", "复制"], ["Save ", "保存"], ["Apply ", "应用"],
      ["Show ", "显示"], ["Open ", "打开"], ["Add ", "添加"], ["Edit ", "编辑"],
      ["Use ", "使用"], ["Check ", "检查"], ["Run ", "运行"], ["Start ", "开始"],
      ["Keep ", "保留"], ["Lower ", "降低"], ["Lift ", "抬高"], ["Clear ", "清除"],
      ["Aim ", "瞄准"], ["Hold ", "按住"]
    ],
    "zh-TW": [
      ["Could not update ", "無法更新"], ["Could not restore ", "無法還原"], ["Could not read ", "無法讀取"],
      ["Could not open ", "無法開啟"], ["Could not load ", "無法載入"], ["Saved as ", "已另存為"],
      ["Preparing ", "正在準備"], ["Applying ", "正在套用"], ["Generating ", "正在產生"],
      ["Installing ", "正在安裝"], ["Checking ", "正在檢查"], ["Reading ", "正在讀取"],
      ["Loading ", "正在載入"], ["Opening ", "正在開啟"], ["Saving ", "正在儲存"],
      ["Fitting ", "正在擬合"], ["Growing ", "正在產生"], ["Baking ", "正在烘焙"],
      ["Settling ", "正在穩定"], ["Removing ", "正在移除"], ["Replacing ", "正在取代"],
      ["Switch to ", "切換為"], ["Turn off ", "關閉"], ["Turn on ", "開啟"], ["Copy to ", "複製到"],
      ["Set up ", "設定"], ["Choose ", "選擇"], ["Review ", "檢查"], ["Replace ", "取代"],
      ["Connect ", "連線"], ["Restore ", "還原"], ["Select ", "選取"], ["Remove ", "移除"],
      ["Focus ", "聚焦"], ["Frame ", "取景"], ["Reset ", "重設"], ["Close ", "關閉"],
      ["Pick ", "選擇"], ["Copy ", "複製"], ["Save ", "儲存"], ["Apply ", "套用"],
      ["Show ", "顯示"], ["Open ", "開啟"], ["Add ", "新增"], ["Edit ", "編輯"],
      ["Use ", "使用"], ["Check ", "檢查"], ["Run ", "執行"], ["Start ", "開始"],
      ["Keep ", "保留"], ["Lower ", "降低"], ["Lift ", "抬高"], ["Clear ", "清除"],
      ["Aim ", "瞄準"], ["Hold ", "按住"]
    ],
    ja: [
      ["Could not update ", "更新できません："], ["Could not restore ", "復元できません："], ["Could not read ", "読み込めません："],
      ["Could not open ", "開けません："], ["Could not load ", "読み込めません："], ["Saved as ", "次の名前で保存："],
      ["Preparing ", "準備中："], ["Applying ", "適用中："], ["Generating ", "生成中："],
      ["Installing ", "インストール中："], ["Checking ", "確認中："], ["Reading ", "読み取り中："],
      ["Loading ", "読み込み中："], ["Opening ", "開いています："], ["Saving ", "保存中："],
      ["Fitting ", "フィッティング中："], ["Growing ", "生成中："], ["Baking ", "ベイク中："],
      ["Settling ", "安定化中："], ["Removing ", "削除中："], ["Replacing ", "置換中："],
      ["Switch to ", "次に切り替え："], ["Turn off ", "オフにする："], ["Turn on ", "オンにする："], ["Copy to ", "コピー先："],
      ["Set up ", "設定："], ["Choose ", "選択："], ["Review ", "確認："], ["Replace ", "置換："],
      ["Connect ", "接続："], ["Restore ", "復元："], ["Select ", "選択："], ["Remove ", "削除："],
      ["Focus ", "フォーカス："], ["Frame ", "フレーム："], ["Reset ", "リセット："], ["Close ", "閉じる："],
      ["Pick ", "選択："], ["Copy ", "コピー："], ["Save ", "保存："], ["Apply ", "適用："],
      ["Show ", "表示："], ["Open ", "開く："], ["Add ", "追加："], ["Edit ", "編集："],
      ["Use ", "使用："], ["Check ", "確認："], ["Run ", "実行："], ["Start ", "開始："],
      ["Keep ", "保持："], ["Lower ", "下げる："], ["Lift ", "上げる："], ["Clear ", "クリア："],
      ["Aim ", "照準を合わせる："], ["Hold ", "長押し："]
    ],
    ko: [
      ["Could not update ", "업데이트할 수 없음: "], ["Could not restore ", "복원할 수 없음: "], ["Could not read ", "읽을 수 없음: "],
      ["Could not open ", "열 수 없음: "], ["Could not load ", "불러올 수 없음: "], ["Saved as ", "다른 이름으로 저장됨: "],
      ["Preparing ", "준비 중: "], ["Applying ", "적용 중: "], ["Generating ", "생성 중: "],
      ["Installing ", "설치 중: "], ["Checking ", "확인 중: "], ["Reading ", "읽는 중: "],
      ["Loading ", "불러오는 중: "], ["Opening ", "여는 중: "], ["Saving ", "저장 중: "],
      ["Fitting ", "피팅 중: "], ["Growing ", "생성 중: "], ["Baking ", "베이크 중: "],
      ["Settling ", "안정화 중: "], ["Removing ", "제거 중: "], ["Replacing ", "교체 중: "],
      ["Switch to ", "다음으로 전환: "], ["Turn off ", "끄기: "], ["Turn on ", "켜기: "], ["Copy to ", "복사 위치: "],
      ["Set up ", "설정: "], ["Choose ", "선택: "], ["Review ", "검토: "], ["Replace ", "교체: "],
      ["Connect ", "연결: "], ["Restore ", "복원: "], ["Select ", "선택: "], ["Remove ", "제거: "],
      ["Focus ", "초점: "], ["Frame ", "프레임: "], ["Reset ", "초기화: "], ["Close ", "닫기: "],
      ["Pick ", "선택: "], ["Copy ", "복사: "], ["Save ", "저장: "], ["Apply ", "적용: "],
      ["Show ", "표시: "], ["Open ", "열기: "], ["Add ", "추가: "], ["Edit ", "편집: "],
      ["Use ", "사용: "], ["Check ", "확인: "], ["Run ", "실행: "], ["Start ", "시작: "],
      ["Keep ", "유지: "], ["Lower ", "낮추기: "], ["Lift ", "올리기: "], ["Clear ", "지우기: "],
      ["Aim ", "조준: "], ["Hold ", "길게 누르기: "]
    ]
  };
  const unitForms = {
    "zh-CN": {guide:"个引导点",guides:"个引导点",strand:"根发丝",strands:"根发丝",fiber:"根纤维",fibers:"根纤维",lock:"个发束",locks:"个发束",point:"个点位",points:"个点位",contour:"条轮廓",contours:"条轮廓",pass:"轮",passes:"轮",slider:"个滑块",sliders:"个滑块",structure:"个结构",structures:"个结构",sample:"个样本",samples:"个样本",frame:"帧",frames:"帧",file:"个文件",files:"个文件",project:"个项目",projects:"个项目",reference:"张参考图",references:"张参考图",map:"张贴图",maps:"张贴图",value:"个值",values:"个值"},
    "zh-TW": {guide:"個引導點",guides:"個引導點",strand:"根髮絲",strands:"根髮絲",fiber:"根纖維",fibers:"根纖維",lock:"個髮束",locks:"個髮束",point:"個點位",points:"個點位",contour:"條輪廓",contours:"條輪廓",pass:"輪",passes:"輪",slider:"個滑桿",sliders:"個滑桿",structure:"個結構",structures:"個結構",sample:"個樣本",samples:"個樣本",frame:"格",frames:"格",file:"個檔案",files:"個檔案",project:"個專案",projects:"個專案",reference:"張參考圖",references:"張參考圖",map:"張貼圖",maps:"張貼圖",value:"個值",values:"個值"},
    ja: {guide:"個のガイド",guides:"個のガイド",strand:"本の毛髪",strands:"本の毛髪",fiber:"本の繊維",fibers:"本の繊維",lock:"束の毛束",locks:"束の毛束",point:"点",points:"点",contour:"本の輪郭",contours:"本の輪郭",pass:"回",passes:"回",slider:"個のスライダー",sliders:"個のスライダー",structure:"個の構造",structures:"個の構造",sample:"個のサンプル",samples:"個のサンプル",frame:"フレーム",frames:"フレーム",file:"個のファイル",files:"個のファイル",project:"個のプロジェクト",projects:"個のプロジェクト",reference:"枚の参照画像",references:"枚の参照画像",map:"枚のマップ",maps:"枚のマップ",value:"個の値",values:"個の値"},
    ko: {guide:"개의 가이드",guides:"개의 가이드",strand:"가닥",strands:"가닥",fiber:"개의 섬유",fibers:"개의 섬유",lock:"개의 헤어 번들",locks:"개의 헤어 번들",point:"개 점",points:"개 점",contour:"개의 윤곽선",contours:"개의 윤곽선",pass:"회",passes:"회",slider:"개의 슬라이더",sliders:"개의 슬라이더",structure:"개의 구조",structures:"개의 구조",sample:"개의 샘플",samples:"개의 샘플",frame:"프레임",frames:"프레임",file:"개의 파일",files:"개의 파일",project:"개의 프로젝트",projects:"개의 프로젝트",reference:"개의 참조 이미지",references:"개의 참조 이미지",map:"개의 맵",maps:"개의 맵",value:"개의 값",values:"개의 값"}
  };
  const unitPattern = /\b(\d[\d,]*(?:\.\d+)?)\s+(guides?|strands?|fibers?|locks?|points?|contours?|passes?|sliders?|structures?|samples?|frames?|files?|projects?|references?|maps?|values?)\b/giu;

  function normalizeLocale(value) {
    if (supported.has(value)) return value;
    if (value === "zh" || value === "zh-Hans" || value === "zh_CN") return "zh-CN";
    if (value === "zh-Hant" || value === "zh_TW") return "zh-TW";
    if (value === "jp") return "ja";
    if (value === "kr") return "ko";
    return "zh-CN";
  }

  function normalized(value) {
    return String(value).trim().replace(/\s+/gu, " ");
  }

  function lookupFragment(value, dictionary) {
    if (Object.prototype.hasOwnProperty.call(dictionary, value)) return dictionary[value];
    const titleCase = value ? value[0].toUpperCase() + value.slice(1) : value;
    if (Object.prototype.hasOwnProperty.call(dictionary, titleCase)) return dictionary[titleCase];
    const lowerCase = value.toLowerCase();
    return Object.prototype.hasOwnProperty.call(dictionary, lowerCase) ? dictionary[lowerCase] : value;
  }

  function translate(value, requestedLocale) {
    const source = String(value);
    const locale = normalizeLocale(requestedLocale);
    if (locale === "en") return source;
    const dictionary = dictionaries[locale];
    const key = normalized(source);
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      const leading = (source.match(/^\s*/u) || [""])[0];
      const trailing = (source.match(/\s*$/u) || [""])[0];
      return leading + dictionary[key] + trailing;
    }

    let match = key.match(/^(\d+(?:\.\d+)?) MB installer \+ up to (\d+(?:\.\d+)?) MB of editor files after approval$/u);
    if (match) {
      const forms = {
        "zh-CN": `${match[1]} MB 安装程序 + 最多 ${match[2]} MB 的编辑器文件（确认后下载）`,
        "zh-TW": `${match[1]} MB 安裝程式 + 最多 ${match[2]} MB 的編輯器檔案（確認後下載）`,
        ja: `インストーラー ${match[1]} MB + エディターのファイル最大 ${match[2]} MB（承認後にダウンロード）`,
        ko: `설치 프로그램 ${match[1]} MB + 편집기 파일 최대 ${match[2]} MB (승인 후 다운로드)`
      };
      return forms[locale];
    }
    match = key.match(/^Save project \((.+)\)$/u);
    if (match) return ({"zh-CN":`保存项目（${match[1]}）`,"zh-TW":`儲存專案（${match[1]}）`,ja:`プロジェクトを保存（${match[1]}）`,ko:`프로젝트 저장 (${match[1]})`})[locale];
    match = key.match(/^Open project \((.+)\)$/u);
    if (match) return ({"zh-CN":`打开项目（${match[1]}）`,"zh-TW":`開啟專案（${match[1]}）`,ja:`プロジェクトを開く（${match[1]}）`,ko:`프로젝트 열기 (${match[1]})`})[locale];
    match = key.match(/^Reset to last save · (.+)$/u);
    if (match) return ({"zh-CN":`重置到上次保存 · ${lookupFragment(match[1], dictionary)}`,"zh-TW":`重設為上次儲存狀態 · ${lookupFragment(match[1], dictionary)}`,ja:`最後に保存した状態にリセット · ${lookupFragment(match[1], dictionary)}`,ko:`마지막 저장 상태로 초기화 · ${lookupFragment(match[1], dictionary)}`})[locale];
    match = key.match(/^Reset returns to (.+)$/u);
    if (match) return ({"zh-CN":`重置后返回到 ${lookupFragment(match[1], dictionary)}`,"zh-TW":`重設後返回至${lookupFragment(match[1], dictionary)}`,ja:`リセットすると${lookupFragment(match[1], dictionary)}に戻ります`,ko:`초기화하면 ${lookupFragment(match[1], dictionary)}(으)로 돌아갑니다`})[locale];
    match = key.match(/^Missing (front|side) (reference|result) image\.$/u);
    if (match) {
      const side = match[1] === "front" ? 0 : 1;
      const type = match[2] === "reference" ? 0 : 1;
      const templates = {
        "zh-CN": [["缺少正面参考图。", "缺少侧面参考图。"], ["缺少正面结果图。", "缺少侧面结果图。"]],
        "zh-TW": [["缺少正面參考圖像。", "缺少側面參考圖像。"], ["缺少正面結果圖像。", "缺少側面結果圖像。"]],
        ja: [["正面の参照画像がありません。", "側面の参照画像がありません。"], ["正面の結果画像がありません。", "側面の結果画像がありません。"]],
        ko: [["정면 참조 이미지가 없습니다.", "측면 참조 이미지가 없습니다."], ["정면 결과 이미지가 없습니다.", "측면 결과 이미지가 없습니다."]]
      };
      return templates[locale][type][side];
    }
    match = key.match(/^My presets · (\d+)$/u);
    if (match) return ({"zh-CN":`我的预设 · ${match[1]}`,"zh-TW":`我的預設 · ${match[1]}`,ja:`マイプリセット · ${match[1]}`,ko:`내 프리셋 · ${match[1]}`})[locale];
    match = key.match(/^Review (\d+) points · (\d+) contours$/u);
    if (match) return ({"zh-CN":`检查 ${match[1]} 个点位 · ${match[2]} 条轮廓`,"zh-TW":`檢查 ${match[1]} 個點位 · ${match[2]} 條輪廓`,ja:`${match[1]} 個の点と ${match[2]} 本の輪郭を確認`,ko:`점 ${match[1]}개 · 윤곽선 ${match[2]}개 검토`})[locale];
    match = key.match(/^(\d+) paired · Edit head points$/u);
    if (match) return ({"zh-CN":`${match[1]} 对 · 编辑头部点位`,"zh-TW":`${match[1]} 組 · 編輯頭部點位`,ja:`${match[1]} 組 · 頭部の点を編集`,ko:`${match[1]}쌍 · 머리 점 편집`})[locale];
    match = key.match(/^(.+) · Esc to cancel$/u);
    if (match) return ({"zh-CN":`${lookupFragment(match[1], dictionary)} · 按 Esc 取消`,"zh-TW":`${lookupFragment(match[1], dictionary)} · 按 Esc 取消`,ja:`${lookupFragment(match[1], dictionary)} · Esc キーでキャンセル`,ko:`${lookupFragment(match[1], dictionary)} · Esc 키를 눌러 취소`})[locale];
    match = key.match(/^Reset (.+?) shape to (.+)$/u);
    if (match) return ({"zh-CN":`将${lookupFragment(match[1], dictionary)}形状重置为${lookupFragment(match[2], dictionary)}`,"zh-TW":`將${lookupFragment(match[1], dictionary)}形狀重設為${lookupFragment(match[2], dictionary)}`,ja:`${lookupFragment(match[1], dictionary)}の形状を${lookupFragment(match[2], dictionary)}にリセット`,ko:`${lookupFragment(match[1], dictionary)} 모양을 ${lookupFragment(match[2], dictionary)}(으)로 초기화`})[locale];
    match = key.match(/^Aim (.+) at view center$/u);
    if (match) return ({"zh-CN":`将${lookupFragment(match[1], dictionary)}对准视图中心`,"zh-TW":`將${lookupFragment(match[1], dictionary)}對準視口中心`,ja:`${lookupFragment(match[1], dictionary)}をビューの中心に合わせる`,ko:`${lookupFragment(match[1], dictionary)}을(를) 뷰 중앙에 맞추기`})[locale];

    const unitFormsForLocale = unitForms[locale];
    for (const [prefix, translation] of (dynamicPrefixes[locale] || []).slice().sort((left, right) => right[0].length - left[0].length)) {
      if (!key.startsWith(prefix) || key.length === prefix.length) continue;
      const suffix = lookupFragment(key.slice(prefix.length), dictionary);
      const unitSuffix = suffix.replace(unitPattern, (text, count, unit) => `${count} ${unitFormsForLocale[unit.toLowerCase()] || unit}`);
      return translation + unitSuffix;
    }

    const translatedUnits = key.replace(unitPattern, (text, count, unit) => `${count} ${unitFormsForLocale[unit.toLowerCase()] || unit}`);
    if (translatedUnits !== key) return translatedUnits;

    return source;
  }

  function has(value, requestedLocale) {
    const locale = normalizeLocale(requestedLocale);
    const key = normalized(value);
    if (Object.prototype.hasOwnProperty.call(dictionaries[locale], key)) return true;
    if (locale === "en") {
      return Object.keys(dictionaries).some(code => code !== "en" && Object.prototype.hasOwnProperty.call(dictionaries[code], key)) ||
        Object.keys(dictionaries).some(code => code !== "en" && translate(value, code) !== String(value));
    }
    return translate(value, locale) !== String(value);
  }

  globalThis.HUMANOIT_LOCALE_RUNTIME = Object.freeze({
    supported: Object.freeze(["en", "zh-CN", "zh-TW", "ja", "ko"]),
    dictionaries,
    normalizeLocale,
    has,
    translate
  });
})();
