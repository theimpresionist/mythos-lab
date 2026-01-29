/**
 * Workflow Templates for MythosLab
 * Different approaches to novel writing with structured guidance
 */

window.WorkflowTemplates = {
    
    // Template definitions with phases and steps
    templates: {
        'twenty-step': {
            name: '20-Step Guide',
            description: 'Highly detailed, covers every stage',
            strengths: 'Comprehensive structure and accountability',
            weaknesses: 'Can feel overwhelming',
            bestFor: 'Writers who want structure and accountability',
            phases: [
                {
                    id: 'preparation',
                    name: 'Preparation',
                    description: 'Lay the foundation for your story',
                    steps: [
                        { id: 'identify-why', title: 'Identify Your "Why"', description: 'Clarify why you want to write this story (personal expression, career, advocacy, etc.)' },
                        { id: 'choose-idea-genre', title: 'Choose Idea & Genre', description: 'Narrow down your concept and decide the genre (fantasy, romance, thriller, etc.)' },
                        { id: 'premise-statement', title: 'Premise Statement', description: 'Write a one-sentence summary of your novel\'s core idea' },
                        { id: 'target-audience', title: 'Define Target Audience', description: 'Identify who will read your story and what they expect' },
                        { id: 'research-market', title: 'Research Market', description: 'Study similar books in your genre and understand market expectations' }
                    ]
                },
                {
                    id: 'planning',
                    name: 'Planning',
                    description: 'Structure your narrative and develop your world',
                    steps: [
                        { id: 'plot-outline', title: 'Plot Outline', description: 'Map out the beginning, middle, and end using structures like the three-act model or Hero\'s Journey' },
                        { id: 'character-development', title: 'Character Development', description: 'Create detailed profiles with motivations, flaws, and character arcs' },
                        { id: 'world-building', title: 'World-building', description: 'Define settings, rules, and atmosphere—especially important for speculative fiction' },
                        { id: 'scene-blocking', title: 'Scene Blocking', description: 'Break the story into scenes or chapters with clear purposes' },
                        { id: 'conflict-stakes', title: 'Define Conflict & Stakes', description: 'Establish what your characters want and what prevents them from getting it' },
                        { id: 'theme-exploration', title: 'Theme Exploration', description: 'Identify the deeper meaning and messages in your story' },
                        { id: 'subplot-planning', title: 'Subplot Planning', description: 'Plan secondary storylines that enrich the main narrative' }
                    ]
                },
                {
                    id: 'drafting',
                    name: 'Drafting',
                    description: 'Write your first draft with focus and consistency',
                    steps: [
                        { id: 'writing-schedule', title: 'Establish Writing Schedule', description: 'Set daily or weekly writing goals and stick to them' },
                        { id: 'pov-tense', title: 'Point of View & Tense', description: 'Decide whether to use first-person, third-person, past or present tense' },
                        { id: 'permission-to-write-poorly', title: 'Permission to Write Poorly', description: 'Focus on completing the first draft, not perfection' },
                        { id: 'daily-writing', title: 'Write Daily', description: 'Consistency matters more than speed—establish a sustainable routine' },
                        { id: 'subplots-viewpoints', title: 'Develop Subplots & Viewpoints', description: 'Layer secondary storylines and perspectives to enrich the narrative' },
                        { id: 'dialogue-mastery', title: 'Master Dialogue', description: 'Write authentic conversations that reveal character and advance plot' }
                    ]
                },
                {
                    id: 'revision',
                    name: 'Revision',
                    description: 'Refine and polish your manuscript',
                    steps: [
                        { id: 'structural-edit', title: 'Structural Edit', description: 'Address plot holes, pacing, and character consistency' },
                        { id: 'feedback-loop', title: 'Feedback Loop', description: 'Share with beta readers or writing groups for external perspective' },
                        { id: 'line-editing', title: 'Line Editing', description: 'Refine language, style, and sentence-level clarity' },
                        { id: 'copy-editing', title: 'Copy Editing', description: 'Fix grammar, punctuation, and technical accuracy' },
                        { id: 'final-proofread', title: 'Final Proofread', description: 'Ensure technical accuracy before submission' }
                    ]
                },
                {
                    id: 'publishing',
                    name: 'Publishing',
                    description: 'Bring your story to readers',
                    steps: [
                        { id: 'publishing-route', title: 'Choose Publishing Route', description: 'Decide between traditional publishing (agents/publishers) or self-publishing' },
                        { id: 'query-submission', title: 'Query & Submission', description: 'For traditional: write query letters and submit to agents/publishers' },
                        { id: 'self-pub-setup', title: 'Self-Publishing Setup', description: 'For self-pub: format manuscript and set up on platforms like Amazon KDP' },
                        { id: 'marketing-strategy', title: 'Marketing Strategy', description: 'Build an audience via social media, newsletters, or blogs' }
                    ]
                }
            ]
        },
        
        'novel-factory': {
            name: 'Novel Factory Roadmap',
            description: 'Practical, software-supported, step-by-step',
            strengths: 'Structured approach with clear milestones',
            weaknesses: 'May feel rigid for creative writers',
            bestFor: 'Beginners who want guided support',
            phases: [
                {
                    id: 'preparation',
                    name: 'Foundation',
                    description: 'Build the foundation of your novel',
                    steps: [
                        { id: 'story-idea', title: 'Develop Story Idea', description: 'Refine your core concept into a compelling premise' },
                        { id: 'genre-selection', title: 'Select Genre', description: 'Choose your genre and understand its conventions' },
                        { id: 'target-length', title: 'Determine Target Length', description: 'Set word count goals based on genre expectations' }
                    ]
                },
                {
                    id: 'planning',
                    name: 'Blueprint',
                    description: 'Create a detailed blueprint for your story',
                    steps: [
                        { id: 'character-creation', title: 'Create Main Characters', description: 'Develop protagonist, antagonist, and key supporting characters' },
                        { id: 'plot-structure', title: 'Build Plot Structure', description: 'Use proven story structures to organize your narrative' },
                        { id: 'setting-design', title: 'Design Settings', description: 'Create vivid, purposeful locations for your story' },
                        { id: 'chapter-outline', title: 'Chapter Outline', description: 'Break your story into manageable chapters with clear goals' }
                    ]
                },
                {
                    id: 'drafting',
                    name: 'Writing',
                    description: 'Execute your plan and write the first draft',
                    steps: [
                        { id: 'writing-routine', title: 'Establish Routine', description: 'Create a sustainable daily writing practice' },
                        { id: 'chapter-by-chapter', title: 'Write Chapter by Chapter', description: 'Focus on one chapter at a time following your outline' },
                        { id: 'track-progress', title: 'Track Progress', description: 'Monitor word count and maintain momentum' }
                    ]
                },
                {
                    id: 'revision',
                    name: 'Refinement',
                    description: 'Polish your manuscript to professional standards',
                    steps: [
                        { id: 'self-edit', title: 'Self-Edit', description: 'Review and revise your own work systematically' },
                        { id: 'beta-readers', title: 'Beta Reader Feedback', description: 'Get feedback from trusted readers' },
                        { id: 'professional-edit', title: 'Professional Editing', description: 'Consider hiring professional editors' }
                    ]
                },
                {
                    id: 'publishing',
                    name: 'Publication',
                    description: 'Prepare and publish your finished novel',
                    steps: [
                        { id: 'publication-plan', title: 'Create Publication Plan', description: 'Choose your path to publication' },
                        { id: 'marketing-prep', title: 'Marketing Preparation', description: 'Prepare marketing materials and strategy' }
                    ]
                }
            ]
        },
        
        'ten-step': {
            name: '10-Step First Draft',
            description: 'Simple, motivational, beginner-friendly',
            strengths: 'Easy to follow, encouraging for new writers',
            weaknesses: 'Less detail on later stages',
            bestFor: 'First-time novelists seeking encouragement',
            phases: [
                {
                    id: 'preparation',
                    name: 'Getting Started',
                    description: 'Take the first steps toward your novel',
                    steps: [
                        { id: 'commit-to-writing', title: 'Commit to Writing', description: 'Make the decision to write your novel and set a completion goal' },
                        { id: 'find-your-story', title: 'Find Your Story', description: 'Discover the story you\'re passionate about telling' }
                    ]
                },
                {
                    id: 'planning',
                    name: 'Basic Planning',
                    description: 'Do just enough planning to get started',
                    steps: [
                        { id: 'know-your-characters', title: 'Know Your Main Characters', description: 'Create basic profiles for your protagonist and key characters' },
                        { id: 'outline-basics', title: 'Create Basic Outline', description: 'Sketch out the major plot points and story arc' }
                    ]
                },
                {
                    id: 'drafting',
                    name: 'Writing the Draft',
                    description: 'Focus on getting the story down on paper',
                    steps: [
                        { id: 'start-writing', title: 'Start Writing', description: 'Begin your first chapter without overthinking' },
                        { id: 'write-consistently', title: 'Write Consistently', description: 'Establish a regular writing habit, even if just 15 minutes daily' },
                        { id: 'push-through', title: 'Push Through Challenges', description: 'Keep writing even when it feels difficult' },
                        { id: 'finish-draft', title: 'Finish the Draft', description: 'Complete your first draft, no matter how rough it is' }
                    ]
                },
                {
                    id: 'revision',
                    name: 'Making It Better',
                    description: 'Improve your completed draft',
                    steps: [
                        { id: 'let-it-rest', title: 'Let It Rest', description: 'Take a break from your manuscript before revising' },
                        { id: 'revise-improve', title: 'Revise and Improve', description: 'Make your story clearer, stronger, and more engaging' }
                    ]
                },
                {
                    id: 'publishing',
                    name: 'Sharing Your Work',
                    description: 'Decide how to share your finished novel',
                    steps: []
                }
            ]
        }
    },
    
    // Get template by ID
    getTemplate(templateId) {
        return this.templates[templateId] || null;
    },
    
    // Get all available templates
    getAllTemplates() {
        return Object.keys(this.templates).map(id => ({
            id,
            ...this.templates[id]
        }));
    },
    
    // Get phase by template and phase ID
    getPhase(templateId, phaseId) {
        const template = this.getTemplate(templateId);
        if (!template) return null;
        return template.phases.find(phase => phase.id === phaseId) || null;
    },
    
    // Get step by template, phase, and step ID
    getStep(templateId, phaseId, stepId) {
        const phase = this.getPhase(templateId, phaseId);
        if (!phase) return null;
        return phase.steps.find(step => step.id === stepId) || null;
    },
    
    // Calculate progress for a template
    calculateProgress(templateId, completedSteps) {
        const template = this.getTemplate(templateId);
        if (!template) return 0;
        
        const totalSteps = template.phases.reduce((total, phase) => total + phase.steps.length, 0);
        const completed = completedSteps.length;
        
        return totalSteps > 0 ? Math.round((completed / totalSteps) * 100) : 0;
    },
    
    // Get next recommended step
    getNextStep(templateId, completedSteps) {
        const template = this.getTemplate(templateId);
        if (!template) return null;
        
        for (const phase of template.phases) {
            for (const step of phase.steps) {
                const stepKey = `${phase.id}.${step.id}`;
                if (!completedSteps.includes(stepKey)) {
                    return {
                        phase: phase,
                        step: step,
                        stepKey: stepKey
                    };
                }
            }
        }
        
        return null; // All steps completed
    }
};
