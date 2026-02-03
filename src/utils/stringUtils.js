export const toTitleCase = (str) => {
    if (typeof str !== 'string' || !str) return str;
    return str.toLowerCase().split(' ').map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
};
