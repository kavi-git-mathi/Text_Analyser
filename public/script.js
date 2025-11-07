class TextAnalyzerApp {
    constructor() {
        this.initializeElements();
        this.bindEvents();
    }

    initializeElements() {
        this.textInput = document.getElementById('textInput');
        this.analyzeBtn = document.getElementById('analyzeBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.sampleBtn = document.getElementById('sampleBtn');
        this.loading = document.getElementById('loading');
        this.results = document.getElementById('results');
        this.error = document.getElementById('error');
        
        // Result elements
        this.wordCount = document.getElementById('wordCount');
        this.charCountWithSpaces = document.getElementById('charCountWithSpaces');
        this.charCountWithoutSpaces = document.getElementById('charCountWithoutSpaces');
        this.spaceCount = document.getElementById('spaceCount');
        this.lineCount = document.getElementById('lineCount');
        this.sentenceCount = document.getElementById('sentenceCount');
        this.paragraphCount = document.getElementById('paragraphCount');
        this.readingTime = document.getElementById('readingTime');
    }

    bindEvents() {
        this.analyzeBtn.addEventListener('click', () => this.analyzeText());
        this.clearBtn.addEventListener('click', () => this.clearText());
        this.sampleBtn.addEventListener('click', () => this.loadSampleText());
        
        // Analyze on Enter key (Ctrl + Enter)
        this.textInput.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.analyzeText();
            }
        });
    }

    async analyzeText() {
        const text = this.textInput.value.trim();
        
        if (!text) {
            this.showError('Please enter some text to analyze.');
            return;
        }

        this.showLoading();
        this.hideError();
        this.hideResults();

        try {
            const response = await fetch('/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text })
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const analysis = await response.json();
            this.displayResults(analysis);
            
        } catch (error) {
            console.error('Error analyzing text:', error);
            this.showError('Failed to analyze text. Please try again.');
        } finally {
            this.hideLoading();
        }
    }

    displayResults(analysis) {
        // Update all result elements with animation
        this.animateValue(this.wordCount, 0, analysis.wordCount, 1000);
        this.animateValue(this.charCountWithSpaces, 0, analysis.characterCount, 1000);
        this.animateValue(this.charCountWithoutSpaces, 0, analysis.characterCountWithoutSpaces, 1000);
        this.animateValue(this.spaceCount, 0, analysis.spaceCount, 1000);
        this.animateValue(this.lineCount, 0, analysis.lineCount, 1000);
        this.animateValue(this.sentenceCount, 0, analysis.sentenceCount, 1000);
        this.animateValue(this.paragraphCount, 0, analysis.paragraphCount, 1000);
        this.animateValue(this.readingTime, 0, parseFloat(analysis.readingTime), 1000);
        
        this.showResults();
    }

    animateValue(element, start, end, duration) {
        const startTime = performance.now();
        const difference = end - start;
        
        function updateValue(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const value = start + (difference * easeOutQuart);
            
            element.textContent = Math.round(value).toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateValue);
            } else {
                element.textContent = end.toLocaleString();
            }
        }
        
        requestAnimationFrame(updateValue);
    }

    clearText() {
        this.textInput.value = '';
        this.hideResults();
        this.hideError();
        this.textInput.focus();
    }

    loadSampleText() {
        const sampleText = `Hello! This is a sample text for analysis.

This demonstrates how the Text Analyzer works with multiple paragraphs. You can see how it counts words, characters, spaces, lines, and even estimates reading time.

The application provides comprehensive text statistics that can be useful for writers, students, and content creators. Try entering your own text to see the analysis in action!

Features include:
- Word count
- Character count (with and without spaces)
- Space count
- Line count
- Sentence count
- Paragraph count
- Reading time estimation

Enjoy using Text Analyzer Pro!`;
        
        this.textInput.value = sampleText;
        this.hideError();
        this.hideResults();
    }

    showLoading() {
        this.loading.classList.remove('hidden');
    }

    hideLoading() {
        this.loading.classList.add('hidden');
    }

    showResults() {
        this.results.classList.remove('hidden');
    }

    hideResults() {
        this.results.classList.add('hidden');
    }

    showError(message) {
        this.error.classList.remove('hidden');
        document.getElementById('errorText').textContent = message;
    }

    hideError() {
        this.error.classList.add('hidden');
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TextAnalyzerApp();
});