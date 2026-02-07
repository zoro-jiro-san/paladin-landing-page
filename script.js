// Paladin Landing Page - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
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

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Mobile navigation toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks2 = document.querySelector('.nav-links');
    
    if (navToggle && navLinks2) {
        navToggle.addEventListener('click', function() {
            navLinks2.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Agent network animation
    animateAgentNetwork();

    // Code tab switching
    setupCodeTabs();

    // Intersection observer for animations
    setupScrollAnimations();
});

// Copy Program ID to clipboard
function copyProgramId() {
    const programId = '4nsD1dKtbA9CpxD5vyN2eVQX7LhvxEWdxPyQJ5r83Kf5';
    navigator.clipboard.writeText(programId).then(function() {
        // Show copy feedback
        const copyBtn = document.querySelector('.copy-btn');
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i>';
        copyBtn.style.color = '#14F195';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
            copyBtn.style.color = '';
        }, 2000);
    }).catch(function(err) {
        console.error('Could not copy text: ', err);
        // Fallback: select the text
        const range = document.createRange();
        const selection = window.getSelection();
        range.selectNodeContents(document.querySelector('.program-id code'));
        selection.removeAllRanges();
        selection.addRange(range);
    });
}

// Demo terminal simulation
function runDemo() {
    const terminal = document.getElementById('terminal-output');
    const runBtn = document.querySelector('.run-demo-btn');
    
    // Disable button
    runBtn.disabled = true;
    runBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Running...';
    
    // Clear terminal
    terminal.innerHTML = '<div class="terminal-line">$ npm run demo</div>';
    
    const demoSteps = [
        { delay: 500, text: '🚀 Paladin Multi-Agent Demo Starting...', type: 'success' },
        { delay: 1000, text: '📝 Initializing 5 agent wallets...', type: 'comment' },
        { delay: 1500, text: '✅ Alice wallet created: 8x7K...9mP3', type: 'success' },
        { delay: 2000, text: '✅ Bob wallet created: 5nR9...7kL2', type: 'success' },
        { delay: 2500, text: '✅ Charlie wallet created: 2mT4...8wQ6', type: 'success' },
        { delay: 3000, text: '✅ Diana wallet created: 9pL3...5rN1', type: 'success' },
        { delay: 3500, text: '✅ Eve wallet created: 7qM8...3tH9', type: 'success' },
        { delay: 4000, text: '🔌 Setting up plugins...', type: 'comment' },
        { delay: 4500, text: '✅ DailyLimit plugin: 10 SOL/day', type: 'success' },
        { delay: 5000, text: '✅ Whitelist plugin: 3 addresses', type: 'success' },
        { delay: 5500, text: '✅ RateLimit plugin: 5 tx/min', type: 'success' },
        { delay: 6000, text: '💸 Executing transfer chain A→B→C→D→E...', type: 'comment' },
        { delay: 6500, text: '✅ Alice → Bob: 1 SOL (tx: 2x4K...8mL)', type: 'success' },
        { delay: 7000, text: '✅ Bob → Charlie: 0.8 SOL (tx: 5nR9...7kL)', type: 'success' },
        { delay: 7500, text: '✅ Charlie → Diana: 0.6 SOL (tx: 8mT4...2wQ)', type: 'success' },
        { delay: 8000, text: '✅ Diana → Eve: 0.4 SOL (tx: 1pL3...9rN)', type: 'success' },
        { delay: 8500, text: '📊 Demo completed successfully!', type: 'success' },
        { delay: 9000, text: '📈 Metrics: 23 transactions, 47s execution, $0.01 fees', type: 'comment' },
        { delay: 9500, text: '🔍 View all transactions on Solana Explorer', type: 'comment' },
        { delay: 10000, text: '🎉 Ready for production! Try it yourself.', type: 'success' }
    ];
    
    demoSteps.forEach(step => {
        setTimeout(() => {
            const line = document.createElement('div');
            line.className = `terminal-line ${step.type}`;
            line.textContent = step.text;
            terminal.appendChild(line);
            terminal.scrollTop = terminal.scrollHeight;
        }, step.delay);
    });
    
    // Re-enable button after demo
    setTimeout(() => {
        runBtn.disabled = false;
        runBtn.innerHTML = '<i class="fas fa-redo"></i> Run Again';
    }, 10500);
}

