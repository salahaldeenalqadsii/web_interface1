/**
 * نظام الري الذكي - تطبيق JavaScript
 * Smart Irrigation System - JavaScript Application
 */

// ==================== المتغيرات العامة ====================
const API_BASE_URL = 'http://localhost:8080/api';
let currentPage = 'dashboard';
let charts = {};

// ==================== تهيئة التطبيق ====================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCharts();
    loadDashboardData();
    loadNodesData();
    loadSensorsData();
    loadIrrigationData();
    
    // تحديث البيانات كل 30 ثانية
    setInterval(refreshData, 30000);
});

// ==================== التنقل ====================
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;
            navigateToPage(page);
        });
    });
}

function navigateToPage(page) {
    // إخفاء جميع الصفحات
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    
    // إظهار الصفحة المطلوبة
    document.getElementById(`${page}-page`).classList.add('active');
    document.querySelector(`[data-page="${page}"]`).classList.add('active');
    
    // تحديث عنوان الصفحة
    const titles = {
        'dashboard': 'لوحة التحكم',
        'nodes': 'إدارة العقد',
        'sensors': 'المستشعرات',
        'irrigation': 'الري',
        'analytics': 'التحليلات',
        'settings': 'الإعدادات'
    };
    document.getElementById('page-title').textContent = titles[page];
    
    currentPage = page;
    
    // تحديث الرسوم البيانية عند الانتقال للتحليلات
    if (page === 'analytics') {
        updateAnalyticsCharts();
    }
}

// ==================== الرسوم البيانية ====================
function initCharts() {
    // رسم بياني لرطوبة التربة
    const moistureCtx = document.getElementById('moisture-chart').getContext('2d');
    charts.moisture = new Chart(moistureCtx, {
        type: 'line',
        data: {
            labels: generateTimeLabels(24),
            datasets: [{
                label: 'Node 1',
                data: generateRandomData(24, 30, 60),
                borderColor: '#2ecc71',
                backgroundColor: 'rgba(46, 204, 113, 0.1)',
                tension: 0.4
            }, {
                label: 'Node 2',
                data: generateRandomData(24, 25, 55),
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { color: '#ffffff' }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { color: '#a0a0a0' },
                    grid: { color: '#2d3748' }
                },
                x: {
                    ticks: { color: '#a0a0a0' },
                    grid: { color: '#2d3748' }
                }
            }
        }
    });

    // رسم بياني لاستهلاك المياه
    const waterCtx = document.getElementById('water-chart').getContext('2d');
    charts.water = new Chart(waterCtx, {
        type: 'bar',
        data: {
            labels: ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
            datasets: [{
                label: 'استهلاك المياه (لتر)',
                data: [120, 150, 110, 180, 140, 160, 125],
                backgroundColor: 'rgba(52, 152, 219, 0.7)',
                borderColor: '#3498db',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { color: '#ffffff' }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: '#a0a0a0' },
                    grid: { color: '#2d3748' }
                },
                x: {
                    ticks: { color: '#a0a0a0' },
                    grid: { color: '#2d3748' }
                }
            }
        }
    });
}

function updateAnalyticsCharts() {
    // رسم بياني شهري
    const monthlyCtx = document.getElementById('monthly-chart').getContext('2d');
    charts.monthly = new Chart(monthlyCtx, {
        type: 'line',
        data: {
            labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
            datasets: [{
                label: '2024',
                data: [3500, 3200, 2800, 4200, 5100, 4800],
                borderColor: '#2ecc71',
                tension: 0.4
            }, {
                label: '2023',
                data: [3800, 3500, 3100, 4500, 5400, 5200],
                borderColor: '#3498db',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: '#ffffff' } }
            },
            scales: {
                y: {
                    ticks: { color: '#a0a0a0' },
                    grid: { color: '#2d3748' }
                },
                x: {
                    ticks: { color: '#a0a0a0' },
                    grid: { color: '#2d3748' }
                }
            }
        }
    });

    // رسم بياني دائري لأنواع التربة
    const soilCtx = document.getElementById('soil-chart').getContext('2d');
    charts.soil = new Chart(soilCtx, {
        type: 'doughnut',
        data: {
            labels: ['طينية', 'رملية', 'صلصالية', 'غرينية'],
            datasets: [{
                data: [40, 25, 20, 15],
                backgroundColor: ['#2ecc71', '#f39c12', '#e74c3c', '#9b59b6']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#ffffff' }
                }
            }
        }
    });

    // رسم بياني لكفاءة العقد
    const efficiencyCtx = document.getElementById('efficiency-chart').getContext('2d');
    charts.efficiency = new Chart(efficiencyCtx, {
        type: 'radar',
        data: {
            labels: ['Node 1', 'Node 2', 'Node 3', 'Node 4', 'Node 5'],
            datasets: [{
                label: 'الكفاءة (%)',
                data: [95, 88, 92, 78, 85],
                borderColor: '#2ecc71',
                backgroundColor: 'rgba(46, 204, 113, 0.2)'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: '#ffffff' } }
            },
            scales: {
                r: {
                    ticks: { color: '#a0a0a0', backdropColor: 'transparent' },
                    grid: { color: '#2d3748' },
                    pointLabels: { color: '#ffffff' }
                }
            }
        }
    });
}

