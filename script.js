// Main initialization
document.addEventListener('DOMContentLoaded', () => {
  initializeApplication();
});

/**
 * Initialize all application functionality
 */
function initializeApplication() {
  setupDarkModeToggle();
  setupAuthentication();
  setupLogout();
  setupDashboard();
  setupProjectManagement();
  setupEmployeeManagement();
  setupModals();
  setupImageUploads();
  setupViewToggles();
  setupCheckboxSelectors();
  setupFormTabs();
  initializeCharts();
  setupDatePickers();
}

/**
 * Dark Mode Toggle
 */
function setupDarkModeToggle() {
  const darkModeToggle = document.getElementById('darkModeToggleAdmin');
  if (!darkModeToggle) return;

  const adminBody = document.body;
  const savedTheme = localStorage.getItem('adminTheme');
  
  if (savedTheme === 'dark') {
    adminBody.classList.add('dark-mode');
    darkModeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
  }

  darkModeToggle.addEventListener('click', () => {
    adminBody.classList.toggle('dark-mode');
    const isDarkMode = adminBody.classList.contains('dark-mode');
    
    localStorage.setItem('adminTheme', isDarkMode ? 'dark' : 'light');
    const icon = darkModeToggle.querySelector('i');
    icon.classList.toggle('fa-sun', isDarkMode);
    icon.classList.toggle('fa-moon', !isDarkMode);
  });
}

/**
 * Authentication Setup
 */
function setupAuthentication() {
  const loginForm = document.getElementById('adminLoginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
}

function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  // Demo authentication - replace with real auth in production
  if (username === 'qwerty' && password === '123456') {
    window.location.href = 'dashboard.html';
  } else {
    document.getElementById('loginMessage').textContent = 'Invalid credentials';
  }
}

/**
 * Logout Functionality
 */
function setupLogout() {
  const logoutButtons = document.querySelectorAll('.logout-btn, #headerLogout');
  
  logoutButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      performLogout();
    });
  });
}

async function performLogout() {
  try {
    // Clear client-side storage
    localStorage.clear();
    sessionStorage.clear();
    
    // Invalidate server session
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include' // Important for cookie-based auth
    });
    
    if (response.ok) {
      redirectToLogin();
    } else {
      console.error('Logout failed');
      redirectToLogin(); // Still redirect even if API fails
    }
  } catch (error) {
    console.error('Logout error:', error);
    redirectToLogin();
  }
}

function redirectToLogin() {
  // Clear any pending state
  window.history.replaceState(null, null, window.location.href);
  
  // Redirect to login page
  window.location.href = 'login.html';
}

/**
 * Dashboard Setup
 */
function setupDashboard() {
  loadDashboardData();
  setupSearchFilter();
  setupNotifications();
}

function loadDashboardData() {
  const updateElement = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  // Mock data - replace with real API calls in production
  setTimeout(() => {
    updateElement('totalProjects', '60');
    updateElement('completedProjects', '42');
    updateElement('newLeads', '15');
    updateElement('pendingReviews', '5');
    updateElement('activeProjects', '18');
    updateElement('overdueTasks', '7');
    updateElement('teamMembers', '24');
    updateElement('projectCompletion', '78%');
  }, 500);
}

/**
 * Search Filter Setup
 */
function setupSearchFilter() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    const filter = searchInput.value.toLowerCase();
    // For demo, just log the filter value
    console.log('Search filter:', filter);
    // Implement actual filtering logic as needed
  });
}

/**
 * Notifications Setup
 */
function setupNotifications() {
  const clearBtn = document.getElementById('clearNotificationsBtn');
  const notificationsList = document.querySelector('.notifications-list');
  if (!clearBtn || !notificationsList) return;

  clearBtn.addEventListener('click', () => {
    notificationsList.innerHTML = '<p>No new notifications.</p>';
  });
}

/**
 * Project Management
 */
function setupProjectManagement() {
  const addProjectBtn = document.getElementById('addProjectBtn');
  if (addProjectBtn) {
    addProjectBtn.addEventListener('click', () => {
      document.getElementById('addProjectModal').style.display = 'block';
    });
  }

  // Project form submission
  const projectForm = document.getElementById('projectForm');
  if (projectForm) {
    projectForm.addEventListener('submit', function(e) {
      e.preventDefault();
      // Handle form submission to backend
      alert('Project saved successfully!');
      closeModal('addProjectModal');
      this.reset();
    });
  }

  // Milestone functionality
  const addMilestoneBtn = document.querySelector('.btn-add-milestone');
  if (addMilestoneBtn) {
    addMilestoneBtn.addEventListener('click', addMilestone);
  }
}

