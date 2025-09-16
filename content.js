// Text Filter Pro - Content Script for YouTube
// Performs real-time text replacement on YouTube pages

(function() {
    'use strict';

    // Text replacement patterns - case sensitive matching
    const replacements = [
        { pattern: /Private Parts/g, replacement: 'YKW' },
        { pattern: /Private parts/g, replacement: 'YKW' },
        { pattern: /private parts/g, replacement: 'ykw' }
    ];

    // Selectors for elements to exclude from replacement (input fields, editable areas)
    const excludedSelectors = [
        'input',
        'textarea',
        '[contenteditable="true"]',
        '[contenteditable=""]',
        'script',
        'style',
        'noscript'
    ];

    // Check if element should be excluded from text replacement
    function isExcludedElement(element) {
        if (!element || !element.matches) return true;
        
        for (const selector of excludedSelectors) {
            if (element.matches(selector)) {
                return true;
            }
        }
        
        // Check if element is inside an excluded parent
        for (const selector of excludedSelectors) {
            if (element.closest(selector)) {
                return true;
            }
        }
        
        return false;
    }

    // Replace text in a single text node
    function replaceTextInNode(textNode) {
        if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return;
        
        let text = textNode.textContent;
        let hasChanges = false;

        // Apply all replacement patterns
        for (const { pattern, replacement } of replacements) {
            if (pattern.test(text)) {
                text = text.replace(pattern, replacement);
                hasChanges = true;
            }
        }

        // Update the text node if changes were made
        if (hasChanges) {
            textNode.textContent = text;
        }
    }

    // Process all text nodes within an element
    function processElement(element) {
        if (isExcludedElement(element)) return;

        // Create a TreeWalker to find all text nodes
        const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: function(node) {
                    // Skip text nodes inside excluded elements
                    if (isExcludedElement(node.parentElement)) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );

        const textNodes = [];
        let node;
        
        // Collect all text nodes first to avoid live NodeList issues
        while (node = walker.nextNode()) {
            textNodes.push(node);
        }

        // Process each text node
        textNodes.forEach(replaceTextInNode);
    }

    // Process the entire page
    function processPage() {
        processElement(document.body);
    }

    // Debounced processing function to improve performance
    let processingTimeout;
    function debouncedProcess() {
        clearTimeout(processingTimeout);
        processingTimeout = setTimeout(processPage, 100);
    }

    // MutationObserver to handle dynamic content changes
    const observer = new MutationObserver(function(mutations) {
        let shouldProcess = false;

        mutations.forEach(function(mutation) {
            // Check if nodes were added
            if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                mutation.addedNodes.forEach(function(node) {
                    // Only process element nodes and text nodes
                    if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
                        shouldProcess = true;
                        
                        // Process the added node immediately if it's an element
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            processElement(node);
                        } else if (node.nodeType === Node.TEXT_NODE) {
                            replaceTextInNode(node);
                        }
                    }
                });
            }
            
            // Check if text content was modified
            if (mutation.type === 'characterData') {
                replaceTextInNode(mutation.target);
                shouldProcess = true;
            }
        });

        // Debounced full page processing for complex changes
        if (shouldProcess) {
            debouncedProcess();
        }
    });

    // Start observing when the page is ready
    function initializeExtension() {
        console.log('Text Filter Pro: Initializing on YouTube');
        
        // Process existing content
        processPage();
        
        // Start observing for changes
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });

        console.log('Text Filter Pro: Active and monitoring page changes');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeExtension);
    } else {
        initializeExtension();
    }

    // Additional initialization for YouTube's single-page app navigation
    let lastUrl = location.href;
    new MutationObserver(() => {
        const url = location.href;
        if (url !== lastUrl) {
            lastUrl = url;
            // Delay processing to allow YouTube to load new content
            setTimeout(() => {
                console.log('Text Filter Pro: Processing new YouTube page');
                processPage();
            }, 1000);
        }
    }).observe(document, { subtree: true, childList: true });

})();