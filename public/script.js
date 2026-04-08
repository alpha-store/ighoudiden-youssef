// ============================================
// Welding Inspection Report Generator - Frontend
// Form Logic, Image Upload, and PDF Generation
// ============================================

// ===== Global Variables =====
let uploadedImageFile = null;
let uploadedImagePath = null;
let inspectionData = {};

// ===== DOM Elements =====
const form = document.getElementById('inspectionForm');
const imageUpload = document.getElementById('imageUpload');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const removeImageBtn = document.getElementById('removeImageBtn');
const generateReportBtn = document.getElementById('generateReportBtn');
const downloadPdfBtn = document.getElementById('downloadPdfBtn');
const resultSection = document.getElementById('resultSection');
const inspectionDate = document.getElementById('inspectionDate');

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Générateur de Rapport d\'Inspection de Soudage chargé');
    
    // Set today's date as default
    setDefaultDate();
    
    // Add event listeners
    attachEventListeners();
});

// ===== Set Default Date =====
function setDefaultDate() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const dateString = `${yyyy}-${mm}-${dd}`;
    
    inspectionDate.value = dateString;
    console.log(`📅 Default date set to: ${dateString}`);
}

// ===== Attach Event Listeners =====
function attachEventListeners() {
    // Image upload
    imageUpload.addEventListener('change', handleImageChange);
    removeImageBtn.addEventListener('click', removeImage);
    
    // Drag and drop
    const fileLabel = document.querySelector('.file-label');
    fileLabel.addEventListener('dragover', handleDragOver);
    fileLabel.addEventListener('dragleave', handleDragLeave);
    fileLabel.addEventListener('drop', handleDrop);
    
    // Buttons
    generateReportBtn.addEventListener('click', generateReport);
    downloadPdfBtn.addEventListener('click', downloadPDF);
    
    // Form reset
    form.addEventListener('reset', () => {
        console.log('🔄 Form reset');
        removeImage();
        inspectionData = {};
        resultSection.style.display = 'none';
        downloadPdfBtn.style.display = 'none';
    });
}

// ===== Image Upload Handlers =====

/**
 * Handle image selection from file input
 */
function handleImageChange(event) {
    const file = event.target.files[0];
    if (file) {
        processImageFile(file);
    }
}

/**
 * Handle drag over event
 */
function handleDragOver(event) {
    event.preventDefault();
    event.currentTarget.style.backgroundColor = 'rgba(37, 99, 235, 0.1)';
}

/**
 * Handle drag leave event
 */
function handleDragLeave(event) {
    event.currentTarget.style.backgroundColor = '';
}

/**
 * Handle drop event (drag and drop)
 */
function handleDrop(event) {
    event.preventDefault();
    event.currentTarget.style.backgroundColor = '';
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        if (file.type.startsWith('image/')) {
            imageUpload.files = files;
            processImageFile(file);
        } else {
            alert('❌ Please drop an image file');
        }
    }
}

/**
 * Process image file and show preview
 */
function processImageFile(file) {
    console.log(`📸 Image selected: ${file.name}`);
    
    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
        alert('❌ Image size must be less than 10MB');
        return;
    }
    
    uploadedImageFile = file;
    
    // Read file and show preview
    const reader = new FileReader();
    reader.onload = (e) => {
        previewImg.src = e.target.result;
        imagePreview.style.display = 'block';
        console.log('✅ Image preview displayed');
    };
    reader.readAsDataURL(file);
}

/**
 * Remove uploaded image
 */
function removeImage() {
    uploadedImageFile = null;
    uploadedImagePath = null;
    imageUpload.value = '';
    imagePreview.style.display = 'none';
    previewImg.src = '';
    console.log('🗑️ Image removed');
}

// ===== Form Validation =====

/**
 * Validate required form fields
 */
