(function crooDuillagMychione () {
    const aboutText = [
        `Over 14 years from 2001 to 2014, Dr Brian Stowell RBV TH translated over 1,763* news stories ("naightyn") into Manx. This site is a repository of those stories made available as a language learning resource, but also as a memorial to Dr Stowell and a means of preserving the enormous body of written Manx language he produced over the years.`,
        `The stories contain over 200,000 Manx words that relate to modern social issues. As such, they particularly complement modern studies of Manx language as they relate to GCSE and A Level topics.`,
        `The stories can be organised according to length, date, or alphabetically by headline. The Manx language of the stories can be searched for any word, and the stories can be filtered by the year they were published.`,
        'Dr Stowell wrote his own translations for some of the stories; however, these are in the minority. Work is underway to provide translations of the other stories. Where a story has a translation, the name of the translator is indicated. Stories with translations can be quickly identified using the "has translation" filter.',
        'Similarly, a few stories have accompanying audio where the story was read directly by Dr Stowell himself at the time the story was published. Stories with audio recordings can be quickly identified using the "has audio" filter.',
        `As this site is a language learning tool and not a public record, some stories have been redacted where they contain the names of individuals, or where they contain details considered inappropriate for language learning purposes at all ages.`,
        ``,
        `* Not all stories are currently available on the site, but more are being added all the time as we process them. The home screen shows how many stories we have presently processed.`
    ];
    const duillagMychione = document.createElement("div");
        duillagMychione.id = "duillag-mychione";
    const backMychione = document.createElement("div");
        backMychione.id = "back-mychione";
        backMychione.classList.add("cramman-back");
        backMychione.textContent = "\u2190 back";
        backMychione.addEventListener("click", taghyrt => {
            duillagMychione.style.visibility = "hidden";
            document.body.style.overflowY = "auto";
        });
    const saaghMychioneLogo = document.createElement("div");
        saaghMychioneLogo.id = "saagh-mychione-logo";
        const mychioneLogo = document.createElement("img");
            mychioneLogo.id = "mychione-logo";
            mychioneLogo.src = "caslyssyn/mychione-logo.webp";
        const mychioneLogoTeks = document.createElement("div");
            mychioneLogoTeks.id = "mychione-logo-teks";
            mychioneLogoTeks.textContent = "Naightyn Vrian";
        saaghMychioneLogo.append(mychioneLogo, mychioneLogoTeks);
    const saaghCaslys = document.createElement("div");;
        saaghCaslys.id = "saagh-caslys-mychione";
            const figMychione = document.createElement("figure");
                figMychione.id = "fig-mychione";
                const caslys = document.createElement("img");
                    caslys.id = "caslys-mychione";
                    caslys.src = "caslyssyn/Stowell.webp";
                    caslys.alt = "Picture of Dr Brian Stowell";
                const figMychioneCaption = document.createElement("figcaption");
                    figMychioneCaption.textContent = "Dr Brian Stowell";
                figMychione.append(caslys, figMychioneCaption);
            saaghCaslys.append(figMychione);
    const saaghTeks = document.createElement("div");
        saaghTeks.id = "saagh-teks-mychione";
        for (let i = 0; i < aboutText.length; i++) {
            const teksDiv = document.createElement("p");
                teksDiv.classList.add("mychione-teks-p");
                teksDiv.textContent = aboutText[i];
                if (i == 3) saaghTeks.append(saaghCaslys);
                if (i == aboutText.length - 1) teksDiv.style.fontSize = ".9rem";
            saaghTeks.append(teksDiv);
        };
        duillagMychione.append(backMychione, saaghMychioneLogo, saaghTeks);
    document.body.append(duillagMychione);
})();