// ==========================================================================
   // YOGA DETAILS DATASET (INDONESIAN)
   // ==========================================================================
const YOGA_DETAILS = {
    'downdog': {
        sanskrit: 'Adho Mukha Svanasana',
        deskripsi: 'Pose peregangan seluruh tubuh berbentuk huruf V terbalik. Pose ini memosisikan jantung lebih tinggi dari kepala sehingga memberikan efek relaksasi dan sirkulasi darah yang baik.',
        manfaat: [
            'Meregangkan otot bahu, hamstring, betis, dan tangan secara menyeluruh.',
            'Memperkuat lengan, bahu, pergelangan tangan, dan otot perut (core).',
            'Mengurangi ketegangan pada punggung bawah dan tulang belakang.',
            'Membantu menenangkan pikiran dan meredakan sakit kepala ringan.'
        ],
        koreksi: [
            'Dorong pinggul Anda ke atas dan ke belakang sejauh mungkin.',
            'Luruskan tulang belakang Anda; jangan membulatkan punggung Anda.',
            'Tekan seluruh telapak tangan secara merata ke matras, rentangkan jari-jari Anda.',
            'Biarkan kepala Anda menggantung rileks di antara kedua lengan.',
            'Tumit tidak wajib menyentuh lantai; Anda bisa sedikit menekuk lutut jika hamstring terasa sangat kencang.'
        ]
    },
    'goddess': {
        sanskrit: 'Utkata Konasana',
        deskripsi: 'Pose jongkok lebar yang melambangkan kekuatan, keberanian, dan energi feminin yang membara. Pose ini menuntut keseimbangan serta daya tahan tubuh yang kuat.',
        manfaat: [
            'Memperkuat otot kuadrisep (paha depan), paha bagian dalam, betis, dan pergelangan kaki.',
            'Membuka pinggul, dada, dan merenggangkan area selangkangan.',
            'Meningkatkan kekuatan punggung bagian atas dan bahu.',
            'Menstimulasi sirkulasi darah di area panggul.'
        ],
        koreksi: [
            'Buka kaki Anda lebar-lebar dengan jari-jari kaki menghadap keluar sekitar 45 derajat.',
            'Tekuk lutut Anda tepat di atas pergelangan kaki. Jangan biarkan lutut condong ke arah dalam.',
            'Turunkan pinggul hingga sejajar dengan lutut jika memungkinkan, pertahankan panggul tetap aktif.',
            'Jaga agar tulang punggung Anda tegak lurus dan dada tetap terbuka luas.',
            'Tekuk kedua siku 90 derajat dengan telapak tangan menghadap ke depan (sikap tangan kaktus).'
        ]
    },
    'plank': {
        sanskrit: 'Phalakasana',
        deskripsi: 'Pose transisi dasar yang sangat penting untuk membangun kekuatan otot inti (core strength). Pose ini melatih daya tahan otot seluruh tubuh secara isometrik.',
        manfaat: [
            'Membangun kekuatan luar biasa pada otot perut, obliques, dan punggung bawah.',
            'Memperkuat otot bahu, dada, lengan atas, dan pergelangan tangan.',
            'Meningkatkan kestabilan postur tubuh secara keseluruhan.',
            'Melatih fokus mental dan ketahanan fisik.'
        ],
        koreksi: [
            'Jaga tubuh Anda dalam satu garis lurus sempurna dari kepala hingga tumit.',
            'Aktifkan otot perut Anda (tarik pusar ke arah tulang punggung).',
            'Jangan biarkan pinggul Anda merosot ke bawah atau mencuat naik ke atas.',
            'Posisikan bahu Anda tepat di atas pergelangan tangan, dorong lantai menjauh.',
            'Arahkan pandangan sedikit ke depan matras untuk menjaga leher tetap sejajar dengan tulang belakang.'
        ]
    },
    'tree': {
        sanskrit: 'Vrikshasana',
        deskripsi: 'Pose keseimbangan satu kaki yang melambangkan kestabilan, ketenangan, dan fokus pikiran yang terpusat bagaikan pohon yang kokoh berakar ke bumi.',
        manfaat: [
            'Meningkatkan keseimbangan fisik dan koordinasi saraf.',
            'Memperkuat otot pergelangan kaki, betis, dan paha kaki penumpu.',
            'Meregangkan paha bagian dalam, selangkangan, dan membuka dada.',
            'Meningkatkan konsentrasi, ketenangan emosional, dan kesadaran tubuh.'
        ],
        koreksi: [
            'Berdiri tegak, lalu tempatkan telapak kaki kanan Anda di paha bagian dalam kaki kiri atau di betis kiri.',
            'SANGAT PENTING: Jangan meletakkan telapak kaki tepat pada sendi lutut karena dapat membahayakan lutut.',
            'Tekan kaki penumpu dengan kuat ke lantai dan dorong pinggul kaki penumpu ke arah tengah untuk kestabilan.',
            'Bawa kedua telapak tangan menyatu di depan dada (Anjali Mudra) atau rentangkan ke atas kepala.',
            'Temukan satu titik fokus diam (Drishti) di depan Anda untuk membantu menjaga keseimbangan.'
        ]
    },
    'warrior2': {
        sanskrit: 'Virabhadrasana II',
        deskripsi: 'Pose berdiri yang melambangkan kekuatan, keberanian, dan tekad baja seorang pejuang. Pose ini membuka tubuh secara lateral dan menuntut fokus yang tajam.',
        manfaat: [
            'Meregangkan otot pinggul, selangkangan, dan paha bagian dalam.',
            'Membuka dada, paru-paru, dan bahu secara maksimal.',
            'Memperkuat kaki, pergelangan kaki, otot punggung, dan lengan.',
            'Meningkatkan stamina, keseimbangan, serta melatih fokus pandangan.'
        ],
        koreksi: [
            'Buka kaki Anda lebar-lebar. Putar kaki depan Anda 90 derajat ke depan, dan kaki belakang sedikit ke dalam.',
            'Tekuk lutut depan Anda tepat di atas pergelangan kaki depan (lutut tidak boleh melewati jari kaki).',
            'Luruskan dan kuatkan kaki belakang Anda, tekan sisi luar kaki belakang ke matras.',
            'Rentangkan kedua lengan sejajar dengan lantai, sejajar bahu, aktifkan otot lengan.',
            'Posisikan batang tubuh Anda tegak di tengah, tidak condong ke depan mengikuti lutut depan.',
            'Arahkan pandangan mata Anda fokus menatap ujung jari tangan depan Anda.'
        ]
    }
};

