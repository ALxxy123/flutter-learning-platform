/* =====================================================
   Flutter Learning Platform - Main App
   التطبيق الرئيسي والمنطق الأساسي
   ===================================================== */

const App = {
    // State
    state: {
        currentDay: null,
        progress: {},
        xp: 0,
        streak: 0,
        lastVisit: null,
        completedTopics: [],
        theme: 'light'
    },

    // Initialize app
    init() {
        this.loadState();
        this.checkStreak();
        this.renderDaysList();
        this.setupEventListeners();
        this.updateUI();
        this.hidePreloader();
    },

    // Load state from localStorage
    loadState() {
        const saved = localStorage.getItem('flutterLearning');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                this.state = { ...this.state, ...parsed };
            } catch (e) {
                console.error('Error loading state:', e);
            }
        }

        // Apply theme
        if (this.state.theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    },

    // Save state to localStorage
    saveState() {
        localStorage.setItem('flutterLearning', JSON.stringify(this.state));
    },

    // Check and update streak
    checkStreak() {
        const today = new Date().toDateString();
        const lastVisit = this.state.lastVisit;

        if (lastVisit) {
            const last = new Date(lastVisit);
            const diff = Math.floor((new Date() - last) / (1000 * 60 * 60 * 24));

            if (diff === 1) {
                this.state.streak++;
            } else if (diff > 1) {
                this.state.streak = 1;
            }
        } else {
            this.state.streak = 1;
        }

        this.state.lastVisit = today;
        this.saveState();
    },

    // Render days list in sidebar
    renderDaysList() {
        const list = document.getElementById('daysList');
        if (!list || !lessonsData) return;

        list.innerHTML = lessonsData.days.map(day => {
            const isCompleted = this.isDayCompleted(day.id);
            const isActive = this.state.currentDay === day.id;

            return `
                <li class="day-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}" 
                    data-day="${day.id}" onclick="App.selectDay(${day.id})">
                    <span class="day-number">${isCompleted ? '✓' : day.id}</span>
                    <div class="day-info">
                        <span class="day-title">اليوم ${day.id}</span>
                        <span class="day-description">${day.title}</span>
                    </div>
                    <span class="day-status">${day.icon}</span>
                </li>
            `;
        }).join('');
    },

    // Select a day
    selectDay(dayId) {
        this.state.currentDay = dayId;
        this.saveState();
        this.renderDaysList();
        this.renderDayContent(dayId);

        // Update breadcrumb
        const day = lessonsData.days.find(d => d.id === dayId);
        document.getElementById('breadcrumb').innerHTML = `
            <span class="breadcrumb-item" onclick="App.showWelcome()">الرئيسية</span>
            <span class="breadcrumb-item">اليوم ${dayId}: ${day.title}</span>
        `;

        // Close mobile sidebar
        document.getElementById('sidebar')?.classList.remove('open');
    },

    // Render day content
    renderDayContent(dayId) {
        const day = lessonsData.days.find(d => d.id === dayId);
        if (!day) return;

        const content = document.getElementById('dayContent');
        const welcome = document.getElementById('welcomeScreen');

        welcome.classList.add('hidden');
        content.classList.remove('hidden');

        // Build sessions HTML
        let sessionsHTML = '';

        if (day.sessions.morning) {
            sessionsHTML += this.buildSessionCard(day.sessions.morning, 'morning', day.id);
        }
        if (day.sessions.evening) {
            sessionsHTML += this.buildSessionCard(day.sessions.evening, 'evening', day.id);
        }
        if (day.sessions.fullDay) {
            sessionsHTML += this.buildProjectSession(day.sessions.fullDay, day.id);
        }

        content.innerHTML = `
            <div class="day-header">
                <div class="day-header-content">
                    <div class="day-badge">
                        <span>اليوم</span>
                        <span class="day-num">${day.id}</span>
                    </div>
                    <h1 class="day-main-title">${day.title}</h1>
                    <div class="day-concept">
                        <span class="day-concept-icon">${day.icon}</span>
                        <span>المفهوم المحوري: ${day.concept}</span>
                    </div>
                    <div class="day-meta">
                        <div class="meta-item">
                            <span>📚</span>
                            <span>${day.description}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="sessions-grid">
                ${sessionsHTML}
            </div>
            
            ${day.quiz ? `
                <div class="exercise-card">
                    <div class="exercise-header">
                        <div class="exercise-icon">❓</div>
                        <div class="exercise-meta">
                            <h3>${day.quiz.title}</h3>
                            <span>${day.quiz.questions.length} أسئلة</span>
                        </div>
                    </div>
                    <div class="exercise-body">
                        <p class="exercise-description">
                            اختبر معلوماتك في مفاهيم اليوم
                        </p>
                    </div>
                    <div class="exercise-footer">
                        <span class="exercise-xp">⭐ +100 XP</span>
                        <button class="btn btn-primary" onclick="QuizSystem.start(${day.id})">
                            ابدأ الاختبار
                        </button>
                    </div>
                </div>
            ` : ''}
            
            ${day.successCriteria ? this.buildSuccessCriteria(day.successCriteria) : ''}
        `;
    },

    // Build session card HTML
    buildSessionCard(session, type, dayId) {
        const icon = type === 'morning' ? '☀️' : '🌙';
        const topics = session.topics || [];

        return `
            <div class="session-card">
                <div class="session-header">
                    <div class="session-type">
                        <div class="session-icon ${type}">${icon}</div>
                        <div class="session-info">
                            <h3>${session.title}</h3>
                            <span>${type === 'morning' ? 'صباحية' : 'مسائية'}</span>
                        </div>
                    </div>
                    <div class="session-duration">
                        <span>⏱️</span>
                        <span>${session.duration}</span>
                    </div>
                </div>
                <div class="session-body">
                    <ul class="session-topics">
                        ${topics.map((topic, i) => `
                            <li class="topic-item">
                                <div class="topic-check ${this.isTopicCompleted(dayId, type, i) ? 'completed' : ''}"
                                     onclick="App.toggleTopic(${dayId}, '${type}', ${i})"></div>
                                <div class="topic-content" onclick="App.showInteractiveLesson(${dayId}, ${i})">
                                    <h4>${topic.title}</h4>
                                    <p>${topic.description}</p>
                                </div>
                            </li>
                        `).join('')}
                    </ul>
                    
                    <!-- زر الدروس التفاعلية -->
                    <button class="btn btn-primary interactive-btn" onclick="App.showDayLessons(${dayId})" style="width: 100%; margin-top: 16px;">
                        <span>📖</span>
                        <span>عرض الدروس التفاعلية مع الأكواد</span>
                    </button>
                    
                    ${session.exercise ? `
                        <div class="tip-box">
                            <span class="tip-icon">💡</span>
                            <div class="tip-content">
                                <h4>تمرين: ${session.exercise.title}</h4>
                                <p>${session.exercise.description}</p>
                            </div>
                        </div>
                    ` : ''}
                    
                    ${session.project ? `
                        <div class="tip-box" style="background: var(--success-light); border-color: var(--success);">
                            <span class="tip-icon">🚀</span>
                            <div class="tip-content">
                                <h4>مشروع: ${session.project.title}</h4>
                                <p>${session.project.description}</p>
                            </div>
                        </div>
                    ` : ''}
                    
                    ${session.challenge ? `
                        <div class="challenge-card">
                            <div class="challenge-header">
                                <span class="challenge-icon">🏆</span>
                                <h3>${session.challenge.title}</h3>
                            </div>
                            <p class="challenge-description">${session.challenge.description}</p>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    },

    // عرض الدروس التفاعلية لليوم
    showDayLessons(dayId) {
        const dayKey = `day${dayId}`;
        const dayData = typeof interactiveLessons !== 'undefined' ? interactiveLessons[dayKey] : null;

        if (!dayData) {
            this.showAchievement('قريباً!', 'الدروس التفاعلية قيد الإعداد');
            return;
        }

        // إنشاء Modal للدروس التفاعلية
        let modal = document.getElementById('interactiveLessonModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'interactiveLessonModal';
            modal.className = 'modal';
            document.body.appendChild(modal);
        }

        modal.innerHTML = `
            <div class="modal-overlay" onclick="App.closeInteractiveModal()"></div>
            <div class="modal-content interactive-modal">
                <button class="modal-close" onclick="App.closeInteractiveModal()">&times;</button>
                <div class="interactive-header">
                    <h2>📖 ${dayData.title}</h2>
                    <p>${dayData.intro}</p>
                </div>
                <div class="interactive-body">
                    ${dayData.lessons ? dayData.lessons.map(lesson => this.buildLessonCard(lesson)).join('') : ''}
                    ${dayData.projectSteps ? dayData.projectSteps.map(step => this.buildProjectStep(step)).join('') : ''}
                </div>
            </div>
        `;

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    },

    // بناء بطاقة الدرس
    buildLessonCard(lesson) {
        const codeHighlighted = lesson.code ? this.highlightCode(lesson.code) : '';

        return `
            <div class="lesson-card">
                <div class="lesson-header">
                    <span class="lesson-id">${lesson.id}</span>
                    <h3>${lesson.title}</h3>
                </div>
                <div class="lesson-explanation">
                    <p>${lesson.explanation.replace(/\n/g, '<br>')}</p>
                </div>
                ${lesson.code ? `
                    <div class="code-block">
                        <div class="code-header">
                            <span class="code-lang">Dart</span>
                            <button class="copy-btn" onclick="App.copyCode(this)">📋 نسخ</button>
                        </div>
                        <pre class="code-content"><code>${codeHighlighted}</code></pre>
                    </div>
                ` : ''}
                ${lesson.codeExplanation ? `
                    <div class="code-explanations">
                        <h4>📝 شرح الكود:</h4>
                        ${lesson.codeExplanation.map(exp => `
                            <div class="code-exp-item">
                                <code class="exp-line">${this.escapeHtml(exp.line)}</code>
                                <p class="exp-text">${exp.explanation}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                ${lesson.exercise ? `
                    <div class="exercise-block">
                        <div class="exercise-title">
                            <span>🎯</span>
                            <h4>${lesson.exercise.title}</h4>
                        </div>
                        <p class="exercise-instruction">${lesson.exercise.instruction}</p>
                        ${lesson.exercise.hints ? `
                            <div class="exercise-hints">
                                <strong>💡 تلميحات:</strong>
                                <ul>
                                    ${lesson.exercise.hints.map(h => `<li>${h}</li>`).join('')}
                                </ul>
                            </div>
                        ` : ''}
                        <details class="solution-toggle">
                            <summary>👀 عرض الحل</summary>
                            <pre class="code-content solution-code"><code>${this.highlightCode(lesson.exercise.solution || '')}</code></pre>
                        </details>
                    </div>
                ` : ''}
                ${lesson.challenge ? `
                    <div class="challenge-block">
                        <div class="challenge-title">
                            <span>🏆</span>
                            <h4>${lesson.challenge.title}</h4>
                        </div>
                        <p>${lesson.challenge.description}</p>
                        <p class="challenge-hint"><strong>💡 تلميح:</strong> ${lesson.challenge.hint}</p>
                    </div>
                ` : ''}
            </div>
        `;
    },

    // بناء خطوة المشروع
    buildProjectStep(step) {
        return `
            <div class="project-step">
                <div class="step-header">
                    <span class="step-number">${step.step}</span>
                    <h3>${step.title}</h3>
                </div>
                ${step.code ? `
                    <div class="code-block">
                        <div class="code-header">
                            <span class="code-lang">Dart</span>
                            <button class="copy-btn" onclick="App.copyCode(this)">📋 نسخ</button>
                        </div>
                        <pre class="code-content"><code>${this.highlightCode(step.code)}</code></pre>
                    </div>
                ` : ''}
            </div>
        `;
    },

    // تلوين الكود
    highlightCode(code) {
        if (!code) return '';

        let highlighted = this.escapeHtml(code);

        // الكلمات المفتاحية
        const keywords = ['class', 'extends', 'return', 'void', 'final', 'const', 'var', 'if', 'else', 'for', 'while', 'switch', 'case', 'break', 'true', 'false', 'null', 'this', 'super', 'new', 'async', 'await', 'override', 'required', 'static', 'late', 'get', 'set', 'import', 'package'];
        const types = ['Widget', 'BuildContext', 'State', 'StatelessWidget', 'StatefulWidget', 'String', 'int', 'double', 'bool', 'List', 'Map', 'Future', 'EdgeInsets', 'Color', 'Colors', 'Icon', 'Icons', 'Text', 'Container', 'Column', 'Row', 'Stack', 'Center', 'Padding', 'SizedBox', 'Card', 'Scaffold', 'AppBar', 'MaterialApp', 'ElevatedButton', 'TextButton', 'IconButton', 'TextField', 'TextFormField', 'Form', 'ListView', 'GridView', 'Navigator', 'BoxDecoration', 'BorderRadius', 'MainAxisAlignment', 'CrossAxisAlignment', 'Expanded', 'Flexible', 'Positioned', 'AlertDialog', 'SnackBar', 'FloatingActionButton', 'Checkbox', 'ListTile', 'Dismissible', 'Key', 'GlobalKey', 'FormState', 'TextEditingController', 'DateTime'];

        keywords.forEach(kw => {
            const regex = new RegExp(`\\b${kw}\\b`, 'g');
            highlighted = highlighted.replace(regex, `<span class="kw">${kw}</span>`);
        });

        types.forEach(type => {
            const regex = new RegExp(`\\b${type}\\b`, 'g');
            highlighted = highlighted.replace(regex, `<span class="type">${type}</span>`);
        });

        // النصوص
        highlighted = highlighted.replace(/'([^']*)'/g, `<span class="str">'$1'</span>`);
        highlighted = highlighted.replace(/"([^"]*)"/g, `<span class="str">"$1"</span>`);

        // التعليقات
        highlighted = highlighted.replace(/\/\/(.*)/g, `<span class="cmt">//$1</span>`);

        // الأرقام
        highlighted = highlighted.replace(/\b(\d+)\b/g, `<span class="num">$1</span>`);

        return highlighted;
    },

    // Escape HTML
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    // نسخ الكود
    copyCode(btn) {
        const codeBlock = btn.closest('.code-block').querySelector('code');
        const text = codeBlock.textContent;
        navigator.clipboard.writeText(text).then(() => {
            btn.textContent = '✅ تم النسخ';
            setTimeout(() => btn.textContent = '📋 نسخ', 2000);
        });
    },

    // إغلاق Modal
    closeInteractiveModal() {
        const modal = document.getElementById('interactiveLessonModal');
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    },

    // عرض درس تفاعلي محدد
    showInteractiveLesson(dayId, lessonIndex) {
        this.showDayLessons(dayId);
    },

    // Build project session (Day 7)
    buildProjectSession(session, dayId) {
        return `
            <div class="session-card" style="grid-column: 1 / -1;">
                <div class="session-header">
                    <div class="session-type">
                        <div class="session-icon" style="background: linear-gradient(135deg, #FEF3C7 0%, #F59E0B 100%);">🏆</div>
                        <div class="session-info">
                            <h3>${session.title}</h3>
                            <span>المشروع النهائي</span>
                        </div>
                    </div>
                    <div class="session-duration">
                        <span>⏱️</span>
                        <span>${session.duration}</span>
                    </div>
                </div>
                <div class="session-body">
                    <div class="concept-card" style="background: var(--gradient-hero); color: white; border: none;">
                        <div class="concept-header">
                            <div class="concept-icon" style="background: rgba(255,255,255,0.2);">📱</div>
                            <h3 style="color: white;">تطبيق قائمة المهام</h3>
                        </div>
                        <div class="concept-body" style="color: rgba(255,255,255,0.9);">
                            <p>بناء تطبيق متكامل يجمع كل ما تعلمته خلال الأسبوع</p>
                        </div>
                    </div>
                    
                    <h4 style="margin: 24px 0 16px; color: var(--text-primary);">المتطلبات:</h4>
                    <ul class="session-topics">
                        ${session.requirements.map((req, i) => `
                            <li class="topic-item">
                                <div class="topic-check ${this.isTopicCompleted(dayId, 'project', i) ? 'completed' : ''}"
                                     onclick="App.toggleTopic(${dayId}, 'project', ${i})"></div>
                                <div class="topic-content">
                                    <h4>${req.title}</h4>
                                    <p>${req.description}</p>
                                </div>
                            </li>
                        `).join('')}
                    </ul>
                    
                    <div class="tip-box" style="margin-top: 24px;">
                        <span class="tip-icon">⚠️</span>
                        <div class="tip-content">
                            <h4>ملاحظة مهمة</h4>
                            <p>${session.note}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // Build success criteria table
    buildSuccessCriteria(criteria) {
        return `
            <div class="concept-card" style="margin-top: 32px;">
                <div class="concept-header">
                    <div class="concept-icon">🎯</div>
                    <h3>معايير النجاح للأسبوع</h3>
                </div>
                <div class="concept-body">
                    <table class="comparison-table">
                        <thead>
                            <tr>
                                <th>المعيار</th>
                                <th>المؤشر</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${criteria.map(c => `
                                <tr>
                                    <td><strong>${c.criteria}</strong></td>
                                    <td>${c.indicator}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    // Topic completion
    isTopicCompleted(dayId, session, index) {
        const key = `${dayId}-${session}-${index}`;
        return this.state.completedTopics.includes(key);
    },

    toggleTopic(dayId, session, index) {
        const key = `${dayId}-${session}-${index}`;
        const idx = this.state.completedTopics.indexOf(key);

        if (idx > -1) {
            this.state.completedTopics.splice(idx, 1);
        } else {
            this.state.completedTopics.push(key);
            this.addXP(25);
            this.showAchievement('موضوع مكتمل!', '+25 XP');
        }

        this.saveState();
        this.updateUI();
        this.renderDayContent(dayId);
    },

    // Check if day is completed
    isDayCompleted(dayId) {
        const day = lessonsData.days.find(d => d.id === dayId);
        if (!day) return false;

        let totalTopics = 0;
        let completedTopics = 0;

        ['morning', 'evening', 'fullDay'].forEach(session => {
            if (day.sessions[session]) {
                const topics = day.sessions[session].topics || day.sessions[session].requirements || [];
                topics.forEach((_, i) => {
                    totalTopics++;
                    if (this.isTopicCompleted(dayId, session === 'fullDay' ? 'project' : session, i)) {
                        completedTopics++;
                    }
                });
            }
        });

        return totalTopics > 0 && completedTopics >= totalTopics * 0.8;
    },

    // Show welcome screen
    showWelcome() {
        this.state.currentDay = null;
        document.getElementById('welcomeScreen').classList.remove('hidden');
        document.getElementById('dayContent').classList.add('hidden');
        document.getElementById('breadcrumb').innerHTML = '<span class="breadcrumb-item">الرئيسية</span>';
        this.renderDaysList();
    },

    // Add XP
    addXP(amount) {
        this.state.xp += amount;
        this.saveState();
        this.updateUI();
    },

    // Update UI elements
    updateUI() {
        // Update XP
        document.getElementById('xpValue').textContent = this.state.xp;

        // Update streak
        document.getElementById('streakValue').textContent = this.state.streak;

        // Update progress circle
        const completed = lessonsData.days.filter(d => this.isDayCompleted(d.id)).length;
        const total = lessonsData.days.length;
        const percentage = Math.round((completed / total) * 100);

        document.getElementById('progressText').textContent = `${percentage}%`;

        const circle = document.getElementById('progressCircle');
        if (circle) {
            const circumference = 2 * Math.PI * 45;
            const offset = circumference - (percentage / 100) * circumference;
            circle.style.strokeDashoffset = offset;
        }
    },

    // Show achievement toast
    showAchievement(title, desc) {
        const toast = document.getElementById('achievementToast');
        if (!toast) return;

        document.getElementById('achievementTitle').textContent = title;
        document.getElementById('achievementDesc').textContent = desc;

        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 3500);
    },

    // Setup event listeners
    setupEventListeners() {
        // Start journey button
        document.getElementById('startJourney')?.addEventListener('click', () => {
            this.selectDay(1);
        });

        // Sidebar toggle
        document.getElementById('sidebarToggle')?.addEventListener('click', () => {
            document.getElementById('sidebar')?.classList.toggle('collapsed');
        });

        // Mobile menu
        document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
            document.getElementById('sidebar')?.classList.toggle('open');
        });

        // Theme toggle
        document.getElementById('themeToggle')?.addEventListener('click', () => {
            this.state.theme = this.state.theme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', this.state.theme);
            this.saveState();
        });

        // Modal overlays
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', () => {
                overlay.closest('.modal')?.classList.add('hidden');
            });
        });

        // Widget Tree Modal
        document.getElementById('closeWidgetTree')?.addEventListener('click', () => {
            document.getElementById('widgetTreeModal')?.classList.add('hidden');
        });

        // Code Playground
        document.getElementById('closePlayground')?.addEventListener('click', () => {
            document.getElementById('codePlayground')?.classList.add('hidden');
        });
    },

    // Hide preloader
    hidePreloader() {
        setTimeout(() => {
            document.getElementById('preloader')?.classList.add('hidden');
            document.getElementById('app')?.classList.remove('hidden');
        }, 1500);
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
