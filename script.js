let states = []; 
let currentStep = 0;
let isPlaying = false;
let playInterval;

const complexityMap = {
    bubble: { name: "Bubble Sort", best: "O(n)", avg: "O(n²)", worst: "O(n²)" },
    selection: { name: "Selection Sort", best: "O(n²)", avg: "O(n²)", worst: "O(n²)" },
    insertion: { name: "Insertion Sort", best: "O(n)", avg: "O(n²)", worst: "O(n²)" }
};

function render(arr) {
    const container = document.getElementById('container');
    container.innerHTML = '';
    
    arr.forEach(val => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${val * 3}px`;

        // Create the number label
        const label = document.createElement('span');
        label.className = 'bar-label';
        label.innerText = val;

        bar.appendChild(label);
        container.appendChild(bar);
    });
    
    document.getElementById('stepDisplay').innerText = `Step: ${currentStep} / ${states.length - 1}`;
}

function initSort() {
    if (isPlaying) togglePlay();
    
    const algo = document.getElementById('algo').value;
    const info = complexityMap[algo];
    
    document.getElementById('display-name').innerText = info.name;
    document.getElementById('t-best').innerText = info.best;
    document.getElementById('t-avg').innerText = info.avg;
    document.getElementById('t-worst').innerText = info.worst;

    // 15 bars is a good number to see the numbers clearly
    let temp = Array.from({ length: 15 }, () => Math.floor(Math.random() * 90) + 10);
    states = [[...temp]]; 

    if (algo === 'bubble') {
        for (let i = 0; i < temp.length; i++) {
            for (let j = 0; j < temp.length - i - 1; j++) {
                if (temp[j] > temp[j + 1]) {
                    [temp[j], temp[j + 1]] = [temp[j + 1], temp[j]];
                    states.push([...temp]);
                }
            }
        }
    } else if (algo === 'selection') {
        for (let i = 0; i < temp.length; i++) {
            let min = i;
            for (let j = i + 1; j < temp.length; j++) {
                if (temp[j] < temp[min]) min = j;
            }
            [temp[i], temp[min]] = [temp[min], temp[i]];
            states.push([...temp]);
        }
    } else if (algo === 'insertion') {
        for (let i = 1; i < temp.length; i++) {
            let key = temp[i];
            let j = i - 1;
            while (j >= 0 && temp[j] > key) {
                temp[j + 1] = temp[j];
                j--;
                states.push([...temp]);
            }
            temp[j + 1] = key;
            states.push([...temp]);
        }
    }

    currentStep = 0;
    render(states[0]);
    document.getElementById('nextBtn').disabled = false;
    document.getElementById('prevBtn').disabled = true;
    document.getElementById('playBtn').disabled = false;
}

function changeStep(direction) {
    currentStep += direction;
    if (currentStep < 0) currentStep = 0;
    if (currentStep >= states.length) currentStep = states.length - 1;

    render(states[currentStep]);
    document.getElementById('prevBtn').disabled = (currentStep === 0);
    document.getElementById('nextBtn').disabled = (currentStep === states.length - 1);
}

function togglePlay() {
    const btn = document.getElementById('playBtn');
    if (isPlaying) {
        clearInterval(playInterval);
        btn.innerText = "Auto Play";
    } else {
        btn.innerText = "Pause";
        playInterval = setInterval(() => {
            if (currentStep < states.length - 1) {
                changeStep(1);
            } else {
                togglePlay();
            }
        }, document.getElementById('speed').value);
    }
    isPlaying = !isPlaying;
}

initSort();