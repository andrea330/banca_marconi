function controllaForm() {
    // 1. Recuperiamo i valori dalle caselle
    var utente = document.getElementById("username").value;
    var pass = document.getElementById("password").value;
    var boxErrore = document.getElementById("messaggio-errore");

    // 2. Logica di controllo
    if (utente === "" || pass === "") {
        // CASO ERRORE: Campi vuoti
        boxErrore.style.display = "block";
        boxErrore.style.color = "red";
        boxErrore.innerHTML = "Per favore, inserisci Username e Password.";
    } else {
        // CASO SUCCESSO: Campi compilati
        boxErrore.style.display = "block";
        boxErrore.style.color = "green";
        boxErrore.innerHTML = "Accesso in corso... Attendere.";
        
        // Simuliamo un reindirizzamento dopo 2 secondi
        setTimeout(function() {
            alert("Benvenuto " + utente + "! (Login simulato)");
        }, 1000);
    }
}