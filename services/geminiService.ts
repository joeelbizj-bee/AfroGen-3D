import { GoogleGenAI, Type } from "@google/genai";
import { SceneLayout, ObjectType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateClassroomLayout = async (prompt: string): Promise<SceneLayout> => {
  const model = "gemini-2.5-flash";
  
  const objectTypeValues = Object.values(ObjectType).join(", ");

  const systemInstruction = `
    You are a 3D Layout Engine. Your goal is to generate a JSON description of a realistic 3D scene based on the user's request.
    
    Context: Create a realistic African classroom. 
    Design principles:
    - Simple, robust furniture (wood/metal).
    - Natural lighting is key (large windows).
    - Objects should be well-spaced for a classroom setting (rows of desks).
    - Include specific cultural details where applicable via object placement (e.g., jerrycans in corner, charts on walls).
    - Room dimensions are roughly 8m x 10m x 4m.
    - Coordinate system: Y is Up. 0,0,0 is center of floor.
    
    Allowed Object Types: ${objectTypeValues}
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            objects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  type: { type: Type.STRING, enum: Object.values(ObjectType) },
                  position: {
                    type: Type.OBJECT,
                    properties: { x: { type: Type.NUMBER }, y: { type: Type.NUMBER }, z: { type: Type.NUMBER } },
                    required: ["x", "y", "z"]
                  },
                  rotation: {
                    type: Type.OBJECT,
                    properties: { x: { type: Type.NUMBER }, y: { type: Type.NUMBER }, z: { type: Type.NUMBER } },
                    required: ["x", "y", "z"]
                  },
                  scale: {
                    type: Type.OBJECT,
                    properties: { x: { type: Type.NUMBER }, y: { type: Type.NUMBER }, z: { type: Type.NUMBER } },
                    required: ["x", "y", "z"]
                  },
                  color: { type: Type.STRING, description: "Hex code" },
                  description: { type: Type.STRING }
                },
                required: ["id", "type", "position", "rotation", "scale", "color"]
              }
            },
            ambientLightIntensity: { type: Type.NUMBER },
            sunPosition: {
               type: Type.OBJECT,
               properties: { x: { type: Type.NUMBER }, y: { type: Type.NUMBER }, z: { type: Type.NUMBER } },
               required: ["x", "y", "z"]
            },
            wallColor: { type: Type.STRING },
            floorColor: { type: Type.STRING }
          },
          required: ["objects", "ambientLightIntensity", "wallColor", "floorColor"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as SceneLayout;
    }
    throw new Error("No data returned from Gemini");
  } catch (error) {
    console.error("Failed to generate scene:", error);
    throw error;
  }
};
