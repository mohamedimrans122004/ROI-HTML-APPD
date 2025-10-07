let projects = [];

document.getElementById('addBtn').addEventListener('click', addProject);

function addProject() {
    const projectName = document.getElementById('project').value.trim();
    const gain = parseFloat(document.getElementById('gain').value);
    const cost = parseFloat(document.getElementById('cost').value);

    if (!projectName || isNaN(gain) || isNaN(cost) || cost <= 0) {
        alert("Please enter valid project name, gain, and cost.");
        return;
    }

    const roi = ((gain - cost) / cost) * 100;

    projects.push({ name: projectName, gain, cost, roi });

    updateTable();
    updateChart();

    document.getElementById('project').value = '';
    document.getElementById('gain').value = '';
    document.getElementById('cost').value = '';
}

function updateTable() {
    const tbody = document.querySelector('#roiTable tbody');
    tbody.innerHTML = '';
    projects.forEach(project => {
        const row = `<tr>
            <td>${project.name}</td>
            <td>${project.gain}</td>
            <td>${project.cost}</td>
            <td>${project.roi.toFixed(2)}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

let ctx = document.getElementById('roiChart').getContext('2d');
let roiChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: [],
        datasets: [{
            label: 'ROI (%)',
            data: [],
            backgroundColor: [],
            borderColor: [],
            borderWidth: 1
        }]
    },
    options: {
        scales: {
            y: { beginAtZero: true }
        }
    }
});

function updateChart() {
    roiChart.data.labels = projects.map(p => p.name);

    const colors = [
        'rgba(255, 99, 132, 0.7)',
        'rgba(54, 162, 235, 0.7)',
        'rgba(255, 206, 86, 0.7)',
        'rgba(75, 192, 192, 0.7)',
        'rgba(153, 102, 255, 0.7)',
        'rgba(255, 159, 64, 0.7)'
    ];

    roiChart.data.datasets[0].data = projects.map(p => p.roi.toFixed(2));
    roiChart.data.datasets[0].backgroundColor = projects.map((_, i) => colors[i % colors.length]);
    roiChart.data.datasets[0].borderColor = projects.map((_, i) => colors[i % colors.length].replace('0.7', '1'));

    roiChart.update();
}
