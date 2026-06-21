const app = document.querySelector(".app");
const choiceCards = document.querySelectorAll(".choice-card");
const translationText = document.querySelector("#translationText");
const choiceStatus = document.querySelector("#choiceStatus");
const recordBtn = document.querySelector("#recordBtn");
const recordLabel = document.querySelector("#recordLabel");
const sourceText = document.querySelector("#sourceText");
const languageToggle = document.querySelector("#languageToggle");
const themeToggle = document.querySelector("#themeToggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const elderNameInput = document.querySelector("#elderNameInput");
const conversationTitle = document.querySelector("#conversation-title");
const elderAvatar = document.querySelector("#elderAvatar");
const elderSpeakerName = document.querySelector("#elderSpeakerName");
const transcriptElderName = document.querySelector("#transcriptElderName");
const fontScaleKey = "kithKinFontScale";
const themeModeKey = "kithKinThemeMode";
const fontStep = 0.08;
const minFontScale = 0.84;
const maxFontScale = 1.56;
const themeModes = ["system", "light", "dark"];
const systemColorQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

let currentLanguage = "zh";
let currentTone = "polite";
let isRecording = false;
let fontScale = loadFontScale();
let themeMode = loadThemeMode();

const copy = {
  zh: {
    htmlLang: "zh-Hans",
    pageTitle: "Kith & Kin 陪译原型",
    languageToggle: "English",
    languageToggleAria: "Switch to English",
    appTitle: "一对一实时陪译",
    textDecreaseAria: "缩小文字",
    textResetAria: "恢复默认文字大小",
    textIncreaseAria: "放大文字",
    themeModeAria: "切换颜色模式，当前：{mode}",
    themeModeLabels: {
      system: "系统",
      light: "日间",
      dark: "夜间",
    },
    loginStep: "登录后开始",
    loginTitle: "先了解背景，再把话说清楚。",
    loginLead: "AI 会先整理情境，提供“直接、礼貌、详细”三种说法；使用者确认后才翻译，避免误会与过度自动化。",
    googleLogin: "使用 Google 登录",
    supportNote: "支持医疗、银行、政府服务、超市、邻里沟通等常见跨语言场景。",
    previewAria: "主画面预览",
    miniStatus: "AI 正在守护语意",
    miniSource: "我想问医生，这个药是不是饭后吃？",
    miniAi: "请问您是指这种药需要饭后服用吗？我会帮您用较礼貌的方式询问医生。",
    setupStep: "第 1 步：背景设置",
    setupTitle: "让 AI 知道今天要协助谁、在哪个情境翻译。",
    elderLabel: "姓名 / 称谓",
    elderName: "林女士",
    userLanguageLabel: "使用者语言",
    langSimplified: "中文（简体）",
    langTraditional: "中文（繁体）",
    langCantonese: "广东话",
    otherLanguageLabel: "对方语言",
    sceneLabel: "今天情境",
    sceneMedical: "医疗门诊",
    sceneBank: "银行业务",
    sceneGov: "政府服务",
    sceneMarket: "超市购物",
    sceneNeighbor: "邻里沟通",
    backgroundLabel: "重要背景",
    backgroundValue: "血压偏高，容易听不清楚，请用短句并先确认意思。",
    privateLabel: "不要记录的内容",
    privateValue: "身份证号、完整地址、银行账号、诊断细节。",
    backButton: "返回",
    startButton: "开始一对一陪译",
    conversationStep: "实时一对一",
    conversationTitleTemplate: "{name} ↔ Dr. Smith",
    editSetupButton: "重新输入姓名/背景",
    googleAccountButton: "登录 Google 账号",
    keepSessionButton: "只保留本次",
    stopButton: "紧急停止",
    guardAria: "AI 辅助设置",
    guardTitle: "AI 辅助模式",
    guardConfirm: "翻译前先确认意思",
    guardPrivacy: "避免保存敏感资料",
    guardSlow: "输出短句、慢速朗读",
    guardUnclear: "检测不确定时提醒使用者",
    languageChinese: "中文",
    swapAria: "交换语言",
    dialogueAria: "实时对话",
    speakerNameTemplate: "{name}刚刚说",
    choiceTitle: "AI 建议三种说法，请选一个",
    readToOther: "将朗读给对方",
    recordIdle: "按住说话",
    recordActive: "正在聆听...",
    playButton: "朗读翻译",
    transcriptAria: "对话记录",
    transcriptTitle: "本次记录",
    exportSummary: "导出摘要",
    transcriptElderText: "想确认药物服用时间。",
    transcriptAi: "AI 确认",
    transcriptAiText: "选择礼貌说法后翻译。",
    transcriptDoctorText: "等待回复中。",
    sourceDefault: "我想问医生，这个药是不是饭后吃？",
    sourceRecording: "医生刚才说的可以再慢一点吗？",
    choiceStatus: "已选：{tone}",
    toneDirect: "直接说法",
    tonePolite: "礼貌说法",
    toneDetail: "详细说法",
    tones: {
      direct: {
        label: "直接说法",
        card: "这个药饭后吃吗？",
        translation: "Should this medicine be taken after meals?",
      },
      polite: {
        label: "礼貌说法",
        card: "可以请您确认这个药是否饭后服用吗？",
        translation: "Could you please confirm whether this medicine should be taken after meals?",
      },
      detail: {
        label: "详细说法",
        card: "她想确认药物服用时间，尤其是否需要饭后服用。",
        translation: "She would like to confirm the correct time to take this medicine, especially whether it should be taken after meals.",
      },
    },
  },
  en: {
    htmlLang: "en",
    pageTitle: "Kith & Kin Companion Interpreter Prototype",
    languageToggle: "简体中文",
    languageToggleAria: "切换到简体中文",
    appTitle: "One-on-one live interpreting",
    textDecreaseAria: "Make text smaller",
    textResetAria: "Reset text size",
    textIncreaseAria: "Make text larger",
    themeModeAria: "Change color mode. Current: {mode}",
    themeModeLabels: {
      system: "System",
      light: "Day",
      dark: "Night",
    },
    loginStep: "Start after sign-in",
    loginTitle: "Understand the context first, then speak clearly across languages.",
    loginLead: "The AI organizes the situation, offers direct, polite, and detailed options, and only translates after the user confirms.",
    googleLogin: "Sign in with Google",
    supportNote: "Supports common cross-language scenarios such as clinics, banks, public services, grocery stores, and neighbor conversations.",
    previewAria: "Main screen preview",
    miniStatus: "AI is guarding the meaning",
    miniSource: "I want to ask the doctor if this medicine should be taken after meals.",
    miniAi: "Do you mean this medicine may need to be taken after meals? I can ask the doctor politely for you.",
    setupStep: "Step 1: Context setup",
    setupTitle: "Tell the AI who it is assisting and where the conversation is happening.",
    elderLabel: "Name / preferred title",
    elderName: "Ms. Lin",
    userLanguageLabel: "User language",
    langSimplified: "Chinese (Simplified)",
    langTraditional: "Chinese (Traditional)",
    langCantonese: "Cantonese",
    otherLanguageLabel: "Other person's language",
    sceneLabel: "Today's situation",
    sceneMedical: "Medical appointment",
    sceneBank: "Bank service",
    sceneGov: "Government service",
    sceneMarket: "Grocery shopping",
    sceneNeighbor: "Neighbor conversation",
    backgroundLabel: "Important context",
    backgroundValue: "High blood pressure, may not hear clearly. Use short sentences and confirm meaning first.",
    privateLabel: "Do not record",
    privateValue: "ID number, full address, bank account, diagnosis details.",
    backButton: "Back",
    startButton: "Start one-on-one interpreting",
    conversationStep: "Live one-on-one",
    conversationTitleTemplate: "{name} ↔ Dr. Smith",
    editSetupButton: "Edit name/context",
    googleAccountButton: "Sign in with Google",
    keepSessionButton: "Keep this session only",
    stopButton: "Emergency stop",
    guardAria: "AI assist settings",
    guardTitle: "AI assist mode",
    guardConfirm: "Confirm meaning before translating",
    guardPrivacy: "Avoid saving sensitive data",
    guardSlow: "Use short sentences and slow speech",
    guardUnclear: "Alert the user when meaning is unclear",
    languageChinese: "Chinese",
    swapAria: "Swap languages",
    dialogueAria: "Live conversation",
    speakerNameTemplate: "{name} just said",
    choiceTitle: "AI suggests three options. Choose one.",
    readToOther: "Will be read to the other person",
    recordIdle: "Hold to speak",
    recordActive: "Listening...",
    playButton: "Read translation",
    transcriptAria: "Conversation transcript",
    transcriptTitle: "Session notes",
    exportSummary: "Export summary",
    transcriptElderText: "Wants to confirm when to take the medicine.",
    transcriptAi: "AI confirmation",
    transcriptAiText: "Translated after the polite option was selected.",
    transcriptDoctorText: "Waiting for response.",
    sourceDefault: "I want to ask the doctor if this medicine should be taken after meals.",
    sourceRecording: "Could the doctor repeat that more slowly?",
    choiceStatus: "Selected: {tone}",
    toneDirect: "Direct",
    tonePolite: "Polite",
    toneDetail: "Detailed",
    tones: {
      direct: {
        label: "Direct",
        card: "Should this medicine be taken after meals?",
        translation: "Should this medicine be taken after meals?",
      },
      polite: {
        label: "Polite",
        card: "Could you please confirm whether this medicine should be taken after meals?",
        translation: "Could you please confirm whether this medicine should be taken after meals?",
      },
      detail: {
        label: "Detailed",
        card: "She wants to confirm when to take this medicine, especially whether it should be taken after meals.",
        translation: "She would like to confirm the correct time to take this medicine, especially whether it should be taken after meals.",
      },
    },
  },
};

function loadFontScale() {
  let saved = NaN;

  try {
    saved = Number(localStorage.getItem(fontScaleKey));
  } catch {
    saved = NaN;
  }

  if (Number.isFinite(saved)) {
    return Math.min(maxFontScale, Math.max(minFontScale, saved));
  }

  return 1;
}

function setFontScale(nextScale) {
  fontScale = Math.min(maxFontScale, Math.max(minFontScale, nextScale));
  document.documentElement.style.setProperty("--font-scale", fontScale.toFixed(2));

  try {
    localStorage.setItem(fontScaleKey, fontScale.toFixed(2));
  } catch {
    // Some privacy modes block storage; the current session can still resize text.
  }
}

function loadThemeMode() {
  let saved = "system";

  try {
    saved = localStorage.getItem(themeModeKey) || "system";
  } catch {
    saved = "system";
  }

  return themeModes.includes(saved) ? saved : "system";
}

function setThemeMode(nextMode) {
  themeMode = themeModes.includes(nextMode) ? nextMode : "system";

  if (themeMode === "system") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.dataset.theme = themeMode;
  }

  try {
    localStorage.setItem(themeModeKey, themeMode);
  } catch {
    // The selected theme still applies for the current session.
  }

  updateThemeButton();
  updateThemeColor();
}

