let shirrey = false;
let shollanit = false;
let translationShollanit = false;
let audioShollanit = false;
let audioBio = new Audio();
    audioBio.id = "audio-bio";
    audioBio.controls = true;
let favouritesShollanit = false;
let focklynOoilley = 0;
let strFocklynOoilley = "";
let altHeese = false;

document.onkeydown = t => {
    if (t.key === "Alt") altHeese = true;
};
document.onkeyup = t => {
    if (t.key === "Alt") altHeese = false;
};

function resetDivSkeeallyn (dS, tS) {
    if (!tS) shirrey = false;
    focklynOoilley = 0;
    if (!dS) dS = document.getElementById("div-skeeallyn");
        dS.textContent = "";
    let tSRegEx = "";
    if (tS) {
        RegExp.dean = function(str) {
            return str.replace(/([.?*+^$[\]\\(){}|-])/g, "\\$1");
        };
        tSRegEx = new RegExp(RegExp.dean(tS), 'gi');
    };
    const crooGaelg = (d, g) => {
        const gaelg = document.createElement('p');
            gaelg.classList.add("gaelg");
            if (tS && g.toLowerCase().includes(tS.toLowerCase())) {
                let deanyn = g.match(tSRegEx);
                let coipG = g.split(tSRegEx);
                // make search more efficient!
                let earrooCoipG = 0;
                let ayrnyn = [];
                for (let i = 0; i < coipG.length * 2 - 1; i++) {
                    let ayrn;
                    if (i % 2) {
                        ayrn = document.createElement("span");
                            ayrn.classList.add("fockle-deanagh");
                            ayrn.textContent = deanyn[earrooCoipG - 1];
                        ayrnyn.push(ayrn);
                    } else {
                        ayrn = document.createTextNode(coipG[earrooCoipG]);
                        ayrnyn.push(ayrn);
                        earrooCoipG++;
                    }
                    gaelg.append(...ayrnyn);
                };
            } else gaelg.textContent = g;
        d.append(gaelg);
        strFocklynOoilley += gaelg.textContent;
        return typeof g === "object" ? g.length : g.split(" ").length;
    };
    const crooBaarle = (b, sb) => {
        const baarle = document.createElement('p');
            baarle.classList.add("baarle");
            baarle.textContent = b;
        sb.append(baarle);
        return typeof b === "object" ? b.length : b.split(" ").length;
    };
    for (let i = 0; i < naightyn.length; i++) {
        const dean = naightyn[i];
        const divSkeeal = document.createElement('div');
            divSkeeal.classList.add("div-skeeal");
            divSkeeal.addEventListener("click", taghyrt => {
                document.body.style.overflowY = "hidden";
                const sS = document.getElementById("saagh-skeeal");
                sS.style.top = `${window.scrollY}px`;
                sS.style.visibility = "visible";
                const bunAyrnyn = [...taghyrt.target.children];
                const ayrnyn = bunAyrnyn.map(a => a.cloneNode(true));
                ayrnyn[0].addEventListener("click", t => {
                    t.stopPropagation();
                    t.target.classList.toggle("rollage-sauit");
                    const saaghShare = document.getElementById("saagh-share");
                        saaghShare.style.visibility = "visible";
                    const teksSaaghShare = saaghShare.firstElementChild.lastElementChild;
                    if (localStorage.getItem(dean.id)) {
                        localStorage.removeItem(dean.id);
                        teksSaaghShare.textContent = "Story removed from favourites."
                    } else {
                        localStorage.setItem(dean.id, JSON.stringify(dean));
                        teksSaaghShare.textContent = "Story added to favourites.";
                    };
                    console.log(localStorage);
                });
                sS.prepend(ayrnyn[0]);
                for (let i = 1; i < ayrnyn.length - 2; i++) {
                    sS.append(ayrnyn[i]);
                }
                sS.append(saaghGaelg);
                let indexAudioDiv = -1;
                let indexTransDiv = - 1;
                for (let i = 4; i < ayrnyn.length; i++) {
                    if (ayrnyn[i].classList.contains("div-sheean")) indexAudioDiv = i;
                    if (ayrnyn[i].classList.contains("translation")) indexTransDiv = i;
                };
                if (indexAudioDiv > -1) {
                    ayrnyn[indexAudioDiv].style.display = "flex";
                    audioBio.src = ayrnyn[indexAudioDiv].id;
                    ayrnyn[indexAudioDiv].append(audioBio);
                    sS.append(ayrnyn[indexAudioDiv]);
                };
                if (indexTransDiv > -1) {
                    ayrnyn[indexTransDiv].style.display = "block";
                    ayrnyn[indexTransDiv].addEventListener("click", t => {
                        t.stopPropagation();
                        t.target.classList.toggle("foshlit");
                        ayrnyn[indexTransDiv + 1].classList.toggle("follit");
                        t.target.textContent = t.target.textContent == `- hide translation -` ? `- show translation -` : `- hide translation -`;
                    });
                    sS.append(ayrnyn[indexTransDiv], ayrnyn[indexTransDiv + 1]);
                };
            });
                const saaghIcons = document.createElement("div");
                    saaghIcons.id = "saagh-icons";
                const rollage = document.createElement("div");
                    rollage.classList.add("rollage");
                    if (localStorage.getItem(dean.id)) rollage.classList.add("rollage-sauit");
                    rollage.addEventListener("click", t => {
                        t.stopPropagation();
                        t.target.classList.toggle("rollage-sauit");
                        const saaghShare = document.getElementById("saagh-share");
                            saaghShare.style.visibility = "visible";
                        const teksSaaghShare = saaghShare.firstElementChild.lastElementChild;
                        if (localStorage.getItem(dean.id)) {
                            localStorage.removeItem(dean.id);
                            teksSaaghShare.textContent = "Story removed from favourites."
                        } else {
                            localStorage.setItem(dean.id, JSON.stringify(dean));
                            teksSaaghShare.textContent = "Story added to favourites.";
                        };
                        console.log(localStorage);
                    });
                saaghIcons.append(rollage);
                if (dean.baarle) {
                    const chyndaaysIcon = document.createElement("div");
                        chyndaaysIcon.classList.add("icon", "chyndaays-icon");
                        chyndaaysIcon.textContent = "\u2713 Translation";
                    saaghIcons.append(chyndaaysIcon);
                };
                if (dean.sheean) {
                    const sheeanIcon = document.createElement("div");
                        sheeanIcon.classList.add("icon", "sheean-icon");
                        sheeanIcon.textContent = "\u2713 Audio";
                    saaghIcons.append(sheeanIcon);
                };
                const scryssit = typeof dean.gaelg == "object" ? dean.gaelg.some(g => g.includes("\u2585")) : dean.gaelg.includes("\u2585");
                if (scryssit) {
                    const scryssitIcon = document.createElement("div");
                        scryssitIcon.classList.add("icon", "scryssit-icon");
                        scryssitIcon.textContent = "Redacted";
                    saaghIcons.append(scryssitIcon);
                };
            divSkeeal.append(saaghIcons);
            if (dean.caslys) {
                const saaghCaslysSkeeal = document.createElement("div");
                    saaghCaslysSkeeal.classList.add("saagh-caslys-skeeal");
                    const caslysSkeeal = document.createElement("img");
                        caslysSkeeal.classList.add("caslys-skeeal");
                        caslysSkeeal.src = dean.caslys;
                    saaghCaslysSkeeal.append(caslysSkeeal);
                divSkeeal.append(saaghCaslysSkeeal);
                divSkeeal.style.gridRow = "span 2";
            };
                const ennym = document.createElement('h3');
                    ennym.classList.add("ennym");
                    ennym.textContent = dean.ennym.toUpperCase();
                    divSkeeal.append(ennym);
                    const saaghMynphointyn = document.createElement("div");
                        saaghMynphointyn.classList.add("saagh-mynphointyn");
                    const daayt = document.createElement("p");
                        daayt.classList.add("daayt");
                        daayt.textContent = dean.daayt + ", ";
                    const lhuirid = document.createElement("p");
                        lhuirid.classList.add("lhuirid");
                    saaghMynphointyn.append(daayt, lhuirid);
            divSkeeal.append(saaghMynphointyn);
            let coonteyLhuirid = 0;
            if (dean.foEnnym) {
                const foEnnym = document.createElement('h4');
                    foEnnym.classList.add("fo-ennym");
                    foEnnym.textContent = dean.foEnnym;
                divSkeeal.append(foEnnym);
            };
            const saaghGaelg = document.createElement("div");
                saaghGaelg.classList.add("saagh-gaelg");
            const roieCrooGaelg = g => coonteyLhuirid += crooGaelg(saaghGaelg, g);
            typeof dean.gaelg === "object" ? dean.gaelg.forEach(g => roieCrooGaelg(g)) : roieCrooGaelg(dean.gaelg);
            lhuirid.textContent = coonteyLhuirid + " Manx words";
            if (!naightyn[i].lhuirid) naightyn[i].lhuirid = coonteyLhuirid;
            focklynOoilley += coonteyLhuirid;
            if (dean.sheean) {
                const divSheean = document.createElement("div");
                    divSheean.id = dean.sheean;
                    divSheean.classList.add("div-sheean");
                    const sheeanEc = document.createElement("div");
                        sheeanEc.classList.add("sheean-ec");
                        sheeanEc.textContent = `Read by ${dean.sheeanEc}`;
                    divSheean.append(sheeanEc);
                divSkeeal.append(divSheean);
            };
            if (dean.baarle && Object.keys(dean.baarle).length) {
                const translation = document.createElement("div");
                    translation.classList.add("translation");
                    translation.textContent = `- show translation -`;
                divSkeeal.append(translation);
                const saaghBaarle = document.createElement("div");
                    saaghBaarle.classList.add("saagh-baarle", "follit");
                    const chyndaaysEc = document.createElement("div");
                        chyndaaysEc.classList.add("chyndaays-ec");
                        chyndaaysEc.textContent = `translation by ${dean.chyndaays}`;
                    saaghBaarle.append(chyndaaysEc);
                typeof dean.baarle === "object" ? dean.baarle.forEach(b => crooBaarle(b, saaghBaarle)) : crooBaarle(dean.baarle, saaghBaarle);
                divSkeeal.append(saaghBaarle);
            };
            dS.append(divSkeeal);
    };
};

