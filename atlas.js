const countriesList = document.getElementById("countries-list");
const continent = document.getElementById("continent");
const modalBody = document.getElementById("modal-body-content");
const modal = new bootstrap.Modal(document.getElementById("one-country"));

function loadCountries(region) {
    countriesList.innerHTML = "";
    fetch(`https://restcountries.com/v3.1/region/${region}`)
    .then(res => res.json())
    .then(data => {
        data.forEach((country) => {
            //console.log(country);
            const capital = country.capital ? country.capital[0] : "N/A";
            const population = country.population ? country.population.toLocaleString('cs-CZ') : "N/A";
            const area = country.area ? country.area.toLocaleString('cs-CZ') : "N/A";
            const languages = country.languages ? Object.values(country.languages).join(", ") : "N/A";
            const currencies = country.currencies ? Object.keys(country.currencies).join(", ") : "N/A";
            
            let blockCountry = `
                <div class="col-6 col-sm-4 col-md-3 col-lg-2 mb-4">
                    <div class="card country-card">
                        <img class="card-img-top" src="${country.flags.png}" alt="Vlajka ${country.name.common}" />
                        <div class="card-body">
                            <h4 class="card-title"><a href="#">${country.translations.ces.common}</a></h4>
                            <div class="country-info">
                                <p><b>Hlavní město:</b> ${capital}</p>
                                <p><b>Populace:</b> ${population}</p>
                                <p><b>Rozloha:</b> ${area} km²</p>
                                <p><b>Jazyky:</b> ${languages}</p>
                                <p><b>Měna:</b> ${currencies}</p>
                            </div>
                            <p><button class="btn btn-detail btn-sm text-white" 
                                data-name="${country.name.common}">Více informací</button></p>
                        </div>
                    </div>                                        
                </div>            
            `;
            countriesList.innerHTML += blockCountry;
        });
        document.querySelectorAll('button[data-name]').forEach(button => {
            button.addEventListener('click', () => {
                const countryName = button.getAttribute('data-name');
                modalBody.innerHTML = '<p>Načítám informace o státě…</p>';
                modal.show();
                fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
                .then(res => res.json())
                .then(data => {
                    const country = data[0];
                    const countryTitle = country.translations?.ces?.common || country.name.common;
                    const capital = country.capital ? country.capital[0] : "N/A";
                    const timezone = country.timezones ? country.timezones.join(", ") : "N/A";
                    const continent = country.continents ? country.continents.join(", ") : "N/A";
                    const region = country.region || "N/A";
                    const subregion = country.subregion || "N/A";
                    const car = country.car ? country.car.side : "N/A";
                    const capitalCoordinates = country.capitalInfo?.latlng ? country.capitalInfo.latlng.join(", ") : "N/A";
                    const phoneCodes = country.idd ? `${country.idd.root || ""}${country.idd.suffixes ? country.idd.suffixes.join(", ") : ""}`.trim() : "N/A";
                    const borders = country.borders ? country.borders.join(", ") : "Žádné";
                    const startOfWeek = country.startOfWeek || "N/A";
                    const independent = country.independent === true ? "Ano" : country.independent === false ? "Ne" : "N/A";
                    const languages = country.languages ? Object.values(country.languages).join(", ") : "N/A";
                    const currencies = country.currencies ? Object.values(country.currencies).map(c => c.name).join(", ") : "N/A";
                    const population = country.population ? country.population.toLocaleString('cs-CZ') : "N/A";
                    const area = country.area ? country.area.toLocaleString('cs-CZ') : "N/A";
                    const latlng = country.latlng ? country.latlng.join(", ") : "N/A";
                    const flagSvg = country.flags?.svg || country.flags?.png || "";
                    
                    modalBody.innerHTML = `
                        <div class="mb-3 text-center">
                            ${flagSvg ? `<img src="${flagSvg}" alt="Vlajka ${countryTitle}" class="img-fluid rounded" style="max-height:120px; object-fit: contain;">` : ""}
                        </div>
                        <h4>${countryTitle}</h4>
                        <p><b>Originální název:</b> ${country.name.official}</p>
                        <p><b>Region:</b> ${region}</p>
                        <p><b>Subregion:</b> ${subregion}</p>
                        <p><b>Kontinent:</b> ${continent}</p>
                        <p><b>Hlavní město:</b> ${capital}</p>
                        <p><b>Souřadnice hlavního města:</b> ${capitalCoordinates}</p>
                        <p><b>Populace:</b> ${population}</p>
                        <p><b>Rozloha:</b> ${area} km²</p>
                        <p><b>Jazyky:</b> ${languages}</p>
                        <p><b>Měna:</b> ${currencies}</p>
                        <p><b>Telefonní kód:</b> ${phoneCodes}</p>
                        <p><b>Hranice se státy:</b> ${borders}</p>
                        <p><b>Začátek týdne:</b> ${startOfWeek}</p>
                        <p><b>Autem se jezdí:</b> ${car}</p>
                        <p><b>Časové zóny:</b> ${timezone}</p>
                        <p><b>Souřadnice země:</b> ${latlng}</p>
                        <p><b>Nezávislý stát:</b> ${independent}</p>
                    `;
                })
                .catch(error => {
                    modalBody.innerHTML = '<p>Informace se nepodařilo načíst.</p>';
                    console.log(`Nastala chyba: ${error}`);
                })
            });
        });                
    })
    .catch(error => {
        console.log(error);
    });
}


loadCountries("europe");

continent.addEventListener("change", function(event) {
    loadCountries(event.target.value);
});