/* =====================================================
   Flutter Learning Platform - Interactive Lessons
   دروس تفاعلية مع أكواد Dart/Flutter حقيقية
   ===================================================== */

const interactiveLessons = {
    // ============ اليوم الأول: Everything is a Widget ============
    day1: {
        title: "كل شي Widget",
        intro: `
            في Flutter، كل شي تشوفه على الشاشة هو Widget!
            النص widget، الصورة widget، حتى الفراغات widgets.
            تعال نتعلم كيف نبني أول Widget.
        `,
        lessons: [
            {
                id: "1.1",
                title: "أول Widget لك",
                explanation: `
                    كل Widget في Flutter هو Class يمتد من StatelessWidget أو StatefulWidget.
                    الـ StatelessWidget للعناصر الثابتة اللي ما تتغير.
                `,
                code: `
import 'package:flutter/material.dart';

// هذا أول Widget لنا - بسيط ولكنه أساس كل شي!
class MyFirstWidget extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.blue,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Text(
        'مرحباً Flutter! 👋',
        style: TextStyle(
          color: Colors.white,
          fontSize: 24,
          fontWeight: FontWeight.bold,
        ),
      ),
    );
  }
}
                `,
                codeExplanation: [
                    { line: "class MyFirstWidget extends StatelessWidget", explanation: "نعرف Widget جديد اسمه MyFirstWidget ويمتد من StatelessWidget لأنه ثابت" },
                    { line: "Widget build(BuildContext context)", explanation: "دالة build هي اللي ترسم الـ Widget على الشاشة - تُستدعى كل مرة Flutter يحتاج يرسم" },
                    { line: "return Container(...)", explanation: "Container هو صندوق يحتوي على widgets أخرى ويتحكم بالحجم والألوان والحواف" },
                    { line: "child: Text(...)", explanation: "child تعني العنصر الداخلي - هنا نص بسيط" }
                ],
                exercise: {
                    title: "تمرين: غيّر اللون!",
                    instruction: "غيّر لون الخلفية من blue إلى green واللون النص من white إلى black",
                    starterCode: `
Container(
  color: Colors.blue,  // غيّر هذا
  child: Text(
    'مرحباً',
    style: TextStyle(color: Colors.white),  // غيّر هذا
  ),
)
                    `,
                    solution: `
Container(
  color: Colors.green,
  child: Text(
    'مرحباً',
    style: TextStyle(color: Colors.black),
  ),
)
                    `,
                    hints: ["ابحث عن Colors.blue وغيّرها", "ابحث عن Colors.white وغيّرها"]
                }
            },
            {
                id: "1.2",
                title: "شجرة الـ Widgets",
                explanation: `
                    الـ Widgets تترتب في شكل شجرة - كل Widget له parent و children.
                    الجذر (root) عادة يكون MaterialApp، وكل شي تحته.
                `,
                code: `
// شجرة Widgets بسيطة
MaterialApp                    // 🌳 الجذر
  └── Scaffold                 // 🏠 هيكل الصفحة
        ├── AppBar             // 📱 الشريط العلوي
        │     └── Text         // 📝 عنوان
        └── body: Column       // 📦 عمود
              ├── Text         // 📝 نص 1
              ├── Image        // 🖼️ صورة
              └── Button       // 🔘 زر
                `,
                codeExplanation: [
                    { line: "MaterialApp", explanation: "نقطة البداية - يوفر المظهر والثيم والـ Navigation" },
                    { line: "Scaffold", explanation: "هيكل الصفحة - يحتوي على AppBar و body و FloatingActionButton" },
                    { line: "Column", explanation: "يرتب العناصر عمودياً من فوق لتحت" }
                ],
                interactiveDemo: {
                    type: "widget-tree",
                    description: "اضغط على أي Widget لتشوف معلوماته"
                }
            },
            {
                id: "1.3",
                title: "تطبيق كامل",
                explanation: "خلنا نبني تطبيق كامل خطوة بخطوة!",
                code: `
import 'package:flutter/material.dart';

void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'أول تطبيق',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.blue,
        fontFamily: 'Cairo',
      ),
      home: HomePage(),
    );
  }
}

class HomePage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('مرحباً بالعالم'),
        centerTitle: true,
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              Icons.flutter_dash,
              size: 100,
              color: Colors.blue,
            ),
            SizedBox(height: 20),
            Text(
              'أهلاً بك في Flutter!',
              style: TextStyle(
                fontSize: 24,
                fontWeight: FontWeight.bold,
              ),
            ),
            SizedBox(height: 10),
            Text(
              'كل شي Widget 🧱',
              style: TextStyle(
                fontSize: 16,
                color: Colors.grey,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
                `,
                codeExplanation: [
                    { line: "void main() { runApp(MyApp()); }", explanation: "نقطة بداية التطبيق - runApp يشغل الـ Widget الرئيسي" },
                    { line: "debugShowCheckedModeBanner: false", explanation: "يخفي شريط Debug الأحمر" },
                    { line: "MainAxisAlignment.center", explanation: "يوسط العناصر في المحور الرئيسي (عمودياً في Column)" },
                    { line: "SizedBox(height: 20)", explanation: "فراغ ثابت - أفضل من Padding أحياناً" }
                ],
                challenge: {
                    title: "تحدي: أضف زر!",
                    description: "أضف ElevatedButton تحت النصوص يظهر رسالة عند الضغط",
                    hint: "استخدم ElevatedButton مع onPressed و ScaffoldMessenger.of(context).showSnackBar(...)"
                }
            }
        ]
    },

    // ============ اليوم الثاني: Stateless vs Stateful ============
    day2: {
        title: "Stateless vs Stateful",
        intro: `
            الفرق الأساسي: هل البيانات تتغير أم لا؟
            Stateless = ثابت | Stateful = متغير
        `,
        lessons: [
            {
                id: "2.1",
                title: "StatelessWidget - الثابت",
                explanation: `
                    StatelessWidget للعناصر اللي ما تحتاج تتغير بعد ما تُرسم.
                    مثل: الأيقونات، النصوص الثابتة، الصور.
                `,
                code: `
// مثال StatelessWidget - بطاقة معلومات ثابتة
class InfoCard extends StatelessWidget {
  final String title;
  final String subtitle;
  final IconData icon;

  // Constructor - يستقبل البيانات مرة وحدة
  const InfoCard({
    required this.title,
    required this.subtitle,
    required this.icon,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 4,
      child: Padding(
        padding: EdgeInsets.all(16),
        child: Row(
          children: [
            Icon(icon, size: 40, color: Colors.blue),
            SizedBox(width: 16),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                Text(
                  subtitle,
                  style: TextStyle(color: Colors.grey),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

// الاستخدام:
InfoCard(
  title: 'أحمد محمد',
  subtitle: 'مطور Flutter',
  icon: Icons.person,
)
                `,
                codeExplanation: [
                    { line: "final String title", explanation: "final يعني القيمة ثابتة ما تتغير بعد الإنشاء" },
                    { line: "const InfoCard({...})", explanation: "const در الـ constructor يخلي الـ Widget قابل للتحسين من Flutter" },
                    { line: "required this.title", explanation: "required يجبر المستخدم يمرر هذه القيمة" }
                ]
            },
            {
                id: "2.2",
                title: "StatefulWidget - المتغير",
                explanation: `
                    StatefulWidget للعناصر اللي تحتاج تتغير!
                    مثل: العدادات، الـ Forms، أي شي يتفاعل مع المستخدم.
                `,
                code: `
// مثال StatefulWidget - عداد بسيط
class CounterWidget extends StatefulWidget {
  @override
  _CounterWidgetState createState() => _CounterWidgetState();
}

class _CounterWidgetState extends State<CounterWidget> {
  // 🔥 هذي الـ State - المتغيرات اللي تتغير
  int _count = 0;

  void _increment() {
    setState(() {
      _count++;  // نغير القيمة
    });
    // setState يخبر Flutter "أعد رسم الـ Widget!"
  }

  void _decrement() {
    setState(() {
      if (_count > 0) _count--;
    });
  }

  void _reset() {
    setState(() {
      _count = 0;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              'العداد',
              style: TextStyle(fontSize: 20),
            ),
            SizedBox(height: 16),
            Text(
              '$_count',
              style: TextStyle(
                fontSize: 60,
                fontWeight: FontWeight.bold,
                color: _count > 0 ? Colors.green : Colors.grey,
              ),
            ),
            SizedBox(height: 16),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                IconButton(
                  onPressed: _decrement,
                  icon: Icon(Icons.remove_circle),
                  iconSize: 40,
                  color: Colors.red,
                ),
                SizedBox(width: 20),
                IconButton(
                  onPressed: _increment,
                  icon: Icon(Icons.add_circle),
                  iconSize: 40,
                  color: Colors.green,
                ),
              ],
            ),
            TextButton(
              onPressed: _reset,
              child: Text('إعادة تعيين'),
            ),
          ],
        ),
      ),
    );
  }
}
                `,
                codeExplanation: [
                    { line: "class _CounterWidgetState extends State<CounterWidget>", explanation: "الـ State class تحتوي على المتغيرات والمنطق" },
                    { line: "int _count = 0", explanation: "_underscore يعني متغير private - ما يوصله أحد من برا" },
                    { line: "setState(() { _count++; })", explanation: "🔑 المفتاح! setState يخبر Flutter يعيد رسم الـ Widget مع القيم الجديدة" },
                    { line: "color: _count > 0 ? Colors.green : Colors.grey", explanation: "لون ديناميكي يتغير حسب القيمة!" }
                ],
                exercise: {
                    title: "تمرين: أضف حد أقصى",
                    instruction: "عدّل الكود بحيث العداد ما يتجاوز 10",
                    starterCode: `
void _increment() {
  setState(() {
    _count++;
  });
}
                    `,
                    solution: `
void _increment() {
  setState(() {
    if (_count < 10) _count++;
  });
}
                    `,
                    hints: ["أضف شرط if قبل الزيادة", "تحقق إن _count أقل من 10"]
                }
            },
            {
                id: "2.3",
                title: "Lifecycle - دورة الحياة",
                explanation: `
                    كل StatefulWidget يمر بمراحل من الولادة للموت!
                    فهم هذي المراحل مهم جداً.
                `,
                code: `
class LifecycleWidget extends StatefulWidget {
  @override
  _LifecycleWidgetState createState() => _LifecycleWidgetState();
}

class _LifecycleWidgetState extends State<LifecycleWidget> {

  // 1️⃣ يُستدعى مرة وحدة عند إنشاء الـ State
  @override
  void initState() {
    super.initState();
    print('🟢 initState - تم إنشاء الـ Widget');
    // هنا نحمل البيانات، نربط الـ Controllers، etc.
  }

  // 2️⃣ يُستدعى عند تغير الـ dependencies
  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    print('🔵 didChangeDependencies');
  }

  // 3️⃣ يُستدعى كل ما يكون في update للـ Widget
  @override
  void didUpdateWidget(LifecycleWidget oldWidget) {
    super.didUpdateWidget(oldWidget);
    print('🟡 didUpdateWidget');
  }

  // 4️⃣ يُستدعى كل مرة نحتاج نرسم
  @override
  Widget build(BuildContext context) {
    print('🔄 build - يُرسم الـ Widget');
    return Container(
      child: Text('راقب الـ Console!'),
    );
  }

  // 5️⃣ يُستدعى عند حذف الـ Widget من الشجرة
  @override
  void dispose() {
    print('🔴 dispose - تم حذف الـ Widget');
    // هنا ننظف: نلغي الـ subscriptions، نتخلص من الـ controllers
    super.dispose();
  }
}
                `,
                codeExplanation: [
                    { line: "initState()", explanation: "الولادة - يُنادى مرة وحدة عند الإنشاء. حمّل البيانات هنا!" },
                    { line: "build()", explanation: "يُنادى كل مرة تحتاج الشاشة تتحدث. لا تحمل بيانات هنا!" },
                    { line: "dispose()", explanation: "الموت - نظّف كل شي قبل الحذف: Controllers, Streams, etc." }
                ],
                challenge: {
                    title: "تحدي: تتبع عدد مرات Build",
                    description: "أضف متغير يحسب كم مرة تم استدعاء build() واعرضه على الشاشة",
                    hint: "أنشئ متغير int _buildCount = 0 وزده في بداية build()"
                }
            }
        ]
    },

    // ============ اليوم الثالث: Layout ============
    day3: {
        title: "التخطيط والتصميم",
        intro: `
            Row للأفقي 👈👉
            Column للعمودي ⬆️⬇️
            Stack للتكديس 📚
        `,
        lessons: [
            {
                id: "3.1",
                title: "Row - الصف الأفقي",
                explanation: "Row يرتب العناصر أفقياً من اليمين لليسار (RTL) أو العكس",
                code: `
Row(
  mainAxisAlignment: MainAxisAlignment.spaceEvenly,
  crossAxisAlignment: CrossAxisAlignment.center,
  children: [
    Container(
      width: 60,
      height: 60,
      color: Colors.red,
      child: Center(child: Text('1')),
    ),
    Container(
      width: 60,
      height: 60,
      color: Colors.green,
      child: Center(child: Text('2')),
    ),
    Container(
      width: 60,
      height: 60,
      color: Colors.blue,
      child: Center(child: Text('3')),
    ),
  ],
)

// 🎯 MainAxisAlignment Options:
// - start: من البداية
// - end: من النهاية
// - center: في الوسط
// - spaceBetween: مسافات متساوية بين العناصر
// - spaceEvenly: مسافات متساوية حول العناصر
// - spaceAround: مسافات نصفية على الأطراف
                `,
                interactiveDemo: {
                    type: "layout-playground",
                    options: ["start", "end", "center", "spaceBetween", "spaceEvenly", "spaceAround"]
                }
            },
            {
                id: "3.2",
                title: "Column - العمود",
                explanation: "Column يرتب العناصر عمودياً من الأعلى للأسفل",
                code: `
Column(
  mainAxisAlignment: MainAxisAlignment.center,
  crossAxisAlignment: CrossAxisAlignment.stretch,
  children: [
    Container(
      height: 50,
      color: Colors.purple,
      child: Center(child: Text('Header')),
    ),
    Expanded(
      child: Container(
        color: Colors.purple.shade100,
        child: Center(child: Text('Content')),
      ),
    ),
    Container(
      height: 50,
      color: Colors.purple.shade300,
      child: Center(child: Text('Footer')),
    ),
  ],
)

// 💡 نصيحة مهمة:
// - Expanded يأخذ كل المساحة المتبقية
// - استخدم flex لتوزيع النسب: Expanded(flex: 2, ...)
                `,
                exercise: {
                    title: "تمرين: قسّم الشاشة",
                    instruction: "اجعل Content يأخذ ضعف مساحة Header و Footer",
                    starterCode: `
Column(
  children: [
    Expanded(child: Container(color: Colors.red)),   // Header
    Expanded(child: Container(color: Colors.green)), // Content
    Expanded(child: Container(color: Colors.blue)),  // Footer
  ],
)
                    `,
                    solution: `
Column(
  children: [
    Expanded(flex: 1, child: Container(color: Colors.red)),
    Expanded(flex: 2, child: Container(color: Colors.green)),
    Expanded(flex: 1, child: Container(color: Colors.blue)),
  ],
)
                    `,
                    hints: ["استخدم flex: في Expanded", "مجموع الـ flex يحدد النسب"]
                }
            },
            {
                id: "3.3",
                title: "Stack - التكديس",
                explanation: "Stack يكدس العناصر فوق بعض - مثالي للـ overlays والـ badges",
                code: `
Stack(
  children: [
    // 1️⃣ الخلفية (أول عنصر = أسفل الكل)
    Container(
      width: 200,
      height: 200,
      decoration: BoxDecoration(
        color: Colors.blue,
        borderRadius: BorderRadius.circular(20),
      ),
    ),
    
    // 2️⃣ محتوى في الوسط
    Positioned(
      top: 50,
      left: 50,
      child: Icon(
        Icons.star,
        size: 100,
        color: Colors.white,
      ),
    ),
    
    // 3️⃣ Badge في الزاوية
    Positioned(
      top: 0,
      right: 0,
      child: Container(
        padding: EdgeInsets.all(8),
        decoration: BoxDecoration(
          color: Colors.red,
          shape: BoxShape.circle,
        ),
        child: Text(
          '3',
          style: TextStyle(color: Colors.white),
        ),
      ),
    ),
  ],
)
                `,
                codeExplanation: [
                    { line: "Stack", explanation: "يكدس العناصر - الأول في القاع والأخير في القمة" },
                    { line: "Positioned", explanation: "يحدد موقع العنصر بالضبط داخل الـ Stack" },
                    { line: "top: 0, right: 0", explanation: "يضع العنصر في الزاوية اليمنى العلوية" }
                ],
                challenge: {
                    title: "تحدي: Profile Card",
                    description: "ابني بطاقة بروفايل فيها صورة دائرية نصفها خارج البطاقة",
                    hint: "استخدم Stack مع Positioned و top سالب"
                }
            }
        ]
    },

    // ============ اليوم الرابع: Widgets الأساسية ============
    day4: {
        title: "الأدوات الأساسية",
        intro: "نتعلم أهم الـ Widgets اللي بتستخدمها في كل تطبيق!",
        lessons: [
            {
                id: "4.1",
                title: "Container & Decoration",
                explanation: "Container هو الصندوق السحري - يتحكم بكل شي!",
                code: `
Container(
  width: 200,
  height: 150,
  margin: EdgeInsets.all(10),
  padding: EdgeInsets.symmetric(horizontal: 20, vertical: 10),
  decoration: BoxDecoration(
    // تدرج لوني
    gradient: LinearGradient(
      colors: [Colors.blue, Colors.purple],
      begin: Alignment.topLeft,
      end: Alignment.bottomRight,
    ),
    // حواف مستديرة
    borderRadius: BorderRadius.circular(20),
    // ظل
    boxShadow: [
      BoxShadow(
        color: Colors.black26,
        blurRadius: 10,
        offset: Offset(0, 5),
      ),
    ],
  ),
  child: Center(
    child: Text(
      'Container سحري! ✨',
      style: TextStyle(
        color: Colors.white,
        fontSize: 18,
        fontWeight: FontWeight.bold,
      ),
    ),
  ),
)
                `,
                exercise: {
                    title: "تمرين: بطاقة Glassmorphism",
                    instruction: "أنشئ Container شفاف مع blur effect",
                    hints: ["استخدم color مع opacity", "جرب BackdropFilter مع ImageFilter.blur"]
                }
            },
            {
                id: "4.2",
                title: "TextField & Form",
                explanation: "حقول الإدخال أساسية في أي تطبيق!",
                code: `
class LoginForm extends StatefulWidget {
  @override
  _LoginFormState createState() => _LoginFormState();
}

class _LoginFormState extends State<LoginForm> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  bool _obscurePassword = true;

  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  void _submit() {
    if (_formKey.currentState!.validate()) {
      // Form صحيح - نفّذ العملية
      print('Email: \${_emailController.text}');
      print('Password: \${_passwordController.text}');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Form(
      key: _formKey,
      child: Column(
        children: [
          // 📧 حقل البريد
          TextFormField(
            controller: _emailController,
            keyboardType: TextInputType.emailAddress,
            decoration: InputDecoration(
              labelText: 'البريد الإلكتروني',
              prefixIcon: Icon(Icons.email),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(12),
              ),
            ),
            validator: (value) {
              if (value == null || value.isEmpty) {
                return 'الرجاء إدخال البريد';
              }
              if (!value.contains('@')) {
                return 'بريد غير صحيح';
              }
              return null;
            },
          ),
          
          SizedBox(height: 16),
          
          // 🔒 حقل كلمة المرور
          TextFormField(
            controller: _passwordController,
            obscureText: _obscurePassword,
            decoration: InputDecoration(
              labelText: 'كلمة المرور',
              prefixIcon: Icon(Icons.lock),
              suffixIcon: IconButton(
                icon: Icon(
                  _obscurePassword ? Icons.visibility : Icons.visibility_off,
                ),
                onPressed: () {
                  setState(() {
                    _obscurePassword = !_obscurePassword;
                  });
                },
              ),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(12),
              ),
            ),
            validator: (value) {
              if (value == null || value.length < 6) {
                return 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
              }
              return null;
            },
          ),
          
          SizedBox(height: 24),
          
          // 🚀 زر تسجيل الدخول
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: _submit,
              style: ElevatedButton.styleFrom(
                padding: EdgeInsets.symmetric(vertical: 16),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
              ),
              child: Text(
                'تسجيل الدخول',
                style: TextStyle(fontSize: 18),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
                `,
                codeExplanation: [
                    { line: "GlobalKey<FormState>()", explanation: "مفتاح للتحكم في الـ Form ولاستدعاء validate()" },
                    { line: "TextEditingController", explanation: "للحصول على النص المكتوب في الحقل" },
                    { line: "validator: (value) {...}", explanation: "دالة للتحقق من صحة المدخل" },
                    { line: "obscureText: true", explanation: "يخفي النص (***) - مناسب لكلمات المرور" }
                ]
            },
            {
                id: "4.3",
                title: "الأزرار المختلفة",
                explanation: "Flutter يوفر أنواع مختلفة من الأزرار لكل حالة",
                code: `
Column(
  children: [
    // 🔵 ElevatedButton - الزر الأساسي المرتفع
    ElevatedButton(
      onPressed: () {},
      child: Text('Elevated Button'),
    ),
    
    // ⚪ OutlinedButton - زر بحدود فقط
    OutlinedButton(
      onPressed: () {},
      child: Text('Outlined Button'),
    ),
    
    // 📝 TextButton - زر نصي بدون خلفية
    TextButton(
      onPressed: () {},
      child: Text('Text Button'),
    ),
    
    // ⭕ IconButton - زر أيقونة
    IconButton(
      onPressed: () {},
      icon: Icon(Icons.favorite),
    ),
    
    // 🎯 FloatingActionButton - زر عائم
    FloatingActionButton(
      onPressed: () {},
      child: Icon(Icons.add),
    ),
    
    // 🔀 ElevatedButton with Icon
    ElevatedButton.icon(
      onPressed: () {},
      icon: Icon(Icons.send),
      label: Text('إرسال'),
    ),
    
    // 🎨 Customized Button
    ElevatedButton(
      onPressed: () {},
      style: ElevatedButton.styleFrom(
        backgroundColor: Colors.green,
        foregroundColor: Colors.white,
        padding: EdgeInsets.symmetric(horizontal: 32, vertical: 16),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(30),
        ),
      ),
      child: Text('زر مخصص'),
    ),
  ],
)
                `
            }
        ]
    },

    // ============ اليوم الخامس: Navigation ============
    day5: {
        title: "التنقل بين الشاشات",
        intro: "نتعلم كيف ننتقل بين الصفحات ونمرر البيانات",
        lessons: [
            {
                id: "5.1",
                title: "Navigator.push & pop",
                explanation: "أبسط طريقة للتنقل - push للذهاب، pop للرجوع",
                code: `
// 📱 الشاشة الأولى
class FirstScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('الشاشة الأولى')),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            // ➡️ الانتقال للشاشة الثانية
            Navigator.push(
              context,
              MaterialPageRoute(
                builder: (context) => SecondScreen(name: 'أحمد'),
              ),
            );
          },
          child: Text('اذهب للشاشة الثانية'),
        ),
      ),
    );
  }
}

// 📱 الشاشة الثانية
class SecondScreen extends StatelessWidget {
  final String name;  // بيانات مستلمة
  
  SecondScreen({required this.name});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('الشاشة الثانية')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text('مرحباً $name!', style: TextStyle(fontSize: 24)),
            SizedBox(height: 20),
            ElevatedButton(
              onPressed: () {
                // ⬅️ الرجوع للشاشة السابقة
                Navigator.pop(context);
              },
              child: Text('رجوع'),
            ),
          ],
        ),
      ),
    );
  }
}
                `,
                codeExplanation: [
                    { line: "Navigator.push(context, route)", explanation: "يضيف شاشة جديدة فوق الحالية" },
                    { line: "MaterialPageRoute(builder: ...)", explanation: "يعرّف الشاشة الجديدة مع animation افتراضي" },
                    { line: "Navigator.pop(context)", explanation: "يرجع للشاشة السابقة" }
                ]
            },
            {
                id: "5.2",
                title: "Named Routes",
                explanation: "طريقة أنظف لتعريف المسارات في مكان واحد",
                code: `
// 📍 في main.dart - تعريف المسارات
MaterialApp(
  initialRoute: '/',
  routes: {
    '/': (context) => HomeScreen(),
    '/profile': (context) => ProfileScreen(),
    '/settings': (context) => SettingsScreen(),
    '/details': (context) => DetailsScreen(),
  },
)

// 📍 الاستخدام - أسهل وأنظف!
Navigator.pushNamed(context, '/profile');

// 📍 مع تمرير بيانات
Navigator.pushNamed(
  context, 
  '/details',
  arguments: {'id': 123, 'title': 'منتج رائع'},
);

// 📍 استلام البيانات في الشاشة المستهدفة
class DetailsScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    // استخراج الـ arguments
    final args = ModalRoute.of(context)!.settings.arguments as Map;
    
    return Scaffold(
      appBar: AppBar(title: Text(args['title'])),
      body: Center(
        child: Text('ID: \${args['id']}'),
      ),
    );
  }
}
                `
            },
            {
                id: "5.3",
                title: "إرجاع بيانات من شاشة",
                explanation: "أحياناً نحتاج نرجع نتيجة من الشاشة الثانية",
                code: `
// 📤 الشاشة الأولى - تنتظر نتيجة
class SelectionScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('اختر لوناً')),
      body: Center(
        child: ElevatedButton(
          onPressed: () async {
            // ⏳ ننتظر النتيجة
            final result = await Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => ColorPicker()),
            );
            
            if (result != null) {
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(content: Text('اخترت: $result')),
              );
            }
          },
          child: Text('اختر لوناً'),
        ),
      ),
    );
  }
}

// 📥 شاشة الاختيار - ترجع النتيجة
class ColorPicker extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('اختر')),
      body: Center(
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
          children: [
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: Colors.red),
              onPressed: () => Navigator.pop(context, 'أحمر'),
              child: Text('أحمر'),
            ),
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: Colors.blue),
              onPressed: () => Navigator.pop(context, 'أزرق'),
              child: Text('أزرق'),
            ),
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: Colors.green),
              onPressed: () => Navigator.pop(context, 'أخضر'),
              child: Text('أخضر'),
            ),
          ],
        ),
      ),
    );
  }
}
                `,
                codeExplanation: [
                    { line: "await Navigator.push(...)", explanation: "await ينتظر لحد ما الشاشة الثانية ترجع" },
                    { line: "Navigator.pop(context, 'أحمر')", explanation: "pop يقدر يرجع قيمة معينة" }
                ]
            }
        ]
    },

    // ============ اليوم السادس: Lists ============
    day6: {
        title: "القوائم والبيانات",
        intro: "نتعلم كيف نعرض قوائم بيانات كبيرة بكفاءة",
        lessons: [
            {
                id: "6.1",
                title: "ListView.builder",
                explanation: "للقوائم الكبيرة - يبني العناصر عند الحاجة فقط (Lazy Loading)",
                code: `
class ProductsList extends StatelessWidget {
  // 📦 بيانات المنتجات
  final List<Map<String, dynamic>> products = [
    {'name': 'آيفون 15', 'price': 4999, 'image': '📱'},
    {'name': 'ماك بوك برو', 'price': 9999, 'image': '💻'},
    {'name': 'آيباد برو', 'price': 3999, 'image': '📲'},
    {'name': 'آبل واتش', 'price': 1999, 'image': '⌚'},
    {'name': 'إيربودز برو', 'price': 999, 'image': '🎧'},
    // ... 1000 منتج
  ];

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      // عدد العناصر
      itemCount: products.length,
      
      // بناء كل عنصر
      itemBuilder: (context, index) {
        final product = products[index];
        
        return Card(
          margin: EdgeInsets.symmetric(horizontal: 16, vertical: 8),
          child: ListTile(
            leading: Text(
              product['image'],
              style: TextStyle(fontSize: 32),
            ),
            title: Text(
              product['name'],
              style: TextStyle(fontWeight: FontWeight.bold),
            ),
            subtitle: Text('\${product['price']} ريال'),
            trailing: Icon(Icons.arrow_forward_ios),
            onTap: () {
              // الانتقال لصفحة التفاصيل
              Navigator.pushNamed(
                context,
                '/product-details',
                arguments: product,
              );
            },
          ),
        );
      },
    );
  }
}
                `,
                codeExplanation: [
                    { line: "ListView.builder", explanation: "يبني العناصر المرئية فقط - ممتاز للقوائم الطويلة" },
                    { line: "itemCount: products.length", explanation: "إجمالي عدد العناصر" },
                    { line: "itemBuilder: (context, index)", explanation: "دالة تُنادى لبناء كل عنصر" }
                ]
            },
            {
                id: "6.2",
                title: "البحث والفلترة",
                explanation: "إضافة خاصية البحث للقائمة",
                code: `
class SearchableList extends StatefulWidget {
  @override
  _SearchableListState createState() => _SearchableListState();
}

class _SearchableListState extends State<SearchableList> {
  final List<String> _allItems = [
    'تفاح', 'موز', 'برتقال', 'عنب', 'مانجو',
    'فراولة', 'كيوي', 'أناناس', 'بطيخ', 'شمام',
  ];
  
  List<String> _filteredItems = [];
  final _searchController = TextEditingController();

  @override
  void initState() {
    super.initState();
    _filteredItems = _allItems;  // البداية: كل العناصر
  }

  void _filterItems(String query) {
    setState(() {
      if (query.isEmpty) {
        _filteredItems = _allItems;
      } else {
        _filteredItems = _allItems
            .where((item) => item.contains(query))
            .toList();
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        // 🔍 حقل البحث
        Padding(
          padding: EdgeInsets.all(16),
          child: TextField(
            controller: _searchController,
            onChanged: _filterItems,
            decoration: InputDecoration(
              hintText: 'ابحث...',
              prefixIcon: Icon(Icons.search),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(12),
              ),
              filled: true,
              fillColor: Colors.grey.shade100,
            ),
          ),
        ),
        
        // 📋 القائمة المفلترة
        Expanded(
          child: _filteredItems.isEmpty
              ? Center(child: Text('لا توجد نتائج'))
              : ListView.builder(
                  itemCount: _filteredItems.length,
                  itemBuilder: (context, index) {
                    return ListTile(
                      leading: Icon(Icons.local_grocery_store),
                      title: Text(_filteredItems[index]),
                    );
                  },
                ),
        ),
      ],
    );
  }
}
                `
            },
            {
                id: "6.3",
                title: "GridView",
                explanation: "عرض العناصر في شبكة - مثالي لعرض المنتجات أو الصور",
                code: `
GridView.builder(
  padding: EdgeInsets.all(16),
  gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
    crossAxisCount: 2,  // عدد الأعمدة
    mainAxisSpacing: 16,  // المسافة العمودية
    crossAxisSpacing: 16,  // المسافة الأفقية
    childAspectRatio: 0.75,  // نسبة العرض للطول
  ),
  itemCount: products.length,
  itemBuilder: (context, index) {
    final product = products[index];
    
    return Card(
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // 🖼️ الصورة
          Expanded(
            child: Container(
              width: double.infinity,
              color: Colors.grey.shade200,
              child: Center(
                child: Text(
                  product['image'],
                  style: TextStyle(fontSize: 50),
                ),
              ),
            ),
          ),
          // 📝 المعلومات
          Padding(
            padding: EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  product['name'],
                  style: TextStyle(fontWeight: FontWeight.bold),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
                SizedBox(height: 4),
                Text(
                  '\${product['price']} ريال',
                  style: TextStyle(
                    color: Colors.green,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  },
)
                `
            }
        ]
    },

    // ============ اليوم السابع: المشروع ============
    day7: {
        title: "المشروع النهائي",
        intro: "نبني تطبيق قائمة مهام كامل من الصفر!",
        projectSteps: [
            {
                step: 1,
                title: "إنشاء Model للمهمة",
                code: `
class Task {
  final String id;
  String title;
  String? description;
  bool isCompleted;
  DateTime createdAt;

  Task({
    required this.id,
    required this.title,
    this.description,
    this.isCompleted = false,
    DateTime? createdAt,
  }) : createdAt = createdAt ?? DateTime.now();

  // تحويل من/إلى Map للتخزين
  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'title': title,
      'description': description,
      'isCompleted': isCompleted,
      'createdAt': createdAt.toIso8601String(),
    };
  }

  factory Task.fromMap(Map<String, dynamic> map) {
    return Task(
      id: map['id'],
      title: map['title'],
      description: map['description'],
      isCompleted: map['isCompleted'] ?? false,
      createdAt: DateTime.parse(map['createdAt']),
    );
  }
}
                `
            },
            {
                step: 2,
                title: "الشاشة الرئيسية",
                code: `
class TasksScreen extends StatefulWidget {
  @override
  _TasksScreenState createState() => _TasksScreenState();
}

class _TasksScreenState extends State<TasksScreen> {
  List<Task> _tasks = [];
  String _filter = 'all';  // all, completed, pending

  void _addTask(String title) {
    setState(() {
      _tasks.add(Task(
        id: DateTime.now().toString(),
        title: title,
      ));
    });
  }

  void _toggleTask(String id) {
    setState(() {
      final task = _tasks.firstWhere((t) => t.id == id);
      task.isCompleted = !task.isCompleted;
    });
  }

  void _deleteTask(String id) {
    setState(() {
      _tasks.removeWhere((t) => t.id == id);
    });
  }

  List<Task> get _filteredTasks {
    switch (_filter) {
      case 'completed':
        return _tasks.where((t) => t.isCompleted).toList();
      case 'pending':
        return _tasks.where((t) => !t.isCompleted).toList();
      default:
        return _tasks;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('مهامي'),
        actions: [
          PopupMenuButton<String>(
            onSelected: (value) => setState(() => _filter = value),
            itemBuilder: (context) => [
              PopupMenuItem(value: 'all', child: Text('الكل')),
              PopupMenuItem(value: 'completed', child: Text('مكتملة')),
              PopupMenuItem(value: 'pending', child: Text('قيد التنفيذ')),
            ],
          ),
        ],
      ),
      body: _filteredTasks.isEmpty
          ? Center(child: Text('لا توجد مهام'))
          : ListView.builder(
              itemCount: _filteredTasks.length,
              itemBuilder: (context, index) {
                return TaskCard(
                  task: _filteredTasks[index],
                  onToggle: _toggleTask,
                  onDelete: _deleteTask,
                );
              },
            ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => _showAddDialog(),
        child: Icon(Icons.add),
      ),
    );
  }

  void _showAddDialog() {
    final controller = TextEditingController();
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text('مهمة جديدة'),
        content: TextField(
          controller: controller,
          decoration: InputDecoration(hintText: 'اكتب المهمة...'),
          autofocus: true,
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: Text('إلغاء'),
          ),
          ElevatedButton(
            onPressed: () {
              if (controller.text.isNotEmpty) {
                _addTask(controller.text);
                Navigator.pop(context);
              }
            },
            child: Text('إضافة'),
          ),
        ],
      ),
    );
  }
}
                `
            },
            {
                step: 3,
                title: "بطاقة المهمة",
                code: `
class TaskCard extends StatelessWidget {
  final Task task;
  final Function(String) onToggle;
  final Function(String) onDelete;

  const TaskCard({
    required this.task,
    required this.onToggle,
    required this.onDelete,
  });

  @override
  Widget build(BuildContext context) {
    return Dismissible(
      key: Key(task.id),
      background: Container(
        color: Colors.red,
        alignment: Alignment.centerRight,
        padding: EdgeInsets.only(right: 20),
        child: Icon(Icons.delete, color: Colors.white),
      ),
      direction: DismissDirection.endToStart,
      onDismissed: (_) => onDelete(task.id),
      confirmDismiss: (_) async {
        return await showDialog(
          context: context,
          builder: (context) => AlertDialog(
            title: Text('تأكيد الحذف'),
            content: Text('هل تريد حذف هذه المهمة؟'),
            actions: [
              TextButton(
                onPressed: () => Navigator.pop(context, false),
                child: Text('لا'),
              ),
              ElevatedButton(
                onPressed: () => Navigator.pop(context, true),
                style: ElevatedButton.styleFrom(backgroundColor: Colors.red),
                child: Text('حذف'),
              ),
            ],
          ),
        );
      },
      child: Card(
        margin: EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        child: ListTile(
          leading: Checkbox(
            value: task.isCompleted,
            onChanged: (_) => onToggle(task.id),
            activeColor: Colors.green,
          ),
          title: Text(
            task.title,
            style: TextStyle(
              decoration: task.isCompleted
                  ? TextDecoration.lineThrough
                  : null,
              color: task.isCompleted ? Colors.grey : null,
            ),
          ),
          subtitle: Text(
            _formatDate(task.createdAt),
            style: TextStyle(fontSize: 12),
          ),
        ),
      ),
    );
  }

  String _formatDate(DateTime date) {
    return '\${date.day}/\${date.month}/\${date.year}';
  }
}
                `
            }
        ],
        finalChallenge: {
            title: "تحديات إضافية",
            challenges: [
                "أضف إمكانية تعديل المهمة",
                "أضف أولويات للمهام (عالية، متوسطة، منخفضة)",
                "احفظ المهام في SharedPreferences",
                "أضف بحث في المهام",
                "أضف تنبيهات للمهام"
            ]
        }
    }
};

