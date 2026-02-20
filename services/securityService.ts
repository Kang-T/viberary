export interface ValidationResult {
    valid: boolean;
    error?: string;
}

/**
 * Validates the code for obvious malicious patterns or blocked keywords.
 * This is a heuristic check and not a guarantee of safety.
 */
export const validateCode = (code: string): ValidationResult => {
    // Check for javascript: protocol which can bypass some sandbox restrictions if used in links
    if (/javascript\s*:/i.test(code)) {
        return {
            valid: false,
            error: "보안상 'javascript:' 프로토콜은 사용할 수 없습니다."
        };
    }

    // Check for meta refresh with malicious redirects
    if (/<meta[^>]*http-equiv\s*=\s*["']?refresh["']?[^>]*content\s*=\s*["']?\d*;\s*url=javascript:/i.test(code)) {
        return {
            valid: false,
            error: "메타 태그를 통한 자바스크립트 실행은 허용되지 않습니다."
        };
    }

    // Check for obvious infinite loops (heuristic)
    // Catching specific patterns like `while (true)` or `for (;;)`
    // Note: This is very basic and can be bypassed, but catches common mistakes.
    if (/while\s*\(\s*true\s*\)/.test(code) || /for\s*\(\s*;\s*;\s*\)/.test(code)) {
        return {
            valid: false,
            error: "무한 루프(while(true) 등)가 감지되었습니다. 브라우저가 멈출 수 있으므로 업로드가 제한됩니다."
        };
    }

    // Check for accessing top-level window properties that might break the parent
    // Although sandbox prevents this, we want to discourage trying.
    if (/window\.top/.test(code) || /window\.parent/.test(code)) {
        // Warning only, or strict block? Let's strict block for now as requested "Strict CISO".
        return {
            valid: false,
            error: "window.top 또는 window.parent 접근은 허용되지 않습니다."
        };
    }

    return { valid: true };
};

/**
 * Injects a safety harness into the user's HTML code.
 * This harness overrides alert, confirm, and prompt to prevent infinite loops.
 */
export const sanitizeAndInject = (htmlCode: string): string => {
    const safetyHarness = `
    <script>
      (function() {
        const MAX_DIALOGS = 10;
        let dialogCount = 0;
        
        function checkLimit(type) {
          if (dialogCount >= MAX_DIALOGS) {
            throw new Error(\`Security Alert: Too many \${type} calls. Execution stopped.\`);
          }
          dialogCount++;
        }

        const originalAlert = window.alert;
        window.alert = function(msg) {
          checkLimit('alert');
          return originalAlert(msg);
        };

        const originalConfirm = window.confirm;
        window.confirm = function(msg) {
          checkLimit('confirm');
          return originalConfirm(msg);
        };

        const originalPrompt = window.prompt;
        window.prompt = function(msg, defaultText) {
          checkLimit('prompt');
          return originalPrompt(msg, defaultText);
        };
        
        // Block window.open
        window.open = function() {
            console.warn("Security Alert: window.open is blocked.");
            return null;
        };
        
        console.log("Security harness loaded. Dialogs limited to " + MAX_DIALOGS + ".");
      })();
    </script>
  `;

    // Inject right after <head> or at the beginning if no head
    if (htmlCode.includes('<head>')) {
        return htmlCode.replace('<head>', '<head>' + safetyHarness);
    } else if (htmlCode.includes('<html>')) {
        return htmlCode.replace('<html>', '<html><head>' + safetyHarness + '</head>');
    } else {
        // If no html/head tags, just prepend it
        return safetyHarness + htmlCode;
    }
};
