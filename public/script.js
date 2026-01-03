document.addEventListener('DOMContentLoaded', () => {
    // Redirect button for adding new transaction
    const addTransactionButton = document.getElementById('addTransactionButton');
    if (addTransactionButton) {
        addTransactionButton.addEventListener('click', () => {
            // ⚡ Redirecting user to the transaction creation terminal
            window.location.href = '/add';
        });
    }

    // Removed all button inline styles and flicker effect here

    // Fetch financial summary data and render doughnut chart
    fetch('/api/income-expense-summary')
        .then(response => response.json())
        .then(data => {
            const pieChartEl = document.getElementById('incomeExpensePieChart');
            if (!pieChartEl) {
                console.warn('⚠️ Pie chart canvas not found');
                return;
            }
            const pieChartCtx = pieChartEl.getContext('2d');

            new Chart(pieChartCtx, {
                type: 'doughnut',
                data: {
                    labels: ['💸 Income', '🧾 Expenses'],
                    datasets: [{
                        data: [data.totalIncome, data.totalExpenses],
                        backgroundColor: ['#D4A017', '#D75A1A'], // Vintage colors: gold & burnt orange
                        hoverBackgroundColor: ['#E4B83A', '#E97B4A'],
                        borderWidth: 2,
                        borderColor: '#4B3B2B', // Dark brown border
                        spacing: 6,
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '85%',
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                usePointStyle: true,
                                boxWidth: 14,
                                color: '#4B3B2B', // Dark brown text
                                font: {
                                    family: "'Pacifico', cursive",
                                    size: 16,
                                    weight: 'bold',
                                }
                            }
                        },
                        tooltip: {
                            backgroundColor: '#F5F1E9', // Light parchment background
                            titleColor: '#D75A1A',
                            bodyColor: '#4B3B2B',
                            borderColor: '#D4A017',
                            borderWidth: 1,
                            callbacks: {
                                label: context => {
                                    let label = context.label || '';
                                    if (context.parsed !== null) {
                                        label += ': ₹' + context.parsed.toFixed(2);
                                    }
                                    return label;
                                }
                            }
                        },
                        title: {
                            display: true,
                            text: '💰 Dashboard: Income and Expenses',
                            color: '#D75A1A',
                            font: {
                                size: 20,
                                family: "'Pacifico', cursive",
                                weight: 'bold',
                            }
                        }
                    }
                }
            });
        })
        .catch(error => {
            console.error('⚠️ Failed to retrieve financial data stream:', error);
        });
});
