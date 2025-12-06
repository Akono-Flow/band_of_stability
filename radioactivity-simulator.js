// Radioactivity Simulator - Main JavaScript
// Author: M. Cole
// Version: 1.0

// Global Variables
let canvas, ctx;
let stableNuclides = [];
let plottedNuclide = null;
let selectedPrediction = null;
let correctAnswer = null;
let decayPath = [];

// Statistics
let stats = {
    totalAttempts: 0,
    correctAnswers: 0,
    incorrectAnswers: 0
};

// Settings
let settings = {
    showGrid: true,
    showStableNuclides: true,
    showRatioLines: true,
    showLabels: true,
    bandColor: '#00d9ff',
    nuclideColor: '#ffaa00',
    line11Color: '#ff3366',
    line15Color: '#00ff88',
    maxZ: 100,
    maxN: 150,
    pointSize: 4,
    autoGenerate: false,
    showHints: true,
    showExplanations: true
};

// Zoom and Pan
let zoomLevel = 1;
let panX = 0;
let panY = 0;

// Periodic Table Data for element symbols
const elementSymbols = [
    'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne',
    'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca',
    'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn',
    'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr', 'Rb', 'Sr', 'Y', 'Zr',
    'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn',
    'Sb', 'Te', 'I', 'Xe', 'Cs', 'Ba', 'La', 'Ce', 'Pr', 'Nd',
    'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb',
    'Lu', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg',
    'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th',
    'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf', 'Es', 'Fm',
    'Md', 'No', 'Lr', 'Rf', 'Db', 'Sg', 'Bh', 'Hs', 'Mt', 'Ds',
    'Rg', 'Cn', 'Nh', 'Fl', 'Mc', 'Lv', 'Ts', 'Og'
];

// Default Stable Nuclides Dataset
function generateDefaultStableNuclides() {
    const stable = [];
    
    // Comprehensive list of stable nuclides
    const stableIsotopes = [
        // Hydrogen
        {Z: 1, A: 1}, {Z: 1, A: 2},
        // Helium
        {Z: 2, A: 3}, {Z: 2, A: 4},
        // Lithium
        {Z: 3, A: 6}, {Z: 3, A: 7},
        // Beryllium
        {Z: 4, A: 9},
        // Boron
        {Z: 5, A: 10}, {Z: 5, A: 11},
        // Carbon
        {Z: 6, A: 12}, {Z: 6, A: 13},
        // Nitrogen
        {Z: 7, A: 14}, {Z: 7, A: 15},
        // Oxygen
        {Z: 8, A: 16}, {Z: 8, A: 17}, {Z: 8, A: 18},
        // Fluorine
        {Z: 9, A: 19},
        // Neon
        {Z: 10, A: 20}, {Z: 10, A: 21}, {Z: 10, A: 22},
        // Sodium
        {Z: 11, A: 23},
        // Magnesium
        {Z: 12, A: 24}, {Z: 12, A: 25}, {Z: 12, A: 26},
        // Aluminum
        {Z: 13, A: 27},
        // Silicon
        {Z: 14, A: 28}, {Z: 14, A: 29}, {Z: 14, A: 30},
        // Phosphorus
        {Z: 15, A: 31},
        // Sulfur
        {Z: 16, A: 32}, {Z: 16, A: 33}, {Z: 16, A: 34}, {Z: 16, A: 36},
        // Chlorine
        {Z: 17, A: 35}, {Z: 17, A: 37},
        // Argon
        {Z: 18, A: 36}, {Z: 18, A: 38}, {Z: 18, A: 40},
        // Potassium
        {Z: 19, A: 39}, {Z: 19, A: 41},
        // Calcium
        {Z: 20, A: 40}, {Z: 20, A: 42}, {Z: 20, A: 43}, {Z: 20, A: 44}, {Z: 20, A: 46}, {Z: 20, A: 48},
        // Continue with more elements
        {Z: 21, A: 45},
        {Z: 22, A: 46}, {Z: 22, A: 47}, {Z: 22, A: 48}, {Z: 22, A: 49}, {Z: 22, A: 50},
        {Z: 23, A: 50}, {Z: 23, A: 51},
        {Z: 24, A: 50}, {Z: 24, A: 52}, {Z: 24, A: 53}, {Z: 24, A: 54},
        {Z: 25, A: 55},
        {Z: 26, A: 54}, {Z: 26, A: 56}, {Z: 26, A: 57}, {Z: 26, A: 58},
        {Z: 27, A: 59},
        {Z: 28, A: 58}, {Z: 28, A: 60}, {Z: 28, A: 61}, {Z: 28, A: 62}, {Z: 28, A: 64},
        {Z: 29, A: 63}, {Z: 29, A: 65},
        {Z: 30, A: 64}, {Z: 30, A: 66}, {Z: 30, A: 67}, {Z: 30, A: 68}, {Z: 30, A: 70},
        // Add more stable isotopes up to lead
        {Z: 50, A: 112}, {Z: 50, A: 114}, {Z: 50, A: 115}, {Z: 50, A: 116}, {Z: 50, A: 117},
        {Z: 50, A: 118}, {Z: 50, A: 119}, {Z: 50, A: 120}, {Z: 50, A: 122}, {Z: 50, A: 124},
        {Z: 82, A: 204}, {Z: 82, A: 206}, {Z: 82, A: 207}, {Z: 82, A: 208},
        {Z: 83, A: 209}
    ];
    
    stableIsotopes.forEach(isotope => {
        stable.push({
            Z: isotope.Z,
            N: isotope.A - isotope.Z,
            A: isotope.A
        });
    });
    
    return stable;
}

