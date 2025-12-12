// Gestion du Local Storage pour DataSecure Dashboard

class LocalStorageManager {
    constructor() {
        this.keys = {
            USERS: 'datasecure_users',
            CLIENTS: 'datasecure_clients',
            ANNOUNCEMENTS: 'datasecure_announcements',
            ALERTS: 'datasecure_alerts',
            SETTINGS: 'datasecure_settings',
            ACTIVITY: 'datasecure_activity'
        };
        
        this.initializeDefaultData();
    }
    
    // Initialiser avec des données par défaut si nécessaire
    initializeDefaultData() {
        // Utilisateurs par défaut
        if (!this.getItem(this.keys.USERS)) {
            const defaultUsers = [
                {
                    id: '1',
                    lastName: 'AMOUSSOU',
                    firstName: 'Josias',
                    email: 'josias@datasecure.bj',
                    role: 'Admin',
                    status: 'Actif',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    lastName: 'YNOUSSA',
                    firstName: 'Moufid',
                    email: 'moufid@datasecure.bj',
                    role: 'Analyste',
                    status: 'Actif',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '3',
                    lastName: 'LITCHOU-AGBO',
                    firstName: 'Mery',
                    email: 'mery@datasecure.bj',
                    role: 'Client',
                    status: 'Actif',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '4',
                    lastName: 'DOUNWIROU BA',
                    firstName: 'Merveille',
                    email: 'merveille@datasecure.bj',
                    role: 'Support',
                    status: 'Actif',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '5',
                    lastName: 'ESGIS',
                    firstName: 'Admin',
                    email: 'esgis@gmail.com',
                    role: 'Super Admin',
                    status: 'Actif',
                    createdAt: new Date().toISOString()
                }
            ];
            this.setItem(this.keys.USERS, defaultUsers);
        }
        
        // Clients par défaut
        if (!this.getItem(this.keys.CLIENTS)) {
            const defaultClients = [
                {
                    id: '1',
                    company: 'Acme Corporation',
                    sector: 'Finance',
                    contact: 'Laura P.',
                    email: 'laura@acme.com',
                    joinDate: '2023-01-15',
                    status: 'Actif',
                    type: 'Premium',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    company: 'MediCare Plus',
                    sector: 'Santé',
                    contact: 'Dr. Marc D.',
                    email: 'contact@medicare.bj',
                    joinDate: '2024-03-20',
                    status: 'Actif',
                    type: 'Premium',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '3',
                    company: 'Université Tech',
                    sector: 'Éducation',
                    contact: 'Prof. Hélène R.',
                    email: 'helene@untech.bj',
                    joinDate: '2023-06-10',
                    status: 'Actif',
                    type: 'Standard',
                    createdAt: new Date().toISOString()
                }
            ];
            this.setItem(this.keys.CLIENTS, defaultClients);
        }
        
        // Annonces par défaut
        if (!this.getItem(this.keys.ANNOUNCEMENTS)) {
            const defaultAnnouncements = [
                {
                    id: '1',
                    title: 'Maintenance planifiée',
                    type: 'info',
                    date: '2025-12-15',
                    content: 'Une maintenance planifiée est prévue pour améliorer la stabilité de nos serveurs. Le service pourrait être temporairement indisponible pendant cette période.',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    title: 'Nouvelle fonctionnalité : Authentification à 2 facteurs',
                    type: 'success',
                    date: '2025-12-10',
                    content: 'Nous avons ajouté l\'authentification à deux facteurs pour renforcer la sécurité de vos comptes. Activez-la dès maintenant dans vos paramètres de sécurité.',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '3',
                    title: 'Alerte phishing active',
                    type: 'danger',
                    date: '2025-12-09',
                    content: 'Une campagne de phishing ciblant nos clients a été détectée. Soyez vigilants face aux emails suspects et vérifiez toujours l\'expéditeur avant de cliquer sur des liens.',
                    createdAt: new Date().toISOString()
                }
            ];
            this.setItem(this.keys.ANNOUNCEMENTS, defaultAnnouncements);
        }
        
        // Alertes par défaut
        if (!this.getItem(this.keys.ALERTS)) {
            const defaultAlerts = [
                {
                    id: '1',
                    title: 'Tentative de connexion suspecte',
                    type: 'warning',
                    severity: 'Haute',
                    status: 'Active',
                    description: 'Plusieurs tentatives de connexion échouées détectées sur le compte admin@entreprise.com',
                    createdAt: new Date().toISOString()
                }
            ];
            this.setItem(this.keys.ALERTS, defaultAlerts);
        }
    }
    
