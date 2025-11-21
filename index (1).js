let chart;

// Cargar los datos iniciales del gráfico
async function init() {
  const resp = await fetch('obtener_votos.php');
  const data = await resp.json();

  createChart(data.labels, data.counts);
}

function createChart(labels, counts) {
  const ctx = document.getElementById('grafico').getContext('2d');
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Votos por combo',
        data: counts,
        backgroundColor: [
          'rgba(255, 99, 132, 0.5)',
          'rgba(54, 162, 235, 0.5)',
          'rgba(255, 206, 86, 0.5)',
          'rgba(75, 192, 192, 0.5)',
          'rgba(153, 102, 255, 0.5)',
          'rgba(255, 159, 64, 0.5)'
        ],
        borderColor: [
          'rgb(255, 99, 132)',
          'rgb(54, 162, 235)',
          'rgb(255, 206, 86)',
          'rgb(75, 192, 192)',
          'rgb(153, 102, 255)',
          'rgb(255, 159, 64)'
        ],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1 }
        }
      }
    }
  });
}

// Enviar voto al servidor
document.getElementById('formVoto').addEventListener('submit', async (e) => {
  e.preventDefault();

  const comboId = document.getElementById('comboSelect').value;
  if (!comboId) return;

  const resp = await fetch('guardar_voto.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ combo_id: parseInt(comboId, 10) })
  });

  const result = await resp.json();
  const mensaje = document.getElementById('mensaje');

  if (resp.ok && result.success) {
    mensaje.textContent = ' ¡Gracias por tu voto!';
    mensaje.style.color = 'green';

    // Recargar el gráfico
    const res2 = await fetch('obtener_votos.php');
    const data = await res2.json();
    createChart(data.labels, data.counts);
  } else {
    mensaje.textContent = ' Error al registrar el voto.';
    mensaje.style.color = 'red';
  }

  document.getElementById('formVoto').reset();
});

init();
