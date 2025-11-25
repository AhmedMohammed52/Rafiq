document.getElementById('nameForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('EngName').value;
    localStorage.setItem('userName', name);
    window.location.href = 'studentInfo.html';
});