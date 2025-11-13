// StockTracker Pro - Main JavaScript File

// Initialize Supabase
const supabaseUrl = 'https://nnocoriyfyvwdofbjspj.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ub2Nvcml5Znl2d2RvZmJqc3BqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5Nzk1MzksImV4cCI6MjA3ODU1NTUzOX0.3Kj5lNQLW0fFPIagw9NeJyQ3GCJekZQCDoWLYMnxd7M'
const supabase = supabase.createClient(supabaseUrl, supabaseKey)

// Global state management
const AppState = {
    currentUser: null,
    inventory: [],
    categories: ['Electronics', 'Food & Beverage', 'Health & Beauty', 'Office Supplies', 'Tools & Hardware', 'Clothing', 'Other'],
    alerts: [],
    users: [],
    isAdmin: false
};

// Sample inventory data
const sampleInventory = [
    { id: 1, name: 'Acetaminophen 500mg', category: 'Health & Beauty', quantity: 45, minStock: 20, expiryDate: '2025-12-31', status: 'good' },
    { id: 2, name: 'Organic Coffee Beans', category: 'Food & Beverage', quantity: 8, minStock: 15, expiryDate: '2024-11-30', status: 'low' },
    { id: 3, name: 'Laptop Chargers', category: 'Electronics', quantity: 12, minStock: 10, expiryDate: null, status: 'good' },
    { id: 4, name: 'Printer Paper A4', category: 'Office Supplies', quantity: 3, minStock: 20, expiryDate: null, status: 'critical' },
    { id: 5, name: 'Hand Sanitizer', category: 'Health & Beauty', quantity: 28, minStock: 15, expiryDate: '2024-10-15', status: 'expiring' },
    { id: 6, name: 'Screwdriver Set', category: 'Tools & Hardware', quantity: 18, minStock: 8, expiryDate: null, status: 'good' },
    { id: 7, name: 'Whole Wheat Bread', category: 'Food & Beverage', quantity: 12, minStock: 10, expiryDate: '2024-11-10', status: 'good' },
    { id: 8, name: 'Vitamin D Supplements', category: 'Health & Beauty', quantity: 6, minStock: 12, expiryDate: '2025-08-30', status: 'low' }
];

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    const currentPage = getCurrentPage();
    
    // Initialize common elements
    initializeMobileMenu();
    initializeAnimations();
    
    // Page-specific initialization
    switch(currentPage) {
        case 'index':
            initializeLandingPage();
            break;
        case 'dashboard':
            initializeDashboard();
            break;
        case 'admin':
            initializeAdminDashboard();
            break;
        case 'login':
            initializeAuthPage();
            break;
    }
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('dashboard.html')) return 'dashboard';
    if (path.includes('admin.html')) return 'admin';
    if (path.includes('login.html')) return 'login';
    return 'index';
}

// Mobile menu functionality
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Animation initialization
function initializeAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.card-hover').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Landing page specific functionality
function initializeLandingPage() {
    // Initialize p5.js background animation
    initializeP5Background();
    
    // Initialize testimonial slider
    initializeTestimonialSlider();
    
    // Demo button functionality
    const demoBtn = document.getElementById('demo-btn');
    if (demoBtn) {
        demoBtn.addEventListener('click', showDemoModal);
    }
    
    // Schedule demo button
    const scheduleBtn = document.getElementById('schedule-demo-btn');
    if (scheduleBtn) {
        scheduleBtn.addEventListener('click', showScheduleModal);
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// P5.js background animation
function initializeP5Background() {
    if (typeof p5 !== 'undefined' && document.getElementById('p5-canvas')) {
        new p5(function(p) {
            let particles = [];
            
            p.setup = function() {
                const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
                canvas.parent('p5-canvas');
                
                // Create particles
                for (let i = 0; i < 50; i++) {
                    particles.push({
                        x: p.random(p.width),
                        y: p.random(p.height),
                        vx: p.random(-0.5, 0.5),
                        vy: p.random(-0.5, 0.5),
                        size: p.random(2, 6)
                    });
                }
            };
            
            p.draw = function() {
                p.clear();
                
                // Update and draw particles
                particles.forEach(particle => {
                    particle.x += particle.vx;
                    particle.y += particle.vy;
                    
                    // Wrap around edges
                    if (particle.x < 0) particle.x = p.width;
                    if (particle.x > p.width) particle.x = 0;
                    if (particle.y < 0) particle.y = p.height;
                    if (particle.y > p.height) particle.y = 0;
                    
                    // Draw particle
                    p.fill(16, 185, 129, 100);
                    p.noStroke();
                    p.ellipse(particle.x, particle.y, particle.size);
                });
            };
            
            p.windowResized = function() {
                p.resizeCanvas(p.windowWidth, p.windowHeight);
            };
        });
    }
}

// Testimonial slider
function initializeTestimonialSlider() {
    if (typeof Splide !== 'undefined') {
        const testimonialSlider = document.getElementById('testimonial-slider');
        if (testimonialSlider) {
            new Splide('#testimonial-slider', {
                type: 'loop',
                perPage: 1,
                perMove: 1,
                gap: '2rem',
                autoplay: true,
                interval: 5000,
                pauseOnHover: true,
                breakpoints: {
                    768: {
                        perPage: 1
                    }
                }
            }).mount();
        }
    }
}

async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
        window.location.href = 'login.html';
    }
}

