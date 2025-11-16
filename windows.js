// Windows Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('🪟 Windows Page Loaded!');
    initWindowActions();
});

function initWindowActions() {
    const openNewTab = document.getElementById('openNewTab');
    const openNewWindow = document.getElementById('openNewWindow');

    openNewTab.addEventListener('click', function() {
        const newTab = window.open('about:blank', '_blank');
        if (newTab) {
            newTab.document.write(`
                <html>
                    <head>
                        <title>New Tab - Automation Practice</title>
                        <style>
                            body { font-family: Arial; padding: 40px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }
                            h1 { font-size: 2.5em; margin-bottom: 20px; }
                            p { font-size: 1.2em; }
                            .info { background: rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; margin: 20px auto; max-width: 600px; }
                        </style>
                    </head>
                    <body>
                        <h1>🎯 New Tab Opened!</h1>
                        <div class="info">
                            <p>This is a new browser tab for automation practice.</p>
                            <p><strong>Practice switching between windows/tabs in your tests.</strong></p>
                            <p id="tabInfo">Tab opened at: ${new Date().toLocaleString()}</p>
                        </div>
                        <button onclick="window.close()" style="padding: 12px 24px; font-size: 1em; background: white; color: #667eea; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">Close This Tab</button>
                    </body>
                </html>
            `);
        }
    });

    openNewWindow.addEventListener('click', function() {
        const newWindow = window.open('about:blank', 'AutomationWindow', 'width=600,height=400,left=100,top=100');
        if (newWindow) {
            newWindow.document.write(`
                <html>
                    <head>
                        <title>New Window - Automation Practice</title>
                        <style>
                            body { font-family: Arial; padding: 30px; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; }
                            h1 { font-size: 2em; }
                            .window-info { background: rgba(255,255,255,0.2); padding: 15px; border-radius: 8px; margin: 15px 0; }
                            button { padding: 10px 20px; margin: 5px; font-size: 1em; cursor: pointer; border: none; border-radius: 5px; }
                        </style>
                    </head>
                    <body>
                        <h1>🪟 New Window Opened!</h1>
                        <div class="window-info">
                            <p>This is a separate browser window.</p>
                            <p><strong>Window Name:</strong> AutomationWindow</p>
                            <p id="windowTime">Opened at: ${new Date().toLocaleString()}</p>
                        </div>
                        <button onclick="alert('Alert from new window!')" style="background: white; color: #f5576c;">Test Alert</button>
                        <button onclick="window.close()" style="background: #333; color: white;">Close Window</button>
                    </body>
                </html>
            `);
        }
    });
}
