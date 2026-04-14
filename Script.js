/**
 * script.js - Hambre Cero
 * Sistema centralizado: Animaciones, Navegación y Firebase (Donaciones + Encuesta)
 * Configurado para Realtime Database
 */

// Configuración de tu proyecto (Basada en tus credenciales de Firebase)
const firebaseConfig = {
    apiKey: "AIzaSyAy2GuilvbX4hyhNWJamuxSRMTWWBCEu2Q",
    authDomain: "hambrecero-7d238.firebaseapp.com",
    databaseURL: "https://console.firebase.google.com/u/0/project/hambrecero-73705/database/hambrecero-73705-default-rtdb/data/~2F?hl=es-419", 
    projectId: "hambrecero-7d238",
    storageBucket: "hambrecero-7d238.firebasestorage.app",
    messagingSenderId: "880397616976",
    appId: "1:880397616976:web:9303e59cd287175b69ce55"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ==============================
// FUNCIONALIDAD DE ENCUESTA
// ==============================
window.votar = async function() {
    const seleccion = document.querySelector('input[name="pilar"]:checked');
    const resultadoDiv = document.getElementById("resultadoEncuesta");
    const btnEncuesta = document.querySelector('#encuestaRapida button');

    if (!seleccion) {
        alert("Por favor selecciona una opción antes de votar.");
        return;
    }

    try {
        btnEncuesta.disabled = true;
        btnEncuesta.innerText = "Enviando...";

        const encuestaRef = ref(db, 'encuestas');
        const nuevaEncuestaRef = push(encuestaRef);
        
        await set(nuevaEncuestaRef, {
            opcion_votada: seleccion.value,
            fecha: new Date().toISOString(),
            plataforma: "Web Hambre Cero"
        });

        resultadoDiv.innerHTML = `<p style="color: #1b5e20; font-weight: bold; margin-top: 10px;">✅ ¡Voto registrado! Gracias por tu opinión.</p>`;
        btnEncuesta.innerText = "¡Gracias!";
    } catch (error) {
        console.error("Error al votar:", error);
        alert("No se pudo guardar tu voto.");
        btnEncuesta.disabled = false;
        btnEncuesta.innerText = "Enviar mi opinión";
    }
};

// ==============================
// NAVEGACIÓN Y EXTRAS
// ==============================
window.irAComemos = function() {
    document.body.style.opacity = "0.7";
    setTimeout(() => { 
        window.location.href = "ComemosTodos.html"; 
    }, 200);
};

window.mostrarInfo = function() {
    const info = document.getElementById("infoExtra");
    if (!info) return;

    if (info.classList.contains("visible")) {
        info.classList.remove("visible");
        info.style.maxHeight = "0px";
        info.style.opacity = "0";
    } else {
        info.classList.add("visible");
        info.style.maxHeight = "1000px";
        info.style.opacity = "1";
        info.scrollIntoView({ behavior: 'smooth' });
    }
};

// ==============================
// GESTIÓN DE DOM Y ANIMACIONES
// ==============================
document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Formulario de Donación ---
    const formDonacion = document.getElementById("formDonacion") || document.getElementById("formDonar");
    if (formDonacion) {
        formDonacion.addEventListener("submit", async (e) => {
            e.preventDefault();

            const btn = formDonacion.querySelector("button");
            const btnOriginalText = btn.innerText;
            btn.innerText = "Procesando...";
            btn.disabled = true;

            const datos = {
                nombre: document.getElementById("nombre").value,
                correo: document.getElementById("correo").value,
                monto: parseFloat(document.getElementById("monto").value),
                tipo: document.getElementById("tipo").value,
                fecha: new Date().toISOString()
            };

            try {
                const donacionesRef = ref(db, 'donaciones');
                const nuevaDonacionRef = push(donacionesRef);
                await set(nuevaDonacionRef, datos);

                alert("✅ ¡Gracias por tu gran corazón! Donación registrada correctamente.");
                formDonacion.reset();
            } catch (error) {
                console.error("Error al guardar donación:", error);
                alert("❌ Error al conectar con la base de datos.");
            } finally {
                btn.innerText = btnOriginalText;
                btn.disabled = false;
            }
        });
    }

    // --- 2. Animación de Entrada (Intersection Observer) ---
    const elementsToAnimate = '.pilar-card, .comite, .stat-card, .aliado-card, .timeline-item, .definicion-item';
    const cards = document.querySelectorAll(elementsToAnimate);
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(25px)";
        card.style.transition = "all 0.6s ease-out";
        observer.observe(card);
    });

    console.log("Sistema Hambre Cero inicializado.");
});