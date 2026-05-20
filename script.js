// ==========================================
// 1. CONTROL DE ELEMENTOS (DOM)
// ==========================================
const introScreen = document.getElementById('introScreen');
const homeSection = document.getElementById('home');
const storySection = document.getElementById('story');
const choiceSection = document.getElementById('choice');
const messageStarsSection = document.getElementById('messageStars');
const letterSection = document.getElementById('letterSection');
const giftSection = document.getElementById('giftSection');
const gameSection = document.getElementById('game');
const questionSection = document.getElementById('question');
const finalSection = document.getElementById('final');

// Botones y elementos interactivos
const openBtn = document.getElementById('openBtn');
const readyBtn = document.getElementById('readyBtn');
const obvioBtn = document.getElementById('obvioBtn');
const nextToLetter = document.getElementById('nextToLetter');
const letter = document.getElementById('letter');
const continueBtn = document.getElementById('continueBtn');
const giftBox = document.getElementById('giftBox');
const giftMessage = document.getElementById('giftMessage');
const goGame = document.getElementById('goGame');
const movingHeart = document.getElementById('movingHeart');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

// Música y Texto
const music = document.getElementById('music');
const musicBtn = document.getElementById('musicBtn');
const typingText = document.getElementById('typingText');
const starMessage = document.getElementById('starMessage');
const stars = document.querySelectorAll('.magic-star');

// ==========================================
// 2. LOGIC DE LA INTRO Y MÚSICA
// ==========================================
// Desvanecer la pantalla de intro después de 2.5 segundos
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        introScreen.style.opacity = '0';
        setTimeout(() => {
            introScreen.classList.add('hidden');
        }, 500);
    }, 2500);
});

// Control del botón de música
let isPlaying = false;
musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        music.pause();
        musicBtn.textContent = '🎵';
    } else {
        music.play().catch(error => console.log("Interacción requerida para audio"));
        musicBtn.textContent = '⏸️';
    }
    isPlaying = !isPlaying;
});

// ==========================================
// 3. PASO 1: DE PORTADA A HISTORIA (EFECTO MECANOGRAFÍA)
// ==========================================
openBtn.addEventListener('click', () => {
    // Intentar reproducir música automáticamente al abrir si no ha iniciado
    if(!isPlaying) {
        music.play().catch(() => {});
        musicBtn.textContent = '⏸️';
        isPlaying = true;
    }

    homeSection.classList.add('hidden');
    storySection.classList.remove('hidden');
    
    // Texto que se va a escribir solo
    const textoHistoria = "Desde que te conocí, hay algo en ti que no puedo sacar de mi mente... Cada momento, cada sonrisa tuya cuenta. ✨";
    efectoEscritura(textoHistoria, typingText, () => {
        // Cuando termine de escribir, espera 2 segundos y pasa a la mini decisión
        setTimeout(() => {
            storySection.classList.add('hidden');
            choiceSection.classList.remove('hidden');
        }, 2000);
    });
});

function efectoEscritura(texto, elemento, callback) {
    let i = 0;
    elemento.innerHTML = "";
    const intervalo = setInterval(() => {
        if (i < texto.length) {
            elemento.innerHTML += texto.charAt(i);
            i++;
        } else {
            clearInterval(intervalo);
            if (callback) callback();
        }
    }, 60); // Velocidad de escritura (en milisegundos)
}

// ==========================================
// 4. PASO 2: MINI DECISIÓN A ESTRELLAS
// ==========================================
const pasarAEstrellas = () => {
    choiceSection.classList.add('hidden');
    messageStarsSection.classList.remove('hidden');
};

readyBtn.addEventListener('click', pasarAEstrellas);
obvioBtn.addEventListener('click', pasarAEstrellas);

// ==========================================
// 5. PASO 3: TOCAR LAS ESTRELLAS
// ==========================================
const mensajesEstrellas = [
    "Me encanta hablar contigo... 💬",
    "Tu sonrisa me alegra cualquier día... 😊",
    "Eres una persona increíble, Maye... ✨",
    "Adoro la tranquilidad que me transmites... 🌸"
];

stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        starMessage.textContent = mensajesEstrellas[index];
        star.style.transform = "scale(1.3) rotate(20deg)";
        star.style.opacity = "0.6";
    });
});

nextToLetter.addEventListener('click', () => {
    messageStarsSection.classList.add('hidden');
    letterSection.classList.remove('hidden');
});

// ==========================================
// 6. PASO 4: LA CARTA Y EL REGALO (¡CORREGIDO AQUÍ!)
// ==========================================
letter.addEventListener('click', (e) => {
    // Cambiado de 'open' a 'open-letter' para que active tus estilos CSS reales
    letter.classList.add('open-letter');
});

continueBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita conflictos de clics con la carta
    letterSection.classList.add('hidden');
    giftSection.classList.remove('hidden');
});

// Abrir regalo
giftBox.addEventListener('click', () => {
    giftBox.textContent = '❤️'; // Cambia el regalo por un corazón grande
    giftBox.style.transform = "scale(1.2)";
    giftMessage.classList.remove('hidden');
    goGame.classList.remove('hidden');
});

goGame.addEventListener('click', () => {
    giftSection.classList.add('hidden');
    gameSection.classList.remove('hidden');
    moverCorazon(); // Inicia el minijuego
});

// ==========================================
// 7. PASO 5: MINI JUEGO (ATRAPA EL CORAZÓN)
// ==========================================
let toquesCorazon = 0;

function moverCorazon() {
    const gameWidth = gameSection.offsetWidth - 60;
    const gameHeight = gameSection.offsetHeight - 60;
    
    // Posiciones aleatorias dentro del contenedor del juego
    const randomX = Math.floor(Math.random() * gameWidth);
    const randomY = Math.floor(Math.random() * gameHeight);
    
    movingHeart.style.left = `${randomX}px`;
    movingHeart.style.top = `${randomY}px`;
}

// Al pasar el mouse se mueve
movingHeart.addEventListener('mouseenter', moverCorazon);

// Ajuste para móviles: En lugar de moverlo al tocar, sumamos el toque directo 
// para evitar que se bucee y no se pueda atrapar en pantallas táctiles
movingHeart.addEventListener('touchstart', (e) => {
    e.preventDefault();
    toquesCorazon++;
    if (toquesCorazon >= 1) { 
        gameSection.classList.add('hidden');
        questionSection.classList.remove('hidden');
    }
});

// Cuando le da click directo en PC
movingHeart.addEventListener('click', () => {
    toquesCorazon++;
    if (toquesCorazon >= 1) { 
        gameSection.classList.add('hidden');
        questionSection.classList.remove('hidden');
    }
});

// ==========================================
// 8. PASO 6: LA PREGUNTA (HUIR DEL NO Y FINAL)
// ==========================================
// Corrección para que funcione tanto al pasar el mouse (PC) como al tocar (Móviles)
const huirDelNo = () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = 'fixed'; // 'fixed' funciona mejor para pantallas responsivas
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
};

noBtn.addEventListener('mouseover', huirDelNo);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    huirDelNo();
});

// Pantalla final al decir que Sí
yesBtn.addEventListener('click', () => {
    questionSection.classList.add('hidden');
    finalSection.classList.remove('hidden');
});