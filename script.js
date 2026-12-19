
/* =========================================
   PUBG WEDDING INVITATION
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. PAPAR MAKLUMAT PENGANTIN
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Semak data daripada config.js
    if (typeof wedding === "undefined") {
        console.error("Data wedding tidak dijumpai. Semak config.js.");
        return;
    }

    const brideGroom = document.getElementById("brideGroom");
    const weddingDate = document.getElementById("weddingDate");
    const dateInfo = document.getElementById("dateInfo");
    const dayInfo = document.getElementById("dayInfo");
    const venueInfo = document.getElementById("venueInfo");
    const mapLink = document.getElementById("mapLink");

    if (brideGroom) {
        brideGroom.textContent =
            wedding.bride + " & " + wedding.groom;
    }

    if (weddingDate) {
        weddingDate.textContent = wedding.dateDisplay;
    }

    if (dateInfo) {
        dateInfo.textContent =
            wedding.dateDisplay + " | " + wedding.timeDisplay;
    }

    if (venueInfo) {
        venueInfo.textContent = wedding.address;
    }

    if (mapLink) {
        mapLink.href = wedding.map;
    }


    /* =====================================
       2. COUNTDOWN HARI PERKAHWINAN
    ===================================== */

    function updateCountdown() {

        const targetDate = new Date(wedding.date).getTime();
        const now = new Date().getTime();
        const distance = targetDate - now;

        const countdown = document.getElementById("countdown");

        if (!countdown) return;

        if (Number.isNaN(targetDate)) {
            countdown.textContent = "Tarikh belum ditetapkan";
            return;
        }

        if (distance <= 0) {
            countdown.textContent =
                "MISI CINTA TELAH BERMULA! ❤️";
            return;
        }

        const days = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (distance % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        countdown.textContent =
            `${days} HARI : ${hours} JAM : ${minutes} MINIT : ${seconds} SAAT`;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);


    /* =====================================
       3. MUZIK LATAR
    ===================================== */

    const music = document.getElementById("music");
    const musicButton = document.getElementById("musicBtn");

    let musicPlaying = false;

    function playMusic() {

        if (!music) return;

        music.play()
            .then(function () {

                musicPlaying = true;

                if (musicButton) {
                    musicButton.textContent = "♫ MUZIK ON";
                }

            })
            .catch(function (error) {

                console.log(
                    "Muzik belum dapat dimainkan:",
                    error
                );

            });
    }

    function pauseMusic() {

        if (!music) return;

        music.pause();
        musicPlaying = false;

        if (musicButton) {
            musicButton.textContent = "♫ MUZIK OFF";
        }
    }

    if (musicButton) {

        musicButton.addEventListener("click", function () {

            if (musicPlaying) {
                pauseMusic();
            } else {
                playMusic();
            }

        });

    }


    /* =====================================
       4. BOM INTRO - MISI CINTA
    ===================================== */

    const missionIntro =
        document.getElementById("missionIntro");

    const bombButton =
        document.getElementById("bombButton");

    if (missionIntro && bombButton) {

        bombButton.addEventListener("click", function () {

            if (
                missionIntro.classList.contains("detonating")
            ) {
                return;
            }

            missionIntro.classList.add("detonating");
            bombButton.disabled = true;

            // Muzik bermula selepas tetamu menekan bom
            playMusic();

            // Paparkan halaman jemputan selepas animasi
            setTimeout(function () {

                missionIntro.classList.add("hidden");

            }, 900);

        });

    }


    /* =====================================
       5. BUTANG MULAKAN MISI
    ===================================== */

    const startButton =
        document.getElementById("startBtn");

    if (startButton) {

        startButton.addEventListener("click", function () {

            const details =
                document.getElementById("details");

            if (details) {
                details.scrollIntoView({
                    behavior: "smooth"
                });
            }

            playMusic();

        });

    }


    /* =====================================
       6. RSVP - GOOGLE SHEETS
    ===================================== */

    const GOOGLE_SCRIPT_URL =
        "https://script.google.com/macros/s/AKfycbyWsu02-EQYjvgDuZHDtiAfffSRsNhAf1C7fKgf-urW4OvQqDI6YJlx-ctkK_eFNVKy/exec";

    const rsvpForm =
        document.getElementById("rsvpForm");

    if (rsvpForm) {

        rsvpForm.addEventListener(
            "submit",
            async function (event) {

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
                    rsvpForm.querySelector(
                        'button[type="submit"]'
                    );

                submitButton.disabled = true;
                submitButton.textContent =
                    "SEDANG MENGHANTAR...";

                try {

                    await fetch(GOOGLE_SCRIPT_URL, {

                        method: "POST",
                        mode: "no-cors",

                        headers: {
                            "Content-Type":
                                "text/plain;charset=utf-8"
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

            }
        );

    }


/* =========================================
   7. PAPAR UCAPAN DARIPADA GOOGLE SHEETS
========================================= */

const wishesList = document.getElementById("wishesList");

const WISHES_URL =
    "https://script.google.com/macros/s/AKfycbyWsu02-EQYjvgDuZHDtiAfffSRsNhAf1C7fKgf-urW4OvQqDI6YJlx-ctkK_eFNVKy/exec";

function loadWishes() {

    if (!wishesList) return;

    const callbackName =
        "wishesCallback_" + Date.now();

    const script = document.createElement("script");

    const timeout = setTimeout(function () {

        cleanup();

        wishesList.textContent =
            "Ucapan belum dapat dimuatkan. Sila refresh halaman.";

    }, 15000);

    function cleanup() {

        clearTimeout(timeout);
        script.remove();
        delete window[callbackName];

    }

    window[callbackName] = function (data) {
        console.log("DATA UCAPAN DITERIMA:", data);

        cleanup();

        if (!data || data.result !== "success") {

            wishesList.textContent =
                "Maaf, ucapan tidak dapat dimuatkan.";

            return;
        }

        wishesList.replaceChildren();

        if (!data.messages || data.messages.length === 0) {

            const empty = document.createElement("p");

            empty.className = "empty-wishes";
            empty.textContent =
                "Jadilah yang pertama meninggalkan ucapan buat pengantin! ❤️";

            wishesList.appendChild(empty);

            return;
        }

       data.messages.forEach(function(wish) {
  const card = document.createElement("article");
  card.className = "wish-card";

  const message = document.createElement("p");
  message.className = "wish-message";
  message.textContent = wish.message;

  const name = document.createElement("div");
  name.className = "wish-signature";
  name.textContent = "— " + wish.name;

  card.append(message, name);
  wishesList.appendChild(card);
});

    };

    script.onerror = function () {
        console.error("Gagal memanggil Google Apps Script.");

        cleanup();

        wishesList.textContent =
            "Ucapan tidak dapat dimuatkan buat masa ini.";

    };

    script.src =
        WISHES_URL +
        "?callback=" + callbackName +
        "&t=" + Date.now();

    document.body.appendChild(script);

}

// Muatkan ucapan apabila halaman dibuka
loadWishes();

// Refresh senarai ucapan setiap 60 saat
setInterval(loadWishes, 60000);

    /* =====================================
       7. KONSOL STATUS
    ===================================== */

    console.log(
        "PUBG WEDDING INVITATION BERJAYA DIMUATKAN!"
    );

    console.log("Selamat datang ke Misi Cinta!");

});
