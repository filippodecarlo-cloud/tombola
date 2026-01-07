/**
 * Smorfia App - Vanilla JS Implementation
 */

const smorfiaData = [
    { number: 1, neapolitan: "L'Italia", italian: "L'Italia", emoji: "🇮🇹" },
    { number: 2, neapolitan: "'A Piccerella", italian: "La bambina", emoji: "👧" },
    { number: 3, neapolitan: "'A Gatta", italian: "La gatta", emoji: "🐈" },
    { number: 4, neapolitan: "'O Puorco", italian: "Il maiale", emoji: "🐖" },
    { number: 5, neapolitan: "'A Mano", italian: "La mano", emoji: "🖐️" },
    { number: 6, neapolitan: "Chella che guarda 'nterra", italian: "Quella che guarda a terra (organo femminile)", emoji: "🔻" },
    { number: 7, neapolitan: "'O Vaso", italian: "Il vaso", emoji: "🏺" },
    { number: 8, neapolitan: "'A Maronna", italian: "La Madonna", emoji: "🙏" },
    { number: 9, neapolitan: "'A Figliata", italian: "La prole", emoji: "👶" },
    { number: 10, neapolitan: "'E Fasule", italian: "I fagioli", emoji: "🫘" },
    { number: 11, neapolitan: "'E Suricille", italian: "I topolini", emoji: "🐁" },
    { number: 12, neapolitan: "'E Surdate", italian: "I soldati", emoji: "💂" },
    { number: 13, neapolitan: "Sant'Antonio", italian: "Sant'Antonio", emoji: "😇" },
    { number: 14, neapolitan: "'O Mbriaco", italian: "L'ubriaco", emoji: "🥴" },
    { number: 15, neapolitan: "'O Guaglione", italian: "Il ragazzo", emoji: "👦" },
    { number: 16, neapolitan: "'O Culo", italian: "Il sedere", emoji: "🍑" },
    { number: 17, neapolitan: "'A Disgrazzia", italian: "La sfortuna", emoji: "🙀" },
    { number: 18, neapolitan: "'O Sanghe", italian: "Il sangue", emoji: "🩸" },
    { number: 19, neapolitan: "'A Risata", italian: "La risata", emoji: "😂" },
    { number: 20, neapolitan: "'A Festa", italian: "La festa", emoji: "🎉" },
    { number: 21, neapolitan: "'A Femmena annura", italian: "La donna nuda", emoji: "💃" },
    { number: 22, neapolitan: "'O Pazzo", italian: "Il pazzo", emoji: "🤪" },
    { number: 23, neapolitan: "'O Scemo", italian: "Lo scemo", emoji: "🤤" },
    { number: 24, neapolitan: "'E Gguardie", italian: "Le guardie", emoji: "👮" },
    { number: 25, neapolitan: "Natale", italian: "Natale", emoji: "🎄" },
    { number: 26, neapolitan: "Nanninella", italian: "La piccola Anna", emoji: "👩" },
    { number: 27, neapolitan: "'O Cantero", italian: "Il vaso da notte", emoji: "🚽" },
    { number: 28, neapolitan: "'E Zizze", italian: "Il seno", emoji: "👙" },
    { number: 29, neapolitan: "'O Pate d' 'e Ccriature", italian: "Il padre dei bimbi (organo maschile)", emoji: "🍆" },
    { number: 30, neapolitan: "'E Ppalle d' 'o Tenente", italian: "Le palle del tenente", emoji: "👮‍♂️" },
    { number: 31, neapolitan: "'O Padrone 'e Casa", italian: "Il padrone di casa", emoji: "🏠" },
    { number: 32, neapolitan: "'O Capitone", italian: "Il capitone", emoji: "🐍" },
    { number: 33, neapolitan: "'L'Anne 'e Cristo", italian: "Gli anni di Cristo", emoji: "✝️" },
    { number: 34, neapolitan: "'A Capa", italian: "La testa", emoji: "🗣️" },
    { number: 35, neapolitan: "L'Aucielluzzo", italian: "L'uccellino", emoji: "🐦" },
    { number: 36, neapolitan: "'E Castagnelle", italian: "Le nacchere", emoji: "💃" },
    { number: 37, neapolitan: "'O Monaco", italian: "Il monaco", emoji: "🙏" },
    { number: 38, neapolitan: "'E Mmazzate", italian: "Le botte", emoji: "👊" },
    { number: 39, neapolitan: "'A Funa 'nganna", italian: "La corda al collo", emoji: "🧣" },
    { number: 40, neapolitan: "'A Paposcia", italian: "L'ernia", emoji: "😫" },
    { number: 41, neapolitan: "'O Curtiello", italian: "Il coltello", emoji: "🔪" },
    { number: 42, neapolitan: "'O Cafe'", italian: "Il caffè", emoji: "☕" },
    { number: 43, neapolitan: "Onna pereta fore ô balcone", italian: "Donna al balcone", emoji: "🏙️" },
    { number: 44, neapolitan: "'E Ccancelle", italian: "Il carcere", emoji: "⛓️" },
    { number: 45, neapolitan: "'O Vino bbuono", italian: "Il buon vino", emoji: "🍷" },
    { number: 46, neapolitan: "'E Denare", italian: "I soldi", emoji: "💰" },
    { number: 47, neapolitan: "'O Muorto", italian: "Il morto", emoji: "💀" },
    { number: 48, neapolitan: "'O Muorto che parla", italian: "Il morto che parla", emoji: "👻" },
    { number: 49, neapolitan: "'O Pezzo 'e Carne", italian: "Il pezzo di carne", emoji: "🥩" },
    { number: 50, neapolitan: "'O Ppane", italian: "Il pane", emoji: "🍞" },
    { number: 51, neapolitan: "'O Ciardino", italian: "Il giardino", emoji: "🌳" },
    { number: 52, neapolitan: "'A Mamma", italian: "La mamma", emoji: "👩‍🍼" },
    { number: 53, neapolitan: "'O Viecchio", italian: "Il vecchio", emoji: "👴" },
    { number: 54, neapolitan: "'O Cappiello", italian: "Il cappello", emoji: "🎩" },
    { number: 55, neapolitan: "'A Museca", italian: "La musica", emoji: "🎶" },
    { number: 56, neapolitan: "'A Caruta", italian: "La caduta", emoji: "🤕" },
    { number: 57, neapolitan: "'O Scartellato", italian: "Il gobbo", emoji: "🐪" },
    { number: 58, neapolitan: "'O Paccotto", italian: "Il pacco", emoji: "📦" },
    { number: 59, neapolitan: "'E Pule", italian: "I peli", emoji: "🧶" },
    { number: 60, neapolitan: "'O Lamiendo", italian: "Il lamento", emoji: "😩" },
    { number: 61, neapolitan: "'O Cacciatore", italian: "Il cacciatore", emoji: "🏹" },
    { number: 62, neapolitan: "'O Muorto acciso", italian: "Il morto ammazzato", emoji: "😵" },
    { number: 63, neapolitan: "'A Sposa", italian: "La sposa", emoji: "👰" },
    { number: 64, neapolitan: "'A Sciammeria", italian: "La marsina", emoji: "🧥" },
    { number: 65, neapolitan: "'O Chianto", italian: "Il pianto", emoji: "😭" },
    { number: 66, neapolitan: "'E Ddoie Zetelle", italian: "Le due zitelle", emoji: "👯‍♀️" },
    { number: 67, neapolitan: "'O Totaro int' 'a Chitarra", italian: "Il totano nella chitarra", emoji: "🦑" },
    { number: 68, neapolitan: "'A Zuppa cotta", italian: "La zuppa cotta", emoji: "🍲" },
    { number: 69, neapolitan: "Sott'e 'Ncoppa", italian: "Sottosopra", emoji: "🙃" },
    { number: 70, neapolitan: "'O Palazzo", italian: "Il palazzo", emoji: "🏢" },
    { number: 71, neapolitan: "L'Ommo 'e Mmerda", italian: "L'uomo di poco valore", emoji: "💩" },
    { number: 72, neapolitan: "'A Maraviglia", italian: "Lo stupore", emoji: "😲" },
    { number: 73, neapolitan: "'O Spitale", italian: "L'ospedale", emoji: "🏥" },
    { number: 74, neapolitan: "'A Grotta", italian: "La grotta", emoji: "🕳️" },
    { number: 75, neapolitan: "Pulecenella", italian: "Pulcinella", emoji: "🎭" },
    { number: 76, neapolitan: "'A Funtana", italian: "La fontana", emoji: "⛲" },
    { number: 77, neapolitan: "'E Riavulille", italian: "I diavoletti (o gambe delle donne)", emoji: "😈" },
    { number: 78, neapolitan: "'A Prostituta", italian: "La prostituta", emoji: "💋" },
    { number: 79, neapolitan: "'O Mariuolo", italian: "Il ladro", emoji: "🦹" },
    { number: 80, neapolitan: "'A Vocca", italian: "La bocca", emoji: "👄" },
    { number: 81, neapolitan: "'E Sciure", italian: "I fiori", emoji: "💐" },
    { number: 82, neapolitan: "'A Tavula 'mbandita", italian: "La tavola imbandita", emoji: "🍽️" },
    { number: 83, neapolitan: "'O Maletiempo", italian: "Il maltempo", emoji: "⛈️" },
    { number: 84, neapolitan: "'A Cchiesa", italian: "La chiesa", emoji: "⛪" },
    { number: 85, neapolitan: "'E Anime d' 'o Priatorio", italian: "Le anime del purgatorio", emoji: "👻" },
    { number: 86, neapolitan: "'A Puteca", italian: "Il negozio", emoji: "🏪" },
    { number: 87, neapolitan: "'E Pidocchie", italian: "I pidocchi", emoji: "🐜" },
    { number: 88, neapolitan: "'E Caciocavalle", italian: "I caciocavalli", emoji: "🧀" },
    { number: 89, neapolitan: "'A Vecchia", italian: "La vecchia", emoji: "👵" },
    { number: 90, neapolitan: "'A Paura", italian: "La paura", emoji: "😱" }
];