// Code tab functionality
function showCode(tabName) {
    // Hide all code blocks
    const codeBlocks = document.querySelectorAll('.code-block');
    codeBlocks.forEach(block => {
        block.classList.remove('active');
    });
    
    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.code-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected code block
    const targetBlock = document.getElementById(`code-${tabName}`);
    if (targetBlock) {
        targetBlock.classList.add('active');
    }
    
    // Add active class to clicked tab
    const targetTab = document.querySelector(`[onclick="showCode('${tabName}')"]`);
    if (targetTab) {
        targetTab.classList.add('active');
    }
}

// Setup code tabs
function setupCodeTabs() {
    const tabs = document.querySelectorAll('.code-tab');
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', function() {
            const tabNames = ['initialize', 'transfer', 'plugin', 'verify'];
            showCode(tabNames[index]);
        });
    });
}

// Agent network animation
function animateAgentNetwork() {
    const agents = document.querySelectorAll('.agent-node');
    
    if (agents.length === 0) return;
    
    let currentAgent = 0;
    
    function activateNext() {
        // Remove active class from all agents
        agents.forEach(agent => agent.classList.remove('active'));
        
        // Add active class to current agent
        agents[currentAgent].classList.add('active');
        
        // Move to next agent
        currentAgent = (currentAgent + 1) % agents.length;
    }
    
    // Initial activation
    activateNext();
    
    // Rotate every 2 seconds
    setInterval(activateNext, 2000);
    
    // Add click handlers
    agents.forEach((agent, index) => {
        agent.addEventListener('click', function() {
            currentAgent = index;
            activateNext();
        });
    });
}

// Scroll animations
function setupScrollAnimations() {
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
    
    // Animate feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Animate doc cards
    const docCards = document.querySelectorAll('.doc-card');
    docCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Animate architecture layers
    const archLayers = document.querySelectorAll('.arch-layer');
    archLayers.forEach((layer, index) => {
        layer.style.opacity = '0';
        layer.style.transform = 'translateX(-30px)';
        layer.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        observer.observe(layer);
    });
}

// Performance optimization: Debounced scroll handler
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add some interactive polish
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add copy animation to program ID
    const programIdCode = document.querySelector('.program-id code');
    if (programIdCode) {
        programIdCode.addEventListener('click', copyProgramId);
        programIdCode.style.cursor = 'pointer';
        programIdCode.title = 'Click to copy';
    }
    
    // Add loading animation to external links
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening...';
            setTimeout(() => {
                this.innerHTML = originalText;
            }, 2000);
        });
    });
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        // Easter egg: Make all agents dance
        const agents = document.querySelectorAll('.agent-node');
        agents.forEach((agent, index) => {
            setTimeout(() => {
                agent.style.animation = 'bounce 0.5s ease-in-out';
                setTimeout(() => {
                    agent.style.animation = '';
                }, 500);
            }, index * 100);
        });
        
        // Reset the code
        konamiCode = [];
        
        // Show a fun message
        const terminal = document.getElementById('terminal-output');
        if (terminal) {
            terminal.innerHTML += '<div class="terminal-line success">🎉 Konami Code activated! Agents are dancing!</div>';
        }
    }
});

// CSS for bounce animation
const style = document.createElement('style');
style.textContent = `
@keyframes bounce {
    0%, 20%, 60%, 100% {
        transform: translateY(0);
    }
    40% {
        transform: translateY(-20px);
    }
    80% {
        transform: translateY(-10px);
    }
}
`;
document.head.appendChild(style);