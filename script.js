const fullnameInput = document.getElementById('fullname');
const titleInput = document.getElementById('title');
const locationInput = document.getElementById('location');
const ageInput = document.getElementById('age');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const socialInput = document.getElementById('social');
const otherContactInput = document.getElementById('othercontact');
const skillsInput = document.getElementById('skills');
const qualitiesInput = document.getElementById('qualities');
const languagesInput = document.getElementById('languages');
const recommendationsInput = document.getElementById('recommendations');
const aboutInput = document.getElementById('about');
const resumeDiv = document.getElementById('resume');

let experiences = [];
let educations = [];

const expContainer = document.getElementById('experience-container');
const eduContainer = document.getElementById('education-container');

function loadExperiences() {
    const items = document.querySelectorAll('#experience-container .exp-item');
    experiences = [];
    items.forEach(item => {
        const period = item.querySelector('.exp-period')?.value || '';
        const company = item.querySelector('.exp-company')?.value || '';
        const desc = item.querySelector('.exp-desc')?.value || '';
        experiences.push({ period, company, desc });
    });
}

function loadEducations() {
    const items = document.querySelectorAll('#education-container .edu-item');
    educations = [];
    items.forEach(item => {
        const degree = item.querySelector('.edu-degree')?.value || '';
        const desc = item.querySelector('.edu-desc')?.value || '';
        educations.push({ degree, desc });
    });
}