// COCO Skeleton Connection Pairs (Indices of 17 Keypoints)
const SKELETON_CONNECTIONS = [
    [5, 6],   // Shoulder to shoulder
    [11, 12], // Hip to hip
    [5, 11],  // Left shoulder to left hip
    [6, 12],  // Right shoulder to right hip
    [5, 7],   // Left shoulder to left elbow
    [7, 9],   // Left elbow to left wrist
    [6, 8],   // Right shoulder to right elbow
    [8, 10],  // Right elbow to right wrist
    [11, 13], // Left hip to left knee
    [13, 15], // Left knee to left ankle
    [12, 14], // Right hip to right knee
    [14, 16]  // Right knee to right ankle
];

// ==========================================================================
// STATE MANAGEMENT
// ==========================================================================
let currentTab = 'upload'; // 'upload' or 'webcam'
let webcamStream = null;
let webcamIntervalId = null;
let activeImageSrc = null; // Stored source for redrawing uploaded image
let activeImageData = null; // Raw image object for uploaded image
let predictionHistory = JSON.parse(localStorage.getItem('yoga_prediction_history') || '[]');

// DOM Elements
const tabUpload = document.getElementById('tabUpload');
const tabWebcam = document.getElementById('tabWebcam');
const uploadZone = document.getElementById('uploadZone');
const fileInput = document.getElementById('fileInput');
const webcamZone = document.getElementById('webcamZone');
const webcamPlaceholder = document.getElementById('webcamPlaceholder');
const videoContainer = document.getElementById('videoContainer');
const webcamVideo = document.getElementById('webcamVideo');
const btnStartWebcam = document.getElementById('btnStartWebcam');
const btnStopWebcam = document.getElementById('btnStopWebcam');
const previewContainer = document.getElementById('previewContainer');
const outputCanvas = document.getElementById('outputCanvas');
const btnReset = document.getElementById('btnReset');
const loadingOverlay = document.getElementById('loadingOverlay');
const loadingText = document.getElementById('loadingText');
const errorAlert = document.getElementById('errorAlert');
const errorMessage = document.getElementById('errorMessage');
const btnCloseError = document.getElementById('btnCloseError');

