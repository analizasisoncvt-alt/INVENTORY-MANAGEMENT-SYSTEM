const addBtn = document.getElementById('addBtn');
const inventoryList = document.getElementById('inventoryList');
const viewToggle = document.getElementById('viewToggle');
const table = document.querySelector('table');

// FUNCTION PARA MAG-ADD SA TABLE
addBtn.addEventListener('click', function() {
    const itemValue = document.getElementById('itemInput').value;
    const qtyValue = document.getElementById('qtyInput').value;

    if (itemValue === "" || qtyValue === "") {
        alert("Please enter both Item and Quantity!");
        return;
    }

    // Gagawa ng bagong Row (tr)
    const row = document.createElement('tr');

    row.innerHTML = `
        <td>${itemValue}</td>
        <td class="edit-qty">${qtyValue}</td>
    `;

    inventoryList.appendChild(row);

    // Linisin ang input boxes pagkatapos mag-submit
    document.getElementById('itemInput').value = "";
    document.getElementById('qtyInput').value = "";
});

// FUNCTION PARA SA CHECKBOX (Hide/Show Table)
viewToggle.addEventListener('change', function() {
    if (this.checked) {
        table.style.display = "table";
    } else {
        table.style.display = "none";
    }
});

// FUNCTION PARA SA DOUBLE CLICK (Modify Quantity)
inventoryList.addEventListener('dblclick', function(e) {
    if (e.target.classList.contains('edit-qty')) {
        const cell = e.target;
        const originalValue = cell.innerText;

        // Palitan ang text ng input box
        cell.innerHTML = `<input type="number" value="${originalValue}" id="tempInput">`;
        const tempInput = document.getElementById('tempInput');
        tempInput.focus();

        // I-save kapag inalis ang focus (blur) o pinindot ang Enter
        tempInput.addEventListener('blur', function() {
            cell.innerText = tempInput.value;
        });

        tempInput.addEventListener('keypress', function(event) {
            if (event.key === "Enter") {
                cell.innerText = tempInput.value;
            }
        });
    }
});