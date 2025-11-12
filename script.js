window.onload = function() {
  fetch('http://localhost:3000/stations')
    .then(r => r.json())
    .then(data => {
      console.log(data);
      var tbody = document.getElementById('result');
      tbody.innerHTML = '';
      data.results.forEach(station => {
        var tr = document.createElement('tr');
        tr.innerHTML =
          '<td>' + station.id + '</td>' +
          '<td>' + station.name + '</td>' +
          '<td>' + station.latitude + '</td>' +
          '<td>' + station.longitude + '</td>' +
          '<td>' + station.elevation + '</td>';
        tbody.appendChild(tr);
      });
    });
};
