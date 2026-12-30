// DOM-i elemendid, mille väärtusi me hiljem muudame
const fullName = document.querySelector('.info h2'); // Nimi
const occupation = document.querySelector('.occupation'); // Amet
const age = document.querySelector('.age'); // Vanus
const nationality = document.querySelector('.nationality'); // Rahvus
const gender = document.querySelector('.gender'); // Sugu
const mail = document.querySelector('.mail'); // E-post
const number = document.querySelector('.number'); // Telefon
const address = document.querySelector('.aadress'); // Aadress
const aboutMeText = document.querySelector('.about-me-text'); // Minust
const experienceBlock = document.querySelector('.experience'); // Töökogemus
const educationBlock = document.querySelector('.education'); // Haridus
const skillsList = document.querySelector('.skills-list'); // Oskused
const certsList = document.querySelector('.certs'); // Sertifikaadid

// Kui leht on laetud, täidame andmed JSON-failist
window.onload = () => {
    // Laadime JSON-andmed
    fetch('profile.json')
        .then(response => response.json())
        .then(data => {

            // Täidame HTML-i elemendid vastavate andmetega
            fullName.textContent = data.first_name + ' ' + data.last_name;
            occupation.textContent = data.occupation;
            age.textContent = data.age;
            nationality.textContent = data.nationality;
            gender.textContent = data.gender;
            mail.textContent = data.contact.email;
            number.textContent = data.contact.phone;
            address.textContent = data.contact.address;
            aboutMeText.textContent = data.about_me;

            // Täidame töökogemuse
            for (let i = 0; i < data.experience.length; i++) {
                let article = document.createElement('article');
                article.classList.add('job');

                let years = document.createElement('div');
                years.classList.add('job-years');
                years.textContent = data.experience[i].years;

                let description = document.createElement('div');
                description.classList.add('job-description');

                let title = document.createElement('h3');
                title.textContent = data.experience[i].title;

                let company = document.createElement('p');
                company.classList.add('company');
                company.textContent = data.experience[i].company;

                let text = document.createElement('p');
                text.textContent = data.experience[i].description;

                description.appendChild(title);
                description.appendChild(company);
                description.appendChild(text);

                article.appendChild(years);
                article.appendChild(description);

                experienceBlock.appendChild(article);
            }

            // Täidame hariduse
            for (let i = 0; i < data.education.length; i++) {
                let article = document.createElement('article');
                article.classList.add('school');

                let years = document.createElement('div');
                years.classList.add('school-years');
                years.textContent = data.education[i].years;

                let description = document.createElement('div');
                description.classList.add('school-description');

                let title = document.createElement('h3');
                title.textContent = data.education[i].title;

                let place = document.createElement('p');
                place.classList.add('school-place');
                place.textContent = data.education[i].school;

                let text = document.createElement('p');
                text.textContent = data.education[i].description;

                description.appendChild(title);
                description.appendChild(place);
                description.appendChild(text);

                article.appendChild(years);
                article.appendChild(description);

                educationBlock.appendChild(article);
            }

            // Täidame oskused
            for (let i = 0; i < data.skills.length; i++) {
                let li = document.createElement('li');
                li.textContent = data.skills[i];
                skillsList.appendChild(li);
            }

            // Täidame sertifikaadid
            for (let i = 0; i < data.certifications.length; i++) {
                let li = document.createElement('li');
                li.classList.add('certificates');

                let icon = document.createElement('i');
                icon.classList.add('fa-solid', 'fa-file-arrow-down');

                let overview = document.createElement('div');
                overview.classList.add('cert-overview');

                let title = document.createElement('h3');
                title.classList.add('cert-lesser-title');
                title.textContent = data.certifications[i].title;

                let text = document.createElement('p');
                text.textContent = data.certifications[i].school + ', ' + data.certifications[i].year;

                overview.appendChild(title);
                overview.appendChild(text);

                li.appendChild(icon);
                li.appendChild(overview);

                certsList.appendChild(li);
            }
        });
}