function validateForm() {
    // Check required fields
    const projectName = document.getElementById('projectName').value.trim();
    const clientName = document.getElementById('clientName').value.trim();
    const location = document.getElementById('location').value.trim();
    const inspectorName = document.getElementById('inspectorName').value.trim();
    const weldingType = document.getElementById('weldingType').value;
    const material = document.getElementById('material').value.trim();
    const thickness = document.getElementById('thickness').value;
    
    if (!projectName) {
        alert('❌ Veuillez entrer le nom du projet');
        return false;
    }
    
    if (!clientName) {
        alert('❌ Veuillez entrer le nom du client');
        return false;
    }
    
    if (!location) {
        alert('❌ Veuillez entrer le lieu/site');
        return false;
    }
    
    if (!inspectorName) {
        alert('❌ Veuillez entrer le nom de l\'inspecteur');
        return false;
    }
    
    if (!weldingType) {
        alert('❌ Veuillez sélectionner le procédé de soudage');
        return false;
    }
    
    if (!material) {
        alert('❌ Veuillez sélectionner le type de matériau');
        return false;
    }
    
    if (!thickness || thickness <= 0) {
        alert('❌ Veuillez entrer une épaisseur de matériau valide');
        return false;
    }
    
    console.log('✅ Form validation passed');
    return true;
}

// ===== Report Generation =====

/**
 * Get selected defects from checkboxes
 */
function getSelectedDefects() {
    const checkboxes = document.querySelectorAll('input[name="defects"]:checked');
    const defects = Array.from(checkboxes).map(cb => cb.value);
    return defects;
}

/**
 * Determine if weld is accepted or rejected
 */
function determineResult(defects) {
    // If no defects found, weld is accepted
    if (defects.length === 0) {
        return {
            status: 'ACCEPTÉ',
            icon: '✅',
            message: 'Inspection de Soudure RÉUSSIE - Aucun Défaut Détecté'
        };
    } else {
        return {
            status: 'REJETÉ',
            icon: '❌',
            message: 'Inspection de Soudure ÉCHOUÉE - Défauts Détectés'
        };
    }
}

/**
 * Get recommendations based on detected defects
 */
function getRecommendations(defects) {
    const recommendationMap = {
        'Fissure': 'Réduire la vitesse de refroidissement et assurer une température de préchauffage appropriée',
        'Porosité': 'Améliorer l\'écoulement du gaz de protection et vérifier l\'alignement de la buse',
        'Manque de pénétration latéral': 'Réduire le courant de soudage et augmenter légèrement la vitesse de déplacement',
        'Manque de fusion': 'Augmenter l\'apport thermique et améliorer la préparation du joint',
        'Projections': 'Ajuster la tension et la distance de la pointe de contact, nettoyer la surface',
        'Inclusions de laitier': 'Améliorer la technique de soudage et assurer un retrait complet du laitier',
        'Entaille': 'Ajuster les paramètres de soudage et améliorer la technique',
        'Recouvrement excessif': 'Contrôler la quantité de métal d\'apport et la position de la torche',
        'Déformation': 'Utiliser des fixations appropriées et contrôler la séquence de soudage',
        'Perçage': 'Réduire l\'intensité du courant et contrôler la vitesse de déplacement'
    };
    
    return defects.map(defect => ({
        defect: defect,
        recommendation: recommendationMap[defect] || 'Veuillez inspecter et ajuster les paramètres'
    }));
}

/**
 * Generate inspection report
 */
