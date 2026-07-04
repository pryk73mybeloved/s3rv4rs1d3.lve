// Authentication System
const VALID_CREDENTIALS = {
    username: 'user',
    password: 'password'
};

let currentUser = null;

function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Validate credentials
    if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
        currentUser = username;
        showDashboard();
        document.getElementById('loginForm').reset();
    } else {
        alert('Invalid credentials. Please try again.');
    }
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        currentUser = null;
        document.getElementById('loginSection').classList.add('active');
        document.getElementById('dashboardSection').classList.remove('active');
        document.getElementById('output').innerHTML = '';
    }
}

function showDashboard() {
    document.getElementById('loginSection').classList.remove('active');
    document.getElementById('dashboardSection').classList.add('active');
    document.getElementById('welcomeUser').textContent = currentUser;
}

// Dashboard Functions
function addOutput(message, type = 'info') {
    const output = document.getElementById('output');
    const timestamp = new Date().toLocaleTimeString();
    const messageElement = document.createElement('div');
    messageElement.className = 'output-message';
    
    let prefix = '';
    switch(type) {
        case 'success':
            prefix = '[✓] ';
            break;
        case 'error':
            prefix = '[✗] ';
            break;
        case 'info':
            prefix = '[i] ';
            break;
        case 'warning':
            prefix = '[!] ';
            break;
        default:
            prefix = '> ';
    }
    
    messageElement.textContent = `${timestamp} ${prefix}${message}`;
    output.appendChild(messageElement);
    output.scrollTop = output.scrollHeight;
}

function runCode() {
    addOutput('Executing code...', 'info');
    
    // Simulate code execution
    setTimeout(() => {
        addOutput('Code executed successfully!', 'success');
        addOutput('Result: Process completed', 'info');
    }, 500);
}

function clearOutput() {
    const output = document.getElementById('output');
    output.innerHTML = '';
    addOutput('Output cleared.', 'warning');
}

function actionR6() {
    addOutput('R6 Action: Initializing report generation...', 'info');
    
    setTimeout(() => {
        addOutput('Generating report...', 'info');
        setTimeout(() => {
            addOutput('Report generated successfully!', 'success');
            addOutput('Lines processed: 1,234', 'info');
            addOutput('Errors: 0', 'success');
        }, 800);
    }, 500);
}

function actionRE() {
    addOutput('RE Action: Starting resource evaluation...', 'info');
    
    setTimeout(() => {
        addOutput('Evaluating resources...', 'info');
        setTimeout(() => {
            addOutput('CPU Usage: 45%', 'info');
            addOutput('Memory Usage: 62%', 'info');
            addOutput('Disk Usage: 38%', 'info');
            addOutput('Evaluation complete!', 'success');
        }, 800);
    }, 500);
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', function() {
    // Focus on username field for better UX
    document.getElementById('username').focus();
    
    // Allow Enter key to submit login form
    document.getElementById('loginForm').addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            handleLogin(event);
        }
    });
});
