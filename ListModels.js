import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({});

async function listAvailableModels() {

    //gets a list of available gemini models
    const modelList = await ai.models.list();
    let modelCount = 0;

    for await (const model of modelList) {
        console.log(`Model ID: ${model.name}`);
        modelCount++;
    }

    console.log(`\nSuccessfully listed ${modelCount} models.`);

    //gets info about the given model
    const modelInfo = await ai.models.get({model: 'gemini-1.5-flash'});
    console.log(modelInfo)
}

listAvailableModels();
