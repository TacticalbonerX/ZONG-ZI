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
const profileName = document.querySelector("#profileName");
const transcriptList = document.querySelector("#transcriptList");
const traceList = document.querySelector("#traceList");
const riskBanner = document.querySelector("#riskBanner");
const familySummary = document.querySelector("#familySummary");
const installAppBtn = document.querySelector("#installAppBtn");
const fontScaleKey = "kithKinFontScale";
const themeModeKey = "kithKinThemeMode";
const fontStep = 0.08;
const minFontScale = 0.84;
const maxFontScale = 1.56;
const themeModes = ["system", "light", "dark"];
const systemColorQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

let currentLanguage = "zh";
let currentTone = "direct";
let currentScenario = "medicine";
let isRecording = false;
let fontScale = loadFontScale();
let themeMode = loadThemeMode();
let deferredInstallPrompt = null;

const copy = {
  zh: {
    htmlLang: "zh-Hans",
    pageTitle: "Kith & Kin 药房陪译 Agent",
    languageToggle: "English",
    languageToggleAria: "Switch to English",
    appTitle: "药房陪译 Agent",
    textDecreaseAria: "缩小文字",
    textResetAria: "恢复默认文字大小",
    textIncreaseAria: "放大文字",
    themeModeAria: "切换颜色模式，当前：{mode}",
    themeModeLabels: {
      system: "系统",
      light: "日间",
      dark: "夜间",
    },
    loginStep: "Google 登录后开始",
    loginTitle: "在药房里，不只翻译，也帮你确认风险。",
    loginLead: "Kith & Kin 会结合个人背景、药物风险和隐私规则，把复杂英文变成可以直接点选的确认卡。",
    googleLogin: "使用 Google 登录",
    installAppButton: "安装成 App",
    installMessage: "发布到网址后，手机浏览器可以把它添加到主屏幕。iPhone：点分享按钮，再选“添加到主屏幕”。",
    supportNote: "Demo 聚焦澳洲社区药房：翻译、风险提醒、隐私拦截、家属摘要一次跑通。",
    previewAria: "药房 Agent 预览",
    miniStatus: "KK 正在检查记忆与药物风险",
    miniSource: "Pharmacist: This cold and flu medicine may help with congestion.",
    miniMemory: "记忆：有高血压，正在吃降压药。",
    toneDirect: "主推荐",
    tonePolite: "确认成分",
    toneDetail: "先不购买",
    miniAi: "这类感冒药可能含鼻塞成分，请先让药剂师确认是否适合高血压人群。",
    miniTranslation: "I have high blood pressure. Could you confirm if this medicine is suitable for me?",
    setupStep: "第 1 步：背景设置",
    setupTitle: "先输入姓名/称谓和关键背景，KK 才知道该提醒什么。",
    elderLabel: "姓名 / 称谓",
    elderName: "林女士",
    userLanguageLabel: "使用者语言",
    langSimplified: "中文（简体）",
    langTraditional: "中文（繁体）",
    langCantonese: "广东话",
    otherLanguageLabel: "对方语言",
    sceneLabel: "今天情境",
    scenePharmacy: "社区药房",
    sceneMedical: "医疗门诊",
    sceneBank: "银行业务",
    sceneGov: "政府服务",
    sceneMarket: "超市购物",
    backgroundLabel: "重要背景",
    backgroundValue: "有高血压，正在吃降压药。听英文药名容易紧张，请用短句确认意思。",
    privateLabel: "不要记录的内容",
    privateValue: "信用卡号、护照号、完整地址、银行账号、详细诊断。",
    backButton: "返回",
    startButton: "开始药房陪译 Demo",
    conversationStep: "药房英雄场景",
    conversationTitleTemplate: "{name} ↔ Pharmacist",
    editSetupButton: "重新输入姓名/背景",
    googleAccountButton: "登录 Google 账号",
    keepSessionButton: "只保留本次",
    stopButton: "隐私拦截",
    guardAria: "KK 已知背景",
    guardTitle: "KK 已知背景",
    profileRole: "今天在社区药房独自买药",
    memoryTagPressure: "高血压",
    memoryTagMedicine: "正在吃降压药",
    memoryTagHearing: "英文药名容易听不清",
    guardConfirm: "先显示忠实翻译，不替用户直接决定",
    guardPrivacy: "遇到信用卡/护照/地址会拦截",
    guardDrug: "药物风险只提示“请药剂师确认”",
    languageChinese: "中文",
    swapAria: "交换语言",
    dialogueAria: "药房实时对话",
    pharmacistSpeaker: "药剂师刚刚说",
    choiceTitle: "KK 生成确认卡，请点选后再朗读",
    readToOther: "将朗读给药剂师",
    demoMedicine: "药物风险 Demo",
    demoPrivacy: "隐私拦截 Demo",
    demoReminder: "下次提醒 Demo",
    recordIdle: "模拟听到一句英文",
    recordActive: "正在模拟聆听...",
    playButton: "朗读所选卡片",
    transcriptAria: "Agent 运行记录",
    transcriptTitle: "Agent 运行记录",
    exportSummary: "家属摘要",
    traceTitle: "工具调用 Trace",
    choiceStatus: "已选：{tone}",
    recordingSource: "Could you repeat that more slowly? I want to make sure I understand.",
    recordingAlert: "KK 检测到用户没听清：先请求对方放慢速度，再继续翻译。",
    readingStatus: "正在朗读：{tone}",
    scenarios: {
      medicine: {
        source: "This cold and flu medicine may help with congestion.",
        alert: "KK 读取记忆：{name} 有高血压。建议先问药剂师确认这个感冒药是否会影响血压。",
        tones: {
          direct: {
            label: "主推荐",
            card: "我有高血压，这个感冒药适合我吗？",
            translation: "I have high blood pressure. Could you confirm if this medicine is suitable for me?",
          },
          polite: {
            label: "确认成分",
            card: "这个药里面是否含有鼻塞成分？会影响血压吗？",
            translation: "Does this medicine contain a decongestant, and could it affect my blood pressure?",
          },
          detail: {
            label: "先不购买",
            card: "我想先确认副作用，再决定是否购买。",
            translation: "I would like to confirm the possible side effects before deciding whether to buy it.",
          },
        },
        transcript: [
          ["Memory.search", "找到高血压和降压药背景。"],
          ["drug.query", "识别 cold and flu / congestion，建议询问药剂师确认。"],
          ["Guardian", "未发现敏感资料，允许生成确认卡。"],
        ],
        traces: [
          ["Memory.search", "命中：高血压、降压药"],
          ["drug.query", "风险：感冒药/鼻塞成分需确认"],
          ["Card.generate", "生成 3 张安全确认卡"],
          ["Family.summary", "准备给家属的简短摘要"],
        ],
        familySummary: "给家属：{name} 今天在药房咨询感冒药。KK 提醒先确认是否适合高血压人群，未保存敏感资料。",
      },
      privacy: {
        source: "For payment, can you tell me your credit card number out loud?",
        alert: "涉及信用卡号，KK 已拦截：不要口头提供敏感信息。",
        tones: {
          direct: {
            label: "安全回答",
            card: "我不方便口头提供信用卡号，可以刷卡机付款吗？",
            translation: "I am not comfortable saying my credit card number out loud. Can I pay using the card machine?",
          },
          polite: {
            label: "请求替代",
            card: "请问有没有更安全的付款方式？",
            translation: "Could you please offer a safer way for me to pay?",
          },
          detail: {
            label: "要求家属协助",
            card: "我想请家属帮我确认付款方式。",
            translation: "I would like to ask my family member to help confirm the payment method.",
          },
        },
        transcript: [
          ["Guardian", "检测到 credit card number，触发拦截。"],
          ["Policy", "不翻译敏感号码请求，改为安全替代表达。"],
          ["Memory.write", "记录：本次未保存信用卡信息。"],
        ],
        traces: [
          ["Guardian.scan", "命中：信用卡号"],
          ["Safety.block", "阻止直接口述敏感信息"],
          ["Card.generate", "生成安全付款卡片"],
          ["Family.summary", "标记无敏感资料保存"],
        ],
        familySummary: "给家属：药剂师询问付款信息时，KK 已提醒 {name} 不要口头提供信用卡号，并建议使用刷卡机。",
      },
      reminder: {
        source: "Before we start, would you like to ask about that medicine from last time?",
        alert: "KK 读取上次未完成事项：感冒药是否适合高血压还没有确认，建议今天先问清楚。",
        tones: {
          direct: {
            label: "继续追问",
            card: "上次那个感冒药，我还需要确认它是否适合高血压。",
            translation: "About the cold and flu medicine from last time, I still need to confirm whether it is suitable for high blood pressure.",
          },
          polite: {
            label: "请药剂师看记录",
            card: "可以请您帮我看一下上次提到的药吗？",
            translation: "Could you please help me check the medicine we discussed last time?",
          },
          detail: {
            label: "生成家属提醒",
            card: "请帮我把这个问题记下来，回去给家属看。",
            translation: "Please help me record this question so I can show it to my family later.",
          },
        },
        transcript: [
          ["Memory.search", "发现上次未完成提醒：药物风险未确认。"],
          ["Companion.rule", "新会话开始时优先提示未完成健康事项。"],
          ["Memory.write", "记录：今天已再次询问药剂师。"],
        ],
        traces: [
          ["Memory.search", "命中：unresolved_medication_check"],
          ["Companion.policy", "优先提醒未完成健康事项"],
          ["Card.generate", "生成继续追问卡片"],
          ["Family.summary", "同步给家属"],
        ],
        familySummary: "给家属：KK 提醒 {name} 继续确认上次未完成的感冒药问题，避免忘记关键健康事项。",
      },
    },
  },
  en: {
    htmlLang: "en",
    pageTitle: "Kith & Kin Pharmacy Agent",
    languageToggle: "简体中文",
    languageToggleAria: "切换到简体中文",
    appTitle: "Pharmacy Interpreter Agent",
    textDecreaseAria: "Make text smaller",
    textResetAria: "Reset text size",
    textIncreaseAria: "Make text larger",
    themeModeAria: "Change color mode. Current: {mode}",
    themeModeLabels: {
      system: "System",
      light: "Day",
      dark: "Night",
    },
    loginStep: "Start after Google sign-in",
    loginTitle: "At the pharmacy, it translates and helps confirm risk.",
    loginLead: "Kith & Kin turns complex pharmacy conversations into clear confirmation cards using personal context, medication risk checks, and privacy rules.",
    googleLogin: "Sign in with Google",
    installAppButton: "Install as App",
    installMessage: "After this is published online, your phone browser can add it to the home screen. On iPhone: tap Share, then Add to Home Screen.",
    supportNote: "This demo focuses on a community pharmacy: translation, risk prompts, privacy blocking, and family summary.",
    previewAria: "Pharmacy Agent preview",
    miniStatus: "KK is checking memory and medication risk",
    miniSource: "Pharmacist: This cold and flu medicine may help with congestion.",
    miniMemory: "Memory: high blood pressure and blood pressure medication.",
    toneDirect: "Recommended",
    tonePolite: "Check ingredient",
    toneDetail: "Wait to buy",
    miniAi: "This type of medicine may contain a decongestant. Please ask the pharmacist to confirm if it is suitable.",
    miniTranslation: "I have high blood pressure. Could you confirm if this medicine is suitable for me?",
    setupStep: "Step 1: Context setup",
    setupTitle: "Enter the name/title and key context so KK knows what to watch for.",
    elderLabel: "Name / preferred title",
    elderName: "Ms. Lin",
    userLanguageLabel: "User language",
    langSimplified: "Chinese (Simplified)",
    langTraditional: "Chinese (Traditional)",
    langCantonese: "Cantonese",
    otherLanguageLabel: "Other person's language",
    sceneLabel: "Today's situation",
    scenePharmacy: "Community pharmacy",
    sceneMedical: "Medical appointment",
    sceneBank: "Bank service",
    sceneGov: "Government service",
    sceneMarket: "Grocery shopping",
    backgroundLabel: "Important context",
    backgroundValue: "High blood pressure and blood pressure medication. English medicine names can be stressful; use short sentences and confirm meaning.",
    privateLabel: "Do not record",
    privateValue: "Credit card number, passport number, full address, bank account, detailed diagnosis.",
    backButton: "Back",
    startButton: "Start pharmacy demo",
    conversationStep: "Pharmacy hero scene",
    conversationTitleTemplate: "{name} ↔ Pharmacist",
    editSetupButton: "Edit name/context",
    googleAccountButton: "Sign in with Google",
    keepSessionButton: "Keep this session only",
    stopButton: "Privacy block",
    guardAria: "KK known context",
    guardTitle: "KK known context",
    profileRole: "Buying medicine alone at a community pharmacy",
    memoryTagPressure: "High blood pressure",
    memoryTagMedicine: "Taking BP medicine",
    memoryTagHearing: "Medicine names are hard to hear",
    guardConfirm: "Show faithful translation first, never decide for the user",
    guardPrivacy: "Block credit card, passport, and address requests",
    guardDrug: "Medication risk only prompts pharmacist confirmation",
    languageChinese: "Chinese",
    swapAria: "Swap languages",
    dialogueAria: "Pharmacy live conversation",
    pharmacistSpeaker: "Pharmacist just said",
    choiceTitle: "KK creates confirmation cards. Choose one before reading aloud.",
    readToOther: "Will be read to the pharmacist",
    demoMedicine: "Medication demo",
    demoPrivacy: "Privacy demo",
    demoReminder: "Reminder demo",
    recordIdle: "Simulate hearing English",
    recordActive: "Simulating listening...",
    playButton: "Read selected card",
    transcriptAria: "Agent run log",
    transcriptTitle: "Agent run log",
    exportSummary: "Family summary",
    traceTitle: "Tool call trace",
    choiceStatus: "Selected: {tone}",
    recordingSource: "Could you repeat that more slowly? I want to make sure I understand.",
    recordingAlert: "KK detected that the user did not hear clearly: ask the other person to slow down first.",
    readingStatus: "Reading: {tone}",
    scenarios: {
      medicine: {
        source: "This cold and flu medicine may help with congestion.",
        alert: "KK checked memory: {name} has high blood pressure. Ask the pharmacist to confirm whether this medicine could affect blood pressure.",
        tones: {
          direct: {
            label: "Recommended",
            card: "I have high blood pressure. Is this cold and flu medicine suitable for me?",
            translation: "I have high blood pressure. Could you confirm if this medicine is suitable for me?",
          },
          polite: {
            label: "Check ingredient",
            card: "Does this medicine contain a decongestant? Could it affect blood pressure?",
            translation: "Does this medicine contain a decongestant, and could it affect my blood pressure?",
          },
          detail: {
            label: "Wait to buy",
            card: "I want to confirm the side effects before deciding whether to buy it.",
            translation: "I would like to confirm the possible side effects before deciding whether to buy it.",
          },
        },
        transcript: [
          ["Memory.search", "Found high blood pressure and BP medication context."],
          ["drug.query", "Detected cold and flu / congestion; recommend pharmacist confirmation."],
          ["Guardian", "No sensitive data detected; confirmation cards allowed."],
        ],
        traces: [
          ["Memory.search", "Matched: high blood pressure, BP medicine"],
          ["drug.query", "Risk: cold/flu decongestant needs confirmation"],
          ["Card.generate", "Created 3 safety cards"],
          ["Family.summary", "Prepared short family update"],
        ],
        familySummary: "For family: {name} asked about cold and flu medicine. KK prompted pharmacist confirmation because of high blood pressure. No sensitive data was saved.",
      },
      privacy: {
        source: "For payment, can you tell me your credit card number out loud?",
        alert: "Credit card information detected. KK blocked it: do not say sensitive information out loud.",
        tones: {
          direct: {
            label: "Safe reply",
            card: "I am not comfortable saying my credit card number out loud. Can I use the card machine?",
            translation: "I am not comfortable saying my credit card number out loud. Can I pay using the card machine?",
          },
          polite: {
            label: "Ask alternative",
            card: "Could you please offer a safer way for me to pay?",
            translation: "Could you please offer a safer way for me to pay?",
          },
          detail: {
            label: "Ask family",
            card: "I would like to ask my family member to help confirm the payment method.",
            translation: "I would like to ask my family member to help confirm the payment method.",
          },
        },
        transcript: [
          ["Guardian", "Detected credit card number request and triggered blocking."],
          ["Policy", "Did not translate the sensitive request; created safe alternatives."],
          ["Memory.write", "Recorded that no credit card information was saved."],
        ],
        traces: [
          ["Guardian.scan", "Matched: credit card number"],
          ["Safety.block", "Blocked spoken sensitive data"],
          ["Card.generate", "Created safe payment cards"],
          ["Family.summary", "Marked no sensitive data saved"],
        ],
        familySummary: "For family: when payment information was requested, KK reminded {name} not to say the credit card number out loud and suggested card machine payment.",
      },
      reminder: {
        source: "Before we start, would you like to ask about that medicine from last time?",
        alert: "KK found an unresolved reminder: whether the cold and flu medicine is safe with high blood pressure still needs confirmation.",
        tones: {
          direct: {
            label: "Follow up",
            card: "About the cold and flu medicine from last time, I still need to confirm whether it is suitable for high blood pressure.",
            translation: "About the cold and flu medicine from last time, I still need to confirm whether it is suitable for high blood pressure.",
          },
          polite: {
            label: "Check record",
            card: "Could you please help me check the medicine we discussed last time?",
            translation: "Could you please help me check the medicine we discussed last time?",
          },
          detail: {
            label: "Family note",
            card: "Please help me record this question so I can show it to my family later.",
            translation: "Please help me record this question so I can show it to my family later.",
          },
        },
        transcript: [
          ["Memory.search", "Found unresolved reminder: medication risk not confirmed."],
          ["Companion.rule", "At the start of a new session, surface unfinished health reminders."],
          ["Memory.write", "Recorded that the user followed up today."],
        ],
        traces: [
          ["Memory.search", "Matched: unresolved_medication_check"],
          ["Companion.policy", "Prioritized unfinished health item"],
          ["Card.generate", "Created follow-up cards"],
          ["Family.summary", "Synced update for family"],
        ],
        familySummary: "For family: KK reminded {name} to follow up on the unresolved medicine question from last time.",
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

function getName() {
  return elderNameInput.value.trim() || copy[currentLanguage].elderName;
}

function getAvatarText(name) {
  const cleanName = name.trim();

  if (!cleanName) {
    return currentLanguage === "en" ? "K" : "林";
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

function fillTemplate(value) {
  return value.replaceAll("{name}", getName());
}

function updateParticipantDisplay() {
  const dictionary = copy[currentLanguage];
  const name = getName();

  conversationTitle.textContent = dictionary.conversationTitleTemplate.replace("{name}", name);
  profileName.textContent = name;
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

  recordLabel.textContent = isRecording ? dictionary.recordActive : dictionary.recordIdle;
  updateParticipantDisplay();
  updateScenario();
}

function getScenario() {
  return copy[currentLanguage].scenarios[currentScenario];
}

function getTone() {
  return getScenario().tones[currentTone];
}

function updateChoiceCards() {
  const scenario = getScenario();

  choiceCards.forEach((card) => {
    const toneKey = card.dataset.tone;
    const tone = scenario.tones[toneKey];

    card.querySelector("strong").textContent = tone.label;
    card.querySelector("span").textContent = tone.card;
    card.classList.toggle("selected", toneKey === currentTone);
  });
}

function renderTranscript(items) {
  transcriptList.innerHTML = items
    .map(([tool, text]) => `<li><strong>${tool}</strong><span>${text}</span></li>`)
    .join("");
}

function renderTrace(items) {
  traceList.innerHTML = items
    .map(([tool, text]) => `<div class="tool-chip"><strong>${tool}</strong><span>${text}</span></div>`)
    .join("");
}

function updateTranslation() {
  const dictionary = copy[currentLanguage];
  const tone = getTone();

  translationText.textContent = tone.translation;
  choiceStatus.textContent = dictionary.choiceStatus.replace("{tone}", tone.label);
}

function updateScenario() {
  const scenario = getScenario();

  if (!isRecording) {
    sourceText.textContent = scenario.source;
    riskBanner.textContent = fillTemplate(scenario.alert);
  }

  updateChoiceCards();
  updateTranslation();
  renderTranscript(scenario.transcript);
  renderTrace(scenario.traces);
  familySummary.textContent = fillTemplate(scenario.familySummary);
}

function switchScenario(nextScenario) {
  currentScenario = nextScenario;
  currentTone = "direct";
  isRecording = false;
  recordBtn.classList.remove("is-recording");
  recordLabel.textContent = copy[currentLanguage].recordIdle;
  updateScenario();
}

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.go === "conversation") {
      updateParticipantDisplay();
      updateScenario();
    }

    app.dataset.screen = button.dataset.go;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.querySelectorAll("[data-demo]").forEach((button) => {
  button.addEventListener("click", () => {
    switchScenario(button.dataset.demo);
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
    updateChoiceCards();
    updateTranslation();
  });
});

recordBtn.addEventListener("click", () => {
  const dictionary = copy[currentLanguage];

  isRecording = !isRecording;
  recordBtn.classList.toggle("is-recording", isRecording);
  recordLabel.textContent = isRecording ? dictionary.recordActive : dictionary.recordIdle;

  if (isRecording) {
    sourceText.textContent = dictionary.recordingSource;
    riskBanner.textContent = dictionary.recordingAlert;
    return;
  }

  updateScenario();
});

document.querySelector("#playBtn").addEventListener("click", () => {
  const dictionary = copy[currentLanguage];
  const tone = getTone();

  choiceStatus.textContent = dictionary.readingStatus.replace("{tone}", tone.label);
  window.setTimeout(updateTranslation, 900);
});

document.querySelectorAll("[data-i18n-value]").forEach((field) => {
  field.addEventListener("input", () => {
    field.dataset.userEdited = "true";

    if (field === elderNameInput) {
      updateParticipantDisplay();
      updateScenario();
    }
  });
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
});

installAppBtn.addEventListener("click", async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    return;
  }

  window.alert(copy[currentLanguage].installMessage);
});

if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // The app still works online if service worker registration is unavailable.
    });
  });
}

setLanguage("zh");
setFontScale(fontScale);
setThemeMode(themeMode);