function addMilestone() {
  const milestonesContainer = document.querySelector('.milestones-container');
  const milestoneInput = document.createElement('div');
  milestoneInput.className = 'milestone-input';
  milestoneInput.innerHTML = `
    <input type="text" placeholder="Milestone name">
    <input type="text" class="datepicker" placeholder="Due date">
    <button type="button" class="btn btn-icon btn-remove">
      <i class="fas fa-times"></i>
    </button>
  `;
  
  milestonesContainer.insertBefore(milestoneInput, this);
  flatpickr(milestoneInput.querySelector('.datepicker'), {
    dateFormat: "Y-m-d",
    allowInput: true
  });
  
  // Add remove functionality
  milestoneInput.querySelector('.btn-remove').addEventListener('click', function() {
    milestoneInput.remove();
  });
}

/**
 * Employee Management
 */
function setupEmployeeManagement() {
  setupEmployeeSelection();
}

function setupEmployeeSelection() {
  const checkboxes = document.querySelectorAll('.employee-checkbox');
  const selectAll = document.getElementById('selectAllEmployees');
  
  if (selectAll) {
    selectAll.addEventListener('change', () => {
      const isChecked = selectAll.checked;
      checkboxes.forEach(checkbox => {
        checkbox.checked = isChecked;
      });
      updateSelectionCount();
    });
  }

  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateSelectionCount);
  });
}

function updateSelectionCount() {
  const selectedCount = document.querySelectorAll('.employee-checkbox:checked').length;
  const countElement = document.getElementById('selectedCount');
  const batchActionsBtn = document.getElementById('batchActions');
  
  if (countElement) countElement.textContent = `${selectedCount} selected`;
  if (batchActionsBtn) batchActionsBtn.disabled = selectedCount === 0;
}

/**
 * Modal Management
 */
function setupModals() {
  // Generic modal setup
  document.querySelectorAll('[data-target]').forEach(btn => {
    const modalId = btn.dataset.target;
    btn.addEventListener('click', () => openModal(modalId));
  });

  document.querySelectorAll('.modal-close, .modal-close-btn').forEach(btn => {
    const modal = btn.closest('.modal');
    btn.addEventListener('click', () => closeModal(modal.id));
  });

  window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
      closeModal(event.target.id);
    }
  });

  // Notification badge
  const notificationBadge = document.querySelector('.notification-badge');
  if (notificationBadge) {
    notificationBadge.addEventListener('click', function() {
      alert('You have 3 new notifications');
      const badgeCount = this.querySelector('.badge-count');
      if (badgeCount) {
        badgeCount.textContent = '0';
        badgeCount.style.backgroundColor = '#6c757d';
      }
    });
  }
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'flex';
    setTimeout(() => {
      modal.style.opacity = '1';
    }, 10);
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.opacity = '0';
    setTimeout(() => {
      modal.style.display = 'none';
    }, 300);
  }
}

/**
 * Image Uploads
 */
function setupImageUploads() {
  setupImageUpload('profilePhoto', 'profilePhotoPreview');
  setupImageUpload('beforeImage', 'beforeImagePreview');
  setupImageUpload('afterImage', 'afterImagePreview');
  setupImageUpload('site-logo', 'logo-preview');
  setupImageUpload('favicon', 'favicon-preview');
}

function setupImageUpload(inputId, previewId) {
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  
  if (!input || !preview) return;
  
  input.addEventListener('change', function() {
    if (this.files && this.files[0]) {
      const reader = new FileReader();
      
      reader.onload = function(e) {
        if (preview.tagName === 'IMG') {
          preview.src = e.target.result;
        } else {
          preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
          preview.style.display = 'block';
        }
      }
      
      reader.readAsDataURL(this.files[0]);
    }
  });
}

/**
 * View Toggles
 */
function setupViewToggles() {
  // Project view toggle
  setupViewToggle('view-options', {
    grid: 'projects-grid-view',
    list: 'table-view',
    kanban: 'kanban-view'
  });

  // Team view toggle
  setupViewToggle('team-view-options', {
    grid: 'team-grid-view',
    table: 'table-view',
    org: 'org-chart-view'
  });
}

function setupViewToggle(containerClass, viewContainers) {
  const container = document.querySelector(`.${containerClass}`);
  if (!container) return;

  const buttons = container.querySelectorAll('.btn-icon');
  const containers = {};
  
  Object.entries(viewContainers).forEach(([key, id]) => {
    containers[key] = document.getElementById(id);
  });

  buttons.forEach(button => {
    button.addEventListener('click', function() {
      const viewType = this.dataset.view;
      
      // Update active button
      buttons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      // Update active view
      Object.values(containers).forEach(container => {
        container?.classList.remove('active-view');
      });
      containers[viewType]?.classList.add('active-view');
    });
  });
}

/**
 * Checkbox Selectors
 */
function setupCheckboxSelectors() {
  setupCheckboxSelector('selectAllProjects', 'project-checkbox', 'selectedProjectsCount', ['bulkEditProjects', 'bulkDeleteProjects']);
  setupCheckboxSelector('selectAllEmployees', 'employee-checkbox', 'selectedCount', ['bulkEditEmployees', 'sendBulkMessage']);
}

