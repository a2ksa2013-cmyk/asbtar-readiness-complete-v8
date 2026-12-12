const tracksData = [
  {
    badge: "المسار العام",
    title: "المسار العام",
    desc: "يؤهل الطالب لمجموعة واسعة من التخصصات الجامعية والمهنية، ويركز على العلوم الطبيعية والإنسانية.",
    points: [
      "مرونة عالية في اختيار التخصصات الجامعية.",
      "يشمل مقررات في الرياضيات، الفيزياء، الكيمياء، والأحياء.",
      "مناسب للطلاب الراغبين في استكشاف مجالات متعددة."
    ]
  },
  {
    badge: "مسار تخصصي",
    title: "مسار علوم الحاسب والهندسة",
    desc: "يركز على البرمجة، الذكاء الاصطناعي، الأمن السيبراني، والمبادئ الهندسية والتطبيقية.",
    points: [
      "تنمية مهارات التفكير المنطقي وحل المشكلات التقنية.",
      "مشاريع تطبيقية في البرمجة وتصميم الأنظمة.",
      "يؤهل لكليات الحاسب والهندسة والعلوم."
    ]
  },
  {
    badge: "مسار تخصصي",
    title: "مسار الصحة والحياة",
    desc: "موجه للطلاب المهتمين بالمجالات الطبية والصحية والعلوم الحيوية والبيئية.",
    points: [
      "تعمق في مبادئ العلوم الصحية والأنظمة الحيوية.",
      "تطبيقات عملية ومهارات البحث العلمي الطبي.",
      "يؤهل للكليات الصحية والطبية والتمريض والصيدلة."
    ]
  },
  {
    badge: "مسار تخصصي",
    title: "مسار إدارة الأعمال",
    desc: "يبني مهارات ريادة الأعمال، الإدارة المالية، التسويق، والتخطيط الاقتصادي.",
    points: [
      "تنمية الحس القيادي ومهارات اتخاذ القرار.",
      "مشاريع محاكاة لسوق العمل وريادة الأعمال.",
      "يؤهل لكليات الإدارة والاقتصاد والمالية والقانون."
    ]
  },
  {
    badge: "مسار تخصصي",
    title: "المسار الشرعي",
    desc: "يعزز الثقافة الإسلامية والعلوم الشرعية واللغوية ومهارات التفكير النقدي والحوار.",
    points: [
      "دراسة متعمقة في الفقه وأصوله والحديث والتفسير.",
      "تنمية المهارات اللغوية والخطابية.",
      "يؤهل لكليات الشريعة والدراسات الإسلامية واللغة العربية والأنظمة."
    ]
  }
];

const questionsData = [
  {
    category: "نظام المسارات",
    q: "ما الهدف الرئيس من تطبيق نظام المسارات في المرحلة الثانوية؟",
    options: [
      "تأهيل الطالب لسوق العمل والجامعة وفق ميوله وقدراته",
      "إلغاء الاختبارات النهائية بالكامل",
      "توحيد جميع التخصصات في مسار واحد فقط",
      "تقليص سنوات الدراسة إلى سنتين"
    ],
    answer: 0,
    exp: "يهدف نظام المسارات إلى مواءمة مخرجات التعليم الثانوي مع متطلبات الجامعات وسوق العمل بناءً على ميول الطالب."
  },
  {
    category: "نظام المسارات",
    q: "في أي صف دراسي يبدأ تسكين الطلاب في المسارات التخصصية؟",
    options: [
      "الصف الأول الثانوي",
      "الصف الثاني الثانوي",
      "الصف الثالث الثانوي",
      "الصف الثالث المتوسط"
    ],
    answer: 1,
    exp: "السنة الأولى مشتركة لجميع الطلاب، ثم يبدأ التسكين في المسارات في الصف الثاني الثانوي."
  },
  {
    category: "القدرات العامة",
    q: "إذا كان ثمن 4 أقلام 12 ريالاً، فكم ريالاً ثمن 7 أقلام من نفس النوع؟",
    options: [
      "18 ريالاً",
      "21 ريالاً",
      "24 ريالاً",
      "28 ريالاً"
    ],
    answer: 1,
    exp: "سعر القلم الواحد = 12 ÷ 4 = 3 ريالات. إذن ثمن 7 أقلام = 7 × 3 = 21 ريالاً."
  },
  {
    category: "القدرات العامة",
    q: "أكمل المتتابعة التالية: 2 ، 5 ، 10 ، 17 ، ...",
    options: [
      "24",
      "25",
      "26",
      "28"
    ],
    answer: 2,
    exp: "الزيادة تتبع الأعداد الفردية: +3، +5، +7، ثم +9 ليصبح الناتج 17 + 9 = 26."
  },
  {
    category: "التحصيلي",
    q: "أي العضيات التالية مسؤولة عن إنتاج الطاقة (ATP) في الخلية حقيقية النواة؟",
    options: [
      "الريبوسومات",
      "الميتوكوندريا",
      "أجسام جولجي",
      "الشبكة الإندوبلازمية"
    ],
    answer: 1,
    exp: "الميتوكوندريا هي محطة توليد الطاقة في الخلية من خلال عملية التنفس الخلوي."
  },
  {
    category: "التحصيلي",
    q: "وحدة قياس القوة في النظام الدولي للوحدات (SI) هي:",
    options: [
      "الجول",
      "الواط",
      "النيوتن",
      "الباسكال"
    ],
    answer: 2,
    exp: "تقاس القوة بوحدة النيوتن (N) وتكافئ كجم·م/ث²."
  }
];

