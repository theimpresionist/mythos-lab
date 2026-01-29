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

    // Experimentation Components
    Experiments: (state) => {
        const activeVariation = state.experiments.variations[state.experiments.activeVariationId];
        const variations = Object.values(state.experiments.variations);
        
        return `
            <div class="experiments-container">
                <!-- Variation Selector -->
                <div class="variation-selector glass-panel" style="margin-bottom: 2rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h3 style="margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                            <i class="ph ph-flask"></i>
                            Active Experiment
                        </h3>
                        <button class="primary-btn" onclick="window.Mythos.showCreateVariationModal()">
                            <i class="ph ph-plus"></i> New Experiment
                        </button>
                    </div>
                    
                    <div class="active-variation-info" style="background: var(--bg-subtle); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                            <h4 style="margin: 0; color: var(--accent-main);">${activeVariation.name}</h4>
                            <span class="variation-type-badge ${activeVariation.type}">${activeVariation.type}</span>
                        </div>
                        <p style="margin: 0.5rem 0; color: var(--text-muted); font-size: 0.9rem;">${activeVariation.description}</p>
                        <div class="variation-metadata" style="display: flex; gap: 1rem; margin-top: 1rem; font-size: 0.85rem;">
                            <span><strong>Perspective:</strong> ${activeVariation.metadata.perspective}</span>
                            <span><strong>Voice:</strong> ${activeVariation.metadata.voice}</span>
                            <span><strong>Structure:</strong> ${activeVariation.metadata.structure}</span>
                        </div>
                    </div>
                </div>

                <!-- Variation List -->
                <div class="variations-list">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="ph ph-list"></i>
                        All Experiments
                    </h3>
                    <div class="variations-grid">
                        ${variations.map(variation => Components.VariationCard(variation, variation.id === activeVariation.id)).join('')}
                    </div>
                </div>

                <!-- Experiment Tools -->
                <div class="experiment-tools glass-panel" style="margin-top: 2rem;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="ph ph-wrench"></i>
                        Experiment Tools
                    </h3>
                    <div class="tool-buttons" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <button class="secondary-btn" onclick="window.Mythos.showStructureExperiment()">
                            <i class="ph ph-tree-structure"></i> Structure Experiment
                        </button>
                        <button class="secondary-btn" onclick="window.Mythos.showPerspectiveExperiment()">
                            <i class="ph ph-eye"></i> Perspective Experiment
                        </button>
                        <button class="secondary-btn" onclick="window.Mythos.showVoiceExperiment()">
                            <i class="ph ph-microphone"></i> Voice Experiment
                        </button>
                        <button class="secondary-btn" onclick="window.Mythos.showComparisonTool()">
                            <i class="ph ph-arrows-horizontal"></i> Compare Variations
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    VariationCard: (variation, isActive = false) => {
        const date = new Date(variation.lastModified).toLocaleDateString();
        const activeClass = isActive ? 'active' : '';
        
        return `
            <div class="variation-card ${activeClass}" data-id="${variation.id}">
                <div class="variation-header" style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                    <h4 style="margin: 0;">${variation.name}</h4>
                    <span class="variation-type-badge ${variation.type}">${variation.type}</span>
                </div>
                <p style="margin: 0.5rem 0; color: var(--text-muted); font-size: 0.9rem;">${variation.description}</p>
                <div class="variation-meta" style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 1rem;">
                    <span><i class="ph ph-calendar"></i> ${date}</span>
                </div>
                <div class="variation-actions" style="display: flex; gap: 0.5rem;">
                    ${!isActive ? `<button class="icon-btn" onclick="window.Mythos.switchToVariation('${variation.id}')" title="Switch to this variation">
                        <i class="ph ph-arrow-right"></i>
                    </button>` : ''}
                    <button class="icon-btn" onclick="window.Mythos.editVariationMetadata('${variation.id}')" title="Edit metadata">
                        <i class="ph ph-pencil"></i>
                    </button>
                    ${variation.id !== 'original' ? `<button class="icon-btn" onclick="window.Mythos.deleteVariation('${variation.id}')" title="Delete variation" style="color: #ef4444;">
                        <i class="ph ph-trash"></i>
                    </button>` : ''}
                </div>
            </div>
        `;
    },

    CreateVariationModal: () => {
        return `
            <div class="modal-overlay" onclick="window.Mythos.hideModal()">
                <div class="modal glass-panel" onclick="event.stopPropagation()">
                    <div class="modal-header">
                        <h3 style="margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                            <i class="ph ph-flask"></i>
                            Create New Experiment
                        </h3>
                        <button class="icon-btn" onclick="window.Mythos.hideModal()">
                            <i class="ph ph-x"></i>
                        </button>
                    </div>
                    <div class="modal-content">
                        <form onsubmit="window.Mythos.createVariationFromForm(event)">
                            <div class="form-group">
                                <label for="variation-name">Experiment Name</label>
                                <input type="text" id="variation-name" placeholder="e.g., First Person Version" required>
                            </div>
                            <div class="form-group">
                                <label for="variation-description">Description</label>
                                <textarea id="variation-description" placeholder="Describe what you're experimenting with..." rows="3"></textarea>
                            </div>
                            <div class="form-group">
                                <label for="variation-type">Experiment Type</label>
                                <select id="variation-type">
                                    <option value="structure">Structure Experiment</option>
                                    <option value="perspective">Perspective Experiment</option>
                                    <option value="voice">Voice Experiment</option>
                                    <option value="general">General Experiment</option>
                                </select>
                            </div>
                            <div class="modal-actions">
                                <button type="button" class="secondary-btn" onclick="window.Mythos.hideModal()">Cancel</button>
                                <button type="submit" class="primary-btn">Create Experiment</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
    },

    ComparisonView: (variations, comparisonData) => {
        return `
            <div class="comparison-container">
                <div class="comparison-header" style="margin-bottom: 2rem;">
                    <h3 style="margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="ph ph-arrows-horizontal"></i>
                        Variation Comparison
                    </h3>
                    <div class="comparison-controls" style="margin-top: 1rem;">
                        <select id="comparison-variation-1" onchange="window.Mythos.updateComparison()">
                            ${variations.map(v => `<option value="${v.id}">${v.name}</option>`).join('')}
                        </select>
                        <span style="margin: 0 1rem;">vs</span>
                        <select id="comparison-variation-2" onchange="window.Mythos.updateComparison()">
                            ${variations.map(v => `<option value="${v.id}">${v.name}</option>`).join('')}
                        </select>
                    </div>
                </div>
                <div class="comparison-content" id="comparison-content">
                    <!-- Comparison content will be populated by JavaScript -->
                </div>
            </div>
        `;
    }
};
