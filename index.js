
const electron = require('electron');
const ffmpeg = require('fluent-ffmpeg');
const {app, BrowserWindow, ipcMain} = electron;
const remote = require('@electron/remote/main');

remote.initialize();

app.on('ready', function(){
    const mainWindow = new BrowserWindow({
        height:800,
        width:1000,
        webPreferences:{
            nodeIntegration:true,
            contextIsolation:false,
        }
    });

    remote.enable(mainWindow.webContents);
    mainWindow.loadURL(`file://${__dirname}/index.html`);
});

ipcMain.on('video:submit', (event, path)=>{
    ffmpeg.ffprobe(path, (err, metadata)=>{

        if(err){
            console.log(err);
            event.reply('video:durationAnalyzed', 'Unable to read video');
            return;
        }

        const duration = metadata.format.duration;
        console.log(`Jaskiran Kaur's Video was ${duration} seconds`);
        event.reply('video:durationAnalyzed', duration);
    });
});