function updateThemeButton() {
  const dictionary = copy[currentLanguage];
  const label = dictionary.themeModeLabels[themeMode];

  themeToggle.textContent = label;
  themeToggle.setAttribute("aria-label", dictionary.themeModeAria.replace("{mode}", label));
}

function cycleThemeMode() {
  const currentIndex = themeModes.indexOf(themeMode);
  const nextIndex = (currentIndex + 1) % themeModes.length;

  setThemeMode(themeModes[nextIndex]);
}

function updateThemeColor() {
  if (!themeColorMeta) {
    return;
  }

  const systemIsDark = Boolean(systemColorQuery && systemColorQuery.matches);
  const isDark = themeMode === "dark" || (themeMode === "system" && systemIsDark);

  themeColorMeta.setAttribute("content", isDark ? "#050505" : "#0f766e");
}

function getElderName() {
  return elderNameInput.value.trim() || copy[currentLanguage].elderName;
}

function getAvatarText(name) {
  const cleanName = name.trim();

  if (!cleanName) {
    return currentLanguage === "en" ? "A" : "长";
  }

  if (/^[A-Za-z]/.test(cleanName)) {
    return cleanName
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }

  return Array.from(cleanName)[0];
}

function updateParticipantDisplay() {
  const dictionary = copy[currentLanguage];
  const name = getElderName();

  conversationTitle.textContent = dictionary.conversationTitleTemplate.replace("{name}", name);
  elderSpeakerName.textContent = dictionary.speakerNameTemplate.replace("{name}", name);
  transcriptElderName.textContent = name;
  elderAvatar.textContent = getAvatarText(name);
}

