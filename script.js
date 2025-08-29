        let currentStep = 0;
        let isCooking = false;
        let timer = null;
        let totalTime = 45 * 60; // 45 minutes in seconds
        let timeLeft = totalTime;
        const totalSteps = 6;

        function toggleSection(sectionId) {
            const section = document.getElementById(sectionId);
            const button = section.previousElementSibling.querySelector('.toggle-btn');
            
            if (section.classList.contains('visible')) {
                section.classList.remove('visible');
                button.textContent = sectionId === 'ingredients' ? 'Show Ingredients' : 'Show Steps';
            } else {
                section.classList.add('visible');
                button.textContent = sectionId === 'ingredients' ? 'Hide Ingredients' : 'Hide Steps';
            }
        }

        function startCooking() {
            isCooking = true;
            currentStep = 1;
            
            // Show both sections
            document.getElementById('ingredients').classList.add('visible');
            document.getElementById('steps').classList.add('visible');
            
            // Update button texts
            document.querySelector('#ingredients').previousElementSibling.querySelector('.toggle-btn').textContent = 'Hide Ingredients';
            document.querySelector('#steps').previousElementSibling.querySelector('.toggle-btn').textContent = 'Hide Steps';
            
            // Show controls
            document.getElementById('nextBtn').classList.add('visible');
            document.getElementById('resetBtn').classList.add('visible');
            
            // Hide start button
            document.querySelector('.start-cooking-btn').style.display = 'none';
            
            // Show timer
            document.getElementById('timer').classList.add('active');
            
            // Start timer
            startTimer();
            
            // Highlight first step
            highlightStep();
            updateProgress();
        }

        function nextStep() {
            if (currentStep < totalSteps) {
                currentStep++;
                highlightStep();
                updateProgress();
                
                if (currentStep > 1) {
                    document.getElementById('prevBtn').classList.add('visible');
                }
                
                if (currentStep === totalSteps) {
                    document.getElementById('nextBtn').textContent = 'Finished!';
                    document.getElementById('nextBtn').style.background = 'linear-gradient(45deg, #28a745, #20c997)';
                }
            }
        }

        function prevStep() {
            if (currentStep > 1) {
                currentStep--;
                highlightStep();
                updateProgress();
                
                if (currentStep === 1) {
                    document.getElementById('prevBtn').classList.remove('visible');
                }
                
                if (currentStep < totalSteps) {
                    document.getElementById('nextBtn').textContent = 'Next Step';
                    document.getElementById('nextBtn').style.background = '';
                }
            }
        }

        function resetCooking() {
            isCooking = false;
            currentStep = 0;
            timeLeft = totalTime;
            
            // Hide controls
            document.getElementById('nextBtn').classList.remove('visible');
            document.getElementById('prevBtn').classList.remove('visible');
            document.getElementById('resetBtn').classList.remove('visible');
            
            // Show start button
            document.querySelector('.start-cooking-btn').style.display = 'block';
            
            // Hide timer
            document.getElementById('timer').classList.remove('active');
            
            // Reset timer
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
            
            // Remove step highlighting
            const steps = document.querySelectorAll('.step-item');
            steps.forEach(step => step.classList.remove('active'));
            
            // Reset progress
            updateProgress();
            
            // Reset next button
            document.getElementById('nextBtn').textContent = 'Next Step';
            document.getElementById('nextBtn').style.background = '';
        }

        function highlightStep() {
            const steps = document.querySelectorAll('.step-item');
            steps.forEach((step, index) => {
                if (index + 1 === currentStep) {
                    step.classList.add('active');
                    step.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                    step.classList.remove('active');
                }
            });
        }

        function updateProgress() {
            const progress = (currentStep / totalSteps) * 100;
            document.getElementById('progressBar').style.width = progress + '%';
        }

        function startTimer() {
            if (timer) clearInterval(timer);
            
            timer = setInterval(() => {
                timeLeft--;
                
                if (timeLeft <= 0) {
                    clearInterval(timer);
                    timeLeft = 0;
                    alert('🎉 Cooking time is up! Your chocolate cake should be ready!');
                }
                
                updateTimerDisplay();
            }, 1000);
        }

        function updateTimerDisplay() {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            document.getElementById('timerDisplay').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            updateProgress();
            updateTimerDisplay();
        });
