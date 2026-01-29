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
    currentView: 'corkboard', // 'corkboard' | 'editor' | 'timeline' | 'characters' | 'settings' | 'workflow'
    activeSceneId: null,
    activeCharacterId: null,
    // Workflow Agent State
    workflow: {
        selectedTemplate: 'twenty-step', // 'twenty-step' | 'novel-factory' | 'ten-step'
        currentPhase: 'preparation',
        completedSteps: [], // Array of step keys like 'preparation.identify-why'
        userGoals: {
            genre: '',
            targetWordCount: 80000,
            completionDate: null,
            writingSchedule: 'daily' // 'daily' | 'weekly' | 'flexible'
        },
        notes: {}, // Step-specific notes keyed by step ID
        isFirstTime: true // Show onboarding for new users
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
        this.state.scenes.unshift(newScene); // Add to top
        this.state.activeSceneId = newScene.id;
        this.state.currentView = 'editor'; // Go straight to edit
        this.notify();
    }

    updateScene(id, updates) {
        const scene = this.state.scenes.find(s => s.id === id);
        if (scene) {
            Object.assign(scene, updates);
            scene.lastModified = Date.now();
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

    /** Workflow Agent Actions **/

    setWorkflowTemplate(templateId) {
        this.state.workflow.selectedTemplate = templateId;
        this.state.workflow.currentPhase = 'preparation'; // Reset to first phase
        this.state.workflow.completedSteps = []; // Reset progress
        this.notify();
    }

    completeWorkflowStep(stepKey) {
        if (!this.state.workflow.completedSteps.includes(stepKey)) {
            this.state.workflow.completedSteps.push(stepKey);
            this.notify();
        }
    }

    uncompleteWorkflowStep(stepKey) {
        this.state.workflow.completedSteps = this.state.workflow.completedSteps.filter(s => s !== stepKey);
        this.notify();
    }

    setWorkflowPhase(phaseId) {
        this.state.workflow.currentPhase = phaseId;
        this.notify();
    }

    updateWorkflowGoals(goals) {
        this.state.workflow.userGoals = { ...this.state.workflow.userGoals, ...goals };
        this.notify();
    }

    addWorkflowNote(stepKey, note) {
        this.state.workflow.notes[stepKey] = note;
        this.notify();
    }

    removeWorkflowNote(stepKey) {
        delete this.state.workflow.notes[stepKey];
        this.notify();
    }

    setWorkflowFirstTime(isFirstTime) {
        this.state.workflow.isFirstTime = isFirstTime;
        this.notify();
    }

    getWorkflowProgress() {
        if (!window.WorkflowTemplates) return 0;
        return window.WorkflowTemplates.calculateProgress(
            this.state.workflow.selectedTemplate,
            this.state.workflow.completedSteps
        );
    }

    getNextWorkflowStep() {
        if (!window.WorkflowTemplates) return null;
        return window.WorkflowTemplates.getNextStep(
            this.state.workflow.selectedTemplate,
            this.state.workflow.completedSteps
        );
    }
}

// Attach to window for global access
window.MythosStore = new Store();
