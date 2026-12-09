async function readData(name) {
  const response = await fetch('data/' + name + '.json');
  if (!response.ok) throw new Error('Не удалось открыть файл данных.');
  return response.json();
}
