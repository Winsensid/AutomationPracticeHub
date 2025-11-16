// Forms Page - JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('📝 Forms Page Loaded!');
    initFormHandling();
    initRangeSlider();
});

function initFormHandling() {
    const form = document.getElementById('userForm');
    const formResult = document.getElementById('formResult');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        let resultHTML = '<h3>✅ Form Submitted Successfully!</h3><ul>';
        
        // Collect all form data
        resultHTML += `<li><strong>First Name:</strong> ${formData.get('firstName') || 'Not provided'}</li>`;
        resultHTML += `<li><strong>Last Name:</strong> ${formData.get('lastName') || 'Not provided'}</li>`;
        resultHTML += `<li><strong>Email:</strong> ${formData.get('email') || 'Not provided'}</li>`;
        resultHTML += `<li><strong>Country:</strong> ${formData.get('country') || 'Not selected'}</li>`;
        
        // Skills (multi-select)
        const skills = formData.getAll('skills');
        resultHTML += `<li><strong>Skills:</strong> ${skills.length > 0 ? skills.join(', ') : 'None selected'}</li>`;
        
        // Experience (radio)
        resultHTML += `<li><strong>Experience:</strong> ${formData.get('experience') || 'Not selected'}</li>`;
        
        // Frameworks (checkboxes)
        const frameworks = formData.getAll('frameworks');
        resultHTML += `<li><strong>Frameworks:</strong> ${frameworks.length > 0 ? frameworks.join(', ') : 'None selected'}</li>`;
        
        resultHTML += `<li><strong>Birth Date:</strong> ${formData.get('birthdate') || 'Not provided'}</li>`;
        resultHTML += `<li><strong>Satisfaction:</strong> ${formData.get('satisfaction')}%</li>`;
        resultHTML += `<li><strong>Comments:</strong> ${formData.get('comments') || 'No comments'}</li>`;
        
        const fileInput = document.getElementById('fileUpload');
        resultHTML += `<li><strong>File:</strong> ${fileInput.files.length > 0 ? fileInput.files[0].name : 'No file uploaded'}</li>`;
        
        resultHTML += '</ul>';
        
        formResult.innerHTML = resultHTML;
        formResult.classList.add('show');
        formResult.style.display = 'block';
        
        // Scroll to result
        formResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    form.addEventListener('reset', function() {
        formResult.style.display = 'none';
        formResult.classList.remove('show');
        document.getElementById('satisfactionValue').textContent = '50';
    });
}

function initRangeSlider() {
    const satisfactionSlider = document.getElementById('satisfaction');
    const satisfactionValue = document.getElementById('satisfactionValue');

    satisfactionSlider.addEventListener('input', function() {
        satisfactionValue.textContent = this.value;
    });
}
