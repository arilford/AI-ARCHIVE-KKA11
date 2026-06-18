/* script.js */
document.addEventListener('DOMContentLoaded', () => {

    /* === Widget Kimi Agent Global === */
    const kimiWidget = document.querySelector('.kimi-agent-widget');
    if (kimiWidget) {
        kimiWidget.addEventListener('click', () => {
            alert('Form Kelompok 11: Selamat menjelajahi waktu! Arsip ini memuat evolusi kecerdasan buatan dari mekanik klasik hingga komputasi generatif.');
        });
    }

    /* === Animasi Latar Partikel Emas (Halaman Utama) === */
    const particleCanvas = document.getElementById('particle-canvas');
    if (particleCanvas) {
        const pCtx = particleCanvas.getContext('2d');
        let particlesArray = [];
        const numberOfParticles = 75;

        function resizeParticleCanvas() {
            particleCanvas.width = window.innerWidth;
            particleCanvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeParticleCanvas);
        resizeParticleCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * particleCanvas.width;
                this.y = Math.random() * particleCanvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = (Math.random() * 0.4) - 0.2;
                this.speedY = (Math.random() * 0.5) - 0.1;
                this.opacity = Math.random() * 0.5 + 0.2;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > particleCanvas.width) this.speedX = -this.speedX;
                if (this.y < 0 || this.y > particleCanvas.height) this.speedY = -this.speedY;
            }
            draw() {
                pCtx.save();
                pCtx.shadowBlur = 8;
                pCtx.shadowColor = '#D4AF37';
                pCtx.fillStyle = `rgba(214, 175, 55, ${this.opacity})`;
                pCtx.beginPath();
                pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                pCtx.closePath();
                pCtx.fill();
                pCtx.restore();
            }
        }

        function initParticles() {
            particlesArray = [];
            for(let i=0; i<numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            pCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
            for(let i=0; i<particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            requestAnimationFrame(animateParticles);
        }
        initParticles();
        animateParticles();
    }

    /* === Animasi Bola 3D Molekular (Halaman Utama) === */
    const sphereCanvas = document.getElementById('sphere-canvas');
    if (sphereCanvas) {
        const sCtx = sphereCanvas.getContext('2d');
        let nodes = [];
        const numNodes = 32;
        const sphereRadius = 100;
        let angleX = 0.003;
        let angleY = 0.005;

        for(let i=0; i < numNodes; i++) {
            let phi = Math.acos(-1 + (2 * i) / numNodes);
            let theta = Math.sqrt(numNodes * Math.PI) * phi;
            nodes.push({
                x: sphereRadius * Math.sin(phi) * Math.cos(theta),
                y: sphereRadius * Math.sin(phi) * Math.sin(theta),
                z: sphereRadius * Math.cos(phi)
            });
        }

        function rotateX(node, angle) {
            let cos = Math.cos(angle);
            let sin = Math.sin(angle);
            return { x: node.x, y: node.y * cos - node.z * sin, z: node.y * sin + node.z * cos };
        }

        function rotateY(node, angle) {
            let cos = Math.cos(angle);
            let sin = Math.sin(angle);
            return { x: node.x * cos + node.z * sin, y: node.y, z: -node.x * sin + node.z * cos };
        }

        function draw3DSphereMesh() {
            sCtx.clearRect(0, 0, sphereCanvas.width, sphereCanvas.height);
            let cx = sphereCanvas.width / 2;
            let cy = sphereCanvas.height / 2;
            
            let projectedNodes = nodes.map(node => {
                let r = rotateX(node, angleX);
                r = rotateY(r, angleY);
                let k = 300 / (300 - r.z); 
                return { x: r.x * k + cx, y: r.y * k + cy, z: r.z };
            });

            nodes = nodes.map(node => {
                let r = rotateX(node, 0.004);
                return rotateY(r, 0.005);
            });

            sCtx.strokeStyle = 'rgba(214, 175, 55, 0.15)';
            sCtx.lineWidth = 1;
            for(let i=0; i<projectedNodes.length; i++) {
                for(let j=i+1; j<projectedNodes.length; j++) {
                    let dist = Math.hypot(projectedNodes[i].x - projectedNodes[j].x, projectedNodes[i].y - projectedNodes[j].y);
                    if(dist < 110) {
                        sCtx.beginPath();
                        sCtx.moveTo(projectedNodes[i].x, projectedNodes[i].y);
                        sCtx.lineTo(projectedNodes[j].x, projectedNodes[j].y);
                        sCtx.stroke();
                    }
                }
            }

            projectedNodes.forEach(node => {
                let size = (node.z + sphereRadius) / (2 * sphereRadius) * 4 + 2;
                sCtx.save();
                sCtx.shadowBlur = 6;
                sCtx.shadowColor = '#D4AF37';
                sCtx.fillStyle = node.z > 0 ? 'rgba(214, 175, 55, 0.9)' : 'rgba(214, 175, 55, 0.3)';
                sCtx.beginPath();
                sCtx.arc(node.x, node.y, size, 0, Math.PI * 2);
                sCtx.fill();
                sCtx.restore();
            });

            requestAnimationFrame(draw3DSphereMesh);
        }
        draw3DSphereMesh();
    }

    /* === Logika Engine Kuis Interaktif (Halaman Kuis) === */
    const playableAreaElem = document.getElementById('quiz-playable-area');
    if (playableAreaElem) {
        const quizDataset = [
            { q: "Siapa yang diakui menciptakan algoritma komputer pertama di dunia untuk Analytical Engine?", a: ["Charles Babbage", "Ada Lovelace", "Alan Turing", "John McCarthy"], c: 1 },
            { q: "Apa nama raksasa perunggu otomatis dalam mitologi Yunani kuno yang dipandang sebagai konsep awal robot imajiner?", a: ["Titan", "Talos", "Colossus", "Argos"], c: 1 },
            { q: "Tahun berapakah istilah resmi 'Artificial Intelligence' pertama kali dicetuskan ke publik ilmiah?", a: ["1948", "1950", "1956", "1965"], c: 2 },
            { q: "Nama konferensi ilmiah legendaris yang menjadi tonggak lahirnya disiplin ilmu AI modern adalah...", a: ["Dartmouth Conference", "Princeton Workshop", "MIT Summit", "Stanford Project"], c: 0 },
            { q: "Siapa ilmuwan penemu utama yang mengusulkan pengujian 'Imitation Game' (Tes Turing) pada tahun 1950?", a: ["Marvin Minsky", "Alan Turing", "John von Neumann", "Claude Shannon"], c: 1 },
            { q: "Bahasa pemrograman klasik tingkat tinggi yang diciptakan khusus untuk riset AI awal adalah...", a: ["FORTRAN", "LISP", "COBOL", "ALGOL"], c: 1 },
            { q: "Program kecerdasan buatan pertama di dunia yang mampu meniru cara kerja psikoterapis (1966) bernama...", a: ["Siri", "ELIZA", "SHRDLU", "Watson"], c: 1 },
            { q: "Periode krisis saat riset AI kehilangan kepercayaan publik dan pendanaan dipangkas besar-besaran disebut...", a: ["AI Winter", "Dark Era of Tech", "Silicon Fall", "Cyber Crisis"], c: 0 },
            { q: "Sistem cerdas komersial berbasis aturan terstruktur if-then yang dominan dikembangkan pada era 1980-an disebut...", a: ["Neural Network", "Expert Systems", "Deep Learning", "Genetic Algorithms"], c: 1 },
            { q: "Nama superkomputer besutan IBM yang mengalahkan master catur dunia Garry Kasparov tahun 1997 adalah...", a: ["Watson", "Deep Blue", "AlphaGo", "Blue Gene"], c: 1 },
            { q: "Model jaringan saraf dalam (Deep Neural Network) mana yang memenangkan kompetisi ImageNet secara mutlak pada 2012?", a: ["AlexNet", "LeNet", "ResNet", "VGG"], c: 0 },
            { q: "Arsitektur jaringan saraf revolusioner yang dikenalkan tahun 2017 dan mendasari seluruh kemajuan LLM saat ini adalah...", a: ["RNN", "CNN", "Transformers", "LSTM"], c: 2 },
            { q: "Program super cerdas dari DeepMind yang memecahkan rekor mengalahkan juara dunia dalam permainan papan 'Go' adalah...", a: ["AlphaGo", "Deep Blue", "Watson", "Gemini"], c: 0 },
            { q: "Siapa ilmuwan yang dijuluki sebagai pelopor jaringan saraf tiruan modern dan peraih Turing Award bersama Yann LeCun & Yoshua Bengio?", a: ["Geoffrey Hinton", "Andrew Ng", "Sam Altman", "Demis Hassabis"], c: 0 },
            { q: "Tahun berapa platform ChatGPT pertama kali diluncurkan secara publik oleh OpenAI hingga memicu booming AI Generatif?", a: ["2020", "2021", "2022", "2023"], c: 2 },
            { q: "Apa kepanjangan utama dari akronim istilah perkembangan AI masa depan 'AGI'?", a: ["Artificial General Intelligence", "Automated Global Network", "Advanced Generative Intel", "Analytical Graphical Integration"], c: 0 },
            { q: "Karakteristik utama yang membedakan era AI Generatif dengan era AI Prediktif konvensional adalah...", a: ["Kemampuan menciptakan konten baru", "Kecepatan kalkulasi matematika saja", "Penggunaan memori magnetik baku", "Ketergantungan penuh pada hardware uap"], c: 0 },
            { q: "Siapa nama rekan kerja Charles Babbage yang menyusun visi teoritis komputasi simbolik di abad ke-19?", a: ["Mary Shelley", "Ada Lovelace", "Marie Curie", "Rosalind Franklin"], c: 1 },
            { q: "Struktur komputasi paling sederhana buatan Frank Rosenblatt tahun 1957 yang meniru fungsi sel neuron biologis disebut...", a: ["Perceptron", "Transistor Cell", "Logic Module", "Binary Trigger"], c: 0 },
            { q: "Program AI pertama bernama 'Logic Theorist' dikembangkan oleh Allen Newell dan...", a: ["Herbert A. Simon", "John McCarthy", "Marvin Minsky", "Steve Jobs"], c: 0 },
            { q: "Algoritma optimasi balik krusial yang dipopulerkan tahun 1986 guna melatih jaringan saraf multi-layer secara efektif adalah...", a: ["Backpropagation", "Linear Regression", "Dijkstra Search", "Bubble Sort"], c: 0 },
            { q: "Sistem komputer buatan IBM yang memenangkan kontes kuis pintar kognitif Amerika Serikat 'Jeopardy!' tahun 2011 adalah...", a: ["Deep Blue", "Watson", "AlphaZero", "Macintosh"], c: 1 },
            { q: "Buku teks akademis panduan standar AI global terpopuler 'Artificial Intelligence: A Modern Approach' ditulis oleh Stuart Russell dan...", a: ["Peter Norvig", "Yann LeCun", "Fei-Fei Li", "Richard Sutton"], c: 0 },
            { q: "Fenomena eror di mana model bahasa besar (LLM) menghasilkan respons salah secara meyakinkan namun tidak akurat disebut...", a: ["Hallucination", "Overclocking", "Debugging Limit", "Glitch Pattern"], c: 0 },
            { q: "Dari era awal manakah benih obsesi otomatisasi dan entitas berpikir non-organik pertama kali tercatat dalam sejarah peradaban?", a: ["Mitologi Klasik Kuno", "Revolusi Industri Inggris", "Perang Dunia Kedua", "Abad Pencerahan Eropa"], c: 0 }
        ];

        let currentQuestionIdx = 0;
        let runningScore = 0;
        let interactionLocked = false;

        const questionTextElem = document.getElementById('active-question-text');
        const optionsGridElem = document.getElementById('active-options-grid');
        const progressFillElem = document.getElementById('progress-fill');
        const counterStatusElem = document.getElementById('quiz-counter-status');
        const summaryBoardElem = document.getElementById('quiz-summary-board');
        const scoreDigitsElem = document.getElementById('result-score-digits');
        const badgeTextElem = document.getElementById('result-badge-text');

        function renderActiveQuestion() {
            interactionLocked = false;
            let currentQuestionData = quizDataset[currentQuestionIdx];
            
            questionTextElem.innerText = currentQuestionData.q;
            counterStatusElem.innerText = `Soal ${currentQuestionIdx + 1} dari ${quizDataset.length}`;
            progressFillElem.style.width = `${((currentQuestionIdx + 1) / quizDataset.length) * 100}%`;
            
            optionsGridElem.innerHTML = '';
            currentQuestionData.a.forEach((optionText, idx) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.innerText = optionText;
                btn.onclick = () => processUserChoice(idx, btn);
                optionsGridElem.appendChild(btn);
            });
        }

        function processUserChoice(selectedIdx, targetBtn) {
            if(interactionLocked) return;
            interactionLocked = true;
            
            let correctAnswerIdx = quizDataset[currentQuestionIdx].c;
            const collectionOfOptionBtns = optionsGridElem.getElementsByClassName('option-btn');
            
            if(selectedIdx === correctAnswerIdx) {
                targetBtn.classList.add('correct-glow');
                runningScore++;
            } else {
                targetBtn.classList.add('wrong-glow');
                collectionOfOptionBtns[correctAnswerIdx].classList.add('correct-glow');
            }
            
            setTimeout(() => {
                currentQuestionIdx++;
                if(currentQuestionIdx < quizDataset.length) {
                    renderActiveQuestion();
                } else {
                    terminateQuizWithSummary();
                }
            }, 1500);
        }

        function terminateQuizWithSummary() {
            playableAreaElem.style.display = 'none';
            summaryBoardElem.style.display = 'block';
            scoreDigitsElem.innerText = `${runningScore} / ${quizDataset.length}`;
            
            if(runningScore === quizDataset.length) { badgeTextElem.innerText = "Sempurna & Mutlak"; } 
            else if(runningScore >= 18) { badgeTextElem.innerText = "Luar Biasa"; } 
            else if(runningScore >= 12) { badgeTextElem.innerText = "Penjelajah Sejarah Baik"; } 
            else { badgeTextElem.innerText = "Pengamat Garis Waktu"; }
        }

        // Ekspos ke global window agar dapat dipanggil oleh inline onclick di HTML
        window.restartQuizLocal = function() {
            currentQuestionIdx = 0;
            runningScore = 0;
            summaryBoardElem.style.display = 'none';
            playableAreaElem.style.display = 'block';
            renderActiveQuestion();
        }

        renderActiveQuestion();
    }

    /* === Scroll Spy untuk Navbar Aktif (Mendukung Multi-Halaman) === */
    const structuralSections = document.querySelectorAll('section');
    const navigationLinks = document.querySelectorAll('.nav-link');
    
    if (structuralSections.length > 0) {
        window.addEventListener('scroll', () => {
            let activeId = '';
            structuralSections.forEach(section => {
                const sectionTopOffset = section.offsetTop;
                if(pageYOffset >= (sectionTopOffset - 220)) {
                    activeId = section.getAttribute('id');
                }
            });

            // Hanya perbarui tautan hash dalam halaman yang sama
            navigationLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    link.classList.remove('active');
                    if(href === `#${activeId}`) {
                        link.classList.add('active');
                    }
                }
            });
        });
    }
});