// ========== MODULES DATA: 6 Modules, EACH WITH 4 DISTINCT UNITS ==========
// Year 1: Modules 1, 2, 3 | Year 2: Modules 4, 5, 6
const modulesLibrary = [
    { 
        number: 1, 
        name: "Programming Fundamentals", 
        code: "CSC 101", 
        year: 1, 
        units: [
            "Procedural Programming", 
            "Object-Oriented Concepts", 
            "Data Structures Basics", 
            "Algorithm Design & Analysis"
        ] 
    },
    { 
        number: 2, 
        name: "Web Development", 
        code: "CSC 102", 
        year: 1, 
        units: [
            "HTML5 & CSS3 Fundamentals", 
            "JavaScript & DOM Manipulation", 
            "Responsive & Mobile Design", 
            "Frontend Frameworks (React)"
        ] 
    },
    { 
        number: 3, 
        name: "Database Systems", 
        code: "CSC 201", 
        year: 1, 
        units: [
            "SQL & Relational Database Design", 
            "Normalization & Query Optimization", 
            "NoSQL Databases (MongoDB)", 
            "Transactions & Concurrency Control"
        ] 
    },
    { 
        number: 4, 
        name: "Operating Systems", 
        code: "CSC 203", 
        year: 2, 
        units: [
            "Process & Thread Management", 
            "Memory Management & Virtualization", 
            "File Systems & I/O Operations", 
            "Linux/Unix System Programming"
        ] 
    },
    { 
        number: 5, 
        name: "Computer Networks", 
        code: "CSC 205", 
        year: 2, 
        units: [
            "OSI & TCP/IP Models", 
            "IP Addressing & Subnetting", 
            "Routing Protocols (RIP, OSPF)", 
            "Network Security & Cryptography"
        ] 
    },
    { 
        number: 6, 
        name: "Software Engineering", 
        code: "CSC 207", 
        year: 2, 
        units: [
            "SDLC Models (Waterfall, Agile)", 
            "UML Diagrams & System Design", 
            "Software Testing & QA", 
            "Project Management & Git Workflow"
        ] 
    }
];

// Pre-filled realistic average marks (range 62-78)
const defaultMarks = {};
for (let m = 1; m <= 6; m++) {
    for (let u = 0; u < 4; u++) {
        defaultMarks[`mod${m}_unit${u}_cat`] = Math.floor(Math.random() * (78 - 65 + 1) + 65);
        defaultMarks[`mod${m}_unit${u}_exam`] = Math.floor(Math.random() * (75 - 62 + 1) + 62);
        defaultMarks[`mod${m}_unit${u}_prac`] = Math.floor(Math.random() * (80 - 68 + 1) + 68);
    }
}

// Load or initialize marks storage
let marksStore = JSON.parse(localStorage.getItem("felix_modules_marks_final"));
if (!marksStore) {
    marksStore = defaultMarks;
    localStorage.setItem("felix_modules_marks_final", JSON.stringify(marksStore));
}

function persistMarks() { 
    localStorage.setItem("felix_modules_marks_final", JSON.stringify(marksStore)); 
}

function getMarkKey(modNumber, unitIdx, type) { 
    return `mod${modNumber}_unit${unitIdx}_${type}`; 
}

function updateMark(modNumber, unitIdx, type, val) {
    const key = getMarkKey(modNumber, unitIdx, type);
    if (val === "" || isNaN(parseFloat(val))) {
        delete marksStore[key];
    } else { 
        let num = Math.min(100, Math.max(0, parseFloat(val))); 
        marksStore[key] = num; 
    }
    persistMarks();
}

function getMark(modNumber, unitIdx, type) {
    let val = marksStore[getMarkKey(modNumber, unitIdx, type)];
    return val !== undefined ? val : "";
}

let currentYearFilter = 1;
let currentModuleFilter = "all";

function handleMarkChange(e) {
    const modNumber = parseInt(e.target.dataset.mod);
    const unitIdx = parseInt(e.target.dataset.unit);
    const type = e.target.dataset.type;
    updateMark(modNumber, unitIdx, type, e.target.value);
    e.target.value = getMark(modNumber, unitIdx, type);
}

