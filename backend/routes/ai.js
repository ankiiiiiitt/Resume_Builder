const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const auth = require('../middleware/auth');

// Support for multiple providers
const getEnhancedText = async (type, text, context) => {
  const providers = [];
  
  if (process.env.GROQ_API_KEY) providers.push('groq');
  if (process.env.XAI_API_KEY) providers.push('xai');
  if (process.env.GEMINI_API_KEY) providers.push('gemini');
  
  // If no keys, return mock immediately
  if (providers.length === 0) {
    console.log('Using mock AI response (No API keys found)');
    return getMockResponse(type, text);
  }

  // Priority: Groq -> XAI -> Gemini
  let activeProvider = providers[0];
  
  try {
    if (activeProvider === 'groq') {
       return await callGroq(type, text, context);
    } else if (activeProvider === 'xai') {
      return await callXAI(type, text, context);
    } else {
       return await callGemini(type, text, context);
    }
  } catch (error) {
    console.error(`${activeProvider} API Error:`, error.message);
    // If one fails, try mock as ultimate fallback
    return getMockResponse(type, text);
  }
};

const callXAI = async (type, text, context) => {
  const prompt = getPrompt(type, text, context);
  const response = await fetch('https://api.x.ai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.XAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'grok-beta',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || 'xAI API error');
  }

  const data = await response.json();
  return data.choices[0].message.content.trim();
};

const callGroq = async (type, text, context, modelTry = 'llama-3.3-70b-versatile') => {
  const prompt = getPrompt(type, text, context);
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: modelTry,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      const errorMessage = errorData.error?.message || 'Groq API error';
      
      // If the model is not found, try a more standard fallback
      if (response.status === 404 && modelTry !== 'llama-3.1-70b-versatile') {
         console.log(`Model ${modelTry} not found. Trying fallback...`);
         return await callGroq(type, text, context, 'llama-3.1-70b-versatile');
      }
      
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  } catch (error) {
     // If we failed with first model and haven't tried fallback yet
     if (modelTry !== 'llama-3.1-70b-versatile' && !error.message.includes('Auth')) {
        return await callGroq(type, text, context, 'llama-3.1-70b-versatile');
     }
     throw error;
  }
};

const callGemini = async (type, text, context) => {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const prompt = getPrompt(type, text, context);
  
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text().trim();
};

const getPrompt = (type, text, context) => {
  switch (type) {
    case 'summary':
      return `Enhance the following professional summary for a resume to make it more impactful and professional. Keep it concise (2-3 sentences).
      Original Text: "${text}"
      ${context ? `Additional context: ${context}` : ''}
      Return only the enhanced summary text.`;
    case 'description':
      return `Improve the following job or project description for a resume. Use strong action verbs, quantify achievements if possible, and make it concise and professional.
      Original Description: "${text}"
      Return only the improved description text.`;
    case 'skills':
      return `The user knows: "${text}". Suggest 5-8 related professional skills or keywords that would look good on a resume based on this. 
      Return them as a comma-separated list, nothing else.`;
    case 'grammar':
      return `Fix any grammar, spelling, or punctuation errors in the following text while keeping the professional tone suitable for a resume.
      Text: "${text}"
      Return only the corrected text.`;
    default:
      return text;
  }
};

const getMockResponse = (type, text) => {
  switch (type) {
    case 'summary': return "Result-oriented software engineer with expertise in MERN stack and cloud architecture. Proven track record of delivering scalable web applications and optimizing backend performance.";
    case 'description': return "Developed and maintained high-performance web applications using React and Node.js, resulting in a 30% increase in user engagement and streamlined deployment pipelines.";
    case 'skills': return "JavaScript, TypeScript, React, Node.js, MongoDB, Express, AWS, Docker, Kubernetes, GraphQL, REST API";
    case 'grammar': return text.charAt(0).toUpperCase() + text.slice(1);
    default: return "This is a mock AI response for testing.";
  }
};

router.post('/enhance', auth, async (req, res) => {
  const { type, text, context } = req.body;

  if (!text && type !== 'skills') {
    return res.status(400).json({ message: 'Text is required' });
  }

  try {
    const enhancedText = await getEnhancedText(type, text, context);
    res.json({ enhancedText });
  } catch (error) {
    console.error('AI Enhancement Error:', error);
    res.status(500).json({ message: 'AI processing failed. Check your API keys or internet connection.' });
  }
});

module.exports = router;