    // Méthodes génériques
    getItem(key) {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    }
    
    setItem(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }
    
    removeItem(key) {
        localStorage.removeItem(key);
    }
    
    // Méthodes spécifiques pour les utilisateurs
    getUsers() {
        return this.getItem(this.keys.USERS) || [];
    }
    
    saveUsers(users) {
        this.setItem(this.keys.USERS, users);
    }
    
    addUser(user) {
        const users = this.getUsers();
        user.id = this.generateId();
        user.createdAt = new Date().toISOString();
        users.push(user);
        this.saveUsers(users);
        this.logActivity('USER_CREATED', `Création de l'utilisateur ${user.email}`);
        return user;
    }
    
    updateUser(id, userData) {
        const users = this.getUsers();
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            users[index] = { ...users[index], ...userData, updatedAt: new Date().toISOString() };
            this.saveUsers(users);
            this.logActivity('USER_UPDATED', `Mise à jour de l'utilisateur ${userData.email}`);
            return users[index];
        }
        return null;
    }
    
    deleteUser(id) {
        const users = this.getUsers();
        const user = users.find(u => u.id === id);
        const filteredUsers = users.filter(u => u.id !== id);
        this.saveUsers(filteredUsers);
        if (user) {
            this.logActivity('USER_DELETED', `Suppression de l'utilisateur ${user.email}`);
        }
        return filteredUsers;
    }
    
    // Méthodes spécifiques pour les clients
    getClients() {
        return this.getItem(this.keys.CLIENTS) || [];
    }
    
    saveClients(clients) {
        this.setItem(this.keys.CLIENTS, clients);
    }
    
    addClient(client) {
        const clients = this.getClients();
        client.id = this.generateId();
        client.createdAt = new Date().toISOString();
        clients.push(client);
        this.saveClients(clients);
        this.logActivity('CLIENT_CREATED', `Création du client ${client.company}`);
        return client;
    }
    
    updateClient(id, clientData) {
        const clients = this.getClients();
        const index = clients.findIndex(c => c.id === id);
        if (index !== -1) {
            clients[index] = { ...clients[index], ...clientData, updatedAt: new Date().toISOString() };
            this.saveClients(clients);
            this.logActivity('CLIENT_UPDATED', `Mise à jour du client ${clientData.company}`);
            return clients[index];
        }
        return null;
    }
    
    deleteClient(id) {
        const clients = this.getClients();
        const client = clients.find(c => c.id === id);
        const filteredClients = clients.filter(c => c.id !== id);
        this.saveClients(filteredClients);
        if (client) {
            this.logActivity('CLIENT_DELETED', `Suppression du client ${client.company}`);
        }
        return filteredClients;
    }
    
    // Méthodes spécifiques pour les annonces
    getAnnouncements() {
        return this.getItem(this.keys.ANNOUNCEMENTS) || [];
    }
    
    saveAnnouncements(announcements) {
        this.setItem(this.keys.ANNOUNCEMENTS, announcements);
    }
    
    addAnnouncement(announcement) {
        const announcements = this.getAnnouncements();
        announcement.id = this.generateId();
        announcement.createdAt = new Date().toISOString();
        announcements.push(announcement);
        this.saveAnnouncements(announcements);
        this.logActivity('ANNOUNCEMENT_CREATED', `Création de l'annonce "${announcement.title}"`);
        return announcement;
    }
    
    updateAnnouncement(id, announcementData) {
        const announcements = this.getAnnouncements();
        const index = announcements.findIndex(a => a.id === id);
        if (index !== -1) {
            announcements[index] = { ...announcements[index], ...announcementData, updatedAt: new Date().toISOString() };
            this.saveAnnouncements(announcements);
            this.logActivity('ANNOUNCEMENT_UPDATED', `Mise à jour de l'annonce "${announcementData.title}"`);
            return announcements[index];
        }
        return null;
    }
    
    deleteAnnouncement(id) {
        const announcements = this.getAnnouncements();
        const announcement = announcements.find(a => a.id === id);
        const filteredAnnouncements = announcements.filter(a => a.id !== id);
        this.saveAnnouncements(filteredAnnouncements);
        if (announcement) {
            this.logActivity('ANNOUNCEMENT_DELETED', `Suppression de l'annonce "${announcement.title}"`);
        }
        return filteredAnnouncements;
    }
    
    // Méthodes pour les alertes
    getAlerts() {
        return this.getItem(this.keys.ALERTS) || [];
    }
    
    saveAlerts(alerts) {
        this.setItem(this.keys.ALERTS, alerts);
    }
    
    addAlert(alert) {
        const alerts = this.getAlerts();
        alert.id = this.generateId();
        alert.createdAt = new Date().toISOString();
        alerts.push(alert);
        this.saveAlerts(alerts);
        this.updateAlertCount();
        return alert;
    }
    
    // Méthodes utilitaires
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    
    logActivity(type, description) {
        const activities = this.getItem(this.keys.ACTIVITY) || [];
        activities.unshift({
            id: this.generateId(),
            type,
            description,
            timestamp: new Date().toISOString(),
            user: this.getCurrentUserEmail()
        });
        
        // Garder seulement les 100 dernières activités
        if (activities.length > 100) {
            activities.pop();
        }
        
        this.setItem(this.keys.ACTIVITY, activities);
    }
    
    getCurrentUserEmail() {
        return document.getElementById('currentUserEmail')?.textContent || 'esgis@gmail.com';
    }
    
    updateAlertCount() {
        const alerts = this.getAlerts();
        const activeAlerts = alerts.filter(a => a.status === 'Active');
        const alertCountElement = document.getElementById('alertCount');
        if (alertCountElement) {
            alertCountElement.textContent = activeAlerts.length;
        }
    }
    
    // Recherche globale
    searchAll(term) {
        if (!term.trim()) return null;
        
        const results = {
            users: [],
            clients: [],
            announcements: [],
            alerts: []
        };
        
        const searchTerm = term.toLowerCase();
        
        // Recherche dans les utilisateurs
        const users = this.getUsers();
        results.users = users.filter(user => 
            user.firstName.toLowerCase().includes(searchTerm) ||
            user.lastName.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm) ||
            user.role.toLowerCase().includes(searchTerm)
        );
        
        // Recherche dans les clients
        const clients = this.getClients();
        results.clients = clients.filter(client =>
            client.company.toLowerCase().includes(searchTerm) ||
            client.contact.toLowerCase().includes(searchTerm) ||
            client.email.toLowerCase().includes(searchTerm) ||
            client.sector.toLowerCase().includes(searchTerm)
        );
        
        // Recherche dans les annonces
        const announcements = this.getAnnouncements();
        results.announcements = announcements.filter(announcement =>
            announcement.title.toLowerCase().includes(searchTerm) ||
            announcement.content.toLowerCase().includes(searchTerm)
        );
        
        // Recherche dans les alertes
        const alerts = this.getAlerts();
        results.alerts = alerts.filter(alert =>
            alert.title.toLowerCase().includes(searchTerm) ||
            alert.description.toLowerCase().includes(searchTerm)
        );
        
        return results;
    }
    
    // Export des données
    exportData() {
        const data = {
            users: this.getUsers(),
            clients: this.getClients(),
            announcements: this.getAnnouncements(),
            alerts: this.getAlerts(),
            settings: this.getItem(this.keys.SETTINGS),
            activity: this.getItem(this.keys.ACTIVITY),
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `datasecure-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    // Import des données
    importData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    
                    // Valider les données
                    if (data.users && Array.isArray(data.users)) {
                        this.setItem(this.keys.USERS, data.users);
                    }
                    if (data.clients && Array.isArray(data.clients)) {
                        this.setItem(this.keys.CLIENTS, data.clients);
                    }
                    if (data.announcements && Array.isArray(data.announcements)) {
                        this.setItem(this.keys.ANNOUNCEMENTS, data.announcements);
                    }
                    if (data.alerts && Array.isArray(data.alerts)) {
                        this.setItem(this.keys.ALERTS, data.alerts);
                    }
                    
                    this.logActivity('DATA_IMPORTED', 'Importation des données terminée');
                    resolve(true);
                } catch (error) {
                    reject(new Error('Format de fichier invalide'));
                }
            };
            reader.onerror = () => reject(new Error('Erreur de lecture du fichier'));
            reader.readAsText(file);
        });
    }
}

// Initialiser le gestionnaire de stockage local
const storageManager = new LocalStorageManager();