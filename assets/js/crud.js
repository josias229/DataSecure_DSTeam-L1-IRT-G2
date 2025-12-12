// Gestion des opérations CRUD pour DataSecure Dashboard

class CRUDManager {
    constructor() {
        this.currentEditId = null;
        this.initializeEventListeners();
        this.loadInitialData();
    }
    
    initializeEventListeners() {
        // Formulaire utilisateur
        const userForm = document.getElementById('userForm');
        if (userForm) {
            userForm.addEventListener('submit', (e) => this.handleUserSubmit(e));
        }
        
        // Formulaire client
        const clientForm = document.getElementById('clientForm');
        if (clientForm) {
            clientForm.addEventListener('submit', (e) => this.handleClientSubmit(e));
        }
        
        // Formulaire annonce
        const announcementForm = document.getElementById('announcementForm');
        if (announcementForm) {
            announcementForm.addEventListener('submit', (e) => this.handleAnnouncementSubmit(e));
        }
        
        // Bouton nouvelle alerte
        const newAlertBtn = document.getElementById('newAlertBtn');
        if (newAlertBtn) {
            newAlertBtn.addEventListener('click', () => this.createNewAlert());
        }
        
        // Recherche globale
        const globalSearch = document.getElementById('globalSearch');
        if (globalSearch) {
            globalSearch.addEventListener('input', (e) => this.handleGlobalSearch(e));
        }
        
        // Recherche utilisateurs
        const userSearch = document.getElementById('userSearch');
        if (userSearch) {
            userSearch.addEventListener('input', () => this.loadUsers());
        }
        
        // Filtre utilisateurs
        const userFilter = document.getElementById('userFilter');
        if (userFilter) {
            userFilter.addEventListener('change', () => this.loadUsers());
        }
        
        // Bouton notification
        const notificationBtn = document.getElementById('notificationBtn');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', () => this.showNotifications());
        }
    }
    
    loadInitialData() {
        this.loadUsers();
        this.loadClients();
        this.loadAnnouncements();
        storageManager.updateAlertCount();
    }
    
    // ==================== UTILISATEURS ====================
    
    loadUsers() {
        let users = storageManager.getUsers();
        const searchTerm = document.getElementById('userSearch')?.value.toLowerCase() || '';
        const filterRole = document.getElementById('userFilter')?.value || '';
        
        // Filtrer et trier
        users = users.filter(user => {
            const matchesSearch = !searchTerm || 
                user.firstName.toLowerCase().includes(searchTerm) ||
                user.lastName.toLowerCase().includes(searchTerm) ||
                user.email.toLowerCase().includes(searchTerm);
            
            const matchesFilter = !filterRole || user.role === filterRole;
            
            return matchesSearch && matchesFilter;
        });
        
        users.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        // Mettre à jour le compteur
        const usersCountElement = document.getElementById('usersCount');
        if (usersCountElement) {
            usersCountElement.textContent = users.length;
        }
        
        // Rendre le tableau
        this.renderUsersTable(users);
    }
    
    renderUsersTable(users) {
        const tbody = document.getElementById('usersTableBody');
        if (!tbody) return;
        
        if (users.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                        <i class="fas fa-users text-3xl mb-3 block opacity-50"></i>
                        <p>Aucun utilisateur trouvé</p>
                    </td>
                </tr>
            `;
            return;
        }
        
        tbody.innerHTML = users.map(user => `
            <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">${user.lastName}</td>
                <td class="px-6 py-4">${user.firstName}</td>
                <td class="px-6 py-4">${user.email}</td>
                <td class="px-6 py-4">
                    <span class="role-badge role-${user.role.toLowerCase().replace(' ', '')}">
                        ${user.role}
                    </span>
                </td>
                <td class="px-6 py-4">
                    <span class="status-badge status-${user.status.toLowerCase()}">
                        ${user.status}
                    </span>
                </td>
                <td class="px-6 py-4">
                    <button onclick="crudManager.editUser('${user.id}')" 
                            class="text-primary hover:text-primary-dark mr-3"
                            title="Modifier">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="crudManager.deleteUser('${user.id}')" 
                            class="text-red-500 hover:text-red-700"
                            title="Supprimer">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }
    
    openUserModal(userId = null) {
        const modal = document.getElementById('userModal');
        const title = document.getElementById('userModalTitle');
        const form = document.getElementById('userForm');
        
        if (userId) {
            // Mode édition
            this.currentEditId = userId;
            const user = storageManager.getUsers().find(u => u.id === userId);
            if (user) {
                title.textContent = 'Modifier l\'utilisateur';
                document.getElementById('userId').value = user.id;
                document.getElementById('userLastName').value = user.lastName;
                document.getElementById('userFirstName').value = user.firstName;
                document.getElementById('userEmail').value = user.email;
                document.getElementById('userRole').value = user.role;
                document.getElementById('userStatus').value = user.status;
            }
        } else {
            // Mode création
            this.currentEditId = null;
            title.textContent = 'Nouvel utilisateur';
            form.reset();
            document.getElementById('userId').value = '';
        }
        
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
    
    handleUserSubmit(e) {
        e.preventDefault();
        
        const userData = {
            lastName: document.getElementById('userLastName').value,
            firstName: document.getElementById('userFirstName').value,
            email: document.getElementById('userEmail').value,
            role: document.getElementById('userRole').value,
            status: document.getElementById('userStatus').value
        };
        
        if (this.currentEditId) {
            // Mise à jour
            storageManager.updateUser(this.currentEditId, userData);
            showToast('Utilisateur modifié avec succès', 'success');
        } else {
            // Création
            storageManager.addUser(userData);
            showToast('Utilisateur créé avec succès', 'success');
        }
        
        this.loadUsers();
        this.closeModal('userModal');
        this.currentEditId = null;
    }
    
    editUser(userId) {
        this.openUserModal(userId);
    }
    
    deleteUser(userId) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
            storageManager.deleteUser(userId);
            this.loadUsers();
            showToast('Utilisateur supprimé avec succès', 'success');
        }
    }
    
    // ==================== CLIENTS ====================
    
    loadClients() {
        const clients = storageManager.getClients();
        const grid = document.getElementById('clientsGrid');
        if (!grid) return;
        
        if (clients.length === 0) {
            grid.innerHTML = `
                <div class="col-span-3 text-center py-12">
                    <i class="fas fa-building text-4xl text-gray-400 mb-4"></i>
                    <p class="text-gray-600 dark:text-gray-300">Aucun client inscrit</p>
                </div>
            `;
            return;
        }
        
        grid.innerHTML = clients.map(client => `
            <div class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow border border-gray-200 dark:border-gray-700 hover-card">
                <div class="flex items-center mb-4">
                    <div class="w-12 h-12 ${client.type === 'Premium' ? 'bg-yellow-100 dark:bg-yellow-900/30' : 'bg-blue-100 dark:bg-blue-900/30'} rounded-lg flex items-center justify-center mr-4">
                        <i class="fas fa-building ${client.type === 'Premium' ? 'text-yellow-500' : 'text-blue-500'}"></i>
                    </div>
                    <div>
                        <h3 class="font-bold text-gray-800 dark:text-white">${client.company}</h3>
                        <p class="text-sm text-gray-500 dark:text-gray-400">${client.sector}</p>
                    </div>
                </div>
                <div class="space-y-2 mb-4">
                    <div class="flex items-center text-sm">
                        <i class="fas fa-user text-gray-400 mr-2 w-4"></i>
                        <span class="text-gray-600 dark:text-gray-300">${client.contact}</span>
                    </div>
                    <div class="flex items-center text-sm">
                        <i class="fas fa-envelope text-gray-400 mr-2 w-4"></i>
                        <span class="text-gray-600 dark:text-gray-300">${client.email}</span>
                    </div>
                    <div class="flex items-center text-sm">
                        <i class="fas fa-calendar text-gray-400 mr-2 w-4"></i>
                        <span class="text-gray-600 dark:text-gray-300">Membre depuis: ${new Date(client.joinDate).getFullYear()}</span>
                    </div>
                </div>
                <div class="flex justify-between items-center">
                    <span class="status-badge status-${client.status.toLowerCase()}">
                        ${client.status}
                    </span>
                    <span class="text-sm font-medium ${client.type === 'Premium' ? 'text-yellow-500' : 'text-gray-500'}">
                        ${client.type}
                    </span>
                </div>
                <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-2">
                    <button onclick="crudManager.editClient('${client.id}')" 
                            class="text-primary hover:text-primary-dark text-sm"
                            title="Modifier">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="crudManager.deleteClient('${client.id}')" 
                            class="text-red-500 hover:text-red-700 text-sm"
                            title="Supprimer">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    openClientModal(clientId = null) {
        const modal = document.getElementById('clientModal');
        const title = document.getElementById('clientModalTitle');
        const form = document.getElementById('clientForm');
        
        if (clientId) {
            // Mode édition
            this.currentEditId = clientId;
            const client = storageManager.getClients().find(c => c.id === clientId);
            if (client) {
                title.textContent = 'Modifier le client';
                document.getElementById('clientId').value = client.id;
                document.getElementById('clientCompany').value = client.company;
                document.getElementById('clientSector').value = client.sector;
                document.getElementById('clientContact').value = client.contact;
                document.getElementById('clientEmail').value = client.email;
                document.getElementById('clientJoinDate').value = client.joinDate;
                document.getElementById('clientStatus').value = client.status;
                document.getElementById('clientType').value = client.type;
            }
        } else {
            // Mode création
            this.currentEditId = null;
            title.textContent = 'Nouveau client';
            form.reset();
            document.getElementById('clientId').value = '';
            document.getElementById('clientJoinDate').value = new Date().toISOString().split('T')[0];
        }
        
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
    
    handleClientSubmit(e) {
        e.preventDefault();
        
        const clientData = {
            company: document.getElementById('clientCompany').value,
            sector: document.getElementById('clientSector').value,
            contact: document.getElementById('clientContact').value,
            email: document.getElementById('clientEmail').value,
            joinDate: document.getElementById('clientJoinDate').value,
            status: document.getElementById('clientStatus').value,
            type: document.getElementById('clientType').value
        };
        
        if (this.currentEditId) {
            // Mise à jour
            storageManager.updateClient(this.currentEditId, clientData);
            showToast('Client modifié avec succès', 'success');
        } else {
            // Création
            storageManager.addClient(clientData);
            showToast('Client créé avec succès', 'success');
        }
        
        this.loadClients();
        this.closeModal('clientModal');
        this.currentEditId = null;
    }
    
    editClient(clientId) {
        this.openClientModal(clientId);
    }
    
    deleteClient(clientId) {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
            storageManager.deleteClient(clientId);
            this.loadClients();
            showToast('Client supprimé avec succès', 'success');
        }
    }
    
    // ==================== ANNONCES ====================
    
    loadAnnouncements() {
        const announcements = storageManager.getAnnouncements().sort((a, b) => 
            new Date(b.date) - new Date(a.date)
        );
        
        const container = document.getElementById('announcementsList');
        if (!container) return;
        
        if (announcements.length === 0) {
            container.innerHTML = `
                <div class="text-center py-12">
                    <i class="fas fa-bullhorn text-4xl text-gray-400 mb-4"></i>
                    <p class="text-gray-600 dark:text-gray-300">Aucune annonce disponible</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = announcements.map(announcement => {
            const typeConfig = {
                info: { icon: 'wrench', color: 'blue', badge: 'Info' },
                warning: { icon: 'exclamation-triangle', color: 'yellow', badge: 'Avertissement' },
                danger: { icon: 'exclamation-triangle', color: 'red', badge: 'Urgent' },
                success: { icon: 'shield-alt', color: 'green', badge: 'Nouveau' }
            }[announcement.type] || { icon: 'bullhorn', color: 'gray', badge: 'Info' };
            
            return `
                <div class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow border border-gray-200 dark:border-gray-700 hover-card">
                    <div class="flex items-start justify-between mb-4">
                        <div>
                            <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-2">
                                <i class="fas fa-${typeConfig.icon} text-${typeConfig.color}-500 mr-2"></i>
                                ${announcement.title}
                            </h3>
                            <p class="text-sm text-gray-500 dark:text-gray-400">
                                <i class="fas fa-calendar-alt mr-1"></i> 
                                ${new Date(announcement.date).toLocaleDateString('fr-FR')}
                            </p>
                        </div>
                        <span class="bg-${typeConfig.color}-100 text-${typeConfig.color}-800 text-xs px-3 py-1 rounded-full">
                            ${typeConfig.badge}
                        </span>
                    </div>
                    <p class="text-gray-600 dark:text-gray-300 mb-4 whitespace-pre-line">
                        ${announcement.content}
                    </p>
                    <div class="flex justify-between items-center">
                        <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
                            <i class="fas fa-clock mr-1"></i> 
                            Publié le ${new Date(announcement.createdAt).toLocaleDateString('fr-FR')}
                        </div>
                        <div class="flex space-x-2">
                            <button onclick="crudManager.editAnnouncement('${announcement.id}')" 
                                    class="text-primary hover:text-primary-dark text-sm"
                                    title="Modifier">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="crudManager.deleteAnnouncement('${announcement.id}')" 
                                    class="text-red-500 hover:text-red-700 text-sm"
                                    title="Supprimer">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    openAnnouncementModal(announcementId = null) {
        const modal = document.getElementById('announcementModal');
        const title = document.getElementById('announcementModalTitle');
        const form = document.getElementById('announcementForm');
        
        if (announcementId) {
            // Mode édition
            this.currentEditId = announcementId;
            const announcement = storageManager.getAnnouncements().find(a => a.id === announcementId);
            if (announcement) {
                title.textContent = 'Modifier l\'annonce';
                document.getElementById('announcementId').value = announcement.id;
                document.getElementById('announcementTitle').value = announcement.title;
                document.getElementById('announcementType').value = announcement.type;
                document.getElementById('announcementDate').value = announcement.date;
                document.getElementById('announcementContent').value = announcement.content;
            }
        } else {
            // Mode création
            this.currentEditId = null;
            title.textContent = 'Nouvelle annonce';
            form.reset();
            document.getElementById('announcementId').value = '';
            document.getElementById('announcementDate').value = new Date().toISOString().split('T')[0];
        }
        
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
    
    handleAnnouncementSubmit(e) {
        e.preventDefault();
        
        const announcementData = {
            title: document.getElementById('announcementTitle').value,
            type: document.getElementById('announcementType').value,
            date: document.getElementById('announcementDate').value,
            content: document.getElementById('announcementContent').value
        };
        
        if (this.currentEditId) {
            // Mise à jour
            storageManager.updateAnnouncement(this.currentEditId, announcementData);
            showToast('Annonce modifiée avec succès', 'success');
        } else {
            // Création
            storageManager.addAnnouncement(announcementData);
            showToast('Annonce publiée avec succès', 'success');
        }
        
        this.loadAnnouncements();
        this.closeModal('announcementModal');
        this.currentEditId = null;
    }
    
    editAnnouncement(announcementId) {
        this.openAnnouncementModal(announcementId);
    }
    
    deleteAnnouncement(announcementId) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) {
            storageManager.deleteAnnouncement(announcementId);
            this.loadAnnouncements();
            showToast('Annonce supprimée avec succès', 'success');
        }
    }
    
    // ==================== ALERTES ====================
    
    createNewAlert() {
        const alertData = {
            title: 'Nouvelle alerte de sécurité',
            type: 'warning',
            severity: 'Moyenne',
            status: 'Active',
            description: 'Activité suspecte détectée sur le réseau',
            createdAt: new Date().toISOString()
        };
        
        storageManager.addAlert(alertData);
        storageManager.updateAlertCount();
        showToast('Nouvelle alerte créée', 'warning');
        
        // Si on est sur la page des alertes, recharger
        if (document.getElementById('alerts')?.classList.contains('active')) {
            // Code pour recharger les alertes si la page existe
        }
    }
    
    showNotifications() {
        const alerts = storageManager.getAlerts();
        const activeAlerts = alerts.filter(a => a.status === 'Active');
        
        if (activeAlerts.length === 0) {
            showToast('Aucune notification non lue', 'info');
            return;
        }
        
        let message = `Vous avez ${activeAlerts.length} alerte(s) active(s):\n\n`;
        activeAlerts.forEach((alert, index) => {
            message += `${index + 1}. ${alert.title} (${alert.severity})\n`;
        });
        
        alert(message);
    }
    
    // ==================== RECHERCHE GLOBALE ====================
    
    handleGlobalSearch(e) {
        const term = e.target.value.trim();
        if (term.length < 2) return;
        
        const results = storageManager.searchAll(term);
        if (!results) return;
        
        // Ici vous pourriez afficher les résultats dans un dropdown
        // Pour l'instant, on montre juste un résumé
        const totalResults = 
            results.users.length + 
            results.clients.length + 
            results.announcements.length + 
            results.alerts.length;
        
        if (totalResults > 0) {
            showToast(`${totalResults} résultat(s) trouvé(s)`, 'info');
        }
    }
    
    // ==================== UTILITAIRES ====================
    
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            this.currentEditId = null;
        }
    }
    
    exportData() {
        storageManager.exportData();
        showToast('Données exportées avec succès', 'success');
    }
    
    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            storageManager.importData(file)
                .then(() => {
                    showToast('Données importées avec succès', 'success');
                    this.loadInitialData();
                })
                .catch(error => {
                    showToast(`Erreur: ${error.message}`, 'error');
                });
        };
        
        input.click();
    }
}

// Fonction pour afficher des notifications toast
function showToast(message, type = 'info') {
    // Vérifier si un toast existe déjà
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.className = 'fixed top-4 right-4 z-50 space-y-2';
        document.body.appendChild(toastContainer);
    }
    
    const toast = document.createElement('div');
    const typeClasses = {
        success: 'bg-green-500 text-white',
        error: 'bg-red-500 text-white',
        warning: 'bg-yellow-500 text-white',
        info: 'bg-blue-500 text-white'
    };
    
    toast.className = `px-4 py-3 rounded-lg shadow-lg ${typeClasses[type] || typeClasses.info} animate-fade-in`;
    toast.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'} mr-2"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    // Supprimer automatiquement après 5 secondes
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 5000);
}

// Initialiser le gestionnaire CRUD
const crudManager = new CRUDManager();

// Fonctions globales accessibles depuis HTML
function openUserModal(userId = null) {
    crudManager.openUserModal(userId);
}

function openClientModal(clientId = null) {
    crudManager.openClientModal(clientId);
}

function openAnnouncementModal(announcementId = null) {
    crudManager.openAnnouncementModal(announcementId);
}

function closeModal(modalId) {
    crudManager.closeModal(modalId);
}