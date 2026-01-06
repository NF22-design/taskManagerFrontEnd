function formatDate(dateString) {
    if (!dateString) return '';
    return new Date(dateString).toISOString().slice(0, 16).replace('T', ' ');
}

export default formatDate;