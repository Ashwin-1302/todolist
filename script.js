const form = document.getElementById('todoForm');
const taskTableBody = document.querySelector('#taskTable tbody');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Get form values
  const task = form.task.value.trim();
  const startDate = form.startDate.value;
  const endDate = form.endDate.value;
  const status = form.status.value;

  // Validate dates (startDate <= endDate)
  if (startDate > endDate) {
    alert('Start Date cannot be after End Date.');
    return;
  }

  // Create table row
  const tr = document.createElement('tr');

  // Task cell
  const tdTask = document.createElement('td');
  tdTask.textContent = task;
  tr.appendChild(tdTask);

  // Start Date cell
  const tdStart = document.createElement('td');
  tdStart.textContent = startDate;
  tr.appendChild(tdStart);

  // End Date cell
  const tdEnd = document.createElement('td');
  tdEnd.textContent = endDate;
  tr.appendChild(tdEnd);

  // Status cell
  const tdStatus = document.createElement('td');
  tdStatus.textContent = status.replace('-', ' ');
  tdStatus.classList.add('status');
  if (status === 'in-progress') tdStatus.classList.add('in-progress');
  else if (status === 'completed') tdStatus.classList.add('completed');
  else if (status === 'ignored') tdStatus.classList.add('ignored');
  tr.appendChild(tdStatus);

  // Delete button cell
  const tdDelete = document.createElement('td');
  const delBtn = document.createElement('button');
  delBtn.textContent = '✕';
  delBtn.classList.add('delete-btn');
  delBtn.title = 'Delete Task';
  delBtn.addEventListener('click', () => {
    tr.remove();
  });
  tdDelete.appendChild(delBtn);
  tr.appendChild(tdDelete);

  // Add row to table
  taskTableBody.appendChild(tr);

  // Reset form
  form.reset();
  form.status.value = 'in-progress';
});
