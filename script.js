// --- 1. MOCK DATA ---
const ordersData = [
    { name: "Rohan Kapoor", status: "delivered" },
    { name: "Sneha Sharma", status: "pending" },
    { name: "Ayush Mehra", status: "delivered" },
    { name: "Ananya Iyer", status: "delivered" }
];

const customersData = [
    { name: "Alice Vibe", email: "alice@zenith.com", spent: "₹45,200", tier: "Gold" },
    { name: "Bob Matrix", email: "bob@neon.io", spent: "₹12,800", tier: "Silver" },
    { name: "Charlie Cyber", email: "charlie@vibe.in", spent: "₹98,000", tier: "Diamond" },
    { name: "Daisy Bloom", email: "daisy@flow.com", spent: "₹5,400", tier: "Bronze" },
    { name: "Ethan Hunt", email: "ethan@mission.com", spent: "₹67,000", tier: "Platinum" }
];

// --- 2. INITIALIZE TABLES ---
function populateTables() {
    // Overview Table
    const ordersBody = document.querySelector('#ordersTable tbody');
    ordersBody.innerHTML = ordersData.map(order => `
        <tr>
            <td>${order.name}</td>
            <td><span class="status ${order.status}">${order.status}</span></td>
        </tr>
    `).join('');

    // Customers Full Table
    const customerList = document.getElementById('customerList');
    customerList.innerHTML = customersData.map(c => `
        <tr>
            <td>${c.name}</td>
            <td>${c.email}</td>
            <td>${c.spent}</td>
            <td><span class="status delivered">${c.tier}</span></td>
        </tr>
    `).join('');
}

// --- 3. NAVIGATION LOGIC ---
const navItems = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const target = item.getAttribute('data-target');

        // Update Active Nav
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        // Switch Views
        views.forEach(view => {
            view.classList.remove('active');
            if (view.id === target) {
                view.classList.add('active');
            }
        });

        // Specific logic for Analytics view (re-draw charts)
        if (target === 'analytics') {
            initAnalyticsCharts();
        }
    });
});

// --- 4. CHARTS (Chart.js) ---

// Overview Chart
const ctxRevenue = document.getElementById('revenueChart').getContext('2d');
new Chart(ctxRevenue, {
    type: 'line',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Weekly Sales',
            data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
            borderColor: '#7c4dff',
            backgroundColor: 'rgba(124, 77, 255, 0.1)',
            fill: true,
            tension: 0.4,
            borderWidth: 3,
            pointRadius: 4,
            pointBackgroundColor: '#00f2ff'
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
        }
    }
});

// Analytics Charts (Initialize when tab clicked)
let trafficChartInstance, deviceChartInstance;

function initAnalyticsCharts() {
    if (trafficChartInstance) trafficChartInstance.destroy();
    if (deviceChartInstance) deviceChartInstance.destroy();

    const ctxTraffic = document.getElementById('trafficChart').getContext('2d');
    trafficChartInstance = new Chart(ctxTraffic, {
        type: 'bar',
        data: {
            labels: ['Direct', 'Social', 'Organic', 'Ads'],
            datasets: [{
                data: [450, 800, 320, 600],
                backgroundColor: ['#7c4dff', '#00f2ff', '#3d5afe', '#ff4081'],
                borderRadius: 8
            }]
        },
        options: { plugins: { legend: { display: false } } }
    });

    const ctxDevice = document.getElementById('deviceChart').getContext('2d');
    deviceChartInstance = new Chart(ctxDevice, {
        type: 'doughnut',
        data: {
            labels: ['Mobile', 'Desktop', 'Tablet'],
            datasets: [{
                data: [65, 30, 5],
                backgroundColor: ['#7c4dff', '#00f2ff', '#12161f'],
                borderWidth: 0
            }]
        },
        options: {
            plugins: {
                legend: { position: 'bottom', labels: { color: '#fff', padding: 20 } }
            }
        }
    });
}

// --- 5. SEARCH FILTERING ---
document.getElementById('customerSearch').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#customerList tr');

    rows.forEach(row => {
        const name = row.cells[0].innerText.toLowerCase();
        row.style.display = name.includes(term) ? "" : "none";
    });
});

// Boot the app
window.onload = () => {
    populateTables();
};