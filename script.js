/**
 * Almadrassa API Documentation - JavaScript
 */

// ============================================
// DOM Elements
// ============================================
const sidebar = document.getElementById('sidebar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const searchInput = document.getElementById('searchInput');
const navItems = document.querySelectorAll('.nav-items li a');
const contentSections = document.querySelectorAll('.content-section');

// ============================================
// Mobile Menu
// ============================================
mobileMenuToggle?.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024) {
        if (!sidebar.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    }
});

// ============================================
// Navigation
// ============================================

/**
 * Toggle navigation section (expand/collapse)
 */
function toggleSection(sectionId) {
    const section = document.getElementById(sectionId);
    const button = section.previousElementSibling;

    // Toggle the section
    section.classList.toggle('show');
    button.classList.toggle('active');
}

/**
 * Show specific content section
 */
function showContent(sectionId) {
    // Hide all sections
    contentSections.forEach(section => {
        section.classList.remove('active');
    });

    // Show the target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update active state in navigation
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
        }
    });

    // Close mobile sidebar
    if (window.innerWidth <= 1024) {
        sidebar.classList.remove('open');
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update URL hash
    history.pushState(null, null, `#${sectionId}`);
}

// Handle initial hash on page load
function handleInitialHash() {
    const hash = window.location.hash.slice(1);
    if (hash) {
        showContent(hash);

        // Expand parent section if needed
        const link = document.querySelector(`a[href="#${hash}"]`);
        if (link) {
            const navSection = link.closest('.nav-section');
            const navItemsList = navSection?.querySelector('.nav-items');
            const button = navSection?.querySelector('.nav-section-title');
            if (navItemsList && !navItemsList.classList.contains('show')) {
                navItemsList.classList.add('show');
                button?.classList.add('active');
            }
        }
    }
}

// ============================================
// Endpoint Cards
// ============================================

/**
 * Toggle endpoint details (expand/collapse)
 */
function toggleEndpoint(button) {
    const card = button.closest('.endpoint-card');
    const details = card.querySelector('.endpoint-details');

    button.classList.toggle('expanded');

    if (details) {
        details.classList.toggle('show');
    }
}

// ============================================
// Code Copy
// ============================================

/**
 * Copy code block content to clipboard
 */
function copyCode(button) {
    const codeBlock = button.closest('.code-block');
    const code = codeBlock.querySelector('code');

    if (code) {
        navigator.clipboard.writeText(code.textContent).then(() => {
            // Show copied state
            const originalText = button.textContent;
            button.textContent = 'تم النسخ!';
            button.classList.add('copied');

            // Reset after 2 seconds
            setTimeout(() => {
                button.textContent = originalText;
                button.classList.remove('copied');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    }
}

// ============================================
// Search Functionality
// ============================================

searchInput?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    navItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        const listItem = item.parentElement;

        if (query === '' || text.includes(query)) {
            listItem.style.display = '';
        } else {
            listItem.style.display = 'none';
        }
    });

    // Show all sections when searching
    if (query !== '') {
        document.querySelectorAll('.nav-items').forEach(list => {
            list.classList.add('show');
        });
        document.querySelectorAll('.nav-section-title').forEach(btn => {
            btn.classList.add('active');
        });
    }
});

// Clear search on Escape
searchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
    }
});

// ============================================
// Syntax Highlighting (Simple)
// ============================================

function highlightJSON() {
    document.querySelectorAll('code.language-json').forEach(block => {
        let code = block.innerHTML;

        // Strings
        code = code.replace(/"([^"]+)":/g, '<span class="json-key">"$1"</span>:');
        code = code.replace(/: "([^"]+)"/g, ': <span class="json-string">"$1"</span>');

        // Numbers
        code = code.replace(/: (\d+\.?\d*)/g, ': <span class="json-number">$1</span>');

        // Booleans
        code = code.replace(/: (true|false)/g, ': <span class="json-boolean">$1</span>');

        // Null
        code = code.replace(/: (null)/g, ': <span class="json-null">$1</span>');

        block.innerHTML = code;
    });
}

// ============================================
// Keyboard Navigation
// ============================================

document.addEventListener('keydown', (e) => {
    // Focus search on Ctrl+K or /
    if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && document.activeElement !== searchInput)) {
        e.preventDefault();
        searchInput?.focus();
    }
});

// ============================================
// Smooth Scroll for Anchor Links
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').slice(1);
        showContent(targetId);
    });
});

// ============================================
// Initialize
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    handleInitialHash();
    highlightJSON();

    // Show first section if no hash
    if (!window.location.hash) {
        showContent('intro');
    }
});

// Handle back/forward navigation
window.addEventListener('popstate', () => {
    const hash = window.location.hash.slice(1);
    if (hash) {
        showContent(hash);
    }
});

// ============================================
// JSON Syntax Highlighting Styles (Injected)
// ============================================

const syntaxStyles = document.createElement('style');
syntaxStyles.textContent = `
    .json-key { color: #7dd3fc; }
    .json-string { color: #86efac; }
    .json-number { color: #fcd34d; }
    .json-boolean { color: #f472b6; }
    .json-null { color: #9ca3af; }
`;
document.head.appendChild(syntaxStyles);

// ============================================
// Expand All / Collapse All (Utility)
// ============================================

function expandAllEndpoints() {
    document.querySelectorAll('.endpoint-card').forEach(card => {
        const button = card.querySelector('.expand-btn');
        const details = card.querySelector('.endpoint-details');
        button?.classList.add('expanded');
        details?.classList.add('show');
    });
}

function collapseAllEndpoints() {
    document.querySelectorAll('.endpoint-card').forEach(card => {
        const button = card.querySelector('.expand-btn');
        const details = card.querySelector('.endpoint-details');
        button?.classList.remove('expanded');
        details?.classList.remove('show');
    });
}

// ============================================
// Table of Contents Generator (Optional)
// ============================================

function generateTOC() {
    const tocContainer = document.getElementById('toc');
    if (!tocContainer) return;

    const sections = document.querySelectorAll('.content-section');
    const list = document.createElement('ul');

    sections.forEach(section => {
        const h1 = section.querySelector('h1');
        if (h1) {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${section.id}`;
            a.textContent = h1.textContent;
            a.onclick = (e) => {
                e.preventDefault();
                showContent(section.id);
            };
            li.appendChild(a);
            list.appendChild(li);
        }
    });

    tocContainer.appendChild(list);
}

// ============================================
// Print Friendly
// ============================================

function printDocs() {
    // Expand all endpoints before printing
    expandAllEndpoints();

    // Show all sections
    contentSections.forEach(section => {
        section.style.display = 'block';
    });

    window.print();

    // Reset after printing
    setTimeout(() => {
        collapseAllEndpoints();
        contentSections.forEach(section => {
            section.style.display = '';
        });
    }, 1000);
}

// ============================================
// Dark Mode Toggle (Optional)
// ============================================

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Check saved preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}
