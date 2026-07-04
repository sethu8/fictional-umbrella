function processCipher() {
    const cipherInput = document.getElementById("cipherInput").value;
    const outputDiv = document.getElementById("decodedOutput");
    
    // Safety check for empty or purely whitespace inputs
    if (!cipherInput.trim()) {
        outputDiv.textContent = "...";
        return;
    }
    
    // Criteria 1: Identify the length of the first word to use as our shift metric.
    // Regex splits by spaces safely ignoring duplicate space gaps.
    const wordsArray = cipherInput.trim().split(/\s+/);
    const shiftValue = wordsArray[0].length;
    
    let originalMessage = "";
    
    // Track through each character item by item
    for (let i = 0; i < cipherInput.length; i++) {
        const char = cipherInput[i];
        
        // Criteria 3: Check and preserve space structures immediately
        if (char === " ") {
            originalMessage += " ";
            continue;
        }
        
        const asciiCode = char.charCodeAt(0);
        
        // Criteria 3 & 4: Handle Uppercase characters (ASCII 65 to 90)
        if (asciiCode >= 65 && asciiCode <= 90) {
            let processedCode = ((asciiCode - 65 - shiftValue) % 26);
            if (processedCode < 0) processedCode += 26; // Resolves JS negative boundary wrap back to Z
            originalMessage += String.fromCharCode(processedCode + 65);
        }
        // Criteria 3 & 4: Handle Lowercase characters (ASCII 97 to 122)
        else if (asciiCode >= 97 && asciiCode <= 122) {
            let processedCode = ((asciiCode - 97 - shiftValue) % 26);
            if (processedCode < 0) processedCode += 26; // Resolves wrap back to z
            originalMessage += String.fromCharCode(processedCode + 97);
        }
        // Passthrough fallback for numbers/punctuation marks if they occur
        else {
            originalMessage += char;
        }
    }
    
    // Display our final text layer using the cursive CSS element
    outputDiv.textContent = originalMessage;
}
