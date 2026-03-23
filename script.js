// ════════════════════════════════
//  Employee Registration Form
//  script.js
// ════════════════════════════════

// Keep track of how many employees have been registered
let employeeCount = 0;

// ── FORM SUBMIT ──
document.getElementById('registrationForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // 1. Collect all values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName  = document.getElementById('lastName').value.trim();
    const dob       = document.getElementById('dob').value;
    const email     = document.getElementById('email').value.trim();
    const phone     = document.getElementById('phone').value.trim();
    const street    = document.getElementById('street').value.trim();
    const street2   = document.getElementById('street2').value.trim();
    const city      = document.getElementById('city').value.trim();
    const state     = document.getElementById('state').value.trim();
    const zip       = document.getElementById('zip').value.trim();

    // 2. Build a readable address string
    let addressParts = [street];
    if (street2) addressParts.push(street2);
    let cityLine = [city, state, zip].filter(Boolean).join(', ');
    if (cityLine) addressParts.push(cityLine);
    const fullAddress = addressParts.filter(Boolean).join('<br>') || '—';

    // 3. Format the date nicely (YYYY-MM-DD → Month DD, YYYY)
    let formattedDOB = dob;
    if (dob) {
        const d = new Date(dob + 'T00:00:00'); // avoid timezone shift
        formattedDOB = d.toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
    }

    // 4. Add a row to the table
    employeeCount++;
    addTableRow(employeeCount, firstName, lastName, formattedDOB, email, phone, fullAddress);

    // 5. Show the table section if hidden
    document.getElementById('tableSection').style.display = 'block';

    // 6. Update the count badge
    document.getElementById('employeeCount').textContent = employeeCount;

    // 7. Show a success toast
    showToast(`${firstName} ${lastName} registered successfully!`);

    // 8. Reset the form
    this.reset();

    // 9. Scroll down to the table
    document.getElementById('tableSection').scrollIntoView({ behavior: 'smooth' });
});


// ── ADD A ROW TO THE TABLE ──
function addTableRow(num, firstName, lastName, dob, email, phone, address) {
    const tbody = document.getElementById('employeeTableBody');

    // Remove "no employees" empty row if present
    const emptyRow = tbody.querySelector('.empty-row');
    if (emptyRow) emptyRow.remove();

    const tr = document.createElement('tr');
    tr.setAttribute('data-id', num);

    tr.innerHTML = `
        <td><span class="row-num">${num}</span></td>
        <td class="td-name">${firstName} ${lastName}</td>
        <td>${dob}</td>
        <td>${email}</td>
        <td>${phone}</td>
        <td class="td-address">${address}</td>
        <td>
            <button class="delete-btn" onclick="deleteRow(this, ${num})">Remove</button>
        </td>
    `;

    tbody.appendChild(tr);
}


// ── DELETE A SINGLE ROW ──
function deleteRow(btn, id) {
    const row = btn.closest('tr');
    row.remove();

    // Update visible count (count remaining rows)
    const remaining = document.querySelectorAll('#employeeTableBody tr:not(.empty-row)').length;
    document.getElementById('employeeCount').textContent = remaining;

    // If no rows left, show empty state and hide table
    if (remaining === 0) {
        document.getElementById('tableSection').style.display = 'none';
        employeeCount = 0;
    }
}


// ── CLEAR ALL ROWS ──
document.getElementById('clearBtn').addEventListener('click', function () {
    if (!confirm('Are you sure you want to clear all registered employees?')) return;

    document.getElementById('employeeTableBody').innerHTML = '';
    document.getElementById('tableSection').style.display = 'none';
    document.getElementById('employeeCount').textContent = '0';
    employeeCount = 0;
});


// ── TOAST NOTIFICATION ──
function showToast(message) {
    // Create toast if it doesn't exist
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('show');

    // Auto-hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}