function setupCheckboxSelector(selectAllId, itemClass, countId, actionIds) {
  const selectAll = document.getElementById(selectAllId);
  const items = document.querySelectorAll(`.${itemClass}`);
  const countElement = document.getElementById(countId);
  const actionButtons = actionIds.map(id => document.getElementById(id));
  
  if (!selectAll || items.length === 0) return;

  function updateCount() {
    const selected = document.querySelectorAll(`.${itemClass}:checked`).length;
    if (countElement) countElement.textContent = `${selected} selected`;
    
    actionButtons.forEach(btn => {
      if (btn) btn.disabled = selected === 0;
    });
  }

  selectAll.addEventListener('change', function() {
    items.forEach(item => {
      item.checked = this.checked;
    });
    updateCount();
  });

  items.forEach(item => {
    item.addEventListener('change', function() {
      if (selectAll) selectAll.checked = false;
      updateCount();
    });
  });
}

/**
 * Form Tabs
 */
function setupFormTabs() {
  setupTabGroup('form-tabs');
  setupTabGroup('profile-tabs');
  setupTabGroup('settings-tabs');
}

function setupTabGroup(containerClass) {
  const container = document.querySelector(`.${containerClass}`);
  if (!container) return;

  const tabs = container.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const tabId = this.dataset.tab;
      
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      
      // Update active content
      document.querySelectorAll(`.${containerClass} ~ .tab-content`).forEach(content => {
        content.classList.remove('active');
        if (content.id === tabId) {
          content.classList.add('active');
        }
      });
    });
  });
}

/**
 * Charts Initialization
 */
function initializeCharts() {
  // Project Status Chart
  if (document.getElementById('projectStatusChart')) {
    new Chart(document.getElementById('projectStatusChart').getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Completed', 'In Progress', 'Not Started', 'On Hold'],
        datasets: [{
          data: [25, 40, 20, 15],
          backgroundColor: ['#28a745', '#17a2b8', '#6c757d', '#ffc107'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: { legend: { position: 'right' } }
      }
    });
  }

  // Workload Chart
  if (document.getElementById('workloadChart')) {
    new Chart(document.getElementById('workloadChart').getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        datasets: [{
          label: 'Hours Worked',
          data: [6, 7.5, 5.5, 8, 6.5],
          backgroundColor: 'rgba(0, 123, 255, 0.5)',
          borderColor: 'rgba(0, 123, 255, 1)',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, max: 10 } }
      }
    });
  }
}

/**
 * User Dropdown Menu Toggle
 */
const userDropdown = document.getElementById('userDropdown');
if (userDropdown) {
  userDropdown.addEventListener('click', () => {
    userDropdown.classList.toggle('active');
  });
}

/**
 * Export Button Placeholder
 */
const exportBtn = document.getElementById('exportBtn');
if (exportBtn) {
  exportBtn.addEventListener('click', () => {
    alert('Export functionality coming soon!');
  });
}

/**
 * Logout Button Handler
 */
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Logout functionality coming soon!');
  });
}

/**
 * Date Pickers
 */
function setupDatePickers() {
  flatpickr(".datepicker", {
    dateFormat: "Y-m-d",
    allowInput: true
  });
}

/**
 * Refresh Buttons
 */
function setupRefreshButtons() {
  document.querySelectorAll('.refresh-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      this.classList.add('rotating');
      setTimeout(() => {
        this.classList.remove('rotating');
      }, 1000);
    });
  });
}

// Initialize refresh buttons
setupRefreshButtons();

const ctx = document.getElementById('projectStatusChart').getContext('2d');
    const projectStatusChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Completed', 'In Progress', 'Not Started', 'On Hold'],
        datasets: [{
          data: [25, 40, 20, 15],
          backgroundColor: [
            'rgba(40, 167, 69, 0.8)',
            'rgba(23, 162, 184, 0.8)',
            'rgba(108, 117, 125, 0.8)',
            'rgba(255, 193, 7, 0.8)'
          ],
          borderColor: [
            'rgba(40, 167, 69, 1)',
            'rgba(23, 162, 184, 1)',
            'rgba(108, 117, 125, 1)',
            'rgba(255, 193, 7, 1)'
          ],
          borderWidth: 1,
          cutout: '75%'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        animation: {
          animateScale: true,
          animateRotate: true
        }
      }
    });

document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.counter');
  const animationDuration = 2000;
  
  counters.forEach(counter => {
    const targetText = counter.innerText.trim();
    const isPercent = targetText.endsWith('%');
    const target = isPercent ? parseInt(targetText.slice(0, -1)) : parseInt(targetText);
    const step = target / (animationDuration / 16);
    let current = 0;
    
    const updateCounter = () => {
      current += step;
      if (current < target) {
        counter.innerText = isPercent ? Math.ceil(current) + '%' : Math.ceil(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.innerText = targetText;
      }
    };
    
    updateCounter();
  });
});
