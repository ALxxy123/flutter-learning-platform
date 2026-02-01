/* =====================================================
   Flutter Learning Platform - Widgets Visualizer
   محاكي Widget Tree التفاعلي
   ===================================================== */

const WidgetVisualizer = {
    // Widget definitions with info
    widgets: {
        MaterialApp: {
            name: 'MaterialApp',
            type: 'root',
            description: 'الـ Widget الجذري لتطبيقات Material Design',
            properties: ['theme', 'home', 'routes', 'debugShowCheckedModeBanner'],
            color: '#02569B'
        },
        Scaffold: {
            name: 'Scaffold',
            type: 'layout',
            description: 'يوفر الهيكل الأساسي لصفحة Material Design',
            properties: ['appBar', 'body', 'floatingActionButton', 'bottomNavigationBar'],
            color: '#0175C2'
        },
        AppBar: {
            name: 'AppBar',
            type: 'widget',
            description: 'شريط التطبيق العلوي',
            properties: ['title', 'actions', 'leading', 'backgroundColor'],
            color: '#13B9FD'
        },
        Column: {
            name: 'Column',
            type: 'layout',
            description: 'يرتب العناصر عمودياً',
            properties: ['mainAxisAlignment', 'crossAxisAlignment', 'children'],
            color: '#54C5F8'
        },
        Row: {
            name: 'Row',
            type: 'layout',
            description: 'يرتب العناصر أفقياً',
            properties: ['mainAxisAlignment', 'crossAxisAlignment', 'children'],
            color: '#54C5F8'
        },
        Stack: {
            name: 'Stack',
            type: 'layout',
            description: 'يكدس العناصر فوق بعض',
            properties: ['alignment', 'children'],
            color: '#54C5F8'
        },
        Container: {
            name: 'Container',
            type: 'widget',
            description: 'صندوق للتنسيق والتزيين',
            properties: ['width', 'height', 'color', 'decoration', 'padding', 'margin'],
            color: '#4CAF50'
        },
        Text: {
            name: 'Text',
            type: 'widget',
            description: 'عرض النصوص',
            properties: ['data', 'style', 'textAlign', 'maxLines'],
            color: '#FF9800'
        },
        Image: {
            name: 'Image',
            type: 'widget',
            description: 'عرض الصور',
            properties: ['src', 'width', 'height', 'fit'],
            color: '#E91E63'
        },
        Icon: {
            name: 'Icon',
            type: 'widget',
            description: 'عرض الأيقونات',
            properties: ['icon', 'size', 'color'],
            color: '#9C27B0'
        },
        ElevatedButton: {
            name: 'ElevatedButton',
            type: 'widget',
            description: 'زر مرتفع مع ظل',
            properties: ['onPressed', 'child', 'style'],
            color: '#3F51B5'
        },
        TextField: {
            name: 'TextField',
            type: 'widget',
            description: 'حقل إدخال نص',
            properties: ['controller', 'decoration', 'onChanged'],
            color: '#009688'
        },
        ListView: {
            name: 'ListView',
            type: 'layout',
            description: 'قائمة قابلة للتمرير',
            properties: ['children', 'itemBuilder', 'itemCount'],
            color: '#795548'
        },
        Card: {
            name: 'Card',
            type: 'widget',
            description: 'بطاقة Material Design',
            properties: ['child', 'elevation', 'shape'],
            color: '#607D8B'
        },
        Padding: {
            name: 'Padding',
            type: 'widget',
            description: 'يضيف مسافة داخلية',
            properties: ['padding', 'child'],
            color: '#8BC34A'
        },
        Center: {
            name: 'Center',
            type: 'layout',
            description: 'يوسط العنصر الابن',
            properties: ['child'],
            color: '#00BCD4'
        },
        Expanded: {
            name: 'Expanded',
            type: 'layout',
            description: 'يوسع العنصر ليملأ المساحة المتاحة',
            properties: ['flex', 'child'],
            color: '#CDDC39'
        },
        SizedBox: {
            name: 'SizedBox',
            type: 'widget',
            description: 'صندوق بحجم محدد',
            properties: ['width', 'height', 'child'],
            color: '#FFC107'
        }
    },

    // Sample trees for demos
    sampleTrees: {
        profile: {
            name: 'MaterialApp',
            children: [
                {
                    name: 'Scaffold',
                    children: [
                        { name: 'AppBar', children: [{ name: 'Text' }] },
                        {
                            name: 'Column',
                            children: [
                                { name: 'Container', children: [{ name: 'Image' }] },
                                { name: 'Text' },
                                { name: 'Text' },
                                { name: 'ElevatedButton', children: [{ name: 'Text' }] }
                            ]
                        }
                    ]
                }
            ]
        },
        login: {
            name: 'MaterialApp',
            children: [
                {
                    name: 'Scaffold',
                    children: [
                        {
                            name: 'Center',
                            children: [
                                {
                                    name: 'Column',
                                    children: [
                                        { name: 'Image' },
                                        { name: 'SizedBox' },
                                        { name: 'TextField' },
                                        { name: 'SizedBox' },
                                        { name: 'TextField' },
                                        { name: 'SizedBox' },
                                        { name: 'ElevatedButton', children: [{ name: 'Text' }] }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        todoList: {
            name: 'MaterialApp',
            children: [
                {
                    name: 'Scaffold',
                    children: [
                        { name: 'AppBar', children: [{ name: 'Text' }, { name: 'Icon' }] },
                        {
                            name: 'ListView',
                            children: [
                                { name: 'Card', children: [{ name: 'Row', children: [{ name: 'Icon' }, { name: 'Text' }] }] },
                                { name: 'Card', children: [{ name: 'Row', children: [{ name: 'Icon' }, { name: 'Text' }] }] },
                                { name: 'Card', children: [{ name: 'Row', children: [{ name: 'Icon' }, { name: 'Text' }] }] }
                            ]
                        }
                    ]
                }
            ]
        }
    },

    // Render tree to canvas
    renderTree(container, tree, level = 0) {
        const node = document.createElement('div');
        node.className = `widget-node level-${level}`;
        node.dataset.widget = tree.name;

        const widget = this.widgets[tree.name] || { color: '#666', name: tree.name };

        node.innerHTML = `
            <div class="node-content" style="border-left: 3px solid ${widget.color}">
                <span class="node-icon">${this.getWidgetIcon(tree.name)}</span>
                <span class="node-name">${tree.name}</span>
            </div>
        `;

        node.addEventListener('click', (e) => {
            e.stopPropagation();
            this.showWidgetInfo(tree.name);
            document.querySelectorAll('.widget-node.selected').forEach(n => n.classList.remove('selected'));
            node.classList.add('selected');
        });

        if (tree.children && tree.children.length > 0) {
            const childrenContainer = document.createElement('div');
            childrenContainer.className = 'node-children';
            tree.children.forEach(child => {
                this.renderTree(childrenContainer, child, level + 1);
            });
            node.appendChild(childrenContainer);
        }

        container.appendChild(node);
    },

    getWidgetIcon(name) {
        const icons = {
            MaterialApp: '📱', Scaffold: '🏗️', AppBar: '📌', Column: '⬇️',
            Row: '➡️', Stack: '📚', Container: '📦', Text: '📝',
            Image: '🖼️', Icon: '⭐', ElevatedButton: '🔘', TextField: '✏️',
            ListView: '📋', Card: '🃏', Padding: '↔️', Center: '🎯',
            Expanded: '↕️', SizedBox: '📐'
        };
        return icons[name] || '🔷';
    },

    showWidgetInfo(widgetName) {
        const widget = this.widgets[widgetName];
        const infoPanel = document.getElementById('widgetInfoContent');

        if (!widget) {
            infoPanel.innerHTML = '<p class="placeholder">معلومات غير متوفرة</p>';
            return;
        }

        infoPanel.innerHTML = `
            <div class="widget-info-card">
                <h4>${widget.name}</h4>
                <p class="widget-type">${widget.type}</p>
                <p class="widget-desc">${widget.description}</p>
                <div class="widget-props">
                    <h5>الخصائص:</h5>
                    <ul>
                        ${widget.properties.map(p => `<li>${p}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    },

    init(containerId, treeName = 'profile') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '';
        const tree = this.sampleTrees[treeName];
        if (tree) {
            this.renderTree(container, tree);
        }
    }
};

// Add styles for widget tree
const widgetStyles = document.createElement('style');
widgetStyles.textContent = `
    .widget-node {
        margin-right: 20px;
        margin-bottom: 8px;
    }
    
    .widget-node.level-0 {
        margin-right: 0;
    }
    
    .node-content {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 14px;
        background: var(--bg-primary);
        border-radius: var(--radius-md);
        cursor: pointer;
        transition: all var(--transition-fast);
    }
    
    .node-content:hover {
        background: var(--bg-tertiary);
        transform: translateX(-4px);
    }
    
    .widget-node.selected .node-content {
        background: rgba(84, 197, 248, 0.15);
        border-color: var(--flutter-cyan);
    }
    
    .node-icon {
        font-size: 1.2rem;
    }
    
    .node-name {
        font-family: var(--font-mono);
        font-size: 0.9rem;
        font-weight: 500;
    }
    
    .node-children {
        margin-top: 8px;
        padding-right: 20px;
        border-right: 2px dashed var(--border-color);
    }
    
    .widget-info-card h4 {
        font-size: 1.1rem;
        color: var(--flutter-blue);
        margin-bottom: 8px;
    }
    
    .widget-type {
        font-size: 0.8rem;
        color: var(--text-muted);
        text-transform: uppercase;
        margin-bottom: 12px;
    }
    
    .widget-desc {
        font-size: 0.9rem;
        color: var(--text-secondary);
        margin-bottom: 16px;
        line-height: 1.6;
    }
    
    .widget-props h5 {
        font-size: 0.85rem;
        color: var(--text-primary);
        margin-bottom: 8px;
    }
    
    .widget-props ul {
        list-style: none;
    }
    
    .widget-props li {
        font-family: var(--font-mono);
        font-size: 0.8rem;
        color: var(--flutter-cyan);
        padding: 4px 0;
    }
`;
document.head.appendChild(widgetStyles);
