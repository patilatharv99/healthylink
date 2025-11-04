import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { medicineName } = await req.json();

    if (!medicineName) {
      return new Response(
        JSON.stringify({ error: 'Medicine name is required' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
    if (!GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY not configured');
    }

    console.log('Searching for medicine:', medicineName);

    const prompt = `You are a medical information assistant. Provide comprehensive information about the medicine "${medicineName}".

CRITICAL INSTRUCTIONS - FOLLOW EXACTLY:

You MUST return ONLY a valid JSON object. Do NOT include any markdown, code blocks, or explanatory text before or after the JSON.

The JSON must have this EXACT structure with bilingual content:
{
  "description": {
    "english": "Detailed English description (2-3 sentences)",
    "hindi": "विस्तृत हिंदी विवरण (2-3 वाक्य)"
  },
  "uses": {
    "english": "• Use 1\\n• Use 2\\n• Use 3\\n• Use 4",
    "hindi": "• उपयोग 1\\n• उपयोग 2\\n• उपयोग 3\\n• उपयोग 4"
  },
  "precautions": {
    "english": "• Precaution 1\\n• Precaution 2\\n• Precaution 3\\n• Precaution 4",
    "hindi": "• सावधानी 1\\n• सावधानी 2\\n• सावधानी 3\\n• सावधानी 4"
  },
  "generics": ["Generic Name 1", "Generic Name 2", "Generic Name 3"]
}

REQUIREMENTS:
- Description: What the medicine is, active ingredient, what it treats (English + Hindi)
- Uses: 4-6 specific medical conditions/symptoms (English + Hindi, use \\n for line breaks)
- Precautions: 4-6 safety warnings, contraindications, side effects (English + Hindi, use \\n for line breaks)
- Generics: 3-5 generic alternatives or brand names

Return ONLY the JSON object. No other text.`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.4,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        }
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error:', response.status, errorText);
      throw new Error(`AI service error: ${response.status}`);
    }

    const aiData = await response.json();
    console.log('Received Gemini response');
    console.log('Full API response:', JSON.stringify(aiData, null, 2));

    const content = aiData.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!content) {
      throw new Error('No response from Gemini API');
    }

    console.log('Raw Gemini content:', content);

    // Try to parse JSON from the response
    let parsedData;
    try {
      // Remove markdown code blocks if present
      const jsonMatch = content.match(/```json\s*([\s\S]*?)\s*```/) || content.match(/```\s*([\s\S]*?)\s*```/);
      const jsonStr = jsonMatch ? jsonMatch[1] : content;
      parsedData = JSON.parse(jsonStr);

      console.log('Successfully parsed JSON data:', JSON.stringify(parsedData, null, 2));

      // Ensure all required fields exist
      if (!parsedData.description) {
        parsedData.description = { english: 'Information not available', hindi: 'जानकारी उपलब्ध नहीं है' };
      }
      if (!parsedData.uses) {
        parsedData.uses = { english: 'Consult a healthcare professional for usage information.', hindi: 'उपयोग की जानकारी के लिए स्वास्थ्य पेशेवर से परामर्श करें।' };
      }
      if (!parsedData.precautions) {
        parsedData.precautions = { english: 'Consult a healthcare professional for precautions.', hindi: 'सावधानियों के लिए स्वास्थ्य पेशेवर से परामर्श करें।' };
      }
      if (!parsedData.generics || !Array.isArray(parsedData.generics)) {
        parsedData.generics = [];
      }
    } catch (e) {
      console.error('Failed to parse AI response as JSON:', e);
      console.error('Content was:', content);
      // Fallback: create a structured response from the content
      parsedData = {
        description: { english: content.substring(0, 500), hindi: 'कृपया विस्तृत जानकारी के लिए स्वास्थ्य पेशेवर से परामर्श करें।' },
        uses: { english: 'Please consult a healthcare professional for usage information.', hindi: 'उपयोग की जानकारी के लिए कृपया स्वास्थ्य पेशेवर से परामर्श करें।' },
        precautions: { english: 'Please consult a healthcare professional for precautions.', hindi: 'सावधानियों के लिए कृपया स्वास्थ्य पेशेवर से परामर्श करें।' },
        generics: []
      };
    }

    return new Response(
      JSON.stringify(parsedData),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );

  } catch (error) {
    console.error('Error in search-medicine function:', error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : 'Internal server error'
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
