window.watsonAssistantChatOptions = {
    integrationID: "a0fce8d5-ed91-43e5-8d4d-5261600571ba", 
    region: "au-syd", 
    serviceInstanceID: "2dde1065-d3ab-4ba6-863f-663ecbecf68c",
    onLoad: async (instance) => { await instance.render(); }
};

// Dynamically load Watson Assistant script
setTimeout(function () {
    const script = document.createElement("script");
    script.src = "https://web-chat.global.assistant.watson.appdomain.cloud/versions/" + 
                 (window.watsonAssistantChatOptions.clientVersion || 'latest') + 
                 "/WatsonAssistantChatEntry.js";
    document.head.appendChild(script);
}, 1000);