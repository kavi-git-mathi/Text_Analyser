const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to serve static files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

class TextAnalyzer {
    /**
     * Analyzes the given text and returns various statistics
     * @param {string} text - The input text to analyze
     * @returns {object} Analysis results
     */
    static analyzeText(text) {
        if (!text || text.trim() === '') {
            return {
                wordCount: 0,
                characterCount: 0,
                spaceCount: 0,
                lineCount: 0,
                characterCountWithoutSpaces: 0,
                sentenceCount: 0,
                paragraphCount: 0
            };
        }

        // Calculate various metrics
        const words = text.trim().split(/\s+/).filter(word => word.length > 0);
        const wordCount = words.length;
        const characterCount = text.length;
        const spaceCount = (text.match(/ /g) || []).length;
        const lines = text.split('\n').filter(line => line.trim().length > 0);
        const lineCount = lines.length;
        const characterCountWithoutSpaces = text.replace(/\s/g, '').length;
        const sentenceCount = (text.match(/[.!?]+/g) || []).length;
        const paragraphCount = (text.match(/\n\s*\n/g) || []).length + 1;

        // Calculate reading time (average reading speed: 200 words per minute)
        const readingTimeMinutes = wordCount / 200;

        return {
            wordCount,
            characterCount,
            spaceCount,
            lineCount,
            characterCountWithoutSpaces,
            sentenceCount,
            paragraphCount,
            readingTime: readingTimeMinutes.toFixed(1)
        };
    }
}

// API endpoint for text analysis
app.post('/analyze', (req, res) => {
    try {
        const { text } = req.body;
        
        if (!text && text !== '') {
            return res.status(400).json({ 
                error: 'No text provided' 
            });
        }

        const analysis = TextAnalyzer.analyzeText(text);
        res.json(analysis);
    } catch (error) {
        console.error('Analysis error:', error);
        res.status(500).json({ 
            error: 'Internal server error during analysis' 
        });
    }
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(` Text Analyzer Web App running on http://localhost:${PORT}`);
    console.log(` Access the application in your web browser!`);
});

module.exports = TextAnalyzer;