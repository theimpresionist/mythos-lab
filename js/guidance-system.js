/**
 * Interactive Guidance System for MythosLab
 * Provides contextual tips, prompts, and writing exercises
 */

window.GuidanceSystem = {
    
    // Writing prompts and exercises by step
    guidance: {
        'preparation.identify-why': {
            tips: [
                'Your "why" will sustain you through difficult writing days',
                'Consider what message or feeling you want to share with readers',
                'Think about what drives you to tell this particular story'
            ],
            prompts: [
                'What personal experience or emotion inspired this story?',
                'What would you want readers to feel or learn from your story?',
                'How will completing this novel change you as a writer?'
            ],
            exercises: [
                'Write a paragraph about why this story matters to you personally',
                'List 3 emotions you want readers to experience',
                'Describe how you\'ll feel when you type "The End"'
            ]
        },
        
        'preparation.choose-idea-genre': {
            tips: [
                'Genre conventions help readers know what to expect',
                'You can blend genres, but understand each one\'s rules first',
                'Read widely in your chosen genre to understand reader expectations'
            ],
            prompts: [
                'What genres do you love to read?',
                'What story elements excite you most?',
                'Which genre best serves your story\'s themes?'
            ],
            exercises: [
                'List 5 books in your target genre and note common elements',
                'Write a one-paragraph genre description of your story',
                'Identify 3 genre conventions you want to follow or subvert'
            ]
        },
        
        'preparation.premise-statement': {
            tips: [
                'A good premise combines character, conflict, and stakes',
                'Keep it to one sentence - if you can\'t, your story may be too complex',
                'This will be your North Star throughout the writing process'
            ],
            prompts: [
                'What is the central conflict of your story?',
                'What does your protagonist want most?',
                'What will happen if they fail?'
            ],
            exercises: [
                'Complete this: "When [situation], [protagonist] must [action] or [consequence]"',
                'Write 3 different versions of your premise and choose the strongest',
                'Test your premise on a friend - can they understand it immediately?'
            ]
        },
        
        'planning.character-development': {
            tips: [
                'Characters drive plot - their decisions create the story',
                'Give characters both external goals and internal needs',
                'Flaws make characters relatable and create conflict'
            ],
            prompts: [
                'What does your protagonist want more than anything?',
                'What is their greatest fear or weakness?',
                'How will they change by the story\'s end?'
            ],
            exercises: [
                'Write a character biography for your protagonist',
                'Create a "character interview" - ask them 10 questions',
                'Describe your character\'s bedroom - what does it reveal about them?'
            ]
        },
        
        'planning.plot-outline': {
            tips: [
                'Structure provides a roadmap, but allow room for discovery',
                'Every scene should either advance plot or develop character',
                'Consider using proven structures like the Hero\'s Journey or Three-Act Structure'
            ],
            prompts: [
                'What is the inciting incident that starts your story?',
                'What is the climax - the moment of highest tension?',
                'How does your protagonist change from beginning to end?'
            ],
            exercises: [
                'Write a one-page summary of your entire story',
                'Create a timeline of major plot events',
                'Identify the turning points that change your story\'s direction'
            ]
        },
        
        'drafting.permission-to-write-poorly': {
            tips: [
                'First drafts are meant to be messy - that\'s what revision is for',
                'You can\'t edit a blank page, but you can edit a bad page',
                'Focus on getting the story down, not getting it right'
            ],
            prompts: [
                'What perfectionist thoughts are holding you back?',
                'What would you write if no one would ever read it?',
                'How can you silence your inner critic today?'
            ],
            exercises: [
                'Set a timer for 15 minutes and write without stopping',
                'Write the worst possible version of a scene, then improve it',
                'Give yourself permission to write one terrible sentence'
            ]
        },
        
        'drafting.daily-writing': {
            tips: [
                'Consistency beats intensity - 200 words daily beats 1400 words weekly',
                'Find your optimal writing time and protect it',
                'Track your progress to maintain motivation'
            ],
            prompts: [
                'When do you feel most creative?',
                'What environment helps you focus?',
                'What daily word count feels achievable?'
            ],
            exercises: [
                'Write for 10 minutes at the same time for 7 days',
                'Track your daily word count for a week',
                'Identify and eliminate your biggest writing distraction'
            ]
        },
        
        'revision.structural-edit': {
            tips: [
                'Look at the big picture first - plot, character arcs, pacing',
                'Read your manuscript as a reader, not a writer',
                'Don\'t be afraid to cut scenes that don\'t serve the story'
            ],
            prompts: [
                'Does every scene advance the plot or develop character?',
                'Are there any plot holes or inconsistencies?',
                'Does the pacing keep readers engaged?'
            ],
            exercises: [
                'Create a scene-by-scene outline of your completed draft',
                'Identify the purpose of each scene - cut those without clear purpose',
                'Read your opening chapter - does it hook readers immediately?'
            ]
        },
        
        'revision.feedback-loop': {
            tips: [
                'Choose beta readers who understand your genre',
                'Ask specific questions, not just "What did you think?"',
                'Remember: you don\'t have to implement every suggestion'
            ],
            prompts: [
                'Who are 3-5 people whose opinion you trust?',
                'What specific feedback would be most helpful?',
                'How will you handle criticism constructively?'
            ],
            exercises: [
                'Create a list of specific questions for beta readers',
                'Prepare a brief summary to give context to readers',
                'Practice receiving feedback gracefully'
            ]
        }
    },
    
    // Genre-specific advice
    genreAdvice: {
        fantasy: {
            worldBuilding: 'Create consistent magic systems and world rules',
            characters: 'Balance familiar archetypes with unique twists',
            plotting: 'Consider the hero\'s journey structure'
        },
        romance: {
            characters: 'Focus on emotional character development and chemistry',
            plotting: 'Build tension through obstacles to the relationship',
            themes: 'Explore themes of love, growth, and vulnerability'
        },
        mystery: {
            plotting: 'Plant clues fairly but don\'t make solutions too obvious',
            characters: 'Give your detective unique methods and personality',
            pacing: 'Balance investigation with character development'
        },
        thriller: {
            pacing: 'Maintain tension with short chapters and cliffhangers',
            plotting: 'Keep raising the stakes throughout the story',
            characters: 'Create compelling antagonists with clear motivations'
        }
    },
    
    // Get guidance for a specific step
    getGuidance(stepKey) {
        return this.guidance[stepKey] || {
            tips: ['Focus on this step and take it one piece at a time'],
            prompts: ['What do you need to accomplish in this step?'],
            exercises: ['Break this step into smaller, manageable tasks']
        };
    },
    
    // Get genre-specific advice
    getGenreAdvice(genre) {
        return this.genreAdvice[genre.toLowerCase()] || {
            general: 'Research your genre\'s conventions and reader expectations'
        };
    },
    
    // Generate a random writing prompt
    getRandomPrompt() {
        const prompts = [
            'Write about a character who discovers something that changes everything they believed.',
            'What if your protagonist woke up with a completely different life?',
            'Describe a moment when your character had to choose between two things they wanted.',
            'Write a scene where your character faces their greatest fear.',
            'What secret is your character hiding, and what happens when it\'s revealed?',
            'Write about a character who must choose between safety and adventure.',
            'Describe a conversation that changes the course of your story.',
            'What would your character do if they had only 24 hours to live?',
            'Write about a character who receives unexpected news.',
            'Describe a moment when your character realizes they were wrong about something important.'
        ];
        
        return prompts[Math.floor(Math.random() * prompts.length)];
    },
    
    // Get motivational quotes for writers
    getMotivationalQuote() {
        const quotes = [
            '"The first draft of anything is shit." - Ernest Hemingway',
            '"You can\'t use up creativity. The more you use, the more you have." - Maya Angelou',
            '"Start writing, no matter what. The water does not flow until the faucet is turned on." - Louis L\'Amour',
            '"The scariest moment is always just before you start." - Stephen King',
            '"You don\'t start out writing good stuff. You start out writing crap and thinking it\'s good stuff, and then gradually you get better at it." - Octavia Butler',
            '"The secret to getting ahead is getting started." - Mark Twain',
            '"Write drunk, edit sober." - Ernest Hemingway',
            '"There is no greater agony than bearing an untold story inside you." - Maya Angelou',
            '"The way to get started is to quit talking and begin doing." - Walt Disney',
            '"Don\'t get it right, just get it written." - James Thurber'
        ];
        
        return quotes[Math.floor(Math.random() * quotes.length)];
    },
    
    // Get writing tips based on current progress
    getContextualTip(templateId, currentPhase, completedSteps) {
        const phaseAdvice = {
            preparation: 'Take time to plan - it will save you hours of revision later.',
            planning: 'Don\'t over-plan. Leave room for discovery while writing.',
            drafting: 'Focus on momentum. You can fix problems in revision.',
            revision: 'Be ruthless. Cut anything that doesn\'t serve your story.',
            publishing: 'Remember: done is better than perfect.'
        };
        
        return phaseAdvice[currentPhase] || 'Keep writing. Every word brings you closer to your goal.';
    }
};