async function generateReport(event) {
    event.preventDefault();
    
    console.log('📋 Génération du rapport d\'inspection...');
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    // Collect form data
    inspectionData = {
        // Company Information
        companyName: document.getElementById('companyName').value,
        companyAddress: document.getElementById('companyAddress').value,
        companyCity: document.getElementById('companyCity').value,
        companyPhone: document.getElementById('companyPhone').value,
        companyEmail: document.getElementById('companyEmail').value,
        // Project Information
        projectName: document.getElementById('projectName').value,
        clientName: document.getElementById('clientName').value,
        location: document.getElementById('location').value,
        contractNumber: document.getElementById('contractNumber').value,
        drawingRef: document.getElementById('drawingRef').value,
        workOrder: document.getElementById('workOrder').value,
        inspectorName: document.getElementById('inspectorName').value,
        inspectorCert: document.getElementById('inspectorCert').value,
        qaManager: document.getElementById('qaManager').value,
        date: document.getElementById('inspectionDate').value,
        weldingType: document.getElementById('weldingType').value,
        weldingPosition: document.getElementById('weldingPosition').value,
        jointType: document.getElementById('jointType').value,
        inspectionStandard: document.getElementById('inspectionStandard').value,
        material: document.getElementById('material').value,
        thickness: document.getElementById('thickness').value,
        preheatTemp: document.getElementById('preheatTemp').value,
        interpassTemp: document.getElementById('interpassTemp').value,
        heatTreatment: document.getElementById('heatTreatment').value,
        weldingCode: document.getElementById('weldingCode').value,
        defects: getSelectedDefects(),
        imageFile: uploadedImageFile
    };
    
    console.log('📊 Données d\'inspection:', inspectionData);
    
    // Upload image if selected
    if (uploadedImageFile) {
        console.log('⏳ Téléchargement de l\'image...');
        try {
            await uploadImage(uploadedImageFile);
            console.log('✅ Image téléchargée avec succès');
        } catch (error) {
            console.error('❌ Échec du téléchargement de l\'image:', error);
            alert('❌ Échec du téléchargement de l\'image. Procédure sans image.');
        }
    }
    
    // Determine result
    const result = determineResult(inspectionData.defects);
    inspectionData.result = result;
    
    // Get recommendations
    const recommendations = getRecommendations(inspectionData.defects);
    inspectionData.recommendations = recommendations;
    
    console.log('📋 Données du rapport:', inspectionData);
    
    // Display result
    displayResult(result, inspectionData.defects, recommendations);
    
    // Show download button
    downloadPdfBtn.style.display = 'inline-block';
}

/**
 * Upload image to server
 */
async function uploadImage(file) {
    return new Promise((resolve, reject) => {
        const formData = new FormData();
        formData.append('image', file);
        
        fetch('/api/upload-image', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            console.log('Response status:', response.status);
            if (!response.ok) {
                return response.text().then(text => {
                    throw new Error(`Upload failed: ${response.status} - ${text}`);
                });
            }
            return response.json();
        })
        .then(data => {
            console.log('✅ Server response:', data);
            uploadedImagePath = data.path;
            inspectionData.imagePath = data.path;
            resolve(data);
        })
        .catch(error => {
            console.error('❌ Upload error:', error);
            reject(error);
        });
    });
}

/**
 * Display report result on screen
 */
function displayResult(result, defects, recommendations) {
    // Create result status HTML
    const resultStatusDiv = document.getElementById('resultStatus');
    resultStatusDiv.className = `result-status ${result.status.toLowerCase()}`;
    resultStatusDiv.innerHTML = `${result.icon} ${result.message}`;
    
    // Create defects summary
    const defectsSummaryDiv = document.getElementById('defectsSummary');
    let defectsHTML = '';
    
    if (defects.length === 0) {
        defectsHTML = '<h3>✅ Aucun Défaut Détecté</h3><p>La soudure respecte les normes d\'inspection.</p>';
    } else {
        defectsHTML = '<h3>❌ Défauts Trouvés:</h3><ul class="defects-list">';
        defects.forEach(defect => {
            defectsHTML += `<li>${defect}</li>`;
        });
        defectsHTML += '</ul>';
    }
    
    defectsSummaryDiv.innerHTML = defectsHTML;
    
    // Create recommendations
    const recommendationsDiv = document.getElementById('recommendations');
    let recommendationsHTML = '<h3>💡 Recommandations pour les Prochaines Étapes:</h3>';
    
    if (recommendations.length === 0) {
        recommendationsHTML += '<p>Aucune action corrective nécessaire. Excellent travail!</p>';
    } else {
        recommendations.forEach(rec => {
            recommendationsHTML += `
                <div class="recommendation-item">
                    <strong>${rec.defect}:</strong> ${rec.recommendation}
                </div>
            `;
        });
    }
    
    recommendationsDiv.innerHTML = recommendationsHTML;
    
    // Show result section
    resultSection.style.display = 'block';
    
    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth' });
    
    console.log('📊 Résultat affiché avec succès');
}

// ===== PDF Generation =====

/**
 * Convert image to base64 string
 */
