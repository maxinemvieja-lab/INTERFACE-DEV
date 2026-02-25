const ctx = document.getElementById('gender');

new Chart(ctx, {
    type: 'pie',
    data: {
        labels: ['Women', 'Men', 'No Data'],
        datasets: [{
            label: 'Gender Distribution',
            data: [49, 33, 18],
            backgroundColor: [
                'rgba(164, 0, 0, 1)',
                'rgba(7, 0, 143, 1)',
                'rgba(121, 121, 121, 0.48)'
            ],
            borderColor: '#00000010',
            borderWidth: 2,
            hoverOffset: 4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
            padding: 10
        },
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: 'white'
                },
            }
        }
    },
});


const statusCtx = document.getElementById('statusChart');
if (statusCtx) {
    new Chart(statusCtx, {
        type: 'bar',
        data: {
            labels: ['Permanent', 'Documented/Temporary', 'Irregular/Undocumented'],
            datasets: [
                {
                    label: 'Permanent',
                    data: [54.41, null, null],
                    backgroundColor: '#cfab0bff',
                    barThickness: 40,
                    borderRadius: 4,
                },
                {
                    label: 'Temporary',
                    data: [null, 34.59, null],
                    backgroundColor: '#0b057fff',
                    barThickness: 40,
                    borderRadius: 4,
                },
                {
                    label: 'Undocumented',
                    data: [null, null, 11.01],
                    backgroundColor: '#c40505ff',
                    barThickness: 40,
                    borderRadius: 4,
                }
            ]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: '#e0e0e0',
                        font: { family: 'Poppins', size: 13 },
                    }
                },
                tooltip: {
                    callbacks: {
                        label: ctx => ` ${ctx.parsed.x}%`
                    }
                },
                datalabels: false
            },
            scales: {
                x: {
                    stacked: false,
                    max: 60,
                    ticks: { color: '#ccc', callback: v => v },
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    title: { display: true, text: 'Percentage', color: '#aaa' }
                },
                y: {
                    stacked: true,
                    ticks: { color: '#e0e0e0', font: { family: 'Poppins', size: 13 } },
                    grid: { display: false },
                    title: { display: true, text: 'Status', color: '#aaa' }
                }
            }
        },
        plugins: [{
            afterDraw(chart) {
                const { ctx } = chart;
                chart.data.datasets.forEach((dataset, datasetIndex) => {
                    const meta = chart.getDatasetMeta(datasetIndex);
                    meta.data.forEach((bar, index) => {
                        const value = dataset.data[index];
                        if (value == null) return;
                        ctx.save();
                        ctx.font = 'bold 13px Poppins';
                        ctx.fillStyle = '#ffffff';
                        ctx.textBaseline = 'middle';
                        ctx.fillText(`${value}`, bar.x + 6, bar.y);
                        ctx.restore();
                    });
                });
            }
        }]
    });
}

const ageCtx = document.getElementById('age');
if (ageCtx) {
    new Chart(ageCtx, {
        type: 'polarArea',
        data: {
            labels: [
                '14 - Below', '15 - 19', '20 - 24', '25 - 29', '30 - 34',
                '35 - 39', '40 - 44', '45 - 49', '50 - 54', '55 - 59',
                '60 - 64', '65 - 69', '70 - Above'
            ],
            datasets: [{
                label: 'Number of Immigrants by Age',
                data: [572193, 283274, 278364, 312519, 303003, 225443, 154754, 113484, 100698, 104449, 101390, 77643, 73502],
                backgroundColor: [
                    'rgba(195, 0, 42, 0.77)',
                    'rgba(238, 120, 1, 0.7)',
                    'rgba(255, 205, 86, 0.7)',
                    'rgba(0, 175, 175, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(153, 102, 255, 0.7)',
                    'rgba(201, 203, 207, 0.7)',
                    'rgba(255, 99, 132, 0.9)',
                    'rgba(255, 159, 64, 0.9)',
                    'rgba(255, 205, 86, 0.9)',
                    'rgba(75, 192, 192, 0.9)',
                    'rgba(54, 162, 235, 0.9)',
                    'rgba(153, 102, 255, 0.9)'
                ]
            }]
        },
        options: {
            responsive: true,
            scales: {
                r: {
                    pointLabels: {
                        display: true,
                        centerPointLabels: true,
                        font: {
                            family: 'Poppins',
                            size: 12
                        }
                    },
                    ticks: {
                        display: false
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        color: '#ffffffff',
                        font: { family: 'Poppins', size: 12 }
                    }
                }
            }
        }
    });
}