function renderModules() {
    const container = document.getElementById("modulesParent");
    if (!container) return;
    container.innerHTML = "";
    
    let filtered = modulesLibrary.filter(mod => mod.year === currentYearFilter);
    if (currentModuleFilter !== "all") {
        filtered = filtered.filter(mod => mod.number === parseInt(currentModuleFilter));
    }
    
    if (filtered.length === 0) {
        container.innerHTML = `<div class="no-modules-msg" style="text-align:center; color:white; background:rgba(0,0,0,0.5); padding:2rem; border-radius:40px;">
            <i class="fas fa-info-circle"></i> No modules match the selected filters.
        </div>`;
        return;
    }
    
    filtered.forEach(mod => {
        const card = document.createElement("div");
        card.className = "module-card-collapsible";
        
        const header = document.createElement("div");
        header.className = "module-header-click";
        header.innerHTML = `
            <div class="module-title-num">
                <div class="module-num">${mod.number}</div>
                <h3>${mod.name} <span style="font-size:0.75rem;">(${mod.code})</span><span class="year-badge-small">Year ${mod.year}</span></h3>
            </div>
            <div class="toggle-icon"><i class="fas fa-chevron-down"></i></div>
        `;
        
        const unitsDiv = document.createElement("div");
        unitsDiv.className = "units-hidden";
        let unitsHtml = "";
        
        mod.units.forEach((unit, unitIdx) => {
            const catVal = getMark(mod.number, unitIdx, 'cat');
            const examVal = getMark(mod.number, unitIdx, 'exam');
            const pracVal = getMark(mod.number, unitIdx, 'prac');
            unitsHtml += `
                <div class="unit-item-modern">
                    <div class="unit-name">
                        <i class="fas fa-caret-right" style="color:#dc4c3a;"></i> 
                        ${unit}
                    </div>
                    <div class="marks-group">
                        <div class="mark-chip">
                            <label><i class="fas fa-pen-fancy"></i> CAT</label> 
                            <input type="number" step="0.5" min="0" max="100" 
                                   data-mod="${mod.number}" data-unit="${unitIdx}" data-type="cat" 
                                   value="${catVal}">
                        </div>
                        <div class="mark-chip">
                            <label><i class="fas fa-book"></i> EXAM</label> 
                            <input type="number" step="0.5" min="0" max="100" 
                                   data-mod="${mod.number}" data-unit="${unitIdx}" data-type="exam" 
                                   value="${examVal}">
                        </div>
                        <div class="mark-chip">
                            <label><i class="fas fa-flask"></i> PRAC</label> 
                            <input type="number" step="0.5" min="0" max="100" 
                                   data-mod="${mod.number}" data-unit="${unitIdx}" data-type="prac" 
                                   value="${pracVal}">
                        </div>
                    </div>
                </div>
            `;
        });
        
        unitsDiv.innerHTML = unitsHtml;
        card.appendChild(header);
        card.appendChild(unitsDiv);
        
        // Toggle functionality
        header.addEventListener("click", (e) => {
            e.stopPropagation();
            unitsDiv.classList.toggle("show");
            const icon = header.querySelector(".toggle-icon i");
            if (unitsDiv.classList.contains("show")) {
                icon.classList.remove("fa-chevron-down");
                icon.classList.add("fa-chevron-up");
            } else {
                icon.classList.remove("fa-chevron-up");
                icon.classList.add("fa-chevron-down");
            }
        });
        
        container.appendChild(card);
    });
    
    // Attach input listeners
    document.querySelectorAll(".mark-chip input").forEach(inp => {
        inp.removeEventListener("change", handleMarkChange);
        inp.addEventListener("change", handleMarkChange);
    });
}

function setupFilters() {
    const yearBtns = document.querySelectorAll(".year-btn");
    const moduleBtns = document.querySelectorAll(".module-btn");
    
    yearBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            yearBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentYearFilter = parseInt(btn.dataset.year);
            renderModules();
        });
    });
    
    moduleBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            moduleBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentModuleFilter = btn.dataset.module;
            renderModules();
        });
    });
}

