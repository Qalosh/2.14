const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 600,             // Завдання 3: Змінено розміри
        height: 400,            // Завдання 3: Змінено розміри
        resizable: false,       // Завдання 3: Заборона зміни розміру
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        }
    });

    win.removeMenu();           // Завдання 3: Вимкнено стандартне меню
    
    // Завантаження index.html з кореневої папки
    win.loadFile(path.join(__dirname, '../index.html'));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});