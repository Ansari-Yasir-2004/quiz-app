// src/Local-storage.js
export const loadState = () => {
    try {
        const serializedState = localStorage.getItem('quiz_app');
        if (serializedState === null) {
            return undefined;
        }
        return JSON.parse(serializedState);
    } catch (error) {
        console.error('Error loading state:', error);
        return undefined;
    }
};

export const saveState = (state) => {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem('quiz_app', serializedState);
    } catch (error) {
        console.error('Error saving state:', error);
    }
};