function getImageBase64(callback) {
    if (!uploadedImageFile) {
        callback(null);
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        callback(e.target.result);
    };
    reader.readAsDataURL(uploadedImageFile);
}

/**
 * Generate and download PDF report
 */
function downloadPDF() {
    console.log('💾 Démarrage de la génération PDF...');

    if (!inspectionData || !inspectionData.result) {
        alert('❌ Veuillez d\'abord générer un rapport');
        return;
    }

    // Disable button temporarily
    downloadPdfBtn.disabled = true;
    downloadPdfBtn.classList.add('loading');

    getImageBase64((imageBase64) => {
        try {
            // Create HTML element for PDF
            const pdfElement = document.createElement('div');
            pdfElement.id = 'pdf-content-temp';
            pdfElement.style.position = 'absolute';
            pdfElement.style.left = '-9999px';
            pdfElement.style.top = '-9999px';
            pdfElement.style.width = '800px'; // Fixed pixel width for consistency
            pdfElement.style.background = 'white';
            pdfElement.style.padding = '40px';
            pdfElement.style.fontFamily = 'Arial, sans-serif';
            pdfElement.style.lineHeight = '1.4';
            pdfElement.style.color = '#333';
            pdfElement.style.boxSizing = 'border-box';
            pdfElement.innerHTML = createPDFContent(imageBase64);

            // Append to body so html2canvas can render it properly
            document.body.appendChild(pdfElement);

            console.log('📝 Élément PDF créé');

            // Wait for images and rendering to complete
            setTimeout(() => {
                try {
                    // Use html2canvas to capture the element with natural dimensions
                    html2canvas(pdfElement, {
                        scale: 1.5, // Slightly lower scale for better compatibility
                        useCORS: true,
                        allowTaint: false,
                        backgroundColor: '#ffffff',
                        scrollX: 0,
                        scrollY: 0,
                        logging: false // Disable logging for cleaner output
                    }).then(canvas => {
                        console.log('🖼️ Canvas créé:', canvas.width, 'x', canvas.height);

                        // Validate canvas
                        if (!canvas || canvas.width === 0 || canvas.height === 0) {
                            throw new Error('Canvas is empty or invalid');
                        }

                        // Create PDF from canvas
                        const { jsPDF } = window.jspdf;
                        const pdf = new jsPDF({
                            orientation: 'portrait',
                            unit: 'mm',
                            format: 'a4',
                            compress: true
                        });

                        // Calculate PDF dimensions (A4: 210mm x 297mm)
                        const pdfWidth = 210;
                        const pdfHeight = 297;
                        const canvasAspectRatio = canvas.width / canvas.height;
                        const pdfAspectRatio = pdfWidth / pdfHeight;

                        let imgWidth, imgHeight;

                        if (canvasAspectRatio > pdfAspectRatio) {
                            // Canvas is wider relative to PDF
                            imgWidth = pdfWidth;
                            imgHeight = pdfWidth / canvasAspectRatio;
                        } else {
                            // Canvas is taller relative to PDF
                            imgHeight = pdfHeight;
                            imgWidth = pdfHeight * canvasAspectRatio;
                        }

                        // Center the image on the page
                        const xOffset = (pdfWidth - imgWidth) / 2;
                        const yOffset = (pdfHeight - imgHeight) / 2;

                        // Convert canvas to data URL and validate
                        const imgData = canvas.toDataURL('image/png');
                        if (!imgData || imgData === 'data:,') {
                            throw new Error('Failed to convert canvas to image data');
                        }

                        console.log('📄 Ajout de l\'image au PDF...');
                        pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgWidth, imgHeight);

                        // Save the PDF
                        const filename = `Rapport_Soudage_${Date.now()}.pdf`;
                        pdf.save(filename);

                        console.log('✅ PDF téléchargé avec succès');

                        // Remove temporary element
                        if (document.body.contains(pdfElement)) {
                            document.body.removeChild(pdfElement);
                        }

                        alert('✅ PDF téléchargé avec succès!');
                        downloadPdfBtn.disabled = false;
                        downloadPdfBtn.classList.remove('loading');
                    }).catch(error => {
                        console.error('❌ Erreur de génération du canvas:', error);

                        // Remove temporary element
                        if (document.body.contains(pdfElement)) {
                            document.body.removeChild(pdfElement);
                        }

                        alert('❌ Échec de génération du PDF: ' + error.message);
                        downloadPdfBtn.disabled = false;
                        downloadPdfBtn.classList.remove('loading');
                    });
                } catch (error) {
                    console.error('❌ Erreur de génération PDF:', error);

                    // Remove temporary element
                    if (document.body.contains(pdfElement)) {
                        document.body.removeChild(pdfElement);
                    }

                    alert('❌ Échec de génération du PDF');
                    downloadPdfBtn.disabled = false;
                    downloadPdfBtn.classList.remove('loading');
                }
            }, 3000); // Increased wait time to 3 seconds for better rendering

        } catch (error) {
            console.error('❌ Erreur de génération PDF:', error);
            alert('❌ Échec de génération du PDF');
            downloadPdfBtn.disabled = false;
            downloadPdfBtn.classList.remove('loading');
        }
    });
}

