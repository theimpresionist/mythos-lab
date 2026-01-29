/**
 * Simple State Management Store for MythosLab
 * Handles persistence to localStorage and notifies subscribers of changes.
 */

const STORAGE_KEY = 'mythos_lab_v2_demo';

// Initial State
const defaultState = {
    projectName: 'Untitled Story',
    scenes: [
        {
            id: 'demo-1',
            title: 'The Awakening',
            content: 'This is a <b>live demo</b>.',
            lastModified: Date.now()
        },
        {
            id: 'demo-2',
            title: 'Whispers in the Dark',
            content: 'He didn\'t know what lived in the shadows of the old library, but he knew it was hungry.',
            lastModified: Date.now() - 3600000
        }
    ],
    characters: [
        { id: 'char-1', name: 'Elara Vance', role: 'Protagonist', notes: 'A scholar of the forbidden arts.' },
        { id: 'char-2', name: 'Kaelen', role: 'Antagonist', notes: 'The shadow that walks.' }
    ],
    timeline: [
        { id: 'evt-1', title: 'The Meteor Fall', date: 'Year 305', description: 'The event that started it all.' }
    ],
    currentView: 'corkboard', // 'corkboard' | 'editor' | 'timeline' | 'characters' | 'settings' | 'experiments'
    activeSceneId: null,
    activeCharacterId: null,
    
    // Experimentation System
    experiments: {
        activeVariationId: 'original', // Currently active variation
        variations: {
            'original': {
                id: 'original',
                name: 'Original Version',
                description: 'The base version of your story',
                type: 'original',
                createdAt: Date.now(),
                lastModified: Date.now(),
                scenes: null, // null means use main scenes array
                characters: null, // null means use main characters array
                timeline: null, // null means use main timeline array
                metadata: {
                    perspective: 'mixed', // 'first', 'third', 'mixed'
                    voice: 'neutral', // 'formal', 'casual', 'poetic', 'neutral'
                    structure: 'linear' // 'linear', 'nonlinear', 'circular'
                }
            }
        },
        history: [], // Track experiment creation and switches
        comparisons: [] // Store comparison sessions
    }
};



class Store {
    constructor() {
        this.state = this.loadState();
        this.subscribers = [];
        console.log('MythosLab Store Initialized', this.state);
    }

