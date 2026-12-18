// Telefonun dili Türkçe değilse sayfa İngilizce bölümle açılır (adreste #tr ya da #en yoksa).
if (!location.hash && !/^tr/i.test(navigator.language || "")) { var e = document.getElementById("en"); if (e) e.scrollIntoView(); }