// Results elements
const resultCard = document.getElementById('resultCard');
const emptyResult = document.getElementById('emptyResult');
const activeResult = document.getElementById('activeResult');
const predictedPoseName = document.getElementById('predictedPoseName');
const predictedPoseSanskrit = document.getElementById('predictedPoseSanskrit');
const predictedConfidence = document.getElementById('predictedConfidence');
const confidenceProgress = document.getElementById('confidenceProgress');
const probabilityList = document.getElementById('probabilityList');
const historyList = document.getElementById('historyList');
const btnClearHistory = document.getElementById('btnClearHistory');

// Guide tabs
const guideTabButtons = document.querySelectorAll('.guide-tab-btn');
const guideTabPanes = document.querySelectorAll('.guide-tab-pane');

// ==========================================================================
// APPLICATION INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    renderHistory();
    
    // Make sure error close button works
    btnCloseError.addEventListener('click', hideError);
});

// ==========================================================================
// EVENT LISTENERS
// ==========================================================================
function initEventListeners() {
    // Tab switching
    tabUpload.addEventListener('click', () => switchTab('upload'));
    tabWebcam.addEventListener('click', () => switchTab('webcam'));

    // Upload interactions
    uploadZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFileSelect);
    
    // Drag & Drop
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            uploadZone.classList.add('dragover');
        }, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        uploadZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            uploadZone.classList.remove('dragover');
        }, false);
    });
    
    uploadZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length > 0) {
            fileInput.files = files;
            handleFileSelect();
        }
    });

    // Webcam interactions
    btnStartWebcam.addEventListener('click', startWebcam);
    btnStopWebcam.addEventListener('click', stopWebcam);

    // Reset view
    btnReset.addEventListener('click', resetView);

    // Clear history
    btnClearHistory.addEventListener('click', clearHistory);

    // Guide Tab Switching
    guideTabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            
            guideTabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            guideTabPanes.forEach(pane => {
                if (pane.id === targetId) {
                    pane.classList.remove('hidden');
                } else {
                    pane.classList.add('hidden');
                }
            });
        });
    });

    // Resize handler to adjust canvas representation
    window.addEventListener('resize', () => {
        if (activeImageSrc && currentTab === 'upload' && !previewContainer.classList.contains('hidden')) {
            // Re-draw canvas for uploaded image on resize
            const canvasWrapper = document.querySelector('.canvas-wrapper');
            if (activeImageData && outputCanvas.dataset.lastResult) {
                const lastResult = JSON.parse(outputCanvas.dataset.lastResult);
                drawResultsOnCanvas(activeImageData, lastResult.keypoints, lastResult.bbox, lastResult.orig_shape);
            }
        }
    });
}

// ==========================================================================
// NAVIGATION & TAB SYSTEM
// ==========================================================================
function switchTab(tab) {
    if (currentTab === tab) return;
    
    currentTab = tab;
    hideError();
    resetView();
    
    if (tab === 'upload') {
        tabUpload.classList.add('active');
        tabWebcam.classList.remove('active');
        uploadZone.classList.remove('hidden');
        webcamZone.classList.add('hidden');
        stopWebcam();
    } else {
        tabUpload.classList.remove('active');
        tabWebcam.classList.add('active');
        uploadZone.classList.add('hidden');
        webcamZone.classList.remove('hidden');
    }
}

// ==========================================================================
// FILE UPLOAD HANDLERS
// ==========================================================================
function handleFileSelect() {
    const file = fileInput.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        showError('Format file tidak didukung. Harap unggah file foto (JPG, PNG).');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        activeImageSrc = e.target.result;
        
        // Preload image object so we can use it on canvas
        const img = new Image();
        img.onload = function() {
            activeImageData = img;
            uploadImageToServer(file);
        };
        img.src = activeImageSrc;
    };
    reader.readAsDataURL(file);
}

