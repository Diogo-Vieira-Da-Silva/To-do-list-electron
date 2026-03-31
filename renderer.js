 const inputTarefa = document.getElementById('inputTarefa');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaTarefas = document.getElementById('listaTarefas');

let tarefas = [];

function renderizarTarefas() {
  listaTarefas.innerHTML = '';

  tarefas.forEach((tarefa, indice) => {
    const li = document.createElement('li');
    li.className = tarefa.concluida ? 'concluida' : '';

    const span = document.createElement('span');
    span.textContent = tarefa.texto;

    const status = document.createElement('span');
    status.className = 'status';
    status.textContent = tarefa.concluida ? 'Concluída' : 'Pendente';

    const btnConcluir = document.createElement('button');
    btnConcluir.textContent = 'Concluir';
    btnConcluir.className = 'btn-concluir';
    btnConcluir.addEventListener('click', async () => {
      tarefas[indice].concluida = !tarefas[indice].concluida;
      await window.electronAPI.salvarTarefas(tarefas);
      renderizarTarefas();
    });

    const btnRemover = document.createElement('button');
    btnRemover.textContent = 'Remover';
    btnRemover.className = 'btn-remover';
    btnRemover.addEventListener('click', async () => {
      tarefas.splice(indice, 1);
      await window.electronAPI.salvarTarefas(tarefas);
      renderizarTarefas();
    });

    li.appendChild(span);
    li.appendChild(status);
    li.appendChild(btnConcluir);
    li.appendChild(btnRemover);
    listaTarefas.appendChild(li);
  });
}

btnAdicionar.addEventListener('click', async () => {
  const texto = inputTarefa.value.trim();

  if (!texto) return;

  tarefas.push({
    texto,
    concluida: false
  });

  await window.electronAPI.salvarTarefas(tarefas);
  inputTarefa.value = '';
  renderizarTarefas();
});

async function iniciar() {
  tarefas = await window.electronAPI.buscarTarefas();
  renderizarTarefas();
}

iniciar();
