// Global variables for Firebase configuration (provided by Canvas environment)
            const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
            const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : null;
            const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null; 

            // DOM Element References
            const textInput = document.getElementById('text-input');
            const charCount = document.getElementById('char-count');
            const enhanceTextBtn = document.getElementById('enhance-text-btn');
            const enhanceBanglishBtn = document.getElementById('enhance-banglish-btn');
            const banglishToBanglaBtn = document.getElementById('banglish-to-bangla-btn');
            const partsOfSpeechBtn = document.getElementById('parts-of-speech-btn'); // New button reference
            const tenseAnalysisBtn = document.getElementById('tense-analysis-btn');   // New button reference

            // Output Area elements
            const originalTextDisplay = document.getElementById('original-text-display');
            const correctedTextDisplay = document.getElementById('corrected-text-display');
            const variationsOutputArea = document.getElementById('variations-output-area');
            const loadingIndicator = document.getElementById('loading-indicator');
            const copyMessage = document.getElementById('copy-message');

            // Settings Modal Elements
            const settingsBtn = document.getElementById('settings-btn');
            const settingsModal = document.getElementById('settings-modal');
            const settingsCloseBtn = document.getElementById('settings-close-btn');
            const settingsCancelBtn = document.getElementById('settings-cancel-btn');
            const settingsSaveBtn = document.getElementById('settings-save-btn');
            const geminiApiKeyInput = document.getElementById('gemini-api-key');

            // Edit Tones Modal Elements
            const editTonesBtn = document.getElementById('edit-tones-btn');
            const editTonesModal = document.getElementById('edit-tones-modal');
            const editTonesCloseBtn = document.getElementById('edit-tones-close-btn');
            const editTonesCancelBtn = document.getElementById('edit-tones-cancel-btn');
            const editTonesSaveBtn = document.getElementById('edit-tones-save-btn');
            const tonesList = document.getElementById('tones-list');
            const addToneInput = document.getElementById('add-tone-input');
            const addToneBtn = document.getElementById('add-tone-btn');

            // State variables for tones
            let customTones = [];
            const defaultTones = [
                "Friendly",
                "Casual",
                "Professional",
                "Semi-Professional",
                "Conversational",
                "Formal",
                "Assertive",
                "Persuasive",
                "Neutral",
                "Funny",
                "Excited",
                "Luxurious",
                "Dramatic",
                "Optimistic",
                "Dramatic"
            ];

            /**
             * Counts the number of lines in a given text.
             * @param {string} text The input text.
             * @returns {number} The number of lines.
             */
            function countLines(text) {
                if (!text) return 0;
                return text.split('\n').length;
            }

            /**
             * Copies text to the clipboard and shows a temporary message.
             * @param {string} text The text to copy.
             */
            function copyToClipboard(text) {
                document.execCommand('copy'); // For clipboard copy in iframes
                const textarea = document.createElement('textarea');
                textarea.value = text;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);

                copyMessage.classList.add('show');
                setTimeout(() => {
                    copyMessage.classList.remove('show');
                }, 1500); // Hide message after 1.5 seconds
            }

            /**
             * Opens a given modal by removing the 'hidden' class and adding 'flex'.
             * Also applies the 'open' class for transition effects.
             * @param {HTMLElement} modalElement The modal element to open.
             */
            function openModal(modalElement) {
                modalElement.classList.remove('hidden');
                modalElement.classList.add('flex', 'open');
            }

            /**
             * Closes a given modal by adding the 'hidden' class and removing 'flex'.
             * Also removes the 'open' class for transition effects.
             * @param {HTMLElement} modalElement The modal element to close.
             */
            function closeModal(modalElement) {
                modalElement.classList.remove('open');
                modalElement.classList.add('hidden');
                // Remove flex after a short delay to allow transition to complete
                setTimeout(() => {
                    modalElement.classList.remove('flex');
                }, 300);
            }

            /**
             * Renders the custom tones into the tones list in the Edit Tones modal.
             * Clears existing list items and recreates them based on the `customTones` array.
             */
            function renderTones() {
                tonesList.innerHTML = ''; // Clear current tones
                if (customTones.length === 0) {
                    tonesList.innerHTML = '<p class="text-gray-500 text-center" style="color: var(--text-accent);">No custom tones added yet.</p>';
                    return;
                }

                customTones.forEach((tone, index) => {
                    const toneItem = document.createElement('div');
                    toneItem.className = 'flex items-center justify-between p-3 rounded-lg border';
                    toneItem.style.backgroundColor = 'var(--dark-bg-primary)';
                    toneItem.style.borderColor = 'rgba(255, 255, 255, 0.08)'; /* Border, no glow */
                    toneItem.innerHTML = `
                        <span class="font-medium" style="color: var(--text-light);">${tone}</span>
                        <button class="delete-tone-btn text-red-500 hover:text-red-700 transition duration-200" data-index="${index}">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    `;
                    tonesList.appendChild(toneItem);
                });

                // Add event listeners for delete buttons
                tonesList.querySelectorAll('.delete-tone-btn').forEach(button => {
                    button.addEventListener('click', (event) => {
                        const indexToDelete = parseInt(event.currentTarget.dataset.index);
                        customTones.splice(indexToDelete, 1); // Remove the tone from array
                        renderTones(); // Re-render the list
                    });
                });
            }

            /**
             * Displays a message in the output area.
             * @param {HTMLElement} targetElement The element to display the message in.
             * @param {string} message The message to display.
             * @param {boolean} isError If true, styles the message as an error.
             */
            function displayMessageInElement(targetElement, message, isError = false) {
                targetElement.textContent = message;
                if (isError) {
                    targetElement.style.color = '#ef4444'; /* Tailwind red-500 */
                    targetElement.style.fontWeight = 'semibold';
                } else {
                    targetElement.style.color = 'var(--text-light)';
                    targetElement.style.fontWeight = 'normal';
                }
            }

            /**
             * Calls the Gemini API to generate text based on the given prompt and input.
             * @param {string} basePrompt The base instruction for the AI.
             * @param {string} inputText The text provided by the user.
             * @param {string} [tone] Optional: The selected tone for generation.
             * @returns {Promise<string>} A promise that resolves with the generated text or an.
             */
            async function callGeminiApi(basePrompt, inputText, tone = '') {
                let apiKey = localStorage.getItem('geminiApiKey');
                if (!apiKey) {
                    return "Error: Gemini API Key not set. Please go to Settings to set it.";
                }

                if (!inputText.trim()) {
                    return "Error: Please enter some text before using the genie.";
                }

                let fullPrompt = basePrompt;
                if (tone) {
                    fullPrompt = `Using a '${tone}' tone, ${basePrompt}`;
                }

                try {
                    let chatHistory = [{ role: "user", parts: [{ text: `${fullPrompt}\n\n${inputText}` }] }];
                    const payload = { contents: chatHistory };
                    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

                    const response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (!response.ok) {
                        // Attempt to parse error data even if response is not OK
                        const errorData = await response.json().catch(() => ({})); // Catch JSON parse error for non-OK responses
                        throw new Error(`API error: ${response.status} - ${errorData.error ? errorData.error.message : response.statusText || 'Unknown error'}`);
                    }

                    let result;
                    try {
                        result = await response.json();
                    } catch (jsonError) {
                        // This specifically catches SyntaxError: Unexpected end of input or other JSON parsing errors
                        console.error("JSON parsing error:", jsonError);
                        return "Error: Received incomplete or malformed response from the API. Please try again.";
                    }

                    if (result.candidates && result.candidates.length > 0 &&
                        result.candidates[0].content && result.candidates[0].content.parts &&
                        result.candidates[0].content.parts.length > 0) {
                        return result.candidates[0].content.parts[0].text;
                    } else {
                        return "No content was generated. Please try a different input or prompt.";
                    }

                } catch (error) {
                    console.error("Error calling Gemini API:", error);
                    return `Failed to generate text: ${error.message}. Please check your API key and try again.`;
                }
            }

            /**
             * Orchestrates the text enhancement for all tones, matching the UI design and line count.
             */
            async function enhanceTextAllTones() {
                const inputText = textInput.value;
                const inputLineCount = countLines(inputText);

                if (!inputText.trim()) {
                    displayMessageInElement(originalTextDisplay, "Please enter some text before using the genie.", true);
                    correctedTextDisplay.textContent = "";
                    variationsOutputArea.innerHTML = "";
                    return;
                }

                let apiKey = localStorage.getItem('geminiApiKey');
                if (!apiKey) {
                    displayMessageInElement(originalTextDisplay, "Please set your Gemini API Key in the Settings.", true);
                    openModal(settingsModal);
                    correctedTextDisplay.textContent = "";
                    variationsOutputArea.innerHTML = "";
                    return;
                }

                // Clear previous results and show loader
                originalTextDisplay.textContent = inputText;
                correctedTextDisplay.textContent = "Generating...";
                variationsOutputArea.innerHTML = ''; // Clear variations area
                loadingIndicator.style.display = 'block';

                // 1. Generate Corrected Text (using "Neutral" as default correction)
                const correctionPrompt = `Correct grammar, spelling, and punctuation of the following text. Provide ONLY the corrected text. Aim to have ${inputLineCount} lines. Do not add any introductory or concluding sentences.`;
                const correctedText = await callGeminiApi(correctionPrompt, inputText, "Neutral");
                displayMessageInElement(correctedTextDisplay, correctedText, correctedText.startsWith("Error:"));

                // 2. Generate Variations
                const variationBasePrompt = `Rephrase the following text into a '{tone}' tone. Provide ONLY the rephrased content, line by line, maintaining the original number of lines (${inputLineCount}). Do not add any introductory or concluding sentences.`;

                // Filter out "Neutral" if it was used for corrected text, to avoid duplication in variations
                const tonesForVariations = customTones.filter(tone => tone !== "Neutral");

                for (const tone of tonesForVariations) {
                    const generatedVariation = await callGeminiApi(variationBasePrompt, inputText, tone);

                    const variationButton = document.createElement('button');
                    variationButton.className = `flex flex-col items-start p-4 rounded-lg shadow-sm transition duration-200 w-full text-left cursor-pointer variation-button`;
                    
                    // Set background color for the tone label within the button
                    let toneLabelBgClass = 'tone-label-bg-default';
                    if (tone === "Friendly") toneLabelBgClass = 'tone-label-bg-friendly';
                    else if (tone === "Casual") toneLabelBgClass = 'tone-label-bg-friendly';
                    else if (tone === "Professional") toneLabelBgClass = 'tone-label-bg-professional';
                    else if (tone === "Semi-Professional") toneLabelBgClass = 'tone-label-bg-professional';
                    else if (tone === "Conversational") toneLabelBgClass = 'tone-label-bg-casual';
                    else if (tone === "Formal") toneLabelBgClass = 'tone-label-bg-casual';
                    else if (tone === "Assertive") toneLabelBgClass = 'tone-label-bg-funny';
                    else if (tone === "Persuasive") toneLabelBgClass = 'tone-label-bg-funny';
                    

                    variationButton.innerHTML = `
                        <div class="${toneLabelBgClass} text-white font-semibold py-1 px-3 rounded-md mb-2 text-sm">${tone}</div>
                        <div class="text-sm whitespace-pre-wrap variation-text">${generatedVariation}</div>
                    `;
                    variationButton.onclick = () => copyToClipboard(generatedVariation);
                    variationsOutputArea.appendChild(variationButton);
                }

                loadingIndicator.style.display = 'none';
            }


            // Event Listeners
            document.addEventListener('DOMContentLoaded', () => {
                // Initialize character count
                charCount.textContent = textInput.value.length;

                // Load API key from local storage
                const savedApiKey = localStorage.getItem('geminiApiKey');
                if (savedApiKey) {
                    geminiApiKeyInput.value = savedApiKey;
                }

                // Load custom tones from local storage or use defaults
                const savedTones = localStorage.getItem('customTones');
                if (savedTones) {
                    try {
                        customTones = JSON.parse(savedTones);
                    } catch (e) {
                        console.error("Error parsing saved tones from localStorage, using defaults.", e);
                        customTones = [...defaultTones];
                    }
                } else {
                    customTones = [...defaultTones];
                }
                renderTones(); // Initial render of tones


                // Textarea input event
                textInput.addEventListener('input', () => {
                    charCount.textContent = textInput.value.length;
                });

                // Settings Modal Buttons
                settingsBtn.addEventListener('click', () => openModal(settingsModal));
                settingsCloseBtn.addEventListener('click', () => closeModal(settingsModal));
                settingsCancelBtn.addEventListener('click', () => closeModal(settingsModal));
                settingsSaveBtn.addEventListener('click', () => {
                    localStorage.setItem('geminiApiKey', geminiApiKeyInput.value.trim());
                    displayMessageInElement(originalTextDisplay, "API Key saved successfully!", false);
                    closeModal(settingsModal);
                });

                // Edit Tones Modal Buttons
                editTonesBtn.addEventListener('click', () => openModal(editTonesModal));
                editTonesCloseBtn.addEventListener('click', () => closeModal(editTonesModal));
                editTonesCancelBtn.addEventListener('click', () => closeModal(editTonesModal));
                editTonesSaveBtn.addEventListener('click', () => {
                    localStorage.setItem('customTones', JSON.stringify(customTones));
                    renderTones(); // Re-render tones after saving to reflect any changes made in the modal
                    displayMessageInElement(originalTextDisplay, "Tones saved successfully!", false);
                    closeModal(editTonesModal);
                });

                addToneBtn.addEventListener('click', () => {
                    const newTone = addToneInput.value.trim();
                    if (newTone && !customTones.includes(newTone)) {
                        customTones.push(newTone);
                        addToneInput.value = '';
                        renderTones();
                    } else if (customTones.includes(newTone)) {
                        console.warn("Tone already exists!");
                    }
                });

                // New functionality: Parts of Speech and Tense Analysis
                partsOfSpeechBtn.addEventListener('click', async () => {
                    const inputText = textInput.value;
                    if (!inputText.trim()) {
                        displayMessageInElement(originalTextDisplay, "Please enter text to analyze Parts of Speech.", true);
                        correctedTextDisplay.textContent = "";
                        variationsOutputArea.innerHTML = "";
                        return;
                    }

                    originalTextDisplay.textContent = inputText;
                    correctedTextDisplay.textContent = "Analyzing Parts of Speech...";
                    variationsOutputArea.innerHTML = ""; // Clear variations
                    loadingIndicator.style.display = 'block';

                    const prompt = `Perform a Parts of Speech analysis for the following English text. List each word and its corresponding part of speech. Do not add any introductory or concluding sentences.
Text: "${inputText}"`;
                    const result = await callGeminiApi(prompt, inputText);
                    displayMessageInElement(correctedTextDisplay, result, result.startsWith("Error:"));
                    loadingIndicator.style.display = 'none';
                });

                tenseAnalysisBtn.addEventListener('click', async () => {
                    const inputText = textInput.value;
                    if (!inputText.trim()) {
                        displayMessageInElement(originalTextDisplay, "Please enter text to analyze Tense.", true);
                        correctedTextDisplay.textContent = "";
                        variationsOutputArea.innerHTML = "";
                        return;
                    }

                    originalTextDisplay.textContent = inputText;
                    correctedTextDisplay.textContent = "Analyzing Tense...";
                    variationsOutputArea.innerHTML = ""; // Clear variations
                    loadingIndicator.style.display = 'block';

                    const prompt = `Identify the tense of the following English sentences/text. For each sentence, state its tense. Do not add any introductory or concluding sentences.
Text: "${inputText}"`;
                    const result = await callGeminiApi(prompt, inputText);
                    displayMessageInElement(correctedTextDisplay, result, result.startsWith("Error:"));
                    loadingIndicator.style.display = 'none';
                });


                // Original action buttons
                enhanceTextBtn.addEventListener('click', enhanceTextAllTones);

                enhanceBanglishBtn.addEventListener('click', async () => {
                    const generatedText = await callGeminiApi("Improve the grammar, vocabulary, and natural flow of the following 'Banglish' (mixed Bengali and English) text, making it more coherent while retaining the original intent.Do not add any introductory or concluding sentences.:", textInput.value);
                    displayMessageInElement(originalTextDisplay, "", false); // Clear previous output if any
                    correctedTextDisplay.textContent = ""; // Clear
                    variationsOutputArea.innerHTML = ""; // Clear
                    displayMessageInElement(originalTextDisplay, textInput.value, false);
                    displayMessageInElement(correctedTextDisplay, generatedText, generatedText.startsWith("Error:"));
                });

                banglishToBanglaBtn.addEventListener('click', async () => {
                    const generatedText = await callGeminiApi("Translate the following 'Banglish' (mixed Bengali and English) text completely into standard Bengali (Bangla).Do not add any introductory or concluding sentences.:", textInput.value);
                    displayMessageInElement(originalTextDisplay, "", false);
                    correctedTextDisplay.textContent = "";
                    variationsOutputArea.innerHTML = "";
                    displayMessageInElement(originalTextDisplay, textInput.value, false);
                    displayMessageInElement(correctedTextDisplay, generatedText, generatedText.startsWith("Error:"));
                });
            });