const checklistItems = [
  "التعرف على المسارات الخمسة ومتطلبات كل مسار",
  "إكمال مقياس الميول المهنية لتحديد التخصص الأنسب",
  "التسجيل في منصة قياس والاستعداد لاختبار القدرات العامة",
  "الاطلاع على الخطة الدراسية للسنة الأولى المشتركة",
  "تجهيز ملف الإنجاز الإلكتروني والمشاركة في الأنشطة اللاصفية",
  "متابعة الإعلانات الأكاديمية والإرشادية في ثانوية أسبطر"
];

function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const sections = document.querySelectorAll('.section');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));

      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.target);
      if (target) target.classList.add('active');
    });
  });
}

function renderTracks() {
  const container = document.getElementById('tracks-container');
  container.innerHTML = tracksData.map(track => `
    <div class="card">
      <span class="card-badge">${track.badge}</span>
      <h3>${track.title}</h3>
      <p>${track.desc}</p>
      <ul>
        ${track.points.map(p => `<li>${p}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

let currentFilter = 'الكل';

function renderQuiz(filter = 'الكل') {
  currentFilter = filter;
  const container = document.getElementById('quiz-container');
  const filtered = filter === 'الكل'
    ? questionsData
    : questionsData.filter(q => q.category === filter);

  container.innerHTML = filtered.map((item, idx) => `
    <div class="question-box" id="qbox-${idx}">
      <div class="q-meta">
        <span>التصنيف: <strong>${item.category}</strong></span>
        <span>سؤال ${idx + 1} من ${filtered.length}</span>
      </div>
      <div class="q-text">${item.q}</div>
      <div class="options-list">
        ${item.options.map((opt, optIdx) => `
          <button class="option-btn" onclick="checkAnswer(${idx}, ${optIdx}, ${item.answer})">
            ${opt}
          </button>
        `).join('')}
      </div>
      <div class="explanation" id="exp-${idx}">
        <strong>التوضيح:</strong> ${item.exp}
      </div>
    </div>
  `).join('');
}

window.checkAnswer = function(qIdx, selectedIdx, correctIdx) {
  const box = document.getElementById(`qbox-${qIdx}`);
  const buttons = box.querySelectorAll('.option-btn');
  const exp = document.getElementById(`exp-${qIdx}`);

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correctIdx) {
      btn.classList.add('correct');
    } else if (i === selectedIdx && selectedIdx !== correctIdx) {
      btn.classList.add('wrong');
    }
  });

  exp.style.display = 'block';
};

function initQuizFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderQuiz(btn.dataset.cat);
    });
  });
}

function renderChecklist() {
  const saved = JSON.parse(localStorage.getItem('asbtar_checklist') || '[]');
  const container = document.getElementById('checklist-container');

  container.innerHTML = checklistItems.map((text, idx) => {
    const isChecked = saved.includes(idx);
    return `
      <label class="checklist-item ${isChecked ? 'done' : ''}">
        <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleCheck(${idx}, this.checked)">
        <span>${text}</span>
      </label>
    `;
  }).join('');

  updateProgress(saved.length, checklistItems.length);
}

window.toggleCheck = function(idx, checked) {
  let saved = JSON.parse(localStorage.getItem('asbtar_checklist') || '[]');
  if (checked && !saved.includes(idx)) {
    saved.push(idx);
  } else if (!checked) {
    saved = saved.filter(item => item !== idx);
  }
  localStorage.setItem('asbtar_checklist', JSON.stringify(saved));
  renderChecklist();
};

function updateProgress(done, total) {
  const pct = Math.round((done / total) * 100);
  document.getElementById('progress-text').textContent = `${pct}% (${done} من ${total})`;
  document.getElementById('progress-fill').style.width = `${pct}%`;
}

let deferredPrompt;
const installBtn = document.getElementById('install-btn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.style.display = 'inline-block';
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.style.display = 'none';
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  renderTracks();
  renderQuiz();
  initQuizFilters();
  renderChecklist();
});
