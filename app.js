// CodeGuard AI - Cyberpunk Code Review Pipeline
// Powered by MiMo Orbit 100T

// Clock
function updateClock() {
    const now = new Date();
    document.getElementById('currentTime').textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

// Line numbers
const codeInput = document.getElementById('codeInput');
const lineNumbers = document.getElementById('lineNumbers');

codeInput.addEventListener('input', updateLineNumbers);
codeInput.addEventListener('scroll', syncScroll);

function updateLineNumbers() {
    const lines = codeInput.value.split('\n').length;
    lineNumbers.textContent = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
}

function syncScroll() {
    lineNumbers.scrollTop = codeInput.scrollTop;
}

// Sample code
const samples = {
    javascript: `function login(username, password) {
    const query = \`SELECT * FROM users WHERE name='\${username}' AND pass='\${password}'\`;
    db.query(query, (err, result) => {
        if (result.length > 0) {
            document.innerHTML = 'Welcome ' + username;
            eval(result[0].token);
            return true;
        }
    });
}

function processData(data) {
    var result = [];
    for (var i = 0; i < data.length; i++) {
        for (var j = 0; j < data.length; j++) {
            if (data[i] == data[j]) {
                result.push(data[i]);
            }
        }
    }
    return result;
}

const API_KEY = "sk-1234567890abcdef";
const密码 = "admin123";`,
    python: `import os
import pickle

def load_user_data(filename):
    with open(filename, 'rb') as f:
        return pickle.load(f)

def execute_query(user_input):
    query = f"SELECT * FROM users WHERE name = '{user_input}'"
    os.system(f"echo {user_input}")
    return eval(user_input)

password = "admin123"
api_key = "sk-proj-abcdefghijklmnop"

def process_items(items):
    result = []
    for i in range(len(items)):
        for j in range(len(items)):
            for k in range(len(items)):
                if items[i] + items[j] == items[k]:
                    result.append(items[i])
    return result`,
    typescript: `interface User {
    id: number;
    name: string;
    role: any;
}

async function fetchUser(id: string): Promise<any> {
    const response = await fetch(\`/api/users/\${id}\`);
    const data = await response.json();
    eval(data.config);
    return data;
}

function processArray(arr: any[]) {
    var results = [];
    for (var i = 0; i < arr.length; i++) {
        for (var j = 0; j < arr.length; j++) {
            if (arr[i].id == arr[j].parentId) {
                results.push(arr[i]);
            }
        }
    }
    return results;
}

const SECRET = "my-secret-key-123";`
};

function loadSample() {
    const lang = document.getElementById('language').value;
    codeInput.value = samples[lang] || samples.javascript;
    updateLineNumbers();
    logTerminal('info', `[SAMPLE] Loaded ${lang} sample code`);
}

function clearCode() {
    codeInput.value = '';
    updateLineNumbers();
    document.getElementById('reportSection').style.display = 'none';
    resetAgents();
    logTerminal('system', '[SYSTEM] Cleared code input and report');
}

// Terminal logging
function logTerminal(type, text) {
    const body = document.getElementById('terminalBody');
    const cursor = body.querySelector('.cursor');
    const line = document.createElement('div');
    line.className = `terminal-line ${type}`;
    line.textContent = text;
    body.insertBefore(line, cursor);
    body.scrollTop = body.scrollHeight;
}

function removeCursor() {
    const cursor = document.querySelector('.cursor');
    if (cursor) cursor.style.display = 'none';
}

function showCursor() {
    const cursor = document.querySelector('.cursor');
    if (cursor) cursor.style.display = 'block';
}

// Agent management
function setAgentStatus(agentId, status) {
    const card = document.getElementById(`agent-${agentId}`);
    card.dataset.status = status;
    const statusText = card.querySelector('.agent-status-text');
    statusText.textContent = status.toUpperCase();
    
    if (status === 'running') {
        card.querySelector('.agent-bar-fill').style.width = '100%';
        logTerminal('agent', `[AGENT] ${card.querySelector('.agent-name').textContent} - ACTIVATED`);
    } else if (status === 'complete') {
        card.querySelector('.agent-bar-fill').style.width = '100%';
        logTerminal('success', `[AGENT] ${card.querySelector('.agent-name').textContent} - COMPLETE`);
    }
}

function resetAgents() {
    ['security', 'performance', 'quality', 'report'].forEach(id => {
        const card = document.getElementById(`agent-${id}`);
        card.dataset.status = 'idle';
        card.querySelector('.agent-status-text').textContent = 'IDLE';
        card.querySelector('.agent-bar-fill').style.width = '0%';
    });
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Analysis Engine
const securityPatterns = [
    { pattern: /eval\s*\(/, severity: 'critical', type: 'Code Injection', desc: 'eval() allows arbitrary code execution', suggestion: 'Use JSON.parse() for data or Function constructor with validation' },
    { pattern: /innerHTML\s*=/, severity: 'critical', type: 'XSS Vulnerability', desc: 'Direct innerHTML assignment enables XSS attacks', suggestion: 'Use textContent or a sanitization library like DOMPurify' },
    { pattern: /SELECT\s.*FROM.*WHERE.*'\s*\+|f".*SELECT.*\{|`SELECT.*\$\{/, severity: 'critical', type: 'SQL Injection', desc: 'String concatenation in SQL queries allows injection', suggestion: 'Use parameterized queries or prepared statements' },
    { pattern: /os\.system\s*\(/, severity: 'critical', type: 'Command Injection', desc: 'os.system() with user input enables command injection', suggestion: 'Use subprocess.run() with shell=False and input validation' },
    { pattern: /pickle\.load/, severity: 'critical', type: 'Deserialization', desc: 'Pickle deserialization can execute arbitrary code', suggestion: 'Use JSON or a safe serialization format' },
    { pattern: /document\.innerHTML/, severity: 'warning', type: 'DOM Manipulation', desc: 'Unsafe DOM manipulation detected', suggestion: 'Use safe DOM APIs like createElement and appendChild' },
    { pattern: /(?:password|secret|api_key|token)\s*=\s*["'][^"']+["']/i, severity: 'warning', type: 'Hardcoded Secret', desc: 'Hardcoded credentials detected in source code', suggestion: 'Use environment variables or a secrets manager' },
    { pattern: /(?:const|let|var)\s+\w*(?:password|secret|api|key|token)\w*\s*=\s*["']/i, severity: 'warning', type: 'Exposed Credential', desc: 'Credential variable found in source', suggestion: 'Move sensitive values to .env files or vault' },
    { pattern: /fetch\s*\(.*\+|fetch\s*\(`.*\$\{/, severity: 'info', type: 'Dynamic URL', desc: 'Dynamic URL construction in fetch call', suggestion: 'Validate and sanitize URL parameters' },
];

const performancePatterns = [
    { pattern: /for\s*\(.*\)\s*\{[\s\S]*?for\s*\(/, severity: 'critical', type: 'O(n²) Complexity', desc: 'Nested loops create quadratic time complexity', suggestion: 'Use hash maps or Set for O(n) lookups' },
    { pattern: /for\s*\(.*\)\s*\{[\s\S]*?for\s*\([\s\S]*?for\s*\(/, severity: 'critical', type: 'O(n³) Complexity', desc: 'Triple nested loop detected - cubic complexity', suggestion: 'Consider algorithm redesign or memoization' },
    { pattern: /\.forEach\s*\(.*\.forEach\s*\(/, severity: 'warning', type: 'Nested Iteration', desc: 'Nested forEach calls reduce performance', suggestion: 'Consider using a single pass with a Map or reduce' },
    { pattern: /var\s+\w+/g, severity: 'info', type: 'var Usage', desc: 'var declarations have function scope issues', suggestion: 'Use const or let for block scoping' },
    { pattern: /==\s*[^=]/, severity: 'info', type: 'Loose Equality', desc: 'Loose equality (==) causes type coercion overhead', suggestion: 'Use strict equality (===) for better performance' },
    { pattern: /await\s+[\s\S]*?await\s+[\s\S]*?await/, severity: 'warning', type: 'Sequential Awaits', desc: 'Multiple sequential awaits prevent parallelism', suggestion: 'Use Promise.all() for concurrent execution' },
    { pattern: /new\s+XMLHttpRequest/, severity: 'info', type: 'Legacy API', desc: 'XMLHttpRequest is older and more verbose', suggestion: 'Use fetch API for cleaner async requests' },
];

const qualityPatterns = [
    { pattern: /var\s+\w+/g, severity: 'warning', type: 'Modern JS', desc: 'Using var instead of const/let', suggestion: 'Prefer const for immutable, let for mutable variables' },
    { pattern: /catch\s*\(\s*\w+\s*\)\s*\{[\s\S]*?\}/, severity: 'info', type: 'Error Handling', desc: 'Error catch block detected - verify logging', suggestion: 'Log errors with context for debugging' },
    { pattern: /function\s+\w+\s*\([^)]{100,}\)/, severity: 'warning', type: 'Long Parameters', desc: 'Function has too many parameters', suggestion: 'Use an options object pattern instead' },
    { pattern: /\/\/\s*TODO|\/\/\s*FIXME|\/\/\s*HACK/i, severity: 'info', type: 'TODO Comment', desc: 'TODO/FIXME comment found in code', suggestion: 'Track TODOs in your issue tracker' },
    { pattern: /console\.log/, severity: 'info', type: 'Debug Statement', desc: 'console.log found - remove before production', suggestion: 'Use a proper logging library with levels' },
    { pattern: /catch\s*\(\s*\w+\s*\)\s*\{\s*\}/, severity: 'critical', type: 'Empty Catch', desc: 'Empty catch block silently swallows errors', suggestion: 'At minimum, log the error for debugging' },
    { pattern: /any(?:\s|;|\))/, severity: 'info', type: 'Type Safety', desc: 'Type "any" weakens TypeScript type safety', suggestion: 'Define proper types or use unknown with type guards' },
];

// Simulated AI Analysis
async function analyzeSecurity(code) {
    const findings = [];
    securityPatterns.forEach(p => {
        const matches = code.match(p.pattern);
        if (matches) {
            matches.forEach(() => {
                findings.push({ ...p });
            });
        }
    });
    if (findings.length === 0) {
        findings.push({ severity: 'success', type: 'Clean', desc: 'No security vulnerabilities detected', suggestion: 'Continue following security best practices' });
    }
    const criticalCount = findings.filter(f => f.severity === 'critical').length;
    const warningCount = findings.filter(f => f.severity === 'warning').length;
    const score = Math.max(0, 100 - (criticalCount * 25) - (warningCount * 10));
    return { score, findings };
}

async function analyzePerformance(code) {
    const findings = [];
    performancePatterns.forEach(p => {
        if (p.pattern.global) {
            const matches = code.match(p.pattern);
            if (matches && matches.length > 0) {
                findings.push({ ...p, desc: `${p.desc} (${matches.length} instances)` });
            }
        } else if (p.pattern.test(code)) {
            findings.push({ ...p });
        }
    });
    if (findings.length === 0) {
        findings.push({ severity: 'success', type: 'Optimized', desc: 'No performance issues detected', suggestion: 'Code follows good performance practices' });
    }
    const criticalCount = findings.filter(f => f.severity === 'critical').length;
    const warningCount = findings.filter(f => f.severity === 'warning').length;
    const score = Math.max(0, 100 - (criticalCount * 20) - (warningCount * 8));
    return { score, findings };
}

async function analyzeQuality(code) {
    const findings = [];
    qualityPatterns.forEach(p => {
        if (p.pattern.global) {
            const matches = code.match(p.pattern);
            if (matches && matches.length > 0) {
                findings.push({ ...p, desc: `${p.desc} (${matches.length} instances)` });
            }
        } else if (p.pattern.test(code)) {
            findings.push({ ...p });
        }
    });
    const lines = code.split('\n').length;
    if (lines > 100) {
        findings.push({ severity: 'warning', type: 'File Length', desc: `File has ${lines} lines - consider splitting`, suggestion: 'Break into smaller, focused modules' });
    }
    if (findings.length === 0) {
        findings.push({ severity: 'success', type: 'Clean Code', desc: 'Code follows quality best practices', suggestion: 'Great job maintaining code quality!' });
    }
    const criticalCount = findings.filter(f => f.severity === 'critical').length;
    const warningCount = findings.filter(f => f.severity === 'warning').length;
    const score = Math.max(0, 100 - (criticalCount * 20) - (warningCount * 8) - (findings.filter(f => f.severity === 'info').length * 3));
    return { score, findings };
}

// Main analysis flow
let isAnalyzing = false;

async function startAnalysis() {
    const code = codeInput.value.trim();
    if (!code) {
        logTerminal('error', '[ERROR] No code provided. Paste code or load a sample.');
        return;
    }
    if (isAnalyzing) return;
    isAnalyzing = true;

    const scanBtn = document.getElementById('scanBtn');
    scanBtn.disabled = true;
    scanBtn.textContent = '⏳ ANALYZING...';

    document.getElementById('reportSection').style.display = 'none';
    resetAgents();
    removeCursor();

    const lang = document.getElementById('language').value;
    const lines = code.split('\n').length;
    const chars = code.length;

    logTerminal('system', '═══════════════════════════════════════════');
    logTerminal('info', `[SCAN] Initiating code review pipeline...`);
    logTerminal('info', `[SCAN] Language: ${lang.toUpperCase()} | Lines: ${lines} | Characters: ${chars}`);
    logTerminal('system', '───────────────────────────────────────────');

    // Agent 1: Security
    setAgentStatus('security', 'running');
    logTerminal('agent', '[PIPELINE] Agent 1/4: Security Scanner activated');
    await sleep(800);
    logTerminal('info', '[SCAN] Analyzing code patterns for vulnerabilities...');
    await sleep(600);
    const security = await analyzeSecurity(code);
    logTerminal('info', `[SCAN] Checked ${securityPatterns.length} security patterns`);
    await sleep(400);
    setAgentStatus('security', 'complete');
    logTerminal('success', `[RESULT] Security Score: ${security.score}/100 | Findings: ${security.findings.length}`);

    // Agent 2: Performance
    setAgentStatus('performance', 'running');
    logTerminal('agent', '[PIPELINE] Agent 2/4: Performance Analyzer activated');
    await sleep(700);
    logTerminal('info', '[SCAN] Analyzing computational complexity...');
    await sleep(500);
    const performance = await analyzePerformance(code);
    logTerminal('info', `[SCAN] Checked ${performancePatterns.length} performance patterns`);
    await sleep(400);
    setAgentStatus('performance', 'complete');
    logTerminal('success', `[RESULT] Performance Score: ${performance.score}/100 | Findings: ${performance.findings.length}`);

    // Agent 3: Quality
    setAgentStatus('quality', 'running');
    logTerminal('agent', '[PIPELINE] Agent 3/4: Quality Checker activated');
    await sleep(600);
    logTerminal('info', '[SCAN] Analyzing code quality and best practices...');
    await sleep(500);
    const quality = await analyzeQuality(code);
    logTerminal('info', `[SCAN] Checked ${qualityPatterns.length} quality patterns`);
    await sleep(400);
    setAgentStatus('quality', 'complete');
    logTerminal('success', `[RESULT] Quality Score: ${quality.score}/100 | Findings: ${quality.findings.length}`);

    // Agent 4: Report
    setAgentStatus('report', 'running');
    logTerminal('agent', '[PIPELINE] Agent 4/4: Report Generator activated');
    await sleep(800);
    const overall = Math.round((security.score + performance.score + quality.score) / 3);
    logTerminal('info', `[REPORT] Generating comprehensive report...`);
    await sleep(600);
    setAgentStatus('report', 'complete');

    logTerminal('system', '═══════════════════════════════════════════');
    logTerminal('success', `[COMPLETE] Overall Score: ${overall}/100`);
    logTerminal('success', `[COMPLETE] Total Findings: ${security.findings.length + performance.findings.length + quality.findings.length}`);
    logTerminal('system', '═══════════════════════════════════════════');

    // Show report
    showReport(overall, security, performance, quality);

    showCursor();
    scanBtn.disabled = false;
    scanBtn.textContent = '⚡ RUN ANALYSIS';
    isAnalyzing = false;
}

function showReport(overall, security, performance, quality) {
    const section = document.getElementById('reportSection');
    section.style.display = 'block';

    // Overall score ring
    const circumference = 2 * Math.PI * 54;
    const offset = circumference - (overall / 100) * circumference;
    const circle = document.getElementById('scoreCircle');
    circle.style.strokeDashoffset = offset;

    // Color based on score
    let scoreColor = '#00ff41';
    if (overall < 50) scoreColor = '#ff3333';
    else if (overall < 70) scoreColor = '#ffd700';
    circle.style.stroke = scoreColor;

    document.getElementById('scoreValue').textContent = overall;
    document.getElementById('scoreValue').style.color = scoreColor;

    // Score bars
    const scores = [
        { id: 'security', score: security.score },
        { id: 'performance', score: performance.score },
        { id: 'quality', score: quality.score }
    ];

    scores.forEach(s => {
        const fill = document.getElementById(`${s.id}Score`);
        fill.style.width = `${s.score}%`;
        fill.style.background = s.score >= 70 ? '#00ff41' : s.score >= 50 ? '#ffd700' : '#ff3333';
        document.getElementById(`${s.id}Num`).textContent = s.score;
    });

    // Report details
    const details = document.getElementById('reportDetails');
    details.innerHTML = '';

    const categories = [
        { icon: '🔒', title: 'SECURITY ANALYSIS', data: security, color: '#ff3333' },
        { icon: '⚡', title: 'PERFORMANCE ANALYSIS', data: performance, color: '#ffd700' },
        { icon: '✅', title: 'QUALITY ANALYSIS', data: quality, color: '#00d4ff' }
    ];

    categories.forEach(cat => {
        const div = document.createElement('div');
        div.className = 'report-category';
        div.innerHTML = `
            <div class="report-cat-header">
                <span class="report-cat-icon">${cat.icon}</span>
                <span class="report-cat-title">${cat.title}</span>
                <span class="report-cat-score" style="color: ${cat.data.score >= 70 ? '#00ff41' : cat.data.score >= 50 ? '#ffd700' : '#ff3333'}">${cat.data.score}/100</span>
            </div>
            <div class="report-cat-body">
                ${cat.data.findings.map(f => `
                    <div class="finding ${f.severity}">
                        <div class="finding-header">
                            <span class="finding-type">${f.type}</span>
                        </div>
                        <div class="finding-text">${f.desc}</div>
                        ${f.suggestion ? `<div class="finding-suggestion">💡 ${f.suggestion}</div>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
        details.appendChild(div);
    });

    // Scroll to report
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Initialize
updateLineNumbers();
logTerminal('system', '[SYSTEM] CodeGuard AI v2.5.0 loaded');
logTerminal('system', '[SYSTEM] MiMo Orbit 100T engine active');
