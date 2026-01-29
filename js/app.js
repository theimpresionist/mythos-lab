/**
 * MythosLab "Engine"
 * Binds Store data to Component rendering.
 */
// Dependencies are now global: window.MythosStore, window.MythosComponents
const store = window.MythosStore;
const Components = window.MythosComponents;

// DOM Elements
const elements = {
    app: document.getElementById('app'),
    container: document.getElementById('view-container'),
    navButtons: document.querySelectorAll('.nav-btn'),
    addSceneBtn: document.getElementById('add-scene-btn'),
    contextLabel: document.querySelector('.current-context')
};

// --- Modal Logic ---

function showConfirmModal(title, message, onConfirm) {
    const overlay = document.getElementById('modal-overlay');
    const titleEl = document.getElementById('modal-title');
    const msgEl = document.getElementById('modal-message');
    const confirmBtn = document.getElementById('modal-confirm');
    const cancelBtn = document.getElementById('modal-cancel');

    titleEl.textContent = title;
    msgEl.textContent = message;

    // Remove old listeners
    const newConfirm = confirmBtn.cloneNode(true);
    const newCancel = cancelBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirm, confirmBtn);
    cancelBtn.parentNode.replaceChild(newCancel, cancelBtn);

    newConfirm.addEventListener('click', () => {
        onConfirm();
        overlay.classList.add('hidden');
    });

    newCancel.addEventListener('click', () => {
        overlay.classList.add('hidden');
    });

    // Close on overlay click
    overlay.onclick = (e) => {
        if (e.target === overlay) overlay.classList.add('hidden');
    };

    overlay.classList.remove('hidden');
}


