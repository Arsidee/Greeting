document.getElementById('greet-btn').addEventListener('click', function() {
  var name = document.getElementById('name-input').value;

  if (name !== '') {
    document.getElementById('output').textContent = 'Greetings ' + name + ', how are you today?';
  }
});
