console.log('n8n editor DOM ready (NodeGuard content script injected)');

// The Auditor Hook
function scanForNodes() {
  const nodes = document.querySelectorAll('.node-container, .canvas-node, .jtk-node');
  const results = [];

  nodes.forEach(node => {
    const textContent = node.textContent || '';
    const nameNode = node.querySelector('.title, .name');
    const nodeName = nameNode ? nameNode.textContent : 'Unknown Node';

    // Simple mock heuristic for unsaved changes or secrets
    // In a real scenario, this might need deeper integration into the n8n state
    const hasUnsavedChanges = node.classList.contains('unsaved');
    const hasOpenAIKey = textContent.includes('sk-');

    if (hasUnsavedChanges || hasOpenAIKey) {
      results.push({
        name: nodeName,
        hasUnsavedChanges,
        hasOpenAIKey,
        textContentSample: textContent.substring(0, 50) + '...'
      });
    }
  });

  return results;
}

// Basic DOM observer
const observer = new MutationObserver((mutations) => {
  // Can be used to reactively scan when new nodes are added to the canvas
  let shouldScan = false;
  for (const mutation of mutations) {
    if (mutation.type === 'childList') {
      shouldScan = true;
      break;
    }
  }

  // if (shouldScan) {
  //   const issues = scanForNodes();
  //   if (issues.length > 0) {
  //     console.warn('NodeGuard: Found potential issues', issues);
  //   }
  // }
});

// Start observing the document body or a specific canvas element if we know it
observer.observe(document.body, { childList: true, subtree: true });

// The Message Bridge
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'scan_workflow') {
    console.log('NodeGuard: Scanning workflow for hardcoded keys and issues...');
    const issues = scanForNodes();
    sendResponse({ success: true, issues });
  }
  return true; // Keep the message channel open for async response if needed
});
