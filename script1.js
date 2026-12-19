
/* =========================================
   PUBG WEDDING INVITATION
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. PAPAR MAKLUMAT PENGANTIN
========================================= */

document.getElementById("brideGroom").textContent =
    wedding.groom + " & " + wedding.bride;

document.getElementById("weddingDate").textContent =
    wedding.dateDisplay;

document.getElementById("dateInfo").textContent =
    wedding.dateDisplay + " | " + wedding.timeDisplay;

document.getElementById("venueInfo").textContent =
     wedding.address;

document.getElementById("mapLink").href =
    wedding.map;


/* =========================================
   2. COUNTDOWN HARI PERKAHWINAN
========================================= */

function updateCountdown() {

    const weddingDate = new Date(wedding.date).getTime();

    const today = new Date().getTime();

    const distance = weddingDate - today;

    const countdown = document.getElementById("countdown");

    if (distance <= 0) {

        countdown.textContent = "MISI CINTA TELAH BERMULA! ❤️";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    countdown.textContent =
        `${days} HARI : ${hours} JAM : ${minutes} MINIT : ${seconds} SAAT`;
}

updateCountdown();

setInterval(updateCountdown, 1000);


/* =========================================
   3. BUTANG MULAKAN MISI
========================================= */

const startButton = document.getElementById("startBtn");

startButton.addEventListener("click", function() {

    document.getElementById("details").scrollIntoView({

        behavior: "smooth"

    });

    playMusic();

});


/* =========================================
   4. MUZIK LATAR
========================================= */

const music = document.getElementById("music");

const musicButton = document.getElementById("musicBtn");

let musicPlaying = false;


function playMusic() {

    music.play()

        .then(() => {

            musicPlaying = true;

            musicButton.textContent = "♫ MUZIK ON";

        })

        .catch((error) => {

            console.log("Muzik belum dapat dimainkan:", error);

        });

}


musicButton.addEventListener("click", function() {

    if (musicPlaying) {

        music.pause();

        musicPlaying = false;

        musicButton.textContent = "♫ MUZIK OFF";

    } else {

        playMusic();

    }

});


/* =========================================
   5. RSVP TETAMU - GOOGLE SHEETS
========================================= */

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyWsu02-EQYjvgDuZHDtiAfffSRsNhAf1C7fKgf-urW4OvQqDI6YJlx-ctkK_eFNVKy/exec";

const rsvpForm = document.getElementById("rsvpForm");

rsvpForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const guestName =
        document.getElementById("guestName").value.trim();

    const attendance =
        document.getElementById("attendance").value;

    const pax =
        document.getElementById("pax").value;

    const message =
        document.getElementById("message").value.trim();

    const guestResponse = {
        name: guestName,
        attendance: attendance,
        pax: attendance === "Hadir" ? pax : 0,
        message: message
    };

    const responseElement =
        document.getElementById("response");

    const submitButton =
        rsvpForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.textContent = "SEDANG MENGHANTAR...";

    try {

        await fetch(GOOGLE_SCRIPT_URL, {

            method: "POST",

            mode: "no-cors",

            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },

            body: JSON.stringify(guestResponse)

        });

        responseElement.textContent =
            "🎉 RSVP TELAH DIHANTAR! TERIMA KASIH KERANA MENYERTAI MISI KAMI! ❤️";

        rsvpForm.reset();

    } catch (error) {

        responseElement.textContent =
            "Maaf, penghantaran gagal. Sila cuba sekali lagi.";

        console.error("RSVP Error:", error);

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "HANTAR RSVP";

    }

});


/* =========================================
   6. KONSOL STATUS
========================================= */

console.log("PUBG WEDDING INVITATION BERJAYA DIMUATKAN!");

console.log("Selamat datang ke Misi Cinta!");
/* =====================================
   MISI CINTA - BOMB INTRO INTERACTION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const missionIntro = document.getElementById("missionIntro");
    const bombButton = document.getElementById("bombButton");

    if (!missionIntro || !bombButton) return;

    bombButton.addEventListener("click", function () {

        if (missionIntro.classList.contains("detonating")) return;

        missionIntro.classList.add("detonating");
        bombButton.disabled = true;

        // Mainkan muzik jika fungsi playMusic tersedia
        if (typeof playMusic === "function") {
            playMusic();
        }

        // Tutup intro selepas animasi
        setTimeout(function () {
            missionIntro.classList.add("hidden");
        }, 900);

    });

});