function setLanguage(language) {
  currentLanguage = language;
  const dictionary = copy[currentLanguage];

  document.documentElement.lang = dictionary.htmlLang;
  document.title = dictionary.pageTitle;
  languageToggle.textContent = dictionary.languageToggle;
  languageToggle.setAttribute("aria-label", dictionary.languageToggleAria);
  updateThemeButton();

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = dictionary[key];
  });

  document.querySelectorAll("[data-i18n-value]").forEach((element) => {
    const key = element.dataset.i18nValue;

    if (element.dataset.userEdited !== "true") {
      element.value = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    element.setAttribute("aria-label", dictionary[key]);
  });

  choiceCards.forEach((card) => {
    const tone = card.dataset.tone;
    card.querySelector("strong").textContent = dictionary.tones[tone].label;
    card.querySelector("span").textContent = dictionary.tones[tone].card;
  });

  sourceText.textContent = isRecording ? dictionary.sourceRecording : dictionary.sourceDefault;
  recordLabel.textContent = isRecording ? dictionary.recordActive : dictionary.recordIdle;
  updateParticipantDisplay();
  updateTranslation();
}

function updateTranslation() {
  const dictionary = copy[currentLanguage];
  const tone = dictionary.tones[currentTone];

  translationText.textContent = tone.translation;
  choiceStatus.textContent = dictionary.choiceStatus.replace("{tone}", tone.label);
}

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.go === "conversation") {
      updateParticipantDisplay();
    }

    app.dataset.screen = button.dataset.go;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.querySelectorAll("[data-font-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.fontAction;

    if (action === "increase") {
      setFontScale(fontScale + fontStep);
      return;
    }

    if (action === "decrease") {
      setFontScale(fontScale - fontStep);
      return;
    }

    setFontScale(1);
  });
});

languageToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "zh" ? "en" : "zh");
});

themeToggle.addEventListener("click", cycleThemeMode);

if (systemColorQuery) {
  if (systemColorQuery.addEventListener) {
    systemColorQuery.addEventListener("change", updateThemeColor);
  } else if (systemColorQuery.addListener) {
    systemColorQuery.addListener(updateThemeColor);
  }
}

choiceCards.forEach((card) => {
  card.addEventListener("click", () => {
    currentTone = card.dataset.tone;
    choiceCards.forEach((item) => item.classList.remove("selected"));
    card.classList.add("selected");
    updateTranslation();
  });
});

recordBtn.addEventListener("click", () => {
  isRecording = !isRecording;
  recordBtn.classList.toggle("is-recording", isRecording);
  sourceText.textContent = isRecording ? copy[currentLanguage].sourceRecording : copy[currentLanguage].sourceDefault;
  recordLabel.textContent = isRecording ? copy[currentLanguage].recordActive : copy[currentLanguage].recordIdle;
});

document.querySelectorAll("[data-i18n-value]").forEach((field) => {
  field.addEventListener("input", () => {
    field.dataset.userEdited = "true";

    if (field === elderNameInput) {
      updateParticipantDisplay();
    }
  });
});

setLanguage("zh");
setFontScale(fontScale);
setThemeMode(themeMode);
