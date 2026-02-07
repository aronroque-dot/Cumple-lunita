document.addEventListener("DOMContentLoaded", () => {

    /* 🎵 MÚSICA */
    const btnMusic = document.getElementById("btnMusic");
    const audio = document.getElementById("audioMusic");
    let reproduciendo = false;

    btnMusic.addEventListener("click", () => {
        if (!reproduciendo) {
            audio.play();
            btnMusic.textContent = "⏸ Pausar música";
        } else {
            audio.pause();
            btnMusic.textContent = "🎵 Reproducir música";
        }
        reproduciendo = !reproduciendo;
    });

    /* 💌 CARTA QUE SE ESCRIBE SOLA */
    const btnCarta = document.getElementById("btnCarta");
    const carta = document.getElementById("carta");
    const textoCarta = document.getElementById("textoCarta");

    const mensaje = `Laura 💜

Hoy es un día muy especial, hoy nació la niña más linda y maravillosa
que puede existir; hoy nació mi lunita, la niña que hace que el mundo
brille, que le da color a la vida, que hace que mi corazón y mi alma entren en un estado en el que solo
pueden pensar en amor.

Además, hoy también nació una mujer muy especial, aquella mamita que te cuida y te ama, aquella que ha luchado y se ha esforzado por ti.

Te quiero desear un muy, muy, muy feliz cumpleaños a ti, mi corazón.
Espero que este día lo disfrutes junto a toda tu familia y que Dios te bendiga
grandemente a ti y a tu mamita.

Ya tienes 18 aaaaaaaaaa, ya que me alcanzaste jajaja.

Te quiero, te quiero, te quiero, te quiero, te quiero, te quiero y te quiero solo a ti con todo mi corazón.

En este día de tu cumpleañossss, en este día lleno de alegríaaaaaaaaaa, tengo que cantártela con la guitarra jaja.

Espero que este año puedas lograr cumplir todo lo que desees conforme a la voluntad de Dios, y recuerda: no te afanes
por lo que ha de venir; siempre confía en la voluntad de Dios y en su tiempo perfecto.

Te quiero mucho, mi niña hermosa.

(Por cierto, a tu mami ya le escribí felicitándola también jajaj).

Feliz cumpleaños corazón🎂`;

    btnCarta.addEventListener("click", () => {
        btnCarta.style.display = "none";
        carta.style.display = "block";

        // Activar desenfoque
        document.body.classList.add("blur-active");

        textoCarta.textContent = "";

        let i = 0;
        const escribir = setInterval(() => {
            textoCarta.textContent += mensaje.charAt(i);
            i++;

            // CUANDO TERMINA DE ESCRIBIR
            if (i >= mensaje.length) {
                clearInterval(escribir);

                // Quitar desenfoque
                document.body.classList.remove("blur-active");
            }
        }, 40);
    });

    /* 📸 APARICIÓN SUAVE DE FOTOS */
    const fotos = document.querySelectorAll(".photo");

    fotos.forEach((foto, index) => {
        setTimeout(() => {
            foto.classList.add("show");
        }, index * 300); // 300ms entre cada foto
    });

    /* 🎉 CONFETI (1s después) */
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particulas = [];

    function crearConfeti() {
        for (let i = 0; i < 120; i++) {
            particulas.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 4 + 2,
                v: Math.random() * 3 + 1
            });
        }
    }

    function animarConfeti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(255,255,255,0.8)";

        particulas.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            p.y += p.v;
            if (p.y > canvas.height) p.y = 0;
        });

        requestAnimationFrame(animarConfeti);
    }

    setTimeout(() => {
        crearConfeti();
        animarConfeti();
    }, 1000);

});
