        const bibleBooks = [
            { id: 1, name: "Gênesis", ch: 50 }, { id: 2, name: "Êxodo", ch: 40 }, { id: 3, name: "Levítico", ch: 27 },
            { id: 4, name: "Números", ch: 36 }, { id: 5, name: "Deuteronômio", ch: 34 }, { id: 6, name: "Josué", ch: 24 },
            { id: 7, name: "Juízes", ch: 21 }, { id: 8, name: "Rute", ch: 4 }, { id: 9, name: "1 Samuel", ch: 31 },
            { id: 10, name: "2 Samuel", ch: 24 }, { id: 11, name: "1 Reis", ch: 22 }, { id: 12, name: "2 Reis", ch: 25 },
            { id: 13, name: "1 Crônicas", ch: 29 }, { id: 14, name: "2 Crônicas", ch: 36 }, { id: 15, name: "Esdras", ch: 10 },
            { id: 16, name: "Neemias", ch: 13 }, { id: 17, name: "Ester", ch: 10 }, { id: 18, name: "Jó", ch: 42 },
            { id: 19, name: "Salmos", ch: 150 }, { id: 20, name: "Provérbios", ch: 31 }, { id: 21, name: "Eclesiastes", ch: 12 },
            { id: 22, name: "Cânticos", ch: 8 }, { id: 23, name: "Isaías", ch: 66 }, { id: 24, name: "Jeremias", ch: 52 },
            { id: 25, name: "Lamentações", ch: 5 }, { id: 26, name: "Ezequiel", ch: 48 }, { id: 27, name: "Daniel", ch: 12 },
            { id: 28, name: "Oseias", ch: 14 }, { id: 29, name: "Joel", ch: 3 }, { id: 30, name: "Amós", ch: 9 },
            { id: 31, name: "Obadias", ch: 1 }, { id: 32, name: "Jonas", ch: 4 }, { id: 33, name: "Miqueias", ch: 7 },
            { id: 34, name: "Naum", ch: 3 }, { id: 35, name: "Habacuque", ch: 3 }, { id: 36, name: "Sofonias", ch: 3 },
            { id: 37, name: "Ageu", ch: 2 }, { id: 38, name: "Zacarias", ch: 14 }, { id: 39, name: "Malaquias", ch: 4 },
            { id: 40, name: "Mateus", ch: 28 }, { id: 41, name: "Marcos", ch: 16 }, { id: 42, name: "Lucas", ch: 24 },
            { id: 43, name: "João", ch: 21 }, { id: 44, name: "Atos", ch: 28 }, { id: 45, name: "Romanos", ch: 16 },
            { id: 46, name: "1 Coríntios", ch: 16 }, { id: 47, name: "2 Coríntios", ch: 13 }, { id: 48, name: "Gálatas", ch: 6 },
            { id: 49, name: "Efésios", ch: 6 }, { id: 50, name: "Filipenses", ch: 4 }, { id: 51, name: "Colossenses", ch: 4 },
            { id: 52, name: "1 Tessalonicenses", ch: 5 }, { id: 53, name: "2 Tessalonicenses", ch: 3 }, { id: 54, name: "1 Timóteo", ch: 6 },
            { id: 55, name: "2 Timóteo", ch: 4 }, { id: 56, name: "Tito", ch: 3 }, { id: 57, name: "Filemom", ch: 1 },
            { id: 58, name: "Hebreus", ch: 13 }, { id: 59, name: "Tiago", ch: 5 }, { id: 60, name: "1 Pedro", ch: 5 },
            { id: 61, name: "2 Pedro", ch: 3 }, { id: 62, name: "1 João", ch: 5 }, { id: 63, name: "2 João", ch: 1 },
            { id: 64, name: "3 João", ch: 1 }, { id: 65, name: "Judas", ch: 1 }, { id: 66, name: "Apocalipse", ch: 22 }
        ];


        let state = {
            hasPlan: false,
            plan: [],
            dailyChapters: 3,
            streak: 0,
            lastReadDate: null,
            theme: 'light',
            notifications: false
        };

        const totalBibleChapters = 1189;
        
        function getBookById(id) {
            return bibleBooks.find(b => b.id === parseInt(id));
        }

        function getTodayDateStr() {
            return new Date().toISOString().split('T')[0];
        }

       
        function initApp() {
            const savedState = localStorage.getItem('holyPlannerState');
            if (savedState) {
                state = { ...state, ...JSON.parse(savedState) };
            }

            applyTheme();
            setupFormListeners();

            setTimeout(() => {
                document.getElementById('splash-screen').style.opacity = '0';
                setTimeout(() => {
                    document.getElementById('splash-screen').style.display = 'none';
                    if (state.hasPlan) {
                        document.getElementById('bottom-nav').style.display = 'flex';
                        switchTab('home');
                        updateDailyVerse();
                        checkStreak();
                    } else {
                        populateSelects();
                        showScreen('onboarding-screen');
                    }
                }, 700);
            }, 1800);
        }

        function saveState() {
            localStorage.setItem('holyPlannerState', JSON.stringify(state));
        }

 
        function populateSelects() {
            const sb = document.getElementById('start-book');
            const eb = document.getElementById('end-book');
            
            bibleBooks.forEach(b => {
                const opt1 = new Option(b.name, b.id);
                const opt2 = new Option(b.name, b.id);
                sb.add(opt1);
                eb.add(opt2);
            });

            sb.value = 1;
            eb.value = 66;

            updateChapters('start');
            updateChapters('end');

            sb.addEventListener('change', () => updateChapters('start'));
            eb.addEventListener('change', () => updateChapters('end'));
        }

        function updateChapters(type) {
            const bookId = document.getElementById(`${type}-book`).value;
            const book = getBookById(bookId);
            const chapterSelect = document.getElementById(`${type}-chapter`);
            
            chapterSelect.innerHTML = '';
            for (let i = 1; i <= book.ch; i++) {
                chapterSelect.add(new Option(`Capítulo ${i}`, i));
            }
            if(type === 'end') {
                chapterSelect.value = book.ch;
            }
        }

        function setupFormListeners() {
            let tempDaily = 3;
            
            document.getElementById('btn-minus').onclick = () => { if(tempDaily > 1) { tempDaily--; document.getElementById('daily-chapters-display').innerText = tempDaily; } };
            document.getElementById('btn-plus').onclick = () => { if(tempDaily < 50) { tempDaily++; document.getElementById('daily-chapters-display').innerText = tempDaily; } };

            document.getElementById('setup-form').addEventListener('submit', (e) => {
                e.preventDefault();
                generatePlan(
                    parseInt(document.getElementById('start-book').value),
                    parseInt(document.getElementById('start-chapter').value),
                    parseInt(document.getElementById('end-book').value),
                    parseInt(document.getElementById('end-chapter').value),
                    tempDaily
                );
            });

            document.getElementById('set-minus').onclick = () => { 
                if(state.dailyChapters > 1) { 
                    state.dailyChapters--; 
                    document.getElementById('set-daily').innerText = state.dailyChapters; 
                    saveState();
                    updateUI();
                } 
            };
            document.getElementById('set-plus').onclick = () => { 
                if(state.dailyChapters < 50) { 
                    state.dailyChapters++; 
                    document.getElementById('set-daily').innerText = state.dailyChapters; 
                    saveState();
                    updateUI();
                } 
            };

            document.getElementById('btn-reset').onclick = () => {
                if(confirm("Tem certeza que deseja criar um novo plano? Seu progresso atual será arquivado/perdido.")) {
                    state.hasPlan = false;
                    state.plan = [];
                    saveState();
                    location.reload();
                }
            };

            const themeToggle = document.getElementById('theme-toggle');
            themeToggle.checked = state.theme === 'dark';
            themeToggle.addEventListener('change', (e) => {
                state.theme = e.target.checked ? 'dark' : 'light';
                applyTheme();
                saveState();
            });

            document.getElementById('btn-notify').onclick = async () => {
                if ("Notification" in window) {
                    let permission = await Notification.requestPermission();
                    if(permission === "granted") {
                        state.notifications = true;
                        saveState();
                        alert("Notificações ativadas!");
                        document.getElementById('btn-notify').innerText = "Ativo";
                        document.getElementById('btn-notify').classList.add('bg-green-100', 'text-green-600', 'dark:bg-green-900/30', 'dark:text-green-400');
                    }
                } else {
                    alert("Seu navegador não suporta notificações.");
                }
            };
        }

        function generatePlan(sBook, sChap, eBook, eChap, daily) {
            let planArray = [];
            let currentBookId = sBook;
            let currentChap = sChap;
            let isDone = false;

            while (!isDone) {
                planArray.push({
                    bookId: currentBookId,
                    chapter: currentChap,
                    read: false,
                    readDate: null
                });

                if (currentBookId === eBook && currentChap === eChap) {
                    isDone = true;
                    break;
                }

                const book = getBookById(currentBookId);
                currentChap++;

                if (currentChap > book.ch) {
                    currentChap = 1;
                    currentBookId++;
                    if (currentBookId > 66) {
                        currentBookId = 1;
                    }
                }

                if(planArray.length > totalBibleChapters) break;
            }

            state.hasPlan = true;
            state.plan = planArray;
            state.dailyChapters = daily;
            
            document.getElementById('set-daily').innerText = daily;
            saveState();

            document.getElementById('onboarding-screen').style.display = 'none';
            document.getElementById('bottom-nav').style.display = 'flex';
            updateDailyVerse();
            switchTab('home');
        }

        function switchTab(tabId) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            
            document.getElementById(`page-${tabId}`).classList.add('active');
            
            const navBtns = document.querySelectorAll('.nav-item');
            if(tabId === 'home') navBtns[0].classList.add('active');
            if(tabId === 'plan') navBtns[1].classList.add('active');
            if(tabId === 'stats') navBtns[2].classList.add('active');
            if(tabId === 'settings') navBtns[3].classList.add('active');

            window.scrollTo(0, 0);
            updateUI(tabId);
        }

        function showScreen(screenId) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById(screenId).style.display = 'block';
            document.getElementById(screenId).classList.add('active');
        }

        function updateUI(currentTab = 'home') {
            const readCount = state.plan.filter(p => p.read).length;
            const totalCount = state.plan.length;
            const progressPct = totalCount > 0 ? Math.round((readCount / totalCount) * 100) : 0;

            if(currentTab === 'home' || currentTab === 'stats') {
                document.getElementById('home-progress-text').innerText = `${progressPct}%`;
                document.getElementById('home-progress-circle').setAttribute('stroke-dasharray', `${progressPct}, 100`);
                document.getElementById('home-progress-details').innerText = `${readCount} de ${totalCount} capítulos lidos`;

                const todayStr = getTodayDateStr();
                const readToday = state.plan.filter(p => p.read && p.readDate === todayStr).length;
                document.getElementById('daily-goal-status').innerText = `${readToday}/${state.dailyChapters}`;
                document.getElementById('streak-counter').innerText = state.streak;

                document.getElementById('stat-streak').innerText = state.streak;
                document.getElementById('stat-total-read').innerText = readCount;
                
                const biblePct = Math.round((readCount / totalBibleChapters) * 100);
                document.getElementById('bible-progress-bar').style.width = `${biblePct}%`;
                document.getElementById('bible-progress-pct').innerText = `${biblePct}%`;

                const daysLeft = Math.ceil((totalCount - readCount) / state.dailyChapters);
                document.getElementById('stat-days-left').innerText = daysLeft > 0 ? `${daysLeft} dias` : 'Concluído!';
            }

            if(currentTab === 'plan') {
                renderPlanList();
            }

            if(currentTab === 'settings') {
                document.getElementById('set-daily').innerText = state.dailyChapters;
                if(state.notifications) {
                    document.getElementById('btn-notify').innerText = "Ativo";
                    document.getElementById('btn-notify').classList.add('bg-green-100', 'text-green-600', 'dark:bg-green-900/30', 'dark:text-green-400');
                }
            }
        }

        function renderPlanList() {
            const container = document.getElementById('plan-list-container');
            container.innerHTML = '';

            let currentBookGrp = -1;
            let bookDiv = null;
            let chaptersDiv = null;
            
            state.plan.forEach((item, index) => {
                if(item.bookId !== currentBookGrp) {
                    currentBookGrp = item.bookId;
                    const book = getBookById(item.bookId);
                    
                    bookDiv = document.createElement('div');
                    bookDiv.className = "mb-5 glass-card rounded-3xl overflow-hidden shadow-sm";
                    
                    const header = document.createElement('div');
                    header.className = "p-5 bg-brand-50/50 dark:bg-brand-900/20 border-b border-brand-100/50 dark:border-brand-800/50 flex justify-between items-center";
                    header.innerHTML = `<h3 class="font-bold text-brand-600 dark:text-brand-400 text-lg flex items-center"><i class="fa-solid fa-bookmark text-sm mr-2 opacity-70"></i> ${book.name}</h3>`;
                    
                    chaptersDiv = document.createElement('div');
                    chaptersDiv.className = "p-4 grid grid-cols-5 gap-3";

                    bookDiv.appendChild(header);
                    bookDiv.appendChild(chaptersDiv);
                    container.appendChild(bookDiv);
                }

                const chapLabel = document.createElement('label');
                chapLabel.className = "flex flex-col items-center justify-center p-2 rounded-2xl hover:bg-slate-100/50 dark:hover:bg-slate-700/50 cursor-pointer transition-all transform hover:scale-110";
                
                const checkbox = document.createElement('input');
                checkbox.type = "checkbox";
                checkbox.className = "chapter-checkbox mb-2";
                checkbox.checked = item.read;
                
                checkbox.onchange = (e) => toggleChapter(index, e.target.checked);

                const span = document.createElement('span');
                span.className = `text-[11px] uppercase tracking-wide font-bold ${item.read ? 'text-brand-500' : 'text-slate-500 dark:text-slate-400'}`;
                span.innerText = `Cap ${item.chapter}`;

                chapLabel.appendChild(checkbox);
                chapLabel.appendChild(span);
                chaptersDiv.appendChild(chapLabel);
            });
        }

        function toggleChapter(planIndex, isRead) {
            const todayStr = getTodayDateStr();
            state.plan[planIndex].read = isRead;
            state.plan[planIndex].readDate = isRead ? todayStr : null;

            const readToday = state.plan.filter(p => p.read && p.readDate === todayStr).length;
            if(isRead && readToday === state.dailyChapters) {
                triggerConfetti();
                if(state.lastReadDate !== todayStr) {
                    state.streak++;
                    state.lastReadDate = todayStr;
                }
            } else if (!isRead && readToday < state.dailyChapters) {
                if(state.lastReadDate === todayStr && readToday === state.dailyChapters -1) {
                   // mantido vazio para evitar perda injusta de streak no dia.
                }
            }

            if (isRead) {
                 const bookId = state.plan[planIndex].bookId;
                 const allInBook = state.plan.filter(p => p.bookId === bookId);
                 const allRead = allInBook.every(p => p.read);
                 
                 const justFinishedBook = allRead && (allInBook.filter(p => p.readDate === todayStr).length > 0);
                 if(justFinishedBook) {
                     setTimeout(() => triggerConfetti(true), 500);
                 }
            }

            saveState();
            updateUI('plan'); 
        }

        function checkStreak() {
            if(!state.lastReadDate) return;
            const today = new Date();
            const last = new Date(state.lastReadDate);
            const diffTime = Math.abs(today - last);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
            
            if(diffDays > 2) {
                state.streak = 0;
                saveState();
            }
        }

        function updateDailyVerse() {
            const now = new Date();
            const start = new Date(now.getFullYear(), 0, 0);
            const diff = now - start;
            const oneDay = 1000 * 60 * 60 * 24;
            const day = Math.floor(diff / oneDay);
            
            const verse = verses[day % verses.length];
            document.getElementById('daily-verse').innerText = `"${verse.t}"`;
            document.getElementById('daily-verse-ref').innerText = `- ${verse.r}`;
        }

        function applyTheme() {
            if (state.theme === 'dark') {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
        }

        function triggerConfetti(big = false) {
            if(typeof confetti !== 'undefined') {
                if(big) {
                    var duration = 3000;
                    var end = Date.now() + duration;

                    (function frame() {
                        confetti({
                            particleCount: 5,
                            angle: 60,
                            spread: 55,
                            origin: { x: 0 },
                            colors: ['#8b5cf6', '#fbbf24', '#ffffff', '#ec4899']
                        });
                        confetti({
                            particleCount: 5,
                            angle: 120,
                            spread: 55,
                            origin: { x: 1 },
                            colors: ['#8b5cf6', '#fbbf24', '#ffffff', '#ec4899']
                        });

                        if (Date.now() < end) {
                            requestAnimationFrame(frame);
                        }
                    }());
                } else {
                    confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors: ['#8b5cf6', '#fbbf24', '#ffffff', '#ec4899']
                    });
                }
            }
        }

        window.onload = initApp;

function recalcularRota() {
            const readCount = state.plan.filter(p => p.read).length;
            const unreadCount = state.plan.length - readCount;
            
            if(unreadCount === 0) {
                alert("Você já terminou seu plano! Parabéns!");
                return;
            }

            const currentDays = Math.ceil(unreadCount / state.dailyChapters);
            const userDias = prompt(`Faltam ${unreadCount} capítulos para acabar.\n\nNo ritmo atual, você terminará em ${currentDays} dias.\n\nPara recalcular sua rota, em quantos dias você DESEJA terminar a partir de hoje?`);
            
            if(userDias !== null && userDias.trim() !== "" && !isNaN(userDias) && parseInt(userDias) > 0) {
                const dias = parseInt(userDias);
                const novoRitmo = Math.ceil(unreadCount / dias);
                
                if(confirm(`Para terminar em ${dias} dias, seu novo ritmo precisará ser de ${novoRitmo} capítulos por dia. Deseja confirmar?`)) {
                    state.dailyChapters = novoRitmo;
                    saveState();
                    updateUI();
                    alert("Rota recalculada com sucesso! Seu ritmo foi ajustado.");
                }
            }
        }