// Initialize the application
function init() {
    canvas = document.getElementById('stabilityCanvas');
    ctx = canvas.getContext('2d');
    
    // Set canvas size
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Load default dataset
    stableNuclides = generateDefaultStableNuclides();
    
    // Load saved settings and stats
    loadSettings();
    loadStats();
    
    // Draw initial graph
    drawGraph();
    
    // Add canvas event listeners
    canvas.addEventListener('click', handleCanvasClick);
    canvas.addEventListener('wheel', handleZoom);
    
    // Initialize drag functionality
    let isDragging = false;
    let lastX, lastY;
    
    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        lastX = e.offsetX;
        lastY = e.offsetY;
    });
    
    canvas.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const dx = e.offsetX - lastX;
            const dy = e.offsetY - lastY;
            panX += dx;
            panY += dy;
            lastX = e.offsetX;
            lastY = e.offsetY;
            drawGraph();
        }
    });
    
    canvas.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    canvas.addEventListener('mouseleave', () => {
        isDragging = false;
    });
}

// Resize canvas
function resizeCanvas() {
    const container = canvas.parentElement;
    canvas.width = container.clientWidth - 40;
    canvas.height = 700;
    drawGraph();
}

// Draw the band of stability graph
function drawGraph() {
    // Clear canvas
    ctx.fillStyle = '#0a0e27';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Calculate margins and scales
    const margin = 60;
    const graphWidth = canvas.width - 2 * margin;
    const graphHeight = canvas.height - 2 * margin;
    
    const scaleX = graphWidth / settings.maxZ;
    const scaleY = graphHeight / settings.maxN;
    
    // Apply zoom and pan transformations
    ctx.save();
    ctx.translate(margin + panX, margin + panY);
    ctx.scale(zoomLevel, zoomLevel);
    
    // Draw grid if enabled
    if (settings.showGrid) {
        drawGrid(graphWidth, graphHeight, scaleX, scaleY);
    }
    
    // Draw axes
    drawAxes(graphWidth, graphHeight);
    
    // Draw band of stability region
    drawBandOfStability(scaleX, scaleY);
    
    // Draw N:P ratio lines if enabled
    if (settings.showRatioLines) {
        drawRatioLines(scaleX, scaleY);
    }
    
    // Draw stable nuclides if enabled
    if (settings.showStableNuclides) {
        drawStableNuclides(scaleX, scaleY);
    }
    
    // Draw plotted nuclide if exists
    if (plottedNuclide) {
        drawPlottedNuclide(scaleX, scaleY);
    }
    
    // Draw decay path if exists
    if (decayPath.length > 0) {
        drawDecayPath(scaleX, scaleY);
    }
    
    ctx.restore();
    
    // Draw axis labels (outside transform)
    if (settings.showLabels) {
        drawAxisLabels(margin, graphWidth, graphHeight);
    }
}

