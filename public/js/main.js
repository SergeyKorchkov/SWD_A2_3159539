const serialPattern = /^[A-Za-z0-9_-]{3,40}$/;
const namePattern = /^[A-Za-z]+(?:[ '\-][A-Za-z]+)*$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const phonePattern = /^\+?[0-9]{7,15}$/;
const eircodePattern = /^[A-Za-z][0-9]{2}\s?[A-Za-z0-9]{4}$/i;
const applianceTypePattern = /^[A-Za-z0-9&'\- ]{2,50}$/;
const textCodePattern = /^[A-Za-z0-9./'\- ]{1,50}$/;

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showMessage(container, type, message, includeHomeLink = true) {
  if (!container) {
    return;
  }

  container.innerHTML = `
    <div class="alert alert-${type} shadow-sm" role="alert">
      <div class="d-flex flex-column gap-2">
        <div>${escapeHtml(message)}</div>
        ${includeHomeLink ? '<div><a class="btn btn-sm btn-light" href="/">Back to home</a></div>' : ''}
      </div>
    </div>
  `;
}

function showResultMarkup(container, markup) {
  if (!container) {
    return;
  }

  container.innerHTML = markup;
}

function getValue(id) {
  const element = document.getElementById(id);
  return element ? element.value.trim() : '';
}

function getNumberValue(id) {
  const element = document.getElementById(id);
  return element ? Number(element.value) : NaN;
}

function validateCommonFields(prefix) {
  const firstName = getValue(`${prefix}FirstName`);
  const lastName = getValue(`${prefix}LastName`);
  const address = getValue(`${prefix}Address`);
  const mobile = getValue(`${prefix}Mobile`);
  const email = getValue(`${prefix}Email`);
  const eircode = getValue(`${prefix}Eircode`);

  if (!namePattern.test(firstName)) {
    return 'First name must contain only letters, spaces, apostrophes, or hyphens.';
  }

  if (!namePattern.test(lastName)) {
    return 'Last name must contain only letters, spaces, apostrophes, or hyphens.';
  }

  if (address.length < 5) {
    return 'Address must be at least 5 characters long.';
  }

  if (!phonePattern.test(mobile)) {
    return 'Mobile number must contain 7 to 15 digits with an optional leading +.';
  }

  if (!emailPattern.test(email)) {
    return 'Please enter a valid email address.';
  }

  if (!eircodePattern.test(eircode)) {
    return 'Please enter a valid Eircode.';
  }

  return '';
}

function validateApplianceFields(prefix) {
  const applianceType = getValue(`${prefix}ApplianceType`);
  const brand = getValue(`${prefix}Brand`);
  const modelNumber = getValue(`${prefix}ModelNumber`);
  const serialNumber = getValue(`${prefix}SerialNumber`);
  const purchaseDate = getValue(`${prefix}PurchaseDate`);
  const warrantyExpirationDate = getValue(`${prefix}WarrantyExpirationDate`);
  const cost = getNumberValue(`${prefix}Cost`);

  if (!applianceTypePattern.test(applianceType)) {
    return 'Please select a valid appliance type.';
  }

  if (!textCodePattern.test(brand)) {
    return 'Brand must contain valid characters only.';
  }

  if (!textCodePattern.test(modelNumber)) {
    return 'Model number must contain valid characters only.';
  }

  if (!serialPattern.test(serialNumber)) {
    return 'Serial number must be 3 to 40 characters using letters, numbers, underscores, or hyphens.';
  }

  if (!purchaseDate) {
    return 'Purchase date is required.';
  }

  if (!warrantyExpirationDate) {
    return 'Warranty expiration date is required.';
  }

  if (!Number.isFinite(cost) || cost < 0) {
    return 'Cost must be a non-negative number.';
  }

  return '';
}

function buildUserPayload(prefix) {
  return {
    FirstName: getValue(`${prefix}FirstName`),
    LastName: getValue(`${prefix}LastName`),
    Address: getValue(`${prefix}Address`),
    Mobile: getValue(`${prefix}Mobile`),
    Email: getValue(`${prefix}Email`),
    Eircode: getValue(`${prefix}Eircode`)
  };
}

function buildAppliancePayload(prefix) {
  return {
    ApplianceType: getValue(`${prefix}ApplianceType`),
    Brand: getValue(`${prefix}Brand`),
    ModelNumber: getValue(`${prefix}ModelNumber`),
    SerialNumber: getValue(`${prefix}SerialNumber`),
    PurchaseDate: getValue(`${prefix}PurchaseDate`),
    WarrantyExpirationDate: getValue(`${prefix}WarrantyExpirationDate`),
    Cost: getNumberValue(`${prefix}Cost`)
  };
}

function renderApplianceDetails(data) {
  return `
    <div class="card-soft p-3 p-md-4 mt-4 fade-up">
      <h5 class="mb-3">Matched Appliance</h5>
      <div class="table-responsive">
        <table class="table table-bordered align-middle mb-0">
          <tbody>
            <tr><th>Appliance ID</th><td>${escapeHtml(data.ApplianceID)}</td></tr>
            <tr><th>User ID</th><td>${escapeHtml(data.UserID)}</td></tr>
            <tr><th>User</th><td>${escapeHtml(`${data.FirstName} ${data.LastName}`)}</td></tr>
            <tr><th>Address</th><td>${escapeHtml(data.Address)}</td></tr>
            <tr><th>Mobile</th><td>${escapeHtml(data.Mobile)}</td></tr>
            <tr><th>Email</th><td>${escapeHtml(data.Email)}</td></tr>
            <tr><th>Eircode</th><td>${escapeHtml(data.Eircode)}</td></tr>
            <tr><th>Appliance Type</th><td>${escapeHtml(data.ApplianceType)}</td></tr>
            <tr><th>Brand</th><td>${escapeHtml(data.Brand)}</td></tr>
            <tr><th>Model Number</th><td>${escapeHtml(data.ModelNumber)}</td></tr>
            <tr><th>Serial Number</th><td>${escapeHtml(data.SerialNumber)}</td></tr>
            <tr><th>Purchase Date</th><td>${escapeHtml(String(data.PurchaseDate).slice(0, 10))}</td></tr>
            <tr><th>Warranty Expiration</th><td>${escapeHtml(String(data.WarrantyExpirationDate).slice(0, 10))}</td></tr>
            <tr><th>Cost</th><td>€${escapeHtml(Number(data.Cost).toFixed(2))}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  const addForm = document.getElementById('addForm');
  if (addForm) {
    addForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const userError = validateCommonFields('add');
      if (userError) {
        showMessage(document.getElementById('addMessage'), 'danger', userError, false);
        return;
      }

      const applianceError = validateApplianceFields('add');
      if (applianceError) {
        showMessage(document.getElementById('addMessage'), 'danger', applianceError, false);
        return;
      }

      const payload = {
        ...buildUserPayload('add'),
        ...buildAppliancePayload('add')
      };

      try {
        const response = await fetch('/add-appliance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await response.json();
        showMessage(document.getElementById('addMessage'), response.ok ? 'success' : 'danger', data.message || 'Request completed.');
      } catch (error) {
        showMessage(document.getElementById('addMessage'), 'danger', error.message || 'Failed to add appliance.', false);
      }
    });
  }

  const searchForm = document.getElementById('searchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const serialNumber = getValue('searchSerialNumber');
      if (!serialPattern.test(serialNumber)) {
        showMessage(document.getElementById('searchMessage'), 'danger', 'Please enter a valid serial number.', false);
        showResultMarkup(document.getElementById('searchResult'), '');
        return;
      }

      try {
        const response = await fetch(`/search-appliance?serialNumber=${encodeURIComponent(serialNumber)}`);
        const data = await response.json();

        if (!response.ok) {
          showMessage(document.getElementById('searchMessage'), 'warning', data.message || 'No matching appliance found.', false);
          showResultMarkup(document.getElementById('searchResult'), '');
          return;
        }

        showMessage(document.getElementById('searchMessage'), 'success', data.message || 'Appliance found.', false);
        showResultMarkup(document.getElementById('searchResult'), renderApplianceDetails(data.data));
      } catch (error) {
        showMessage(document.getElementById('searchMessage'), 'danger', error.message || 'Search failed.', false);
      }
    });
  }

  const updateForm = document.getElementById('updateForm');
  if (updateForm) {
    updateForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const currentSerialNumber = getValue('updateCurrentSerialNumber');
      if (!serialPattern.test(currentSerialNumber)) {
        showMessage(document.getElementById('updateMessage'), 'danger', 'Please enter the current serial number.', false);
        return;
      }

      const userError = validateCommonFields('update');
      if (userError) {
        showMessage(document.getElementById('updateMessage'), 'danger', userError, false);
        return;
      }

      const applianceError = validateApplianceFields('update');
      if (applianceError) {
        showMessage(document.getElementById('updateMessage'), 'danger', applianceError, false);
        return;
      }

      const newSerialNumber = getValue('updateSerialNumber');
      const confirmSerialNumber = getValue('updateSerialNumberConfirm');

      if (newSerialNumber !== confirmSerialNumber) {
        showMessage(document.getElementById('updateMessage'), 'danger', 'The new serial number and confirmation must match.', false);
        return;
      }

      const payload = {
        currentSerialNumber,
        ...buildUserPayload('update'),
        ...buildAppliancePayload('update')
      };

      try {
        const response = await fetch('/update-appliance', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await response.json();
        showMessage(document.getElementById('updateMessage'), response.ok ? 'success' : 'danger', data.message || 'Update completed.');
      } catch (error) {
        showMessage(document.getElementById('updateMessage'), 'danger', error.message || 'Failed to update appliance.', false);
      }
    });
  }

  const deleteForm = document.getElementById('deleteForm');
  if (deleteForm) {
    deleteForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const serialNumber = getValue('deleteSerialNumber');
      if (!serialPattern.test(serialNumber)) {
        showMessage(document.getElementById('deleteMessage'), 'danger', 'Please enter a valid serial number.', false);
        return;
      }

      const confirmed = window.confirm('Are you sure you want to delete this appliance?');
      if (!confirmed) {
        showMessage(document.getElementById('deleteMessage'), 'secondary', 'Deletion cancelled.', false);
        return;
      }

      try {
        const response = await fetch('/delete-appliance', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ serialNumber })
        });
        const data = await response.json();
        showMessage(document.getElementById('deleteMessage'), response.ok ? 'success' : 'danger', data.message || 'Delete completed.');
      } catch (error) {
        showMessage(document.getElementById('deleteMessage'), 'danger', error.message || 'Failed to delete appliance.', false);
      }
    });
  }
});