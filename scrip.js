function ajouterTache() {
    const input = document.getElementById('myInput');
    const tache = input.value.trim();

    if (tache ===''){
        alert('Veuillez entrer une tâche valide.');
        return;
    }
    const li = document.createElement('li');
    li.textContent = tache;
    
    const buttonSupprimer = document.createElement('button');
    buttonSupprimer.textContent = 'Supprimer';
    buttonSupprimer.className = 'btn-supprimer';
    buttonSupprimer.onclick = () => li.remove();
    li.appendChild(buttonSupprimer);

    document.getElementById('listTache').appendChild(li);
    input.value = '';


    const buttonModifier = document.createElement('button');
    buttonModifier.textContent = 'Modifier';
    buttonModifier.className = 'btn-modifier';
    buttonModifier.onclick = () => {
        const nouvelleTache = prompt('Modifier la tâche:', li.firstChild.textContent);
        if (nouvelleTache !== null && nouvelleTache.trim() !== '') {
            li.firstChild.textContent = nouvelleTache.trim();
            li.insertBefore(buttonSupprimer, li.firstChild.nextSibling);
            li.insertBefore(buttonModifier, buttonSupprimer);
        }
    };
    li.appendChild(buttonModifier);
    

}