// Dashboard functionality
async function initializeDashboard() {
    await checkUser();
    await fetchInventory();
    updateDashboardStats();
    renderInventoryGrid();
    initializeDashboardEventListeners();
    checkAlerts();
}

async function fetchInventory() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
        .from('inventory')
        .select('*')
        .eq('user_id', user.id);

    if (error) {
        console.error('Error fetching inventory:', error);
    } else {
        AppState.inventory = data;
    }
}

function updateDashboardStats() {
    const totalItems = AppState.inventory.length;
    const lowStockItems = AppState.inventory.filter(item => item.status === 'low' || item.status === 'critical').length;
    const expiringItems = AppState.inventory.filter(item => item.status === 'expiring').length;
    
    const totalItemsEl = document.getElementById('total-items');
    const lowStockItemsEl = document.getElementById('low-stock-items');
    const expiringItemsEl = document.getElementById('expiring-items');
    
    if (totalItemsEl) totalItemsEl.textContent = totalItems;
    if (lowStockItemsEl) lowStockItemsEl.textContent = lowStockItems;
    if (expiringItemsEl) expiringItemsEl.textContent = expiringItems;
}

function renderInventoryGrid(filteredItems = null) {
    const grid = document.getElementById('inventory-grid');
    if (!grid) return;
    
    const items = filteredItems || AppState.inventory;
    
    grid.innerHTML = items.map(item => `
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 card-hover inventory-item" data-id="${item.id}">
            <div class="flex justify-between items-start mb-4">
                <h3 class="font-semibold text-lg text-gray-900">${item.name}</h3>
                <span class="status-badge status-${item.status} px-2 py-1 rounded-full text-xs font-medium">
                    ${getStatusText(item.status)}
                </span>
            </div>
            <div class="space-y-2 text-sm text-gray-600">
                <div class="flex justify-between">
                    <span>Category:</span>
                    <span class="font-medium">${item.category}</span>
                </div>
                <div class="flex justify-between">
                    <span>Current Stock:</span>
                    <span class="font-medium">${item.quantity} units</span>
                </div>
                <div class="flex justify-between">
                    <span>Min. Stock:</span>
                    <span class="font-medium">${item.minStock} units</span>
                </div>
                ${item.expiryDate ? `
                <div class="flex justify-between">
                    <span>Expires:</span>
                    <span class="font-medium ${isExpiringSoon(item.expiryDate) ? 'text-orange-600' : ''}">${formatDate(item.expiryDate)}</span>
                </div>
                ` : ''}
            </div>
            <div class="flex gap-2 mt-4">
                <button onclick="editItem(${item.id})" class="flex-1 bg-emerald-50 text-emerald-600 py-2 px-3 rounded-lg text-sm font-medium hover:bg-emerald-100 transition-colors">
                    Edit
                </button>
                <button onclick="adjustQuantity(${item.id}, -1)" class="bg-gray-100 text-gray-600 py-2 px-3 rounded-lg text-sm hover:bg-gray-200 transition-colors">
                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" /></svg>
                </button>
                <button onclick="adjustQuantity(${item.id}, 1)" class="bg-gray-100 text-gray-600 py-2 px-3 rounded-lg text-sm hover:bg-gray-200 transition-colors">
                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
                </button>
                <button onclick="deleteItem(${item.id})" class="bg-red-50 text-red-600 py-2 px-3 rounded-lg text-sm hover:bg-red-100 transition-colors">
                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
            </div>
        </div>
    `).join('');
    
    // Animate items
    anime({
        targets: '.inventory-item',
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(100),
        duration: 600,
        easing: 'easeOutQuart'
    });
}

