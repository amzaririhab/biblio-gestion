const API_URL = 'http://127.0.0.1:8000/api/livres';

const tbody = document.getElementById('livres-tbody');
const form = document.getElementById('livre-form');
const alertBox = document.getElementById('alert-box');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const cancelWrapper = document.getElementById('cancel-wrapper');
const champs = {
  id: document.getElementById('livre-id'),
  titre: document.getElementById('titre'),
  auteur: document.getElementById('auteur'),
  prix: document.getElementById('prix'),
  quantite: document.getElementById('quantite'),
};

let alertTimer;

function afficherMessage(message, type = 'success') {
  clearTimeout(alertTimer);
  alertBox.textContent = message;
  alertBox.className = `alert alert-${type}`;
  alertTimer = setTimeout(() => alertBox.classList.add('d-none'), 5000);
}

async function apiRequest(endpoint = '', options = {}) {
  const { headers, ...reste } = options;
  let response;
  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...reste,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        ...headers,
      },
    });
  } catch {
    throw new Error("Impossible de joindre l'API. Vérifiez que le serveur Laravel est lancé et que CORS est configuré.");
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const details = data.errors
      ? Object.values(data.errors).flat().join(' ')
      : data.message;
    throw new Error(details || 'Erreur serveur inattendue.');
  }
  return data;
}

function creerCellule(texte, classe) {
  const td = document.createElement('td');
  td.textContent = texte;
  if (classe) td.className = classe;
  return td;
}

async function chargerLivres() {
  try {
    const result = await apiRequest();
    tbody.innerHTML = '';

    if (result.data.length === 0) {
      const tr = document.createElement('tr');
      const td = creerCellule('Aucun livre dans le catalogue.', 'text-center text-muted');
      td.colSpan = 6;
      tr.appendChild(td);
      tbody.appendChild(tr);
      return;
    }

    result.data.forEach(livre => {
      const tr = document.createElement('tr');
      tr.append(
        creerCellule(livre.id),
        creerCellule(livre.titre, 'fw-semibold'),
        creerCellule(livre.auteur),
        creerCellule(`${Number(livre.prix).toFixed(2)} DH`),
        creerCellule(livre.quantite)
      );

      const tdActions = document.createElement('td');

      const btnEdit = document.createElement('button');
      btnEdit.className = 'btn btn-sm btn-warning me-1';
      btnEdit.textContent = 'Modifier';
      btnEdit.addEventListener('click', () => preparerEdition(livre));

      const btnDelete = document.createElement('button');
      btnDelete.className = 'btn btn-sm btn-danger';
      btnDelete.textContent = 'Supprimer';
      btnDelete.addEventListener('click', () => supprimerLivre(livre));

      tdActions.append(btnEdit, btnDelete);
      tr.appendChild(tdActions);
      tbody.appendChild(tr);
    });
  } catch (err) {
    afficherMessage(err.message, 'danger');
  }
}

function preparerEdition(livre) {
  champs.id.value = livre.id;
  champs.titre.value = livre.titre;
  champs.auteur.value = livre.auteur;
  champs.prix.value = livre.prix;
  champs.quantite.value = livre.quantite;
  formTitle.textContent = `Modifier le livre n°${livre.id}`;
  submitBtn.textContent = 'Modifier';
  cancelWrapper.classList.remove('d-none');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function reinitialiserFormulaire() {
  form.reset();
  champs.id.value = '';
  formTitle.textContent = 'Ajouter un nouveau livre';
  submitBtn.textContent = 'Créer';
  cancelWrapper.classList.add('d-none');
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const id = champs.id.value;

  const payload = {
    titre: champs.titre.value.trim(),
    auteur: champs.auteur.value.trim(),
    prix: champs.prix.value === '' ? null : Number(champs.prix.value),
    quantite: champs.quantite.value === '' ? null : Number(champs.quantite.value),
  };

  try {
    await apiRequest(id ? `/${id}` : '', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    });
    afficherMessage(id ? 'Livre modifié avec succès.' : 'Livre ajouté avec succès.');
    reinitialiserFormulaire();
    await chargerLivres();
  } catch (err) {
    afficherMessage(err.message, 'danger');
  }
});

cancelBtn.addEventListener('click', reinitialiserFormulaire);

async function supprimerLivre(livre) {
  if (!confirm(`Supprimer le livre « ${livre.titre} » ?`)) return;

  try {
    await apiRequest(`/${livre.id}`, { method: 'DELETE' });
    afficherMessage('Livre supprimé avec succès.');
    if (champs.id.value === String(livre.id)) reinitialiserFormulaire();
    await chargerLivres();
  } catch (err) {
    afficherMessage(err.message, 'danger');
  }
}

chargerLivres();