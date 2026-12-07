let reagheyBio = "del";

function reaghSkeeallyn (r, dS, teksShirrey) {
    if (r) reagheyBio = r;
    switch (reagheyBio) {
        case "llh":
            naightyn = naightyn.sort((s1, s2) => s1.lhuirid - s2.lhuirid);
            break;
        case "lhl":
            naightyn = naightyn.sort((s1, s2) => s2.lhuirid - s1.lhuirid);
            break;
        case "del":
            naightyn = naightyn.sort((s1, s2) => new Date(s1.daayt) - new Date(s2.daayt));
            break;
        case "dle":
            naightyn = naightyn.sort((s1, s2) => new Date(s2.daayt) - new Date(s1.daayt));
            break;
        case "haz":
            naightyn = naightyn.sort((s1, s2) => s1.ennym.replace("'", "") > s2.ennym.replace("'", "") ? 1 : -1);
            break;
        case "hza":
            naightyn = naightyn.sort((s1, s2) => s1.ennym.replace("'", "") > s2.ennym.replace("'", "") ? -1 : 1);
            break;
    };
    resetDivSkeeallyn(dS, teksShirrey);
};