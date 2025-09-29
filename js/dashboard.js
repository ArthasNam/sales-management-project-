
document.addEventListener('DOMContentLoaded', () => {
    // Set default chart text color for dark mode
    Chart.defaults.color = '#e2e8f0';

    // Register the datalabels plugin globally
    Chart.register(ChartDataLabels);

    const monthlySalesCtx = document.getElementById('monthlySalesChart').getContext('2d');
    const cumulativeSalesCtx = document.getElementById('cumulativeSalesChart').getContext('2d');
    const productSalesCtx = document.getElementById('productSalesChart').getContext('2d');
    const goalAchievementCtx = document.getElementById('goalAchievementChart').getContext('2d');

    const formatCurrency = (value) => new Intl.NumberFormat('ko-KR').format(value) + '원';

    // 1. 월별 매출 차트
    const monthlyLabels = Object.keys(salesData.monthly_totals);
    const monthlySales = monthlyLabels.map(month => salesData.monthly_totals[month].amount_vat_incl);

    new Chart(monthlySalesCtx, {
        type: 'bar',
        data: {
            labels: monthlyLabels.map(m => m.substring(5) + '월'),
            datasets: [{
                label: '월별 매출 (VAT 포함)',
                data: monthlySales,
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            plugins: {
                datalabels: {
                    anchor: 'end',
                    align: 'top',
                    formatter: (value) => new Intl.NumberFormat('ko-KR').format(value),
                    font: {
                        weight: 'bold'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: (value) => new Intl.NumberFormat('ko-KR').format(value)
                    }
                }
            }
        }
    });

    // 2. 월별 누적 매출 차트
    const cumulativeSales = [];
    let cumulativeTotal = 0;
    for (const month of monthlyLabels) {
        cumulativeTotal += salesData.monthly_totals[month].amount_vat_incl;
        cumulativeSales.push(cumulativeTotal);
    }

    new Chart(cumulativeSalesCtx, {
        type: 'line',
        data: {
            labels: monthlyLabels.map(m => m.substring(5) + '월'),
            datasets: [{
                label: '월별 누적 매출 (VAT 포함)',
                data: cumulativeSales,
                fill: false,
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1
            }]
        },
        options: {
            plugins: {
                datalabels: {
                    anchor: 'end',
                    align: 'top',
                    formatter: (value) => new Intl.NumberFormat('ko-KR').format(value),
                    backgroundColor: 'rgba(75, 192, 192, 0.7)',
                    borderRadius: 4,
                    color: 'white',
                    font: {
                        weight: 'bold'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 2700000000,
                    ticks: {
                        callback: (value) => new Intl.NumberFormat('ko-KR').format(value)
                    }
                }
            }
        }
    });

    // 3. 제품별 매출 차트
    const productSales = {};
    salesData.records.forEach(record => {
        if (productSales[record.product]) {
            productSales[record.product] += record.amount_vat_incl;
        } else {
            productSales[record.product] = record.amount_vat_incl;
        }
    });

    const productLabels = Object.keys(productSales);
    const productData = Object.values(productSales);

    new Chart(productSalesCtx, {
        type: 'doughnut',
        data: {
            labels: productLabels,
            datasets: [{
                label: '제품별 매출',
                data: productData,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(153, 102, 255, 0.7)',
                    'rgba(255, 159, 64, 0.7)'
                ]
            }]
        },
        options: {
            plugins: {
                datalabels: {
                    formatter: (value, ctx) => {
                        let sum = 0;
                        let dataArr = ctx.chart.data.datasets[0].data;
                        dataArr.map(data => {
                            sum += data;
                        });
                        let percentage = (value*100 / sum).toFixed(2)+"%";
                        return percentage;
                    },
                    color: '#fff',
                }
            }
        }
    });

    // 4. 매출 목표 달성률 차트
    const goal = 2200000000;
    const currentSales = salesData.year_total.amount_vat_incl;
    const achievementRate = (currentSales / goal) * 100;
    const remainingRate = 100 - achievementRate;

    new Chart(goalAchievementCtx, {
        type: 'doughnut',
        data: {
            labels: ['달성', '미달성'],
            datasets: [{
                data: [achievementRate, remainingRate],
                backgroundColor: ['rgba(75, 192, 192, 0.7)', 'rgba(230, 230, 230, 0.7)'],
            }]
        },
        options: {
            responsive: true,
            plugins: {
                datalabels: {
                    formatter: (value, ctx) => {
                        if (ctx.dataIndex === 0) { // Only show label for the 'achieved' part
                            return value.toFixed(2) + '%';
                        } else {
                            return '';
                        }
                    },
                    color: '#fff',
                    font: { size: 20, weight: 'bold' }
                },
                legend: {
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed !== null) {
                                label += context.parsed.toFixed(2) + '%';
                            }
                            return label;
                        }
                    }
                }
            }
        }
    });
});