function loadVideos() {
    const videos = [
        { title: "🎥 Algorithms in Action", url: "https://www.youtube.com/embed/HXV3zeQKqGY" },
        { title: "💻 Full Stack Project Demo", url: "https://www.youtube.com/embed/8euwgKfQrW4" },
        { title: "🗄️ Database Optimization Techniques", url: "https://www.youtube.com/embed/W6NZfCO5SIk" }
    ];
    const videoContainer = document.getElementById("videoEvidence");
    if (!videoContainer) return;
    
    videoContainer.innerHTML = videos.map(v => `
        <div style="margin-bottom:1.2rem;">
            <div style="font-weight:700; margin-bottom:6px;">
                <i class="fas fa-play-circle" style="color:#dc4c3a;"></i> ${v.title}
            </div>
            <iframe src="${v.url}" style="width:100%; height:190px; border-radius:24px; border:none;" 
                    allowfullscreen title="${v.title}"></iframe>
        </div>
    `).join('');
}

// Image Gallery Functions
function setupImageGallery(uploadBtnId, fileInputId, galleryId, storageKey) {
    const uploadBtn = document.getElementById(uploadBtnId);
    const fileInput = document.getElementById(fileInputId);
    const gallery = document.getElementById(galleryId);
    if (!uploadBtn || !fileInput || !gallery) return;
    
    const savedImages = JSON.parse(localStorage.getItem(storageKey) || "[]");
    
    function renderGallery() {
        if (savedImages.length === 0) {
            gallery.innerHTML = '<div style="color:#888; font-size:0.8rem; padding:10px;">No images uploaded yet. Click the button above to add images.</div>';
            return;
        }
        gallery.innerHTML = savedImages.map((src, idx) => `
            <img src="${src}" class="evidence-img" onclick="window.open('${src}','_blank')" alt="Evidence ${idx}">
        `).join('');
    }
    
    uploadBtn.onclick = () => fileInput.click();
    fileInput.onchange = (e) => {
        Array.from(e.target.files).forEach(file => {
            if (file.type.startsWith("image/")) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    savedImages.push(ev.target.result);
                    localStorage.setItem(storageKey, JSON.stringify(savedImages));
                    renderGallery();
                };
                reader.readAsDataURL(file);
            }
        });
        fileInput.value = "";
    };
    renderGallery();
}

function setupProfile() {
    const trigger = document.getElementById("uploadProfileTrigger");
    const fileInput = document.getElementById("realUpload");
    const avatar = document.getElementById("profileImagePreview");
    
    if (!trigger || !fileInput || !avatar) return;
    
    const savedImg = localStorage.getItem("felix_profile_image_final");
    if (savedImg) avatar.src = savedImg;
    
    trigger.onclick = () => fileInput.click();
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                avatar.src = ev.target.result;
                localStorage.setItem("felix_profile_image_final", ev.target.result);
            };
            reader.readAsDataURL(file);
        }
    };
}

function createParticles() {
    const container = document.getElementById("particlesContainer");
    if (!container) return;
    
    for (let i = 0; i < 45; i++) {
        const particle = document.createElement("div");
        particle.classList.add("part");
        const size = Math.random() * 10 + 3;
        particle.style.width = size + "px";
        particle.style.height = size + "px";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration = Math.random() * 20 + 12 + "s";
        particle.style.animationDelay = Math.random() * 10 + "s";
        particle.style.background = `rgba(220, 76, 58, ${Math.random() * 0.35})`;
        container.appendChild(particle);
    }
}

// Initialize everything when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    renderModules();
    setupFilters();
    loadVideos();
    setupProfile();
    createParticles();
    
    // Setup image galleries
    setupImageGallery("uploadCatBtn", "catUploadInput", "catGallery", "felix_cat_images");
    setupImageGallery("uploadExamBtn", "examUploadInput", "examGallery", "felix_exam_images");
    setupImageGallery("uploadPracBtn", "pracUploadInput", "pracGallery", "felix_prac_images");
    setupImageGallery("uploadGeneralBtn", "generalUploadInput", "generalGallery", "felix_general_images");
});