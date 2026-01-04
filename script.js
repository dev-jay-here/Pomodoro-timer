document.addEventListener('DOMContentLoaded', function() {
    const workDurationInput = document.getElementById('work-duration');
    const breakDurationInput = document.getElementById('break-duration');
    const longBreakDurationInput = document.getElementById('long-break-duration');
    const intervalsInput = document.getElementById('intervals');
    const timeDisplay = document.getElementById('time');
    const sessionTypeDisplay = document.getElementById('session-type');
    const startPauseButton = document.getElementById('start-pause');
    const resetButton = document.getElementById('reset');

    let workDuration = parseInt(workDurationInput.value);
    let breakDuration = parseInt(breakDurationInput.value);
    let longBreakDuration = parseInt(longBreakDurationInput.value);
    let intervals = parseInt(intervalsInput.value);

    let timeLeft;
    let sessionType = 'Work';
    let intervalCount = 0;
    let timerInterval;
    let isRunning = false;

    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timeDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        sessionTypeDisplay.textContent = sessionType;
    }

    function startTimer() {
        isRunning = true;
        startPauseButton.textContent = 'Pause';

        timerInterval = setInterval(() => {
            timeLeft--;
            updateDisplay();

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                switchSession();
            }
        }, 1000);
    }

    function pauseTimer() {
        isRunning = false;
        startPauseButton.textContent = 'Start';
        clearInterval(timerInterval);
    }

    function resetTimer() {
        pauseTimer();
        sessionType = 'Work';
        intervalCount = 0;
        workDuration = parseInt(workDurationInput.value);
        breakDuration = parseInt(breakDurationInput.value);
        longBreakDuration = parseInt(longBreakDurationInput.value);
        intervals = parseInt(intervalsInput.value);
        timeLeft = workDuration * 60;
        updateDisplay();
    }

    function switchSession() {
        if (sessionType === 'Work') {
            intervalCount++;
            if (intervalCount % intervals === 0) {
                sessionType = 'Long Break';
                timeLeft = longBreakDuration * 60;
            } else {
                sessionType = 'Break';
                timeLeft = breakDuration * 60;
            }
        } else {
            sessionType = 'Work';
            timeLeft = workDuration * 60;
        }
        updateDisplay();
        startTimer();
    }

    startPauseButton.addEventListener('click', () => {
        if (isRunning) {
            pauseTimer();
        } else {
            if (!timerInterval) { // If timer is not running, initialize timeLeft
                workDuration = parseInt(workDurationInput.value);
                breakDuration = parseInt(breakDurationInput.value);
                longBreakDuration = parseInt(longBreakDurationInput.value);
                intervals = parseInt(intervalsInput.value);
                timeLeft = workDuration * 60;
                updateDisplay();
            }
            startTimer();
        }
    });

    resetButton.addEventListener('click', resetTimer);

    // Initialize
    resetTimer();
});
