// profile.js — handles profile view/update
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const me = await fetchCurrentUser();
    if (!me) {
      alert('You must be logged in to view this page.');
      location.href = 'login.html';
      return;
    }

    // Show/hide admin panel link
    const adminLink = document.getElementById('adminPanelLink');
    if (me.role !== 'Admin' && adminLink) {
      adminLink.style.display = 'none';
    }

    // Fill form with current user data
    const f = document.getElementById('profileForm');
    f.firstName.value = me.first_name || '';
    f.lastName.value  = me.last_name || '';
    f.email.value     = me.email || '';
    f.role.value      = me.role;
    f.status.value    = me.status;

    // Handle form submission
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const payload = {
        first_name: f.firstName.value.trim(),
        last_name:  f.lastName.value.trim(),
        email:      f.email.value.trim(),
      };
      const pass = f.password.value.trim();
      if (pass) payload.password = pass;

      try {
        // Update self using current user ID
        await Users.update(me.id, payload);
        alert('Profile updated successfully!');
        f.password.value = '';
      } catch (err) {
        alert('Update failed: ' + err.message);
      }
    });
  } catch (err) {
    alert('Error: ' + err.message);
  }
});