// ==================== تحميل البيانات ====================
async function loadDashboardData() {
    // في الإصدار الحقيقي، هذه البيانات ستأتي من API
    const data = {
        activeNodes: 5,
        waterUsage: 125.5,
        avgMoisture: 45.2,
        alertsCount: 3
    };
    
    document.getElementById('active-nodes').textContent = data.activeNodes;
    document.getElementById('water-usage').innerHTML = `${data.waterUsage} <small>لتر</small>`;
    document.getElementById('avg-moisture').textContent = data.avgMoisture + '%';
    document.getElementById('alerts-count').textContent = data.alertsCount;
    
    // تحديث حالة العقد
    updateNodesStatus();
}

function updateNodesStatus() {
    const nodesContainer = document.getElementById('nodes-status');
    const nodes = [
        { id: 1, status: 'online', mac: 'AA:BB:CC:DD:EE:01', sensors: ['رطوبة', 'حرارة', 'pH'] },
        { id: 2, status: 'online', mac: 'AA:BB:CC:DD:EE:02', sensors: ['رطوبة', 'حرارة'] },
        { id: 3, status: 'online', mac: 'AA:BB:CC:DD:EE:03', sensors: ['رطوبة', 'حرارة', 'pH', 'EC'] },
        { id: 4, status: 'offline', mac: 'AA:BB:CC:DD:EE:04', sensors: ['رطوبة'] },
        { id: 5, status: 'online', mac: 'AA:BB:CC:DD:EE:05', sensors: ['رطوبة', 'حرارة'] }
    ];
    
    nodesContainer.innerHTML = nodes.map(node => `
        <div class="node-card ${node.status}">
            <div class="node-header">
                <span class="node-id">Node ${node.id}</span>
                <span class="node-status ${node.status}">${node.status === 'online' ? 'متصل' : 'غير متصل'}</span>
            </div>
            <div class="node-info">MAC: ${node.mac}</div>
            <div class="node-sensors">
                ${node.sensors.map(s => `<span class="sensor-tag">${s}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

async function loadNodesData() {
    const nodes = [
        { id: 1, mac: 'AA:BB:CC:DD:EE:01', location: '24.7136, 46.6753', status: 'active', lastSeen: 'منذ 2 دقيقة' },
        { id: 2, mac: 'AA:BB:CC:DD:EE:02', location: '24.7140, 46.6758', status: 'active', lastSeen: 'منذ 5 دقائق' },
        { id: 3, mac: 'AA:BB:CC:DD:EE:03', location: '24.7145, 46.6762', status: 'active', lastSeen: 'منذ دقيقة' },
        { id: 4, mac: 'AA:BB:CC:DD:EE:04', location: '24.7150, 46.6767', status: 'inactive', lastSeen: 'منذ 2 يوم' },
        { id: 5, mac: 'AA:BB:CC:DD:EE:05', location: '24.7155, 46.6772', status: 'active', lastSeen: 'منذ 3 دقائق' }
    ];
    
    const tbody = document.querySelector('#nodes-table tbody');
    tbody.innerHTML = nodes.map(node => `
        <tr>
            <td>${node.id}</td>
            <td>${node.mac}</td>
            <td>${node.location}</td>
            <td><span class="status-badge ${node.status}">${node.status === 'active' ? 'نشط' : 'غير نشط'}</span></td>
            <td>${node.lastSeen}</td>
            <td>
                <button class="btn btn-icon" onclick="viewNode(${node.id})">👁️</button>
                <button class="btn btn-icon" onclick="editNode(${node.id})">✏️</button>
                <button class="btn btn-icon" onclick="deleteNode(${node.id})">🗑️</button>
            </td>
        </tr>
    `).join('');
}

async function loadSensorsData() {
    const sensors = [
        { name: 'رطوبة التربة', value: 45.5, unit: '%', icon: '💧' },
        { name: 'درجة الحرارة', value: 28.3, unit: '°C', icon: '🌡️' },
        { name: 'الرطوبة الجوية', value: 62.0, unit: '%', icon: '☁️' },
        { name: 'pH التربة', value: 6.8, unit: 'pH', icon: '⚗️' },
        { name: 'EC التربة', value: 3.2, unit: 'dS/m', icon: '⚡' },
        { name: 'شدة الضوء', value: 45000, unit: 'lux', icon: '☀️' }
    ];
    
    const container = document.getElementById('sensors-grid');
    container.innerHTML = sensors.map(sensor => `
        <div class="sensor-card">
            <div class="sensor-icon">${sensor.icon}</div>
            <div class="sensor-name">${sensor.name}</div>
            <div class="sensor-value">${sensor.value} <span class="sensor-unit">${sensor.unit}</span></div>
        </div>
    `).join('');
}

async function loadIrrigationData() {
    const history = [
        { node: 'Node 1', type: 'تلقائي', amount: 8.5, duration: 15, time: '2024-01-15 08:30', status: 'completed' },
        { node: 'Node 2', type: 'تلقائي', amount: 12.3, duration: 20, time: '2024-01-15 09:15', status: 'completed' },
        { node: 'Node 3', type: 'يدوي', amount: 6.0, duration: 10, time: '2024-01-15 10:00', status: 'completed' },
        { node: 'Node 1', type: 'تلقائي', amount: 9.2, duration: 15, time: '2024-01-15 14:30', status: 'pending' },
        { node: 'Node 5', type: 'تلقائي', amount: 11.5, duration: 18, time: '2024-01-15 15:00', status: 'executing' }
    ];
    
    const tbody = document.querySelector('#irrigation-history tbody');
    tbody.innerHTML = history.map(item => `
        <tr>
            <td>${item.node}</td>
            <td>${item.type}</td>
            <td>${item.amount} لتر</td>
            <td>${item.duration} دقيقة</td>
            <td>${item.time}</td>
            <td><span class="status-badge ${item.status}">${getStatusText(item.status)}</span></td>
        </tr>
    `).join('');
    
    // تحديث قائمة العقد في نموذج الري
    const nodeSelect = document.getElementById('irrigation-node');
    nodeSelect.innerHTML = '<option value="">اختر العقدة</option>' +
        [1, 2, 3, 5].map(id => `<option value="${id}">Node ${id}</option>`).join('');
}

function getStatusText(status) {
    const statusMap = {
        'pending': 'معلق',
        'executing': 'قيد التنفيذ',
        'completed': 'مكتمل',
        'failed': 'فاشل'
    };
    return statusMap[status] || status;
}

// ==================== وظائف مساعدة ====================
function generateTimeLabels(count) {
    const labels = [];
    for (let i = count - 1; i >= 0; i--) {
        const hour = new Date();
        hour.setHours(hour.getHours() - i);
        labels.push(hour.getHours() + ':00');
    }
    return labels;
}

function generateRandomData(count, min, max) {
    return Array.from({ length: count }, () => 
        Math.floor(Math.random() * (max - min + 1)) + min
    );
}

function refreshData() {
    console.log('Refreshing data...');
    loadDashboardData();
    loadSensorsData();
    
    // تحديث الرسوم البيانية
    if (charts.moisture) {
        charts.moisture.data.datasets[0].data = generateRandomData(24, 30, 60);
        charts.moisture.data.datasets[1].data = generateRandomData(24, 25, 55);
        charts.moisture.update();
    }
}

// ==================== أحداث الأزرار ====================
document.getElementById('refresh-btn')?.addEventListener('click', refreshData);

document.getElementById('save-settings')?.addEventListener('click', () => {
    alert('تم حفظ الإعدادات بنجاح!');
});

document.getElementById('start-irrigation')?.addEventListener('click', () => {
    const node = document.getElementById('irrigation-node').value;
    const amount = document.getElementById('irrigation-amount').value;
    
    if (!node || !amount) {
        alert('الرجاء اختيار العقدة وكمية المياه');
        return;
    }
    
    alert(`تم بدء الري للعقدة ${node} بكمية ${amount} لتر`);
});

// ==================== وظائف العقد ====================
function viewNode(id) {
    alert(`عرض تفاصيل العقدة ${id}`);
}

function editNode(id) {
    alert(`تعديل العقدة ${id}`);
}

function deleteNode(id) {
    if (confirm(`هل أنت متأكد من حذف العقدة ${id}؟`)) {
        alert(`تم حذف العقدة ${id}`);
    }
}

// ==================== WebSocket Connection ====================
let ws = null;

function initWebSocket() {
    ws = new WebSocket('ws://localhost:8080/ws');
    
    ws.onopen = () => {
        console.log('WebSocket connected');
    };
    
    ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        handleRealtimeData(data);
    };
    
    ws.onclose = () => {
        console.log('WebSocket disconnected, retrying...');
        setTimeout(initWebSocket, 5000);
    };
}

function handleRealtimeData(data) {
    // معالجة البيانات الواردة في الوقت الحقيقي
    console.log('Realtime data:', data);
}

// initWebSocket(); // تفعيل عند الاتصال بالخادم الحقيقي
