function populateSelectors() {
  const lineSelect = document.getElementById("busLine");
  lineSelect.innerHTML = '<option value="">-- Odaberi liniju --</option>';
  for (const key in busData) {
    lineSelect.innerHTML += `<option value="${key}">${busData[key].name}</option>`;
  }
  lineSelect.onchange = populateTimes;
}

function populateTimes() {
  const line = document.getElementById("busLine").value;
  const timeSelect = document.getElementById("departureTime");
  timeSelect.innerHTML = '';
  if (!line || !busData[line]) return;
  busData[line].departures.forEach(time => {
    timeSelect.innerHTML += `<option value="${time}">${time}</option>`;
  });
  timeSelect.onchange = showSchedule;
}

function showSchedule() {
  const line = document.getElementById("busLine").value;
  const time = document.getElementById("departureTime").value;
  const tableDiv = document.getElementById("scheduleTable");
  if (!line || !busData[line] || !time) {
    tableDiv.innerHTML = "<p>Molimo odaberite liniju i vreme.</p>";
    return;
  }

  const { stops } = busData[line];
  const base = parseTime(time);
  let html = `<h3>${busData[line].name} - Polazak u ${time}</h3>`;
  html += `<table><thead><tr><th>Stajalište</th><th>Vreme dolaska</th></tr></thead><tbody>`;
  stops.forEach(stop => {
    const arrival = addMinutes(base, stop.offset);
    html += `<tr><td>${stop.name}</td><td>${formatTime(arrival)}</td></tr>`;
  });
  html += `</tbody></table>`;
  tableDiv.innerHTML = html;
}

function parseTime(t) {
  const [h, m] = t.split(":").map(Number);
  return new Date(2000, 0, 1, h, m);
}

function addMinutes(date, mins) {
  return new Date(date.getTime() + mins * 60000);
}

function formatTime(date) {
  return date.toTimeString().slice(0, 5);
}

window.onload = populateSelectors;
