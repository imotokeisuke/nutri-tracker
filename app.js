document.addEventListener('DOMContentLoaded', () => {
    // --- 栄養素の定義と辞書データ ---
    const NUTRITION_DICT = {
        cal: { name: "カロリー", defaultGoal: 2000, unit: "kcal", color: "var(--secondary)", category: "macro", desc: "活動のエネルギー源となります。", effects: ["エネルギー補給", "体温の維持"] },
        p: { name: "タンパク質", defaultGoal: 60, unit: "g", color: "#ef4444", category: "macro", desc: "筋肉や臓器、皮膚、髪の毛などの材料になります。", effects: ["筋肉の維持・増強", "免疫力の向上", "肌や髪の健康維持"] },
        f: { name: "脂質", defaultGoal: 50, unit: "g", color: "#3b82f6", category: "macro", desc: "効率の良いエネルギー源であり、細胞膜やホルモンの材料になります。", effects: ["エネルギーの貯蔵", "脂溶性ビタミンの吸収促進", "体温保持"] },
        c: { name: "炭水化物", defaultGoal: 250, unit: "g", color: "#10b981", category: "macro", desc: "脳や体を動かすための最も主要なエネルギー源です。", effects: ["疲労回復", "脳の活性化", "スタミナ維持"] },
        
        vitA: { name: "ビタミンA", defaultGoal: 800, unit: "µg", color: "#f59e0b", category: "vitamin", desc: "目や皮膚の粘膜を健康に保ちます。", effects: ["視力の維持", "皮膚・粘膜の保護", "免疫力の向上"] },
        vitD: { name: "ビタミンD", defaultGoal: 8, unit: "µg", color: "#fcd34d", category: "vitamin", desc: "カルシウムの吸収を助け、骨を丈夫にします。", effects: ["骨の健康維持", "免疫機能の調整", "筋力低下の予防"] },
        vitE: { name: "ビタミンE", defaultGoal: 6, unit: "mg", color: "#84cc16", category: "vitamin", desc: "強い抗酸化作用があり、細胞の老化を防ぎます。", effects: ["アンチエイジング", "血流の改善", "生活習慣病の予防"] },
        vitB1: { name: "ビタミンB1", defaultGoal: 1.4, unit: "mg", color: "#22c55e", category: "vitamin", desc: "糖質をエネルギーに変える働きをサポートします。", effects: ["疲労回復", "神経の働きを正常に保つ", "集中力の維持"] },
        vitB2: { name: "ビタミンB2", defaultGoal: 1.6, unit: "mg", color: "#14b8a6", category: "vitamin", desc: "脂質の代謝を助け、皮膚や粘膜の健康を保ちます。", effects: ["口内炎の予防", "肌荒れ防止", "細胞の再生"] },
        vitC: { name: "ビタミンC", defaultGoal: 100, unit: "mg", color: "#0ea5e9", category: "vitamin", desc: "コラーゲンの生成に不可欠で、抗酸化作用もあります。", effects: ["美肌効果", "免疫力アップ", "鉄の吸収促進", "ストレス緩和"] },
    
        ca: { name: "カルシウム", defaultGoal: 800, unit: "mg", color: "#6366f1", category: "mineral", desc: "骨や歯の主要な成分です。", effects: ["骨粗鬆症の予防", "精神の安定", "筋肉の収縮の正常化"] },
        fe: { name: "鉄", defaultGoal: 7.5, unit: "mg", color: "#8b5cf6", category: "mineral", desc: "血液中の赤血球を作るのに欠かせないミネラルです。", effects: ["貧血の予防", "疲労回復", "運動能力の維持"] },
        zn: { name: "亜鉛", defaultGoal: 11, unit: "mg", color: "#d946ef", category: "mineral", desc: "新しい細胞を作るために必要で、味覚を正常に保ちます。", effects: ["味覚の正常化", "免疫力の向上", "髪や肌の健康維持", "生殖機能の維持"] },
        mg: { name: "マグネシウム", defaultGoal: 340, unit: "mg", color: "#f43f5e", category: "mineral", desc: "骨の形成を助け、多くの酵素の働きをサポートします。", effects: ["骨の健康維持", "血圧のコントロール", "筋肉の痙攣予防"] },
        fib: { name: "食物繊維", defaultGoal: 20, unit: "g", color: "#a8a29e", category: "mineral", desc: "腸内環境を整え、糖や脂質の吸収を穏やかにします。", effects: ["便秘解消", "血糖値の急上昇を抑える", "コレステロールの低下"] },
    };

    // --- DOM Elements ---
    const navItems = document.querySelectorAll('.nav-item');
    const appViews = document.querySelectorAll('.app-view');
    
    // Settings
    const btnSettings = document.getElementById('btn-settings');
    const btnCloseSettings = document.getElementById('btn-close-settings');
    const settingsModal = document.getElementById('settings-modal');
    const firebaseUrlInput = document.getElementById('firebase-url');
    const apiKeyInput = document.getElementById('api-key-input');
    const settingsGoalsContainer = document.getElementById('settings-goals-container');
    const btnSaveSettings = document.getElementById('btn-save-settings');
    const connectionStatus = document.getElementById('connection-status');

    // Dashboard
    const dashboardDate = document.getElementById('dashboard-date');
    const btnPrevDay = document.getElementById('btn-prev-day');
    const btnNextDay = document.getElementById('btn-next-day');
    const progressMacros = document.getElementById('progress-macros');
    const progressVitamins = document.getElementById('progress-vitamins');
    const progressMinerals = document.getElementById('progress-minerals');
    const todaysMealsList = document.getElementById('todays-meals-list');

    // Weekly
    const btnPrevWeek = document.getElementById('btn-prev-week');
    const btnNextWeek = document.getElementById('btn-next-week');
    const weeklyDateRange = document.getElementById('weekly-date-range');
    const weeklyProgressMacros = document.getElementById('weekly-progress-macros');
    const weeklyProgressVitamins = document.getElementById('weekly-progress-vitamins');
    const weeklyProgressMinerals = document.getElementById('weekly-progress-minerals');

    // Nutrient Info Modal
    const nutrientInfoModal = document.getElementById('nutrient-info-modal');
    const btnCloseNutrientInfo = document.getElementById('btn-close-nutrient-info');
    const niTitle = document.getElementById('nutrient-info-title');
    const niDesc = document.getElementById('nutrient-info-desc');
    const niEffects = document.getElementById('nutrient-info-effects');

    // Library
    const libraryList = document.getElementById('library-list');
    const librarySearch = document.getElementById('library-search');

    // Add Meal Form
    const addMealForm = document.getElementById('add-meal-form');
    const mealNameInput = document.getElementById('meal-name');
    const mealIngredientsInput = document.getElementById('meal-ingredients');
    const mealQuantityInput = document.getElementById('meal-quantity');
    const mealRecipeInput = document.getElementById('meal-recipe');
    const mealPhotoInput = document.getElementById('meal-photo');
    const aiLoading = document.getElementById('ai-loading');

    // Detail & Edit Modal
    const detailModal = document.getElementById('meal-detail-modal');
    const btnCloseDetail = document.getElementById('btn-close-detail');
    const detailViewMode = document.getElementById('detail-view-mode');
    const detailEditMode = document.getElementById('detail-edit-mode');
    const detailActionBtns = document.getElementById('detail-action-buttons');
    const detailEditBtns = document.getElementById('detail-edit-buttons');
    
    const btnAddTodaysMeal = document.getElementById('btn-add-todays-meal');
    const btnDeleteMeal = document.getElementById('btn-delete-meal');
    const btnEditMeal = document.getElementById('btn-edit-meal');
    const btnCancelEdit = document.getElementById('btn-cancel-edit');
    const btnSaveEdit = document.getElementById('btn-save-edit');
    
    const detailMacrosContainer = document.getElementById('detail-macros-container');
    const detailPhoto = document.getElementById('detail-photo');
    const detailReferences = document.getElementById('detail-references');

    const editName = document.getElementById('edit-name');
    const editIngredients = document.getElementById('edit-ingredients');
    const editRecipe = document.getElementById('edit-recipe');
    const editMacrosContainer = document.getElementById('edit-macros-container');
    
    // --- State ---
    let activeView = 'view-dashboard';
    let currentDate = new Date();
    let weeklyEndDate = new Date();
    
    let userGoals = {};
    let mealsLibrary = {}; 
    let dailyLogs = {};    
    let currentSelectedMealId = null;

    let firebaseUrl = localStorage.getItem('nutriFirebaseUrl') || '';
    let geminiKey = localStorage.getItem('nutriGeminiKey') || '';
    
    // Firebase Instances
    let database = null;
    let libraryRef = null;
    let logsRef = null;

    // --- Initialization ---
    init();

    function init() {
        const savedGoals = localStorage.getItem('nutriGoals2');
        if (savedGoals) {
            userGoals = JSON.parse(savedGoals);
        } else {
            Object.keys(NUTRITION_DICT).forEach(k => { userGoals[k] = NUTRITION_DICT[k].defaultGoal; });
        }

        renderSettingsInputs();
        updateDateInput();
        updateWeeklyRangeText();
        
        firebaseUrlInput.value = firebaseUrl;
        apiKeyInput.value = geminiKey;

        if (!firebaseUrl || !geminiKey) {
            setTimeout(() => settingsModal.classList.remove('hidden'), 500);
        } else {
            connectFirebase(firebaseUrl);
        }

        bindEvents();
    }

    function renderSettingsInputs() {
        let html = '';
        Object.keys(NUTRITION_DICT).forEach(k => {
            const info = NUTRITION_DICT[k];
            html += `
            <div class="form-group" style="margin-bottom: 0.5rem; display: flex; justify-content: space-between; align-items: center;">
                <label style="margin:0;">${info.name} (${info.unit})</label>
                <input type="number" id="goal-${k}" value="${userGoals[k] || info.defaultGoal}" style="width: 100px; padding: 0.4rem;">
            </div>`;
        });
        settingsGoalsContainer.innerHTML = html;
    }

    function bindEvents() {
        // Tab Navigation
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                appViews.forEach(v => v.classList.add('hidden'));
                
                activeView = item.getAttribute('data-view');
                document.getElementById(activeView).classList.remove('hidden');
                
                if (activeView === 'view-dashboard') renderDashboard();
                if (activeView === 'view-library') renderLibrary();
                if (activeView === 'view-weekly') renderWeekly();
            });
        });

        // Settings
        btnSettings.addEventListener('click', () => settingsModal.classList.remove('hidden'));
        btnCloseSettings.addEventListener('click', () => settingsModal.classList.add('hidden'));
        btnSaveSettings.addEventListener('click', saveSettings);

        // Dashboard Date Nav
        btnPrevDay.addEventListener('click', () => { currentDate.setDate(currentDate.getDate() - 1); updateDateInput(); renderDashboard(); });
        btnNextDay.addEventListener('click', () => { currentDate.setDate(currentDate.getDate() + 1); updateDateInput(); renderDashboard(); });
        dashboardDate.addEventListener('change', (e) => { currentDate = new Date(e.target.value); renderDashboard(); });

        // Weekly Nav
        btnPrevWeek.addEventListener('click', () => { weeklyEndDate.setDate(weeklyEndDate.getDate() - 7); renderWeekly(); });
        btnNextWeek.addEventListener('click', () => { weeklyEndDate.setDate(weeklyEndDate.getDate() + 7); renderWeekly(); });

        // Add Meal
        addMealForm.addEventListener('submit', handleAddMealSubmit);

        // Library Search
        librarySearch.addEventListener('input', renderLibrary);

        // Modals
        btnCloseDetail.addEventListener('click', () => detailModal.classList.add('hidden'));
        btnAddTodaysMeal.addEventListener('click', addCurrentMealToToday);
        btnDeleteMeal.addEventListener('click', deleteCurrentMeal);
        btnEditMeal.addEventListener('click', enterEditMode);
        btnCancelEdit.addEventListener('click', exitEditMode);
        btnSaveEdit.addEventListener('click', saveEditedMeal);

        btnCloseNutrientInfo.addEventListener('click', () => nutrientInfoModal.classList.add('hidden'));
    }

    function updateDateInput() {
        const offset = currentDate.getTimezoneOffset();
        dashboardDate.value = new Date(currentDate.getTime() - (offset*60*1000)).toISOString().split('T')[0];
    }

    function saveSettings() {
        firebaseUrl = firebaseUrlInput.value.trim();
        geminiKey = apiKeyInput.value.trim();
        
        Object.keys(NUTRITION_DICT).forEach(k => {
            const input = document.getElementById(`goal-${k}`);
            if (input) userGoals[k] = parseFloat(input.value) || NUTRITION_DICT[k].defaultGoal;
        });

        localStorage.setItem('nutriFirebaseUrl', firebaseUrl);
        localStorage.setItem('nutriGeminiKey', geminiKey);
        localStorage.setItem('nutriGoals2', JSON.stringify(userGoals));
        
        settingsModal.classList.add('hidden');
        
        if (firebaseUrl && !database) {
            connectFirebase(firebaseUrl);
        } else {
            renderDashboard();
            if (activeView === 'view-weekly') renderWeekly();
        }
    }

    function connectFirebase(url) {
        if (!url || !url.startsWith('https://')) return;
        try {
            connectionStatus.className = 'status-badge disconnected';
            connectionStatus.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 接続中...';
            
            const config = { databaseURL: url };
            const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(config);
            database = firebase.database(app);
            libraryRef = database.ref('mealLibrary');
            logsRef = database.ref('dailyLogs');

            libraryRef.on('value', snap => {
                mealsLibrary = snap.val() || {};
                if (activeView === 'view-library') renderLibrary();
                if (activeView === 'view-dashboard') renderDashboard();
                if (activeView === 'view-weekly') renderWeekly();
                
                // If detail modal is open and meal was edited/deleted from another device
                if (!detailModal.classList.contains('hidden') && currentSelectedMealId) {
                    if (!mealsLibrary[currentSelectedMealId]) {
                        detailModal.classList.add('hidden');
                    } else if (detailViewMode.style.display !== 'none') {
                        // refresh view mode
                        window.showMealDetail(currentSelectedMealId);
                    }
                }
            }, err => handleFirebaseError(err));

            logsRef.on('value', snap => {
                dailyLogs = snap.val() || {};
                if (activeView === 'view-dashboard') renderDashboard();
                if (activeView === 'view-weekly') renderWeekly();
            });

            connectionStatus.className = 'status-badge connected';
            connectionStatus.innerHTML = '<i class="fa-solid fa-wifi"></i> リアルタイム同期中';
        } catch (e) {
            console.error(e);
            handleFirebaseError(e);
        }
    }

    function handleFirebaseError(error) {
        connectionStatus.className = 'status-badge disconnected';
        connectionStatus.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> 接続エラー';
        console.error("Firebase Error:", error);
    }

    // --- Image Resizing (Base64) ---
    function resizeImageFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = new Image();
                img.onload = function() {
                    const canvas = document.createElement('canvas');
                    const MAX_WIDTH = 400;
                    const MAX_HEIGHT = 400;
                    let width = img.width;
                    let height = img.height;

                    if (width > height) {
                        if (width > MAX_WIDTH) {
                            height *= MAX_WIDTH / width;
                            width = MAX_WIDTH;
                        }
                    } else {
                        if (height > MAX_HEIGHT) {
                            width *= MAX_HEIGHT / height;
                            height = MAX_HEIGHT;
                        }
                    }
                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);
                    resolve(canvas.toDataURL('image/jpeg', 0.7)); 
                };
                img.src = e.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    // --- Core Logic ---

    async function handleAddMealSubmit(e) {
        e.preventDefault();
        if (!geminiKey) return alert("Gemini APIキーを設定してください。");
        if (!database) return alert("Firebase URLを設定してください。");

        const name = mealNameInput.value.trim();
        const ingredients = mealIngredientsInput.value.trim();
        const quantity = mealQuantityInput.value.trim();
        const recipe = mealRecipeInput.value.trim();

        let photoBase64 = null;
        if (mealPhotoInput.files && mealPhotoInput.files[0]) {
            try {
                photoBase64 = await resizeImageFile(mealPhotoInput.files[0]);
            } catch (err) {
                console.error("Image resize error:", err);
                alert("画像の処理に失敗しました。");
                return;
            }
        }

        addMealForm.classList.add('hidden');
        aiLoading.classList.remove('hidden');

        try {
            const result = await analyzeNutrientsWithAI(name, ingredients, quantity);
            
            const newMealRef = libraryRef.push();
            const mealData = {
                name, ingredients, quantity, recipe, photo: photoBase64,
                macros: result.macros,
                reasoning: result.reasoning,
                references: result.references,
                createdAt: firebase.database.ServerValue.TIMESTAMP
            };
            await newMealRef.set(mealData);

            if (confirm(`「${name}」をライブラリに登録しました！\n今日の食事記録にも追加しますか？`)) {
                const todayStr = dashboardDate.value;
                await logsRef.child(todayStr).push({
                    mealId: newMealRef.key,
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                });
            }

            addMealForm.reset();
            document.querySelector('[data-view="view-dashboard"]').click();

        } catch (error) {
            console.error(error);
            alert("エラーが発生しました: " + error.message);
        } finally {
            addMealForm.classList.remove('hidden');
            aiLoading.classList.add('hidden');
        }
    }

    async function analyzeNutrientsWithAI(name, ingredients, quantity) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`;
        
        const keysDesc = Object.keys(NUTRITION_DICT).map(k => `"${k}": ${NUTRITION_DICT[k].name}(${NUTRITION_DICT[k].unit})`).join(',\n');

        const prompt = `