function getStatusText(status) {
    const statusMap = {
        'good': 'Good',
        'low': 'Low Stock',
        'critical': 'Critical',
        'expiring': 'Expiring Soon'
    };
    return statusMap[status] || 'Unknown';
}

function isExpiringSoon(dateString) {
    const expiry = new Date(dateString);
    const today = new Date();
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 30;
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString();
}

function initializeDashboardEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', handleCategoryFilter);
    }
    
    // Status filter
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', handleStatusFilter);
    }
    
    // Add item button
    const addItemBtn = document.getElementById('add-item-btn');
    if (addItemBtn) {
        addItemBtn.addEventListener('click', showAddItemModal);
    }
    
    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModals);
    });
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    const filtered = AppState.inventory.filter(item => 
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
    );
    renderInventoryGrid(filtered);
}

function handleCategoryFilter(e) {
    const category = e.target.value;
    const filtered = category === 'all' ? 
        AppState.inventory : 
        AppState.inventory.filter(item => item.category === category);
    renderInventoryGrid(filtered);
}

function handleStatusFilter(e) {
    const status = e.target.value;
    const filtered = status === 'all' ? 
        AppState.inventory : 
        AppState.inventory.filter(item => item.status === status);
    renderInventoryGrid(filtered);
}

// Modal functions
function showAddItemModal() {
    const modal = document.getElementById('add-item-modal');
    if (modal) {
        modal.classList.remove('hidden');
        // Populate category dropdown
        const categorySelect = document.getElementById('item-category');
        if (categorySelect) {
            categorySelect.innerHTML = AppState.categories.map(cat => 
                `<option value="${cat}">${cat}</option>`
            ).join('');
        }
    }
}

function closeModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.add('hidden');
    });
}

// Item management functions
async function addItem() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const form = document.getElementById('add-item-form');
    if (!form) return;
    
    const formData = new FormData(form);
    const newItem = {
        name: formData.get('name'),
        category: formData.get('category'),
        quantity: parseInt(formData.get('quantity')),
        min_stock: parseInt(formData.get('minStock')),
        expiry_date: formData.get('expiryDate') || null,
        user_id: user.id
    };

    // Determine status
    if (newItem.quantity <= newItem.min_stock * 0.5) {
        newItem.status = 'critical';
    } else if (newItem.quantity <= newItem.min_stock) {
        newItem.status = 'low';
    } else if (newItem.expiry_date && isExpiringSoon(newItem.expiry_date)) {
        newItem.status = 'expiring';
    } else {
        newItem.status = 'good';
    }

    const { data, error } = await supabase
        .from('inventory')
        .insert([newItem])
        .select();

    if (error) {
        showNotification('Error adding item: ' + error.message, 'error');
    } else {
        await fetchInventory();
        updateDashboardStats();
        renderInventoryGrid();
        closeModals();
        form.reset();
        showNotification('Item added successfully!', 'success');
    }
}

function editItem(id) {
    const item = AppState.inventory.find(i => i.id === id);
    if (!item) return;
    
    // For demo purposes, just show an alert
    alert(`Edit functionality would open a modal for: ${item.name}\n\nIn a full implementation, this would open an edit form with pre-filled values.`);
}

async function adjustQuantity(id, change) {
    const item = AppState.inventory.find(i => i.id === id);
    if (!item) return;

    const newQuantity = Math.max(0, item.quantity + change);
    let newStatus = 'good';

    if (newQuantity <= item.min_stock * 0.5) {
        newStatus = 'critical';
    } else if (newQuantity <= item.min_stock) {
        newStatus = 'low';
    } else if (item.expiry_date && isExpiringSoon(item.expiry_date)) {
        newStatus = 'expiring';
    }

    const { data, error } = await supabase
        .from('inventory')
        .update({ quantity: newQuantity, status: newStatus })
        .eq('id', id);

    if (error) {
        showNotification('Error updating quantity: ' + error.message, 'error');
    } else {
        await fetchInventory();
        updateDashboardStats();
        renderInventoryGrid();
    }
}