const app = {
    // State
    state: {
        extractedNumbers: [],
        settings: {
            darkMode: false,
            timerSeconds: 3.5,
            colorLast: '#dc2626',
            colorRecent: '#f97316',
            colorOld: '#fcd34d'
        },
        viewMode: 'board', // 'board' or 'cards'
        searchTerm: '',
        isPaused: false,
        animatingNumber: null,
        rowWins: {},
        selectedItem: null,
        modalTimeout: null
    },

    // Initialization
    init() {
        this.cacheDOM();
        this.bindEvents();
        this.applySettings();
        this.renderBoard();
        lucide.createIcons();
    },

    cacheDOM() {
        this.dom = {
            body: document.getElementById('body-root'),
            boardContainer: document.getElementById('board-container'),
            searchInput: document.getElementById('search-input'),
            timerSlider: document.getElementById('timer-slider'),
            timerValDisplay: document.getElementById('timer-val-display'),
            darkModeToggle: document.getElementById('dark-mode-toggle'),
            
            // Views
            settingsModal: document.getElementById('settings-modal'),
            numberModal: document.getElementById('number-modal'),
            confirmModal: document.getElementById('confirm-modal'),
            winNotification: document.getElementById('win-notification'),
            
            // Sequence
            sequenceContainer: document.getElementById('sequence-container'),
            sequenceList: document.getElementById('sequence-list'),
            
            // Colors
            colorLast: document.getElementById('color-last'),
            colorRecent: document.getElementById('color-recent'),
            colorOld: document.getElementById('color-old'),

             // Modal Details
            modalNumberCircle: document.getElementById('modal-number-circle'),
            modalEmoji: document.getElementById('modal-emoji'),
            modalNeapolitan: document.getElementById('modal-neapolitan'),
            modalItalian: document.getElementById('modal-italian'),
            modalControls: document.getElementById('modal-controls'),
            pauseBtn: document.getElementById('pause-btn'),
            pauseIcon: document.getElementById('pause-icon'),
            pauseText: document.getElementById('pause-text'),
            timerBar: document.getElementById('timer-bar')
        };
    },

    bindEvents() {
        // Search
        this.dom.searchInput.addEventListener('input', (e) => {
            this.state.searchTerm = e.target.value;
            this.renderBoard();
        });

        // Settings Listeners
        this.dom.timerSlider.addEventListener('input', (e) => {
            this.state.settings.timerSeconds = parseFloat(e.target.value);
            this.dom.timerValDisplay.textContent = this.state.settings.timerSeconds;
        });

        this.dom.colorLast.addEventListener('input', (e) => this.updateColor('colorLast', e.target.value));
        this.dom.colorRecent.addEventListener('input', (e) => this.updateColor('colorRecent', e.target.value));
        this.dom.colorOld.addEventListener('input', (e) => this.updateColor('colorOld', e.target.value));
    },

    // Logic
    toggleSettings(show) {
        this.dom.settingsModal.classList.toggle('hidden', !show);
    },

    toggleDarkMode() {
        this.state.settings.darkMode = !this.state.settings.darkMode;
        this.applySettings();
    },

    updateColor(key, value) {
        this.state.settings[key] = value;
        this.renderBoard();
        this.renderSequence();
    },

    applySettings() {
        const { darkMode } = this.state.settings;
        if (darkMode) {
            document.documentElement.classList.add('dark');
            this.dom.body.classList.remove('bg-amber-50', 'text-slate-800');
            this.dom.body.classList.add('bg-slate-900', 'text-slate-100');
            
            // Update specific elements if needed
            document.getElementById('main-header').classList.remove('bg-red-700');
            document.getElementById('main-header').classList.add('bg-slate-800', 'border-b', 'border-slate-700');
            
            document.getElementById('toolbar').classList.replace('bg-white', 'bg-slate-800');
            document.getElementById('toolbar').classList.replace('border-slate-200', 'border-slate-700');
            
            document.getElementById('icon-light').classList.add('hidden');
            document.getElementById('icon-dark').classList.remove('hidden');
            this.dom.darkModeToggle.classList.replace('bg-slate-300', 'bg-blue-600');
            this.dom.darkModeToggle.querySelector('div').classList.add('translate-x-6');

            // Modal Styles
             document.getElementById('settings-content').classList.replace('bg-white', 'bg-slate-800');
             document.getElementById('settings-content').classList.replace('text-slate-800', 'text-slate-100');
             
             document.getElementById('number-card').classList.replace('bg-white', 'bg-slate-900');
             document.getElementById('number-card').classList.replace('border-amber-400', 'border-blue-500');
             document.getElementById('modal-body-bg').classList.replace('bg-amber-50', 'bg-slate-800');
             document.getElementById('modal-text-box').classList.replace('bg-white', 'bg-slate-700');
             document.getElementById('modal-text-box').classList.replace('border-amber-100', 'border-slate-600');
             document.getElementById('modal-neapolitan').classList.replace('text-red-800', 'text-blue-300');
             document.getElementById('modal-italian').classList.replace('text-slate-600', 'text-slate-400');
             document.getElementById('modal-number-circle').classList.replace('bg-white', 'bg-slate-800');
             document.getElementById('modal-number-circle').classList.replace('text-red-700', 'text-white');

             document.getElementById('confirm-box').classList.replace('bg-white', 'bg-slate-800');
             document.getElementById('confirm-box').classList.replace('text-slate-900', 'text-slate-100');
             document.getElementById('confirm-box').classList.replace('border-slate-200', 'border-slate-600');
             document.getElementById('confirm-icon-container').classList.replace('bg-red-100', 'bg-slate-700');
        } else {
            document.documentElement.classList.remove('dark');
            this.dom.body.classList.add('bg-amber-50', 'text-slate-800');
            this.dom.body.classList.remove('bg-slate-900', 'text-slate-100');
            
             document.getElementById('main-header').classList.add('bg-red-700');
            document.getElementById('main-header').classList.remove('bg-slate-800', 'border-b', 'border-slate-700');

            document.getElementById('toolbar').classList.replace('bg-slate-800', 'bg-white');
            document.getElementById('toolbar').classList.replace('border-slate-700', 'border-slate-200');

            document.getElementById('icon-light').classList.remove('hidden');
            document.getElementById('icon-dark').classList.add('hidden');
            this.dom.darkModeToggle.classList.replace('bg-blue-600', 'bg-slate-300');
            this.dom.darkModeToggle.querySelector('div').classList.remove('translate-x-6');

            // Modal Styles
             document.getElementById('settings-content').classList.replace('bg-slate-800', 'bg-white');
             document.getElementById('settings-content').classList.replace('text-slate-100', 'text-slate-800');
             
             document.getElementById('number-card').classList.replace('bg-slate-900', 'bg-white');
             document.getElementById('number-card').classList.replace('border-blue-500', 'border-amber-400');
             document.getElementById('modal-body-bg').classList.replace('bg-slate-800', 'bg-amber-50');
             document.getElementById('modal-text-box').classList.replace('bg-slate-700', 'bg-white');
             document.getElementById('modal-text-box').classList.replace('border-slate-600', 'border-amber-100');
             document.getElementById('modal-neapolitan').classList.replace('text-blue-300', 'text-red-800');
             document.getElementById('modal-italian').classList.replace('text-slate-400', 'text-slate-600');
             document.getElementById('modal-number-circle').classList.replace('bg-slate-800', 'bg-white');
             document.getElementById('modal-number-circle').classList.replace('text-white', 'text-red-700');

             document.getElementById('confirm-box').classList.replace('bg-slate-800', 'bg-white');
             document.getElementById('confirm-box').classList.replace('text-slate-100', 'text-slate-900');
             document.getElementById('confirm-box').classList.replace('border-slate-600', 'border-slate-200');
             document.getElementById('confirm-icon-container').classList.replace('bg-slate-700', 'bg-red-100');
        }
        this.renderBoard();
        this.renderSequence();
    },

    // --- GAME LOGIC ---

    startExtraction() {
        if (this.state.extractedNumbers.length >= 90 || this.state.animatingNumber) return;

        // Close any open modals
        this.closeNumberModal();

        const available = smorfiaData.filter(item => !this.state.extractedNumbers.includes(item.number));
        if (available.length === 0) return;

        this.state.animatingNumber = true;
        this.state.isPaused = false;
        
        // Show modal immediately for animation
        this.dom.numberModal.classList.remove('hidden');
        this.dom.modalControls.classList.add('hidden');
        this.dom.timerBar.classList.add('hidden');

        let counter = 0;
        const interval = setInterval(() => {
            const randomItem = available[Math.floor(Math.random() * available.length)];
            this.updateModalContent(randomItem, true); // true = animating style
            counter++;

            if (counter > 10) {
                clearInterval(interval);
                const winnerItem = available[Math.floor(Math.random() * available.length)];
                this.finalizeExtraction(winnerItem);
            }
        }, 80);
    },

    finalizeExtraction(item) {
        this.state.extractedNumbers.push(item.number);
        this.updateModalContent(item, false);
        this.state.animatingNumber = false;
        this.state.selectedItem = item;
        
        // Setup timer auto-close
        this.dom.modalControls.classList.remove('hidden');
        this.dom.timerBar.classList.remove('hidden');
        this.dom.timerBar.style.backgroundColor = this.state.settings.colorLast;
        this.dom.timerBar.style.animation = `width_linear_forwards ${this.state.settings.timerSeconds}s linear`;
        
        // Update Board & Sequence
        this.renderBoard();
        this.renderSequence();
        this.updateCounter();

        // Check Wins
        this.checkWins();

        this.startAutoCloseTimer();
    },

    startAutoCloseTimer() {
        if (this.state.modalTimeout) clearTimeout(this.state.modalTimeout);
        this.state.modalTimeout = setTimeout(() => {
            if (!this.state.isPaused && !this.state.animatingNumber) {
                this.closeNumberModal();
            }
        }, this.state.settings.timerSeconds * 1000);
    },

    togglePause() {
        this.state.isPaused = !this.state.isPaused;
        const btn = this.dom.pauseBtn;
        const icon = this.dom.pauseIcon;
        const text = this.dom.pauseText;

        if (this.state.isPaused) {
            // Pause logic: stop timer animation
            if (this.state.modalTimeout) clearTimeout(this.state.modalTimeout);
            this.dom.timerBar.style.animationPlayState = 'paused';
            text.textContent = "Riprendi";
            icon.setAttribute('data-lucide', 'play-circle');
        } else {
            // Resume logic
            this.dom.timerBar.style.animationPlayState = 'running';
            // We need to approximation remaining time OR just reset/let user close. 
            // For simplicity in Vanilla, we can just let it finish if it was animation, 
            // but CSS animation is tricky to sync with JS timeout after pause.
            // Simpler: Just allow manual close if resumed, or restart a simplified timer.
            // Let's just create a new timeout for the full duration to be safe/simple, or just leave manual.
            text.textContent = "Pausa";
            icon.setAttribute('data-lucide', 'pause-circle');
            this.startAutoCloseTimer();
        }
        lucide.createIcons();
    },

    updateModalContent(item, isAnimating) {
        // Adjust header color
        const header = document.getElementById('number-card-header');
        header.style.backgroundColor = isAnimating ? (this.state.settings.darkMode ? '#1e293b' : '#b91c1c') : this.state.settings.colorLast;

        this.dom.modalNumberCircle.textContent = item.number;
        this.dom.modalEmoji.textContent = item.emoji;
        this.dom.modalNeapolitan.textContent = item.neapolitan;
        this.dom.modalItalian.textContent = `'${item.italian}'`;
    },

    closeNumberModal() {
        this.dom.numberModal.classList.add('hidden');
        this.state.selectedItem = null;
        if (this.state.modalTimeout) clearTimeout(this.state.modalTimeout);
    },

    unmarkCurrent() {
        if (this.state.selectedItem) {
            this.state.extractedNumbers = this.state.extractedNumbers.filter(n => n !== this.state.selectedItem.number);
            this.closeNumberModal();
            this.renderBoard();
            this.renderSequence();
            this.updateCounter();
        }
    },

    // --- GRID RENDERING ---
    generateCards() {
        const cards = [];
        for (let i = 0; i < 6; i++) {
            const start = i * 15 + 1;
            const end = start + 14;
            cards.push({ id: i + 1, start, end });
        }
        return cards;
    },

    renderBoard() {
        const container = this.dom.boardContainer;
        container.innerHTML = '';
        
        // Filter logic
        const term = this.state.searchTerm.toLowerCase();
        let dataToRender = smorfiaData;
        if (term) {
            dataToRender = smorfiaData.filter(item => 
                item.number.toString().includes(term) ||
                item.neapolitan.toLowerCase().includes(term) ||
                item.italian.toLowerCase().includes(term)
            );
        }

        if (term) {
             // Search View
             const grid = document.createElement('div');
             grid.className = "grid grid-cols-5 min-[500px]:grid-cols-10 gap-1 sm:gap-2 pb-4";
             if (dataToRender.length === 0) {
                 grid.innerHTML = '<div class="col-span-full text-center py-10 opacity-50">Nessun numero trovato</div>';
             } else {
                 dataToRender.forEach(item => {
                     grid.appendChild(this.createButton(item));
                 });
             }
             container.appendChild(grid);
        } else if (this.state.viewMode === 'board') {
            // Compact Board view
            const wrapper = document.createElement('div');
            wrapper.className = `rounded-xl border-2 p-1 sm:p-2 h-full overflow-y-auto ${this.state.settings.darkMode ? 'bg-slate-800 border-slate-700' : 'bg-amber-100/50 border-amber-200'}`;
            const grid = document.createElement('div');
            grid.className = "grid grid-cols-5 min-[500px]:grid-cols-10 gap-1";
            dataToRender.forEach(item => {
                grid.appendChild(this.createButton(item, true));
            });
            wrapper.appendChild(grid);
            container.appendChild(wrapper);
        } else {
            // Cards View
            const grid = document.createElement('div');
            grid.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pb-4";
            
            const cards = this.generateCards();
            cards.forEach(card => {
                const cardDiv = document.createElement('div');
                cardDiv.className = `rounded-xl border-2 overflow-hidden shadow-sm relative ${this.state.settings.darkMode ? 'bg-slate-800 border-slate-600' : 'bg-amber-100/30 border-amber-200'}`;
                
                // Header
                const header = document.createElement('div');
                header.className = `px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-center border-b ${this.state.settings.darkMode ? 'bg-slate-700 text-slate-300 border-slate-600' : 'bg-amber-200/50 text-amber-800 border-amber-200'}`;
                header.textContent = `Scheda ${card.id}`;
                
                // Items
                const innerGrid = document.createElement('div');
                innerGrid.className = "grid grid-cols-5 gap-0.5 p-1";
                
                for(let n = card.start; n <= card.end; n++) {
                    const item = smorfiaData.find(i => i.number === n);
                    if(item) innerGrid.appendChild(this.createButton(item, true));
                }
                
                cardDiv.appendChild(header);
                cardDiv.appendChild(innerGrid);
                grid.appendChild(cardDiv);
            });
            container.appendChild(grid);
        }
        
        lucide.createIcons();
    },

    createButton(item, compact = false) {
        const btn = document.createElement('button');
        const isExtracted = this.state.extractedNumbers.includes(item.number);
        
        let className = `group relative rounded p-0.5 sm:p-1 flex flex-col items-center justify-between aspect-square shadow-sm transition-all overflow-hidden border `;
        
        if (isExtracted) {
            const index = this.state.extractedNumbers.indexOf(item.number);
            const posFromEnd = this.state.extractedNumbers.length - 1 - index;
            
            className += "text-white scale-105 z-10 shadow-md ";
            
            // Color Logic
            if (posFromEnd === 0) btn.style.backgroundColor = this.state.settings.colorLast;
            else if (posFromEnd <= 4) btn.style.backgroundColor = this.state.settings.colorRecent;
            else {
                btn.style.backgroundColor = this.state.settings.colorOld;
                // Check contrast for yellow
                if (this.state.settings.colorOld === '#fcd34d') {
                     className = className.replace('text-white', 'text-red-900');
                }
            }
            btn.style.borderColor = btn.style.backgroundColor;

        } else {
            className += this.state.settings.darkMode 
                ? "bg-slate-700 border-slate-600 hover:border-blue-500 hover:bg-slate-600 " 
                : "bg-white border-slate-300 hover:border-red-400 hover:bg-red-50 ";
        }

        btn.className = className;
        
        // Inner HTML
        let html = `
            ${isExtracted ? '<div class="absolute inset-0 bg-white/10 pointer-events-none"></div>' : ''}
            <span class="text-lg sm:text-2xl font-black transition-transform mt-0.5 ${!isExtracted ? (this.state.settings.darkMode ? 'text-blue-400' : 'text-red-700 group-hover:scale-110') : ''}">
                ${item.number}
            </span>
            <span class="text-[7px] sm:text-[9px] text-center leading-none w-full line-clamp-2 px-0.5 font-medium ${!isExtracted ? (this.state.settings.darkMode ? 'text-slate-400' : 'text-slate-600') : ''}">
                ${item.neapolitan}
            </span>
            ${isExtracted ? '<div class="absolute top-0.5 right-0.5 opacity-60 text-white"><i data-lucide="check" class="w-3 h-3"></i></div>' : ''}
        `;
        btn.innerHTML = html;
        
        btn.onclick = () => {
            // Manual click acts like extraction if not already extracted
            if (!this.state.extractedNumbers.includes(item.number)) {
                this.finalizeExtraction(item); // We reuse this to show modal
            } else {
                // Show modal even if already extracted, but static
                this.state.selectedItem = item;
                this.state.animatingNumber = false;
                this.updateModalContent(item, false);
                this.dom.numberModal.classList.remove('hidden');
                this.dom.modalControls.classList.remove('hidden');
                this.dom.timerBar.classList.add('hidden'); // No timer for revisiting
                lucide.createIcons();
            }
        };

        return btn;
    },

    renderSequence() {
        const container = this.dom.sequenceContainer;
        const list = this.dom.sequenceList;
        
        if (this.state.extractedNumbers.length === 0) {
            container.classList.add('hidden');
            return;
        }
        container.classList.remove('hidden');
        list.innerHTML = '';
        
        // Reversed clone
        const reversed = [...this.state.extractedNumbers].reverse();
        
        reversed.forEach((num, index) => {
            const div = document.createElement('div');
            let className = "snap-start flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-sm flex items-center justify-center font-black text-sm sm:text-lg border-2 cursor-default transition-all ";
            
            if (index === 0) {
                div.style.backgroundColor = this.state.settings.colorLast;
                div.style.borderColor = this.state.settings.colorLast;
                className += "text-white scale-110 z-10 shadow-md ring-2 ring-offset-1 " + (this.state.settings.darkMode ? "ring-offset-slate-900" : "ring-offset-amber-50");
            } else if (index <= 4) {
                div.style.backgroundColor = this.state.settings.colorRecent;
                div.style.borderColor = this.state.settings.colorRecent;
                className += "text-white ";
            } else {
                div.style.backgroundColor = this.state.settings.colorOld;
                div.style.borderColor = this.state.settings.colorOld;
                if (this.state.settings.colorOld === '#fcd34d') className += "text-red-900 ";
                else className += "text-white ";
            }
            
            div.className = className;
            div.textContent = num;
            list.appendChild(div);
        });

        // Scroll to start
        list.scrollLeft = 0;
    },

    updateCounter() {
        document.getElementById('counter-badge').textContent = `USCITI: ${this.state.extractedNumbers.length}/90`;
    },

    // --- VIEW / UTILS ---
    toggleViewMode() {
        this.state.viewMode = this.state.viewMode === 'board' ? 'cards' : 'board';
        const btn = document.getElementById('view-mode-btn');
        const span = btn.querySelector('span');
        const icon = btn.querySelector('i');
        
        if (this.state.viewMode === 'board') {
            span.textContent = 'Vista Tabellone';
            icon.setAttribute('data-lucide', 'layout-grid');
        } else {
            span.textContent = 'Vista Schede';
            icon.setAttribute('data-lucide', 'rows');
        }
        this.renderBoard();
        lucide.createIcons();
    },

    confirmReset() {
        this.dom.confirmModal.classList.remove('hidden');
        document.getElementById('confirm-action-btn').onclick = () => {
            this.state.extractedNumbers = [];
            this.state.rowWins = {};
            this.state.searchTerm = '';
            this.dom.searchInput.value = '';
            this.dom.confirmModal.classList.add('hidden');
            this.renderBoard();
            this.renderSequence();
            this.updateCounter();
        };
    },

    closeConfirm() {
        this.dom.confirmModal.classList.add('hidden');
    },

    checkWins() {
        if (this.state.extractedNumbers.length === 0) return;
        
        const cards = this.generateCards();
        let notification = null;
        let newWins = { ...this.state.rowWins };

        cards.forEach(card => {
            // Rows
            for (let r = 0; r < 3; r++) {
                const rowStart = card.start + (r * 5);
                const rowEnd = rowStart + 4;
                const rowId = `c${card.id}-r${r}`;
                
                let count = 0;
                for (let n = rowStart; n <= rowEnd; n++) {
                    if (this.state.extractedNumbers.includes(n)) count++;
                }

                const currentLevel = newWins[rowId] || 0;
                if (count >= 2 && count > currentLevel) {
                    let winType = "";
                    if (count === 2) winType = "Ambo";
                    if (count === 3) winType = "Terno";
                    if (count === 4) winType = "Quaterna";
                    if (count === 5) winType = "Cinquina";

                    if (winType) {
                        newWins[rowId] = count;
                        notification = { type: winType, text: `${winType} sulla Scheda ${card.id}!` };
                    }
                }
            }
            
            // Tombola
            const cardId = `card-full-${card.id}`;
            let cardCount = 0;
            for (let n = card.start; n <= card.end; n++) {
                if (this.state.extractedNumbers.includes(n)) cardCount++;
            }
            if (cardCount === 15 && (newWins[cardId] || 0) < 15) {
                newWins[cardId] = 15;
                notification = { type: "TOMBOLA", text: `TOMBOLA sulla Scheda ${card.id}!!!` };
            }
        });

        if (notification) {
            this.state.rowWins = newWins;
            this.showNotification(notification);
        }
    },

    showNotification(notif) {
        const el = this.dom.winNotification;
        const typeEl = document.getElementById('win-type');
        const textEl = document.getElementById('win-text');
        
        typeEl.textContent = notif.type;
        textEl.textContent = notif.text;
        
        el.classList.remove('hidden');
        setTimeout(() => el.classList.add('hidden'), 4000);
    }
};

// Start
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
