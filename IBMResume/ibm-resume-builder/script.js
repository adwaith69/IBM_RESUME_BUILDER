document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".form-page");
  const nextButtons = document.querySelectorAll("[id^='nextTo']");
  const backButtons = document.querySelectorAll("[id^='backTo']");
  const previewContainer = document.getElementById("preview");

  const downloadPdfButton = document.getElementById("downloadResume");
  const downloadCertificateButton = document.getElementById("downloadCertificate");
  
  const formData = {
    personalInfo: {},
    summary: "",
    experience: {},
    education: {}
  };

  const showSection = (sectionId) => {
    sections.forEach((section) => section.classList.add("hidden"));
    const sectionToShow = document.getElementById(sectionId);
    if (sectionToShow) {
      sectionToShow.classList.remove("hidden");
    }
  };

  showSection("personal-info");

  nextButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const currentForm = button.closest("form");
      if (validateForm(currentForm)) {
        saveFormData(currentForm);
        const nextSectionId = button.id.replace("nextTo", "").toLowerCase();
        showSection(nextSectionId);
        updatePreview();
      }
    });
  });

  backButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const backSectionId = button.id.replace("backTo", "").toLowerCase();
      showSection(backSectionId);
    });
  });

  const validateForm = (form) => {
    const inputs = form.querySelectorAll("input, textarea");
    for (const input of inputs) {
      if (input.hasAttribute("required") && !input.value.trim()) {
        alert(`Please fill out the "${input.previousElementSibling.textContent}" field.`);
        input.focus();
        return false;
      }
    }
    return true;
  };

  const saveFormData = (form) => {
    const formId = form.id;
    switch (formId) {
      case "personalForm":
        formData.personalInfo = {
          name: document.getElementById("name").value,
          phone: document.getElementById("phone").value,
          email: document.getElementById("email").value,
          position: document.getElementById("position").value
        };
        break;
      case "summaryForm":
        formData.summary = document.getElementById("summaryText").value;
        break;
      case "experienceForm":
        formData.experience = {
          jobTitle: document.getElementById("jobTitle").value,
          company: document.getElementById("company").value,
          duration: document.getElementById("duration").value,
          description: document.getElementById("description").value
        };
        break;
      case "educationForm":
        formData.education = {
          degree: document.getElementById("degree").value || "N/A",
          institution: document.getElementById("institution").value || "N/A",
          year: document.getElementById("year").value || "N/A"
        };
        break;
    }
  };

  const updatePreview = () => {
    // Update the live preview with form data
    document.getElementById('preview-name').textContent = formData.personalInfo.name || 'Your Name Here';
    document.getElementById('preview-contact').textContent = `${formData.personalInfo.phone || 'Phone'} | ${formData.personalInfo.email || 'Email'}`;
    
    document.getElementById('preview-summary-text').textContent = formData.summary || 'No summary provided.';
    
    // Work Experience
    const workExperienceHTML = `
      <div class="resume-item">
          <h3>${formData.experience.jobTitle || 'Job Title'} at ${formData.experience.company || 'Company'}</h3>
          <p>${formData.experience.duration || 'Duration'}</p>
          <p>${formData.experience.description || 'Description'}</p>
      </div>
    `;
    document.getElementById('preview-work-experience').innerHTML = workExperienceHTML;

    // Education
    const educationHTML = `
      <div class="resume-item">
          <h3>${formData.education.degree || 'Degree'} at ${formData.education.institution || 'Institution'}</h3>
          <p>${formData.education.year || 'Year'}</p>
      </div>
    `;
    document.getElementById('preview-education').innerHTML = educationHTML;
  };

  // Utility function: Save all form data
  const saveAllFormData = () => {
    saveFormData(document.getElementById("personalForm"));
    saveFormData(document.getElementById("summaryForm"));
    saveFormData(document.getElementById("experienceForm"));
    saveFormData(document.getElementById("educationForm"));
  };

  // "Generate Preview" button event listener
  document.getElementById("generateResume").addEventListener("click", () => {
    if (
      validateForm(document.getElementById("personalForm")) &&
      validateForm(document.getElementById("summaryForm")) &&
      validateForm(document.getElementById("experienceForm")) &&
      validateForm(document.getElementById("educationForm"))
    ) {
      saveAllFormData();
      alert("Resume preview successfully generated!");
      updatePreview();
    }
  });

  // --- Download Functions ---
  const generateResumePDF = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF("p", "pt", "a4");

    html2canvas(previewContainer, { 
      scale: 2,
      ignoreElements: (element) => element.id === "downloadResume" || element.id === "downloadCertificate"
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdfWidth = doc.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      doc.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      doc.save("resume.pdf");
    });
  };

  const generateCertificatePDF = () => {
    const { jsPDF } = window.jspdf;
    const certificateTemplate = document.getElementById('certificate-template');
    
    // Temporarily show the certificate template for html2canvas
    certificateTemplate.style.display = 'block';

    // Populate the certificate with form data
    document.getElementById('certificate-name').textContent = formData.personalInfo.name || 'John Doe';
    document.getElementById('certificate-date').textContent = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    html2canvas(certificateTemplate, {
      scale: 2
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF('l', 'mm', 'a4'); // 'l' for landscape mode
      const imgWidth = 297; 
      const imgHeight = canvas.height * imgWidth / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save("certificate.pdf");
      
      // Hide the certificate template again after saving
      certificateTemplate.style.display = 'none';
    });
  };

  // Event listeners for the download buttons.
  downloadPdfButton.addEventListener("click", generateResumePDF);
  downloadCertificateButton.addEventListener("click", generateCertificatePDF);
});