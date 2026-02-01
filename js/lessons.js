/* =====================================================
   Flutter Learning Platform - Lessons Data
   بيانات الدروس والأيام السبعة
   ===================================================== */

const lessonsData = {
    days: [
        {
            id: 1,
            title: "Everything is a Widget",
            concept: "كل شي Widget",
            icon: "🧱",
            description: "فهم أساسيات Flutter وشجرة الـ Widgets",
            sessions: {
                morning: {
                    title: "الجلسة الصباحية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "كيف Flutter يرسم على الشاشة",
                            description: "فهم آلية الرسم والـ Rendering Pipeline",
                            xp: 50
                        },
                        {
                            title: "الفرق بين Imperative UI و Declarative UI",
                            description: "لماذا Flutter اختار النهج التصريحي",
                            xp: 50
                        },
                        {
                            title: "شجرة الـ Widgets وإعادة البناء",
                            description: "كيف Flutter يدير الـ Widget Tree",
                            xp: 75
                        }
                    ],
                    exercise: {
                        title: "تتبع شجرة الـ Widgets",
                        description: "إنشاء أول تطبيق واستخدام DevTools لتتبع الشجرة",
                        xp: 100
                    }
                },
                evening: {
                    title: "الجلسة المسائية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "تحويل تصميم لشجرة Widgets",
                            description: "رسم شجرة صفحة Profile على ورقة",
                            xp: 75
                        },
                        {
                            title: "كتابة الكود الفعلي",
                            description: "تحويل الشجرة المرسومة إلى كود Flutter",
                            xp: 100
                        },
                        {
                            title: "مراجعة وتحسين الكود",
                            description: "تطبيق أفضل الممارسات",
                            xp: 50
                        }
                    ],
                    project: {
                        title: "صفحة Profile",
                        description: "بناء صفحة بروفايل كاملة",
                        xp: 150
                    }
                }
            },
            quiz: {
                title: "اختبار اليوم الأول",
                questions: [
                    {
                        q: "ما هو المفهوم الأساسي في Flutter؟",
                        options: ["كل شي Class", "كل شي Widget", "كل شي Function", "كل شي Object"],
                        correct: 1
                    },
                    {
                        q: "ما الفرق بين Imperative و Declarative UI؟",
                        options: [
                            "Imperative أسرع",
                            "Declarative يصف ماذا تريد وليس كيف",
                            "لا فرق بينهم",
                            "Imperative للموبايل فقط"
                        ],
                        correct: 1
                    },
                    {
                        q: "متى يعيد Flutter بناء Widget؟",
                        options: ["كل ثانية", "عند استدعاء setState", "عند فتح التطبيق فقط", "لا يعيد البناء أبداً"],
                        correct: 1
                    }
                ]
            }
        },
        {
            id: 2,
            title: "Stateless vs Stateful",
            concept: "متى أستخدم كل نوع؟",
            icon: "🔄",
            description: "إدارة الحالة والـ Lifecycle",
            sessions: {
                morning: {
                    title: "الجلسة الصباحية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "StatelessWidget",
                            description: "البناء والاستخدام - widgets ثابتة لا تتغير",
                            xp: 50
                        },
                        {
                            title: "StatefulWidget",
                            description: "فهم الـ Lifecycle كامل من البداية للنهاية",
                            xp: 75
                        },
                        {
                            title: "فهم setState",
                            description: "متى يُستدعى build ولماذا",
                            xp: 75
                        }
                    ],
                    exercise: {
                        title: "Lifecycle Tracker",
                        description: "تتبع دورة حياة Widget باستخدام print statements",
                        xp: 100
                    }
                },
                evening: {
                    title: "الجلسة المسائية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "عداد بأكثر من قيمة",
                            description: "بناء عداد متعدد القيم",
                            xp: 75
                        },
                        {
                            title: "إضافة تاريخ للعمليات",
                            description: "حفظ سجل كل عملية زيادة أو نقصان",
                            xp: 75
                        },
                        {
                            title: "زر Reset",
                            description: "إعادة تعيين كل القيم",
                            xp: 50
                        }
                    ],
                    project: {
                        title: "عداد متقدم",
                        description: "عداد مع تاريخ العمليات وزر Reset",
                        xp: 150
                    },
                    challenge: {
                        title: "تحدي اليوم",
                        description: "اكتشف كم مرة يُستدعى build وليش؟",
                        xp: 200
                    }
                }
            },
            quiz: {
                title: "اختبار اليوم الثاني",
                questions: [
                    {
                        q: "متى نستخدم StatelessWidget؟",
                        options: ["عندما تتغير البيانات", "عندما البيانات ثابتة", "دائماً", "أبداً"],
                        correct: 1
                    },
                    {
                        q: "ماذا يفعل setState؟",
                        options: ["يحذف الـ Widget", "يعيد بناء الـ Widget", "لا يفعل شيء", "يغلق التطبيق"],
                        correct: 1
                    }
                ]
            }
        },
        {
            id: 3,
            title: "التخطيط والتصميم",
            concept: "نظام Layout في Flutter",
            icon: "📐",
            description: "Row, Column, Stack والـ Constraints",
            sessions: {
                morning: {
                    title: "الجلسة الصباحية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "Row, Column, Stack",
                            description: "الـ Layout Widgets الأساسية",
                            xp: 75
                        },
                        {
                            title: "MainAxisAlignment و CrossAxisAlignment",
                            description: "التحكم في توزيع العناصر",
                            xp: 75
                        },
                        {
                            title: "Expanded, Flexible, Spacer",
                            description: "التحكم في المساحات",
                            xp: 75
                        },
                        {
                            title: "مفهوم Constraints",
                            description: "كيف ينتقل من الأعلى للأسفل",
                            xp: 100
                        }
                    ]
                },
                evening: {
                    title: "الجلسة المسائية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "Header بسيط (Row)",
                            description: "بناء Header باستخدام Row",
                            xp: 75
                        },
                        {
                            title: "قائمة عمودية (Column + ListView)",
                            description: "بناء قائمة باستخدام Column",
                            xp: 75
                        },
                        {
                            title: "بطاقة متداخلة (Stack)",
                            description: "بناء بطاقة بعناصر متداخلة",
                            xp: 100
                        }
                    ],
                    project: {
                        title: "3 تصاميم من الصفر",
                        description: "بناء 3 تصاميم بدون نسخ كود",
                        xp: 200
                    }
                }
            }
        },
        {
            id: 4,
            title: "الأدوات الأساسية",
            concept: "Widgets الأساسية",
            icon: "🔧",
            description: "Container, Text, TextField, Buttons",
            sessions: {
                morning: {
                    title: "الجلسة الصباحية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "Container, Padding, SizedBox",
                            description: "صناديق التخطيط الأساسية",
                            xp: 50
                        },
                        {
                            title: "Text, Image, Icon",
                            description: "عرض المحتوى",
                            xp: 50
                        },
                        {
                            title: "Card, ListTile",
                            description: "بطاقات وقوائم جاهزة",
                            xp: 50
                        },
                        {
                            title: "TextField, Button variants",
                            description: "حقول الإدخال والأزرار",
                            xp: 75
                        }
                    ]
                },
                evening: {
                    title: "الجلسة المسائية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "تصميم احترافي",
                            description: "تصميم صفحة تسجيل دخول جميلة",
                            xp: 100
                        },
                        {
                            title: "حقول إدخال مع Validation",
                            description: "التحقق من المدخلات",
                            xp: 75
                        },
                        {
                            title: "أزرار متعددة",
                            description: "تسجيل دخول، نسيت كلمة المرور، إنشاء حساب",
                            xp: 75
                        }
                    ],
                    project: {
                        title: "صفحة تسجيل دخول كاملة",
                        description: "صفحة Login احترافية مع Validation",
                        xp: 200
                    }
                }
            }
        },
        {
            id: 5,
            title: "التنقل والشاشات",
            concept: "Navigation Stack",
            icon: "🧭",
            description: "Navigator, Routes, وتمرير البيانات",
            sessions: {
                morning: {
                    title: "الجلسة الصباحية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "Navigator.push / pop",
                            description: "التنقل الأساسي بين الشاشات",
                            xp: 75
                        },
                        {
                            title: "Named routes",
                            description: "استخدام المسارات المسماة",
                            xp: 75
                        },
                        {
                            title: "تمرير البيانات بين الشاشات",
                            description: "إرسال واستقبال البيانات",
                            xp: 100
                        }
                    ]
                },
                evening: {
                    title: "الجلسة المسائية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "شاشة ترحيب",
                            description: "Splash/Welcome Screen",
                            xp: 75
                        },
                        {
                            title: "شاشة قائمة عناصر",
                            description: "قائمة بالعناصر قابلة للضغط",
                            xp: 75
                        },
                        {
                            title: "شاشة تفاصيل العنصر",
                            description: "عرض تفاصيل العنصر المختار",
                            xp: 100
                        }
                    ],
                    project: {
                        title: "تطبيق بـ 3 شاشات",
                        description: "ترحيب ← قائمة ← تفاصيل",
                        xp: 200
                    }
                }
            }
        },
        {
            id: 6,
            title: "القوائم والبيانات",
            concept: "عرض البيانات الديناميكية",
            icon: "📋",
            description: "ListView, GridView, وLazy Loading",
            sessions: {
                morning: {
                    title: "الجلسة الصباحية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "ListView vs ListView.builder",
                            description: "الفرق والاستخدام الأمثل",
                            xp: 75
                        },
                        {
                            title: "GridView",
                            description: "عرض شبكي للعناصر",
                            xp: 75
                        },
                        {
                            title: "Lazy Loading",
                            description: "تحميل العناصر عند الحاجة",
                            xp: 100
                        },
                        {
                            title: "Keys ومتى نحتاجها",
                            description: "أهمية الـ Keys في القوائم",
                            xp: 75
                        }
                    ]
                },
                evening: {
                    title: "الجلسة المسائية",
                    duration: "ساعتين",
                    topics: [
                        {
                            title: "عرض من List محلية",
                            description: "عرض قائمة منتجات",
                            xp: 75
                        },
                        {
                            title: "البحث والفلترة",
                            description: "إضافة خاصية البحث",
                            xp: 100
                        },
                        {
                            title: "الضغط للانتقال للتفاصيل",
                            description: "ربط القائمة بصفحة التفاصيل",
                            xp: 75
                        }
                    ],
                    project: {
                        title: "قائمة منتجات متكاملة",
                        description: "عرض + بحث + فلترة + تفاصيل",
                        xp: 200
                    }
                }
            }
        },
        {
            id: 7,
            title: "المشروع التجميعي",
            concept: "تطبيق قائمة المهام",
            icon: "🏆",
            description: "مشروع نهائي متكامل",
            isProject: true,
            sessions: {
                fullDay: {
                    title: "اليوم الكامل",
                    duration: "4-5 ساعات",
                    requirements: [
                        {
                            title: "شاشة رئيسية بقائمة المهام",
                            description: "عرض جميع المهام",
                            xp: 100
                        },
                        {
                            title: "إضافة مهمة جديدة",
                            description: "شاشة منفصلة أو Dialog",
                            xp: 100
                        },
                        {
                            title: "تعديل حالة المهمة",
                            description: "مكتمل / غير مكتمل",
                            xp: 75
                        },
                        {
                            title: "حذف مهمة",
                            description: "مع تأكيد الحذف",
                            xp: 75
                        },
                        {
                            title: "فلترة المهام",
                            description: "الكل / المكتملة / غير المكتملة",
                            xp: 100
                        },
                        {
                            title: "تصميم نظيف واحترافي",
                            description: "UI/UX متميز",
                            xp: 150
                        }
                    ],
                    note: "بدون packages خارجية - فقط Flutter الأساسي"
                }
            },
            successCriteria: [
                { criteria: "فهم Widget Tree", indicator: "يقدر يرسم الشجرة قبل ما يكتب الكود" },
                { criteria: "State Management", indicator: "يعرف متى يستخدم Stateless/Stateful" },
                { criteria: "Layout", indicator: "يبني أي تصميم بدون trial and error" },
                { criteria: "Navigation", indicator: "يتنقل بين الشاشات ويمرر بيانات" },
                { criteria: "مشروع نهائي", indicator: "تطبيق مهام يعمل 100%" }
            ]
        }
    ]
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = lessonsData;
}