    loadState() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : JSON.parse(JSON.stringify(defaultState));
        } catch (e) {
            console.error('Failed to load state', e);
            return JSON.parse(JSON.stringify(defaultState));
        }
    }

    saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        } catch (e) {
            console.error('Failed to save state', e);
        }
    }

    notify() {
        this.subscribers.forEach(sub => sub(this.state));
        this.saveState();
    }

    subscribe(callback) {
        this.subscribers.push(callback);
        // Immediate call to sync new subscriber
        callback(this.state);
        return () => {
            this.subscribers = this.subscribers.filter(sub => sub !== callback);
        };
    }

    getState() {
        return this.state;
    }

    /** Project Actions **/

    newStory(name = 'Untitled Story') {
        this.state = JSON.parse(JSON.stringify(defaultState));
        this.state.projectName = name;
        this.state.scenes = []; // Start completely empty/clean for new story
        this.state.characters = [];
        this.state.timeline = [];
        this.notify();
    }

    updateProjectName(name) {
        this.state.projectName = name;
        this.notify();
    }

    /** Actions **/

    addScene() {
        const newScene = {
            id: 'scene-' + Date.now(),
            title: 'Untitled Scene',
            content: '',
            lastModified: Date.now()
        };
        
        const activeVariation = this.getActiveVariation();
        if (activeVariation.scenes) {
            activeVariation.scenes.unshift(newScene);
        } else {
            this.state.scenes.unshift(newScene);
        }
        
        this.state.activeSceneId = newScene.id;
        this.state.currentView = 'editor'; // Go straight to edit
        this.notify();
    }

    updateScene(id, updates) {
        const activeScenes = this.getActiveScenes();
        const scene = activeScenes.find(s => s.id === id);
        if (scene) {
            Object.assign(scene, updates);
            scene.lastModified = Date.now();
            
            // Update the variation if we're not in original
            const activeVariation = this.getActiveVariation();
            if (activeVariation.id !== 'original') {
                activeVariation.lastModified = Date.now();
            }
            
            this.notify();
        }
    }

    deleteScene(id) {
        this.state.scenes = this.state.scenes.filter(s => s.id !== id);
        if (this.state.activeSceneId === id) {
            this.state.activeSceneId = null;
            this.state.currentView = 'corkboard';
        }
        this.notify();
    }

    reorderScenes(fromIndex, toIndex) {
        if (fromIndex < 0 || fromIndex >= this.state.scenes.length ||
            toIndex < 0 || toIndex >= this.state.scenes.length) return;

        const sceneToMove = this.state.scenes[fromIndex];
        // Remove from old position
        this.state.scenes.splice(fromIndex, 1);
        // Insert at new position
        this.state.scenes.splice(toIndex, 0, sceneToMove);

        this.notify();
    }

    /** Character Actions **/

    addCharacter() {
        const newChar = {
            id: 'char-' + Date.now(),
            name: 'New Character',
            role: 'Role',
            notes: ''
        };
        this.state.characters.push(newChar);
        this.notify();
    }

    updateCharacter(id, updates) {
        const char = this.state.characters.find(c => c.id === id);
        if (char) {
            Object.assign(char, updates);
            this.notify();
        }
    }

    deleteCharacter(id) {
        this.state.characters = this.state.characters.filter(c => c.id !== id);
        this.notify();
    }

    /** Timeline Actions **/

    addTimelineEvent() {
        const newEvent = {
            id: 'evt-' + Date.now(),
            title: 'New Event',
            date: 'Date/Year',
            description: ''
        };
        this.state.timeline.push(newEvent);
        this.notify();
    }

    updateTimelineEvent(id, updates) {
        const evt = this.state.timeline.find(e => e.id === id);
        if (evt) {
            Object.assign(evt, updates);
            this.notify();
        }
    }

    deleteTimelineEvent(id) {
        this.state.timeline = this.state.timeline.filter(e => e.id !== id);
        this.notify();
    }

    /** Settings Actions **/

    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            // Basic validation
            if (data.scenes && data.characters && data.timeline) {
                this.state = { ...defaultState, ...data };
                this.notify();
                return true;
            }
        } catch (e) {
            console.error('Import failed', e);
        }
        return false;
    }

    nukeData() {
        this.state = JSON.parse(JSON.stringify(defaultState)); // Reset to default
        this.notify();
    }

    setView(view, sceneId = null) {
        this.state.currentView = view;
        if (sceneId !== undefined) {
            this.state.activeSceneId = sceneId;
        }
        this.notify();
    }

    /** Experimentation Actions **/

    createVariation(name, description, type = 'experiment', baseVariationId = null) {
        const baseId = baseVariationId || this.state.experiments.activeVariationId;
        const baseVariation = this.state.experiments.variations[baseId];
        
        const newVariation = {
            id: 'var-' + Date.now(),
            name: name || 'New Experiment',
            description: description || 'Experimental variation',
            type: type,
            createdAt: Date.now(),
            lastModified: Date.now(),
            scenes: baseVariation.scenes ? JSON.parse(JSON.stringify(baseVariation.scenes)) : JSON.parse(JSON.stringify(this.state.scenes)),
            characters: baseVariation.characters ? JSON.parse(JSON.stringify(baseVariation.characters)) : JSON.parse(JSON.stringify(this.state.characters)),
            timeline: baseVariation.timeline ? JSON.parse(JSON.stringify(baseVariation.timeline)) : JSON.parse(JSON.stringify(this.state.timeline)),
            metadata: {
                perspective: baseVariation.metadata.perspective,
                voice: baseVariation.metadata.voice,
                structure: baseVariation.metadata.structure
            }
        };

        this.state.experiments.variations[newVariation.id] = newVariation;
        this.state.experiments.history.push({
            action: 'create',
            variationId: newVariation.id,
            timestamp: Date.now(),
            description: `Created variation: ${name}`
        });

        this.notify();
        return newVariation.id;
    }

    switchToVariation(variationId) {
        if (!this.state.experiments.variations[variationId]) return false;

        this.state.experiments.activeVariationId = variationId;
        this.state.experiments.history.push({
            action: 'switch',
            variationId: variationId,
            timestamp: Date.now(),
            description: `Switched to: ${this.state.experiments.variations[variationId].name}`
        });

        this.notify();
        return true;
    }

    updateVariationMetadata(variationId, metadata) {
        const variation = this.state.experiments.variations[variationId];
        if (variation) {
            variation.metadata = { ...variation.metadata, ...metadata };
            variation.lastModified = Date.now();
            this.notify();
        }
    }

    deleteVariation(variationId) {
        if (variationId === 'original') return false; // Can't delete original
        if (!this.state.experiments.variations[variationId]) return false;

        delete this.state.experiments.variations[variationId];
        
        // Switch to original if we deleted the active variation
        if (this.state.experiments.activeVariationId === variationId) {
            this.state.experiments.activeVariationId = 'original';
        }

        this.state.experiments.history.push({
            action: 'delete',
            variationId: variationId,
            timestamp: Date.now(),
            description: `Deleted variation: ${variationId}`
        });

        this.notify();
        return true;
    }

    getActiveVariation() {
        return this.state.experiments.variations[this.state.experiments.activeVariationId];
    }

    getActiveScenes() {
        const activeVariation = this.getActiveVariation();
        return activeVariation.scenes || this.state.scenes;
    }

    getActiveCharacters() {
        const activeVariation = this.getActiveVariation();
        return activeVariation.characters || this.state.characters;
    }

    getActiveTimeline() {
        const activeVariation = this.getActiveVariation();
        return activeVariation.timeline || this.state.timeline;
    }

    updateVariationScenes(variationId, scenes) {
        const variation = this.state.experiments.variations[variationId];
        if (variation) {
            variation.scenes = JSON.parse(JSON.stringify(scenes));
            variation.lastModified = Date.now();
            this.notify();
        }
    }

    createComparison(variationIds, name = null) {
        const comparison = {
            id: 'comp-' + Date.now(),
            name: name || `Comparison ${this.state.experiments.comparisons.length + 1}`,
            variationIds: variationIds,
            createdAt: Date.now(),
            notes: ''
        };

        this.state.experiments.comparisons.push(comparison);
        this.notify();
        return comparison.id;
    }
}

// Attach to window for global access
window.MythosStore = new Store();