あなたはプロの栄養士システムです。以下の料理情報から、全栄養素を推測して厳密なJSONフォーマットで出力してください。
マークダウンの記法（\`\`\`json など）は使わず、純粋なJSON文字列のみを返してください。値はすべて数値（不明な場合は0）にしてください。
推測する際に参考にした一般的な食材の栄養情報サイトのURLがあれば "references" の配列に含めてください。

料理名: ${name}
食材: ${ingredients}
量: ${quantity}

必要なキーと単位:
${keysDesc}

出力例:
{
    "cal": 500, "p": 20, "f": 15, "c": 60, "vitA": 100, "vitD": 1, "vitE": 2, "vitB1": 0.5, "vitB2": 0.6, "vitC": 50, "ca": 120, "fe": 2.5, "zn": 3, "mg": 50, "fib": 5,
    "reasoning": "豚肉を使用しているためビタミンB1とタンパク質が豊富です。",
    "references": ["https://www.mhlw.go.jp/...", "https://fooddb.mext.go.jp/..."]
}
`;

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error?.message || "API Error");

        const text = data.candidates[0].content.parts[0].text.trim();
        const start = text.indexOf('{');
        const end = text.lastIndexOf('}');
        if (start === -1 || end === -1) throw new Error("AIがJSONを返しませんでした: " + text);
        
        const jsonStr = text.substring(start, end + 1);
        const parsed = JSON.parse(jsonStr);
        
        Object.keys(NUTRITION_DICT).forEach(k => {
            if (parsed[k] === undefined) parsed[k] = 0;
        });
        
        return { 
            macros: parsed, 
            reasoning: parsed.reasoning || "算出根拠の説明がありません。",
            references: parsed.references || []
        };
    }

    function renderLibrary() {
        const query = librarySearch.value.toLowerCase();
        const mealKeys = Object.keys(mealsLibrary);
        
        if (mealKeys.length === 0) {
            libraryList.innerHTML = '<p class="help-text">まだ登録された料理がありません。</p>';
            return;
        }

        libraryList.innerHTML = mealKeys.filter(key => {
            return mealsLibrary[key].name.toLowerCase().includes(query);
        }).map(key => {
            const m = mealsLibrary[key];
            const mac = m.macros || {};
            const imgHtml = m.photo ? `<img src="${m.photo}" class="meal-card-img" alt="photo">` : '';
            return `
            <div class="meal-card" onclick="window.showMealDetail('${key}')">
                ${imgHtml}
                <h4>${m.name}</h4>
                <div class="meal-macros">
                    <span><i class="fa-solid fa-fire" style="color:var(--secondary)"></i> ${mac.cal || 0}kcal</span>
                    <span>P: ${mac.p || 0}g</span>
                    <span>F: ${mac.f || 0}g</span>
                    <span>C: ${mac.c || 0}g</span>
                </div>
                <button class="btn-small">詳細・追加</button>
            </div>
            `;
        }).join('');
    }

    // --- Modal Logic ---

    window.showMealDetail = function(id) {
        const m = mealsLibrary[id];
        if (!m) return;
        currentSelectedMealId = id;

        exitEditMode(); // reset to view mode
        
        document.getElementById('detail-name').innerText = m.name;
        document.getElementById('detail-ingredients').innerText = m.ingredients || 'なし';
        document.getElementById('detail-recipe').innerText = m.recipe || 'なし';
        
        const reasoningEl = document.getElementById('detail-reasoning');
        if (m.reasoning) {
            reasoningEl.innerText = m.reasoning;
            reasoningEl.style.display = 'block';
            reasoningEl.previousElementSibling.style.display = 'block'; 
        } else {
            reasoningEl.style.display = 'none';
            reasoningEl.previousElementSibling.style.display = 'none'; 
        }

        if (m.references && m.references.length > 0) {
            detailReferences.innerHTML = m.references.map(url => `<li><a href="${url}" target="_blank" style="color:var(--primary); word-break: break-all;">${url}</a></li>`).join('');
            detailReferences.style.display = 'block';
            detailReferences.previousElementSibling.style.display = 'block';
        } else {
            detailReferences.style.display = 'none';
            detailReferences.previousElementSibling.style.display = 'none';
        }
        
        if (m.photo) {
            detailPhoto.src = m.photo;
            detailPhoto.style.display = 'block';
        } else {
            detailPhoto.style.display = 'none';
        }
        
        const mac = m.macros || {};
        let badgesHtml = '';
        Object.keys(NUTRITION_DICT).forEach(k => {
            if (mac[k] !== undefined) {
                badgesHtml += `<div class="macro-badge" style="border-left: 3px solid ${NUTRITION_DICT[k].color}">${NUTRITION_DICT[k].name} <span style="font-weight:700;">${mac[k]}</span>${NUTRITION_DICT[k].unit}</div>`;
            }
        });
        detailMacrosContainer.innerHTML = badgesHtml;

        detailModal.classList.remove('hidden');
    };

    function enterEditMode() {
        const m = mealsLibrary[currentSelectedMealId];
        if (!m) return;

        // Populate fields
        editName.value = m.name || '';
        editIngredients.value = m.ingredients || '';
        editRecipe.value = m.recipe || '';

        let macrosHtml = '';
        const mac = m.macros || {};
        Object.keys(NUTRITION_DICT).forEach(k => {
            const info = NUTRITION_DICT[k];
            macrosHtml += `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <label style="font-size:0.85rem; margin:0;">${info.name} (${info.unit})</label>
                <input type="number" id="edit-macro-${k}" value="${mac[k] !== undefined ? mac[k] : 0}" style="width:80px; padding:0.3rem; border:1px solid #cbd5e1; border-radius:4px;">
            </div>
            `;
        });
        editMacrosContainer.innerHTML = macrosHtml;

        detailViewMode.classList.add('hidden');
        detailActionBtns.classList.add('hidden');
        document.getElementById('detail-name').innerText = '料理の編集';
        
        detailEditMode.classList.remove('hidden');
        detailEditBtns.classList.remove('hidden');
    }

    function exitEditMode() {
        detailEditMode.classList.add('hidden');
        detailEditBtns.classList.add('hidden');
        
        detailViewMode.classList.remove('hidden');
        detailActionBtns.classList.remove('hidden');
        
        if (currentSelectedMealId && mealsLibrary[currentSelectedMealId]) {
            document.getElementById('detail-name').innerText = mealsLibrary[currentSelectedMealId].name;
        }
    }

    async function saveEditedMeal() {
        if (!database || !currentSelectedMealId) return;
        
        const name = editName.value.trim();
        const ingredients = editIngredients.value.trim();
        const recipe = editRecipe.value.trim();

        if (!name) return alert("料理名は必須です。");

        const updatedMacros = {};
        Object.keys(NUTRITION_DICT).forEach(k => {
            const input = document.getElementById(`edit-macro-${k}`);
            if (input) updatedMacros[k] = parseFloat(input.value) || 0;
        });

        btnSaveEdit.innerText = "保存中...";
        btnSaveEdit.disabled = true;

        try {
            await libraryRef.child(currentSelectedMealId).update({
                name,
                ingredients,
                recipe,
                macros: updatedMacros
            });
            // Update was successful, the on('value') listener will re-render
            exitEditMode();
            window.showMealDetail(currentSelectedMealId);
        } catch (e) {
            console.error(e);
            alert("保存に失敗しました。");
        } finally {
            btnSaveEdit.innerText = "保存する";
            btnSaveEdit.disabled = false;
        }
    }

    function deleteCurrentMeal() {
        if (!database || !currentSelectedMealId) return;
        if (confirm("この料理を図鑑から削除しますか？\n※すでに記録した過去のダッシュボードからは表示が消える場合があります。")) {
            libraryRef.child(currentSelectedMealId).remove().then(() => {
                detailModal.classList.add('hidden');
            });
        }
    }

    function addCurrentMealToToday() {
        if (!database || !currentSelectedMealId) return;
        const todayStr = dashboardDate.value;
        
        logsRef.child(todayStr).push({
            mealId: currentSelectedMealId,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        }).then(() => {
            detailModal.classList.add('hidden');
            document.querySelector('[data-view="view-dashboard"]').click();
        });
    }

    window.showNutrientInfo = function(key) {
        const info = NUTRITION_DICT[key];
        if (!info) return;

        niTitle.innerText = info.name;
        niDesc.innerText = info.desc;
        niEffects.innerHTML = info.effects.map(e => `<li>${e}</li>`).join('');
        
        nutrientInfoModal.classList.remove('hidden');
    };

    // --- Dashboard & Weekly Renderers ---

    function getLogsForDate(dateStr) {
        const dLogs = dailyLogs[dateStr] || {};
        let totals = {};
        Object.keys(NUTRITION_DICT).forEach(k => totals[k] = 0);
        let mealsHtml = '';

        Object.keys(dLogs).forEach(logId => {
            const log = dLogs[logId];
            const meal = mealsLibrary[log.mealId];
            if (meal) {
                const mac = meal.macros || {};
                Object.keys(NUTRITION_DICT).forEach(k => {
                    totals[k] += (mac[k] || 0);
                });

                mealsHtml += `
                <div class="meal-list-item">
                    <div style="display:flex; align-items:center; gap: 10px;">
                        ${meal.photo ? `<img src="${meal.photo}" style="width:40px; height:40px; border-radius:8px; object-fit:cover;">` : ''}
                        <div>
                            <div class="meal-name">${meal.name}</div>
                            <div class="meal-cal">${mac.cal || 0} kcal</div>
                        </div>
                    </div>
                    <button class="btn-delete" onclick="window.deleteLog('${dateStr}', '${logId}')"><i class="fa-solid fa-trash"></i></button>
                </div>
                `;
            }
        });
        return { totals, mealsHtml };
    }

    function renderDashboard() {
        const todayStr = dashboardDate.value;
        const result = getLogsForDate(todayStr);

        if (result.mealsHtml === '') {
            todaysMealsList.innerHTML = '<p class="help-text">まだ記録がありません。「料理図鑑」か「料理登録」から追加してください。</p>';
        } else {
            todaysMealsList.innerHTML = result.mealsHtml;
        }

        renderProgressBars(result.totals, 1, progressMacros, progressVitamins, progressMinerals);
    }

    window.deleteLog = function(dateStr, logId) {
        if(confirm('この記録を削除しますか？')) {
            logsRef.child(dateStr).child(logId).remove();
        }
    };

    function updateWeeklyRangeText() {
        const end = new Date(weeklyEndDate);
        const start = new Date(end);
        start.setDate(end.getDate() - 6);

        const formatDate = (d) => `${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')}`;
        weeklyDateRange.innerText = `${formatDate(start)} 〜 ${formatDate(end)}`;
    }

    function renderWeekly() {
        updateWeeklyRangeText();
        
        let weeklyTotals = {};
        Object.keys(NUTRITION_DICT).forEach(k => weeklyTotals[k] = 0);

        const end = new Date(weeklyEndDate);
        for(let i=0; i<7; i++) {
            const d = new Date(end);
            d.setDate(end.getDate() - i);
            const offset = d.getTimezoneOffset();
            const dateStr = new Date(d.getTime() - (offset*60*1000)).toISOString().split('T')[0];
            
            const result = getLogsForDate(dateStr);
            Object.keys(NUTRITION_DICT).forEach(k => {
                weeklyTotals[k] += result.totals[k];
            });
        }

        renderProgressBars(weeklyTotals, 7, weeklyProgressMacros, weeklyProgressVitamins, weeklyProgressMinerals);
    }

    function renderProgressBars(totals, goalMultiplier, containerMacro, containerVit, containerMin) {
        let macroHtml = '', vitHtml = '', minHtml = '';

        Object.keys(NUTRITION_DICT).forEach(k => {
            const info = NUTRITION_DICT[k];
            const current = totals[k] || 0;
            const displayCurrent = Number.isInteger(current) ? current : parseFloat(current.toFixed(1));
            
            const max = (userGoals[k] || info.defaultGoal) * goalMultiplier;
            const displayMax = Number.isInteger(max) ? max : parseFloat(max.toFixed(1));
            
            const percent = Math.min(100, (current / max) * 100) || 0;
            const over = current > max ? 'over' : '';
            
            const html = `
            <div class="progress-item">
                <div class="progress-header">
                    <span class="clickable-label" onclick="window.showNutrientInfo('${k}')"><i class="fa-solid fa-circle-info" style="font-size:0.8em; color:var(--text-muted);"></i> ${info.name}</span>
                    <span>${displayCurrent} / ${displayMax}${info.unit}</span>
                </div>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill ${over}" style="width: ${percent}%; background-color: ${info.color}"></div>
                </div>
            </div>
            `;

            if (info.category === 'macro') macroHtml += html;
            else if (info.category === 'vitamin') vitHtml += html;
            else if (info.category === 'mineral') minHtml += html;
        });

        if (containerMacro) containerMacro.innerHTML = macroHtml;
        if (containerVit) containerVit.innerHTML = vitHtml;
        if (containerMin) containerMin.innerHTML = minHtml;
    }
});
