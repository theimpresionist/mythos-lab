/**
 * UI Components for MythosLab
 * Pure functions that return HTML strings or DOM Elements
 */

window.MythosComponents = {

    Corkboard: (scenes) => {
        if (scenes.length === 0) {
            return `
                <div class="empty-state" style="text-align: center; margin-top: 3rem; opacity: 0.6">
                    <i class="ph ph-scroll" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                    <p>No legends written yet.</p>
                </div>
            `;
        }

        return `
            <div class="corkboard-grid">
                ${scenes.map(Components.SceneCard).join('')}
            </div>
        `;
    },

    SceneCard: (scene) => {
        // Strip HTML/Formatting for preview
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = scene.content;
        const plainText = tempDiv.textContent || tempDiv.innerText || '';
        const preview = plainText.slice(0, 150) + (plainText.length > 150 ? '...' : '');
        const date = new Date(scene.lastModified).toLocaleDateString();

        return `
            <article class="scene-card" 
                     data-id="${scene.id}" 
                     draggable="true"
                     onclick="if(!window.isDragging) window.Mythos.openScene('${scene.id}')"
                     ondragstart="window.isDragging = true; event.dataTransfer.setData('text/plain', '${scene.id}'); event.target.style.opacity = '0.5';"
                     ondragend="window.isDragging = false; event.target.style.opacity = '1';"
                     ondragover="event.preventDefault();"
                     ondrop="event.preventDefault(); const fromId = event.dataTransfer.getData('text/plain'); window.Mythos.reorderScenes(fromId, '${scene.id}');">
                <h3>${scene.title || 'Untitled Scene'}</h3>
                <p>${preview || '<em>Empty scene...</em>'}</p>
                <div class="card-meta">
                    <span><i class="ph ph-calendar"></i> ${date}</span>
                    <span><i class="ph ph-pencil-simple"></i></span>
                </div>
            </article>
        `;
    },

    Editor: (scene) => {
        if (!scene) return '<div class="error">Scene not found</div>';

        return `
            <div class="editor-container">
                <input type="text" 
                       class="editor-title" 
                       value="${scene.title}" 
                       placeholder="Chapter Title..." 
                       oninput="window.Mythos.updateTitle('${scene.id}', this.value)">
                
                <!-- Formatting Toolbar -->
                <div class="editor-toolbar" style="background: var(--bg-panel); padding: 0.5rem; border-radius: var(--radius-md); margin-bottom: 1rem; border: 1px solid var(--border-subtle); display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    <button class="icon-btn" onclick="document.execCommand('bold', false, null);" title="Bold (Ctrl+B)"><i class="ph ph-text-b"></i></button>
                    <button class="icon-btn" onclick="document.execCommand('italic', false, null);" title="Italic (Ctrl+I)"><i class="ph ph-text-italic"></i></button>
                    <button class="icon-btn" onclick="document.execCommand('underline', false, null);" title="Underline (Ctrl+U)"><i class="ph ph-text-underline"></i></button>
                    <div style="width: 1px; background: var(--border-subtle); margin: 0 4px;"></div>
                    <button class="icon-btn" onclick="document.execCommand('formatBlock', false, '<h3>');" title="Heading 1"><i class="ph ph-text-h-one"></i></button>
                    <button class="icon-btn" onclick="document.execCommand('formatBlock', false, '<h4>');" title="Heading 2"><i class="ph ph-text-h-two"></i></button>
                    <button class="icon-btn" onclick="document.execCommand('formatBlock', false, '<p>');" title="Paragraph"><i class="ph ph-paragraph"></i></button>
                    <div style="width: 1px; background: var(--border-subtle); margin: 0 4px;"></div>
                    <button class="icon-btn" onclick="document.execCommand('insertUnorderedList', false, null);" title="Bullet List"><i class="ph ph-list-bullets"></i></button>
                    <button class="icon-btn" onclick="document.execCommand('insertOrderedList', false, null);" title="Numbered List"><i class="ph ph-list-numbers"></i></button>
                </div>

                <div class="editor-content" 
                     contenteditable="true" 
                     role="textbox"
                     style="min-height: 60vh; border: 1px solid transparent; border-radius: 4px; padding: 1rem; transition: border-color 0.2s;"
                     onfocus="this.style.borderColor = 'var(--accent-glow)'"
                     onblur="this.style.borderColor = 'transparent'"
                     oninput="window.Mythos.updateContent('${scene.id}', this.innerHTML)">${scene.content}</div>
                     
                 <div style="margin-top: 3rem; text-align: center;">
                    <button class="icon-btn" onclick="window.Mythos.deleteScene('${scene.id}')" title="Delete Scene" style="color: #ef4444; border-color: #ef4444;">
                        <i class="ph ph-trash"></i>
                    </button>
                 </div>
            </div>
        `;
    },

    Timeline: (events) => {
        if (!events || events.length === 0) {
            return `
                <div class="empty-state" style="text-align: center; margin-top: 3rem; opacity: 0.6">
                    <i class="ph ph-clock-countdown" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                    <p>No events recorded.</p>
                    <button class="primary-btn" onclick="window.Mythos.addTimelineEvent()" style="margin: 1rem auto">
                        <i class="ph ph-plus"></i> Add Event
                    </button>
                </div>
            `;
        }

        return `
            <div class="timeline-container" style="max-width: 800px; margin: 0 auto; position: relative;">
                 <div style="text-align: right; margin-bottom: 1rem;">
                    <button class="primary-btn" onclick="window.Mythos.addTimelineEvent()">
                        <i class="ph ph-plus"></i> Add Event
                    </button>
                </div>
                ${events.sort((a, b) => a.date.localeCompare(b.date)).map(evt => `
                    <div class="timeline-event" style="margin-bottom: 2rem; padding: 1.5rem; background: var(--bg-card); border-radius: var(--radius-lg); border-left: 4px solid var(--accent-primary);">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                            <input type="text" class="transparent-input" value="${evt.date}" 
                                   onchange="window.Mythos.updateTimelineEvent('${evt.id}', {date: this.value})"
                                   style="font-family: var(--font-heading); color: var(--accent-primary); width: 150px; font-weight: bold;">
                            <button class="icon-btn" onclick="window.Mythos.deleteTimelineEvent('${evt.id}')" style="width: 28px; height: 28px;">
                                <i class="ph ph-x"></i>
                            </button>
                        </div>
                        <input type="text" class="transparent-input" value="${evt.title}" 
                               onchange="window.Mythos.updateTimelineEvent('${evt.id}', {title: this.value})"
                               style="font-size: 1.2rem; font-weight: 600; width: 100%; margin-bottom: 0.5rem; color: var(--text-main);">
                        <textarea class="transparent-input" 
                                  onchange="window.Mythos.updateTimelineEvent('${evt.id}', {description: this.value})"
                                  style="width: 100%; min-height: 60px; color: var(--text-muted); resize: vertical;">${evt.description}</textarea>
                    </div>
                `).join('')}
            </div>
        `;
    },

    Characters: (characters) => {
        if (!characters || characters.length === 0) {
            return `
                <div class="empty-state" style="text-align: center; margin-top: 3rem; opacity: 0.6">
                    <i class="ph ph-users" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                    <p>The cast is empty.</p>
                     <button class="primary-btn" onclick="window.Mythos.addCharacter()" style="margin: 1rem auto">
                        <i class="ph ph-plus"></i> Add Character
                    </button>
                </div>
            `;
        }

        return `
            <div style="text-align: right; margin-bottom: 1rem;">
                <button class="primary-btn" onclick="window.Mythos.addCharacter()">
                    <i class="ph ph-plus"></i> New Character
                </button>
            </div>
            <div class="corkboard-grid">
                ${characters.map(char => `
                    <article class="scene-card" style="cursor: default;">
                         <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                            <input type="text" class="transparent-input" value="${char.name}" 
                                   onchange="window.Mythos.updateCharacter('${char.id}', {name: this.value})"
                                   style="font-family: var(--font-heading); font-size: 1.1rem; font-weight: bold; width: 80%; color: var(--text-main);">
                             <button class="icon-btn" onclick="window.Mythos.deleteCharacter('${char.id}')" style="width: 28px; height: 28px; color: #ef4444;">
                                <i class="ph ph-trash"></i>
                            </button>
                        </div>
                        <input type="text" class="transparent-input" value="${char.role}" 
                               onchange="window.Mythos.updateCharacter('${char.id}', {role: this.value})"
                               style="font-size: 0.9rem; color: var(--accent-secondary); margin-bottom: 1rem; width: 100%;">
                        
                        <textarea class="transparent-input" 
                                  onchange="window.Mythos.updateCharacter('${char.id}', {notes: this.value})"
                                  placeholder="Character notes..."
                                  style="width: 100%; min-height: 80px; color: var(--text-muted); font-size: 0.9rem; resize: none; background: rgba(0,0,0,0.2); padding: 0.5rem; border-radius: 4px;">${char.notes}</textarea>
                    </article>
                `).join('')}
            </div>
        `;
    },

    Settings: () => `
        <div style="max-width: 600px; margin: 0 auto; padding-top: 2rem;">
            <h2 style="font-family: var(--font-heading); margin-bottom: 2rem; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.5rem;">Settings</h2>
            
            <div class="setting-group" style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1rem;">Data Management</h3>
                <div style="display: flex; gap: 1rem;">
                    <button class="primary-btn" onclick="window.Mythos.downloadData()" style="flex: 1; justify-content: center;">
                        <i class="ph ph-download-simple"></i> Export Backup
                    </button>
                    <button class="primary-btn" onclick="document.getElementById('import-file').click()" style="flex: 1; justify-content: center; background: transparent; border: 1px solid var(--border-highlight);">
                        <i class="ph ph-upload-simple"></i> Import Backup
                    </button>
                    <input type="file" id="import-file" style="display: none" onchange="window.Mythos.importData(this)">
                </div>
            </div>

            <div class="setting-group" style="margin-bottom: 2rem; padding-top: 2rem; border-top: 1px solid var(--border-subtle);">
                <h3 style="margin-bottom: 1rem; color: #ef4444;">Danger Zone</h3>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">Permanently delete all your stories, characters, and settings. This cannot be undone.</p>
                <button class="primary-btn" onclick="window.Mythos.nukeData()" style="background: #7f1d1d; width: 100%; justify-content: center;">
                    <i class="ph ph-skull"></i> Factory Reset
                </button>
            </div>
        </div>
    `,

    About: () => `
        <div style="max-width: 700px; margin: 0 auto; padding-top: 3rem; text-align: center;">
            <div style="margin-bottom: 2rem;">
                <i class="ph-fill ph-feather" style="font-size: 4rem; color: var(--accent-primary); text-shadow: 0 0 20px var(--accent-glow);"></i>
                <h1 style="font-family: var(--font-heading); font-size: 3rem; margin-top: 1rem;">MythosLab</h1>
                <p style="color: var(--accent-secondary); font-size: 1.1rem; margin-top: 0.5rem; letter-spacing: 1px; text-transform: uppercase;">Weave Your Legend</p>
                
                <!-- Language Toggle -->
                <div style="margin-top: 1.5rem; display: inline-flex; background: rgba(255,255,255,0.05); padding: 4px; border-radius: 20px;">
                    <button onclick="document.getElementById('about-en').style.display='block'; document.getElementById('about-id').style.display='none'; this.style.backgroundColor='var(--accent-primary)'; this.nextElementSibling.style.backgroundColor='transparent';" style="background: var(--accent-primary); color: white; border: none; padding: 6px 16px; border-radius: 16px; cursor: pointer; transition: all 0.2s;">EN</button>
                    <button onclick="document.getElementById('about-en').style.display='none'; document.getElementById('about-id').style.display='block'; this.style.backgroundColor='var(--accent-primary)'; this.previousElementSibling.style.backgroundColor='transparent';" style="background: transparent; color: white; border: none; padding: 6px 16px; border-radius: 16px; cursor: pointer; transition: all 0.2s;">ID</button>
                </div>
            </div>

            <div style="background: var(--bg-panel); padding: 2.5rem; border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); backdrop-filter: blur(10px); text-align: left; line-height: 1.8; color: #e2e8f0; font-size: 1.05rem;">
                
                <!-- English Content -->
                <div id="about-en" class="fade-in">
                    <p style="margin-bottom: 1.5rem;">
                        <strong>MythosLab</strong> is a storytelling platform where ideas are tested, narratives are refined, and meaning is deliberately constructed. 
                        Designed as a creative laboratory, MythosLab empowers writers, journalists, educators, and teams to experiment with structure, perspective, and voice—transforming raw concepts into coherent, impactful stories.
                    </p>
                    <p style="margin-bottom: 1.5rem;">
                        Blending creative rigor with modern tools, MythosLab supports deep exploration of themes, collaborative development, and iterative storytelling. 
                        It is built for those who treat stories not as content, but as systems of thought—crafted with intention, tested through iteration, and released with clarity and purpose.
                    </p>
                </div>

                <!-- Indonesian Content -->
                <div id="about-id" class="fade-in" style="display: none;">
                    <p style="margin-bottom: 1.5rem;">
                        <strong>MythosLab</strong> adalah platform bercerita tempat ide diuji, narasi disempurnakan, dan makna dibangun. 
                        Dirancang sebagai laboratorium kreatif, MythosLab memberdayakan penulis, jurnalis, pendidik, dan tim untuk bereksperimen dengan struktur, perspektif, dan suara—mengubah konsep mentah menjadi cerita yang koheren dan berdampak.
                    </p>
                    <p style="margin-bottom: 1.5rem;">
                        Dengan memadukan ketelitian kreatif dengan alat modern, MythosLab mendukung eksplorasi tema yang mendalam, pengembangan kolaboratif, dan penceritaan berulang. 
                        Platform ini dibangun untuk mereka yang memperlakukan cerita bukan sebagai konten, tetapi sebagai sistem pemikiran—dibuat dengan niat, diuji melalui iterasi, dan dirilis dengan kejelasan dan tujuan.
                    </p>
                </div>
                
                <div style="margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--border-subtle); text-align: center; color: var(--text-muted); font-size: 0.9rem;">
                    <p>Designed & Developed by <strong style="color: var(--text-main);">Bambang Hutagalung</strong></p>
                </div>
            </div>
        </div>
    `,

    WorkflowAgent: (workflowState) => {
        if (!window.WorkflowTemplates || !window.GuidanceSystem) {
            return '<div class="error">Workflow system not loaded</div>';
        }

        const template = window.WorkflowTemplates.getTemplate(workflowState.selectedTemplate);
        if (!template) {
            return '<div class="error">Template not found</div>';
        }

        const progress = window.WorkflowTemplates.calculateProgress(workflowState.selectedTemplate, workflowState.completedSteps);
        const nextStep = window.WorkflowTemplates.getNextStep(workflowState.selectedTemplate, workflowState.completedSteps);
        const currentPhase = template.phases.find(p => p.id === workflowState.currentPhase);

        return `
            <div class="workflow-container">
                <!-- Header with Progress -->
                <div class="workflow-header glass-panel" style="margin-bottom: 2rem; padding: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h2 style="margin: 0; color: var(--accent-main);">
                            <i class="ph ph-path"></i> Workflow Agent
                        </h2>
                        <div class="template-selector">
                            <select onchange="window.Mythos.setWorkflowTemplate(this.value)" style="background: var(--bg-panel); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 0.5rem; color: var(--text-main);">
                                ${window.WorkflowTemplates.getAllTemplates().map(t => 
                                    `<option value="${t.id}" ${t.id === workflowState.selectedTemplate ? 'selected' : ''}>${t.name}</option>`
                                ).join('')}
                            </select>
                        </div>
                    </div>
                    
                    <!-- Progress Bar -->
                    <div class="progress-container" style="margin-bottom: 1rem;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                            <span style="font-size: 0.9rem; color: var(--text-muted);">Overall Progress</span>
                            <span style="font-size: 0.9rem; font-weight: 600; color: var(--accent-main);">${progress}%</span>
                        </div>
                        <div class="progress-bar" style="width: 100%; height: 8px; background: var(--bg-subtle); border-radius: 4px; overflow: hidden;">
                            <div class="progress-fill" style="width: ${progress}%; height: 100%; background: linear-gradient(90deg, var(--accent-main), var(--accent-glow)); transition: width 0.3s ease;"></div>
                        </div>
                    </div>

                    <!-- Template Info -->
                    <div class="template-info" style="padding: 1rem; background: var(--bg-subtle); border-radius: var(--radius-md); border-left: 4px solid var(--accent-main);">
                        <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">${template.name}</h4>
                        <p style="margin: 0 0 0.5rem 0; color: var(--text-muted); font-size: 0.9rem;">${template.description}</p>
                        <div style="font-size: 0.8rem; color: var(--text-muted);">
                            <strong>Best for:</strong> ${template.bestFor}
                        </div>
                    </div>
                </div>

                <!-- Phase Navigation -->
                <div class="phase-navigation glass-panel" style="margin-bottom: 2rem; padding: 1rem;">
                    <div class="phase-tabs" style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        ${template.phases.map(phase => {
                            const phaseSteps = phase.steps.map(step => `${phase.id}.${step.id}`);
                            const completedInPhase = phaseSteps.filter(stepKey => workflowState.completedSteps.includes(stepKey)).length;
                            const totalInPhase = phaseSteps.length;
                            const phaseProgress = totalInPhase > 0 ? Math.round((completedInPhase / totalInPhase) * 100) : 0;
                            const isActive = phase.id === workflowState.currentPhase;
                            
                            return `
                                <button class="phase-tab ${isActive ? 'active' : ''}" 
                                        onclick="window.Mythos.setWorkflowPhase('${phase.id}')"
                                        style="flex: 1; min-width: 120px; padding: 0.75rem; border: 1px solid ${isActive ? 'var(--accent-main)' : 'var(--border-subtle)'}; 
                                               background: ${isActive ? 'var(--accent-main)' : 'var(--bg-panel)'}; 
                                               color: ${isActive ? 'white' : 'var(--text-main)'}; border-radius: var(--radius-sm); 
                                               cursor: pointer; transition: all 0.2s; position: relative;">
                                    <div style="font-weight: 600; margin-bottom: 0.25rem;">${phase.name}</div>
                                    <div style="font-size: 0.75rem; opacity: 0.8;">${phaseProgress}% complete</div>
                                    ${phaseProgress === 100 ? '<i class="ph ph-check-circle" style="position: absolute; top: 4px; right: 4px; font-size: 0.8rem;"></i>' : ''}
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- Current Phase Content -->
                ${currentPhase ? Components.WorkflowPhase(currentPhase, workflowState) : '<div class="error">Phase not found</div>'}

                <!-- Next Step Recommendation -->
                ${nextStep ? `
                    <div class="next-step-card glass-panel" style="margin-top: 2rem; padding: 1.5rem; border-left: 4px solid var(--accent-glow);">
                        <h3 style="margin: 0 0 1rem 0; color: var(--accent-main);">
                            <i class="ph ph-lightbulb"></i> Recommended Next Step
                        </h3>
                        <div style="margin-bottom: 1rem;">
                            <h4 style="margin: 0 0 0.5rem 0;">${nextStep.step.title}</h4>
                            <p style="margin: 0; color: var(--text-muted);">${nextStep.step.description}</p>
                        </div>
                        <button class="primary-btn" onclick="window.Mythos.setWorkflowPhase('${nextStep.phase.id}')">
                            Start This Step <i class="ph ph-arrow-right"></i>
                        </button>
                    </div>
                ` : `
                    <div class="completion-card glass-panel" style="margin-top: 2rem; padding: 2rem; text-align: center; border: 2px solid var(--accent-main);">
                        <i class="ph ph-trophy" style="font-size: 3rem; color: var(--accent-main); margin-bottom: 1rem;"></i>
                        <h3 style="margin: 0 0 1rem 0; color: var(--accent-main);">Congratulations!</h3>
                        <p style="margin: 0; color: var(--text-muted);">You've completed all steps in the ${template.name} workflow. Your story is ready for the world!</p>
                    </div>
                `}
            </div>
        `;
    },

    WorkflowPhase: (phase, workflowState) => {
        const completedSteps = workflowState.completedSteps;
        
        return `
            <div class="workflow-phase glass-panel" style="padding: 1.5rem;">
                <div class="phase-header" style="margin-bottom: 2rem;">
                    <h3 style="margin: 0 0 0.5rem 0; color: var(--text-main);">${phase.name}</h3>
                    <p style="margin: 0; color: var(--text-muted);">${phase.description}</p>
                </div>

                <div class="steps-grid" style="display: grid; gap: 1.5rem;">
                    ${phase.steps.map(step => {
                        const stepKey = `${phase.id}.${step.id}`;
                        const isCompleted = completedSteps.includes(stepKey);
                        const guidance = window.GuidanceSystem.getGuidance(stepKey);
                        const hasNote = workflowState.notes[stepKey];
                        
                        return `
                            <div class="step-card" style="border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 1.5rem; background: var(--bg-panel); position: relative;">
                                <!-- Step Header -->
                                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                                    <div style="flex: 1;">
                                        <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main); display: flex; align-items: center; gap: 0.5rem;">
                                            <button class="step-checkbox ${isCompleted ? 'completed' : ''}" 
                                                    onclick="window.Mythos.toggleWorkflowStep('${stepKey}')"
                                                    style="width: 20px; height: 20px; border: 2px solid ${isCompleted ? 'var(--accent-main)' : 'var(--border-subtle)'}; 
                                                           background: ${isCompleted ? 'var(--accent-main)' : 'transparent'}; border-radius: 4px; 
                                                           cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s;">
                                                ${isCompleted ? '<i class="ph ph-check" style="color: white; font-size: 0.8rem;"></i>' : ''}
                                            </button>
                                            ${step.title}
                                        </h4>
                                        <p style="margin: 0; color: var(--text-muted); font-size: 0.9rem;">${step.description}</p>
                                    </div>
                                    <button class="icon-btn" onclick="window.Mythos.toggleStepGuidance('${stepKey}')" 
                                            title="Show guidance" style="margin-left: 1rem;">
                                        <i class="ph ph-question"></i>
                                    </button>
                                </div>

                                <!-- Step Guidance (Initially Hidden) -->
                                <div id="guidance-${stepKey}" class="step-guidance" style="display: none; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-subtle);">
                                    <div class="guidance-tabs" style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
                                        <button class="guidance-tab active" onclick="window.Mythos.showGuidanceTab('${stepKey}', 'tips')" data-tab="tips">Tips</button>
                                        <button class="guidance-tab" onclick="window.Mythos.showGuidanceTab('${stepKey}', 'prompts')" data-tab="prompts">Prompts</button>
                                        <button class="guidance-tab" onclick="window.Mythos.showGuidanceTab('${stepKey}', 'exercises')" data-tab="exercises">Exercises</button>
                                    </div>
                                    
                                    <div class="guidance-content">
                                        <div class="guidance-panel active" data-panel="tips">
                                            <ul style="margin: 0; padding-left: 1.5rem;">
                                                ${guidance.tips.map(tip => `<li style="margin-bottom: 0.5rem; color: var(--text-muted);">${tip}</li>`).join('')}
                                            </ul>
                                        </div>
                                        <div class="guidance-panel" data-panel="prompts" style="display: none;">
                                            <ul style="margin: 0; padding-left: 1.5rem;">
                                                ${guidance.prompts.map(prompt => `<li style="margin-bottom: 0.5rem; color: var(--text-muted);">${prompt}</li>`).join('')}
                                            </ul>
                                        </div>
                                        <div class="guidance-panel" data-panel="exercises" style="display: none;">
                                            <ul style="margin: 0; padding-left: 1.5rem;">
                                                ${guidance.exercises.map(exercise => `<li style="margin-bottom: 0.5rem; color: var(--text-muted);">${exercise}</li>`).join('')}
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <!-- Step Notes -->
                                <div class="step-notes" style="margin-top: 1rem;">
                                    <textarea placeholder="Add your notes for this step..." 
                                              onchange="window.Mythos.updateStepNote('${stepKey}', this.value)"
                                              style="width: 100%; min-height: 60px; padding: 0.75rem; border: 1px solid var(--border-subtle); 
                                                     border-radius: var(--radius-sm); background: var(--bg-subtle); color: var(--text-main); 
                                                     resize: vertical; font-family: inherit;">${hasNote || ''}</textarea>
                                </div>

                                <!-- Completion Badge -->
                                ${isCompleted ? '<div class="completion-badge" style="position: absolute; top: 1rem; right: 1rem; background: var(--accent-main); color: white; padding: 0.25rem 0.5rem; border-radius: var(--radius-sm); font-size: 0.75rem; font-weight: 600;">✓ Complete</div>' : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }
};