async function deleteItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        const { error } = await supabase
            .from('inventory')
            .delete()
            .eq('id', id);

        if (error) {
            showNotification('Error deleting item: ' + error.message, 'error');
        } else {
            await fetchInventory();
            updateDashboardStats();
            renderInventoryGrid();
            showNotification('Item deleted successfully!', 'success');
        }
    }
}

// Alert system
function checkAlerts() {
    const alerts = [];
    
    AppState.inventory.forEach(item => {
        if (item.status === 'critical') {
            alerts.push({
                type: 'critical',
                message: `Critical: ${item.name} is critically low (${item.quantity} units remaining)`,
                item: item
            });
        } else if (item.status === 'low') {
            alerts.push({
                type: 'low',
                message: `Low Stock: ${item.name} has ${item.quantity} units remaining`,
                item: item
            });
        } else if (item.status === 'expiring') {
            alerts.push({
                type: 'expiring',
                message: `Expiring Soon: ${item.name} expires on ${formatDate(item.expiryDate)}`,
                item: item
            });
        }
    });
    
    AppState.alerts = alerts;
    renderAlerts();
}

function renderAlerts() {
    const alertsContainer = document.getElementById('alerts-container');
    if (!alertsContainer) return;
    
    if (AppState.alerts.length === 0) {
        alertsContainer.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <svg class="h-12 w-12 mx-auto mb-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p>All caught up! No alerts at the moment.</p>
            </div>
        `;
        return;
    }
    
    alertsContainer.innerHTML = AppState.alerts.map(alert => `
        <div class="alert-card alert-${alert.type} bg-white rounded-lg border-l-4 p-4 mb-4">
            <div class="flex items-start">
                <div class="flex-shrink-0">
                    ${getAlertIcon(alert.type)}
                </div>
                <div class="ml-3">
                    <p class="text-sm font-medium text-gray-900">${alert.message}</p>
                </div>
                <div class="ml-auto">
                    <button onclick="dismissAlert('${alert.message}')" class="text-gray-400 hover:text-gray-600">
                        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getAlertIcon(type) {
    const icons = {
        'critical': '<svg class="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>',
        'low': '<svg class="h-5 w-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" /></svg>',
        'expiring': '<svg class="h-5 w-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" /></svg>'
    };
    return icons[type] || icons['low'];
}

function dismissAlert(message) {
    AppState.alerts = AppState.alerts.filter(alert => alert.message !== message);
    renderAlerts();
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg notification-${type} transform translate-x-full transition-transform duration-300`;
    
    const bgColor = {
        'success': 'bg-green-500',
        'error': 'bg-red-500',
        'warning': 'bg-amber-500',
        'info': 'bg-blue-500'
    }[type] || 'bg-blue-500';
    
    notification.className += ` ${bgColor} text-white`;
    notification.innerHTML = `
        <div class="flex items-center">
            <p class="mr-4">${message}</p>
            <button onclick="this.parentElement.parentElement.remove()" class="text-white hover:text-gray-200">
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

async function checkAdmin() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user || user.email !== 'mhammed.t.ben.2001@gmail.com') {
        window.location.href = 'login.html';
    }
}

// Admin dashboard functionality
async function initializeAdminDashboard() {
    await checkAdmin();
    renderUserTable();
    updateAdminStats();
    initializeAdminEventListeners();
}

async function renderUserTable() {
    const { data: users, error } = await supabase
        .from('profiles')
        .select('*');

    if (error) {
        console.error('Error fetching users:', error);
        return;
    }

    const tableBody = document.getElementById('users-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = users.map(user => `
        <tr class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                    <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">${user.first_name} ${user.last_name}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">${user.business_name}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.plan === 'pro' ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'}">
                    ${user.plan.toUpperCase()}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ${new Date(user.created_at).toLocaleDateString()}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    ${user.active ? 'Active' : 'Inactive'}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button onclick="toggleUserStatus(${user.id})" class="text-${user.active ? 'red' : 'green'}-600 hover:text-${user.active ? 'red' : 'green'}-900 mr-3">
                    ${user.active ? 'Deactivate' : 'Activate'}
                </button>
                <button onclick="deleteUser(${user.id})" class="text-red-600 hover:text-red-900">
                    Delete
                </button>
            </td>
        </tr>
    `).join('');
}

async function updateAdminStats() {
    const { data: users, error } = await supabase
        .from('profiles')
        .select('active, plan');

    if (error) {
        console.error('Error fetching user stats:', error);
        return;
    }

    const totalUsers = users.length;
    const activeUsers = users.filter(u => u.active).length;
    const proUsers = users.filter(u => u.plan === 'pro').length;
    
    const totalUsersEl = document.getElementById('total-users');
    const activeUsersEl = document.getElementById('active-users');
    const proUsersEl = document.getElementById('pro-users');
    
    if (totalUsersEl) totalUsersEl.textContent = totalUsers;
    if (activeUsersEl) activeUsersEl.textContent = activeUsers;
    if (proUsersEl) proUsersEl.textContent = proUsers;
}

function initializeAdminEventListeners() {
    // Add user button
    const addUserBtn = document.getElementById('add-user-btn');
    if (addUserBtn) {
        addUserBtn.addEventListener('click', showAddUserModal);
    }
}

function toggleUserStatus(id) {
    const user = AppState.users.find(u => u.id === id);
    if (user) {
        user.active = !user.active;
        renderUserTable();
        updateAdminStats();
        showNotification(`User ${user.active ? 'activated' : 'deactivated'} successfully!`, 'success');
    }
}

function deleteUser(id) {
    if (confirm('Are you sure you want to delete this user?')) {
        AppState.users = AppState.users.filter(u => u.id !== id);
        renderUserTable();
        updateAdminStats();
        showNotification('User deleted successfully!', 'success');
    }
}

// Authentication page functionality
async function initializeAuthPage() {
    const { data: { session } } = await supabase.auth.getSession();

    if (session) {
        window.location.href = 'dashboard.html';
        return;
    }

    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const showSignupBtn = document.getElementById('show-signup');
    const showLoginBtn = document.getElementById('show-login');
    
    if (showSignupBtn) {
        showSignupBtn.addEventListener('click', showSignupForm);
    }
    
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', showLoginForm);
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
}

function showSignupForm() {
    const loginForm = document.getElementById('login-form-container');
    const signupForm = document.getElementById('signup-form-container');
    
    if (loginForm) loginForm.classList.add('hidden');
    if (signupForm) signupForm.classList.remove('hidden');
}

function showLoginForm() {
    const loginForm = document.getElementById('login-form-container');
    const signupForm = document.getElementById('signup-form-container');
    
    if (loginForm) loginForm.classList.remove('hidden');
    if (signupForm) signupForm.classList.add('hidden');
}

async function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    });

    if (error) {
        showNotification(error.message, 'error');
    } else {
        const user = data.user;
        if (user.email === 'mhammed.t.ben.2001@gmail.com') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'dashboard.html';
        }
    }
}

async function handleSignup(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const business = formData.get('business');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');

    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                first_name: firstName,
                last_name: lastName,
                business_name: business
            }
        }
    });

    if (error) {
        showNotification(error.message, 'error');
    } else {
        showNotification('Signup successful! Please check your email for a confirmation link.', 'success');
        e.target.reset();
    }
}

// Demo modal functions
function showDemoModal() {
    alert('🎥 Demo Video\n\nIn a full implementation, this would open a video modal showing:\n\n• Dashboard overview\n• Adding inventory items\n• Setting up alerts\n• Mobile app features\n• Reporting and analytics\n\nThe demo would be 2-3 minutes long with professional narration.');
}

function showScheduleModal() {
    alert('📅 Schedule Demo\n\nIn a full implementation, this would open a calendar widget where you could:\n\n• Select available time slots\n• Choose your timezone\n• Enter contact information\n• Receive calendar invite\n• Get reminder emails\n\nIntegration with calendar systems like Calendly or custom booking system.');
}

function showAddUserModal() {
    alert('👤 Add User\n\nIn a full implementation, this would open a form to:\n\n• Enter user details\n• Set user permissions\n• Choose subscription plan\n• Send invitation email\n• Set up user onboarding\n\nComplete user management functionality for admin users.');
}