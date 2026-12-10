// Models data for Raccoon Labs AI models
const modelsData = [
    
];

// Function to get all models
function getAllModels() {
    if (modelsData.length === 0) {
        return { message: "We are currently working on our models", available: false };
    }
    return modelsData;
}

// Function to check if models are available
function areModelsAvailable() {
    return modelsData.length > 0;
}

// Function to get model by ID
function getModelById(id) {
    if (modelsData.length === 0) {
        return { message: "We are currently working on our models", available: false };
    }
    return modelsData.find(model => model.id === id);
}

// Function to get models by category
function getModelsByCategory(category) {
    if (modelsData.length === 0) {
        return { message: "We are currently working on our models", available: false };
    }
    return modelsData.filter(model => model.category === category);
}

// Function to search models
function searchModels(query) {
    if (modelsData.length === 0) {
        return { message: "We are currently working on our models", available: false };
    }
    const lowercaseQuery = query.toLowerCase();
    return modelsData.filter(model =>
        model.name.toLowerCase().includes(lowercaseQuery) ||
        model.description.toLowerCase().includes(lowercaseQuery) ||
        model.category.toLowerCase().includes(lowercaseQuery)
    );
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        modelsData,
        getAllModels,
        getModelById,
        getModelsByCategory,
        searchModels,
        areModelsAvailable
    };
