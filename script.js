const memories = [
    {
        photo: "assets/fotos/foto1.png",
        title: "Céu Laranja",
        artist: "Sotam",
        audio: "assets/musicas/musica1.mp3",
        caption: "Desde que você apareceu, até os dias mais comuns ganharam um pouco mais de cor."
    },
    {
        photo: "assets/fotos/foto2.png",
        title: "Bloco dos Apaixonados",
        artist: "Sotam",
        audio: "assets/musicas/musica2.mp3",
        caption: "Se eu pudesse escolher onde estar agora, provavelmente seria em algum lugar ao seu lado."
    },
    {
        photo: "assets/fotos/foto3.png",
        title: "Foi Assim",
        artist: "Sotam",
        audio: "assets/musicas/musica3.mp3",
        caption: "E foi assim, sem grandes planos, que você começou a ocupar um espaço tão bonito nos meus dias."
    },
    {
        photo: "assets/fotos/foto4.png",
        title: "Sunshine",
        artist: "Delacruz",
        audio: "assets/musicas/musica4.mp3",
        caption: "Você tem um jeito de iluminar até aqueles dias em que nada parece estar dando certo."
    },
    {
        photo: "assets/fotos/foto5.png",
        title: "Melhor Que Ontem",
        artist: "Djonga",
        audio: "assets/musicas/musica5.mp3",
        caption: "Não sei tudo o que o futuro reserva, mas gosto muito mais de imaginar ele com você."
    }
];

function iniciarContador() {
    // Data original preservada: 22/11/2026 às 02:43, horário de Brasília.
    const inicio = new Date("2026-11-22T02:43:00-03:00").getTime();
    const dias = document.getElementById("days");
    const horas = document.getElementById("hours");
    const minutos = document.getElementById("minutes");
    const segundos = document.getElementById("seconds");
    const revelacao = document.getElementById("favoriteReveal");
    if (!dias || !horas || !minutos || !segundos || !revelacao) return;

    function atualizar() {
        const diferenca = Math.max(0, Date.now() - inicio);
        dias.textContent = Math.floor(diferenca / 86400000);
        horas.textContent = String(Math.floor(diferenca / 3600000) % 24).padStart(2, "0");
        minutos.textContent = String(Math.floor(diferenca / 60000) % 60).padStart(2, "0");
        segundos.textContent = String(Math.floor(diferenca / 1000) % 60).padStart(2, "0");
    }

    atualizar();
    setInterval(atualizar, 1000);
    setTimeout(() => revelacao.classList.add("show"), 1200);
}

function iniciarRetrospectiva() {
    const opening = document.getElementById("inicio");
    const story = document.getElementById("retrospectiva");
    const ending = document.getElementById("final");
    const startButton = document.getElementById("startStory");
    const previousButton = document.getElementById("previousPage");
    const nextButton = document.getElementById("nextPage");
    const restartButton = document.getElementById("restartStory");
    const audio = document.getElementById("memoryAudio");
    const playButton = document.getElementById("playPause");
    const playIcon = document.getElementById("playIcon");
    const seekBar = document.getElementById("seekBar");
    const currentTimeLabel = document.getElementById("currentTime");
    const durationLabel = document.getElementById("duration");

    let currentIndex = 0;

    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
        return `${mins}:${secs}`;
    }

    function stopAudio() {
        audio.pause();
        audio.currentTime = 0;
        playIcon.textContent = "▶";
        playButton.setAttribute("aria-label", "Reproduzir música");
        seekBar.value = 0;
        currentTimeLabel.textContent = "0:00";
    }

    function showMemory(index) {
        stopAudio();
        currentIndex = index;
        const memory = memories[currentIndex];

        document.getElementById("memoryPhoto").src = memory.photo;
        document.getElementById("memoryPhoto").alt = `Foto ${currentIndex + 1} da retrospectiva`;
        document.getElementById("memoryKicker").textContent = `LEMBRANÇA ${String(currentIndex + 1).padStart(2, "0")}`;
        document.getElementById("memoryTitle").textContent = memory.title;
        document.getElementById("memoryArtist").textContent = memory.artist;
        document.getElementById("memoryCaption").textContent = memory.caption;
        document.getElementById("playerTitle").textContent = memory.title;
        document.getElementById("playerArtist").textContent = memory.artist;
        document.getElementById("pageNumber").textContent = String(currentIndex + 1).padStart(2, "0");
        document.getElementById("progressFill").style.width = `${((currentIndex + 1) / memories.length) * 100}%`;
        previousButton.disabled = currentIndex === 0;
        nextButton.innerHTML = currentIndex === memories.length - 1 ? 'Ver declaração <span aria-hidden="true">→</span>' : 'Próxima lembrança <span aria-hidden="true">→</span>';
        audio.src = memory.audio;
        audio.load();
        story.querySelector(".memory-page").style.animation = "none";
        requestAnimationFrame(() => { story.querySelector(".memory-page").style.animation = "pageIn .55s ease both"; });
    }

    startButton.addEventListener("click", () => {
        opening.hidden = true;
        ending.hidden = true;
        story.hidden = false;
        showMemory(0);
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    previousButton.addEventListener("click", () => {
        if (currentIndex > 0) showMemory(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
        if (currentIndex < memories.length - 1) {
            showMemory(currentIndex + 1);
        } else {
            stopAudio();
            story.hidden = true;
            ending.hidden = false;
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });

    restartButton.addEventListener("click", () => {
        ending.hidden = true;
        opening.hidden = false;
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    playButton.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                await audio.play();
                playIcon.textContent = "Ⅱ";
                playButton.setAttribute("aria-label", "Pausar música");
            } catch (error) {
                playIcon.textContent = "▶";
                playButton.setAttribute("aria-label", "Reproduzir música");
                console.error("Não foi possível reproduzir o arquivo de áudio:", error);
            }
        } else {
            audio.pause();
            playIcon.textContent = "▶";
            playButton.setAttribute("aria-label", "Reproduzir música");
        }
    });

    audio.addEventListener("loadedmetadata", () => {
        durationLabel.textContent = formatTime(audio.duration);
        seekBar.max = Number.isFinite(audio.duration) ? audio.duration : 100;
    });

    audio.addEventListener("timeupdate", () => {
        seekBar.value = audio.currentTime;
        currentTimeLabel.textContent = formatTime(audio.currentTime);
    });

    seekBar.addEventListener("input", () => {
        if (Number.isFinite(audio.duration)) audio.currentTime = Number(seekBar.value);
    });

    audio.addEventListener("ended", () => {
        playIcon.textContent = "▶";
        playButton.setAttribute("aria-label", "Reproduzir música");
        seekBar.value = 0;
        currentTimeLabel.textContent = "0:00";
    });
}

document.addEventListener("DOMContentLoaded", () => {
    iniciarContador();
    iniciarRetrospectiva();
});
