// Dashboard JavaScript - Fonctionnalités principales

class DashboardManager {
    constructor() {
        this.isSidebarCollapsed = false;
        this.charts = {};
        this.initialize();
    }
    
    initialize() {
        this.initializeTheme();
        this.initializeSidebar();
        this.initializeNavigation();
        this.initializeCharts();
        this.initializeSearch();
        this.initializeNotifications();
        this.initializeRealTimeUpdates();
        this.initializeAnimations();
        this.initializeKeyboardShortcuts();
    }
    
    // 1. Gestion du thème
    initializeTheme() {
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = themeToggle?.querySelector('i');
        
        if (!themeToggle || !themeIcon) return;
        
        // Vérifier le thème sauvegardé
        const savedTheme = localStorage.getItem('datasecure_theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            document.documentElement.classList.add('dark');
            themeIcon.className = 'fas fa-sun text-yellow-400';
        } else {
            document.documentElement.classList.remove('dark');
            themeIcon.className = 'fas fa-moon text-gray-600';
        }
        
        themeToggle.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            
            if (document.documentElement.classList.contains('dark')) {
                localStorage.setItem('datasecure_theme', 'dark');
                themeIcon.className = 'fas fa-sun text-yellow-400';
            } else {
                localStorage.setItem('datasecure_theme', 'light');
                themeIcon.className = 'fas fa-moon text-gray-600';
            }
            
            // Re-initialiser les graphiques pour le nouveau thème
            this.initializeCharts();
        });
    }
    
    // 2. Gestion de la sidebar (comme DeepSeek)
    initializeSidebar() {
        const sidebar = document.getElementById('sidebar');
        const sidebarToggle = document.getElementById('sidebarToggle');
        const sidebarOverlay = document.getElementById('sidebarOverlay');
        const mainContent = document.getElementById('mainContent');
        
        if (!sidebar || !sidebarToggle) return;
        
        // État initial
        this.isSidebarCollapsed = localStorage.getItem('datasecure_sidebar_collapsed') === 'true';
        this.updateSidebarState();
        
        // Toggle sidebar
        sidebarToggle.addEventListener('click', () => {
            if (window.innerWidth < 768) {
                // Sur mobile, toggle la visibilité
                sidebar.classList.toggle('-translate-x-full');
                sidebarOverlay.classList.toggle('hidden');
            } else {
                // Sur desktop, toggle l'état collapsed
                this.isSidebarCollapsed = !this.isSidebarCollapsed;
                localStorage.setItem('datasecure_sidebar_collapsed', this.isSidebarCollapsed);
                this.updateSidebarState();
            }
        });
        
        // Fermer la sidebar en cliquant sur l'overlay (mobile)
        if (sidebarOverlay) {
            sidebarOverlay.addEventListener('click', () => {
                sidebar.classList.add('-translate-x-full');
                sidebarOverlay.classList.add('hidden');
            });
        }
        
        // Gérer le redimensionnement
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                // Sur desktop, s'assurer que la sidebar est visible
                sidebar.classList.remove('-translate-x-full');
                if (sidebarOverlay) sidebarOverlay.classList.add('hidden');
                this.updateSidebarState();
            } else {
                // Sur mobile, cacher la sidebar
                sidebar.classList.add('-translate-x-full');
                if (sidebarOverlay) sidebarOverlay.classList.add('hidden');
            }
        });
    }
    
    updateSidebarState() {
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('mainContent');
        
        if (!sidebar || !mainContent) return;
        
        if (this.isSidebarCollapsed) {
            sidebar.classList.add('sidebar-collapsed');
            sidebar.style.width = '70px';
            mainContent.style.marginLeft = '70px';
        } else {
            sidebar.classList.remove('sidebar-collapsed');
            sidebar.style.width = '16rem';
            mainContent.style.marginLeft = '16rem';
        }
    }
    
    // 3. Navigation entre pages
    initializeNavigation() {
        const navItems = document.querySelectorAll('.nav-item[data-page]');
        const pageContents = document.querySelectorAll('.page-content');
        
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Retirer la classe active de tous les items
                navItems.forEach(nav => nav.classList.remove('active'));
                
                // Ajouter la classe active à l'item cliqué
                item.classList.add('active');
                
                // Cacher tous les contenus
                pageContents.forEach(content => {
                    content.classList.remove('active');
                    content.classList.add('hidden');
                });
                
                // Afficher le contenu correspondant
                const pageId = item.getAttribute('data-page');
                const targetPage = document.getElementById(pageId);
                if (targetPage) {
                    targetPage.classList.remove('hidden');
                    targetPage.classList.add('active');
                    
                    // Charger les données spécifiques à la page
                    this.loadPageData(pageId);
                }
                
                // Sur mobile, fermer la sidebar après sélection
                if (window.innerWidth < 768) {
                    const sidebar = document.getElementById('sidebar');
                    const sidebarOverlay = document.getElementById('sidebarOverlay');
                    if (sidebar && sidebarOverlay) {
                        sidebar.classList.add('-translate-x-full');
                        sidebarOverlay.classList.add('hidden');
                    }
                }
            });
        });
    }
    
    loadPageData(pageId) {
        switch(pageId) {
            case 'users':
                // Les utilisateurs sont déjà chargés par CRUDManager
                break;
            case 'clients':
                // Les clients sont déjà chargés par CRUDManager
                break;
            case 'announcements':
                // Les annonces sont déjà chargés par CRUDManager
                break;
            case 'overview':
                // Mettre à jour les KPI
                this.updateKPIs();
                break;
            case 'statistics':
                // Rafraîchir les graphiques
                this.refreshCharts();
                break;
        }
    }
    
    // 4. Initialiser Chart.js
    initializeCharts() {
        // Graphique 1: Alertes par type
        const alertsCtx = document.getElementById('alertsChart');
        if (alertsCtx) {
            const isDark = document.documentElement.classList.contains('dark');
            this.charts.alerts = new Chart(alertsCtx.getContext('2d'), {
                type: 'bar',
                data: {
                    labels: ['Phishing', 'Malware', 'Brute Force', 'DDoS', 'Fuites données', 'Compr. compte'],
                    datasets: [{
                        label: 'Nombre d\'alertes',
                        data: [12, 8, 5, 3, 7, 4],
                        backgroundColor: [
                            'rgba(239, 68, 68, 0.7)',
                            'rgba(245, 158, 11, 0.7)',
                            'rgba(59, 130, 246, 0.7)',
                            'rgba(139, 92, 246, 0.7)',
                            'rgba(14, 165, 164, 0.7)',
                            'rgba(16, 185, 129, 0.7)'
                        ],
                        borderColor: [
                            'rgb(239, 68, 68)',
                            'rgb(245, 158, 11)',
                            'rgb(59, 130, 246)',
                            'rgb(139, 92, 246)',
                            'rgb(14, 165, 164)',
                            'rgb(16, 185, 129)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false,
                            labels: {
                                color: isDark ? '#fff' : '#000'
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                stepSize: 2,
                                color: isDark ? '#9ca3af' : '#6b7280'
                            },
                            grid: {
                                color: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
                            }
                        },
                        x: {
                            ticks: {
                                color: isDark ? '#9ca3af' : '#6b7280'
                            },
                            grid: {
                                color: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
                            }
                        }
                    }
                }
            });
        }
        
        // Graphique 2: Connexions par jour
        const loginsCtx = document.getElementById('loginsChart');
        if (loginsCtx) {
            const isDark = document.documentElement.classList.contains('dark');
            this.charts.logins = new Chart(loginsCtx.getContext('2d'), {
                type: 'line',
                data: {
                    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
                    datasets: [{
                        label: 'Connexions réussies',
                        data: [320, 280, 350, 410, 380, 220, 180],
                        borderColor: 'rgb(14, 165, 164)',
                        backgroundColor: 'rgba(14, 165, 164, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.3
                    }, {
                        label: 'Tentatives échouées',
                        data: [12, 8, 15, 10, 7, 5, 3],
                        borderColor: 'rgb(239, 68, 68)',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.3
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        intersect: false,
                        mode: 'index'
                    },
                    plugins: {
                        legend: {
                            position: 'top',
                            labels: {
                                color: isDark ? '#fff' : '#000'
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                color: isDark ? '#9ca3af' : '#6b7280'
                            },
                            grid: {
                                color: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
                            }
                        },
                        x: {
                            ticks: {
                                color: isDark ? '#9ca3af' : '#6b7280'
                            },
                            grid: {
                                color: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
                            }
                        }
                    }
                }
            });
        }
        
        // Graphique 3: Répartition des incidents
        const incidentsCtx = document.getElementById('incidentsChart');
        if (incidentsCtx) {
            const isDark = document.documentElement.classList.contains('dark');
            this.charts.incidents = new Chart(incidentsCtx.getContext('2d'), {
                type: 'doughnut',
                data: {
                    labels: ['Critique', 'Élevé', 'Moyen', 'Faible', 'Info'],
                    datasets: [{
                        data: [5, 12, 18, 25, 40],
                        backgroundColor: [
                            'rgba(239, 68, 68, 0.8)',
                            'rgba(245, 158, 11, 0.8)',
                            'rgba(59, 130, 246, 0.8)',
                            'rgba(16, 185, 129, 0.8)',
                            'rgba(156, 163, 175, 0.8)'
                        ],
                        borderColor: [
                            'rgb(239, 68, 68)',
                            'rgb(245, 158, 11)',
                            'rgb(59, 130, 246)',
                            'rgb(16, 185, 129)',
                            'rgb(156, 163, 175)'
                        ],
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: {
                                color: isDark ? '#fff' : '#000'
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    const label = context.label || '';
                                    const value = context.raw || 0;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = Math.round((value / total) * 100);
                                    return `${label}: ${value} (${percentage}%)`;
                                }
                            }
                        }
                    }
                }
            });
        }
    }
    
    refreshCharts() {
        // Mettre à jour les données des graphiques
        if (this.charts.alerts) {
            // Simuler de nouvelles données
            const newData = this.charts.alerts.data.datasets[0].data.map(value => {
                const change = Math.floor(Math.random() * 5) - 2;
                return Math.max(0, value + change);
            });
            this.charts.alerts.data.datasets[0].data = newData;
            this.charts.alerts.update();
        }
        
        if (this.charts.logins) {
            // Mettre à jour les données de connexion
            const newSuccessData = this.charts.logins.data.datasets[0].data.map(value => {
                const change = Math.floor(Math.random() * 30) - 10;
                return Math.max(0, value + change);
            });
            const newFailedData = this.charts.logins.data.datasets[1].data.map(value => {
                const change = Math.floor(Math.random() * 5) - 2;
                return Math.max(0, value + change);
            });
            
            this.charts.logins.data.datasets[0].data = newSuccessData;
            this.charts.logins.data.datasets[1].data = newFailedData;
            this.charts.logins.update();
        }
    }
    
    // 5. Mettre à jour les KPI
    updateKPIs() {
        const kpiValues = document.querySelectorAll('.text-3xl.font-bold.text-gray-800, .text-3xl.font-bold.text-white');
        kpiValues.forEach(kpi => {
            const currentValue = parseInt(kpi.textContent.replace(/,/g, ''));
            if (!isNaN(currentValue)) {
                const change = Math.floor(Math.random() * 10) - 2;
                const newValue = Math.max(0, currentValue + change);
                kpi.textContent = newValue.toLocaleString();
                
                // Mettre à jour la tendance
                const trendElement = kpi.parentElement.nextElementSibling;
                if (trendElement && trendElement.classList.contains('text-sm')) {
                    if (change > 0) {
                        trendElement.innerHTML = `<i class="fas fa-arrow-up mr-1"></i> ${change}% depuis la dernière heure`;
                        trendElement.className = 'text-sm text-green-500';
                    } else if (change < 0) {
                        trendElement.innerHTML = `<i class="fas fa-arrow-down mr-1"></i> ${Math.abs(change)}% depuis la dernière heure`;
                        trendElement.className = 'text-sm text-red-500';
                    } else {
                        trendElement.innerHTML = `<i class="fas fa-minus mr-1"></i> Stable`;
                        trendElement.className = 'text-sm text-gray-500';
                    }
                }
            }
        });
    }
    
    // 6. Recherche
    initializeSearch() {
        const searchInput = document.getElementById('globalSearch');
        if (!searchInput) return;
        
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            const searchTerm = e.target.value.trim();
            
            if (searchTerm.length === 0) return;
            
            searchTimeout = setTimeout(() => {
                // Déclencher la recherche via CRUDManager
                if (window.crudManager && window.crudManager.handleGlobalSearch) {
                    window.crudManager.handleGlobalSearch(e);
                }
            }, 300);
        });
    }
    
    // 7. Notifications
    initializeNotifications() {
        const notificationBtn = document.getElementById('notificationBtn');
        if (!notificationBtn) return;
        
        notificationBtn.addEventListener('click', () => {
            // Vérifier s'il y a des alertes actives
            const alerts = storageManager.getAlerts();
            const activeAlerts = alerts.filter(a => a.status === 'Active');
            
            if (activeAlerts.length === 0) {
                showToast('Aucune notification non lue', 'info');
                return;
            }
            
            // Afficher une modal avec les notifications
            this.showNotificationsModal(activeAlerts);
        });
    }
    
    showNotificationsModal(alerts) {
        // Créer une modal pour les notifications
        const modalId = 'notificationsModal';
        let modal = document.getElementById(modalId);
        
        if (!modal) {
            modal = document.createElement('div');
            modal.id = modalId;
            modal.className = 'fixed inset-0 bg-black/50 z-50 hidden items-center justify-center p-4';
            modal.innerHTML = `
                <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg max-w-md w-full max-h-[80vh] overflow-hidden">
                    <div class="p-6 border-b border-gray-200 dark:border-gray-700">
                        <h3 class="text-xl font-bold text-gray-800 dark:text-white">
                            Notifications (${alerts.length})
                        </h3>
                    </div>
                    <div class="p-4 overflow-y-auto max-h-[60vh]" id="notificationsList">
                        <!-- Les notifications seront ajoutées ici -->
                    </div>
                    <div class="p-4 border-t border-gray-200 dark:border-gray-700">
                        <button onclick="dashboardManager.markAllAsRead()"
                                class="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600">
                            Tout marquer comme lu
                        </button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }
        
        // Remplir la liste des notifications
        const notificationsList = document.getElementById('notificationsList');
        if (notificationsList) {
            notificationsList.innerHTML = alerts.map(alert => `
                <div class="p-3 mb-2 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-lg">
                    <div class="flex justify-between items-start mb-1">
                        <h4 class="font-medium text-gray-800 dark:text-white">${alert.title}</h4>
                        <span class="text-xs px-2 py-1 bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-200 rounded">
                            ${alert.severity}
                        </span>
                    </div>
                    <p class="text-sm text-gray-600 dark:text-gray-300 mb-2">${alert.description}</p>
                    <div class="text-xs text-gray-500 dark:text-gray-400">
                        ${new Date(alert.createdAt).toLocaleString('fr-FR')}
                    </div>
                </div>
            `).join('');
        }
        
        // Afficher la modal
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        
        // Fermer la modal en cliquant à l'extérieur
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        });
    }
    
    markAllAsRead() {
        const alerts = storageManager.getAlerts();
        alerts.forEach(alert => {
            alert.status = 'Read';
        });
        storageManager.saveAlerts(alerts);
        storageManager.updateAlertCount();
        
        const modal = document.getElementById('notificationsModal');
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
        
        showToast('Toutes les notifications marquées comme lues', 'success');
    }
    
    // 8. Mises à jour en temps réel
    initializeRealTimeUpdates() {
        // Simuler des mises à jour toutes les 30 secondes
        setInterval(() => {
            this.updateKPIs();
            this.refreshCharts();
            
            // Mettre à jour le badge des notifications si nécessaire
            const alerts = storageManager.getAlerts();
            const activeAlerts = alerts.filter(a => a.status === 'Active');
            const badge = document.getElementById('notificationBadge');
            if (badge) {
                if (activeAlerts.length > 0) {
                    badge.classList.remove('hidden');
                } else {
                    badge.classList.add('hidden');
                }
            }
        }, 30000);
    }
    
    // 9. Animations
    initializeAnimations() {
        // Animation d'entrée pour les cartes
        const cards = document.querySelectorAll('.bg-white, .bg-gray-800');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100 + index * 50);
        });
    }
    
    // 10. Raccourcis clavier
    initializeKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + S pour sauvegarder
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                if (document.querySelector('#userModal.flex')) {
                    document.getElementById('userForm').dispatchEvent(new Event('submit'));
                } else if (document.querySelector('#clientModal.flex')) {
                    document.getElementById('clientForm').dispatchEvent(new Event('submit'));
                } else if (document.querySelector('#announcementModal.flex')) {
                    document.getElementById('announcementForm').dispatchEvent(new Event('submit'));
                }
            }
            
            // Échap pour fermer les modals
            if (e.key === 'Escape') {
                const modals = document.querySelectorAll('.fixed.inset-0.bg-black\\/50.z-50.flex');
                modals.forEach(modal => {
                    modal.classList.add('hidden');
                    modal.classList.remove('flex');
                });
            }
            
            // Ctrl/Cmd + K pour focus la recherche
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                const searchInput = document.getElementById('globalSearch');
                if (searchInput) {
                    searchInput.focus();
                }
            }
            
            // Ctrl/Cmd + B pour toggle sidebar
            if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
                e.preventDefault();
                const sidebarToggle = document.getElementById('sidebarToggle');
                if (sidebarToggle) {
                    sidebarToggle.click();
                }
            }
        });
    }
    
    // 11. Méthodes utilitaires
    showPage(pageId) {
        const navItem = document.querySelector(`.nav-item[data-page="${pageId}"]`);
        if (navItem) {
            navItem.click();
        }
    }
    
    refreshData() {
        if (window.crudManager) {
            window.crudManager.loadInitialData();
        }
        this.updateKPIs();
        this.refreshCharts();
        showToast('Données rafraîchies', 'info');
    }
    
    clearLocalStorage() {
        if (confirm('Êtes-vous sûr de vouloir effacer toutes les données locales ? Cette action est irréversible.')) {
            localStorage.clear();
            location.reload();
        }
    }
}

// Initialiser le dashboard
const dashboardManager = new DashboardManager();

// Exposer certaines méthodes globalement
window.dashboardManager = dashboardManager;

// Fonction pour fermer les modals (accessible globalement)
window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
};

// Fonction pour afficher un chargement
function showLoading(show = true) {
    let loading = document.getElementById('loadingOverlay');
    if (!loading && show) {
        loading = document.createElement('div');
        loading.id = 'loadingOverlay';
        loading.className = 'fixed inset-0 bg-black/50 z-50 flex items-center justify-center';
        loading.innerHTML = `
            <div class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <div class="loading-spinner mx-auto mb-4"></div>
                <p class="text-gray-700 dark:text-gray-300">Chargement...</p>
            </div>
        `;
        document.body.appendChild(loading);
    } else if (loading && !show) {
        loading.remove();
    }
}

// Initialisation au chargement du DOM
document.addEventListener('DOMContentLoaded', function() {
    // Ajouter des styles CSS pour les animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-fade-in {
            animation: fadeIn 0.3s ease-in-out;
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .loading-spinner {
            border: 3px solid #f3f3f3;
            border-top: 3px solid #0ea5a4;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    // Mettre à jour le compteur d'alertes
    storageManager.updateAlertCount();
    
    // Vérifier les alertes non lues
    const alerts = storageManager.getAlerts();
    const unreadAlerts = alerts.filter(a => a.status === 'Active');
    if (unreadAlerts.length > 0) {
        const badge = document.getElementById('notificationBadge');
        if (badge) {
            badge.classList.remove('hidden');
        }
    }
});


// Créer un nouveau fichier: assets/js/pages.js

class PagesManager {
    constructor() {
        this.initializePageFunctions();
    }
    
    initializePageFunctions() {
        // Initialiser les boutons de période pour les statistiques
        this.initPeriodButtons();
        // Initialiser les onglets des paramètres
        this.initSettingsTabs();
        // Initialiser les graphiques supplémentaires
        this.initAdditionalCharts();
    }
    
    initPeriodButtons() {
        const periodButtons = document.querySelectorAll('.stat-period-btn');
        periodButtons.forEach(button => {
            button.addEventListener('click', () => {
                periodButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                this.loadStatisticsForPeriod(button.dataset.period);
            });
        });
    }
    
    initSettingsTabs() {
        const tabButtons = document.querySelectorAll('.settings-tab');
        const tabContents = document.querySelectorAll('.settings-tab-content');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.dataset.tab;
                
                // Mettre à jour les boutons actifs
                tabButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.classList.add('border-transparent');
                    btn.classList.remove('border-primary');
                });
                button.classList.add('active');
                button.classList.remove('border-transparent');
                button.classList.add('border-primary');
                
                // Afficher le contenu correspondant
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    content.classList.add('hidden');
                });
                
                const targetTab = document.getElementById(`${tabId}Tab`);
                if (targetTab) {
                    targetTab.classList.remove('hidden');
                    targetTab.classList.add('active');
                }
            });
        });
    }
    
    initAdditionalCharts() {
        // Graphique d'évolution des incidents
        const evolutionCtx = document.getElementById('incidentsEvolutionChart');
        if (evolutionCtx) {
            new Chart(evolutionCtx.getContext('2d'), {
                type: 'line',
                data: {
                    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
                    datasets: [{
                        label: 'Incidents de sécurité',
                        data: [12, 19, 15, 25, 22, 30, 28, 35, 32, 28, 25, 20],
                        borderColor: 'rgb(239, 68, 68)',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }, {
                        label: 'Performances',
                        data: [18, 15, 20, 22, 25, 28, 26, 24, 22, 20, 18, 15],
                        borderColor: 'rgb(59, 130, 246)',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top'
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
        
        // Graphique de répartition des sévérités
        const severityCtx = document.getElementById('severityDistributionChart');
        if (severityCtx) {
            new Chart(severityCtx.getContext('2d'), {
                type: 'doughnut',
                data: {
                    labels: ['Critique', 'Élevée', 'Moyenne', 'Faible', 'Information'],
                    datasets: [{
                        data: [5, 15, 35, 25, 20],
                        backgroundColor: [
                            'rgba(239, 68, 68, 0.8)',
                            'rgba(245, 158, 11, 0.8)',
                            'rgba(59, 130, 246, 0.8)',
                            'rgba(16, 185, 129, 0.8)',
                            'rgba(156, 163, 175, 0.8)'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'right'
                        }
                    }
                }
            });
        }
        
        // Graphique d'état des alertes
        const alertStatusCtx = document.getElementById('alertStatusChart');
        if (alertStatusCtx) {
            new Chart(alertStatusCtx.getContext('2d'), {
                type: 'pie',
                data: {
                    labels: ['Active', 'En cours', 'Résolue', 'Ignorée'],
                    datasets: [{
                        data: [15, 25, 45, 15],
                        backgroundColor: [
                            'rgba(239, 68, 68, 0.8)',
                            'rgba(245, 158, 11, 0.8)',
                            'rgba(16, 185, 129, 0.8)',
                            'rgba(156, 163, 175, 0.8)'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }
        
        // Graphique SLA
        const slaCtx = document.getElementById('slaChart');
        if (slaCtx) {
            new Chart(slaCtx.getContext('2d'), {
                type: 'doughnut',
                data: {
                    datasets: [{
                        data: [98.7, 1.3],
                        backgroundColor: ['#10b981', '#e5e7eb'],
                        borderWidth: 0
                    }]
                },
                options: {
                    cutout: '80%',
                    responsive: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            enabled: false
                        }
                    }
                }
            });
        }
    }
    
    loadStatisticsForPeriod(period) {
        // Simuler le chargement de données selon la période
        showLoading(true);
        
        setTimeout(() => {
            // Mettre à jour les KPI
            const kpis = document.querySelectorAll('#statistics .text-3xl.font-bold');
            kpis.forEach(kpi => {
                const current = parseInt(kpi.textContent.replace(/[^0-9]/g, ''));
                const variation = Math.floor(Math.random() * 20) - 5;
                kpi.textContent = Math.max(0, current + variation).toLocaleString();
            });
            
            showLoading(false);
            showToast(`Statistiques mises à jour pour la période: ${period}`, 'success');
        }, 1000);
    }
    
    loadTopAlerts() {
        const alerts = [
            { type: 'Tentative d\'intrusion', severity: 'Critique', occurrences: 42, trend: '↑', impact: 'Élevé' },
            { type: 'Déni de service', severity: 'Élevée', occurrences: 28, trend: '→', impact: 'Très élevé' },
            { type: 'Malware détecté', severity: 'Moyenne', occurrences: 35, trend: '↓', impact: 'Moyen' },
            { type: 'Fuites de données', severity: 'Critique', occurrences: 12, trend: '↑', impact: 'Très élevé' },
            { type: 'Configuration incorrecte', severity: 'Faible', occurrences: 65, trend: '→', impact: 'Faible' }
        ];
        
        const tableBody = document.getElementById('topAlertsTable');
        if (tableBody) {
            tableBody.innerHTML = alerts.map(alert => `
                <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">${alert.type}</td>
                    <td class="px-6 py-4">
                        <span class="px-2 py-1 ${
                            alert.severity === 'Critique' ? 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-300' :
                            alert.severity === 'Élevée' ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300' :
                            alert.severity === 'Moyenne' ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300' :
                            'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                        } text-xs rounded-full">
                            ${alert.severity}
                        </span>
                    </td>
                    <td class="px-6 py-4">${alert.occurrences}</td>
                    <td class="px-6 py-4">
                        <span class="text-${alert.trend === '↑' ? 'red' : alert.trend === '↓' ? 'green' : 'gray'}-500 font-bold">
                            ${alert.trend}
                        </span>
                    </td>
                    <td class="px-6 py-4">
                        <span class="px-2 py-1 ${
                            alert.impact === 'Très élevé' ? 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-300' :
                            alert.impact === 'Élevé' ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300' :
                            alert.impact === 'Moyen' ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300' :
                            'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                        } text-xs rounded-full">
                            ${alert.impact}
                        </span>
                    </td>
                </tr>
            `).join('');
        }
    }
}

// Fonctions globales pour les boutons
function exportStatistics() {
    showToast('Export des statistiques en cours...', 'info');
    setTimeout(() => {
        showToast('Statistiques exportées avec succès', 'success');
    }, 2000);
}

function refreshStatistics() {
    showToast('Actualisation des statistiques...', 'info');
    setTimeout(() => {
        if (window.pagesManager) {
            window.pagesManager.loadTopAlerts();
        }
        showToast('Statistiques actualisées', 'success');
    }, 1500);
}

function applyCustomDate() {
    const start = document.getElementById('customDateStart').value;
    const end = document.getElementById('customDateEnd').value;
    
    if (!start || !end) {
        showToast('Veuillez sélectionner une plage de dates', 'error');
        return;
    }
    
    showToast(`Application de la période: ${start} à ${end}`, 'info');
}

function createNewAlert() {
    showToast('Création d\'une nouvelle alerte...', 'info');
    // Logique pour créer une alerte
}

function exportAlertHistory() {
    showToast('Export de l\'historique des alertes...', 'info');
}

function runSecurityScan() {
    showToast('Scan de sécurité en cours...', 'info');
    setTimeout(() => {
        showToast('Scan terminé. 3 vulnérabilités détectées.', 'warning');
    }, 3000);
}

function viewAllVulnerabilities() {
    showToast('Chargement des vulnérabilités...', 'info');
}

function createSecurityPolicy() {
    showToast('Création d\'une nouvelle politique...', 'info');
}

function exportAuditLog() {
    showToast('Export du journal d\'audit...', 'info');
}

function saveAllSettings() {
    showToast('Sauvegarde des paramètres...', 'info');
    setTimeout(() => {
        showToast('Paramètres sauvegardés avec succès', 'success');
    }, 1500);
}

function createBackup() {
    if (confirm('Créer une sauvegarde manuelle ?')) {
        showToast('Création de la sauvegarde...', 'info');
        setTimeout(() => {
            showToast('Sauvegarde créée avec succès', 'success');
        }, 2000);
    }
}

function restoreBackup() {
    if (confirm('Restaurer à partir d\'une sauvegarde ?')) {
        showToast('Restauration en cours...', 'info');
    }
}

function clearAllData() {
    if (confirm('⚠️ ATTENTION: Cette action supprimera toutes les données. Êtes-vous sûr ?')) {
        showToast('Suppression de toutes les données...', 'warning');
        setTimeout(() => {
            localStorage.clear();
            location.reload();
        }, 2000);
    }
}

function resetSettings() {
    if (confirm('Réinitialiser tous les paramètres aux valeurs par défaut ?')) {
        showToast('Réinitialisation des paramètres...', 'info');
        setTimeout(() => {
            ['datasecure_theme', 'datasecure_sidebar_collapsed'].forEach(key => {
                localStorage.removeItem(key);
            });
            location.reload();
        }, 1500);
    }
}

// Initialiser le gestionnaire de pages
const pagesManager = new PagesManager();
window.pagesManager = pagesManager;

// Charger les données initiales
document.addEventListener('DOMContentLoaded', function() {
    pagesManager.loadTopAlerts();
});