function updateArrays() {
    loadExperiences();
    loadEducations();
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function renderResume() {
    updateArrays();
    
    const fullname = fullnameInput.value.trim() || 'АТЫ-ЖОНУ';
    const title = titleInput.value.trim() || 'КЕСИБИ';
    const location = locationInput.value.trim() || '';
    const age = ageInput.value.trim() || '';
    const phone = phoneInput.value.trim() || '';
    const email = emailInput.value.trim() || '';
    const social = socialInput.value.trim() || '';
    const otherContact = otherContactInput.value.trim() || '';
    
    let topInfoHtml = '';
    if (location || age) {
        topInfoHtml = '<div class="top-info">';
        if (location) topInfoHtml += '<div>' + escapeHtml(location) + '</div>';
        if (age) topInfoHtml += '<div>Возраст: ' + escapeHtml(age) + '</div>';
        topInfoHtml += '</div>';
    }
    
    let contactsHtml = '';
    if (phone || email || social || otherContact) {
        contactsHtml = '<div class="contact-line">';
        if (phone) contactsHtml += '<span>' + escapeHtml(phone) + '</span>';
        if (email) contactsHtml += '<span>' + escapeHtml(email) + '</span>';
        if (social) contactsHtml += '<span>' + escapeHtml(social) + '</span>';
        if (otherContact) contactsHtml += '<span>' + escapeHtml(otherContact) + '</span>';
        contactsHtml += '</div>';
    }
    
    let skillsHtml = '';
    const skillsRaw = skillsInput.value.trim();
    if (skillsRaw) {
        const lines = skillsRaw.split('\n');
        skillsHtml = '<div class="skills-list">';
        lines.forEach(line => {
            if (line.trim()) {
                skillsHtml += '<div class="skill-item">• ' + escapeHtml(line.trim()) + '</div>';
            }
        });
        skillsHtml += '</div>';
    }
    
    let qualitiesHtml = '';
    const qualitiesRaw = qualitiesInput.value.trim();
    if (qualitiesRaw) {
        const items = qualitiesRaw.split('\n').filter(l => l.trim());
        qualitiesHtml = '<div class="qualities-list">';
        items.forEach(q => {
            qualitiesHtml += '<div class="quality-tag">' + escapeHtml(q.trim()) + '</div>';
        });
        qualitiesHtml += '</div>';
    }
    
    let languagesHtml = '';
    const languagesRaw = languagesInput.value.trim();
    if (languagesRaw) {
        languagesHtml = '<div class="skill-item">' + escapeHtml(languagesRaw.replace(/\n/g, ', ')) + '</div>';
    }
    
    let expHtml = '';
    if (experiences.length) {
        expHtml = experiences.map(exp => {
            return '<div class="exp-entry">' +
                '<div class="exp-period">' + escapeHtml(exp.period || 'Мезгили көрсөтүлө элек') + '</div>' +
                '<div class="exp-company">' + escapeHtml(exp.company || 'Компания') + '</div>' +
                '<div class="exp-desc">' + escapeHtml(exp.desc || 'Милдеттери') + '</div>' +
                '</div>';
        }).join('');
    } else {
        expHtml = '<div>Тажрыйба көрсөтүлө элек</div>';
    }
    
    let eduHtml = '';
    if (educations.length) {
        eduHtml = educations.map(edu => {
            return '<div class="edu-entry">' +
                '<div class="edu-degree">' + escapeHtml(edu.degree || 'Адистик') + '</div>' +
                '<div class="edu-desc">' + escapeHtml(edu.desc || '') + '</div>' +
                '</div>';
        }).join('');
    } else {
        eduHtml = '<div>Билим көрсөтүлө элек</div>';
    }
    
    const recommendations = recommendationsInput.value.trim() || '';
    const about = aboutInput.value.trim() || '';
    
    const finalHtml = 
        '<div class="resume-name">' + escapeHtml(fullname) + '</div>' +
        '<div class="resume-title">' + escapeHtml(title) + '</div>' +
        topInfoHtml +
        '<div class="section">' +
        '   <div class="section-title">Контакты</div>' +
        '   ' + contactsHtml +
        '</div>' +
        '<div class="two-columns">' +
        '   <div class="col">' +
        '       <div class="section">' +
        '           <div class="section-title">Навыки</div>' +
        '           ' + skillsHtml +
        '       </div>' +
        '       <div class="section">' +
        '           <div class="section-title">Качества</div>' +
        '           ' + qualitiesHtml +
        '       </div>' +
        '       <div class="section">' +
        '           <div class="section-title">Языки</div>' +
        '           ' + languagesHtml +
        '       </div>' +
        '   </div>' +
        '   <div class="col">' +
        '       <div class="section">' +
        '           <div class="section-title">Опыт работы</div>' +
        '           ' + expHtml +
        '       </div>' +
        '       <div class="section">' +
        '           <div class="section-title">Образование</div>' +
        '           ' + eduHtml +
        '       </div>' +
        '   </div>' +
        '</div>';
    
    let bottomHtml = '';
    if (recommendations) {
        bottomHtml += '<div class="section">' +
            '<div class="section-title">Рекомендации</div>' +
            '<div class="recommend-text">' + escapeHtml(recommendations.replace(/\n/g, '<br>')) + '</div>' +
            '</div>';
    }
    
    if (about) {
        bottomHtml += '<div class="section">' +
            '<div class="section-title">О себе / Хобби</div>' +
            '<div class="about-text">' + escapeHtml(about.replace(/\n/g, '<br>')) + '</div>' +
            '</div>';
    }
    
    resumeDiv.innerHTML = finalHtml + bottomHtml;
}

function attachExpEvents() {
    const items = document.querySelectorAll('#experience-container .exp-item');
    items.forEach(item => {
        const inputs = item.querySelectorAll('input, textarea');
        inputs.forEach(inp => {
            inp.removeEventListener('input', renderResume);
            inp.addEventListener('input', renderResume);
        });
    });
}

function attachEduEvents() {
    const items = document.querySelectorAll('#education-container .edu-item');
    items.forEach(item => {
        const inputs = item.querySelectorAll('input');
        inputs.forEach(inp => {
            inp.removeEventListener('input', renderResume);
            inp.addEventListener('input', renderResume);
        });
    });
}

function addExperience() {
    const newDiv = document.createElement('div');
    newDiv.className = 'exp-item';
    newDiv.innerHTML = 
        '<input type="text" class="exp-period" placeholder="Период (Например: 2019-2024)">' +
        '<input type="text" class="exp-company" placeholder="Компания">' +
        '<textarea class="exp-desc" rows="2" placeholder="Успеваемость"></textarea>';
    expContainer.appendChild(newDiv);
    attachExpEvents();
    renderResume();
}

function addEducation() {
    const newDiv = document.createElement('div');
    newDiv.className = 'edu-item';
    newDiv.innerHTML = 
        '<input type="text" class="edu-degree" placeholder="ВУЗ">' +
        '<input type="text" class="edu-desc" placeholder="Специальность">';
    eduContainer.appendChild(newDiv);
    attachEduEvents();
    renderResume();
}

function bindInputs() {
    const inputs = [fullnameInput, titleInput, locationInput, ageInput, phoneInput, emailInput, socialInput, otherContactInput, skillsInput, qualitiesInput, languagesInput, recommendationsInput, aboutInput];
    inputs.forEach(inp => {
        if (inp) inp.addEventListener('input', renderResume);
    });
}

document.getElementById('add-experience').addEventListener('click', addExperience);
document.getElementById('add-education').addEventListener('click', addEducation);
document.getElementById('printBtn').addEventListener('click', () => window.print());
document.getElementById('pdfBtn').addEventListener('click', () => {
    const element = document.getElementById('resume');
    const name = fullnameInput.value.trim() || 'resume';
    html2pdf().set({
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: name + '_CV.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, letterRendering: true, useCORS: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    }).from(element).save();
});

function init() {
    loadExperiences();
    loadEducations();
    bindInputs();
    attachExpEvents();
    attachEduEvents();
    renderResume();
    
    const expObserver = new MutationObserver(() => {
        attachExpEvents();
        renderResume();
    });
    expObserver.observe(expContainer, { childList: true, subtree: true });
    
    const eduObserver = new MutationObserver(() => {
        attachEduEvents();
        renderResume();
    });
    eduObserver.observe(eduContainer, { childList: true, subtree: true });
}

init();