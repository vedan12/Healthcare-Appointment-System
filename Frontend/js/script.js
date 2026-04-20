// Patient Form Submission
document.getElementById('patientForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  try {
    const response = await fetch('http://localhost:5001/api/patients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: document.getElementById('name').value,
        mobile: document.getElementById('mobile').value,
        age: document.getElementById('age').value,
        blood_group: document.getElementById('blood_group').value,
        weight: document.getElementById('weight').value,
        gender: document.getElementById('gender').value,
        address: document.getElementById('address').value
      })
    });
    
    const result = await response.json();
    alert(`Patient registered! ID: ${result.patientId}`);
  } catch (err) {
    console.error('Error:', err);
    alert('Registration failed. Check console for details.');
  }
});