fetch("data.csv")
  .then(response => response.text())
  .then(data => {
    const rows = data.split("\n").slice(1);
    const tableBody = document.querySelector("#dataTable tbody");

    let temps = [];
    let statusCount = { Running: 0, Idle: 0, Error: 0 };

    rows.forEach(row => {
      if (!row) return;
      const [factory, machine, temp, status] = row.split(",");

      temps.push(Number(temp));
      statusCount[status]++;

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${factory}</td>
        <td>${machine}</td>
        <td>${temp}°C</td>
        <td>${status}</td>
      `;
      tableBody.appendChild(tr);
    });

    document.getElementById("totalMachines").innerText = rows.length;
    document.getElementById("avgTemp").innerText =
      (temps.reduce((a,b)=>a+b,0)/temps.length).toFixed(1) + "°C";
    document.getElementById("errorRate").innerText =
      ((statusCount.Error / rows.length) * 100).toFixed(1) + "%";

    new Chart(document.getElementById("statusChart"), {
      type: "pie",
      data: {
        labels: Object.keys(statusCount),
        datasets: [{
          data: Object.values(statusCount)
        }]
      }
    });

    new Chart(document.getElementById("tempChart"), {
      type: "bar",
      data: {
        labels: rows.map((_,i)=>`M${i+1}`),
        datasets: [{
          label: "Temperature (°C)",
          data: temps
        }]
      }
    });
  });