function crooSkeeallyn (teksShirrey = "") {
    const saaghShare = document.createElement("div");
        saaghShare.id = "saagh-share";
        saaghShare.addEventListener("click", taghyrt => {
            saaghShare.style.visibility = "hidden";
            teksSaaghShare.textContent = "";
        });
        const ayrnynSaaghShare = document.createElement("ayrnyn-saagh-share");
            ayrnynSaaghShare.id = "ayrnyn-saagh-share";
            const doonSaaghShare = document.createElement("div");
                doonSaaghShare.id = "doon-saagh-share";
                doonSaaghShare.textContent = "\u00D7";
            const teksSaaghShare = document.createElement("div");
                teksSaaghShare.id = "teks-saagh-share";
            ayrnynSaaghShare.append(doonSaaghShare, teksSaaghShare);
        saaghShare.append(ayrnynSaaghShare);
    const saaghSkeeal = document.createElement("div");
        saaghSkeeal.id = "saagh-skeeal";
        const dooneySaaghSkeeal = document.createElement("div");
            dooneySaaghSkeeal.id = "dooney-saagh-skeeal";
            dooneySaaghSkeeal.classList.add("cramman-back");
            dooneySaaghSkeeal.textContent = "\u2190 back";
            dooneySaaghSkeeal.addEventListener("click", taghyrt => {
                audioBio.pause();
                audioBio.currentTime = 0;
                saaghSkeeal.style.visibility = "hidden";
                saaghSkeeal.replaceChildren();
                saaghSkeeal.append(dooneySaaghSkeeal);
                document.body.style.overflowY = "auto";
            });
        saaghSkeeal.append(dooneySaaghSkeeal);
    document.body.append(saaghShare, saaghSkeeal);
    const divOoilley = document.createElement('div');
        divOoilley.id = "div-ooilley";
    const barMullagh = document.createElement("div");
        barMullagh.id = "bar-mullagh";
        const cheusthieSO = document.createElement("div");
            cheusthieSO.id = "cheusthie-so";
            const duillagLogo = document.createElement("img");
                duillagLogo.id = "duillag-logo";
                duillagLogo.src = "caslyssyn/logo.webp";
                duillagLogo.addEventListener("click", () => {
                    const duillagMychione = document.getElementById("duillag-mychione");
                    if (duillagMychione.style.visibility == "visible") {
                        const backMychione = document.getElementById("back-mychione");
                        backMychione.click();
                    };
                    if (saaghSkeeal.style.visibility == "visible") dooneySaaghSkeeal.click();
                });
            const kianglaghyn = document.createElement("div");
                kianglaghyn.id = "kianglaghyn";
                const mychione = document.createElement("div");
                    mychione.id = "mychione";
                    mychione.textContent = "About";
                    mychione.addEventListener("click", () => {
                        const duillagMychione = document.getElementById("duillag-mychione");
                        if (duillagMychione.style.visibility == "visible") return;
                        document.body.style.overflow = "hidden";
                        duillagMychione.style.top = `${window.scrollY}px`;
                        duillagMychione.style.visibility = "visible";
                    });
                const dict = document.createElement("div");
                    dict.id = "dictionary";
                    dict.textContent = "Dictionary";
                kianglaghyn.append(mychione);
            cheusthieSO.append(duillagLogo, kianglaghyn);
        barMullagh.append(cheusthieSO);
    document.body.append(barMullagh);
    const reaghey = document.createElement("div");
        reaghey.id = "reaghey";
        reaghey.textContent = "Sort by:"
    const divCrammanynReaghey = document.createElement("div");
    divCrammanynReaghey.id = "div-crammanyn-reaghey";
    const crooCrammanReaghey = (f, r) => {
        const crammanReaghey = document.createElement("button");
            crammanReaghey.classList.add("cramman-reaghey");
            crammanReaghey.textContent = f;
            crammanReaghey.onclick = () => reaghSkeeallyn(r, undefined, teksShirrey);
            divCrammanynReaghey.append(crammanReaghey);
    };
    crooCrammanReaghey("word count (lowest - highest)", "llh");
    crooCrammanReaghey("word count (highest - lowest)", "lhl");
    crooCrammanReaghey("date (earliest - latest)", "del");
    crooCrammanReaghey("date (latest - earliest)", "dle");
    crooCrammanReaghey("headline (a - z)", "haz");
    crooCrammanReaghey("headline (z - a)", "hza");
    const divEarrooyn = document.createElement("div");
        divEarrooyn.id = "div-earrooyn";
        const soieEarrooyn = () => {
            divEarrooyn.textContent = naightyn.length.toString().split("").reverse().map((e, i) => i > 0 && !(i % 3) ? e + "," : e).reverse().join("") + " stories over " + earrooBleeantyn + " years containing " + focklynOoilley.toString().split("").reverse().map((e, i) => i > 0 && !(i % 3) ? e + "," : e).reverse().join("") + " Manx words.";
        };
    const divShollaneyn = document.createElement("div");
        divShollaneyn.id = "div-shollaneyn";
    const shirrSkeeallyn = t => {
        shirrey = true;
        const teksShirrey = t.target.value.toLowerCase();
        naightyn = soieNaightyn();
        if (shollanit) {
            if (favouritesShollanit) naightyn = naightyn.filter(s => {
                for (let i = localStorage.length; i--; ) {
                    if (localStorage.getItem(s.id)) return s;
                };
            });
            if (translationShollanit) naightyn = naightyn.filter(s => !!s.baarle);
            if (audioShollanit) naightyn = naightyn.filter(s => s.hasOwnProperty("sheean"));
        };
        naightyn = naightyn.filter(s => {
            let g = "";
            if (typeof s.gaelg === "object") s.gaelg.forEach(p => g += p);
            else g = s.gaelg;
            return g.toLowerCase().includes(teksShirrey.toLowerCase());
        });
        reaghSkeeallyn(null, undefined, teksShirrey);
        soieEarrooyn();
    };
    const sholl = e => {
        const kishtaghynCheck = [...document.getElementsByClassName("shollane-check")];
        let bleeantyn = [];
        if (e.target.id.includes("blein")) {
            if (altHeese) {
                if (kishtaghynCheck.filter(k => k.id.includes("blein") && k.checked).length > 1) {
                    kishtaghynCheck.forEach(k => {
                        if (k.id.includes("blein")) k.checked = false;
                        e.target.checked = true;
                    });
                } else kishtaghynCheck.forEach(k => {
                    if (k.id.includes("blein")) k.checked = true;
                });
            };
        };
        kishtaghynCheck.forEach(k => {
            if (k.checked && k.id.includes("blein")) bleeantyn.push(k.id.substring(15));
        });
        if (!bleeantyn.length) {
            e.target.checked = true;
            return;
        };
        shollanit = !kishtaghynCheck.every(k => !k.checked);
        favouritesShollanit = document.getElementById("shollane-favourites").checked;
        translationShollanit = document.getElementById("shollane-translation").checked;
        audioShollanit = document.getElementById("shollane-audio").checked;
        naightyn = soieNaightyn(bleeantyn);
        if (favouritesShollanit) if (favouritesShollanit) naightyn = naightyn.filter(s => {
            for (let i = localStorage.length; i--; ) {
                if (localStorage.getItem(s.id)) return s;
            };
        });
        if (translationShollanit) naightyn = naightyn.filter(s => !!s.baarle);
        if (audioShollanit) naightyn = naightyn.filter(s => s.hasOwnProperty("sheean"));
        const teksShirrey = document.getElementById("shollane-shirrey").value.toLowerCase();
        if (shirrey) naightyn = naightyn.filter(s => {
            let g = "";
            if (typeof s.gaelg === "object") s.gaelg.forEach(p => g += p);
            else g = s.gaelg;
            return g.toLowerCase().includes(teksShirrey.toLowerCase());
        });
        reaghSkeeallyn(null, undefined, shirrey ? teksShirrey : undefined);
        soieEarrooyn();
    };
    const crooShollane = (s, e, blein) => {
        const shollane = document.createElement("input");
            shollane.type = s;
            shollane.id = `shollane-${e}${blein ? blein > 9 ? "-20" + blein : "-200" + blein : ""}`;
            shollane.classList.add("shollane");
        const lipaid = document.createElement("label");
            lipaid.classList.add(`lipaid-shollane-${e}`);
            lipaid.htmlFor = `shollane-${e}${blein ? blein > 9 ? "-20" + blein : "-200" + blein : ""}`;
        const saaghInput = document.createElement("div");
            saaghInput.classList.add("saagh-input");
            saaghInput.append(shollane, lipaid);
        switch (s) {
            case "text":
                shollane.value = teksShirrey;
                shollane.oninput = shirrSkeeallyn;
                lipaid.textContent = "Search Manx for";
                divShollaneyn.append(lipaid, shollane);
                break;
            case "checkbox":
                shollane.classList.add("shollane-check");
                shollane.onchange = sholl;
                switch (e) {
                    case "translation":
                        saaghInput.classList.add("saagh-brash");
                        shollane.id = "shollane-translation";
                        shollane.classList.add("shollane-feature");
                        lipaid.textContent = "has " + e;
                        divShollaneynBrash.append(saaghInput);
                        break;
                    case "audio":
                        saaghInput.classList.add("saagh-brash");
                        shollane.id = "shollane-audio";
                        shollane.classList.add("shollane-feature");
                        lipaid.textContent = "has " + e;
                        divShollaneynBrash.append(saaghInput);
                        break;
                    case "favourites":
                        saaghInput.classList.add("saagh-brash");
                        shollane.id = "shollane-favourites";
                        shollane.classList.add("shollane-feature");
                        lipaid.textContent = e;
                        divShollaneynBrash.append(saaghInput);
                        break;
                    case "blein":
                        shollane.checked = true;
                        lipaid.textContent = `${blein > 9 ? "20" : "200"}` + blein;
                        divBleeantyn.append(saaghInput);
                        break;
                };
                break;
        };
    };
    crooShollane("text", "shirrey")
    const shollaneynCheck = document.createElement("div");
        shollaneynCheck.id = "div-shollaneyn-check";
    const divBleeantyn = document.createElement("div");
        divBleeantyn.id = "div-bleeantyn";
        const fysBleeantyn = document.createElement("div");
            fysBleeantyn.id = "fys-bleeantyn";
            fysBleeantyn.textContent = "alt/option click to select a single year";
    shollaneynCheck.append(document.createElement("hr"), divBleeantyn, document.createElement("hr"));
    divShollaneyn.append(shollaneynCheck);
    const divShollaneynBrash = document.createElement("div");
        divShollaneynBrash.id = "div-shollaneyn-brash";
    shollaneynCheck.append(divShollaneynBrash);
    crooShollane("checkbox", "audio");
    crooShollane("checkbox", "translation");
    crooShollane("checkbox", "favourites");
    for (let i = 0; i < earrooBleeantyn; i++) crooShollane("checkbox", "blein", i + 1);
    divBleeantyn.append(fysBleeantyn);
    divOoilley.append(divEarrooyn, divShollaneyn, reaghey, divCrammanynReaghey);
    const divSkeeallyn = document.createElement("div");
        divSkeeallyn.id = "div-skeeallyn";
        reaghSkeeallyn(null, divSkeeallyn, teksShirrey);
    soieEarrooyn();
    divOoilley.append(divSkeeallyn);
    function crooCrammanMullagh () {
        const saaghCrammanMullagh = document.createElement("div");
            saaghCrammanMullagh.id = "saagh-cramman-mullagh";
            const crammanMullagh = document.createElement("div");
                crammanMullagh.id = "cramman-mullagh";
                crammanMullagh.classList.add("cramman-back");
                crammanMullagh.textContent = "back to top";
                crammanMullagh.addEventListener("click", t => {
                    window.scrollTo({
                        top: 0,
                        left: 0,
                        behavior: 'smooth'
                    });
                    t.target.blur();
                });
            saaghCrammanMullagh.append(crammanMullagh);
        divOoilley.append(saaghCrammanMullagh);
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                crammanMullagh.style.visibility = "visible";
                crammanMullagh.style.opacity = "1";
            } else {
                crammanMullagh.style.visibility = "hidden";
                crammanMullagh.style.opacity = "0";
            };
        });
    };
    crooCrammanMullagh();
    document.body.append(divOoilley);
    if (shirrey) {
        const shollaneShirrey = document.getElementById("shollane-shirrey");
        shollaneShirrey.focus();
    };
};
crooSkeeallyn();
// console.log(strFocklynOoilley);
// const copyContent = async () => {
//     try {
//       await navigator.clipboard.writeText(strFocklynOoilley);
//       console.log('Content copied to clipboard');
//     } catch (err) {
//       console.error('Failed to copy: ', err);
//     }
//   };
//   copyContent();