function uploadImageToServer(file) {
    showLoading('Mengunggah dan mendeteksi pose...');
    
    const formData = new FormData();
    formData.append('file', file);

    fetch('/predict', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        hideLoading();
        if (data.success) {
            displayResults(data, activeImageData);
        } else {
            showError(data.error || 'Gagal memproses gambar.');
            resetView();
        }
    })
    .catch(err => {
        hideLoading();
        showError('Koneksi server gagal. Pastikan backend server aktif.');
        resetView();
        console.error(err);
    });
}

// ==========================================================================
// WEBCAM FUNCTIONALITIES (REAL-TIME DETECTION)
// ==========================================================================
async function startWebcam() {
    hideError();
    try {
        webcamStream = await navigator.mediaDevices.getUserMedia({
            video: {
                width: { ideal: 640 },
                height: { ideal: 480 },
                facingMode: 'user'
            },
            audio: false
        });
        
        webcamVideo.srcObject = webcamStream;
        webcamVideo.onloadedmetadata = () => {
            webcamVideo.play();
            webcamPlaceholder.classList.add('hidden');
            videoContainer.classList.remove('hidden');
            
            // Start the classification loop
            startWebcamDetectionLoop();
        };
    } catch (err) {
        console.error('Error accessing webcam:', err);
        showError('Gagal mengakses kamera Anda. Pastikan izin kamera diberikan dan tidak digunakan aplikasi lain.');
    }
}

function stopWebcam() {
    // Clear loop
    if (webcamIntervalId) {
        clearInterval(webcamIntervalId);
        webcamIntervalId = null;
    }
    
    // Stop tracks
    if (webcamStream) {
        webcamStream.getTracks().forEach(track => track.stop());
        webcamStream = null;
    }
    
    webcamVideo.srcObject = null;
    videoContainer.classList.add('hidden');
    webcamPlaceholder.classList.remove('hidden');
}

function startWebcamDetectionLoop() {
    // Create an offscreen canvas to extract frames
    const offscreenCanvas = document.createElement('canvas');
    const offscreenCtx = offscreenCanvas.getContext('2d');
    
    let isProcessing = false;
    
    webcamIntervalId = setInterval(async () => {
        // Only run if video is loaded and not currently processing previous frame
        if (webcamVideo.readyState !== webcamVideo.HAVE_ENOUGH_DATA || isProcessing) {
            return;
        }
        
        isProcessing = true;
        
        // Capture frame details
        const width = webcamVideo.videoWidth;
        const height = webcamVideo.videoHeight;
        offscreenCanvas.width = width;
        offscreenCanvas.height = height;
        
        offscreenCtx.drawImage(webcamVideo, 0, 0, width, height);
        const dataUrl = offscreenCanvas.toDataURL('image/jpeg', 0.7);
        
        try {
            const response = await fetch('/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ image: dataUrl })
            });
            const data = await response.json();
            
            if (data.success) {
                hideError();
                // When in webcam mode, we hide video container and show the canvas preview
                // rendering the frame dynamically
                videoContainer.classList.add('hidden');
                previewContainer.classList.remove('hidden');
                
                displayResults(data, webcamVideo);
            } else {
                // Show the warning but keep webcam going
                showError(data.error || 'Pose tidak terdeteksi.');
                // Re-show raw webcam video to guide user
                videoContainer.classList.remove('hidden');
                previewContainer.classList.add('hidden');
            }
        } catch (err) {
            console.error('Real-time classification error:', err);
            showError('Koneksi server terputus.');
            stopWebcam();
        } finally {
            isProcessing = false;
        }
    }, 850); // Query server every 850ms to manage network traffic and frame analysis speed
}

