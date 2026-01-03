// Followers growth chart (dummy data)
const ctx = document.getElementById('followersChart').getContext('2d');
const followersChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
        datasets: [
            {
                label: 'Instagram',
                data: [12000,12150,12200,12300,12400,12450,12500],
                borderColor: '#ff0080',
                backgroundColor: 'rgba(255,0,170,0.2)',
                tension: 0.3,
                fill: true
            },
            {
                label: 'Twitter',
                data: [8000,8050,8100,8150,8200,8250,8300],
                borderColor: '#00ffff',
                backgroundColor: 'rgba(0,255,255,0.2)',
                tension: 0.3,
                fill: true
            },
            {
                label: 'YouTube',
                data: [25000,25100,25200,25300,25400,25450,25500],
                borderColor: '#ffcc00',
                backgroundColor: 'rgba(255,204,0,0.2)',
                tension: 0.3,
                fill: true
            }
        ]
    },
    options: {
        responsive:true,
        plugins: {
            legend: {
                labels: { color:'#fff' }
            }
        },
        scales: {
            y: { ticks:{ color:'#fff' } },
            x: { ticks:{ color:'#fff' } }
        }
    }
});