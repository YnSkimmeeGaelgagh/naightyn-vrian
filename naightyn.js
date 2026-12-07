let earrooBleeantyn = 0;
function soieNaightyn (bleeantyn = ["2001", "2002", "2003", "2004", "2005", "2006", "2007", "2008", "2009", "2010", "2011", "2012", "2013", "2014"]) {
    let objNaightyn = {
        2001: naightyn2001.filter(n => n.jeeaghitEr && !n.follit),
        2002: naightyn2002.filter(n => n.jeeaghitEr && !n.follit),
        2003: naightyn2003.filter(n => n.jeeaghitEr && !n.follit),
        // 2004: naightyn2004.filter(n => n.jeeaghitEr && !n.follit),
        // 2005: naightyn2005.filter(n => n.jeeaghitEr && !n.follit),
        // 2006: naightyn2006.filter(n => n.jeeaghitEr && !n.follit),
        // 2007: naightyn2007.filter(n => n.jeeaghitEr && !n.follit),
        // 2008: naightyn2008.filter(n => n.jeeaghitEr && !n.follit),
        // 2009: naightyn2009.filter(n => n.jeeaghitEr && !n.follit),
        // 2010: naightyn2010.filter(n => n.jeeaghitEr && !n.follit),
        // 2011: naightyn2011.filter(n => n.jeeaghitEr && !n.follit),
        // 2012: naightyn2012.filter(n => n.jeeaghitEr && !n.follit),
        // 2013: naightyn2013.filter(n => n.jeeaghitEr && !n.follit),
        // 2014: naightyn2014.filter(n => n.jeeaghitEr && !n.follit)
    };
    let arrNaightyn = [];
    Object.entries(objNaightyn).forEach(b => {
        if (bleeantyn.includes(b[0]) && b[1].length) arrNaightyn.push(b[1]);
    });
    earrooBleeantyn = arrNaightyn.length;
    return arrNaightyn.flat(Infinity);
};
let naightyn = soieNaightyn();

let fockleyrGarroo = new Set();
for (let i = 0; i < naightyn.length; i++) {
    let focklyn = [];
    if (typeof naightyn[i].gaelg === "object") focklyn = naightyn[i].gaelg.concat()[0].split(" ");
    else focklyn = naightyn[i].gaelg.split(" ");
    for (let j = 0; j < focklyn.length; j++) {
        let cel = /[".,()%£0123456789]/g;
        focklyn[j] = focklyn[j].replaceAll(cel, "");
        fockleyrGarroo.add(focklyn[j].toLowerCase());
    };
};
console.log([...fockleyrGarroo].sort());
