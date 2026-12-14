const electron  = require('electron');
const {app, BrowserWindow} = electron;
// const app = electron.app;

app.on('ready', function(){
    // console.log("App is now ready!");
    const mainWindow = new BrowserWindow({});
    mainWindow.loadURL(`file://${_dirname}/index.html`)
    }); index.js