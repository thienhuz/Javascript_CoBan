console.log("video 41");
const ages = [10, 20, 30, 25, 12, 19];
const agesX2 = ages.map((value) => value * 2);

const agesGreatThan18 = ages.filter((value) => {
    return value > 18;
});
console.log(ages);
console.log(agesX2);
console.log(agesGreatThan18);