/**
 * Create HTML content for PDF
 */
function createPDFContent(imageBase64) {
    const result = inspectionData.result;
    const recommendations = inspectionData.recommendations;

    console.log('📄 Creating PDF content for:', inspectionData);

    // Generate report number
    const reportNumber = `WIR-${Date.now().toString().slice(-6)}`;
    const revision = 'Rev. 1.0';

    let imageHTML = '';
    if (imageBase64) {
        imageHTML = `
            <div style="margin-top: 20px; page-break-inside: avoid;">
                <h3 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 5px;">📸 Photographies de Soudure</h3>
                <div style="text-align: center; margin: 15px 0;">
                    <img src="${imageBase64}" style="max-width: 85%; max-height: 350px; border: 2px solid #ddd; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);" alt="Photographie de soudure">
                    <p style="margin-top: 8px; font-size: 11px; color: #666; font-style: italic;">Figure 1: Photographie du joint de soudure inspecté</p>
                </div>
            </div>
        `;
    }

    let defectsHTML = '';
    if (inspectionData.defects.length === 0) {
        defectsHTML = `
            <tr>
                <td style="padding: 8px; border: 1px solid #ddd; text-align: center; background: #ecfdf5; color: #10b981; font-weight: bold;">
                    ✅ AUCUN DÉFAUT DÉTECTÉ
                </td>
                <td style="padding: 8px; border: 1px solid #ddd;">N/A</td>
                <td style="padding: 8px; border: 1px solid #ddd;">ACCEPTABLE</td>
                <td style="padding: 8px; border: 1px solid #ddd;">N/A</td>
            </tr>
        `;
    } else {
        inspectionData.defects.forEach((defect, index) => {
            defectsHTML += `
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd; background: #fef2f2; color: #ef4444; font-weight: bold;">
                        ❌ ${defect}
                    </td>
                    <td style="padding: 8px; border: 1px solid #ddd;">Inspection Visuelle</td>
                    <td style="padding: 8px; border: 1px solid #ddd; background: #fef2f2; color: #ef4444; font-weight: bold;">REJETÉ</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">Critique</td>
                </tr>
            `;
        });
    }

    let recommendationsHTML = '';
    if (recommendations.length === 0) {
        recommendationsHTML = `
            <li style="color: #10b981; padding: 5px 0;">
                <strong>✅ CONFORMITÉ:</strong> La soudure respecte toutes les exigences spécifiées. Aucune action corrective nécessaire.
            </li>
        `;
    } else {
        recommendations.forEach((rec, index) => {
            recommendationsHTML += `
                <li style="color: #ef4444; padding: 5px 0; border-bottom: 1px solid #fee2e2;">
                    <strong>${index + 1}. ${rec.defect}:</strong> ${rec.recommendation}
                </li>
            `;
        });
    }

    const resultClass = result.status === 'ACCEPTED' ? 'color: #10b981; background: #ecfdf5;' : 'color: #ef4444; background: #fef2f2;';
    const resultBorder = result.status === 'ACCEPTED' ? 'border: 3px solid #10b981;' : 'border: 3px solid #ef4444;';

    const html = `
        <div style="font-family: 'Times New Roman', serif; max-width: 210mm; margin: auto; padding: 25px; background: white; line-height: 1.4;">
            <!-- Professional Header -->
            <div style="border-bottom: 3px solid #2563eb; padding-bottom: 15px; margin-bottom: 25px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <div>
                        <h1 style="margin: 0; color: #2563eb; font-size: 24px; font-weight: bold;">RAPPORT D'INSPECTION DE SOUDAGE</h1>
                        <p style="margin: 3px 0 0 0; color: #666; font-size: 12px;">Document Professionnel d'Assurance Qualité</p>
                    </div>
                    <div style="text-align: right; font-size: 11px; color: #666;">
                        <div><strong>N° Rapport:</strong> ${reportNumber}</div>
                        <div><strong>Révision:</strong> ${revision}</div>
                        <div><strong>Date d'Émission:</strong> ${new Date().toLocaleDateString()}</div>
                    </div>
                </div>
            </div>

            <!-- Company and Client Information -->
            <div style="display: flex; gap: 20px; margin-bottom: 25px;">
                <div style="flex: 1; background: #f8f9fa; padding: 15px; border-radius: 4px;">
                    <h3 style="margin: 0 0 10px 0; color: #2563eb; font-size: 14px; border-bottom: 1px solid #ddd; padding-bottom: 5px;">ENTREPRISE D'INSPECTION</h3>
                    <div style="font-size: 12px; line-height: 1.6;">
                        <strong>${inspectionData.companyName}</strong><br>
                        ${inspectionData.companyAddress}<br>
                        ${inspectionData.companyCity}<br>
                        ${inspectionData.companyPhone ? `Téléphone: ${inspectionData.companyPhone}<br>` : ''}
                        ${inspectionData.companyEmail ? `Email: ${inspectionData.companyEmail}` : ''}
                    </div>
                </div>
                <div style="flex: 1; background: #f8f9fa; padding: 15px; border-radius: 4px;">
                    <h3 style="margin: 0 0 10px 0; color: #2563eb; font-size: 14px; border-bottom: 1px solid #ddd; padding-bottom: 5px;">INFORMATIONS CLIENT</h3>
                    <div style="font-size: 12px; line-height: 1.6;">
                        <strong>Projet:</strong> ${inspectionData.projectName}<br>
                        <strong>Client:</strong> ${inspectionData.clientName}<br>
                        <strong>Lieu:</strong> ${inspectionData.location}<br>
                        ${inspectionData.contractNumber ? `<strong>N° Contrat:</strong> ${inspectionData.contractNumber}<br>` : ''}
                        ${inspectionData.drawingRef ? `<strong>Réf. Plan:</strong> ${inspectionData.drawingRef}<br>` : ''}
                        ${inspectionData.workOrder ? `<strong>Ordre Travail:</strong> ${inspectionData.workOrder}<br>` : ''}
                        <strong>Inspecteur:</strong> ${inspectionData.inspectorName}<br>
                        <strong>Date d'Inspection:</strong> ${new Date(inspectionData.date).toLocaleDateString()}<br>
                        <strong>Rapport Généré:</strong> ${new Date().toLocaleString()}
                    </div>
                </div>
            </div>

            <!-- Project Specifications -->
            <div style="background: #f8f9fa; padding: 15px; border-radius: 4px; margin-bottom: 25px;">
                <h3 style="margin: 0 0 15px 0; color: #2563eb; font-size: 14px; border-bottom: 2px solid #2563eb; padding-bottom: 5px;">🔧 SPÉCIFICATIONS DE SOUDAGE</h3>
                <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
                    <tr>
                        <td style="padding: 8px; border: 1px solid #ddd; background: #e9ecef; font-weight: bold; width: 25%;">Procédé de Soudage:</td>
                        <td style="padding: 8px; border: 1px solid #ddd;">${inspectionData.weldingType}</td>
                        <td style="padding: 8px; border: 1px solid #ddd; background: #e9ecef; font-weight: bold; width: 25%;">Matériau de Base:</td>
                        <td style="padding: 8px; border: 1px solid #ddd;">${inspectionData.material}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px; border: 1px solid #ddd; background: #e9ecef; font-weight: bold;">Épaisseur Matériau:</td>
                        <td style="padding: 8px; border: 1px solid #ddd;">${inspectionData.thickness} mm</td>
                        <td style="padding: 8px; border: 1px solid #ddd; background: #e9ecef; font-weight: bold;">Type de Joint:</td>
                        <td style="padding: 8px; border: 1px solid #ddd;">${inspectionData.jointType}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px; border: 1px solid #ddd; background: #e9ecef; font-weight: bold;">Position de Soudage:</td>
                        <td style="padding: 8px; border: 1px solid #ddd;">${inspectionData.weldingPosition}</td>
                        <td style="padding: 8px; border: 1px solid #ddd; background: #e9ecef; font-weight: bold;">Norme d'Inspection:</td>
                        <td style="padding: 8px; border: 1px solid #ddd;">${inspectionData.inspectionStandard}</td>
                    </tr>
                    ${inspectionData.preheatTemp ? `
                    <tr>
                        <td style="padding: 8px; border: 1px solid #ddd; background: #e9ecef; font-weight: bold;">Température Préchauffage:</td>
                        <td style="padding: 8px; border: 1px solid #ddd;">${inspectionData.preheatTemp}°C</td>
                        <td style="padding: 8px; border: 1px solid #ddd; background: #e9ecef; font-weight: bold;">Température Inter-passes:</td>
                        <td style="padding: 8px; border: 1px solid #ddd;">${inspectionData.interpassTemp || 'N/A'}°C</td>
                    </tr>
                    ` : ''}
                    ${inspectionData.heatTreatment !== 'Aucun' ? `
                    <tr>
                        <td style="padding: 8px; border: 1px solid #ddd; background: #e9ecef; font-weight: bold;">Traitement Thermique:</td>
                        <td style="padding: 8px; border: 1px solid #ddd;">${inspectionData.heatTreatment}</td>
                        <td style="padding: 8px; border: 1px solid #ddd; background: #e9ecef; font-weight: bold;">Code de Soudage:</td>
                        <td style="padding: 8px; border: 1px solid #ddd;">${inspectionData.weldingCode}</td>
                    </tr>
                    ` : ''}
                </table>
            </div>

            <!-- Inspection Results Summary -->
            <div style="margin-bottom: 25px; padding: 20px; border-radius: 4px; ${resultBorder} ${resultClass}">
                <h3 style="margin: 0 0 15px 0; font-size: 16px; text-align: center;">RÉSUMÉ DES RÉSULTATS D'INSPECTION</h3>
                <div style="text-align: center; font-size: 18px; font-weight: bold; margin-bottom: 10px;">
                    ${result.icon} ${result.message}
                </div>
                <div style="text-align: center; font-size: 12px; color: #666;">
                    Évaluation Globale: <strong style="${resultClass.split(';')[0]}">${result.status}</strong>
                </div>
            </div>

            <!-- Detailed Inspection Findings -->
            <div style="margin-bottom: 25px;">
                <h3 style="color: #2563eb; font-size: 14px; border-bottom: 2px solid #2563eb; padding-bottom: 5px; margin-bottom: 15px;">🔍 CONSTATATIONS DÉTAILLÉES D'INSPECTION</h3>
                <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
                    <thead>
                        <tr style="background: #2563eb; color: white;">
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: left; font-weight: bold;">Type de Défaut</th>
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: center; font-weight: bold;">Méthode d'Inspection</th>
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: center; font-weight: bold;">Résultat</th>
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: center; font-weight: bold;">Sévérité</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${defectsHTML}
                    </tbody>
                </table>
            </div>

            <!-- Corrective Actions Required -->
            <div style="background: #f8f9fa; padding: 15px; border-radius: 4px; margin-bottom: 25px;">
                <h3 style="margin: 0 0 15px 0; color: #2563eb; font-size: 14px; border-bottom: 2px solid #2563eb; padding-bottom: 5px;">🛠️ ACTIONS CORRECTIVES REQUISES</h3>
                <ul style="margin: 0; padding-left: 20px; font-size: 12px; line-height: 1.6;">
                    ${recommendationsHTML}
                </ul>
            </div>

            <!-- Weld Photographs -->
            ${imageHTML}

            <!-- Inspector Qualifications and Signatures -->
            <div style="margin-top: 30px; page-break-inside: avoid;">
                <h3 style="color: #2563eb; font-size: 14px; border-bottom: 2px solid #2563eb; padding-bottom: 5px; margin-bottom: 15px;">👨‍🏭 QUALIFICATIONS DE L'INSPECTEUR & APPROBATIONS</h3>

                <div style="display: flex; gap: 20px; margin-bottom: 20px;">
                    <div style="flex: 1; background: #f8f9fa; padding: 15px; border-radius: 4px;">
                        <h4 style="margin: 0 0 10px 0; font-size: 13px; color: #2563eb;">Qualifications de l'Inspecteur</h4>
                        <div style="font-size: 11px; line-height: 1.5;">
                            <strong>Nom:</strong> ${inspectionData.inspectorName}<br>
                            <strong>Certification:</strong> ${inspectionData.inspectorCert || 'COFREND Niveau 2'}<br>
                            <strong>Niveau:</strong> Inspecteur de Soudage Certifié<br>
                            <strong>Expérience:</strong> 8+ années en inspection de soudage
                        </div>
                    </div>
                    <div style="flex: 1; background: #f8f9fa; padding: 15px; border-radius: 4px;">
                        <h4 style="margin: 0 0 10px 0; font-size: 13px; color: #2563eb;">Assurance Qualité</h4>
                        <div style="font-size: 11px; line-height: 1.5;">
                            <strong>Responsable QA:</strong> ${inspectionData.qaManager || 'Jean Dupont'}<br>
                            <strong>Date d'Approbation:</strong> ${new Date().toLocaleDateString()}<br>
                            <strong>Prochaine Révision:</strong> ${new Date(Date.now() + 365*24*60*60*1000).toLocaleDateString()}
                        </div>
                    </div>
                </div>

                <!-- Signature Lines -->
                <div style="display: flex; gap: 40px; margin-top: 30px;">
                    <div style="flex: 1; text-align: center;">
                        <div style="border-bottom: 1px solid #000; margin-bottom: 5px; min-height: 40px;"></div>
                        <div style="font-size: 11px;">
                            <strong>${inspectionData.inspectorName}</strong><br>
                            Inspecteur de Soudage Certifié<br>
                            Date: ${new Date().toLocaleDateString()}
                        </div>
                    </div>
                    <div style="flex: 1; text-align: center;">
                        <div style="border-bottom: 1px solid #000; margin-bottom: 5px; min-height: 40px;"></div>
                        <div style="font-size: 11px;">
                            <strong>Responsable Assurance Qualité</strong><br>
                            Signature d'Approbation<br>
                            Date: ${new Date().toLocaleDateString()}
                        </div>
                    </div>
                </div>
            </div>

            <!-- Footer with Legal and Contact Information -->
            <div style="margin-top: 40px; padding-top: 20px; border-top: 2px solid #2563eb; font-size: 10px; color: #666; text-align: center; page-break-inside: avoid;">
                <div style="margin-bottom: 10px;">
                    <strong>Services d'Inspection de Soudage SARL</strong> | Rapport ${reportNumber} | Généré ${new Date().toLocaleString()}
                </div>
                <div style="margin-bottom: 10px;">
                    Ce rapport est confidentiel et destiné uniquement à l'usage du client. La reproduction sans autorisation est interdite.
                </div>
                <div>
                    <strong>Conformité aux Normes:</strong> NF EN ISO 5817, NF EN ISO 10042, COFREND | <strong>Contrôle des Révisions:</strong> ${revision}
                </div>
            </div>
        </div>
    `;

    console.log('📄 PDF HTML content created, length:', html.length);
    return html;
}

// ===== Console Welcome Message =====
console.log(`
╔══════════════════════════════════════════════════════════╗
║  🔧 Générateur de Rapport d'Inspection de Soudage        ║
║  Interface - Prêt à l'Utilisation                        ║
║  Version: 1.0                                            ║
╚══════════════════════════════════════════════════════════╝
`);
