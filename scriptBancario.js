let saldo = 1500;

// --- LOGIN LOGIC ---
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const userText = document.getElementById('usernamejs').value;
    const passText = document.getElementById('passwordjs').value;

    if (userText === "mazzaglia.gabriel" && passText === "1234") {
        document.getElementById('login-section').classList.add('hidden');
        document.getElementById('dashboard-section').classList.remove('hidden');
    } else {
        alert("Credenziali errate. Riprova.");
    }
});

// --- SIDEBAR MENU LOGIC ---
function changeView(nomeVista) {
    const sezioni = document.querySelectorAll('.view-section');
    for (let i = 0; i < sezioni.length; i++) {
        sezioni[i].classList.add('hidden');
    }

    const tastiMenu = document.querySelectorAll('.menu li');
    for (let i = 0; i < tastiMenu.length; i++) {
        tastiMenu[i].classList.remove('active');
    }

    document.getElementById('view-' + nomeVista).classList.remove('hidden');
    document.getElementById('nav-' + nomeVista).classList.add('active');
}

// --- MATH LOGIC (Versamento/Prelievo) ---
function eseguiOperazione(tipo) {
    if (tipo === 'versa') {
        let importo = parseInt(document.getElementById('input-versamento').value);
        if (importo > 0) {
            saldo = saldo + importo;
            document.getElementById('input-versamento').value = "";
            aggiornaSchermo();
        }
    } 
    else if (tipo === 'preleva') {
        let importo = parseInt(document.getElementById('input-prelievo').value);
        if (importo > 0 && importo <= saldo) {
            saldo = saldo - importo;
            document.getElementById('input-prelievo').value = "";
            aggiornaSchermo();
        } else {
            alert("Fondi insufficienti o importo non valido!");
        }
    }
}

function aggiornaSchermo() {
    const displaySaldo = document.querySelectorAll('.saldo-amount');
    for (let i = 0; i < displaySaldo.length; i++) {
        displaySaldo[i].innerText = saldo;
    }
}

// --- LOGOUT LOGIC ---
function eseguiLogout() {
    document.getElementById('dashboard-section').classList.add('hidden');
    document.getElementById('login-section').classList.remove('hidden');
    document.getElementById('usernamejs').value = "";
    document.getElementById('passwordjs').value = "";
}