// ============ دوال مساعدة للعرض التفاعلي ============
const InteractiveHelpers = {
    // تلوين الكود (Syntax Highlighting بسيط)
    highlightDart: function (code) {
        const keywords = ['class', 'extends', 'return', 'void', 'final', 'const', 'var', 'if', 'else', 'for', 'while', 'switch', 'case', 'break', 'continue', 'true', 'false', 'null', 'this', 'super', 'new', 'async', 'await', 'override', 'required', 'static', 'late', 'get', 'set'];
        const types = ['Widget', 'BuildContext', 'State', 'StatelessWidget', 'StatefulWidget', 'String', 'int', 'double', 'bool', 'List', 'Map', 'Set', 'Future', 'Stream', 'void', 'dynamic', 'Object'];

        let highlighted = code;

        // تلوين الكلمات المفتاحية
        keywords.forEach(kw => {
            const regex = new RegExp(`\\b${kw}\\b`, 'g');
            highlighted = highlighted.replace(regex, `<span class="keyword">${kw}</span>`);
        });

        // تلوين الأنواع
        types.forEach(type => {
            const regex = new RegExp(`\\b${type}\\b`, 'g');
            highlighted = highlighted.replace(regex, `<span class="type">${type}</span>`);
        });

        // تلوين النصوص
        highlighted = highlighted.replace(/'([^']*)'/g, `<span class="string">'$1'</span>`);
        highlighted = highlighted.replace(/"([^"]*)"/g, `<span class="string">"$1"</span>`);

        // تلوين التعليقات
        highlighted = highlighted.replace(/\/\/(.*)/g, `<span class="comment">//$1</span>`);

        return highlighted;
    },

    // عرض نتيجة الكود (محاكاة)
    simulateOutput: function (code) {
        // تحليل بسيط للكود وإنتاج HTML يمثل النتيجة
        return '<div class="simulated-output">هنا ستظهر نتيجة الكود...</div>';
    },

    // التحقق من إجابة التمرين
    checkExercise: function (userCode, solution) {
        // إزالة المسافات والأسطر الفارغة للمقارنة
        const normalize = (str) => str.replace(/\s+/g, ' ').trim();
        return normalize(userCode) === normalize(solution);
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { interactiveLessons, InteractiveHelpers };
}
