window.onload = function () {
  fetch("http://localhost:3000/stations")
    .then((r) => r.json())
    .then((data) => {
      console.log(data);
      var tbody = document.getElementById("result");
      tbody.innerHTML = "";
      data.results.forEach((station) => {
        var tr = document.createElement("tr");
        tr.innerHTML =
          "<td>" +
          station.id +
          "</td>" +
          "<td>" +
          station.name +
          "</td>" +
          "<td>" +
          station.latitude +
          "</td>" +
          "<td>" +
          station.longitude +
          "</td>";
        tbody.appendChild(tr);
      });
    });

  fetch("http://localhost:3000/locations")
    .then((r) => r.json())
    .then((data) => {
      console.log(data);
      var tbody = document.getElementById("result2");
      tbody.innerHTML = "";
      data.results.forEach((location) => {
        var tr = document.createElement("tr");
        tr.innerHTML =
          "<td>" +
          location.mindate +
          "</td>" +
          "<td>" +
          location.maxdate +
          "</td>" +
          "<td>" +
          location.name +
          "</td>";
        tbody.appendChild(tr);
      });
    });

  const startInput = document.getElementById("startDate");
  const endInput = document.getElementById("endDate");
  const tbody = document.getElementById("result3");

  function fetchData() {
    const startDate = startInput.value;
    const endDate = endInput.value;

    if (!startDate || !endDate) return;

    fetch(
      `http://localhost:3000/data?startDate=${startDate}&endDate=${endDate}`
    )
      .then((r) => r.json())
      .then((data) => {
        tbody.innerHTML = "";
        if (!data.results) return;
        data.results.forEach((entry) => {
          const tr = document.createElement("tr");
          tr.innerHTML =
            `<td>${entry.date}</td>` +
            `<td>${entry.station}</td>` +
            `<td>${entry.datatype}</td>` +
            `<td>${entry.value}</td>`;
          tbody.appendChild(tr);
        });
      });
  }

  startInput.addEventListener("input", fetchData);
  endInput.addEventListener("input", fetchData);
};