function init() {
    // 1. Bind global events
    bindEvents();

    // 2. Expose actions for inline HTML handlers (e.g., onclick="...")
    window.Mythos = {
        // Project Management
        newStory: () => {
            showConfirmModal(
                'New Story',
                'Create a new story? Unsaved changes will be lost.',
                () => {
                    const name = prompt('Enter story name:', 'Untitled Story');
                    if (name) store.newStory(name);
                }
            );
        },
        renameStory: (newName) => store.updateProjectName(newName),
        saveStory: () => {
            // Quick Save: If we have a file handle (future feature), use it. 
            // For now, it re-downloads using the current name.
            window.Mythos.performDownload(store.state.projectName);
            showSaveIndicator();
            updateSaveTime();
        },
        saveAsStory: async () => {
            const state = store.state;
            const defaultName = (state.projectName || 'mythos_story').replace(/[^a-z0-9]/gi, '_').toLowerCase();
            let savedViaApi = false;

            // 1. Try Modern File System Access API
            if ('showSaveFilePicker' in window) {
                try {
                    const handle = await window.showSaveFilePicker({
                        suggestedName: defaultName + '.json',
                        types: [{
                            description: 'MythosLab Story',
                            accept: { 'application/json': ['.json'] },
                        }],
                    });

                    const writable = await handle.createWritable();
                    await writable.write(JSON.stringify(state));
                    await writable.close();

                    if (handle.name) {
                        const newName = handle.name.replace(/\.json$/i, '');
                        store.updateProjectName(newName);
                        document.getElementById('project-name').textContent = newName;
                    }

                    alert('Story saved successfully!');
                    showSaveIndicator();
                    updateSaveTime();
                    savedViaApi = true;
                } catch (err) {
                    if (err.name === 'AbortError') return; // User cancelled, do nothing
                    console.warn('FS Access API failed, trying fallback:', err);
                }
            }

            // 2. Fallback: Prompt for name -> Download (Only if API didn't work)
            if (!savedViaApi) {
                const name = prompt('Save As (Enter Filename):', defaultName);
                if (name) {
                    // Update internal project name to match file
                    store.updateProjectName(name);
                    document.getElementById('project-name').textContent = name;
                    window.Mythos.performDownload(name);
                    showSaveIndicator();
                    updateSaveTime();
                }
            }
        },
        // Helper
        performDownload: (filename) => {
            const state = store.state;
            const safeName = (filename || 'mythos_story').replace(/[^a-z0-9]/gi, '_').toLowerCase();
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
            const downloadAnchorNode = document.createElement('a');
            downloadAnchorNode.setAttribute("href", dataStr);
            downloadAnchorNode.setAttribute("download", safeName + ".json");
            document.body.appendChild(downloadAnchorNode);
            downloadAnchorNode.click();
            downloadAnchorNode.remove();
        },
        openStory: () => {
            // Trigger hidden file input
            const input = document.getElementById('import-file');
            if (input) input.click();
        },
        // Internal handler for file input change
        handleFileSelect: (input) => {
            const file = input.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                if (store.importData(e.target.result)) {
                    alert('Story loaded successfully!');
                } else {
                    alert('Invalid file format.');
                }
            };
            reader.readAsText(file);
        },

        // --- Content Actions ---

        openScene: (id) => store.setView('editor', id),
        updateTitle: (id, val) => {
            store.updateScene(id, { title: val });
        },
        updateContent: (id, val) => {
            // console.log('Content updating for', id); // Debug
            store.updateScene(id, { content: val });
        },
        deleteScene: (id) => {
            showConfirmModal(
                'Delete Scene',
                'Are you sure you want to delete this scene? This cannot be undone.',
                () => store.deleteScene(id)
            );
        },
        reorderScenes: (fromId, toId) => {
            const fromIndex = store.state.scenes.findIndex(s => s.id === fromId);
            const toIndex = store.state.scenes.findIndex(s => s.id === toId);
            store.reorderScenes(fromIndex, toIndex);
        },
        // Characters
        addCharacter: () => store.addCharacter(),
        updateCharacter: (id, updates) => store.updateCharacter(id, updates),
        deleteCharacter: (id) => {
            showConfirmModal(
                'Delete Character',
                'Remove this character from the cast?',
                () => store.deleteCharacter(id)
            );
        },
        // Timeline
        addTimelineEvent: () => store.addTimelineEvent(),
        updateTimelineEvent: (id, updates) => store.updateTimelineEvent(id, updates),
        deleteTimelineEvent: (id) => store.deleteTimelineEvent(id),

        // Settings / Data (Leftovers)
        nukeData: () => {
            showConfirmModal(
                'Factory Reset',
                'WARNING: This will delete ALL your stories and characters. Are you sure?',
                () => store.nukeData()
            );
        },

        // Experimentation Functions
        showCreateVariationModal: () => {
            const modalHTML = Components.CreateVariationModal();
            document.body.insertAdjacentHTML('beforeend', modalHTML);
        },

        hideModal: () => {
            const modal = document.querySelector('.modal-overlay');
            if (modal) modal.remove();
        },

        createVariationFromForm: (event) => {
            event.preventDefault();
            const name = document.getElementById('variation-name').value;
            const description = document.getElementById('variation-description').value;
            const type = document.getElementById('variation-type').value;
            
            const variationId = store.createVariation(name, description, type);
            window.Mythos.hideModal();
            
            // Switch to the new variation
            store.switchToVariation(variationId);
        },

        switchToVariation: (variationId) => {
            store.switchToVariation(variationId);
        },

        editVariationMetadata: (variationId) => {
            const variation = store.state.experiments.variations[variationId];
            if (!variation) return;

            const newName = prompt('Variation Name:', variation.name);
            if (newName && newName !== variation.name) {
                variation.name = newName;
                variation.lastModified = Date.now();
                store.notify();
            }
        },

        deleteVariation: (variationId) => {
            const variation = store.state.experiments.variations[variationId];
            if (!variation) return;

            showConfirmModal(
                'Delete Experiment',
                `Are you sure you want to delete "${variation.name}"? This cannot be undone.`,
                () => store.deleteVariation(variationId)
            );
        },

        showStructureExperiment: () => {
            alert('Structure Experiment tool coming soon! This will allow you to rearrange scenes and experiment with different narrative structures.');
        },

        showPerspectiveExperiment: () => {
            alert('Perspective Experiment tool coming soon! This will allow you to rewrite scenes from different character viewpoints.');
        },

        showVoiceExperiment: () => {
            alert('Voice Experiment tool coming soon! This will allow you to experiment with different narrative voices and styles.');
        },

        showComparisonTool: () => {
            alert('Comparison tool coming soon! This will allow you to compare different variations side-by-side.');
        }
    };

    // 3. Subscribe to state changes to trigger re-renders
    store.subscribe(render);

    // 4. Setup Autosave (every 5 minutes)
    setupAutosave();
}