// ==========================================================================
// RESULTS VISUALIZATION & RENDER
// ==========================================================================
function displayResults(data, mediaSource) {
    // Save data for redraws on resize
    outputCanvas.dataset.lastResult = JSON.stringify(data);
    
    // Draw canvas overlay
    drawResultsOnCanvas(mediaSource, data.keypoints, data.bbox, data.orig_shape);
    
    // Display preview container
    uploadZone.classList.add('hidden');
    previewContainer.classList.remove('hidden');
    
    // Enable Result Card
    resultCard.classList.remove('inactive');
    emptyResult.classList.add('hidden');
    activeResult.classList.remove('hidden');

    // Update main text labels
    const poseName = data.prediction;
    predictedPoseName.textContent = poseName;
    
    // Load details
    const details = YOGA_DETAILS[poseName.toLowerCase()];
    if (details) {
        predictedPoseSanskrit.textContent = details.sanskrit;
        
        // Description
        document.getElementById('guideDeskripsi').innerHTML = `<p>${details.deskripsi}</p>`;
        
        // Benefits
        const benefitUl = document.querySelector('#guideManfaat .benefit-list');
        benefitUl.innerHTML = details.manfaat.map(b => `<li>${b}</li>`).join('');
        
        // Corrections
        const correctionUl = document.querySelector('#guideKoreksi .correction-list');
        correctionUl.innerHTML = details.koreksi.map(c => `<li>${c}</li>`).join('');
    } else {
        predictedPoseSanskrit.textContent = 'Pose Yoga';
        document.getElementById('guideDeskripsi').innerHTML = `<p>Deskripsi tidak tersedia.</p>`;
        document.querySelector('#guideManfaat .benefit-list').innerHTML = '';
        document.querySelector('#guideKoreksi .correction-list').innerHTML = '';
    }

    // Confidence Circular Score
    const confVal = Math.round(data.confidence * 100);
    predictedConfidence.textContent = `${confVal}%`;
    
    // Update SVG stroke-dashoffset: circumference is 283 (radius 45)
    const strokeOffset = 283 - (283 * confVal) / 100;
    confidenceProgress.style.strokeDashoffset = strokeOffset;
    
    // Add green/yellow glow depending on confidence
    if (confVal >= 80) {
        confidenceProgress.style.stroke = '#10b981'; // Emerald Green
        predictedConfidence.style.color = '#10b981';
    } else if (confVal >= 50) {
        confidenceProgress.style.stroke = '#f59e0b'; // Amber Yellow
        predictedConfidence.style.color = '#f59e0b';
    } else {
        confidenceProgress.style.stroke = '#ef4444'; // Red Danger
        predictedConfidence.style.color = '#ef4444';
    }

    // Probability Bars List (Sorted descending)
    const probs = Object.entries(data.class_probabilities)
        .map(([name, prob]) => ({ name, prob }))
        .sort((a, b) => b.prob - a.prob);

    probabilityList.innerHTML = probs.map(p => {
        const isCurrent = p.name.toLowerCase() === poseName.toLowerCase();
        const pct = Math.round(p.prob * 100);
        return `
            <div class="prob-row ${isCurrent ? 'active' : ''}">
                <div class="prob-info">
                    <span class="prob-label">${p.name}</span>
                    <span class="prob-value">${pct}%</span>
                </div>
                <div class="prob-bar-container">
                    <div class="prob-bar-fill" style="width: ${pct}%"></div>
                </div>
            </div>
        `;
    }).join('');

    // Save to History Log (Only add if it's new/different pose or uploaded, to avoid flooding in webcam mode)
    if (currentTab === 'upload' || (predictionHistory.length === 0 || predictionHistory[0].pose !== poseName)) {
        addToHistory(poseName, confVal);
    }
}