// Draw grid
function drawGrid(width, height, scaleX, scaleY) {
    ctx.strokeStyle = 'rgba(0, 217, 255, 0.1)';
    ctx.lineWidth = 0.5;
    
    // Vertical lines
    for (let z = 0; z <= settings.maxZ; z += 10) {
        const x = z * scaleX;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    
    // Horizontal lines
    for (let n = 0; n <= settings.maxN; n += 10) {
        const y = height - (n * scaleY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }
}

// Draw axes
function drawAxes(width, height) {
    ctx.strokeStyle = '#a0aec0';
    ctx.lineWidth = 2;
    
    // X-axis
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(width, height);
    ctx.stroke();
    
    // Y-axis
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, height);
    ctx.stroke();
}

// Draw axis labels
function drawAxisLabels(margin, width, height) {
    ctx.fillStyle = '#e8edf4';
    ctx.font = '14px Inter';
    ctx.textAlign = 'center';
    
    // X-axis label
    ctx.fillText('Number of Protons (Z)', margin + width / 2, canvas.height - 20);
    
    // Y-axis label
    ctx.save();
    ctx.translate(20, margin + height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Number of Neutrons (N)', 0, 0);
    ctx.restore();
    
    // Draw tick marks and numbers
    ctx.font = '10px JetBrains Mono';
    ctx.fillStyle = '#a0aec0';
    
    // X-axis ticks
    for (let z = 0; z <= settings.maxZ; z += 10) {
        const x = margin + (z * (width / settings.maxZ)) * zoomLevel + panX;
        if (x >= margin && x <= canvas.width - margin) {
            ctx.fillText(z.toString(), x, canvas.height - margin + 20);
        }
    }
    
    // Y-axis ticks
    for (let n = 0; n <= settings.maxN; n += 10) {
        const y = canvas.height - margin - (n * (height / settings.maxN)) * zoomLevel + panY;
        if (y >= margin && y <= canvas.height - margin) {
            ctx.textAlign = 'right';
            ctx.fillText(n.toString(), margin - 10, y + 4);
        }
    }
}

// Draw band of stability
function drawBandOfStability(scaleX, scaleY) {
    const graphHeight = canvas.height - 120;
    
    ctx.fillStyle = hexToRGBA(settings.bandColor, 0.15);
    ctx.strokeStyle = settings.bandColor;
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    
    // Define the band boundaries
    for (let z = 0; z <= settings.maxZ; z++) {
        let nMin, nMax;
        
        if (z <= 20) {
            // For light elements: approximately N = Z
            nMin = z * 0.95;
            nMax = z * 1.05;
        } else if (z <= 83) {
            // For heavier elements: N/Z increases
            const ratio = 1 + (z - 20) * 0.025; // Gradually increase to ~1.5
            nMin = z * (ratio - 0.1);
            nMax = z * (ratio + 0.1);
        } else {
            // Beyond bismuth, no stable nuclides
            nMin = z * 1.5;
            nMax = z * 1.5;
        }
        
        const x = z * scaleX;
        const yMin = graphHeight - (nMin * scaleY);
        const yMax = graphHeight - (nMax * scaleY);
        
        if (z === 0) {
            ctx.moveTo(x, yMax);
        } else {
            ctx.lineTo(x, yMax);
        }
    }
    
    // Draw back along the lower boundary
    for (let z = settings.maxZ; z >= 0; z--) {
        let nMin;
        
        if (z <= 20) {
            nMin = z * 0.95;
        } else if (z <= 83) {
            const ratio = 1 + (z - 20) * 0.025;
            nMin = z * (ratio - 0.1);
        } else {
            nMin = z * 1.5;
        }
        
        const x = z * scaleX;
        const yMin = graphHeight - (nMin * scaleY);
        ctx.lineTo(x, yMin);
    }
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

// Draw N:P ratio lines
function drawRatioLines(scaleX, scaleY) {
    const graphHeight = canvas.height - 120;
    
    // N:P = 1:1 line (red)
    ctx.strokeStyle = settings.line11Color;
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(0, graphHeight);
    const end11 = Math.min(settings.maxZ, settings.maxN);
    ctx.lineTo(end11 * scaleX, graphHeight - (end11 * scaleY));
    ctx.stroke();
    
    // N:P = 1.5:1 line (green)
    ctx.strokeStyle = settings.line15Color;
    ctx.beginPath();
    ctx.moveTo(0, graphHeight);
    const end15Z = Math.min(settings.maxZ, settings.maxN / 1.5);
    ctx.lineTo(end15Z * scaleX, graphHeight - (end15Z * 1.5 * scaleY));
    ctx.stroke();
    
    ctx.setLineDash([]);
}

// Draw stable nuclides
function drawStableNuclides(scaleX, scaleY) {
    const graphHeight = canvas.height - 120;
    
    ctx.fillStyle = 'rgba(0, 217, 255, 0.6)';
    
    stableNuclides.forEach(nuclide => {
        if (nuclide.Z <= settings.maxZ && nuclide.N <= settings.maxN) {
            const x = nuclide.Z * scaleX;
            const y = graphHeight - (nuclide.N * scaleY);
            
            ctx.beginPath();
            ctx.arc(x, y, settings.pointSize, 0, 2 * Math.PI);
            ctx.fill();
        }
    });
}

// Draw plotted nuclide
function drawPlottedNuclide(scaleX, scaleY) {
    const graphHeight = canvas.height - 120;
    const x = plottedNuclide.Z * scaleX;
    const y = graphHeight - (plottedNuclide.N * scaleY);
    
    // Draw larger point
    ctx.fillStyle = settings.nuclideColor;
    ctx.beginPath();
    ctx.arc(x, y, settings.pointSize * 2.5, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw outline
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Draw label
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px JetBrains Mono';
    ctx.textAlign = 'left';
    const symbol = elementSymbols[plottedNuclide.Z - 1] || '?';
    ctx.fillText(`${plottedNuclide.A}${symbol}`, x + 15, y - 10);
}

// Draw decay path
function drawDecayPath(scaleX, scaleY) {
    const graphHeight = canvas.height - 120;
    
    if (decayPath.length < 2) return;
    
    ctx.strokeStyle = '#ff9500';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 5]);
    
    ctx.beginPath();
    const start = decayPath[0];
    ctx.moveTo(start.Z * scaleX, graphHeight - (start.N * scaleY));
    
    for (let i = 1; i < decayPath.length; i++) {
        const point = decayPath[i];
        ctx.lineTo(point.Z * scaleX, graphHeight - (point.N * scaleY));
    }
    
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw arrows
    for (let i = 0; i < decayPath.length - 1; i++) {
        const from = decayPath[i];
        const to = decayPath[i + 1];
        drawArrow(
            from.Z * scaleX,
            graphHeight - (from.N * scaleY),
            to.Z * scaleX,
            graphHeight - (to.N * scaleY)
        );
    }
}

// Draw arrow helper
function drawArrow(fromX, fromY, toX, toY) {
    const headlen = 10;
    const angle = Math.atan2(toY - fromY, toX - fromX);
    
    ctx.strokeStyle = '#ff9500';
    ctx.fillStyle = '#ff9500';
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
}

// Handle canvas click
function handleCanvasClick(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const margin = 60;
    const graphWidth = canvas.width - 2 * margin;
    const graphHeight = canvas.height - 2 * margin;
    
    // Transform click coordinates
    const transformedX = (x - margin - panX) / zoomLevel;
    const transformedY = (y - margin - panY) / zoomLevel;
    
    if (transformedX >= 0 && transformedX <= graphWidth && 
        transformedY >= 0 && transformedY <= graphHeight) {
        
        const scaleX = graphWidth / settings.maxZ;
        const scaleY = graphHeight / settings.maxN;
        
        const Z = Math.round(transformedX / scaleX);
        const N = Math.round((graphHeight - transformedY) / scaleY);
        
        if (Z > 0 && N > 0 && Z <= settings.maxZ && N <= settings.maxN) {
            document.getElementById('protonInput').value = Z;
            document.getElementById('massInput').value = Z + N;
            plotNuclide();
        }
    }
}

// Handle zoom
function handleZoom(e) {
    e.preventDefault();
    
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    const newZoom = zoomLevel * zoomFactor;
    
    if (newZoom >= 0.5 && newZoom <= 5) {
        zoomLevel = newZoom;
        drawGraph();
    }
}

// Reset zoom and pan
function resetZoom() {
    zoomLevel = 1;
    panX = 0;
    panY = 0;
    drawGraph();
}

// Clear plot
function clearPlot() {
    plottedNuclide = null;
    decayPath = [];
    selectedPrediction = null;
    correctAnswer = null;
    
    document.getElementById('nuclideInfo').style.display = 'none';
    document.getElementById('predictionSection').style.display = 'none';
    document.getElementById('feedback').style.display = 'none';
    
    // Clear prediction button states
    document.querySelectorAll('.prediction-btn').forEach(btn => {
        btn.classList.remove('selected', 'correct', 'incorrect');
    });
    
    drawGraph();
}

// Plot nuclide
function plotNuclide() {
    const Z = parseInt(document.getElementById('protonInput').value);
    const A = parseInt(document.getElementById('massInput').value);
    
    if (isNaN(Z) || isNaN(A) || Z <= 0 || A <= 0 || Z > A) {
        alert('Please enter valid values. Z must be positive and A must be greater than or equal to Z.');
        return;
    }
    
    const N = A - Z;
    
    plottedNuclide = { Z, N, A };
    decayPath = [];
    selectedPrediction = null;
    
    // Clear previous feedback
    document.getElementById('feedback').style.display = 'none';
    document.querySelectorAll('.prediction-btn').forEach(btn => {
        btn.classList.remove('selected', 'correct', 'incorrect');
    });
    
    // Update nuclide information
    updateNuclideInfo();
    
    // Determine correct answer
    correctAnswer = determineDecayMode(Z, N);
    
    // Show prediction section
    document.getElementById('predictionSection').style.display = 'block';
    
    // Redraw graph
    drawGraph();
}

// Update nuclide information display
function updateNuclideInfo() {
    const symbol = elementSymbols[plottedNuclide.Z - 1] || '?';
    const npRatio = (plottedNuclide.N / plottedNuclide.Z).toFixed(3);
    
    document.getElementById('nuclideSymbol').textContent = 
        `${plottedNuclide.A}${symbol} (Z=${plottedNuclide.Z}, N=${plottedNuclide.N})`;
    document.getElementById('npRatio').textContent = npRatio;
    
    // Determine stability
    const isStable = isNuclideStable(plottedNuclide.Z, plottedNuclide.N);
    const stabilityElement = document.getElementById('stabilityStatus');
    
    if (isStable) {
        stabilityElement.textContent = 'Stable';
        stabilityElement.style.color = 'var(--success)';
    } else {
        stabilityElement.textContent = 'Unstable';
        stabilityElement.style.color = 'var(--error)';
    }
    
    // Determine region
    const region = determineRegion(plottedNuclide.Z, plottedNuclide.N);
    document.getElementById('regionInfo').textContent = region;
    
    document.getElementById('nuclideInfo').style.display = 'block';
}

// Check if nuclide is stable
function isNuclideStable(Z, N) {
    return stableNuclides.some(nuclide => nuclide.Z === Z && nuclide.N === N);
}

// Determine region relative to band of stability
function determineRegion(Z, N) {
    if (Z > 83) {
        return 'Above Z=83 (All unstable)';
    }
    
    const npRatio = N / Z;
    let expectedRatio;
    
    if (Z <= 20) {
        expectedRatio = 1.0;
    } else {
        expectedRatio = 1 + (Z - 20) * 0.025;
    }
    
    if (Math.abs(npRatio - expectedRatio) < 0.1) {
        return 'Within band of stability';
    } else if (npRatio > expectedRatio + 0.1) {
        return 'Above band (Neutron-rich)';
    } else {
        return 'Below band (Proton-rich)';
    }
}

// Determine decay mode
function determineDecayMode(Z, N) {
    // Check if already stable
    if (isNuclideStable(Z, N)) {
        return 'stable';
    }
    
    // Z > 83: always alpha decay
    if (Z > 83) {
        return 'alpha';
    }
    
    const npRatio = N / Z;
    let expectedRatio;
    
    if (Z <= 20) {
        expectedRatio = 1.0;
    } else {
        expectedRatio = 1 + (Z - 20) * 0.025;
    }
    
    // Determine decay mode based on position
    if (npRatio > expectedRatio + 0.15) {
        // Significantly above band: beta-minus decay
        return 'beta-minus';
    } else if (npRatio < expectedRatio - 0.15) {
        // Significantly below band: beta-plus or electron capture
        // For lighter elements, prefer beta-plus; for heavier, prefer electron capture
        return Z < 30 ? 'beta-plus' : 'electron-capture';
    } else if (npRatio > expectedRatio) {
        // Slightly above band: beta-minus
        return 'beta-minus';
    } else {
        // Slightly below band: beta-plus or electron capture
        return Z < 30 ? 'beta-plus' : 'electron-capture';
    }
}

// Select prediction
function selectPrediction(mode) {
    selectedPrediction = mode;
    
    // Update button states
    document.querySelectorAll('.prediction-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    event.target.classList.add('selected');
}

// Check prediction
function checkPrediction() {
    if (!selectedPrediction) {
        showFeedback('Please select a decay mode first.', 'error');
        return;
    }
    
    if (!correctAnswer) {
        showFeedback('Please plot a nuclide first.', 'error');
        return;
    }
    
    // Update statistics
    stats.totalAttempts++;
    
    const isCorrect = selectedPrediction === correctAnswer;
    
    if (isCorrect) {
        stats.correctAnswers++;
    } else {
        stats.incorrectAnswers++;
    }
    
    updateStatsDisplay();
    saveStats();
    
    // Update button appearance
    document.querySelectorAll('.prediction-btn').forEach(btn => {
        btn.classList.remove('correct', 'incorrect');
    });
    
    const selectedBtn = document.querySelector('.prediction-btn.selected');
    if (selectedBtn) {
        selectedBtn.classList.add(isCorrect ? 'correct' : 'incorrect');
    }
    
    // Show feedback
    if (isCorrect) {
        let explanation = `Correct! This nuclide undergoes ${getDecayModeName(correctAnswer)}.`;
        
        if (settings.showExplanations) {
            explanation += ` ${getDecayExplanation(plottedNuclide.Z, plottedNuclide.N, correctAnswer)}`;
        }
        
        showFeedback(explanation, 'success');
    } else {
        let explanation = `Incorrect. The correct answer is ${getDecayModeName(correctAnswer)}.`;
        
        if (settings.showExplanations) {
            explanation += ` ${getDecayExplanation(plottedNuclide.Z, plottedNuclide.N, correctAnswer)}`;
        }
        
        showFeedback(explanation, 'error');
    }
    
    // Auto-generate next nuclide if enabled
    if (settings.autoGenerate && isCorrect) {
        setTimeout(() => {
            generateRandomNuclide();
        }, 2000);
    }
}

// Get decay mode name
function getDecayModeName(mode) {
    const names = {
        'alpha': 'Alpha (α) Decay',
        'beta-minus': 'Beta-Minus (β⁻) Decay',
        'beta-plus': 'Beta-Plus (β⁺) Decay',
        'electron-capture': 'Electron Capture',
        'stable': 'No Decay (Stable)'
    };
    return names[mode] || mode;
}

// Get decay explanation
function getDecayExplanation(Z, N, mode) {
    const npRatio = (N / Z).toFixed(2);
    const symbol = elementSymbols[Z - 1] || '?';
    
    switch (mode) {
        case 'alpha':
            return `With Z=${Z} > 83, this heavy nucleus is unstable and reduces both proton and neutron count through alpha emission.`;
        
        case 'beta-minus':
            return `With N:P ratio of ${npRatio}, this nuclide has excess neutrons. A neutron converts to a proton (n → p + e⁻), moving toward stability.`;
        
        case 'beta-plus':
            return `With N:P ratio of ${npRatio}, this nuclide has excess protons. A proton converts to a neutron (p → n + e⁺), moving toward stability.`;
        
        case 'electron-capture':
            return `With N:P ratio of ${npRatio}, this nuclide has excess protons. An inner electron combines with a proton (p + e⁻ → n), moving toward stability.`;
        
        case 'stable':
            return `This nuclide lies within the band of stability with an optimal N:P ratio.`;
        
        default:
            return '';
    }
}

// Show feedback
function showFeedback(message, type) {
    const feedbackEl = document.getElementById('feedback');
    feedbackEl.textContent = message;
    feedbackEl.className = `feedback ${type}`;
    feedbackEl.style.display = 'block';
}

// Generate random nuclide
function generateRandomNuclide() {
    // Generate a random unstable nuclide
    let Z, N, A;
    let attempts = 0;
    
    do {
        Z = Math.floor(Math.random() * 90) + 1; // 1 to 90
        
        // Determine expected N based on Z
        let expectedN;
        if (Z <= 20) {
            expectedN = Z;
        } else {
            expectedN = Math.floor(Z * (1 + (Z - 20) * 0.025));
        }
        
        // Randomly offset from expected to create unstable nuclide
        const offset = Math.floor(Math.random() * 20) - 10;
        N = expectedN + offset;
        A = Z + N;
        
        attempts++;
    } while ((isNuclideStable(Z, N) || N <= 0) && attempts < 100);
    
    document.getElementById('protonInput').value = Z;
    document.getElementById('massInput').value = A;
    plotNuclide();
}

// Show decay path
function showDecayPath() {
    if (!plottedNuclide) {
        alert('Please plot a nuclide first.');
        return;
    }
    
    decayPath = [{ ...plottedNuclide }];
    let current = { ...plottedNuclide };
    let maxSteps = 10;
    let steps = 0;
    
    while (!isNuclideStable(current.Z, current.N) && steps < maxSteps) {
        const mode = determineDecayMode(current.Z, current.N);
        
        // Apply decay
        switch (mode) {
            case 'alpha':
                current.Z -= 2;
                current.N -= 2;
                current.A -= 4;
                break;
            
            case 'beta-minus':
                current.Z += 1;
                current.N -= 1;
                // A stays same
                break;
            
            case 'beta-plus':
            case 'electron-capture':
                current.Z -= 1;
                current.N += 1;
                // A stays same
                break;
        }
        
        if (current.Z > 0 && current.N > 0) {
            decayPath.push({ ...current });
        } else {
            break;
        }
        
        steps++;
    }
    
    drawGraph();
    
    // Show decay chain
    let chainText = 'Decay Chain:\n';
    decayPath.forEach((nuclide, index) => {
        const symbol = elementSymbols[nuclide.Z - 1] || '?';
        chainText += `${index + 1}. ${nuclide.A}${symbol}`;
        if (index < decayPath.length - 1) {
            chainText += ' → ';
        }
        if ((index + 1) % 3 === 0) {
            chainText += '\n';
        }
    });
    
    alert(chainText);
}

// Update statistics display
function updateStatsDisplay() {
    document.getElementById('totalAttempts').textContent = stats.totalAttempts;
    document.getElementById('correctAnswers').textContent = stats.correctAnswers;
    
    const accuracy = stats.totalAttempts > 0 
        ? Math.round((stats.correctAnswers / stats.totalAttempts) * 100)
        : 0;
    document.getElementById('accuracy').textContent = accuracy + '%';
}

// Reset statistics
function resetStats() {
    if (confirm('Are you sure you want to reset all statistics?')) {
        stats = {
            totalAttempts: 0,
            correctAnswers: 0,
            incorrectAnswers: 0
        };
        updateStatsDisplay();
        saveStats();
    }
}

// Load statistics
function loadStats() {
    const saved = localStorage.getItem('radioactivity_stats');
    if (saved) {
        stats = JSON.parse(saved);
        updateStatsDisplay();
    }
}

// Save statistics
function saveStats() {
    localStorage.setItem('radioactivity_stats', JSON.stringify(stats));
}

// Export data
function exportData() {
    const exportObj = {
        plottedNuclide: plottedNuclide,
        decayPath: decayPath,
        stats: stats,
        timestamp: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(exportObj, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `radioactivity-session-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
}

// Download template
function downloadTemplate() {
    const template = [
        { Z: 6, N: 6, A: 12, stable: true },
        { Z: 6, N: 7, A: 13, stable: true },
        { Z: 6, N: 8, A: 14, stable: false }
    ];
    
    const csvContent = 'Z,N,A,stable\n' + 
        template.map(row => `${row.Z},${row.N},${row.A},${row.stable}`).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nuclide-template.csv';
    link.click();
    
    URL.revokeObjectURL(url);
}

// Handle file upload
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const content = e.target.result;
            
            if (file.name.endsWith('.csv')) {
                parseCSV(content);
            } else if (file.name.endsWith('.json')) {
                parseJSON(content);
            } else {
                alert('Unsupported file format. Please use CSV or JSON.');
                return;
            }
            
            drawGraph();
            alert('Dataset loaded successfully!');
        } catch (error) {
            alert('Error loading file: ' + error.message);
        }
    };
    
    reader.readAsText(file);
}

// Parse CSV file
function parseCSV(content) {
    const lines = content.trim().split('\n');
    const headers = lines[0].split(',');
    
    stableNuclides = [];
    
    for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',');
        const Z = parseInt(values[0]);
        const N = parseInt(values[1]);
        const A = parseInt(values[2]);
        
        if (!isNaN(Z) && !isNaN(N) && !isNaN(A)) {
            stableNuclides.push({ Z, N, A });
        }
    }
}

// Parse JSON file
function parseJSON(content) {
    const data = JSON.parse(content);
    
    if (Array.isArray(data)) {
        stableNuclides = data.filter(item => 
            item.Z && item.N && (item.A || item.A === 0)
        );
    } else {
        alert('Invalid JSON format. Expected an array of nuclides.');
    }
}

// Reset to default dataset
function resetToDefault() {
    if (confirm('Reset to default stable nuclides dataset?')) {
        stableNuclides = generateDefaultStableNuclides();
        drawGraph();
        alert('Dataset reset to default.');
    }
}

// Tab switching
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName + '-tab').classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Redraw canvas if switching to simulation
    if (tabName === 'simulation') {
        setTimeout(drawGraph, 100);
    }
}

// Settings functions
function updateSettings() {
    settings.showGrid = document.getElementById('showGrid').checked;
    settings.showStableNuclides = document.getElementById('showStableNuclides').checked;
    settings.showRatioLines = document.getElementById('showRatioLines').checked;
    settings.showLabels = document.getElementById('showLabels').checked;
    settings.bandColor = document.getElementById('bandColor').value;
    settings.nuclideColor = document.getElementById('nuclideColor').value;
    settings.line11Color = document.getElementById('line11Color').value;
    settings.line15Color = document.getElementById('line15Color').value;
    settings.maxZ = parseInt(document.getElementById('maxZ').value);
    settings.maxN = parseInt(document.getElementById('maxN').value);
    settings.pointSize = parseInt(document.getElementById('pointSize').value);
    settings.autoGenerate = document.getElementById('autoGenerate').checked;
    settings.showHints = document.getElementById('showHints').checked;
    settings.showExplanations = document.getElementById('showExplanations').checked;
    
    drawGraph();
}

function saveSettings() {
    localStorage.setItem('radioactivity_settings', JSON.stringify(settings));
    alert('Settings saved successfully!');
}

function loadSettings() {
    const saved = localStorage.getItem('radioactivity_settings');
    if (saved) {
        settings = { ...settings, ...JSON.parse(saved) };
        
        // Update form fields
        document.getElementById('showGrid').checked = settings.showGrid;
        document.getElementById('showStableNuclides').checked = settings.showStableNuclides;
        document.getElementById('showRatioLines').checked = settings.showRatioLines;
        document.getElementById('showLabels').checked = settings.showLabels;
        document.getElementById('bandColor').value = settings.bandColor;
        document.getElementById('nuclideColor').value = settings.nuclideColor;
        document.getElementById('line11Color').value = settings.line11Color;
        document.getElementById('line15Color').value = settings.line15Color;
        document.getElementById('maxZ').value = settings.maxZ;
        document.getElementById('maxN').value = settings.maxN;
        document.getElementById('pointSize').value = settings.pointSize;
        document.getElementById('autoGenerate').checked = settings.autoGenerate;
        document.getElementById('showHints').checked = settings.showHints;
        document.getElementById('showExplanations').checked = settings.showExplanations;
    }
}

function resetSettings() {
    if (confirm('Reset all settings to default values?')) {
        settings = {
            showGrid: true,
            showStableNuclides: true,
            showRatioLines: true,
            showLabels: true,
            bandColor: '#00d9ff',
            nuclideColor: '#ffaa00',
            line11Color: '#ff3366',
            line15Color: '#00ff88',
            maxZ: 100,
            maxN: 150,
            pointSize: 4,
            autoGenerate: false,
            showHints: true,
            showExplanations: true
        };
        
        loadSettings();
        drawGraph();
        alert('Settings reset to defaults.');
    }
}

// Utility function: Convert hex to RGBA
function hexToRGBA(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', init);
