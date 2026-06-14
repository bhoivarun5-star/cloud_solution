// Drag and Drop Upload
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.backgroundColor = '#f0f7ff';
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.style.backgroundColor = 'white';
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.backgroundColor = 'white';
    
    const files = e.dataTransfer.files;
    handleFiles(files);
});

fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

function handleFiles(files) {
    console.log('Files selected:', files.length);
    
    // Show notification
    showNotification(`${files.length} file(s) selected for upload`, 'success');
    
    // Here you would typically send files to the server
    // For now, we'll just add them to the UI
    Array.from(files).forEach((file, index) => {
        setTimeout(() => {
            addFileToGrid(file);
        }, index * 300);
    });
}

function addFileToGrid(file) {
    const filesGrid = document.getElementById('filesGrid');
    
    // Determine file icon based on type
    let icon = 'fa-file';
    if (file.type.startsWith('image/')) icon = 'fa-file-image';
    else if (file.type.startsWith('video/')) icon = 'fa-file-video';
    else if (file.type.startsWith('audio/')) icon = 'fa-file-audio';
    else if (file.type.includes('pdf')) icon = 'fa-file-pdf';
    else if (file.type.includes('word') || file.type.includes('document')) icon = 'fa-file-word';
    else if (file.type.includes('sheet') || file.type.includes('excel')) icon = 'fa-file-excel';
    
    const fileCard = document.createElement('div');
    fileCard.className = 'file-card';
    fileCard.style.animation = 'fadeIn 0.3s ease';
    
    const fileSize = (file.size / 1024 / 1024).toFixed(2) + ' MB';
    const fileDate = new Date().toLocaleDateString();
    
    fileCard.innerHTML = `
        <div class="file-icon"><i class="fas ${icon}"></i></div>
        <h4>${truncateFileName(file.name, 20)}</h4>
        <p class="file-size">${fileSize}</p>
        <p class="file-date">${fileDate}</p>
        <div class="file-actions-menu">
            <button class="icon-btn" title="Download" onclick="downloadFile('${file.name}')">
                <i class="fas fa-download"></i>
            </button>
            <button class="icon-btn" title="Share" onclick="shareFile('${file.name}')">
                <i class="fas fa-share"></i>
            </button>
            <button class="icon-btn" title="Delete" onclick="deleteFile(this)">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    filesGrid.insertBefore(fileCard, filesGrid.firstChild);
}

function truncateFileName(name, length) {
    if (name.length <= length) return name;
    const ext = name.substring(name.lastIndexOf('.'));
    const basename = name.substring(0, name.lastIndexOf('.'));
    return basename.substring(0, length - ext.length - 3) + '...' + ext;
}

// File Actions
function downloadFile(fileName) {
    showNotification(`Downloading ${fileName}...`, 'info');
    console.log('Download:', fileName);
}

function shareFile(fileName) {
    const shareLink = `https://cloudvault.com/share/${generateShareId()}`;
    showNotification(`Share link copied: ${shareLink}`, 'success');
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareLink).catch(err => console.error('Failed to copy:', err));
    console.log('Share:', fileName);
}

function deleteFile(element) {
    const fileName = element.closest('.file-card').querySelector('h4').textContent;
    if (confirm(`Delete "${fileName}"?`)) {
        element.closest('.file-card').style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            element.closest('.file-card').remove();
        }, 300);
        showNotification(`${fileName} deleted`, 'warning');
    }
}

// Search functionality
document.querySelector('.search-box').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const fileCards = document.querySelectorAll('.file-card');
    
    fileCards.forEach(card => {
        const fileName = card.querySelector('h4').textContent.toLowerCase();
        card.style.display = fileName.includes(searchTerm) ? 'block' : 'none';
    });
});

// Filter functionality
document.querySelector('.filter-select').addEventListener('change', (e) => {
    const filterType = e.target.value;
    const fileCards = document.querySelectorAll('.file-card');
    
    fileCards.forEach(card => {
        const icon = card.querySelector('.file-icon i').className;
        let show = false;
        
        switch (filterType) {
            case 'All Files':
                show = true;
                break;
            case 'Documents':
                show = icon.includes('word') || icon.includes('pdf');
                break;
            case 'Images':
                show = icon.includes('image');
                break;
            case 'Videos':
                show = icon.includes('video');
                break;
            case 'Audio':
                show = icon.includes('audio');
                break;
        }
        
        card.style.display = show ? 'block' : 'none';
    });
});

// Notifications
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${getNotificationColor(type)};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationColor(type) {
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#007bff'
    };
    return colors[type] || colors.info;
}

// Helper function to generate share ID
function generateShareId() {
    return 'share_' + Math.random().toString(36).substr(2, 9);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-10px);
        }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('CloudVault initialized');
    
    // Add some sample animations
    const fileCards = document.querySelectorAll('.file-card');
    fileCards.forEach((card, index) => {
        card.style.animation = `fadeIn 0.5s ease ${index * 0.1}s both`;
    });
});
