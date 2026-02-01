/* =====================================================
   Flutter Learning Platform - Quizzes System
   نظام الاختبارات والتقييم
   ===================================================== */

const QuizSystem = {
    currentQuiz: null,
    currentQuestion: 0,
    answers: [],
    score: 0,

    // All quizzes for each day
    quizzes: {
        1: {
            title: "اختبار اليوم الأول: Widget Tree",
            passingScore: 60,
            questions: [
                {
                    question: "ما هو المفهوم الأساسي في Flutter?",
                    options: ["كل شي Class", "كل شي Widget", "كل شي Function", "كل شي Object"],
                    correct: 1,
                    explanation: "في Flutter، كل عنصر مرئي هو Widget - من الأزرار للنصوص للتخطيطات"
                },
                {
                    question: "ما الفرق بين Imperative UI و Declarative UI?",
                    options: [
                        "Imperative أسرع في الأداء",
                        "Declarative يصف ماذا تريد وليس كيف",
                        "لا يوجد فرق بينهما",
                        "Imperative للموبايل فقط"
                    ],
                    correct: 1,
                    explanation: "في Declarative UI، نصف الحالة النهائية والـ Framework يتولى التحديث"
                },
                {
                    question: "متى يعيد Flutter بناء Widget?",
                    options: [
                        "كل ثانية تلقائياً",
                        "عند استدعاء setState",
                        "عند فتح التطبيق فقط",
                        "لا يعيد البناء أبداً"
                    ],
                    correct: 1,
                    explanation: "setState يُخبر Flutter أن الحالة تغيرت ويحتاج إعادة بناء الـ Widget"
                },
                {
                    question: "ما هو Widget Tree?",
                    options: [
                        "ملف إعدادات Flutter",
                        "هيكل شجري للـ Widgets المتداخلة",
                        "أداة تطوير",
                        "نوع من قواعد البيانات"
                    ],
                    correct: 1,
                    explanation: "Widget Tree هو التمثيل الشجري لكل الـ Widgets في التطبيق"
                },
                {
                    question: "أي من هذه يعتبر Widget في Flutter?",
                    options: [
                        "Text فقط",
                        "Button فقط",
                        "كل ما سبق وأكثر",
                        "لا شي مما سبق"
                    ],
                    correct: 2,
                    explanation: "في Flutter، حتى الـ Padding والـ Center هي Widgets!"
                }
            ]
        },
        2: {
            title: "اختبار اليوم الثاني: State Management",
            passingScore: 60,
            questions: [
                {
                    question: "متى نستخدم StatelessWidget?",
                    options: [
                        "عندما تتغير البيانات باستمرار",
                        "عندما البيانات ثابتة ولا تتغير",
                        "دائماً في كل الحالات",
                        "أبداً لا نستخدمه"
                    ],
                    correct: 1,
                    explanation: "StatelessWidget للـ Widgets الثابتة التي لا تحتاج تحديث"
                },
                {
                    question: "ماذا يفعل setState?",
                    options: [
                        "يحذف الـ Widget",
                        "يعيد بناء الـ Widget",
                        "لا يفعل شيء",
                        "يغلق التطبيق"
                    ],
                    correct: 1,
                    explanation: "setState يُخبر Flutter بإعادة استدعاء build() للـ Widget"
                },
                {
                    question: "أين نكتب الكود في initState?",
                    options: [
                        "كود يحتاج context",
                        "كود التهيئة الأولية",
                        "كود التنظيف",
                        "كود الرسم"
                    ],
                    correct: 1,
                    explanation: "initState للتهيئة الأولية مثل إعداد Controllers"
                },
                {
                    question: "ما الفرق بين StatelessWidget و StatefulWidget?",
                    options: [
                        "لا فرق",
                        "StatefulWidget يمكنه تخزين وتغيير حالة",
                        "StatelessWidget أسرع دائماً",
                        "StatefulWidget للويب فقط"
                    ],
                    correct: 1,
                    explanation: "StatefulWidget يحتفظ بـ State يمكن تغييره وإعادة البناء"
                }
            ]
        },
        3: {
            title: "اختبار اليوم الثالث: Layout",
            passingScore: 60,
            questions: [
                {
                    question: "ما الفرق بين Row و Column?",
                    options: [
                        "Row عمودي و Column أفقي",
                        "Row أفقي و Column عمودي",
                        "لا فرق بينهما",
                        "Row للنصوص فقط"
                    ],
                    correct: 1,
                    explanation: "Row يرتب أفقياً ← و Column يرتب عمودياً ↓"
                },
                {
                    question: "ماذا يفعل Expanded?",
                    options: [
                        "يخفي العنصر",
                        "يوسع العنصر ليملأ المساحة المتاحة",
                        "يصغر العنصر",
                        "يحذف العنصر"
                    ],
                    correct: 1,
                    explanation: "Expanded يجعل العنصر يأخذ كل المساحة المتبقية"
                },
                {
                    question: "ما هو MainAxisAlignment?",
                    options: [
                        "التحكم في اللون",
                        "التحكم في توزيع العناصر على المحور الرئيسي",
                        "التحكم في الحجم",
                        "التحكم في الشفافية"
                    ],
                    correct: 1,
                    explanation: "MainAxisAlignment يتحكم في كيفية توزيع العناصر على المحور الرئيسي"
                },
                {
                    question: "متى نستخدم Stack?",
                    options: [
                        "لترتيب عمودي",
                        "لتكديس عناصر فوق بعض",
                        "لترتيب أفقي",
                        "لعمل قوائم"
                    ],
                    correct: 1,
                    explanation: "Stack يكدس العناصر فوق بعض مثل الطبقات"
                }
            ]
        },
        4: {
            title: "اختبار اليوم الرابع: Widgets الأساسية",
            passingScore: 60,
            questions: [
                {
                    question: "ما الفرق بين Container و SizedBox?",
                    options: [
                        "Container يوفر خيارات تزيين أكثر",
                        "SizedBox أفضل للتزيين",
                        "لا فرق",
                        "Container للنصوص فقط"
                    ],
                    correct: 0,
                    explanation: "Container يوفر decoration, padding, margin بينما SizedBox فقط للحجم"
                },
                {
                    question: "كيف نضيف validation لـ TextField?",
                    options: [
                        "باستخدام onChanged فقط",
                        "باستخدام TextFormField مع validator",
                        "لا يمكن إضافة validation",
                        "باستخدام Text widget"
                    ],
                    correct: 1,
                    explanation: "TextFormField مع Form و validator هي الطريقة الصحيحة"
                },
                {
                    question: "أي زر له ظل (elevation)?",
                    options: [
                        "TextButton",
                        "OutlinedButton",
                        "ElevatedButton",
                        "IconButton"
                    ],
                    correct: 2,
                    explanation: "ElevatedButton هو الزر المرتفع مع ظل"
                }
            ]
        },
        5: {
            title: "اختبار اليوم الخامس: Navigation",
            passingScore: 60,
            questions: [
                {
                    question: "كيف ننتقل لشاشة جديدة?",
                    options: [
                        "Navigator.pop",
                        "Navigator.push",
                        "Navigator.remove",
                        "Navigator.clear"
                    ],
                    correct: 1,
                    explanation: "Navigator.push يضيف شاشة جديدة فوق الحالية"
                },
                {
                    question: "كيف نرجع للشاشة السابقة?",
                    options: [
                        "Navigator.push",
                        "Navigator.pop",
                        "Navigator.forward",
                        "Navigator.back"
                    ],
                    correct: 1,
                    explanation: "Navigator.pop يزيل الشاشة الحالية ويرجع للسابقة"
                },
                {
                    question: "كيف نمرر بيانات بين الشاشات?",
                    options: [
                        "عبر constructor أو arguments",
                        "لا يمكن تمرير بيانات",
                        "عبر ملف خارجي فقط",
                        "عبر الإنترنت"
                    ],
                    correct: 0,
                    explanation: "نمرر البيانات عبر constructor أو Navigator arguments"
                }
            ]
        },
        6: {
            title: "اختبار اليوم السادس: Lists",
            passingScore: 60,
            questions: [
                {
                    question: "متى نستخدم ListView.builder?",
                    options: [
                        "للقوائم القصيرة فقط",
                        "للقوائم الطويلة أو الديناميكية",
                        "لا فرق بينهما",
                        "للصور فقط"
                    ],
                    correct: 1,
                    explanation: "ListView.builder يبني العناصر عند الحاجة (Lazy Loading)"
                },
                {
                    question: "ما فائدة Key في القوائم?",
                    options: [
                        "للتزيين فقط",
                        "لتحديد هوية العنصر بشكل فريد",
                        "لا فائدة لها",
                        "لزيادة السرعة فقط"
                    ],
                    correct: 1,
                    explanation: "Key تساعد Flutter في تتبع العناصر عند إعادة الترتيب"
                },
                {
                    question: "ما الفرق بين ListView و GridView?",
                    options: [
                        "ListView شبكي و GridView قائمة",
                        "ListView قائمة و GridView شبكي",
                        "لا فرق",
                        "GridView للصور فقط"
                    ],
                    correct: 1,
                    explanation: "ListView يعرض بشكل قائمة، GridView يعرض بشكل شبكة"
                }
            ]
        }
    },

    // Start a quiz
    start(dayId) {
        const quiz = this.quizzes[dayId];
        if (!quiz) return false;

        this.currentQuiz = quiz;
        this.currentQuestion = 0;
        this.answers = new Array(quiz.questions.length).fill(null);
        this.score = 0;

        this.render();
        this.showModal();
        return true;
    },

    // Render current question
    render() {
        const body = document.getElementById('quizBody');
        if (!body || !this.currentQuiz) return;

        const q = this.currentQuiz.questions[this.currentQuestion];
        const progress = document.getElementById('quizProgress');
        progress.textContent = `${this.currentQuestion + 1}/${this.currentQuiz.questions.length}`;

        body.innerHTML = `
            <p class="quiz-question">${q.question}</p>
            <div class="quiz-options">
                ${q.options.map((opt, i) => `
                    <div class="quiz-option ${this.answers[this.currentQuestion] === i ? 'selected' : ''}" 
                         data-index="${i}" onclick="QuizSystem.selectOption(${i})">
                        <span class="option-indicator">${String.fromCharCode(65 + i)}</span>
                        <span class="option-text">${opt}</span>
                    </div>
                `).join('')}
            </div>
        `;

        // Update buttons
        document.getElementById('prevQuestion').style.display =
            this.currentQuestion > 0 ? 'flex' : 'none';

        const nextBtn = document.getElementById('nextQuestion');
        nextBtn.textContent = this.currentQuestion === this.currentQuiz.questions.length - 1
            ? 'إنهاء الاختبار' : 'التالي';
    },

    selectOption(index) {
        this.answers[this.currentQuestion] = index;
        document.querySelectorAll('.quiz-option').forEach((opt, i) => {
            opt.classList.toggle('selected', i === index);
        });
    },

    nextQuestion() {
        if (this.currentQuestion < this.currentQuiz.questions.length - 1) {
            this.currentQuestion++;
            this.render();
        } else {
            this.finish();
        }
    },

    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.render();
        }
    },

    finish() {
        // Calculate score
        this.score = 0;
        this.currentQuiz.questions.forEach((q, i) => {
            if (this.answers[i] === q.correct) this.score++;
        });

        const percentage = Math.round((this.score / this.currentQuiz.questions.length) * 100);
        const passed = percentage >= this.currentQuiz.passingScore;

        const body = document.getElementById('quizBody');
        body.innerHTML = `
            <div class="quiz-result">
                <div class="result-icon">${passed ? '🎉' : '😔'}</div>
                <h3 class="result-title">${passed ? 'أحسنت! نجحت!' : 'حاول مرة أخرى'}</h3>
                <div class="result-score">${percentage}%</div>
                <p class="result-message">
                    ${this.score} من ${this.currentQuiz.questions.length} إجابات صحيحة
                </p>
                <button class="btn btn-primary" onclick="QuizSystem.hideModal()">
                    ${passed ? 'متابعة' : 'إغلاق'}
                </button>
            </div>
        `;

        document.getElementById('prevQuestion').style.display = 'none';
        document.getElementById('nextQuestion').style.display = 'none';

        // Award XP if passed
        if (passed && typeof App !== 'undefined') {
            App.addXP(percentage);
        }
    },

    showModal() {
        document.getElementById('quizModal')?.classList.remove('hidden');
    },

    hideModal() {
        document.getElementById('quizModal')?.classList.add('hidden');
    }
};

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('closeQuiz')?.addEventListener('click', () => QuizSystem.hideModal());
    document.getElementById('nextQuestion')?.addEventListener('click', () => QuizSystem.nextQuestion());
    document.getElementById('prevQuestion')?.addEventListener('click', () => QuizSystem.prevQuestion());
});
