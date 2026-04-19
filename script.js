document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('fitness-form');
    const formContainer = document.getElementById('form-container');
    const loadingContainer = document.getElementById('loading-container');
    const resultsContainer = document.getElementById('results-container');
    const loadingText = document.getElementById('loading-text');
    const progressFill = document.querySelector('.progress-fill');
    const aiResponseContent = document.getElementById('ai-response-content');
    const resetBtn = document.getElementById('reset-btn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Gather data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Start simulation
        showLoadingState();
        simulateAIGeneration(data);
    });

    resetBtn.addEventListener('click', () => {
        resultsContainer.classList.remove('active');
        setTimeout(() => {
            resultsContainer.classList.add('hidden');
            formContainer.classList.remove('hidden');
            // Small delay to allow display block to apply before opacity transition
            setTimeout(() => {
                formContainer.classList.add('active');
            }, 10);
        }, 400); // Wait for transition
    });

    function showLoadingState() {
        formContainer.classList.remove('active');
        
        setTimeout(() => {
            formContainer.classList.add('hidden');
            loadingContainer.classList.remove('hidden');
            
            setTimeout(() => {
                loadingContainer.classList.add('active');
            }, 10);
            
        }, 400);
    }

    function simulateAIGeneration(data) {
        const loadingSteps = [
            { text: "Analyzing biometric data...", progress: 25 },
            { text: "Factoring in previous injuries and pain points...", progress: 50 },
            { text: "Designing progressive overload framework...", progress: 75 },
            { text: "Finalizing your custom blueprint...", progress: 100 }
        ];

        let stepIndex = 0;

        const interval = setInterval(() => {
            if (stepIndex < loadingSteps.length) {
                loadingText.textContent = loadingSteps[stepIndex].text;
                progressFill.style.width = `${loadingSteps[stepIndex].progress}%`;
                stepIndex++;
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    generateAndShowResponse(data);
                }, 800);
            }
        }, 1200); // Change text every 1.2s
    }

    function generateAndShowResponse(data) {
        // Construct the AI response based on inputs
        
        const goalStr = data.goal.replace('_', ' ');
        const isBodyweight = data.equipment === 'bodyweight';
        const hasInjuries = data.injuries && data.injuries.trim().length > 0;
        
        let html = `
            <div class="ai-section">
                <h3>Profile Assessment</h3>
                <p>Based on your profile (${data.age}yo, ${data.weight}kg, ${data.level}), I've designed a ${data.intensity} intensity ${goalStr} program utilizing ${data.equipment.replace('_', ' ')}.</p>
            </div>
        `;

        if (hasInjuries) {
            html += `
                <div class="insight-card">
                    <strong>Medical & Injury Adaptation:</strong>
                    <p>I have analyzed your input: <em>"${data.injuries}"</em>. <br>
                    <strong>Action taken:</strong> Movements that typically trigger phantom pain or exacerbate previous injuries have been substituted. We will employ controlled eccentrics and isometric holds to safely build stability around affected joints before applying heavy dynamic loads.</p>
                </div>
            `;
        }

        html += `
            <div class="ai-section">
                <h3>Progressive Overload Strategy</h3>
                <p>We will use a linear undulating periodization model. The focus is on increasing mechanical tension over 4 weeks while managing fatigue.</p>
                
                ${generateWeekBlock(1, "Base Accumulation", "RPE 7", generateDayWorkouts(data, 1))}
                ${generateWeekBlock(2, "Volume Progression", "RPE 8", generateDayWorkouts(data, 2))}
                ${generateWeekBlock(3, "Intensity Overload", "RPE 9", generateDayWorkouts(data, 3))}
                ${generateWeekBlock(4, "Deload & Adaptation", "RPE 6", generateDayWorkouts(data, 4))}
            </div>
        `;

        aiResponseContent.innerHTML = html;

        // Transition UI
        loadingContainer.classList.remove('active');
        setTimeout(() => {
            loadingContainer.classList.add('hidden');
            resultsContainer.classList.remove('hidden');
            setTimeout(() => {
                resultsContainer.classList.add('active');
            }, 10);
        }, 400);
    }

    function generateWeekBlock(weekNum, title, rpe, workoutsHtml) {
        return `
            <div class="week-block">
                <div class="week-header">
                    <span class="week-title">Week ${weekNum}: ${title}</span>
                    <span class="week-intensity">Target: ${rpe}</span>
                </div>
                ${workoutsHtml}
            </div>
        `;
    }

    function generateDayWorkouts(data, weekNum) {
        // Simple logic to change volume/reps based on week to simulate progressive overload
        let reps = 12;
        let sets = 3;
        
        if (weekNum === 2) sets = 4; // Add volume
        if (weekNum === 3) { sets = 4; reps = 8; } // Increase intensity, lower reps
        if (weekNum === 4) { sets = 2; reps = 15; } // Deload

        const isBW = data.equipment === 'bodyweight';

        const exercisesDay1 = isBW ? 
            [
                {name: "Eccentric Push-ups (Tempo 3-1-1)", detail: `${sets} x ${reps}`},
                {name: "Bulgarian Split Squats (Supported)", detail: `${sets} x ${reps}/leg`},
                {name: "Prone Cobra Holds", detail: `${sets} x 30s`}
            ] : 
            [
                {name: "Dumbbell/Barbell Floor Press (Pain-free ROM)", detail: `${sets} x ${reps}`},
                {name: "Goblet Squats", detail: `${sets} x ${reps}`},
                {name: "Chest-Supported Rows", detail: `${sets} x ${reps}`}
            ];

        let html = `
            <div class="workout-day">
                <div class="day-title">Day 1: Full Body Control</div>
                <ul class="exercise-list">
        `;
        
        exercisesDay1.forEach(ex => {
            html += `
                <li class="exercise-item">
                    <span class="exercise-name">${ex.name}</span>
                    <span class="exercise-sets">${ex.detail}</span>
                </li>
            `;
        });

        html += `
                </ul>
            </div>
        `;

        return html;
    }
});
