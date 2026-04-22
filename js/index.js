let country = "Guatemala"
let answer = document.getElementById("Countryoption")

if (country === "Guatemala"){
    answer.textContent = "The typical food from guatemala are: los tamales"
}else if(country === "El salvador"){
    answer.textContent = "the typical food from el salvador are: las pupusas"
}else if(country === "Honduras"){
    answer.textContent = "The typical food from honduras are: las baleadas"
}else if(country === "Nicaragua"){
    answer.textContent = "The typical food from nicaragua is: gallo pinto"
}else if(country === "Costa rica"){
    answer.textContent = "The typical food from costa rica is: gallo pinto"
}else{
    answer.textContent = "This country is not in the list"
}