// --- Autosave Logic ---
let autosaveInterval = null;
let dotTimeout = null;

function setupAutosave() {
    // Initial save time display
    updateSaveTime();

    // Autosave every 5 minutes (300000ms)
    autosaveInterval = setInterval(() => {
        store.saveState();
        showSaveIndicator();
        updateSaveTime();
    }, 300000);
}

function showSaveIndicator() {
    const dot = document.getElementById('save-dot');
    if (dot) {
        dot.style.background = '#22c55e'; // Green

        // Clear existing timeout
        if (dotTimeout) clearTimeout(dotTimeout);

        // Hide dot after 2 minutes (120000ms)
        dotTimeout = setTimeout(() => {
            dot.style.background = 'transparent';
        }, 120000);
    }
}

function updateSaveTime() {
    const timeEl = document.getElementById('last-save-time');
    if (timeEl) {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
        const dateStr = now.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
        timeEl.textContent = `${dateStr} ${timeStr}`;
    }
}

// --- Event Binding ---

function bindEvents() {
    // Sidemenu Navigation
    elements.navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            store.setView(view);
        });
    });

    // Add Scene
    elements.addSceneBtn.addEventListener('click', () => {
        store.addScene();
    });
}

// --- Renderer ---

let lastView = null;
let lastSceneId = null;

function render(state) {
    // 1. Update Sidemenu State (Always safe to toggle classes)
    elements.navButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === state.currentView || (state.currentView === 'editor' && btn.dataset.view === 'corkboard'));
    });

    // 2. Update Context Header (if element exists)
    if (elements.contextLabel) {
        if (state.currentView === 'editor') {
            const activeScenes = store.getActiveScenes();
            const activeScene = activeScenes.find(s => s.id === state.activeSceneId);
            elements.contextLabel.textContent = activeScene ? activeScene.title : 'Editor';
        } else {
            elements.contextLabel.textContent = state.currentView.charAt(0).toUpperCase() + state.currentView.slice(1);
        }
    }

    // Update Project Name
    const projectNameEl = document.getElementById('project-name');
    if (projectNameEl) {
        projectNameEl.textContent = state.projectName || 'Untitled Story';
    }

    // 3. Render Main View (Optimized)
    // Only re-render if the View or Active Scene ID has changed.
    // This allows the editor to maintain focus/cursor state while typing.
    if (lastView === state.currentView && lastSceneId === state.activeSceneId && state.currentView === 'editor') {
        // We are in the same editor session. Do NOT blow away the DOM.
        // Optional: We could check if title changed remotely and update just that input, 
        // but for a single-user local app, we assume the DOM is up to date with the user's typing.
        return;
    }

    // Update trackers
    lastView = state.currentView;
    lastSceneId = state.activeSceneId;

    let viewHTML = '';

    // Get active variation data
    const activeScenes = store.getActiveScenes();
    const activeCharacters = store.getActiveCharacters();
    const activeTimeline = store.getActiveTimeline();

    switch (state.currentView) {
        case 'corkboard':
            viewHTML = Components.Corkboard(activeScenes);
            break;
        case 'editor':
            const scene = activeScenes.find(s => s.id === state.activeSceneId);
            viewHTML = Components.Editor(scene);
            break;
        case 'timeline':
            viewHTML = Components.Timeline(activeTimeline);
            break;
        case 'characters':
            viewHTML = Components.Characters(activeCharacters);
            break;
        case 'experiments':
            viewHTML = Components.Experiments(state);
            break;
        case 'settings':
            viewHTML = Components.Settings();
            break;
        case 'about':
            viewHTML = Components.About();
            break;
        default:
            viewHTML = '<p>Unknown View</p>';
    }

    elements.container.innerHTML = viewHTML;

    // Auto-focus title if opening editor for the first time
    if (state.currentView === 'editor') {
        const titleInput = document.querySelector('.editor-title');
        if (titleInput) titleInput.focus();
    }
}

// Start the engine
init();
