const jobsContainer = document.getElementById("jobs");
const btnChercher = document.getElementById("btnChercher");
const motCleInput = document.getElementById("motCle");
const nbOffres = document.getElementById("nbOffres");

// Fonction pour charger et filtrer les offres
async function chargerOffres(motCle = "") {
  jobsContainer.innerHTML = "Chargement...";
  nbOffres.textContent = "";

  try {
    const response = await fetch("https://remotive.com/api/remote-jobs");
    const data = await response.json();
    let offres = data.jobs;

    // Filtrer si mot-clé est renseigné
    if (motCle) {
      offres = offres.filter(job => 
        job.title.toLowerCase().includes(motCle.toLowerCase()) ||
        job.company_name.toLowerCase().includes(motCle.toLowerCase())
      );
    }

    nbOffres.textContent = `Nombre d'offres trouvées : ${offres.length}`;

    if (offres.length === 0) {
      jobsContainer.innerHTML = "<p>Aucune offre trouvée 😢</p>";
      return;
    }

    jobsContainer.innerHTML = offres
      .slice(0, 20)
      .map(job => `
        <div class="job">
          <h3>${job.title}</h3>
          <p><strong>Entreprise :</strong> ${job.company_name}</p>
          <p><strong>Lieu :</strong> ${job.candidate_required_location}</p>
          <p><strong>Type :</strong> ${job.job_type}</p>
          <a href="${job.url}" target="_blank">Voir l'offre</a>
        </div>
      `)
      .join("");
  } catch (erreur) {
    console.error(erreur);
    jobsContainer.innerHTML = "<p>Erreur lors du chargement des offres 😢</p>";
  }
}

// Charger toutes les offres au lancement
chargerOffres();

// Filtrer les offres avec le bouton
btnChercher.addEventListener("click", () => {
  const motCle = motCleInput.value.trim();
  chargerOffres(motCle);
});