function drawResultsOnCanvas(mediaSource, keypoints, bbox, origShape) {
    const ctx = outputCanvas.getContext('2d');
    const [origH, origW] = origShape;
    
    // Find canvas boundary matching container width (limit vertical height max 450px)
    const canvasWrapper = document.querySelector('.canvas-wrapper');
    const displayWidth = Math.min(canvasWrapper.clientWidth, 600);
    const scale = displayWidth / origW;
    
    outputCanvas.width = displayWidth;
    outputCanvas.height = origH * scale;

    // Draw frame/image
    ctx.drawImage(mediaSource, 0, 0, outputCanvas.width, outputCanvas.height);

    // Draw Bounding Box (thin transparent green)
    if (bbox && bbox.reduce((a, b) => a + b, 0) > 0) {
        const [x1, y1, x2, y2] = bbox;
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.7)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]); // Dashed bounding box
        ctx.strokeRect(x1 * scale, y1 * scale, (x2 - x1) * scale, (y2 - y1) * scale);
        ctx.setLineDash([]); // Reset
    }

    // Draw Skeleton Connection lines
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    
    // Draw skeleton bone connections with cyan/blue gradient
    SKELETON_CONNECTIONS.forEach(([i, j]) => {
        const kp1 = keypoints[i];
        const kp2 = keypoints[j];
        
        // Threshold check: draw only if keypoints are confidently detected
        if (kp1[2] > 0.35 && kp2[2] > 0.35) {
            const grad = ctx.createLinearGradient(
                kp1[0] * scale, kp1[1] * scale,
                kp2[0] * scale, kp2[1] * scale
            );
            grad.addColorStop(0, '#10b981'); // Emerald
            grad.addColorStop(1, '#3b82f6'); // Sapphire Blue
            
            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(kp1[0] * scale, kp1[1] * scale);
            ctx.lineTo(kp2[0] * scale, kp2[1] * scale);
            ctx.stroke();
        }
    });

    // Draw Keypoint nodes
    keypoints.forEach((kp, idx) => {
        const [x, y, conf] = kp;
        if (conf > 0.35) {
            ctx.beginPath();
            ctx.arc(x * scale, y * scale, 5.5, 0, 2 * Math.PI);
            
            // Distinguish facial landmarks from core skeletal joints
            if (idx < 5) {
                ctx.fillStyle = '#f59e0b'; // Amber Yellow (eyes, nose, face)
            } else {
                ctx.fillStyle = '#10b981'; // Emerald Green (limbs, shoulders, joints)
            }
            
            ctx.fill();
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = '#ffffff';
            ctx.stroke();
        }
    });
}

// ==========================================================================
// HISTORY MANAGEMENT
// ==========================================================================
function addToHistory(pose, confidence) {
    const timestamp = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const item = {
        pose: pose,
        confidence: confidence,
        time: timestamp,
        id: Date.now()
    };
    
    // Keep max 15 entries
    predictionHistory.unshift(item);
    if (predictionHistory.length > 15) {
        predictionHistory.pop();
    }
    
    localStorage.setItem('yoga_prediction_history', JSON.stringify(predictionHistory));
    renderHistory();
}

function renderHistory() {
    if (predictionHistory.length === 0) {
        historyList.innerHTML = '<div class="empty-history">Belum ada riwayat deteksi</div>';
        return;
    }
    
    historyList.innerHTML = predictionHistory.map(item => `
        <div class="history-item">
            <div class="history-item-left">
                <span class="history-item-pose">${item.pose}</span>
                <span class="history-item-time">${item.time}</span>
            </div>
            <div class="history-item-right">
                <span class="history-item-conf">${item.confidence}%</span>
            </div>
        </div>
    `).join('');
}

function clearHistory() {
    predictionHistory = [];
    localStorage.removeItem('yoga_prediction_history');
    renderHistory();
}

// ==========================================================================
// HELPER INTERFACE ACTIONS (RESET, LOADING, ERROR)
// ==========================================================================
function resetView() {
    // Reset file input
    fileInput.value = '';
    activeImageSrc = null;
    activeImageData = null;
    
    // Hide preview, show appropriate inputs
    previewContainer.classList.add('hidden');
    outputCanvas.dataset.lastResult = '';
    
    if (currentTab === 'upload') {
        uploadZone.classList.remove('hidden');
    } else {
        // If in webcam mode and resets, restart raw video
        videoContainer.classList.remove('hidden');
    }

    // Reset Result Card to empty state
    resultCard.classList.add('inactive');
    emptyResult.classList.remove('hidden');
    activeResult.classList.add('hidden');
}

function showLoading(text) {
    loadingText.textContent = text;
    loadingOverlay.classList.remove('hidden');
}

function hideLoading() {
    loadingOverlay.classList.add('hidden');
}

function showError(msg) {
    errorMessage.textContent = msg;
    errorAlert.classList.remove('hidden');
}

function hideError() {
    errorAlert.classList.add('hidden');
}
