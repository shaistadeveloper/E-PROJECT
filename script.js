function showSection(id){
    var sections=document.querySelectorAll(".section");
    sections.forEach(function(sec){
        sec.classList.remove("active");
    });
    var target=document.getElementById(id);
    if(target){
        target.classList.add("active");
        window.scrollTo(0,0);
    } else {
        console.warn("Section ID not found: "+id);
    }
}

function searchVirus(){
    var input=document.getElementById("searchBox");
    var result=document.getElementById("result");
    if(!input || !result) return;
    var query=input.value.toLowerCase().trim();
    switch(query){
        case "covid":
        case "covid-19":
            result.innerHTML="<b>COVID-19:</b> Symptoms: Fever, cough, breathing problems. Prevention: Mask, vaccination.";
            break;
        case "dengue":
            result.innerHTML="<b>Dengue:</b> Spread by mosquito. Symptoms: Fever, headache. Prevention: Avoid standing water.";
            break;
        case "monkeypox":
            result.innerHTML="<b>Monkeypox:</b> Spread by contact. Symptoms: Rash, fever. Prevention: Hygiene.";
            break;
        default:
            result.innerHTML="Virus not found.";
    }
}